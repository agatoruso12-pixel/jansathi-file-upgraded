import { SYNONYM_CLUSTERS, PHONETIC_CORRECTIONS, ConceptIntent, INDIAN_STATES_ALIASES } from './synonyms';
import { FollowUpQuestion } from '../types';

export interface SearchIntentAnalysis {
  normalizedQuery: string;
  detectedConcept: ConceptIntent | null;
  expandedKeywords: string[];
  suggestedSchemeIds: string[];
  isSpecificConcept: boolean;
  isGirlChildIntent: boolean;
  isFarmerIntent: boolean;
  isStudentIntent: boolean;
  isSeniorCitizenIntent: boolean;
  isWidowIntent: boolean;
  isDivyangIntent: boolean;
  isRationIntent: boolean;
  isLandRecordIntent: boolean;
  correctedTerms: string[];
  // Problem-based search enhancements
  detectedLanguage: 'hi' | 'en' | 'hinglish' | 'roman_hi';
  inferredState: string | null;
  followUpQuestions: FollowUpQuestion[];
  problemSummaryHi: string;
  problemSummaryEn: string;
}

/**
 * Standard Levenshtein distance calculation for typo tolerance
 */
export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const matrix: number[][] = [];
  for (let i = 0; i <= m; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= n; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,      // deletion
        matrix[i][j - 1] + 1,      // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );
    }
  }
  return matrix[m][n];
}

/**
 * Normalizes input: removes punctuation, converts to lower case, collapses extra spaces
 */
export function normalizeSearchInput(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[,\.?!:;\-_\/\\()"'[\]{}।]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 150);
}

/**
 * Detects whether the query is in Devanagari Hindi, English, Hinglish, or Romanized Hindi
 */
export function detectLanguage(raw: string): 'hi' | 'en' | 'hinglish' | 'roman_hi' {
  const devanagariRegex = /[\u0900-\u097F]/;
  if (devanagariRegex.test(raw)) {
    return 'hi';
  }

  const clean = normalizeSearchInput(raw);
  const words = clean.split(' ').filter(w => w.length > 0);

  // Common Hinglish / Roman Hindi grammatical markers and pronouns
  const hinglishMarkers = new Set([
    'meri', 'mera', 'mere', 'mujhe', 'humko', 'apne', 'apna', 'apni',
    'liye', 'chahiye', 'sakta', 'sakti', 'sakte', 'mil', 'milegi', 'milega', 'milta',
    'kaise', 'kahan', 'kab', 'kya', 'kyun', 'karo', 'karna', 'karein', 'hoga', 'hogi',
    'paas', 'hai', 'hain', 'tha', 'thi', 'the', 'batao', 'nikale', 'nikalna',
    'sarkar', 'sarkari', 'madad', 'sahayata', 'yojana', 'paisa', 'paise', 'kharab',
    'ho', 'gayi', 'gaya', 'padhai', 'kheti', 'zameen', 'buzurg', 'vidhwa', 'viklang'
  ]);

  const englishMarkers = new Set([
    'the', 'is', 'for', 'my', 'daughter', 'farmer', 'need', 'help', 'subsidy',
    'father', 'mother', 'years', 'old', 'how', 'to', 'apply', 'what', 'are',
    'land', 'records', 'check', 'online', 'financial', 'assistance', 'scholarship',
    'certificate', 'student', 'pass', 'college', 'fee'
  ]);

  let hinglishCount = 0;
  let englishCount = 0;

  for (const word of words) {
    if (hinglishMarkers.has(word)) hinglishCount++;
    if (englishMarkers.has(word)) englishCount++;
  }

  if (hinglishCount > 0 && englishCount > 0) {
    return 'hinglish';
  }
  if (hinglishCount > 0) {
    return words.length > 2 ? 'hinglish' : 'roman_hi';
  }
  if (englishCount > 0) {
    return 'en';
  }

  // Check if words match phonetic Hindi keywords
  const phoneticHits = words.filter(w => PHONETIC_CORRECTIONS[w] || Object.values(SYNONYM_CLUSTERS).some(c => c.matchedKeywords.includes(w)));
  if (phoneticHits.length > 0) {
    return 'roman_hi';
  }

  return 'en';
}

/**
 * Extracts Indian state mentioned in the query text
 */
export function extractStateFromQuery(query: string): string | null {
  const clean = normalizeSearchInput(query);
  const words = clean.split(' ');

  // Direct phrase match
  for (const [alias, stateName] of Object.entries(INDIAN_STATES_ALIASES)) {
    if (clean.includes(alias)) {
      // Avoid false positive with short aliases like "up" or "ap" inside other words
      if (alias.length <= 3) {
        if (words.includes(alias)) return stateName;
      } else {
        return stateName;
      }
    }
  }

  return null;
}

/**
 * Generates relevant follow-up questions when critical search criteria is missing
 */
export function generateFollowUpQuestions(
  conceptId: string | null,
  currentFilteredState?: string
): FollowUpQuestion[] {
  const questions: FollowUpQuestion[] = [];
  const stateAlreadySelected = currentFilteredState && currentFilteredState !== 'ALL' && currentFilteredState !== 'All India';

  // 1. If State is not chosen yet, ask for state to uncover state-specific subsidies
  if (!stateAlreadySelected) {
    questions.push({
      id: 'followup_state',
      parameterKey: 'state',
      questionHi: 'आप किस राज्य में रहते हैं? (राज्य स्तरीय योजनाओं की सटीक खोज हेतु)',
      questionEn: 'Which state do you reside in? (To uncover state-specific welfare schemes)',
      options: [
        { labelHi: 'उत्तर प्रदेश (UP)', labelEn: 'Uttar Pradesh', value: 'Uttar Pradesh' },
        { labelHi: 'बिहार (Bihar)', labelEn: 'Bihar', value: 'Bihar' },
        { labelHi: 'मध्य प्रदेश (MP)', labelEn: 'Madhya Pradesh', value: 'Madhya Pradesh' },
        { labelHi: 'राजस्थान (Rajasthan)', labelEn: 'Rajasthan', value: 'Rajasthan' },
        { labelHi: 'महाराष्ट्र (Maharashtra)', labelEn: 'Maharashtra', value: 'Maharashtra' },
        { labelHi: 'दिल्ली (Delhi)', labelEn: 'Delhi', value: 'Delhi' }
      ]
    });
  }

  // 2. Specific domain follow-up questions
  if (conceptId === 'girl_child') {
    questions.push({
      id: 'followup_daughter_age',
      parameterKey: 'daughter_age',
      questionHi: 'आपकी बेटी की आयु कितनी है?',
      questionEn: 'What is your daughter\'s age?',
      options: [
        { labelHi: '0 से 10 वर्ष (सुकन्या समृद्धि खाता)', labelEn: '0 to 10 Years (Sukanya Samriddhi)', value: '0_10' },
        { labelHi: '10 से 18 वर्ष (स्कूल शिक्षा एवं स्कॉलरशिप)', labelEn: '10 to 18 Years (School Education)', value: '10_18' },
        { labelHi: '18 वर्ष से अधिक (उच्च शिक्षा / विवाह सहायता)', labelEn: '18+ Years (College / Marriage Aid)', value: '18_plus' }
      ]
    });
  } else if (conceptId === 'farmer') {
    questions.push({
      id: 'followup_farmer_type',
      parameterKey: 'farmer_type',
      questionHi: 'आपको किस प्रकार की कृषि सहायता चाहिए?',
      questionEn: 'What type of agricultural assistance do you need?',
      options: [
        { labelHi: 'सालाना ₹6000 आर्थिक मदद (पीएम-किसान)', labelEn: '₹6000/yr Aid (PM-KISAN)', value: 'pm_kisan' },
        { labelHi: 'फसल नुकसान / बाढ़-सूखा मुआवजा (फसल बीमा)', labelEn: 'Crop Loss / Insurance (PMFBY)', value: 'crop_insurance' },
        { labelHi: 'सस्ता खेती ऋण (किसान क्रेडिट कार्ड - KCC)', labelEn: 'Low-interest Credit (KCC)', value: 'kcc_loan' },
        { labelHi: 'खाद, बीज, ट्रैक्टर या सिंचाई सब्सिडी', labelEn: 'Fertilizer, Seed, Tractor Subsidy', value: 'equipment_subsidy' }
      ]
    });
  } else if (conceptId === 'student') {
    questions.push({
      id: 'followup_student_class',
      parameterKey: 'student_class',
      questionHi: 'छात्र/छात्रा का वर्तमान शिक्षा स्तर क्या है?',
      questionEn: 'What is the student\'s current educational level?',
      options: [
        { labelHi: 'कक्षा 1 से 10वीं (प्री-मैट्रिक स्कॉलरशिप)', labelEn: 'Class 1 to 10 (Pre-Matric)', value: 'pre_matric' },
        { labelHi: '10वीं / 12वीं पास (पोस्ट-मैट्रिक स्कॉलरशिप)', labelEn: '10th / 12th Pass (Post-Matric)', value: 'post_matric' },
        { labelHi: 'कॉलेज / डिग्री / डिप्लोमा (उच्च शिक्षा)', labelEn: 'Degree / College (Higher Education)', value: 'higher_ed' },
        { labelHi: 'बालिका तकनीकी शिक्षा (प्रगति स्कॉलरशिप)', labelEn: 'Girls Tech Education (Pragati)', value: 'pragati_girls' }
      ]
    });
  } else if (conceptId === 'land_records') {
    questions.push({
      id: 'followup_land_service',
      parameterKey: 'land_size',
      questionHi: 'आपको जमीन से जुड़ा कौन सा काम करना है?',
      questionEn: 'Which land record service do you require?',
      options: [
        { labelHi: 'खतौनी नकल ऑनलाइन देखना/डाउनलोड करना', labelEn: 'Download Certified Khatauni Copy', value: 'khatauni_copy' },
        { labelHi: 'खसरा नंबर व भू-नक्शा (Land Map) देखना', labelEn: 'Check Khasra & Land Map', value: 'khasra_map' },
        { labelHi: 'दाखिल-खारिज (नामांतरण / Mutation) स्थिति', labelEn: 'Check Mutation / Dakhil-Kharij Status', value: 'mutation_status' }
      ]
    });
  } else if (conceptId === 'senior_citizen') {
    questions.push({
      id: 'followup_senior_age',
      parameterKey: 'beneficiary_type',
      questionHi: 'वरिष्ठ नागरिक की आयु क्या है?',
      questionEn: 'What is the senior citizen\'s age?',
      options: [
        { labelHi: '60 से 69 वर्ष (मासिक वृद्धावस्था पेंशन)', labelEn: '60 to 69 Years (Old Age Pension)', value: '60_69' },
        { labelHi: '70 वर्ष या अधिक (आयुष्मान वय वंदना ₹5 लाख फ्री इलाज + पेंशन)', labelEn: '70+ Years (Ayushman Free Care + Pension)', value: '70_plus' }
      ]
    });
  }

  // Max 2 follow up questions at once so user is not overwhelmed
  return questions.slice(0, 2);
}

/**
 * Returns citizen-friendly match explanations in Hindi and English
 */
export function getMatchReason(serviceId: string, conceptId: string | null, lang: 'hi' | 'en'): string {
  const matchReasonMap: Record<string, { hi: string; en: string }> = {
    'sukanya-samriddhi': {
      hi: 'यह योजना आपकी 10 वर्ष तक की बेटी के लिए सबसे सुरक्षित सरकारी बचत योजना है, जिसमें उच्च ब्याज दर और 18/21 वर्ष पर शिक्षा व विवाह हेतु कर-मुक्त राशि मिलती है।',
      en: 'This official government scheme provides high interest, tax-free savings for your daughter under 10 years, securing funds for higher education and marriage.'
    },
    'beti-bachao-beti-padhao': {
      hi: 'बालिकाओं की शिक्षा, स्वास्थ्य और सामाजिक सुरक्षा को बढ़ावा देने वाला राष्ट्रीय अभियान।',
      en: 'National initiative supporting girl child education, welfare, and social protection.'
    },
    'up-kanya-sumangala': {
      hi: 'उत्तर प्रदेश सरकार द्वारा बेटी के जन्म से लेकर स्नातक तक 6 चरणों में कुल ₹25,000 की वित्तीय सहायता।',
      en: 'Direct financial assistance of ₹25,000 across 6 stages from birth to graduation for daughters in Uttar Pradesh.'
    },
    'pragati-scholarship-girls': {
      hi: 'तकनीकी डिग्री या डिप्लोमा कर रही मेधावी छात्राओं को ₹50,000 वार्षिक सरकारी छात्रवृत्ति।',
      en: 'Annual ₹50,000 scholarship by AICTE for female students pursuing technical degree or diploma courses.'
    },
    'pm-kisan': {
      hi: 'सभी पात्र किसान परिवारों को सीधे बैंक खाते में ₹6,000 प्रति वर्ष (₹2,000 की 3 किस्तों में) की सुनिश्चित आय सहायता।',
      en: 'Direct annual income support of ₹6,000 (3 installments of ₹2,000) credited directly to eligible farmer bank accounts.'
    },
    'pm-fasal-bima': {
      hi: 'प्राकृतिक आपदा, बाढ़, सूखा या कीट प्रकोप से फसल क्षति होने पर किसानों को न्यूनतम प्रीमियम पर व्यापक बीमा सुरक्षा।',
      en: 'Comprehensive crop insurance protection against drought, flood, pests, and unseasonal weather at minimal premium.'
    },
    'kisan-credit-card': {
      hi: 'किसानों को मात्र 4% प्रभावी वार्षिक ब्याज पर खाद, बीज और कृषि आवश्यकताओं हेतु आसान संस्थागत ऋण।',
      en: 'Concessional institutional agricultural credit at an effective 4% annual interest rate for seeds, fertilizer, and farm needs.'
    },
    'up-bhulekh-khatauni': {
      hi: 'तहसील के चक्कर लगाए बिना अपने खेत/जमीन की प्रमाणित खतौनी नकल, खसरा व गाटा संख्या ऑनलाइन जांचें।',
      en: 'Access certified land records, Khatauni copy, and Khasra details online without visiting the revenue office.'
    },
    'national-scholarship-portal': {
      hi: '10वीं, 12वीं एवं कॉलेज विद्यार्थियों हेतु सभी केंद्रीय मंत्रालयों की सरकारी छात्रवृत्तियों का आधिकारिक एकल पोर्टल।',
      en: 'Unified single-window portal for all central government scholarships for 10th pass, 12th pass, and college students.'
    },
    'up-scholarship-portal': {
      hi: 'उत्तर प्रदेश के विद्यार्थियों हेतु प्री-मैट्रिक, पोस्ट-मैट्रिक एवं दशमोत्तर छात्रवृत्ति व शुल्क प्रतिपूर्ति।',
      en: 'Scholarship and fee reimbursement scheme for pre-matric, post-matric, and college students in Uttar Pradesh.'
    },
    'ignoaps-old-age-pension': {
      hi: '60 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों हेतु केंद्र एवं राज्य सरकार द्वारा प्रतिमाह सामाजिक सुरक्षा पेंशन।',
      en: 'Monthly financial assistance and old-age social security pension for senior citizens aged 60 and above.'
    },
    'ayushman-bharat-pmjay': {
      hi: 'प्रति परिवार प्रति वर्ष ₹5 लाख तक का देश भर के सूचीबद्ध अस्पतालों में पूरी तरह निःशुल्क कैशलेस इलाज (70+ बुजुर्गों हेतु विशेष वय वंदना कार्ड)।',
      en: 'Cashless secondary and tertiary hospital treatment up to ₹5 Lakh per year per family, including 70+ seniors under Vay Vandana.'
    },
    'ignwps-widow-pension': {
      hi: 'पति की मृत्यु के बाद निराश्रित एवं विधवा महिलाओं को गरिमापूर्ण जीवन हेतु प्रतिमाह सरकारी पेंशन सहायता।',
      en: 'Monthly financial pension support for widowed and destitute women to ensure basic livelihood security.'
    },
    'swavlamban-udid-divyang': {
      hi: 'दिव्यांगजनों हेतु राष्ट्रीय स्तर पर मान्य विशिष्ट दिव्यांगता पहचान पत्र (UDID), पेंशन व सरकारी लाभ हेतु अनिवार्य।',
      en: 'Nationally accepted Unique Disability ID (UDID) card entitling persons with disabilities to welfare schemes and assistive aids.'
    },
    'ration-card-onorc': {
      hi: 'राष्ट्रीय खाद्य सुरक्षा के अंतर्गत मुफ्त खाद्यान्न (गेहूं/चावल) एवं देश में किसी भी राशन दुकान से राशन लेने की सुविधा।',
      en: 'Subsidized and free foodgrains under NFSA with nationwide portability via One Nation One Ration Card.'
    },
    'pm-awas-yojana': {
      hi: 'कच्चे या बेघर परिवारों को पक्का मकान निर्माण हेतु ₹1.20 लाख से ₹2.5 लाख तक की सीधी सरकारी वित्तीय सब्सिडी।',
      en: 'Direct government financial grant from ₹1.20 Lakh to ₹2.5 Lakh for constructing a permanent pucca house.'
    },
    'eshram-card': {
      hi: 'असंगठित क्षेत्र के कामगारों (मजदूर, किसान, ड्राइवर, घरेलू कामगार) हेतु ₹2 लाख दुर्घटना बीमा व सरकारी कल्याणकारी योजनाएँ।',
      en: 'National database of unorganized workers offering ₹2 Lakh accidental death/disability coverage and welfare benefits.'
    },
    'pm-vishwakarma': {
      hi: 'पारंपरिक कारीगरों व शिल्पकारों (बढ़ई, लोहार, दर्जी, कुम्हार) को ₹15,000 टूलकिट सहायता और ₹3 लाख तक का सस्ता लोन।',
      en: 'Support for traditional artisans and craftspeople with ₹15,000 toolkit incentive and collateral-free loans up to ₹3 Lakh.'
    }
  };

  if (matchReasonMap[serviceId]) {
    return matchReasonMap[serviceId][lang];
  }

  if (conceptId && SYNONYM_CLUSTERS[conceptId]) {
    return lang === 'hi'
      ? `${SYNONYM_CLUSTERS[conceptId].conceptTitleHi} के अंतर्गत आपकी समस्या के समाधान हेतु यह सेवा उपलब्ध है।`
      : `Surfaced under ${SYNONYM_CLUSTERS[conceptId].conceptTitleEn} to address your specific problem requirement.`;
  }

  return lang === 'hi' 
    ? 'आपकी खोजी गई समस्या से संबंधित सत्यापित सरकारी सेवा।'
    : 'Verified government service matching your problem query.';
}

/**
 * Analyzes search query to detect underlying concept intent, apply typo correction,
 * and expand search terms across English, Hindi, and Hinglish.
 */
export function analyzeSearchIntent(query: string, filteredState?: string): SearchIntentAnalysis {
  const clean = normalizeSearchInput(query);
  const words = clean.split(' ').filter(w => w.length > 0);

  const detectedLanguage = detectLanguage(query);
  const inferredState = extractStateFromQuery(query);

  const correctedTerms: string[] = [];
  const normalizedWords = words.map(w => {
    if (PHONETIC_CORRECTIONS[w]) {
      correctedTerms.push(PHONETIC_CORRECTIONS[w]);
      return PHONETIC_CORRECTIONS[w];
    }
    return w;
  });

  const fullNormalizedQuery = normalizedWords.join(' ');

  let bestMatchedConcept: ConceptIntent | null = null;
  let highestMatchScore = 0;

  for (const cluster of Object.values(SYNONYM_CLUSTERS)) {
    let score = 0;

    for (const kw of cluster.matchedKeywords) {
      const kwLower = kw.toLowerCase();

      // Exact phrase match (e.g. "meri beti", "kisan subsidy")
      if (fullNormalizedQuery.includes(kwLower)) {
        score += kwLower.includes(' ') ? 14 : 7;
      }

      // Word-level exact or fuzzy match
      for (const word of normalizedWords) {
        if (word === kwLower) {
          score += 6;
        } else if (word.length >= 4 && kwLower.length >= 4) {
          const dist = levenshteinDistance(word, kwLower);
          const maxAllowedDist = word.length > 6 ? 2 : 1;
          if (dist <= maxAllowedDist) {
            score += 3;
            if (!correctedTerms.includes(kwLower)) {
              correctedTerms.push(kwLower);
            }
          }
        }
      }
    }

    if (score > highestMatchScore) {
      highestMatchScore = score;
      bestMatchedConcept = cluster;
    }
  }

  // Minimum threshold to claim an intent
  const isSpecificConcept = highestMatchScore >= 5;
  const activeConcept = isSpecificConcept ? bestMatchedConcept : null;

  const expandedKeywords = new Set<string>(normalizedWords);
  if (activeConcept) {
    for (const kw of activeConcept.matchedKeywords.slice(0, 15)) {
      expandedKeywords.add(kw.toLowerCase());
    }
  }

  // Generate context-aware follow up questions
  const effectiveState = inferredState || filteredState;
  const followUpQuestions = generateFollowUpQuestions(activeConcept?.id || null, effectiveState);

  const problemSummaryHi = activeConcept ? activeConcept.conceptTitleHi : 'सामान्य सरकारी सेवा खोज';
  const problemSummaryEn = activeConcept ? activeConcept.conceptTitleEn : 'General Public Services Search';

  return {
    normalizedQuery: fullNormalizedQuery,
    detectedConcept: activeConcept,
    expandedKeywords: Array.from(expandedKeywords),
    suggestedSchemeIds: activeConcept ? activeConcept.suggestedSchemeIds : [],
    isSpecificConcept,
    isGirlChildIntent: activeConcept?.id === 'girl_child',
    isFarmerIntent: activeConcept?.id === 'farmer',
    isStudentIntent: activeConcept?.id === 'student',
    isSeniorCitizenIntent: activeConcept?.id === 'senior_citizen',
    isWidowIntent: activeConcept?.id === 'widow',
    isDivyangIntent: activeConcept?.id === 'divyang',
    isRationIntent: activeConcept?.id === 'ration',
    isLandRecordIntent: activeConcept?.id === 'land_records',
    correctedTerms: Array.from(new Set(correctedTerms)),
    detectedLanguage,
    inferredState,
    followUpQuestions,
    problemSummaryHi,
    problemSummaryEn
  };
}
