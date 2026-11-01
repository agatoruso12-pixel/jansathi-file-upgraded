import { testTranslationCompleteness } from './translation.test';
import { testDomainVerification } from './domainVerification.test';
import { testSearchEngineLogic } from './search.test';
import { testSecurityRulesIntegrity } from './securityRules.test';
import { testAdminSecurity } from './adminSecurity.test';
import { testDigitalLockerSuite } from './locker.test';
import { testUserIsolationSuite } from './userIsolation.test';
import { testSmartSearchEngine } from './smartSearch.test';
import { testNewFeaturesSuite } from './newFeatures.test';

async function runAllTests() {
  console.log('====================================================');
  console.log('  JANSAATHI (जनसाथी) — AUTOMATED AUDIT TEST SUITE');
  console.log('====================================================\n');

  let passed = 0;
  const total = 9;

  try {
    testTranslationCompleteness();
    passed++;
    console.log('');

    testDomainVerification();
    passed++;
    console.log('');

    await testSearchEngineLogic();
    passed++;
    console.log('');

    testSecurityRulesIntegrity();
    passed++;
    console.log('');

    await testAdminSecurity();
    passed++;
    console.log('');

    await testDigitalLockerSuite();
    passed++;
    console.log('');

    await testUserIsolationSuite();
    passed++;
    console.log('');

    testSmartSearchEngine();
    passed++;
    console.log('');

    testNewFeaturesSuite();
    passed++;
    console.log('');

    console.log('====================================================');
    console.log(`  ALL ${passed}/${total} COMPREHENSIVE TEST SUITES PASSED!`);
    console.log('====================================================');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ AUDIT TEST FAILURE:', error);
    process.exit(1);
  }
}

runAllTests();
