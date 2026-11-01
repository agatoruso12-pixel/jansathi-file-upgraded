import { TRANSLATIONS } from '../src/lib/i18n';

export function testTranslationCompleteness() {
  console.log('--- RUNNING TEST: Translation Key Completeness ---');
  const hiKeys = Object.keys(TRANSLATIONS.hi) as (keyof typeof TRANSLATIONS.hi)[];
  const enKeys = Object.keys(TRANSLATIONS.en) as (keyof typeof TRANSLATIONS.en)[];

  // 1. Check matching key count
  if (hiKeys.length !== enKeys.length) {
    throw new Error(`Key count mismatch: Hindi has ${hiKeys.length} keys, English has ${enKeys.length} keys.`);
  }

  // 2. Check every Hindi key exists in English
  for (const key of hiKeys) {
    if (!(key in TRANSLATIONS.en)) {
      throw new Error(`Missing English translation for key: "${key}"`);
    }
    const val = TRANSLATIONS.en[key];
    if (typeof val !== 'string' || val.trim().length === 0) {
      throw new Error(`Empty English translation for key: "${key}"`);
    }
  }

  // 3. Check every English key exists in Hindi
  for (const key of enKeys) {
    if (!(key in TRANSLATIONS.hi)) {
      throw new Error(`Missing Hindi translation for key: "${key}"`);
    }
    const val = TRANSLATIONS.hi[key];
    if (typeof val !== 'string' || val.trim().length === 0) {
      throw new Error(`Empty Hindi translation for key: "${key}"`);
    }
  }

  console.log(`✓ Translation Completeness Passed: ${hiKeys.length} keys verified across Hindi and English.`);
  return true;
}
