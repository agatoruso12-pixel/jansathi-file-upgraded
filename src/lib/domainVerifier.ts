import { SourceType } from '../types';

/**
 * Enhanced Domain Verification Layer for Indian Public Services.
 * Enforces strict separation between individually audited apex portals,
 * candidate sovereign domains (.gov.in/.nic.in), institutional domains (.ac.in/.res.in),
 * third-party websites, and suspicious/phishing clones.
 */

// Individually verified and manually audited apex and state government portals
export const INDIVIDUALLY_AUDITED_PORTALS = new Set([
  'uidai.gov.in',
  'myaadhaar.uidai.gov.in',
  'incometax.gov.in',
  'eportal.incometax.gov.in',
  'pmkisan.gov.in',
  'beneficiary.nha.gov.in',
  'nha.gov.in',
  'pmaymis.gov.in',
  'pmayg.nic.in',
  'scholarships.gov.in',
  'eshram.gov.in',
  'pmjdy.gov.in',
  'indiapost.gov.in',
  'sarathi.parivahan.gov.in',
  'parivahan.gov.in',
  'nfsa.gov.in',
  'udyamregistration.gov.in',
  'digilocker.gov.in',
  'www.digilocker.gov.in',
  'npscra.nsdl.co.in',
  'enps.nsdl.com',
  'pmvishwakarma.gov.in',
  'nsap.nic.in',
  'edistrict.up.gov.in',
  'upbhulekh.gov.in',
  'meeseva.ap.gov.in',
  'meeseva.telangana.gov.in',
  'serviceonline.gov.in',
  'serviceonline.bihar.gov.in',
  'digitalgujarat.gov.in',
  'saralharyana.gov.in',
  'sevasindhu.karnataka.gov.in',
  'edistrict.wb.gov.in',
  'edistrict.delhigovt.nic.in',
  'anyror.gujarat.gov.in',
  'dharani.telangana.gov.in',
  'banglarbhumi.gov.in',
  'bhulekh.mahabhumi.gov.in',
  'apnakhata.rajasthan.gov.in',
  'biharbhumi.bihar.gov.in',
  'mpbhulekh.gov.in',
  'bhuiyan.cg.nic.in',
  'swavlambancard.gov.in',
  'pmfby.gov.in',
  'scholarship.up.gov.in',
  'sspension.up.gov.in',
  'voters.eci.gov.in'
]);

// Non-governmental institutional suffixes (academic, research, military)
// These MUST NOT be classified as government citizen service portals
const INSTITUTIONAL_SUFFIXES = [
  '.ac.in',
  '.edu.in',
  '.res.in',
  '.mil.in'
];

// Suspicious clone / phishing patterns
const SUSPICIOUS_PATTERNS = [
  /blogspot\./i,
  /wordpress\./i,
  /wixsite\./i,
  /sites\.google\./i,
  /\.xyz$/i,
  /\.top$/i,
  /\.tk$/i,
  /\.ml$/i,
  /\.ga$/i,
  /\.cf$/i,
  /sarkari-yojana.*\.com/i,
  /pm-kisan.*\.org/i,
  /yojana-apply.*\.in/i,
  /online-aadhaar.*\.com/i
];

export interface DomainCheckResult {
  url: string;
  domain: string;
  sourceType: SourceType;
  isOfficialGov: boolean;
  isIndividuallyVerified: boolean;
  trustScore: number; // 0 to 100
  badgeLabelEn: string;
  badgeLabelHi: string;
  badgeColor: 'emerald' | 'blue' | 'amber' | 'slate' | 'rose';
  verificationNoteEn: string;
  verificationNoteHi: string;
}

export function extractDomain(url: string): string {
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    return parsed.hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return url.replace(/^(?:https?:\/\/)?(?:www\.)?/i, '').split('/')[0].split('?')[0].toLowerCase();
  }
}

export function verifyGovernmentSource(url: string): DomainCheckResult {
  if (!url || typeof url !== 'string') {
    return {
      url: '',
      domain: '',
      sourceType: 'suspicious',
      isOfficialGov: false,
      isIndividuallyVerified: false,
      trustScore: 0,
      badgeLabelEn: 'Invalid URL',
      badgeLabelHi: 'अमान्य लिंक',
      badgeColor: 'rose',
      verificationNoteEn: 'The provided URL is invalid or malformed.',
      verificationNoteHi: 'प्रदान किया गया लिंक अमान्य अथवा त्रुटिपूर्ण है।'
    };
  }

  const domain = extractDomain(url);

  // 1. Phishing & Suspicious clones
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(domain)) {
      return {
        url,
        domain,
        sourceType: 'suspicious',
        isOfficialGov: false,
        isIndividuallyVerified: false,
        trustScore: 10,
        badgeLabelEn: 'Suspicious / Untrusted',
        badgeLabelHi: 'संदिग्ध / गैर-सरकारी प्रतिरूप',
        badgeColor: 'rose',
        verificationNoteEn: 'Security Warning: This appears to be an unofficial or cloned domain. Never submit personal details, OTPs, or payment here.',
        verificationNoteHi: 'सुरक्षा चेतावनी: यह एक अनाधिकारिक अथवा प्रतिरूप वेबसाइट प्रतीत होती है। यहां कभी भी व्यक्तिगत जानकारी, ओटीपी या शुल्क न दें।'
      };
    }
  }

  // 2. Individually Audited & Verified Apex/State Portals
  if (INDIVIDUALLY_AUDITED_PORTALS.has(domain)) {
    return {
      url,
      domain,
      sourceType: 'individually_verified',
      isOfficialGov: true,
      isIndividuallyVerified: true,
      trustScore: 100,
      badgeLabelEn: 'Individually Verified Government Portal',
      badgeLabelHi: 'सत्यापित आधिकारिक सरकारी पोर्टल',
      badgeColor: 'emerald',
      verificationNoteEn: 'Audited and confirmed Indian sovereign public service portal.',
      verificationNoteHi: 'परीक्षित एवं सत्यापित भारत सरकार का आधिकारिक लोक सेवा पोर्टल।'
    };
  }

  // 3. Official Government Domain Candidates (.gov.in / .nic.in)
  if (domain.endsWith('.gov.in') || domain.endsWith('.nic.in') || domain === 'gov.in' || domain === 'nic.in') {
    return {
      url,
      domain,
      sourceType: 'candidate_gov',
      isOfficialGov: true,
      isIndividuallyVerified: false,
      trustScore: 85,
      badgeLabelEn: 'Official Government Domain Candidate (.gov.in/.nic.in)',
      badgeLabelHi: 'सरकारी संप्रभु डोमेन (.gov.in/.nic.in)',
      badgeColor: 'blue',
      verificationNoteEn: 'Registered under Indian sovereign namespace (.gov.in/.nic.in). Confirm scheme details on department page.',
      verificationNoteHi: 'भारतीय संप्रभु डोमेन (.gov.in/.nic.in) के अंतर्गत पंजीकृत। विभाग पृष्ठ पर विवरण सत्यापित करें।'
    };
  }

  // 4. Other Institutional Domains (.ac.in / .edu.in / .res.in / .mil.in)
  const isInstitutional = INSTITUTIONAL_SUFFIXES.some(suffix => domain.endsWith(suffix));
  if (isInstitutional) {
    return {
      url,
      domain,
      sourceType: 'other_institutional',
      isOfficialGov: false,
      isIndividuallyVerified: false,
      trustScore: 60,
      badgeLabelEn: 'Academic / Research Institution (.ac.in / .res.in)',
      badgeLabelHi: 'शैक्षणिक / अनुसंधान संस्थान (.ac.in / .res.in)',
      badgeColor: 'slate',
      verificationNoteEn: 'Educational, research, or academic institute domain. Not a designated public service or scheme application portal.',
      verificationNoteHi: 'शैक्षणिक अथवा अनुसंधान संस्थान डोमेन। यह नागरिक सेवा या योजना आवेदन का आधिकारिक पोर्टल नहीं है।'
    };
  }

  // 5. Generic Third-Party / News / Aggregator
  if (domain.endsWith('.org') || domain.endsWith('.com') || domain.endsWith('.in') || domain.endsWith('.net')) {
    return {
      url,
      domain,
      sourceType: 'third_party',
      isOfficialGov: false,
      isIndividuallyVerified: false,
      trustScore: 40,
      badgeLabelEn: 'Third-party / Informational Source',
      badgeLabelHi: 'तृतीय-पक्ष / सूचनात्मक स्रोत',
      badgeColor: 'amber',
      verificationNoteEn: 'Notice: This is a third-party non-governmental website. Always apply exclusively on official .gov.in portals.',
      verificationNoteHi: 'सूचना: यह एक गैर-सरकारी निजी अथवा सूचनात्मक वेबसाइट है। अंतिम आवेदन केवल आधिकारिक .gov.in पोर्टल पर ही करें।'
    };
  }

  // 6. Verification Pending fallback
  return {
    url,
    domain,
    sourceType: 'verification_pending',
    isOfficialGov: false,
    isIndividuallyVerified: false,
    trustScore: 50,
    badgeLabelEn: 'Verification Pending',
    badgeLabelHi: 'सत्यापन प्रक्रियाधीन',
    badgeColor: 'amber',
    verificationNoteEn: 'Unclassified domain under active verification. Cross-verify with relevant Ministry portals.',
    verificationNoteHi: 'अवर्गीकृत डोमेन जिसकी समीक्षा जारी है। संबंधित मंत्रालय के मुख्य पोर्टल से पुष्टि करें।'
  };
}
