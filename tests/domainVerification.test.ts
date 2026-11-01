import { verifyGovernmentSource, extractDomain } from '../src/lib/domainVerifier';

export function testDomainVerification() {
  console.log('--- RUNNING TEST: Domain Verification & Granular Security ---');

  // 1. Individually Audited Portals
  const apexPortals = [
    'https://myaadhaar.uidai.gov.in',
    'https://pmkisan.gov.in',
    'https://beneficiary.nha.gov.in',
    'https://edistrict.up.gov.in',
    'https://scholarships.gov.in',
    'https://sarathi.parivahan.gov.in',
    'https://digilocker.gov.in'
  ];

  for (const url of apexPortals) {
    const res = verifyGovernmentSource(url);
    if (!res.isIndividuallyVerified || res.sourceType !== 'individually_verified') {
      throw new Error(`Expected ${url} to be classified as individually_verified, got ${res.sourceType}`);
    }
    if (res.trustScore !== 100) {
      throw new Error(`Expected trust score 100 for individually audited ${url}, got ${res.trustScore}`);
    }
  }

  // 2. Candidate Sovereign Domains (.gov.in / .nic.in not yet hand-audited)
  const candidateUrls = [
    'https://randomdepartment.gov.in',
    'https://statedivision.nic.in'
  ];

  for (const url of candidateUrls) {
    const res = verifyGovernmentSource(url);
    if (res.sourceType !== 'candidate_gov' || !res.isOfficialGov || res.isIndividuallyVerified) {
      throw new Error(`Expected ${url} to be candidate_gov, got ${res.sourceType}`);
    }
    if (res.trustScore !== 85) {
      throw new Error(`Expected trust score 85 for candidate ${url}, got ${res.trustScore}`);
    }
  }

  // 3. Other Institutional Domains (.ac.in, .res.in, .edu.in)
  // Must NOT be labeled as official government portal
  const institutionalUrls = [
    'https://iisc.ac.in',
    'https://isro.res.in',
    'https://delhi.edu.in'
  ];

  for (const url of institutionalUrls) {
    const res = verifyGovernmentSource(url);
    if (res.sourceType !== 'other_institutional' || res.isOfficialGov) {
      throw new Error(`Expected ${url} to be other_institutional and isOfficialGov=false, got ${res.sourceType}`);
    }
    if (res.trustScore > 60) {
      throw new Error(`Expected non-governmental trust score for institutional ${url}`);
    }
  }

  // 4. Suspicious & Phishing patterns
  const suspiciousUrls = [
    'https://sarkari-yojana-apply.xyz',
    'https://free-ration-card.blogspot.com',
    'https://pm-kisan-online.top',
    'https://online-aadhaar-portal.com'
  ];

  for (const url of suspiciousUrls) {
    const res = verifyGovernmentSource(url);
    if (res.isOfficialGov || res.sourceType !== 'suspicious') {
      throw new Error(`Expected suspicious URL ${url} to be classified as suspicious, got ${res.sourceType}`);
    }
    if (res.trustScore > 20) {
      throw new Error(`Expected low trust score for suspicious URL ${url}`);
    }
  }

  // 5. Invalid / Malformed URLs
  const invalidRes = verifyGovernmentSource('');
  if (invalidRes.sourceType !== 'suspicious' || invalidRes.trustScore !== 0) {
    throw new Error('Empty URL failed invalid handling');
  }

  // 6. Domain extractor
  const extracted = extractDomain('https://www.incometax.gov.in/iec/fposervices?tab=active');
  if (extracted !== 'incometax.gov.in') {
    throw new Error(`extractDomain failed: expected "incometax.gov.in", got "${extracted}"`);
  }

  console.log('✓ Granular Domain Verification Tests Passed: Apex portals, candidates, institutions, phishing, and malformed URLs verified.');
  return true;
}
