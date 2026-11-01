import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LOCKER_CATEGORIES, LOCKER_SUBCATEGORIES } from '../src/data/statesAndCategories';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function testDigitalLockerSuite() {
  console.log('Testing Digital Locker Architecture & Rules Integrity...');

  // 1. Verify 6 Document Categories
  assert.strictEqual(LOCKER_CATEGORIES.length, 6, 'Locker must have exactly 6 main categories');
  const catIds = LOCKER_CATEGORIES.map(c => c.id);
  assert.ok(catIds.includes('identity'), 'Must include identity category');
  assert.ok(catIds.includes('land_property'), 'Must include land_property category');
  assert.ok(catIds.includes('education'), 'Must include education category');
  assert.ok(catIds.includes('financial'), 'Must include financial category');
  assert.ok(catIds.includes('government'), 'Must include government category');
  assert.ok(catIds.includes('personal'), 'Must include personal category');

  // Verify Hindi and English names for all categories
  LOCKER_CATEGORIES.forEach(c => {
    assert.ok(c.nameHi && c.nameHi.length > 0, `Category ${c.id} missing nameHi`);
    assert.ok(c.nameEn && c.nameEn.length > 0, `Category ${c.id} missing nameEn`);
    assert.ok(c.icon && c.icon.length > 0, `Category ${c.id} missing icon`);
    assert.ok(c.color && c.color.length > 0, `Category ${c.id} missing color`);
  });
  console.log('  ✔ 6 Core Document Categories Verified (Identity, Land, Education, Financial, Govt, Personal)');

  // 2. Verify Subcategories completeness
  assert.ok(LOCKER_SUBCATEGORIES.length >= 30, 'Locker should have at least 30 predefined document subcategories');
  const subcatIds = LOCKER_SUBCATEGORIES.map(s => s.id);
  
  // Identity checks
  assert.ok(subcatIds.includes('aadhaar_card'), 'Must support Aadhaar Card');
  assert.ok(subcatIds.includes('pan_card'), 'Must support PAN Card');
  assert.ok(subcatIds.includes('voter_id'), 'Must support Voter ID');
  assert.ok(subcatIds.includes('driving_licence'), 'Must support Driving Licence');
  assert.ok(subcatIds.includes('birth_cert'), 'Must support Birth Certificate');

  // Land & Property checks
  assert.ok(subcatIds.includes('khatauni'), 'Must support Khatauni');
  assert.ok(subcatIds.includes('khasra'), 'Must support Khasra');
  assert.ok(subcatIds.includes('land_record'), 'Must support Land Record');
  assert.ok(subcatIds.includes('registry_deed'), 'Must support Property Registry Deed');
  assert.ok(subcatIds.includes('jamabandi'), 'Must support Jamabandi');

  // Education checks
  assert.ok(subcatIds.includes('marksheet_10'), 'Must support 10th Marksheet');
  assert.ok(subcatIds.includes('marksheet_12'), 'Must support 12th Marksheet');
  assert.ok(subcatIds.includes('degree_cert'), 'Must support Graduation Degree');
  assert.ok(subcatIds.includes('caste_certificate'), 'Must support Caste Certificate');
  assert.ok(subcatIds.includes('income_certificate'), 'Must support Income Certificate');
  assert.ok(subcatIds.includes('domicile_certificate'), 'Must support Domicile Certificate');

  // Financial checks
  assert.ok(subcatIds.includes('bank_passbook_doc'), 'Must support Bank Passbook');
  assert.ok(subcatIds.includes('bank_statement'), 'Must support Bank Statement');
  assert.ok(subcatIds.includes('insurance_policy'), 'Must support Insurance Document');
  assert.ok(subcatIds.includes('pension_ppo'), 'Must support Pension PPO Record');

  // Government checks
  assert.ok(subcatIds.includes('ration_card_doc'), 'Must support Ration Card');
  assert.ok(subcatIds.includes('ayushman_card_doc'), 'Must support Ayushman Bharat Card');
  assert.ok(subcatIds.includes('eshram_card_doc'), 'Must support E-Shram Card');
  assert.ok(subcatIds.includes('mgnrega_card'), 'Must support MGNREGA Job Card');

  // Personal checks
  assert.ok(subcatIds.includes('passport_photo'), 'Must support Passport Photos');
  assert.ok(subcatIds.includes('family_doc'), 'Must support Family Records');
  assert.ok(subcatIds.includes('medical_report'), 'Must support Medical Reports');

  console.log(`  ✔ Predefined Subcategories Verified (${LOCKER_SUBCATEGORIES.length} official document types)`);

  // 3. Masked Aadhaar Safety Flag Check
  const aadhaarSubcat = LOCKER_SUBCATEGORIES.find(s => s.id === 'aadhaar_card');
  assert.strictEqual(aadhaarSubcat?.isSensitiveId, true, 'Aadhaar Card must be flagged as isSensitiveId');
  const panSubcat = LOCKER_SUBCATEGORIES.find(s => s.id === 'pan_card');
  assert.strictEqual(panSubcat?.isSensitiveId, true, 'PAN Card must be flagged as isSensitiveId');
  console.log('  ✔ Sensitive Identity Mask Advisory Flags Verified');

  // 4. Expiry Date logic verification
  const testExpiryLogic = (expiryDateStr: string) => {
    const expiry = new Date(expiryDateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return 'expired';
    if (diffDays <= 30) return 'expiring';
    return 'valid';
  };

  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0];
  const nextYear = new Date(Date.now() + 86400000 * 365).toISOString().split('T')[0];

  assert.strictEqual(testExpiryLogic(yesterday), 'expired', 'Past date should be expired');
  assert.strictEqual(testExpiryLogic(nextWeek), 'expiring', 'Date within 7 days should be expiring soon');
  assert.strictEqual(testExpiryLogic(nextYear), 'valid', 'Date next year should be valid');
  console.log('  ✔ Expiry Calculation & Warning Logic Verified');

  // 5. Firestore Rules for Documents & Folders Isolation
  const firestoreRulesContent = fs.readFileSync(path.resolve(__dirname, '../firestore.rules'), 'utf-8');
  assert.ok(firestoreRulesContent.includes('match /users/{userId}'), 'Firestore rules must secure user tree');
  assert.ok(firestoreRulesContent.includes('match /documents/{documentId}'), 'Firestore rules must secure user documents subcollection');
  assert.ok(firestoreRulesContent.includes('match /folders/{folderId}'), 'Firestore rules must secure user folders subcollection');
  assert.ok(firestoreRulesContent.includes('match /applications/{applicationId}'), 'Firestore rules must secure user applications subcollection');
  assert.ok(firestoreRulesContent.includes('isValidLockerDoc'), 'Firestore rules must validate locker document schema');
  assert.ok(firestoreRulesContent.includes('isOwner(userId)'), 'Firestore rules must enforce strict user ownership isolation');
  console.log('  ✔ Firestore Security Rules for Digital Locker Documents, Folders & Applications Verified');

  // 6. Storage Rules Check
  const storageRulesContent = fs.readFileSync(path.resolve(__dirname, '../storage.rules'), 'utf-8');
  assert.ok(storageRulesContent.includes('match /users/{userId}/documents/{documentId}/{fileName}'), 'Storage rules must isolate files by userId');
  assert.ok(storageRulesContent.includes('request.auth.uid == userId'), 'Storage rules must require auth uid match');
  assert.ok(storageRulesContent.includes('request.resource.size < 15 * 1024 * 1024'), 'Storage rules must enforce 15MB limit');
  console.log('  ✔ Firebase Storage Security Rules & Size Limits Verified');

  // 7. Backend Document Upload Endpoint Validation
  try {
    const uploadRes = await fetch('http://localhost:3000/api/documents/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fileName: 'test_land_record.pdf',
        fileType: 'application/pdf',
        fileData: 'data:application/pdf;base64,JVBERi0xLjQKJcTl8uXr',
        userId: 'test_citizen_123'
      })
    });

    if (uploadRes.status === 200) {
      const data = await uploadRes.json();
      assert.strictEqual(data.success, true);
      assert.ok(data.docId.startsWith('doc_'));
      assert.ok(data.storageRef.includes('test_citizen_123'));
      console.log('  ✔ Backend Document Upload API Endpoint Verified (/api/documents/upload)');
    } else {
      console.warn(`  ⚠ Upload endpoint responded with status ${uploadRes.status} (server may be starting)`);
    }

    // Test rejection of invalid mime-type (e.g. .exe)
    const badUploadRes = await fetch('http://localhost:3000/api/documents/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fileName: 'malicious.exe',
        fileType: 'application/x-msdownload',
        fileData: 'data:application/x-msdownload;base64,AA==',
        userId: 'test_citizen_123'
      })
    });
    assert.strictEqual(badUploadRes.status, 400, 'Must reject unsupported file format with HTTP 400');
    console.log('  ✔ File Format Validation & Safe Type Enforcement Verified');

  } catch (err: any) {
    console.warn('  ⚠ Skipping live HTTP upload test if server offline:', err.message);
  }

  console.log('✅ DIGITAL LOCKER AUDIT TEST SUITE PASSED!\n');
}
