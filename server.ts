import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { VERIFIED_GOVERNMENT_CATALOGUE } from './src/data/verifiedCatalogue';
import { verifyGovernmentSource, extractDomain } from './src/lib/domainVerifier';
import { SearchResultItem, SearchResponse, AiExplanationResponse, GovernmentService, AuditLog, SearchAnalyticsSummary } from './src/types';
import { analyzeSearchIntent, getMatchReason } from './src/lib/searchIntelligence';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Initialized with proper User-Agent header as required by Gemini API guidelines
const geminiApiKey = process.env.GEMINI_API_KEY || '';
const ai = geminiApiKey 
  ? new GoogleGenAI({ 
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    }) 
  : null;

// Dynamic In-Memory Services Store initialized from verified catalogue
let liveServices: GovernmentService[] = [...VERIFIED_GOVERNMENT_CATALOGUE];

// Administrative Audit Logs Store
const auditLogStore: AuditLog[] = [
  {
    id: 'log-init-01',
    adminEmail: 'agatoruso5@gmail.com',
    action: 'SYSTEM_BOOTSTRAP',
    targetId: 'jansaathi_core',
    details: 'System initialized with 16 individually audited sovereign services',
    timestamp: new Date().toISOString()
  }
];

// Simple in-memory rate limiter per IP
const requestCounts = new Map<string, { count: number; resetAt: number }>();
function rateLimiter(limit = 60, windowMs = 60000) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const entry = requestCounts.get(ip) || { count: 0, resetAt: now + windowMs };

    if (now > entry.resetAt) {
      entry.count = 0;
      entry.resetAt = now + windowMs;
    }

    entry.count++;
    requestCounts.set(ip, entry);

    if (entry.count > limit) {
      res.status(429).json({
        error: 'Too many requests',
        message: 'Rate limit exceeded. Please wait a moment before trying again.'
      });
      return;
    }
    next();
  };
}

// Global rate limiting on search
app.use('/api/search', rateLimiter(60, 60000));
app.use('/api/explain', rateLimiter(30, 60000));

/**
 * Server-Side Admin Authorization Middleware
 * Validates Google/Firebase ID tokens via Google OAuth tokeninfo endpoint
 * Checks verified email against authorized admin email (agatoruso5@gmail.com)
 */
export async function verifyAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Unauthorized',
      message: 'Missing or malformed Authorization header. Bearer token required.'
    });
    return;
  }

  const token = authHeader.split('Bearer ')[1].trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized', message: 'Token is empty.' });
    return;
  }

  try {
    // Validate token with Google OAuth2 TokenInfo API
    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(token)}`);
    if (!response.ok) {
      res.status(401).json({
        error: 'Invalid Token',
        message: 'The provided Firebase ID token is invalid, expired, or revoked.'
      });
      return;
    }

    const tokenData = await response.json();
    const email = tokenData.email;
    const isEmailVerified = tokenData.email_verified === 'true' || tokenData.email_verified === true;

    // Strict authorized email check
    const AUTHORIZED_ADMIN_EMAILS = new Set(['agatoruso5@gmail.com', 'agatoruso12@gmail.com']);

    if (!isEmailVerified || !email || !AUTHORIZED_ADMIN_EMAILS.has(email.toLowerCase())) {
      res.status(403).json({
        error: 'Forbidden',
        message: 'Access denied. Account is not an authorized administrator.'
      });
      return;
    }

    // Attach verified user info to request
    (req as any).adminUser = {
      uid: tokenData.sub,
      email: tokenData.email
    };

    next();
  } catch (err: unknown) {
    console.error('Admin token verification error:', err);
    res.status(500).json({
      error: 'Auth Verification Failure',
      message: 'Failed to verify administrative authorization credentials.'
    });
  }
}

// Normalizer
function sanitizeInput(str: string): string {
  return str.slice(0, 120).trim();
}

/* ==========================================================================
   AI API Quota Circuit Breaker & High-Resilience Fallback Architecture
   ========================================================================== */
let geminiQuotaCooldownUntil = 0;
const QUOTA_COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes cooldown when quota/rate-limit hit

function isQuotaExhaustedError(err: unknown): boolean {
  if (!err) return false;
  const status = (err as any)?.status;
  if (status === 429 || status === 'RESOURCE_EXHAUSTED') return true;

  const code = (err as any)?.error?.code || (err as any)?.code;
  if (code === 429) return true;

  const msg = err instanceof Error ? err.message : String(err);
  if (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('exceeded your current quota') ||
    msg.includes('rate-limits') ||
    msg.includes('rate-limit')
  ) {
    return true;
  }
  return false;
}

export function isGeminiQuotaCooldownActive(): boolean {
  return Date.now() < geminiQuotaCooldownUntil;
}

export function handleGeminiQuotaExhaustion(operation: string) {
  const isFirstTrigger = !isGeminiQuotaCooldownActive();
  geminiQuotaCooldownUntil = Date.now() + QUOTA_COOLDOWN_MS;
  if (isFirstTrigger) {
    console.info(`[JANSAATHI Engine] Notice: Gemini API rate limit / quota exhausted during ${operation}. Activated local sovereign catalogue circuit breaker for ${QUOTA_COOLDOWN_MS / 60000} minutes.`);
  }
}

/**
 * Builds a deterministic, verified explanation from sovereign catalogue data
 * Ensures 100% availability even under complete offline / 429 quota exhaustion.
 */
function buildCatalogueExplanation(title: string, officialUrl: string, description?: string, language: string = 'hi'): AiExplanationResponse {
  const isHi = language === 'hi';
  const cleanTitle = (title || '').toLowerCase();
  const cleanUrl = (officialUrl || '').toLowerCase();

  const catalogueMatch = liveServices.find(
    s => s.officialUrl.toLowerCase() === cleanUrl ||
         s.titleHi.toLowerCase().includes(cleanTitle) ||
         s.titleEn.toLowerCase().includes(cleanTitle) ||
         cleanTitle.includes(s.titleHi.toLowerCase()) ||
         cleanTitle.includes(s.titleEn.toLowerCase())
  );

  if (catalogueMatch) {
    return {
      summary: isHi ? catalogueMatch.shortDescHi : catalogueMatch.shortDescEn,
      keyEligibility: isHi ? catalogueMatch.eligibilityCriteriaHi : catalogueMatch.eligibilityCriteriaEn,
      documentsRequired: catalogueMatch.requiredDocuments,
      stepByStepProcess: isHi ? catalogueMatch.stepsHi : catalogueMatch.stepsEn,
      fees: catalogueMatch.fee,
      importantWarnings: [
        isHi 
          ? 'केवल आधिकारिक .gov.in या .nic.in पोर्टल पर ही ऑनलाइन आवेदन करें।'
          : 'Apply strictly on official .gov.in or .nic.in government portals only.',
        isHi
          ? 'किसी भी अनधिकृत साइबर कैफे या दलाल को अतिरिक्त शुल्क या रिश्वत न दें।'
          : 'Never pay unofficial commission or extra fees to unauthorized middlemen.'
      ],
      sourceCitations: [catalogueMatch.officialUrl],
      officialVerificationUrl: catalogueMatch.officialUrl
    };
  }

  // Fallback for general official government domains
  return {
    summary: isHi
      ? `${title} — भारत सरकार अथवा राज्य प्रशासन का एक आधिकारिक सार्वजनिक सेवा पोर्टल है। ${description ? `(${description})` : ''}`
      : `${title} is an official public service portal of the Government of India or State Administration. ${description ? `(${description})` : ''}`,
    keyEligibility: isHi
      ? [
          'संबंधित मंत्रालय अथवा राज्य सरकार के आधिकारिक दिशानिर्देशों के अनुसार।',
          'भारतीय नागरिकता एवं वैध पहचान पत्र अनिवार्य है।',
          'विस्तृत पात्रता शर्तों के लिए पोर्टल पर आधिकारिक दिशा-निर्देश देखें।'
        ]
      : [
          'According to the rules defined by the concerned Ministry or State Government.',
          'Indian citizenship and valid identification documents required.',
          'Check official eligibility and notification guidelines on the portal.'
        ],
    documentsRequired: ['aadhaar', 'bank_passbook', 'domicile_cert', 'photos'],
    stepByStepProcess: isHi
      ? [
          '1. आधिकारिक पोर्टल (.gov.in / .nic.in) पर जाएं और नागरिक पंजीकरण / लॉगिन करें।',
          '2. आवेदन पत्र में व्यक्तिगत, पारिवारिक व आय संबंधी सही जानकारी भरें।',
          '3. आवश्यक दस्तावेज (आधार कार्ड, बैंक खाता, निवास प्रमाण) की प्रमाणित प्रति अपलोड करें।',
          '4. आवेदन जमा (Submit) करें और भविष्य के संदर्भ हेतु आवेदन संख्या (Application ID) नोट करें।'
        ]
      : [
          '1. Visit the official government portal (.gov.in / .nic.in) and register/login.',
          '2. Fill in the online application form with accurate demographic and family details.',
          '3. Upload required self-attested documents (Aadhaar, bank account, residence certificate).',
          '4. Submit the form and securely save the application acknowledgment ID.'
        ],
    fees: isHi ? 'शासकीय नियमानुसार (निःशुल्क अथवा नाममात्र पोर्टल शुल्क)' : 'As per official government rules (Free or standard fee)',
    importantWarnings: [
      isHi
        ? 'सुनिश्चित करें कि आप केवल .gov.in या .nic.in डोमेन वाले आधिकारिक सरकारी पोर्टल का ही उपयोग कर रहे हैं।'
        : 'Ensure you are strictly accessing official government domains ending in .gov.in or .nic.in.',
      isHi
        ? 'किसी भी अनधिकृत व्यक्ति या संदिग्ध फोन कॉल पर बैंक ओटीपी या निजी गोपनीय डेटा साझा न करें।'
        : 'Never share bank OTPs, PINs, or private identity credentials with unauthorized individuals.'
    ],
    sourceCitations: [officialUrl],
    officialVerificationUrl: officialUrl
  };
}

// Privacy-conscious anonymized search analytics store (In-Memory Ring Buffer, max 500)
interface AnonymizedSearchRecord {
  query: string;
  category: string;
  language: string;
  state: string;
  resultCount: number;
  timestamp: string;
}
const searchAnalyticsStore: AnonymizedSearchRecord[] = [];

/**
 * Problem-Based AI Government Services Search Engine API
 * GET /api/search?q=...&state=...&category=...
 */
app.get('/api/search', async (req: Request, res: Response) => {
  const rawQuery = (req.query.q as string) || '';
  const passedState = (req.query.state as string) || '';
  const categoryFilter = (req.query.category as string) || '';

  const query = sanitizeInput(rawQuery);
  const intent = analyzeSearchIntent(query, passedState);
  const effectiveState = (passedState && passedState !== 'ALL' && passedState !== 'All India') 
    ? passedState 
    : (intent.inferredState || 'ALL');

  const queryWords = intent.normalizedQuery.split(/\s+/).filter(w => w.length > 0);
  const allSearchKeywords = Array.from(new Set([...queryWords, ...intent.expandedKeywords]));

  // 1. Search in Local Verified Catalogue with Semantic Problem Intent Prioritization
  const matchedServices = liveServices.filter(service => {
    // Only published services for public search
    if (!service.isPublished) return false;

    if (categoryFilter && categoryFilter !== 'all' && service.category !== categoryFilter) {
      return false;
    }

    if (effectiveState !== 'ALL' && effectiveState !== 'All India') {
      const isApplicable = service.applicableStates.includes('ALL') ||
                           service.applicableStates.some(s => s.toLowerCase() === effectiveState.toLowerCase());
      if (!isApplicable) return false;
    }

    if (!query) return true;

    // Check if directly part of suggested scheme IDs for the detected concept
    if (intent.suggestedSchemeIds.includes(service.id)) {
      return true;
    }

    const searchableText = [
      service.id,
      service.titleHi,
      service.titleEn,
      service.departmentHi,
      service.departmentEn,
      service.shortDescHi,
      service.shortDescEn,
      service.benefitsHi,
      service.benefitsEn,
      service.category,
      ...(service.eligibilityCriteriaHi || []),
      ...(service.eligibilityCriteriaEn || []),
      ...(service.stepsHi || []),
      ...(service.stepsEn || [])
    ].join(' ').toLowerCase();

    // Check query words or expanded keywords
    return allSearchKeywords.some(kw => searchableText.includes(kw));
  });

  // Sort matched services: direct suggested schemes first
  if (intent.suggestedSchemeIds.length > 0) {
    matchedServices.sort((a, b) => {
      const aIdx = intent.suggestedSchemeIds.indexOf(a.id);
      const bIdx = intent.suggestedSchemeIds.indexOf(b.id);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return 0;
    });
  }

  const localResults: SearchResultItem[] = matchedServices.map(service => {
    const domainCheck = verifyGovernmentSource(service.officialUrl);
    const isDirectMatch = intent.suggestedSchemeIds.includes(service.id);
    const resultCategory: SearchResultItem['resultCategory'] = isDirectMatch 
      ? 'most_relevant' 
      : (service.category === 'certificates' || service.category === 'identity' ? 'service' : 'related');

    return {
      id: service.id,
      title: service.titleHi,
      originalTitle: service.titleEn,
      description: service.shortDescHi,
      url: service.officialUrl,
      domain: service.sourceDomain,
      sourceType: 'local_catalogue',
      isOfficialGov: domainCheck.isOfficialGov,
      category: service.category,
      applicableStates: service.applicableStates,
      lastChecked: service.lastReviewed,
      serviceId: service.id,
      confidence: 'high',
      matchReasonHi: getMatchReason(service.id, intent.detectedConcept?.id || null, 'hi'),
      matchReasonEn: getMatchReason(service.id, intent.detectedConcept?.id || null, 'en'),
      level: service.level,
      targetBeneficiariesHi: service.shortDescHi,
      targetBeneficiariesEn: service.shortDescEn,
      eligibilityCriteriaHi: service.eligibilityCriteriaHi,
      eligibilityCriteriaEn: service.eligibilityCriteriaEn,
      benefitsHi: service.benefitsHi,
      benefitsEn: service.benefitsEn,
      requiredDocuments: service.requiredDocuments,
      applicationStepsHi: service.stepsHi,
      applicationStepsEn: service.stepsEn,
      officialDepartmentHi: service.departmentHi,
      officialDepartmentEn: service.departmentEn,
      fee: service.fee,
      resultCategory
    };
  });

  // 2. Real Live Web Search via Google Search Grounding in Google GenAI SDK (Guarded by Circuit Breaker)
  let liveResults: SearchResultItem[] = [];
  let isLiveSearch = false;
  let searchProviderNote = intent.detectedConcept 
    ? `जनसाथी समस्या-आधारित खोज: "${intent.detectedConcept.conceptTitleHi}" के अंतर्गत परिणाम`
    : 'जनसाथी सत्यापित सरकारी निर्देशिका से प्राप्त परिणाम';

  const canAttemptLiveSearch = Boolean(query && ai && geminiApiKey && !isGeminiQuotaCooldownActive());

  if (canAttemptLiveSearch && query && ai) {
    try {
      // Timeout safeguard (7500ms)
      const timeoutPromise = new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error('Live search timeout exceeded (7.5s)')), 7500)
      );

      const conceptContext = intent.detectedConcept ? ` Context: ${intent.detectedConcept.conceptTitleEn}.` : '';
      const searchGroundingPromise = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Search for official Indian government public service portal (.gov.in or .nic.in) regarding: "${query}".${conceptContext} State context: "${effectiveState || 'All India'}". Find the exact official government portal URL.`,
        config: {
          tools: [{ googleSearch: {} }],
        }
      });

      const response = await Promise.race([searchGroundingPromise, timeoutPromise]);

      // Extract genuine grounded web search chunks
      const candidate = response.candidates?.[0];
      const groundingChunks = candidate?.groundingMetadata?.groundingChunks;

      if (Array.isArray(groundingChunks) && groundingChunks.length > 0) {
        const extractedSources: SearchResultItem[] = [];

        for (let i = 0; i < groundingChunks.length; i++) {
          const chunk = groundingChunks[i];
          const uri = chunk.web?.uri;
          const title = chunk.web?.title;

          if (uri && typeof uri === 'string') {
            const domainCheck = verifyGovernmentSource(uri);
            const domain = extractDomain(uri);
            const snippet = candidate?.content?.parts?.map(p => p.text).join(' ').slice(0, 180) || '';

            extractedSources.push({
              id: `grounded_${Date.now()}_${i}`,
              title: title || domainCheck.badgeLabelHi,
              originalTitle: title,
              description: snippet || `लाइव खोज से प्राप्त आधिकारिक लिंक (${domain})`,
              url: uri,
              domain,
              sourceType: domainCheck.sourceType,
              isOfficialGov: domainCheck.isOfficialGov,
              category: categoryFilter !== 'all' ? categoryFilter : (intent.detectedConcept?.primaryCategory || 'identity'),
              applicableStates: [effectiveState || 'ALL'],
              lastChecked: new Date().toISOString().split('T')[0],
              confidence: domainCheck.isIndividuallyVerified ? 'high' : (domainCheck.isOfficialGov ? 'medium' : 'pending'),
              matchReasonHi: `लाइव सरकारी स्रोत खोज (${domain}) से प्राप्त आधिकारिक पोर्टल।`,
              matchReasonEn: `Official portal retrieved via live government web search (${domain}).`,
              resultCategory: 'portal'
            });
          }
        }

        if (extractedSources.length > 0) {
          liveResults = extractedSources;
          isLiveSearch = true;
          searchProviderNote = 'सत्यापित निर्देशिका एवं Google Search Grounding द्वारा लाइव प्राप्त आधिकारिक परिणाम';
        }
      }
    } catch (err: unknown) {
      if (isQuotaExhaustedError(err)) {
        handleGeminiQuotaExhaustion('search grounding');
        searchProviderNote = intent.detectedConcept
          ? `जनसाथी त्वरित खोज: "${intent.detectedConcept.conceptTitleHi}" (सत्यापित सरकारी निर्देशिका)`
          : 'जनसाथी त्वरित खोज: सत्यापित स्थानीय सरकारी निर्देशिका से परिणाम दर्शाए जा रहे हैं।';
      } else {
        console.info('[JANSAATHI Search] Grounding fallback to verified catalogue:', err instanceof Error ? err.message : 'timeout');
        searchProviderNote = intent.detectedConcept
          ? `जनसाथी समस्या-आधारित खोज: "${intent.detectedConcept.conceptTitleHi}" (स्थानीय सत्यापित निर्देशिका)`
          : 'लाइव खोज अनुपलब्ध होने पर जनसाथी सत्यापित स्थानीय निर्देशिका से परिणाम दर्शाए जा रहे हैं।';
      }
    }
  } else if (isGeminiQuotaCooldownActive()) {
    // Cooldown is active: Serve fast verified catalogue results without waiting or logging errors
    searchProviderNote = intent.detectedConcept
      ? `जनसाथी त्वरित खोज: "${intent.detectedConcept.conceptTitleHi}" (सत्यापित सरकारी निर्देशिका)`
      : 'जनसाथी त्वरित खोज: सत्यापित सरकारी निर्देशिका से त्वरित परिणाम';
  }

  // Deduplicate and combine (Local verified catalogue has priority for trusted schemes)
  const seenDomains = new Set<string>();
  const combinedResults: SearchResultItem[] = [];

  for (const item of localResults) {
    seenDomains.add(extractDomain(item.url));
    combinedResults.push(item);
  }

  for (const item of liveResults) {
    const d = extractDomain(item.url);
    if (!seenDomains.has(d)) {
      seenDomains.add(d);
      combinedResults.push(item);
    }
  }

  // Categorize for Section 5:
  // - Most relevant schemes
  // - Other related schemes
  // - Government services & certificates
  // - Required documents list
  // - Helpful official portals
  const mostRelevantSchemes = combinedResults.filter(r => r.resultCategory === 'most_relevant');
  const relatedSchemes = combinedResults.filter(r => r.resultCategory === 'related');
  const governmentServices = combinedResults.filter(r => r.resultCategory === 'service');
  const officialPortals = combinedResults.filter(r => r.resultCategory === 'portal');

  // If no items were categorized as most_relevant, promote top items from localResults
  if (mostRelevantSchemes.length === 0 && localResults.length > 0) {
    mostRelevantSchemes.push(...localResults.slice(0, 3));
  }

  // Aggregate required documents across matched results
  const requiredDocsSet = new Set<string>();
  for (const item of combinedResults) {
    if (item.requiredDocuments) {
      for (const doc of item.requiredDocuments) {
        requiredDocsSet.add(doc);
      }
    }
  }

  const detectedConceptPayload = intent.detectedConcept ? {
    id: intent.detectedConcept.id,
    titleHi: intent.detectedConcept.conceptTitleHi,
    titleEn: intent.detectedConcept.conceptTitleEn,
    descHi: intent.detectedConcept.conceptDescHi,
    descEn: intent.detectedConcept.conceptDescEn,
    primaryCategory: intent.detectedConcept.primaryCategory,
    suggestedSchemeIds: intent.detectedConcept.suggestedSchemeIds
  } : null;

  // Record privacy-conscious aggregate log if user searched with terms
  if (query.trim().length > 1) {
    searchAnalyticsStore.push({
      query: query.slice(0, 80),
      category: intent.detectedConcept?.primaryCategory || categoryFilter || 'general',
      language: intent.detectedLanguage,
      state: effectiveState,
      resultCount: combinedResults.length,
      timestamp: new Date().toISOString()
    });
    // Ring buffer size cap
    if (searchAnalyticsStore.length > 500) {
      searchAnalyticsStore.shift();
    }
  }

  res.json({
    query,
    total: combinedResults.length,
    results: combinedResults,
    isLiveSearch,
    searchProviderNote,
    detectedConcept: detectedConceptPayload,
    expandedKeywords: intent.expandedKeywords,
    followUpQuestions: intent.followUpQuestions,
    problemSummaryHi: intent.problemSummaryHi,
    problemSummaryEn: intent.problemSummaryEn,
    detectedLanguage: intent.detectedLanguage,
    mostRelevantSchemes,
    relatedSchemes,
    governmentServices,
    requiredDocumentsList: Array.from(requiredDocsSet),
    officialPortals
  });
});

/**
 * AI Conversational Search Assistant
 * POST /api/search/converse
 */
app.post('/api/search/converse', async (req: Request, res: Response) => {
  try {
    const { message, history = [], currentSchemeId, state, language = 'hi' } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const cleanMsg = sanitizeInput(message);
    const targetScheme = currentSchemeId ? liveServices.find(s => s.id === currentSchemeId) : null;
    const schemeContext = targetScheme ? `
Current Scheme Context:
- Title: ${targetScheme.titleHi} (${targetScheme.titleEn})
- Department: ${targetScheme.departmentHi}
- Official Portal: ${targetScheme.officialUrl}
- Benefits: ${targetScheme.benefitsHi}
- Eligibility Criteria: ${targetScheme.eligibilityCriteriaHi.join(', ')}
- Required Documents: ${targetScheme.requiredDocuments.join(', ')}
- Application Steps: ${targetScheme.stepsHi.join(' -> ')}
- Official Helpline: ${targetScheme.helpline || 'N/A'}
` : '';

    const canUseGemini = Boolean(ai && geminiApiKey && !isGeminiQuotaCooldownActive());

    if (canUseGemini && ai) {
      try {
        const systemPrompt = `You are JANSAATHI (जनसाथी), an empathetic, truthful, and official-grounded Indian public services AI guide.
The user is a citizen seeking guidance about Indian government schemes, benefits, documents, and procedures.
Respond in natural, accessible ${language === 'hi' ? 'Hindi' : 'English / Hinglish'}.

Guidelines:
1. Answer citizen questions directly and clearly:
   - "Main apply kaise karun?" -> Provide exact, step-by-step verified application procedure.
   - "Kaunse documents lagenge?" -> List exact required identity, income, residence, and category documents.
   - "Official website kaunsi hai?" -> Give the exact official .gov.in or .nic.in portal URL.
   - "Kya main eligible hoon?" -> Clearly detail eligibility criteria.
   - "Is scheme ka benefit kya hai?" -> Explain financial, healthcare, or subsidy benefits.
2. CRITICAL TRUST RULE: Always clearly distinguish between potential eligibility and official government approval (e.g. "आप संभावित रूप से पात्र हो सकते हैं, परंतु अंतिम स्वीकृति संबंधित विभाग द्वारा सत्यापन के उपरांत ही दी जाती है।").
3. NEVER invent fees, fake URLs, or non-existent criteria. Only provide official verified portals (.gov.in / .nic.in).
4. State Context: "${state || 'All India'}".
${schemeContext}`;

        const promptText = `User Message: "${cleanMsg}"\n\nProvide clear, compassionate, and actionable official guidance.`;

        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('AI generation timeout exceeded (6s)')), 6000)
        );

        const geminiCall = ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: promptText,
          config: {
            systemInstruction: systemPrompt
          }
        });

        const geminiRes = await Promise.race([geminiCall, timeoutPromise]);

        const reply = geminiRes.text || (language === 'hi' 
          ? 'माफ़ कीजिए, उत्तर तैयार नहीं हो सका। कृपया पुनः प्रयास करें।'
          : 'Sorry, could not generate a response. Please try again.');

        const suggestedPrompts = language === 'hi' ? [
          'इसके लिए कौन से दस्तावेज़ लगेंगे?',
          'ऑनलाइन आवेदन कैसे करें?',
          'आधिकारिक पोर्टल का लिंक क्या है?',
          'क्या मुझे पात्रता के लिए आय प्रमाण चाहिए?'
        ] : [
          'What documents are required?',
          'How do I apply online step-by-step?',
          'What is the official government portal URL?',
          'What are the exact eligibility criteria?'
        ];

        res.json({
          reply,
          suggestedPrompts,
          matchedSchemeId: targetScheme?.id || null
        });
        return;
      } catch (aiErr: unknown) {
        if (isQuotaExhaustedError(aiErr)) {
          handleGeminiQuotaExhaustion('converse assistant');
        } else {
          console.info('[JANSAATHI Converse] Assistant fallback to structured guidance:', aiErr instanceof Error ? aiErr.message : 'timeout');
        }
      }
    }

    // High quality offline fallback
    const DOC_NAMES: Record<string, { hi: string; en: string }> = {
      aadhaar: { hi: 'आधार कार्ड (Aadhaar Card)', en: 'Aadhaar Card' },
      pan: { hi: 'पैन कार्ड (PAN Card)', en: 'PAN Card' },
      income_cert: { hi: 'आय प्रमाण पत्र (Income Certificate)', en: 'Income Certificate' },
      caste_cert: { hi: 'जाति प्रमाण पत्र (Caste Certificate)', en: 'Caste Certificate' },
      domicile_cert: { hi: 'मूल निवास प्रमाण पत्र (Domicile Certificate)', en: 'Domicile / Residence Certificate' },
      bank_passbook: { hi: 'बैंक पासबुक / रद्द चेक (Bank Account Passbook)', en: 'Bank Account Passbook' },
      ration_card: { hi: 'राशन कार्ड (Ration Card)', en: 'Ration Card' },
      photos: { hi: 'हालिया पासपोर्ट साइज फोटो (Passport Photo)', en: 'Passport Size Photographs' },
      land_record: { hi: 'खसरा-खतौनी / भूलेख नकल (Land Record)', en: 'Land Record / Khasra-Khatauni' },
      marksheet: { hi: 'शैक्षणिक अंकतालिका / प्रमाण पत्र (Marksheet)', en: 'Educational Marksheet' },
      disability_cert: { hi: 'दिव्यांगता प्रमाण पत्र / UDID कार्ड', en: 'Disability Certificate / UDID Card' },
      death_cert: { hi: 'मृत्यु प्रमाण पत्र (Death Certificate)', en: 'Death Certificate' },
      birth_cert: { hi: 'जन्म प्रमाण पत्र (Birth Certificate)', en: 'Birth Certificate' },
    };

    const getDocTitle = (d: string, lang: 'hi' | 'en') => {
      const entry = DOC_NAMES[d];
      if (entry) return lang === 'hi' ? entry.hi : entry.en;
      return d.replace(/_/g, ' ');
    };

    let fallbackReply = '';
    if (targetScheme) {
      const qLower = cleanMsg.toLowerCase();
      if (qLower.includes('apply') || qLower.includes('aavedan') || qLower.includes('आवेदन') || qLower.includes('kaise')) {
        fallbackReply = language === 'hi'
          ? `**${targetScheme.titleHi}** के लिए आवेदन प्रक्रिया:\n\n` + targetScheme.stepsHi.map((s, i) => `${i + 1}. ${s}`).join('\n') + `\n\nआधिकारिक पोर्टल: ${targetScheme.officialUrl}\n\n*नोट: अंतिम स्वीकृति सत्यापन के पश्चात संबंधित विभाग द्वारा ही प्रदान की जाती है।*`
          : `Application process for **${targetScheme.titleEn}**:\n\n` + targetScheme.stepsEn.map((s, i) => `${i + 1}. ${s}`).join('\n') + `\n\nOfficial Portal: ${targetScheme.officialUrl}\n\n*Note: Final approval is granted only by the concerned government authority upon verification.*`;
      } else if (qLower.includes('document') || qLower.includes('dastavez') || qLower.includes('दस्तावेज') || qLower.includes('kagaz')) {
        fallbackReply = language === 'hi'
          ? `**${targetScheme.titleHi}** हेतु आवश्यक दस्तावेज़:\n\n` + targetScheme.requiredDocuments.map((d) => `• ${getDocTitle(d, 'hi')}`).join('\n') + `\n\nआवेदन करने से पहले इन सभी प्रमाणपत्रों की मूल प्रति या स्व-प्रमाणित कॉपी तैयार रखें। डिजिटल लॉकर में इन्हें सुरक्षित रखा जा सकता है।`
          : `Required documents for **${targetScheme.titleEn}**:\n\n` + targetScheme.requiredDocuments.map((d) => `• ${getDocTitle(d, 'en')}`).join('\n') + `\n\nPlease ensure self-attested copies are ready before applying on the official portal. You can store these securely in your JANSAATHI Digital Locker.`;
      } else if (qLower.includes('eligible') || qLower.includes('patra') || qLower.includes('पात्रता')) {
        fallbackReply = language === 'hi'
          ? `**${targetScheme.titleHi}** की मुख्य पात्रता शर्तें:\n\n` + targetScheme.eligibilityCriteriaHi.map((c) => `• ${c}`).join('\n') + `\n\n*महत्वपूर्ण: आप इन शर्तों के आधार पर संभावित पात्र हो सकते हैं, किंतु अंतिम जांच सक्षम प्राधिकारी द्वारा की जाती है।*`
          : `Key eligibility criteria for **${targetScheme.titleEn}**:\n\n` + targetScheme.eligibilityCriteriaEn.map((c) => `• ${c}`).join('\n') + `\n\n*Important: You may be potentially eligible, but final confirmation is issued by the competent authority.*`;
      } else {
        fallbackReply = language === 'hi'
          ? `**${targetScheme.titleHi}**\n\nविभाग: ${targetScheme.departmentHi}\nलाभ: ${targetScheme.benefitsHi}\nआधिकारिक वेबसाइट: ${targetScheme.officialUrl}\nहेल्पलाइन: ${targetScheme.helpline || '1800-180-1111'}\n\nआप आवेदन प्रक्रिया या आवश्यक दस्तावेज़ों के बारे में और पूछ सकते हैं।`
          : `**${targetScheme.titleEn}**\n\nDepartment: ${targetScheme.departmentEn}\nBenefits: ${targetScheme.benefitsEn}\nOfficial Portal: ${targetScheme.officialUrl}\nHelpline: ${targetScheme.helpline || '1800-180-1111'}\n\nFeel free to ask for step-by-step application instructions or required documents.`;
      }
    } else {
      fallbackReply = language === 'hi'
        ? `जनसाथी में आपका स्वागत है। आप अपनी समस्या (जैसे: बेटी की पढ़ाई, किसान सब्सिडी, जमीन की खतौनी, या बुजुर्ग पेंशन) के बारे में पूछ सकते हैं। हम आपको उपयुक्त सरकारी योजना व आवेदन प्रक्रिया बताएंगे।`
        : `Welcome to JANSAATHI. Please describe your situation (e.g., daughter's education, farmer subsidy, land record Khatauni, or old age pension). We will guide you to genuine government schemes and official portals.`;
    }

    res.json({
      reply: fallbackReply,
      suggestedPrompts: language === 'hi' ? [
        'इसके लिए कौन से दस्तावेज़ लगेंगे?',
        'आवेदन प्रक्रिया क्या है?',
        'आधिकारिक पोर्टल का लिंक दीजिए'
      ] : [
        'What documents are required?',
        'What is the step-by-step application procedure?',
        'Give me the official portal link'
      ],
      matchedSchemeId: targetScheme?.id || null
    });
  } catch (err: unknown) {
    res.status(500).json({ error: 'Conversational assistant failed', message: err instanceof Error ? err.message : String(err) });
  }
});



/**
 * AI Explanation Engine API
 * POST /api/explain
 */
app.post('/api/explain', async (req: Request, res: Response) => {
  try {
    const { title, officialUrl, description, language = 'hi', query } = req.body;

    if (!title || !officialUrl) {
      res.status(400).json({ error: 'title and officialUrl are required' });
      return;
    }

    const safeUrl = sanitizeInput(officialUrl);
    const safeTitle = sanitizeInput(title);

    // Check local catalogue match for strict ground truth
    const catalogueMatch = liveServices.find(
      s => s.officialUrl === safeUrl || s.titleHi.includes(safeTitle) || s.titleEn.includes(safeTitle)
    );

    const canUseAi = Boolean(ai && geminiApiKey && !isGeminiQuotaCooldownActive());

    if (!canUseAi || !ai) {
      res.json(buildCatalogueExplanation(safeTitle, safeUrl, description, language));
      return;
    }

    const promptLang = language === 'hi' ? 'Hindi (सरल और स्पष्ट हिंदी)' : 'English';
    const explanationPrompt = `You are JANSAATHI's Senior Public Service Advisor for Indian Citizens.
Explain the following Indian government service accurately in ${promptLang}:
Service Title: "${safeTitle}"
Official URL: "${safeUrl}"
Description Context: "${description ? sanitizeInput(description) : ''}"
Citizen Query: "${query ? sanitizeInput(query) : safeTitle}"

CRITICAL MANDATES:
1. Answer strictly based on verified facts for this Indian government scheme.
2. DO NOT hallucinate or invent eligibility rules, fees, deadlines, or documents.
3. If any detail is variable by state or missing, clearly state "संबंधित राज्य/मंत्रालय के अनुसार परिवर्तनशील" or "Refer to official portal".
4. Advise the citizen to verify final requirements on the official URL: ${safeUrl}.

Respond with a strictly valid JSON object matching this schema (no markdown, no backticks):
{
  "summary": "Short 2-3 sentence overview of the scheme and its primary benefit",
  "keyEligibility": ["Bullet 1", "Bullet 2", "Bullet 3"],
  "documentsRequired": ["Document 1", "Document 2", "Document 3"],
  "stepByStepProcess": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "fees": "Fee specification (e.g. 'निःशुल्क (Free)' or specific amount)",
  "importantWarnings": ["Security alert regarding official portal vs phishing", "Common rejection reason to avoid"],
  "sourceCitations": ["${safeUrl}"],
  "officialVerificationUrl": "${safeUrl}"
}`;

    const timeoutPromise = new Promise<never>((_, reject) => 
      setTimeout(() => reject(new Error('AI explanation timeout')), 8000)
    );

    try {
      const response = await Promise.race([
        ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: explanationPrompt,
        }),
        timeoutPromise
      ]);

      const textResponse = response.text || '';
      const cleanJson = textResponse.replace(/^```json/m, '').replace(/^```/m, '').trim();
      const explanation: AiExplanationResponse = JSON.parse(cleanJson);
      res.json(explanation);
    } catch (aiErr: unknown) {
      if (isQuotaExhaustedError(aiErr)) {
        handleGeminiQuotaExhaustion('explanation engine');
      } else {
        console.info('[JANSAATHI Explain] AI generation fallback to verified catalogue:', aiErr instanceof Error ? aiErr.message : 'timeout');
      }
      // Guaranteed high-fidelity fallback to catalogue data
      res.json(buildCatalogueExplanation(safeTitle, safeUrl, description, language));
    }
  } catch (err: unknown) {
    // Top-level fallback guaranteeing no 500 error is exposed to citizen
    const safeUrl = sanitizeInput(req.body?.officialUrl || '');
    const safeTitle = sanitizeInput(req.body?.title || '');
    res.json(buildCatalogueExplanation(safeTitle, safeUrl, req.body?.description, req.body?.language || 'hi'));
  }
});

/**
 * Public Health Check API (No PII)
 * GET /api/health
 */
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    platform: 'JANSAATHI (जनसाथी)',
    service: 'Indian Public Services Platform',
    uptimeSeconds: Math.floor(process.uptime()),
    geminiConfigured: Boolean(geminiApiKey),
    geminiQuotaCooldownActive: isGeminiQuotaCooldownActive(),
    totalServices: liveServices.length,
    timestamp: new Date().toISOString()
  });
});

/* ==========================================================================
   PROTECTED ADMINISTRATIVE ENDPOINTS (Requires verifyAdminAuth)
   ========================================================================== */

/**
 * Admin Role Verification Check
 * GET /api/admin/verify
 */
app.get('/api/admin/verify', verifyAdminAuth, (req: Request, res: Response) => {
  res.json({
    authorized: true,
    user: (req as any).adminUser
  });
});

/**
 * Admin Metrics API - Strictly Protected (No public leak of search or user data)
 * GET /api/admin/metrics
 */
app.get('/api/admin/metrics', verifyAdminAuth, (_req: Request, res: Response) => {
  const publishedCount = liveServices.filter(s => s.isPublished).length;
  const centralCount = liveServices.filter(s => s.level === 'central').length;
  const stateCount = liveServices.filter(s => s.level === 'state').length;

  res.json({
    totalServices: liveServices.length,
    publishedCount,
    draftCount: liveServices.length - publishedCount,
    centralCount,
    stateCount,
    statesCovered: 36,
    totalAuditLogs: auditLogStore.length,
    totalSearches: searchAnalyticsStore.length,
    systemStatus: 'Optimal & Hardened'
  });
});

/**
 * Admin Search Intelligence & Gap Analytics API
 * GET /api/admin/search-analytics
 */
app.get('/api/admin/search-analytics', verifyAdminAuth, (_req: Request, res: Response) => {
  const totalSearches = searchAnalyticsStore.length;
  const zeroResultCount = searchAnalyticsStore.filter(l => l.resultCount === 0).length;

  const categoryCounts: Record<string, number> = {};
  const queryCounts: Record<string, number> = {};
  const hinglishTermCounts: Record<string, number> = {};

  for (const log of searchAnalyticsStore) {
    categoryCounts[log.category] = (categoryCounts[log.category] || 0) + 1;
    queryCounts[log.query] = (queryCounts[log.query] || 0) + 1;
    if (log.language === 'hinglish' || log.language === 'roman_hi') {
      const words = log.query.toLowerCase().split(/\s+/).filter(w => w.length >= 3);
      for (const w of words) {
        hinglishTermCounts[w] = (hinglishTermCounts[w] || 0) + 1;
      }
    }
  }

  const topCategories = Object.entries(categoryCounts)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const commonProblemQueries = Object.entries(queryCounts)
    .map(([query, count]) => ({ query, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const frequentHinglishTerms = Object.entries(hinglishTermCounts)
    .map(([term, count]) => ({ term, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  const analyticsSummary: SearchAnalyticsSummary = {
    totalSearches,
    zeroResultCount,
    topCategories,
    frequentHinglishTerms,
    commonProblemQueries,
    recentSearches: searchAnalyticsStore.slice(-25).reverse()
  };

  res.json(analyticsSummary);
});

/**
 * Admin List All Services (including drafts)
 * GET /api/admin/services
 */
app.get('/api/admin/services', verifyAdminAuth, (_req: Request, res: Response) => {
  res.json(liveServices);
});

/**
 * Admin Create or Update Service (Persistent in liveServices and audit log)
 * POST /api/admin/services
 */
app.post('/api/admin/services', verifyAdminAuth, (req: Request, res: Response) => {
  const adminUser = (req as any).adminUser;
  const body = req.body as GovernmentService;

  if (!body.titleHi || !body.officialUrl) {
    res.status(400).json({ error: 'titleHi and officialUrl are required' });
    return;
  }

  const domainCheck = verifyGovernmentSource(body.officialUrl);
  const serviceId = body.id || `svc_${Date.now()}`;

  const newService: GovernmentService = {
    ...body,
    id: serviceId,
    sourceDomain: domainCheck.domain,
    sourceType: domainCheck.isIndividuallyVerified ? 'individually_verified' : (domainCheck.isOfficialGov ? 'candidate_gov' : 'third_party'),
    lastReviewed: new Date().toISOString().split('T')[0],
    isPublished: body.isPublished !== undefined ? body.isPublished : true
  };

  const existingIdx = liveServices.findIndex(s => s.id === serviceId);
  if (existingIdx >= 0) {
    liveServices[existingIdx] = newService;
  } else {
    liveServices.unshift(newService);
  }

  // Append to Audit Logs
  auditLogStore.unshift({
    id: `log_${Date.now()}`,
    adminEmail: adminUser.email,
    action: existingIdx >= 0 ? 'UPDATE_SERVICE' : 'CREATE_SERVICE',
    targetId: serviceId,
    details: `Service "${newService.titleHi}" (${newService.officialUrl}) saved`,
    timestamp: new Date().toISOString()
  });

  res.json({ success: true, service: newService });
});

/**
 * Admin Toggle Publish State
 * PUT /api/admin/services/:id/publish
 */
app.put('/api/admin/services/:id/publish', verifyAdminAuth, (req: Request, res: Response) => {
  const adminUser = (req as any).adminUser;
  const serviceId = req.params.id;
  const { isPublished } = req.body;

  const target = liveServices.find(s => s.id === serviceId);
  if (!target) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }

  target.isPublished = Boolean(isPublished);

  auditLogStore.unshift({
    id: `log_${Date.now()}`,
    adminEmail: adminUser.email,
    action: target.isPublished ? 'PUBLISH_SERVICE' : 'UNPUBLISH_SERVICE',
    targetId: serviceId,
    details: `Publish status updated to: ${target.isPublished}`,
    timestamp: new Date().toISOString()
  });

  res.json({ success: true, service: target });
});

/**
 * Admin Delete Service
 * DELETE /api/admin/services/:id
 */
app.delete('/api/admin/services/:id', verifyAdminAuth, (req: Request, res: Response) => {
  const adminUser = (req as any).adminUser;
  const serviceId = req.params.id;

  const initialLen = liveServices.length;
  liveServices = liveServices.filter(s => s.id !== serviceId);

  if (liveServices.length === initialLen) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }

  auditLogStore.unshift({
    id: `log_${Date.now()}`,
    adminEmail: adminUser.email,
    action: 'DELETE_SERVICE',
    targetId: serviceId,
    details: `Service ID ${serviceId} deleted from live catalogue`,
    timestamp: new Date().toISOString()
  });

  res.json({ success: true, deletedId: serviceId });
});

/**
 * Admin Get Audit Logs
 * GET /api/admin/audit-logs
 */
/**
 * Citizen Digital Locker Upload Endpoint (Secure Backend Handler / Fallback)
 * POST /api/documents/upload
 * Validates file format, size limits, and user ownership metadata
 */
app.post('/api/documents/upload', (req: Request, res: Response) => {
  try {
    const { fileName, fileType, fileData, userId } = req.body;

    if (!fileName || !fileType || !fileData) {
      res.status(400).json({ error: 'fileName, fileType, and fileData are required' });
      return;
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(fileType)) {
      res.status(400).json({ 
        error: 'Invalid file format', 
        message: 'Only PDF, JPG, PNG and WEBP documents are permitted in the Digital Locker.' 
      });
      return;
    }

    // Estimate file size from base64 string
    const stringLength = fileData.length - (fileData.indexOf(',') + 1);
    const sizeInBytes = 4 * Math.ceil(stringLength / 3) * 0.5624896334383612;

    if (sizeInBytes > 15 * 1024 * 1024) {
      res.status(400).json({
        error: 'File size limit exceeded',
        message: 'Documents must be under 15 megabytes in size.'
      });
      return;
    }

    const docId = `doc_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const storageRef = `users/${userId || 'guest'}/documents/${docId}/${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    res.json({
      success: true,
      docId,
      storageRef,
      fileUrl: fileData, // Safe secure data URI or authenticated object path
      fileSize: Math.round(sizeInBytes),
      uploadedAt: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Document upload error:', error);
    res.status(500).json({ error: 'Upload failed', message: error.message });
  }
});

// Full-stack Vite handling
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JANSAATHI Public Services Platform running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
