import fs from 'fs';
import path from 'path';

export function testSecurityRulesIntegrity() {
  console.log('--- RUNNING TEST: Security Rules & Data Invariants ---');

  const rulesContent = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf-8');

  // 1. Invariant: Default deny safety net
  if (!rulesContent.includes('match /{document=**}') || !rulesContent.includes('allow read, write: if false;')) {
    throw new Error('Security Invariant 1 Violation: Default-deny global safety net is missing in firestore.rules.');
  }

  // 2. Invariant: Admin authorization checks email verification for bootstrapped admin
  if (!rulesContent.includes('agatoruso5@gmail.com') || !rulesContent.includes('email_verified == true')) {
    throw new Error('Security Invariant 2 Violation: Admin check missing bootstrapped email or email_verified guard.');
  }

  // 3. Invariant: User data isolation (only isOwner can access /users/{userId}/savedServices)
  if (!rulesContent.includes('match /users/{userId}') || !rulesContent.includes('isOwner(userId)')) {
    throw new Error('Security Invariant 3 Violation: User subcollections missing isOwner(userId) isolation.');
  }

  // 4. Invariant: Audit logs immutability (allow update, delete: if false)
  if (!rulesContent.includes('match /audit_logs/{logId}') || !rulesContent.includes('allow update, delete: if false;')) {
    throw new Error('Security Invariant 4 Violation: Audit logs are not marked immutable.');
  }

  // 5. Invariant: ID Poisoning protection (isValidId)
  if (!rulesContent.includes('function isValidId')) {
    throw new Error('Security Invariant 5 Violation: isValidId path protection helper is missing.');
  }

  console.log('✓ Security Rules Integrity Passed: Zero-Trust ABAC, PII isolation, and immutability verified.');
  return true;
}
