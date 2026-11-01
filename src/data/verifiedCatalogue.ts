import { GovernmentService } from '../types';

export const VERIFIED_GOVERNMENT_CATALOGUE: GovernmentService[] = [
  {
    id: 'aadhaar-update',
    titleHi: 'आधार कार्ड ऑनलाइन सुधार एवं नया नामांकन',
    titleEn: 'Aadhaar Card Online Update and Enrollment (UIDAI)',
    departmentHi: 'भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI), इलेक्ट्रॉनिक्स एवं आईटी मंत्रालय',
    departmentEn: 'Unique Identification Authority of India (UIDAI), Ministry of Electronics & IT',
    category: 'identity',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'नाम, जन्मतिथि, पता एवं मोबाइल नंबर सुधारें या नजदीकी आधार केंद्र पर बायोमेट्रिक अपडेट कराएं।',
    shortDescEn: 'Update address, mobile number, demographic data, or locate nearest Aadhaar Seva Kendra for biometrics.',
    benefitsHi: 'सरकारी योजनाओं में प्रत्यक्ष लाभ अंतरण (DBT), सिम कार्ड, बैंक खाता और सभी प्रमाण पत्रों के लिए अनिवार्य पहचान।',
    benefitsEn: 'Universal proof of identity & address, mandatory for Direct Benefit Transfer (DBT) subsidies and accounts.',
    eligibilityCriteriaHi: [
      'भारत का कोई भी नागरिक या विगत 182 दिनों से भारत में रह रहा व्यक्ति।',
      'ऑनलाइन पते के सुधार के लिए आधार में सक्रिय मोबाइल नंबर लिंक होना अनिवार्य है।'
    ],
    eligibilityCriteriaEn: [
      'Any resident citizen of India or foreigner residing in India for 182+ days.',
      'Active mobile number linked with Aadhaar required for online OTP-based address updates.'
    ],
    requiredDocuments: ['aadhaar', 'domicile_cert', 'photos'],
    fee: 'ऑनलाइन पता सुधार: ₹50 | केंद्र पर बायोमेट्रिक: ₹100 | नया नामांकन: पूर्णतः निःशुल्क',
    officialUrl: 'https://myaadhaar.uidai.gov.in',
    sourceDomain: 'myaadhaar.uidai.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-15',
    isPublished: true,
    stepsHi: [
      'myAadhaar आधिकारिक पोर्टल (myaadhaar.uidai.gov.in) पर जाएं।',
      'अपना 12 अंकों का आधार नंबर दर्ज करें और पंजीकृत मोबाइल पर आए OTP से लॉगिन करें।',
      '"Update Address in your Aadhaar" विकल्प चुनें।',
      'वैध पता प्रमाण पत्र (बिजली बिल, राशन कार्ड, बैंक पासबुक) की स्व-प्रमाणित प्रति अपलोड करें।',
      '₹50 का ऑनलाइन शुल्क भुगतान करें और URN (अपडेट अनुरोध नंबर) सुरक्षित रखें।'
    ],
    stepsEn: [
      'Visit the official myAadhaar portal (myaadhaar.uidai.gov.in).',
      'Log in using your 12-digit Aadhaar number and the OTP sent to your linked mobile.',
      'Select "Update Address in your Aadhaar".',
      'Upload a clear self-attested proof of address (electricity bill, bank passbook, or ration card).',
      'Pay ₹50 nominal fee and save the Update Request Number (URN) to track status.'
    ],
    helpline: '1947 (टोल-फ्री)'
  },
  {
    id: 'instant-epan',
    titleHi: 'निःशुल्क तत्काल ई-पैन कार्ड (Instant e-PAN)',
    titleEn: 'Instant e-PAN Card via Aadhaar (Income Tax Department)',
    departmentHi: 'आयकर विभाग, वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Income Tax Department, Ministry of Finance, Government of India',
    category: 'identity',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'आधार ई-केवाईसी के माध्यम से मात्र 10 मिनट में डिजिटल पैन कार्ड बिल्कुल मुफ्त प्राप्त करें।',
    shortDescEn: 'Get a valid digital Permanent Account Number (PAN) within 10 minutes free of charge using Aadhaar e-KYC.',
    benefitsHi: 'बैंक खाता खोलने, छात्रवृत्ति प्राप्त करने एवं वित्तीय लेनदेन के लिए कानूनी रूप से पूर्णतः मान्य पैन कार्ड।',
    benefitsEn: 'Legally valid digital PAN PDF card for banking, scholarship credits, and IT filings.',
    eligibilityCriteriaHi: [
      'आवेदक के पास पहले से कोई पैन कार्ड आवंटित नहीं होना चाहिए।',
      'आधार कार्ड में पूरा जन्म वर्ष, महीना व दिन दर्ज होना चाहिए और मोबाइल नंबर लिंक होना चाहिए।',
      'आयु 18 वर्ष या उससे अधिक होनी चाहिए।'
    ],
    eligibilityCriteriaEn: [
      'Applicant must never have been allotted a PAN before.',
      'Aadhaar must have full date of birth and an active linked mobile number.',
      'Applicant must be at least 18 years old.'
    ],
    requiredDocuments: ['aadhaar'],
    fee: 'पूर्णतः निःशुल्क (₹0 Free of Cost)',
    officialUrl: 'https://www.incometax.gov.in/iec/fposervices/#/pre-login/instant-e-pan',
    sourceDomain: 'incometax.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-20',
    isPublished: true,
    stepsHi: [
      'आयकर ई-फाइलिंग पोर्टल (incometax.gov.in) पर "Instant e-PAN" पर क्लिक करें।',
      '"Get New e-PAN" बटन पर क्लिक करें।',
      'अपना 12 अंकों का आधार नंबर दर्ज कर नियम व शर्तें स्वीकार करें।',
      'मोबाइल पर आए 6 अंकों के आधार OTP को प्रविष्ट कर सत्यापन करें।',
      'विवरण जांचकर सबमिट करें। 10 मिनट बाद इसी पोर्टल से ई-पैन PDF डाउनलोड करें।'
    ],
    stepsEn: [
      'Go to the Income Tax e-Filing portal and select "Instant e-PAN".',
      'Click on "Get New e-PAN".',
      'Enter your 12-digit Aadhaar number and agree to terms.',
      'Enter the 6-digit Aadhaar OTP sent to your registered mobile.',
      'Confirm the demographic details and submit. Download your signed e-PAN within 10 minutes.'
    ],
    helpline: '1800 180 1961'
  },
  {
    id: 'pm-kisan',
    titleHi: 'प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)',
    titleEn: 'PM-KISAN Samman Nidhi Yojana',
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Agriculture & Farmers Welfare, Government of India',
    category: 'agriculture',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'पात्र किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता (₹2,000 की 3 समान किस्तों में प्रत्यक्ष बैंक खाते में)।',
    shortDescEn: 'Financial benefit of ₹6,000 per year in three equal 4-monthly installments of ₹2,000 directly transferred to eligible farmer bank accounts.',
    benefitsHi: 'प्रत्यक्ष लाभ अंतरण (DBT) द्वारा बीज, खाद एवं कृषि आवश्यकताओं हेतु आर्थिक सुरक्षा।',
    benefitsEn: 'Direct DBT cash support into bank accounts for seeds, fertilizers, and farming inputs.',
    eligibilityCriteriaHi: [
      'सभी भू-स्वामी किसान परिवार जिनके नाम कृषि योग्य भूमि दर्ज है।',
      'ई-केवाईसी (e-KYC) पूर्ण होना और बैंक खाते का आधार व एनपीसीआई (NPCI) से लिंक होना अनिवार्य है।',
      'संवैधानिक पदधारक, आयकर दाता और ₹10,000 से अधिक मासिक पेंशनभोगी अपात्र हैं।'
    ],
    eligibilityCriteriaEn: [
      'All landholder farmer families with cultivable landholding in revenue records.',
      'Mandatory completed Aadhaar e-KYC and Aadhaar-seeded bank account on NPCI mapper.',
      'Institutional landholders, income tax payers, and pensioners with >₹10,000/mo are excluded.'
    ],
    requiredDocuments: ['aadhaar', 'land_record', 'bank_passbook'],
    fee: 'पोर्टल पर स्व-पंजीकरण निःशुल्क (CSC केंद्र पर नाममात्र ₹15)',
    officialUrl: 'https://pmkisan.gov.in',
    sourceDomain: 'pmkisan.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-25',
    isPublished: true,
    stepsHi: [
      'पीएम-किसान पोर्टल (pmkisan.gov.in) पर "Farmers Corner" में जाएं।',
      '"New Farmer Registration" पर क्लिक करें और ग्रामीण/शहरी क्षेत्र चुनें।',
      'आधार नंबर व मोबाइल नंबर दर्ज कर राज्य चुनें और OTP सत्यापित करें।',
      'जमीन का खसरा/खतौनी नंबर एवं बैंक खाता संख्या सही-सही दर्ज करें।',
      'दस्तावेज अपलोड कर सबमिट करें। "e-KYC" विकल्प से बायोमेट्रिक या ओटीपी सत्यापन अवश्य पूरा करें।'
    ],
    stepsEn: [
      'Open pmkisan.gov.in and go to "Farmers Corner".',
      'Click on "New Farmer Registration" and choose Rural or Urban.',
      'Enter Aadhaar number, state, mobile number, and submit OTP.',
      'Enter land details (Survey/Khasra number) and bank details.',
      'Upload land record and complete the mandatory "e-KYC" on the portal.'
    ],
    helpline: '155261 / 011-24300606'
  },
  {
    id: 'ayushman-bharat-pmjay',
    titleHi: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY कार्ड)',
    titleEn: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    departmentHi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA), स्वास्थ्य एवं परिवार कल्याण मंत्रालय',
    departmentEn: 'National Health Authority (NHA), Ministry of Health and Family Welfare',
    category: 'health',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'प्रत्येक पात्र परिवार को प्रति वर्ष ₹5,00,000 तक का कैशलेस एवं मुफ्त अस्पताल इलाज (70 वर्ष से अधिक वरिष्ठ नागरिकों के लिए भी उपलब्ध)।',
    shortDescEn: 'Cashless hospital treatment up to ₹5,00,000 per family per year across registered government and private empanelled hospitals.',
    benefitsHi: 'भर्ती, दवाएं, सर्जरी, जांच और अस्पताल से छुट्टी के बाद 15 दिन तक की दवाएं पूर्णतः निःशुल्क।',
    benefitsEn: 'Full cashless coverage for pre-hospitalization, hospitalization, surgeries, diagnostics, and post-discharge medicines.',
    eligibilityCriteriaHi: [
      'SECC 2011 डेटाबेस में सूचीबद्ध परिवार या राष्ट्रीय खाद्य सुरक्षा (राशन कार्ड) के पात्र लाभार्थी।',
      '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक (आय सीमा के बिना आयुष्मान वय वंदना कार्ड हेतु पात्र)।'
    ],
    eligibilityCriteriaEn: [
      'Deprived rural and urban households identified through SECC 2011 database or eligible Ration Card holders.',
      'All senior citizens aged 70 years and above are eligible for dedicated Ayushman Vay Vandana coverage.'
    ],
    requiredDocuments: ['aadhaar', 'ration_card', 'photos'],
    fee: 'आयुष्मान कार्ड बनाना और अस्पताल में इलाज पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://beneficiary.nha.gov.in',
    sourceDomain: 'beneficiary.nha.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-26',
    isPublished: true,
    stepsHi: [
      'आधिकारिक लाभार्थी पोर्टल (beneficiary.nha.gov.in) या "Ayushman App" पर जाएं।',
      'मोबाइल नंबर दर्ज कर "Beneficiary" के रूप में OTP से लॉगिन करें।',
      'अपना राज्य, योजना (PMJAY), जिला चुनें और राशन कार्ड या आधार नंबर से पात्रता खोजें।',
      'परिवार के सदस्यों के नाम की सूची में अपना नाम देखकर "e-KYC" पर क्लिक करें।',
      'आधार OTP या चेहरे (Face RD) से सत्यापन करें और तत्काल आयुष्मान कार्ड डाउनलोड करें।'
    ],
    stepsEn: [
      'Go to the beneficiary portal (beneficiary.nha.gov.in) or download the official Ayushman App.',
      'Enter your mobile number, verify OTP, and log in under Beneficiary role.',
      'Select your state, district, and search eligibility via Ration Card number or Aadhaar.',
      'Locate your name in the matched family record and click "e-KYC".',
      'Authenticate with Aadhaar OTP or Face RD, and download your Ayushman Golden Card instantly.'
    ],
    helpline: '14555 (टोल-फ्री)'
  },
  {
    id: 'pm-awas-yojana',
    titleHi: 'प्रधानमंत्री आवास योजना (PMAY - ग्रामीण एवं शहरी)',
    titleEn: 'Pradhan Mantri Awas Yojana (PMAY - Gramin & Urban)',
    departmentHi: 'आवासन और शहरी कार्य मंत्रालय / ग्रामीण विकास मंत्रालय',
    departmentEn: 'Ministry of Housing and Urban Affairs / Ministry of Rural Development',
    category: 'housing',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'कच्चे मकान या बेघर परिवारों को पक्का मकान निर्माण हेतु ₹1,20,000 से ₹2,67,000 तक की सीधी आर्थिक सहायता व ब्याज सब्सिडी।',
    shortDescEn: 'Financial assistance and interest subsidies for constructing pucca homes for homeless families and households living in kutcha dwellings.',
    benefitsHi: 'पक्का मकान, शौचालय निर्माण (स्वच्छ भारत), उज्ज्वला गैस कनेक्शन और सौभाग्य बिजली कनेक्शन का समेकित लाभ।',
    benefitsEn: 'Dignified pucca house with integrated toilet, piped drinking water, power, and LPG connection.',
    eligibilityCriteriaHi: [
      'परिवार के किसी भी सदस्य के नाम भारत में कहीं भी कोई पक्का मकान नहीं होना चाहिए।',
      'ग्रामीण: आवास प्लस सर्वेक्षण सूची में नाम होना चाहिए।',
      'शहरी: EWS (वार्षिक आय ₹3 लाख तक) या LIG (वार्षिक आय ₹6 लाख तक) वर्ग।'
    ],
    eligibilityCriteriaEn: [
      'Beneficiary family should not own a pucca house anywhere in India.',
      'Gramin: Listed in SECC / Awaas+ priority survey database.',
      'Urban: EWS annual income up to ₹3 Lakh or LIG income up to ₹6 Lakh.'
    ],
    requiredDocuments: ['aadhaar', 'bank_passbook', 'income_cert', 'land_record', 'photos', 'ration_card'],
    fee: 'पूर्णतः निःशुल्क (किसी भी दलाल या मध्यस्थ को कोई शुल्क न दें)',
    officialUrl: 'https://pmaymis.gov.in',
    sourceDomain: 'pmaymis.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-18',
    isPublished: true,
    stepsHi: [
      'ग्रामीण क्षेत्र: अपनी ग्राम पंचायत/ग्राम प्रधान या ब्लॉक विकास अधिकारी (BDO) से आवास प्लस सूची में नाम सत्यापित कराएं।',
      'शहरी क्षेत्र: PMAY-U 2.0 आधिकारिक पोर्टल (pmaymis.gov.in) पर जाएं।',
      '"Citizen Assessment" पर क्लिक करें और आधार नंबर दर्ज करें।',
      'व्यक्तिगत विवरण, वर्तमान निवास, आय प्रमाण और बैंक खाता संख्या भरें।',
      'आवेदन रसीद डाउनलोड करें और नगर निगम / नगरपालिका कार्यालय में भौतिक सत्यापन कराएं।'
    ],
    stepsEn: [
      'Rural: Approach your Gram Panchayat / Block Development Officer (BDO) to verify entry in Awaas+ list.',
      'Urban: Visit pmaymis.gov.in and click "Citizen Assessment".',
      'Enter your Aadhaar number and verify authentication.',
      'Fill in applicant details, current dwelling condition, family income, and bank credentials.',
      'Submit the form, print acknowledgement receipt, and submit required documents to local urban municipal body.'
    ],
    helpline: '1800-11-6446 (शहरी) / 1800-11-6444 (ग्रामीण)'
  },
  {
    id: 'national-scholarship-portal',
    titleHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP - प्री व पोस्ट मैट्रिक)',
    titleEn: 'National Scholarship Portal (NSP Central & UGC Schemes)',
    departmentHi: 'इलेक्ट्रॉनिक्स और सूचना प्रौद्योगिकी मंत्रालय एवं सामाजिक न्याय/शिक्षा मंत्रालय',
    departmentEn: 'Ministry of Electronics and Information Technology & Ministry of Education',
    category: 'education',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'कक्षा 1 से लेकर स्नातक/परास्नातक तक के छात्रों के लिए केंद्र एवं राज्य सरकार की छात्रवृत्ति व शुल्क प्रतिपूर्ति।',
    shortDescEn: 'One-stop electronic portal for central, state, and UGC/AICTE scholarships for pre-matric, post-matric, and higher studies.',
    benefitsHi: 'पाठ्यक्रम शुल्क, रखरखाव भत्ता और शिक्षा संबंधी खर्च सीधे छात्र के बैंक खाते में DBT द्वारा।',
    benefitsEn: 'Full or partial tuition fee waiver and maintenance allowance directly credited to student bank account.',
    eligibilityCriteriaHi: [
      'मान्यता प्राप्त विद्यालय, कॉलेज या विश्वविद्यालय में नियमित विद्यार्थी होना आवश्यक।',
      'पारिवारिक वार्षिक आय सीमा सामान्यतः ₹2.5 लाख तक (योजना अनुसार अलग)।',
      'गत परीक्षा में न्यूनतम 50% अंक (योजना के नियमों के अधीन)।'
    ],
    eligibilityCriteriaEn: [
      'Regular enrolled student in a recognized school, college, or university institute.',
      'Family annual income typically within ₹2.5 Lakh (varies by scheme).',
      'Minimum 50% marks in the qualifying previous examination.'
    ],
    requiredDocuments: ['aadhaar', 'marksheet', 'income_cert', 'caste_cert', 'bank_passbook', 'domicile_cert', 'photos'],
    fee: 'पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://scholarships.gov.in',
    sourceDomain: 'scholarships.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-22',
    isPublished: true,
    stepsHi: [
      'NSP पोर्टल (scholarships.gov.in) पर जाएं और "One Time Registration (OTR)" पूरा करें।',
      'Aadhaar Face RD या OTP द्वारा OTR संदर्भ संख्या प्राप्त करें।',
      'OTR नंबर से लॉगिन करें और अपनी कक्षा/पाठ्यक्रम के अनुसार उपयुक्त योजना चुनें।',
      'संस्थान (स्कूल/कॉलेज) का UDISE/AISHE कोड दर्ज करें और अंकतालिका व प्रमाण पत्र अपलोड करें।',
      'फॉर्म सबमिट करें और संस्थान के नोडल अधिकारी (INO) से समय पर सत्यापन करवाएं।'
    ],
    stepsEn: [
      'Visit scholarships.gov.in and complete "One Time Registration (OTR)".',
      'Generate your OTR number using Aadhaar biometric/OTP authentication.',
      'Log in with your OTR credentials and select the matching scholarship scheme.',
      'Enter institute code (UDISE/AISHE), upload marksheet, income and caste certificates.',
      'Submit the application and ensure verification from your school/college institute nodal officer.'
    ],
    helpline: '0120-6619540'
  },
  {
    id: 'eshram-card',
    titleHi: 'ई-श्रम कार्ड (असंगठित कर्मकार राष्ट्रीय डेटाबेस)',
    titleEn: 'e-Shram Card Registration (Ministry of Labour & Employment)',
    departmentHi: 'श्रम एवं रोजगार मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Labour & Employment, Government of India',
    category: 'employment',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'असंगठित क्षेत्र के कामगारों (मजदूर, रेहड़ी-पटरी, ड्राइवर, निर्माण श्रमिक) के लिए 12 अंकों का विशिष्ट पहचान पत्र।',
    shortDescEn: 'Universal 12-digit UAN card for unorganized workers, gig workers, construction laborers, street vendors, and helpers.',
    benefitsHi: 'दुर्घटना बीमा (मृत्यु पर ₹2 लाख, दिव्यांगता पर ₹1 लाख), आपदा राहत सहायता एवं सामाजिक सुरक्षा योजनाओं में स्वतः प्राथमिकता।',
    benefitsEn: 'Accidental insurance (₹2 Lakh on accidental death, ₹1 Lakh on disability) and direct access to state social security schemes.',
    eligibilityCriteriaHi: [
      'आयु 16 से 59 वर्ष के मध्य होनी चाहिए।',
      'ईपीएफओ (EPFO) या ईएसआईसी (ESIC) का सदस्य नहीं होना चाहिए।',
      'आयकर दाता नहीं होना चाहिए।'
    ],
    eligibilityCriteriaEn: [
      'Age must be between 16 and 59 years.',
      'Should not be an active member of EPFO or ESIC.',
      'Should not be an income tax payer.'
    ],
    requiredDocuments: ['aadhaar', 'bank_passbook'],
    fee: 'स्व-पंजीकरण पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://eshram.gov.in',
    sourceDomain: 'eshram.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-14',
    isPublished: true,
    stepsHi: [
      'ई-श्रम पोर्टल (eshram.gov.in) पर "Register on e-Shram" लिंक खोलें।',
      'आधार से लिंक मोबाइल नंबर और कैप्चा कोड भरकर OTP सत्यापित करें।',
      'व्यक्तिगत जानकारी, वर्तमान पता और शैक्षणिक योग्यता दर्ज करें।',
      'अपना व्यवसाय (जैसे कृषि मजदूर, दर्जी, ड्राइवर, बढ़ई) और कार्य अनुभव चुनें।',
      'बैंक खाता विवरण जांचकर सबमिट करें और 12 अंकों का UAN कार्ड तुरंत डाउनलोड करें।'
    ],
    stepsEn: [
      'Visit eshram.gov.in and click "Register on e-Shram".',
      'Enter Aadhaar-linked mobile number, captcha, and verify with OTP.',
      'Fill in personal details, current address, and qualification.',
      'Select your occupation (e.g. agricultural worker, driver, carpenter, street vendor).',
      'Verify bank details and instantly download your 12-digit UAN Card.'
    ],
    helpline: '14434 (टोल-फ्री)'
  },
  {
    id: 'pm-jan-dhan',
    titleHi: 'प्रधानमंत्री जन धन योजना (PMJDY - शून्य बैलेंस बचत खाता)',
    titleEn: 'Pradhan Mantri Jan Dhan Yojana (Zero Balance Savings Account)',
    departmentHi: 'वित्तीय सेवाएं विभाग, वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Department of Financial Services, Ministry of Finance',
    category: 'banking',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'किसी भी बैंक शाखा या बैंक मित्र केंद्र पर न्यूनतम शेष राशि (Zero Balance) की बाध्यता के बिना बुनियादी बचत खाता।',
    shortDescEn: 'Universal access to banking facilities with a basic zero-balance savings account and RuPay debit card.',
    benefitsHi: '₹2 लाख का निःशुल्क दुर्घटना बीमा, ₹10,000 की ओवरड्राफ्ट सुविधा, और सभी सरकारी सब्सिडी का सीधा लाभ।',
    benefitsEn: 'Zero minimum balance, complimentary ₹2 Lakh RuPay accidental insurance cover, and ₹10,000 overdraft facility.',
    eligibilityCriteriaHi: [
      '10 वर्ष या उससे अधिक आयु का कोई भी भारतीय नागरिक।',
      'किसी भी बैंक में पहले से कोई अन्य बुनियादी बचत बैंक जमा खाता (BSBDA) न हो।'
    ],
    eligibilityCriteriaEn: [
      'Any Indian citizen aged 10 years or above.',
      'Must not hold another active basic savings bank deposit account.'
    ],
    requiredDocuments: ['aadhaar', 'photos'],
    fee: 'खाता खोलना पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://pmjdy.gov.in',
    sourceDomain: 'pmjdy.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-10',
    isPublished: true,
    stepsHi: [
      'निकटतम राष्ट्रीयकृत बैंक शाखा, ग्रामीण बैंक या बैंक मित्र (Customer Service Point) पर जाएं।',
      'पीएम जन धन खाता खोलने का आवेदन पत्र प्राप्त करें।',
      'आधार कार्ड की स्व-हस्ताक्षरित प्रति और दो पासपोर्ट साइज फोटो संलग्न करें।',
      'फॉर्म जमा करें; बैंक द्वारा बायोमेट्रिक सत्यापन के साथ खाता खोला जाएगा।',
      'मुफ्त रूपे डेबिट कार्ड और पासबुक प्राप्त करें।'
    ],
    stepsEn: [
      'Visit nearest public sector bank branch, regional rural bank, or Bank Mitra CSP outlet.',
      'Obtain the PMJDY account opening application form.',
      'Attach a self-attested copy of your Aadhaar card and 2 passport-size photographs.',
      'Submit the form for biometric verification and account creation.',
      'Collect your passbook and free RuPay debit card.'
    ],
    helpline: '1800 180 1111 / 1800 11 0001'
  },
  {
    id: 'sukanya-samriddhi',
    titleHi: 'सुकन्या समृद्धि योजना (SSY - बेटियों का सुरक्षित भविष्य)',
    titleEn: 'Sukanya Samriddhi Yojana (Ministry of Finance & Post Office)',
    departmentHi: 'डाक विभाग एवं वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Department of Posts & Ministry of Finance, Government of India',
    category: 'women_child',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: '10 वर्ष तक की बेटियों के नाम पर डाकघर या बैंक में 8.2% की उच्चतम ब्याज दर व पूर्ण आयकर छूट (80C) वाला खाता।',
    shortDescEn: 'Small savings government scheme for girl children with 8.2% annual compound interest and complete tax exemption under 80C.',
    benefitsHi: 'उच्चतम सुरक्षित ब्याज दर, 21 वर्ष में परिपक्वता, 18 वर्ष की आयु पर उच्च शिक्षा हेतु 50% निकासी की सुविधा।',
    benefitsEn: 'Triple tax exemption (EEE), maturity after 21 years, partial withdrawal for higher education after daughter turns 18.',
    eligibilityCriteriaHi: [
      'बालिका की आयु खाता खोलने के समय 10 वर्ष से कम होनी चाहिए।',
      'एक परिवार में अधिकतम दो बालिकाओं के नाम पर खाता खोला जा सकता है (जुड़वा/ट्रिपलेट मामलों में छूट)।'
    ],
    eligibilityCriteriaEn: [
      'Girl child must be below 10 years of age at the time of account opening.',
      'Maximum 2 girl children per family eligible (exceptions for twins/triplets).'
    ],
    requiredDocuments: ['aadhaar', 'photos', 'domicile_cert'],
    fee: 'खाता खोलने हेतु न्यूनतम प्रारंभिक जमा मात्र ₹250 (वार्षिक न्यूनतम ₹250, अधिकतम ₹1.5 लाख)',
    officialUrl: 'https://www.indiapost.gov.in/Financial/Pages/Content/Sukanya-Samriddhi-Account.aspx',
    sourceDomain: 'indiapost.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-19',
    isPublished: true,
    stepsHi: [
      'निकटतम डाकघर (Post Office) या अधिकृत बैंक (SBI, PNB, आदि) शाखा में जाएं।',
      'सुकन्या समृद्धि योजना (SSY) खाता खोलने का फॉर्म भरें।',
      'बालिका का जन्म प्रमाण पत्र और अभिभावक का आधार कार्ड व पैन कार्ड संलग्न करें।',
      'न्यूनतम ₹250 की नकद/चेक राशि के साथ फॉर्म जमा करें।',
      'खाता पासबुक प्राप्त करें। ऑनलाइन नेटबैंकिंग या IPPB से भी किस्तें जमा की जा सकती हैं।'
    ],
    stepsEn: [
      'Visit your local post office branch or authorized public/private commercial bank.',
      'Fill up the Sukanya Samriddhi Account Opening Form (Form 1).',
      'Attach daughter birth certificate and guardian Aadhaar card and PAN card.',
      'Deposit initial amount of at least ₹250.',
      'Collect the dedicated passbook. You can deposit further installments digitally via IPPB/UPI.'
    ],
    helpline: '1800 266 6868'
  },
  {
    id: 'sarathi-driving-license',
    titleHi: 'सारथी परिवहन - लर्निंग एवं परमानेंट ड्राइविंग लाइसेंस',
    titleEn: 'Sarathi Parivahan - Learner and Driving Licence (MoRTH)',
    departmentHi: 'सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH), भारत सरकार',
    departmentEn: 'Ministry of Road Transport and Highways, Government of India',
    category: 'transport',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'घर बैठे आधार प्रमाणीकरण से ऑनलाइन लर्निंग लाइसेंस टेस्ट दें और आरटीओ कार्यालय जाए बिना लाइसेंस प्राप्त करें।',
    shortDescEn: 'Apply online for learner license with contactless Aadhaar-based authentication and schedule driving test.',
    benefitsHi: 'दलालों से मुक्ति, पारदर्शी ऑनलाइन प्रक्रिया, और डिजिलॉकर/एम-परिवहन में डिजिटल रूप से मान्य ड्राइविंग लाइसेंस।',
    benefitsEn: 'Transparent contactless licensing, legally valid digital DL in DigiLocker and mParivahan app.',
    eligibilityCriteriaHi: [
      'गियर रहित दोपहिया (50cc तक): न्यूनतम 16 वर्ष।',
      'कार एवं गियर वाली मोटरसाइकिल (LMV): न्यूनतम 18 वर्ष।',
      'कमर्शियल/परिवहन वाहन: न्यूनतम 20 वर्ष।'
    ],
    eligibilityCriteriaEn: [
      'Motorcycle without gear (up to 50cc): Minimum 16 years.',
      'Light Motor Vehicle (LMV car/bike with gear): Minimum 18 years.',
      'Commercial transport vehicle: Minimum 20 years.'
    ],
    requiredDocuments: ['aadhaar', 'photos', 'domicile_cert'],
    fee: 'लर्निंग लाइसेंस: ₹150 से ₹200 | स्थायी ड्राइविंग लाइसेंस: ₹200 + ड्राइविंग टेस्ट ₹300',
    officialUrl: 'https://sarathi.parivahan.gov.in',
    sourceDomain: 'sarathi.parivahan.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-24',
    isPublished: true,
    stepsHi: [
      'सारथी परिवहन पोर्टल (sarathi.parivahan.gov.in) पर जाएं और अपना राज्य चुनें।',
      '"Apply for Learner Licence" पर क्लिक करें।',
      '"Submit via Aadhaar Authentication" विकल्प चुनें ताकि RTO जाने की आवश्यकता न पड़े।',
      'दस्तावेज जांचें, ऑनलाइन शुल्क भुगतान करें और सड़क सुरक्षा ट्यूटोरियल देखें।',
      'ऑनलाइन LL परीक्षा (कंप्यूटर/मोबाइल पर) दें और पास होने पर तुरंत लाइसेंस प्रिंट करें।'
    ],
    stepsEn: [
      'Visit sarathi.parivahan.gov.in and select your resident state.',
      'Click on "Apply for Learner Licence".',
      'Choose "Submit via Aadhaar Authentication" for contactless issuance without RTO visit.',
      'Review pre-filled details from Aadhaar, pay statutory fee, and watch road safety video.',
      'Take the online LL test and immediately download your learner licence upon passing.'
    ],
    helpline: '0120-4925505'
  },
  {
    id: 'ration-card-onorc',
    titleHi: 'वन नेशन वन राशन कार्ड (ONORC - राशन वितरण एवं नया कार्ड)',
    titleEn: 'One Nation One Ration Card (NFSA Food & Public Distribution)',
    departmentHi: 'खाद्य और सार्वजनिक वितरण विभाग, उपभोक्ता मामले मंत्रालय',
    departmentEn: 'Department of Food and Public Distribution, Ministry of Consumer Affairs',
    category: 'ration',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'देश के किसी भी राज्य की किसी भी राशन दुकान (FPS) से बायोमेट्रिक अंगूठा लगाकर अपना हक का निशुल्क खाद्यान्न प्राप्त करें।',
    shortDescEn: 'Nationwide portability allowing all NFSA migrant beneficiaries to lift subsidized foodgrains anywhere in India.',
    benefitsHi: 'पीएम गरीब कल्याण अन्न योजना (PMGKAY) के तहत प्रति सदस्य 5 किग्रा गेहूं/चावल पूर्णतः मुफ्त।',
    benefitsEn: '5kg free foodgrains per person per month under PMGKAY, full portability across all 36 states and UTs.',
    eligibilityCriteriaHi: [
      'अंत्योदय अन्न योजना (AAY) या प्राथमिकता वाले परिवार (PHH/BPL) की श्रेणी में शामिल परिवार।',
      'राशन कार्ड में सभी सदस्यों के आधार नंबर सीड (लिंक) होने चाहिए।'
    ],
    eligibilityCriteriaEn: [
      'Identified Antyodaya Anna Yojana (AAY) or Priority Household (PHH) under NFSA.',
      'All family members must have their Aadhaar seeded to the ration card.'
    ],
    requiredDocuments: ['aadhaar', 'income_cert', 'domicile_cert', 'photos'],
    fee: 'राशन पूर्णतः निःशुल्क (₹0) | नया कार्ड आवेदन सरकारी शुल्क ₹5 से ₹20',
    officialUrl: 'https://nfsa.gov.in',
    sourceDomain: 'nfsa.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-21',
    isPublished: true,
    stepsHi: [
      'अपने राज्य के खाद्य विभाग पोर्टल (जैसे fcs.up.gov.in या aahar.jharkhand.gov.in) पर जाएं।',
      'राशन कार्ड पात्रता सूची में अपना व परिवार के सदस्यों का नाम खोजें।',
      'प्रवासी होने की दशा में नजदीकी सरकारी राशन कोटेदार (Fair Price Shop) पर जाएं।',
      'e-PoS मशीन पर आधार आधारित अंगूठा (बायोमेट्रिक) लगाएं।',
      'बिना किसी शुल्क के अपना निर्धारित गेहूं, चावल या मोटा अनाज प्राप्त करें।'
    ],
    stepsEn: [
      'Visit your respective state Food and Civil Supplies portal or nfsa.gov.in.',
      'Verify family member names in the digitized NFSA ration card list.',
      'Walk into any electronic Point of Sale (e-PoS) equipped Fair Price Shop anywhere in India.',
      'Authenticate family identity using Aadhaar biometrics on the e-PoS machine.',
      'Collect free subsidized wheat/rice with official electronic receipt.'
    ],
    helpline: '1967 (टोल-फ्री)'
  },
  {
    id: 'udyam-registration',
    titleHi: 'उद्यम पंजीकरण - सूक्ष्म, लघु एवं मध्यम उद्योग (MSME सर्टिफिकेट)',
    titleEn: 'Udyam Registration for MSMEs & Small Businesses',
    departmentHi: 'सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
    category: 'business',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'दुकानदारों, व्यापारियों, निर्माताओं एवं सेवा प्रदाताओं के लिए सरकारी MSME सर्टिफिकेट - बिना किसी कागजी कार्रवाई के 100% मुफ्त।',
    shortDescEn: 'Zero-cost, paperless government registration certificate for micro, small and medium enterprises, traders and shops.',
    benefitsHi: 'बैंकों से कम ब्याज दर पर प्राथमिक ऋण, सरकारी टेंडरों में बयाना राशि (EMD) छूट, और 15 दिनों में भुगतान की कानूनी गारंटी।',
    benefitsEn: 'Priority sector lending, collateral-free bank loans, concession on patent fees, and protection against delayed payments.',
    eligibilityCriteriaHi: [
      'कोई भी भारतीय नागरिक जो व्यवसाय, दुकान, निर्माण या सेवा कार्य करता है।',
      'मालिक/प्रोपराइटर का आधार नंबर और पैन कार्ड होना चाहिए।'
    ],
    eligibilityCriteriaEn: [
      'Any individual or partnership/company operating a manufacturing, retail trade, or service unit.',
      'Proprietor/Managing Director must hold a valid Aadhaar and PAN.'
    ],
    requiredDocuments: ['aadhaar', 'pan', 'bank_passbook'],
    fee: 'आधिकारिक पोर्टल पर पूर्णतः निःशुल्क (₹0) - किसी भी फर्जी पोर्टल को भुगतान न करें',
    officialUrl: 'https://udyamregistration.gov.in',
    sourceDomain: 'udyamregistration.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-23',
    isPublished: true,
    stepsHi: [
      'केवल आधिकारिक उद्यम पोर्टल (udyamregistration.gov.in) पर जाएं।',
      '"For New Entrepreneurs who are not Registered yet as MSME" पर क्लिक करें।',
      'अपना आधार नंबर और उद्यमी का नाम दर्ज कर "Validate & Generate OTP" पर क्लिक करें।',
      'संगठन का प्रकार चुनें, पैन नंबर सत्यापित करें और व्यवसाय का नाम व पता भरें।',
      'बैंक खाता एवं एनआईसी (NIC) व्यवसाय कोड चुनें। सबमिट करने पर डिजिटल उद्यम सर्टिफिकेट जारी होगा।'
    ],
    stepsEn: [
      'Navigate to the official government portal: udyamregistration.gov.in.',
      'Click on "For New Entrepreneurs who are not Registered yet as MSME".',
      'Enter Aadhaar number, entrepreneur name, and validate via OTP.',
      'Verify PAN details, specify business name, factory/shop address, and bank account.',
      'Select relevant National Industry Classification (NIC) code and download instant QR-coded certificate.'
    ],
    helpline: '011-23063288'
  },
  {
    id: 'digilocker',
    titleHi: 'डिजिलॉकर (DigiLocker) - डिजिटल दस्तावेज़ वॉलेट',
    titleEn: 'DigiLocker - Official Digital Document Wallet (MeitY)',
    departmentHi: 'डिजिटल इंडिया कॉरपोरेशन, इलेक्ट्रॉनिक्स और आईटी मंत्रालय',
    departmentEn: 'Digital India Corporation, Ministry of Electronics & IT',
    category: 'identity',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'ड्राइविंग लाइसेंस, आरसी, मार्कशीट, आधार, पैन और जाति प्रमाण पत्र को कानूनी रूप से डिजिटल रूप में सुरक्षित रखें और दिखाएं।',
    shortDescEn: 'Store, access, and share authentic digital copies of DL, RC, marksheets, caste certificates legally at par with originals.',
    benefitsHi: 'सूचना प्रौद्योगिकी अधिनियम 2000 के नियम 9A के तहत डिजिलॉकर के दस्तावेज मूल दस्तावेजों के समकक्ष मान्य हैं।',
    benefitsEn: 'Legally equivalent to original physical documents under Rule 9A of the Information Technology Rules, 2016.',
    eligibilityCriteriaHi: [
      'आधार कार्ड धारक कोई भी नागरिक।'
    ],
    eligibilityCriteriaEn: [
      'Any resident Indian holding a valid Aadhaar card.'
    ],
    requiredDocuments: ['aadhaar'],
    fee: 'पूर्णतः निःशुल्क (1 GB क्लाउड स्टोरेज मुफ्त)',
    officialUrl: 'https://digilocker.gov.in',
    sourceDomain: 'digilocker.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-27',
    isPublished: true,
    stepsHi: [
      'digilocker.gov.in पर जाएं या DigiLocker ऐप इंस्टॉल करें।',
      '"Sign Up" पर क्लिक कर आधार नंबर, जन्मतिथि और 6 अंकों का सुरक्षा पिन दर्ज करें।',
      'मोबाइल पर आए OTP से खाता सक्रिय करें।',
      '"Search Documents" में जाकर संबंधित विभाग (जैसे CBSE, UIDAI, MoRTH, UP Board) चुनें।',
      'रोल नंबर या दस्तावेज नंबर दर्ज कर डिजिटल सर्टिफिकेट फेच करें।'
    ],
    stepsEn: [
      'Open digilocker.gov.in or install the official DigiLocker application.',
      'Click "Sign Up", provide Aadhaar number, date of birth, and create a 6-digit security PIN.',
      'Verify the OTP sent to your registered mobile.',
      'Browse through official issuers (UIDAI, CBSE, MoRTH, State Boards) under "Search Documents".',
      'Enter reference ID to fetch and permanently store your digitally signed documents.'
    ],
    helpline: 'support@digitallocker.gov.in'
  },
  {
    id: 'up-edistrict-certificates',
    titleHi: 'उत्तर प्रदेश ई-डिस्ट्रिक्ट - जाति, आय, निवास प्रमाण पत्र',
    titleEn: 'Uttar Pradesh e-District Citizen Services (Caste/Income/Domicile)',
    departmentHi: 'राजस्व विभाग एवं सूचना प्रौद्योगिकी विभाग, उत्तर प्रदेश सरकार',
    departmentEn: 'Revenue Department & Department of IT, Government of Uttar Pradesh',
    category: 'certificates',
    level: 'state',
    applicableStates: ['Uttar Pradesh'],
    shortDescHi: 'तहसील के चक्कर लगाए बिना घर बैठे जाति प्रमाण पत्र, आय प्रमाण पत्र, निवास प्रमाण पत्र एवं जन्म प्रमाण पत्र बनाएं।',
    shortDescEn: 'Apply online for official digitally signed Caste, Income, Domicile, and Birth certificates in UP without physical visits.',
    benefitsHi: 'डिजिटल हस्ताक्षर युक्त वैध प्रमाण पत्र जिसे क्यूआर कोड या आवेदन क्रमांक द्वारा कहीं भी ऑनलाइन सत्यापित किया जा सकता है।',
    benefitsEn: 'Digitally signed authentic state revenue certificates verifiable anytime via QR code or application tracking.',
    eligibilityCriteriaHi: [
      'उत्तर प्रदेश का स्थायी निवासी होना आवश्यक।',
      'जाति प्रमाण पत्र हेतु संबंधित आरक्षित वर्ग (SC/ST/OBC) का साक्ष्य।'
    ],
    eligibilityCriteriaEn: [
      'Permanent resident of the state of Uttar Pradesh.',
      'Valid documentary proof of category for caste certificates.'
    ],
    requiredDocuments: ['aadhaar', 'photos', 'ration_card'],
    fee: 'ई-डिस्ट्रिक्ट पोर्टल पर ₹15 प्रति प्रमाण पत्र (सरकारी शुल्क)',
    officialUrl: 'https://edistrict.up.gov.in',
    sourceDomain: 'edistrict.up.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-17',
    isPublished: true,
    stepsHi: [
      'edistrict.up.gov.in पर "नागरिक साथी (Citizen Login)" पर जाएं।',
      'नवीन उपयोगकर्ता पंजीकरण करके यूजर आईडी व पासवर्ड बनाएं।',
      'लॉगिन कर "आवेदन पत्र प्रमाण पत्र सेवा" में से जाति/आय/निवास चुनें।',
      'पिता का नाम, पता, आय का स्रोत भरकर स्व-प्रमाणित घोषणा पत्र व फोटो अपलोड करें।',
      '₹15 का ऑनलाइन शुल्क अदा करें और 7 से 15 कार्यदिवसों में डिजिटल प्रमाण पत्र डाउनलोड करें।'
    ],
    stepsEn: [
      'Visit edistrict.up.gov.in and click "Citizen Login (eSathi)".',
      'Register with your name, mobile, and district to generate login credentials.',
      'Select desired certificate service (Caste / Income / Domicile / Birth).',
      'Fill required details, upload applicant photo and signed self-declaration form.',
      'Pay ₹15 fee online and download your digitally signed certificate within 7-15 working days.'
    ],
    helpline: '0522-2304706'
  },
  {
    id: 'atal-pension-yojana',
    titleHi: 'अटल पेंशन योजना (APY - आजीवन मासिक पेंशन)',
    titleEn: 'Atal Pension Yojana (PFRDA Social Security)',
    departmentHi: 'पेंशन निधि विनियामक और विकास प्राधिकरण (PFRDA), वित्त मंत्रालय',
    departmentEn: 'Pension Fund Regulatory and Development Authority (PFRDA), Ministry of Finance',
    category: 'pension',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: '60 वर्ष की आयु के बाद ₹1,000 से लेकर ₹5,000 प्रति माह तक की निश्चित आजीवन पेंशन गारंटी (मासिक अंशदान मात्र ₹42 से शुरू)।',
    shortDescEn: 'Guaranteed minimum monthly pension of ₹1,000 to ₹5,000 from age 60 for unorganized sector citizens with auto-debit bank savings.',
    benefitsHi: 'पेंशनभोगी की मृत्यु के बाद जीवनसाथी को समान पेंशन, और दोनों के बाद नामांकित (Nominee) को पूरी संचित राशि की वापसी।',
    benefitsEn: 'Lifelong guaranteed pension to subscriber, spouse pension upon demise, and full corpus return to nominee.',
    eligibilityCriteriaHi: [
      'आयु 18 से 40 वर्ष के बीच होनी चाहिए।',
      'सक्रिय बचत बैंक खाता या डाकघर बचत खाता होना अनिवार्य।',
      'आवेदक आयकर दाता (Income Tax Payer) नहीं होना चाहिए।'
    ],
    eligibilityCriteriaEn: [
      'Subscriber must be between 18 and 40 years old at entry.',
      'Must possess an operational savings bank or post office account.',
      'Must not be an income tax payer under current rules.'
    ],
    requiredDocuments: ['aadhaar', 'bank_passbook'],
    fee: 'कोई पंजीयन शुल्क नहीं (आयु व पेंशन स्लैब के अनुसार न्यूनतम ₹42 से ₹210 प्रति माह बचत खाते से ऑटो-डेबिट)',
    officialUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    sourceDomain: 'npscra.nsdl.co.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-12',
    isPublished: true,
    stepsHi: [
      'अपनी बैंक शाखा या डाकघर में जाएं जहां आपका बचत खाता है।',
      'अटल पेंशन योजना (APY) पंजीकरण फॉर्म भरें।',
      'वांछित पेंशन राशि (₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000) चुनें।',
      'नॉमिनी (नामांकित व्यक्ति) का नाम व आधार विवरण भरें।',
      'खाते में मासिक ऑटो-डेबिट अधिकृत करें और PRAN पावती रसीद प्राप्त करें।'
    ],
    stepsEn: [
      'Approach the bank or post office where you hold your savings account.',
      'Fill up the Atal Pension Yojana registration form.',
      'Choose your pension tier (₹1,000 to ₹5,000 per month).',
      'Nominate your spouse or legal heir and provide their details.',
      'Authorize monthly auto-debit and receive your Permanent Retirement Account Number (PRAN).'
    ],
    helpline: '1800 110 069'
  },
  {
    id: 'pm-vishwakarma',
    titleHi: 'पीएम विश्वकर्मा योजना (पारंपरिक कारीगर व शिल्पकार)',
    titleEn: 'PM Vishwakarma Scheme for Traditional Artisans and Craftspeople',
    departmentHi: 'सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय (MSME), भारत सरकार',
    departmentEn: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
    category: 'employment',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: '18 पारंपरिक व्यवसायों (बढ़ई, लोहार, कुम्हार, दर्जी, मोची आदि) को ₹15,000 टूलकिट अनुदान और 5% रियायती ब्याज पर ₹3 लाख तक का ऋण।',
    shortDescEn: 'Holistic support for 18 traditional crafts including ₹15,000 modern toolkit grant, certified skill training with ₹500/day stipend, and collateral-free loans up to ₹3 Lakh.',
    benefitsHi: 'मान्यता प्राप्त विश्वकर्मा प्रमाण पत्र व आईडी कार्ड, 5-7 दिन का कौशल प्रशिक्षण, ₹15,000 ई-वाउचर टूलकिट हेतु, एवं संपार्श्विक-मुक्त ऋण।',
    benefitsEn: 'PM Vishwakarma Certificate & ID, ₹500/day skill training stipend, ₹15,000 toolkit e-voucher, and subsidized 5% interest loans.',
    eligibilityCriteriaHi: [
      'परिवार का एक सदस्य जो 18 चिन्हित पारंपरिक व्यवसायों में हाथों और औजारों से कार्य करता हो।',
      'आयु न्यूनतम 18 वर्ष होनी चाहिए।',
      'गत 5 वर्षों में पीएमईजीपी या मुद्रा योजना का बकाया ऋण न हो।'
    ],
    eligibilityCriteriaEn: [
      'Traditional artisan/craftsperson working in one of the 18 identified trades.',
      'Minimum age 18 years on application date.',
      'Should not have availed similar government credit (PMEGP, Mudra) in last 5 years.'
    ],
    requiredDocuments: ['aadhaar', 'bank_passbook', 'photos'],
    fee: 'CSC केंद्र पर निःशुल्क पंजीकरण (भारत सरकार द्वारा वहन)',
    officialUrl: 'https://pmvishwakarma.gov.in',
    sourceDomain: 'pmvishwakarma.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-25',
    isPublished: true,
    stepsHi: [
      'निकटतम कॉमन सर्विस सेंटर (CSC केंद्र) पर जाएं।',
      'बायोमेट्रिक प्रमाणीकरण के साथ आधार व मोबाइल नंबर सत्यापित कराएं।',
      'अपने 18 में से पारंपरिक पेशे (जैसे बढ़ई, सुनार, मूर्तिकार, राजमिस्त्री, धोबी, दर्जी) का चयन करें।',
      'ग्राम पंचायत प्रधान / नगर निकाय द्वारा सत्यापन के बाद डिजिटल विश्वकर्मा सर्टिफिकेट प्राप्त करें।',
      'प्रशिक्षण पूरा करके ₹15,000 टूलकिट वाउचर और ऋण सुविधा का लाभ उठाएं।'
    ],
    stepsEn: [
      'Visit your nearest Common Service Centre (CSC) with Aadhaar and bank details.',
      'Undergo biometric Aadhaar verification on the PM Vishwakarma portal.',
      'Select your trade from the 18 eligible traditional crafts.',
      'Obtain verification from Gram Panchayat / Urban Local Body authority.',
      'Complete basic training, collect PM Vishwakarma ID, and redeem your ₹15,000 toolkit voucher.'
    ],
    helpline: '1800 267 7777'
  },
  {
    id: 'beti-bachao-beti-padhao',
    titleHi: 'बेटी बचाओ बेटी पढ़ाओ योजना (BBBP)',
    titleEn: 'Beti Bachao Beti Padhao Scheme (Ministry of WCD)',
    departmentHi: 'महिला एवं बाल विकास मंत्रालय, स्वास्थ्य मंत्रालय व शिक्षा मंत्रालय',
    departmentEn: 'Ministry of Women and Child Development, Ministry of Health, Ministry of Education',
    category: 'women_child',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'बालिकाओं के संरक्षण, शिक्षा एवं सुरक्षा को बढ़ावा देने और बाल लिंगानुपात में सुधार हेतु राष्ट्रीय अभियान।',
    shortDescEn: 'National campaign to protect, educate and empower the girl child and ensure equal opportunities.',
    benefitsHi: 'बालिकाओं की शिक्षा निरंतरता, बाल विवाह की रोकथाम, और संस्थागत प्रसव व जन्म प्रमाण पत्र की शत-प्रतिशत गारंटी।',
    benefitsEn: 'Ensures survival, protection and higher education continuity for girl children across all districts.',
    eligibilityCriteriaHi: [
      'भारत की किसी भी जाति, धर्म या वर्ग की बालिकाएं व उनके परिवार।',
      'योजना के तहत शिक्षा छात्रवृत्ति, सुकन्या खाता व सुरक्षा योजनाओं से संयोजन।'
    ],
    eligibilityCriteriaEn: [
      'Any family with a girl child residing in India.',
      'Converged with Sukanya Samriddhi and district education/health programs.'
    ],
    requiredDocuments: ['aadhaar', 'birth_cert'],
    fee: 'पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://wcd.nic.in/bbbp-schemes',
    sourceDomain: 'wcd.nic.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-28',
    isPublished: true,
    stepsHi: [
      'महिला एवं बाल विकास मंत्रालय की आधिकारिक वेबसाइट (wcd.nic.in) पर योजना दिशानिर्देश देखें।',
      'निकटतम आंगनवाड़ी केंद्र या महिला कल्याण अधिकारी (DPO) से संपर्क करें।',
      'बालिका का जन्म प्रमाण पत्र बनवाएं और प्राथमिक विद्यालय में नामांकन सुनिश्चित करें।',
      'डाकघर में जाकर बालिका के नाम पर सुकन्या समृद्धि खाता खुलवाएं।'
    ],
    stepsEn: [
      'Access guidelines on the official Ministry portal: wcd.nic.in/bbbp-schemes.',
      'Contact your local Anganwadi worker or District Programme Officer (DPO).',
      'Register birth and obtain official Birth Certificate immediately upon delivery.',
      'Open a linked Sukanya Samriddhi account at the local post office or bank.'
    ],
    helpline: '1098 (Childline) / 181 (Women Helpline)'
  },
  {
    id: 'up-kanya-sumangala',
    titleHi: 'मुख्यमंत्री कन्या सुमंगला योजना (उत्तर प्रदेश)',
    titleEn: 'Mukhyamantri Kanya Sumangala Yojana (Uttar Pradesh)',
    departmentHi: 'महिला कल्याण विभाग, उत्तर प्रदेश सरकार',
    departmentEn: 'Department of Women Welfare, Government of Uttar Pradesh',
    category: 'women_child',
    level: 'state',
    applicableStates: ['Uttar Pradesh'],
    shortDescHi: 'बालिका के जन्म से लेकर स्नातक तक 6 चरणों में कुल ₹25,000 की वित्तीय सहायता सीधे बैंक खाते में।',
    shortDescEn: 'Conditional cash transfer of ₹25,000 in 6 stages from birth, vaccination, school admission to graduation in UP.',
    benefitsHi: 'जन्म पर ₹5,000, टीकाकरण पर ₹2,000, कक्षा 1 में ₹3,000, कक्षा 6 में ₹3,000, कक्षा 9 में ₹5,000 और 12वीं/डिग्री में ₹7,000।',
    benefitsEn: 'Comprehensive financial support: ₹5,000 at birth, ₹2,000 on vaccination, ₹3,000 in 1st, ₹3,000 in 6th, ₹5,000 in 9th, ₹7,000 in college.',
    eligibilityCriteriaHi: [
      'आवेदक का परिवार उत्तर प्रदेश का स्थायी निवासी होना चाहिए (निवास प्रमाण पत्र अनिवार्य)।',
      'परिवार की वार्षिक आय ₹3,00,000 (तीन लाख) से कम होनी चाहिए।',
      'एक परिवार की अधिकतम दो बेटियों को लाभ मिलेगा (जुड़वा होने पर तीसरी को भी छूट)।'
    ],
    eligibilityCriteriaEn: [
      'Beneficiary family must be permanent resident of Uttar Pradesh.',
      'Family annual income must not exceed ₹3,00,000.',
      'Maximum 2 girl children per family eligible (exceptions for twins/triplets).'
    ],
    requiredDocuments: ['aadhaar', 'birth_cert', 'income_cert', 'domicile_cert', 'bank_passbook', 'photos'],
    fee: 'ऑनलाइन आवेदन पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://mksy.up.gov.in',
    sourceDomain: 'mksy.up.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-27',
    isPublished: true,
    stepsHi: [
      'आधिकारिक पोर्टल mksy.up.gov.in पर जाएं और "नागरिक सेवा पोर्टल (आवेदन करें)" पर क्लिक करें।',
      'नियम व शर्तें स्वीकार करके अभिभावक का मोबाइल नंबर व नाम भरकर पंजीकरण करें।',
      'लॉगिन कर बालिका की श्रेणी (जन्म, कक्षा 1, 6, 9 या स्नातक) का चयन करें।',
      'जन्म प्रमाण पत्र, टीकाकरण कार्ड, माता-पिता का आधार व आय प्रमाण पत्र अपलोड करें।',
      'आवेदन सबमिट करें। खंड विकास अधिकारी (BDO) या SDM द्वारा सत्यापन के बाद राशि DBT से बैंक खाते में आएगी।'
    ],
    stepsEn: [
      'Visit the official portal mksy.up.gov.in and click "Citizen Service Portal".',
      'Agree to terms and register using guardian mobile number and Aadhaar.',
      'Log in and select the eligible category phase (Birth, Class 1, 6, 9, or Graduation).',
      'Upload birth certificate, immunization record, income certificate, and bank passbook.',
      'Submit application. Verification by BDO/SDM is followed by direct DBT credit to mother/daughter bank account.'
    ],
    helpline: '181 (महिला हेल्पलाइन)'
  },
  {
    id: 'pragati-scholarship-girls',
    titleHi: 'प्रगति बालिका छात्रवृत्ति योजना (AICTE तकनीकी शिक्षा)',
    titleEn: 'AICTE Pragati Scholarship for Girl Students',
    departmentHi: 'अखिल भारतीय तकनीकी शिक्षा परिषद (AICTE), शिक्षा मंत्रालय',
    departmentEn: 'All India Council for Technical Education, Ministry of Education',
    category: 'education',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'डिप्लोमा एवं डिग्री तकनीकी पाठ्यक्रमों में प्रवेश लेने वाली छात्राओं को प्रति वर्ष ₹50,000 की छात्रवृत्ति सहायता।',
    shortDescEn: '₹50,000 per annum scholarship for girl students admitted to first-year technical degree/diploma courses.',
    benefitsHi: 'कॉलेज फीस, कंप्यूटर/लैपटॉप खरीद, स्टेशनरी एवं अध्ययन सामग्री के लिए ₹50,000 प्रति वर्ष सीधे बैंक खाते में।',
    benefitsEn: '₹50,000/year lump-sum grant for tuition fee, laptop, books and educational software.',
    eligibilityCriteriaHi: [
      'AICTE अनुमोदित संस्थान में डिग्री या डिप्लोमा के प्रथम वर्ष में प्रवेशित छात्रा।',
      'परिवार की वार्षिक आय ₹8 लाख से अधिक नहीं होनी चाहिए।',
      'एक परिवार से अधिकतम 2 बालिकाएं पात्र।'
    ],
    eligibilityCriteriaEn: [
      'Girl student admitted to 1st year of technical degree/diploma in an AICTE approved college.',
      'Family annual income must not exceed ₹8 Lakh.',
      'Maximum 2 girl children per family.'
    ],
    requiredDocuments: ['aadhaar', 'marksheet', 'income_cert', 'bank_passbook'],
    fee: 'NSP पोर्टल पर निःशुल्क आवेदन (₹0)',
    officialUrl: 'https://scholarships.gov.in',
    sourceDomain: 'scholarships.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-24',
    isPublished: true,
    stepsHi: [
      'राष्ट्रीय छात्रवृत्ति पोर्टल (scholarships.gov.in) पर OTR (One Time Registration) करें।',
      'लॉगिन कर AICTE स्कीम्स में "Pragati Scholarship Scheme for Girl Students" चुनें।',
      '10वीं/12वीं अंकतालिका, कॉलेज प्रवेश रसीद, आय प्रमाण पत्र व आधार संलग्न करें।',
      'संस्थान के नोडल अधिकारी से समय पर ऑनलाइन सत्यापन सुनिश्चित करें।'
    ],
    stepsEn: [
      'Complete One Time Registration (OTR) on the National Scholarship Portal (scholarships.gov.in).',
      'Select "AICTE Pragati Scholarship Scheme for Girl Students".',
      'Upload 10th/12th marksheet, admission slip, family income certificate, and bank details.',
      'Submit and get verified by your college Institute Nodal Officer (INO).'
    ],
    helpline: '0120-6619540'
  },
  {
    id: 'crs-birth-registration',
    titleHi: 'जन्म एवं मृत्यु प्रमाण पत्र (नागरिक पंजीकरण प्रणाली - CRS)',
    titleEn: 'Civil Registration System (CRS) - Birth Certificate Issuance',
    departmentHi: 'भारत के महारजिस्ट्रार कार्यालय (ORGI), गृह मंत्रालय, भारत सरकार',
    departmentEn: 'Office of the Registrar General of India, Ministry of Home Affairs',
    category: 'certificates',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'नवजात शिशु (बालक/बालिका) का जन्म प्रमाण पत्र ऑनलाइन पंजीकरण, सत्यापन एवं डिजिटल प्रमाण पत्र डाउनलोड।',
    shortDescEn: 'Online registration and digital certificate issuance for births via the national Civil Registration portal.',
    benefitsHi: 'स्कूल प्रवेश, पासपोर्ट, आधार कार्ड और सभी सरकारी योजनाओं के लिए बालिका/बालक का प्राथमिक कानूनी साक्ष्य।',
    benefitsEn: 'Primary legal identity document required for school admissions, Aadhaar enrollment, passport and girl child schemes.',
    eligibilityCriteriaHi: [
      'भारत में जन्म लेने वाला कोई भी बच्चा।',
      'जन्म के 21 दिनों के भीतर पंजीकरण पूर्णतः निःशुल्क (21 दिन के बाद विलंब शुल्क लागू)।'
    ],
    eligibilityCriteriaEn: [
      'Any child born within Indian territory.',
      'Free within 21 days of birth; late fees apply after 21 days as per rules.'
    ],
    requiredDocuments: ['hospital_discharge', 'aadhaar'],
    fee: 'जन्म के 21 दिनों के भीतर पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://crsorgi.gov.in',
    sourceDomain: 'crsorgi.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-26',
    isPublished: true,
    stepsHi: [
      'CRS पोर्टल (crsorgi.gov.in) पर "General Public Signup" पर जाएं।',
      'उपयोगकर्ता नाम, मोबाइल व ईमेल दर्ज कर पासवर्ड बनाएं।',
      'लॉगिन कर "Birth Registration" फॉर्म भरें: बच्चे का नाम, जन्मतिथि, अस्पताल/घर का पता व माता-पिता का विवरण।',
      'अस्पताल डिस्चार्ज स्लिप या डॉक्टर का जन्म प्रमाण पत्र अपलोड करें।',
      'स्थानीय नगर पालिका या ग्राम पंचायत रजिस्ट्रार द्वारा सत्यापन के बाद डिजिटल हस्ताक्षरित प्रमाण पत्र डाउनलोड करें।'
    ],
    stepsEn: [
      'Visit crsorgi.gov.in and click "General Public Signup".',
      'Register with mobile and email to generate login credentials.',
      'Fill the Birth Registration form with child date of birth, place, and parents Aadhaar.',
      'Upload hospital discharge receipt or institutional delivery slip.',
      'Download digitally signed birth certificate once verified by Registrar.'
    ],
    helpline: '1800 11 0031'
  },
  {
    id: 'up-bhulekh-khatauni',
    titleHi: 'उत्तर प्रदेश भूलेख (खसरा, खतौनी एवं भूमि अभिलेख नकल)',
    titleEn: 'UP Bhulekh - Khasra, Khatauni & Certified Land Records Online',
    departmentHi: 'राजस्व परिषद, उत्तर प्रदेश सरकार',
    departmentEn: 'Board of Revenue, Government of Uttar Pradesh',
    category: 'land_property',
    level: 'state',
    applicableStates: ['Uttar Pradesh'],
    shortDescHi: 'अपनी जमीन का खतौनी नकल (ROR), गाटा संख्या, खसरा और भू-नक्शा घर बैठे निशुल्क देखें एवं प्रमाणित प्रति प्राप्त करें।',
    shortDescEn: 'View and download certified digital copies of Khatauni (record of rights), Khasra and land records in UP.',
    benefitsHi: 'पीएम-किसान सत्यापन, कृषि ऋण, जमीन की खरीद-फरोख्त और कानूनी विवादों में आधिकारिक भूमि प्रमाण।',
    benefitsEn: 'Certified proof of ownership for PM-KISAN, crop insurance, KCC loans, registry and mutation verification.',
    eligibilityCriteriaHi: [
      'उत्तर प्रदेश में कृषि या आवासीय भूमि रखने वाला कोई भी व्यक्ति।',
      'गाटा संख्या, खाता संख्या या खातेदार के नाम से कोई भी नागरिक अपनी भूमि का ब्यौरा देख सकता है।'
    ],
    eligibilityCriteriaEn: [
      'Any landholder with registered land in Uttar Pradesh.',
      'Publicly searchable by Khasra/Gata number, account number, or landholder name.'
    ],
    requiredDocuments: ['land_record'],
    fee: 'ऑनलाइन देखना पूर्णतः निःशुल्क (₹0) | प्रमाणित डिजिटल नकल शुल्क ₹15',
    officialUrl: 'https://upbhulekh.gov.in',
    sourceDomain: 'upbhulekh.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-25',
    isPublished: true,
    stepsHi: [
      'आधिकारिक पोर्टल upbhulekh.gov.in पर जाएं।',
      '"खतौनी (अधिकार अभिलेख) की नकल देखें" विकल्प पर क्लिक करें।',
      'स्क्रीन पर दिख रहा सुरक्षा कैप्चा कोड भरें।',
      'अपना जनपद (जिला), तहसील एवं संबंधित गांव का चयन करें।',
      'खसरा/गाटा संख्या या खातेदार के नाम द्वारा खोजें और संपूर्ण भूमि विवरण व बंधक स्थिति देखें।'
    ],
    stepsEn: [
      'Navigate to upbhulekh.gov.in.',
      'Click on "View Khatauni (Record of Rights) Copy".',
      'Enter the captcha verification code displayed.',
      'Select your District, Tehsil, and Village from the dropdowns.',
      'Search by Gata/Khasra number or owner name to view full digitized land holding record.'
    ],
    helpline: '0522-2217145'
  },
  {
    id: 'pm-fasal-bima',
    titleHi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    titleEn: 'Pradhan Mantri Fasal Bima Yojana (PMFBY Crop Insurance)',
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Agriculture and Farmers Welfare, Government of India',
    category: 'agriculture',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'प्राकृतिक आपदा, बेमौसम बारिश, कीट रोग या सूखा पड़ने पर फसलों के नुकसान का त्वरित वित्तीय मुआवजा।',
    shortDescEn: 'Comprehensive risk coverage for food & oilseeds crops against unseasonal rains, drought and natural pests.',
    benefitsHi: 'खरीफ फसलों के लिए मात्र 2% और रबी फसलों के लिए 1.5% का न्यूनतम प्रीमियम; शेष 98% प्रीमियम सरकार वहन करती है।',
    benefitsEn: 'Lowest farmer premium (2% Kharif, 1.5% Rabi), remaining subsidy paid by Government.',
    eligibilityCriteriaHi: [
      'सभी किसान (भू-स्वामी एवं बटाईदार/काश्तकार) जो अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाते हैं।',
      'गैर-ऋणी किसान भी पोर्टल या बैंक से सीधे अपनी फसल का बीमा करा सकते हैं।'
    ],
    eligibilityCriteriaEn: [
      'All farmers including sharecroppers and tenant farmers growing notified crops.',
      'Non-loanee farmers can directly register via portal or bank.'
    ],
    requiredDocuments: ['aadhaar', 'land_record', 'bank_passbook'],
    fee: 'खरीफ: बीमा राशि का 2% | रबी: 1.5% | वाणिज्यिक/बागवानी: 5%',
    officialUrl: 'https://pmfby.gov.in',
    sourceDomain: 'pmfby.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-23',
    isPublished: true,
    stepsHi: [
      'पोर्टल pmfby.gov.in पर "Farmer Corner" में जाएं।',
      'मोबाइल नंबर और आधार द्वारा पंजीकरण करें।',
      'राज्य, जिला, ब्लॉक और गांव चुनकर बोई गई फसल का चयन करें।',
      'खतौनी नकल एवं बैंक पासबुक अपलोड करें और निर्धारित नाममात्र प्रीमियम ऑनलाइन भरें।',
      'बीमा पॉलिसी पावती रसीद सुरक्षित रखें।'
    ],
    stepsEn: [
      'Visit pmfby.gov.in and click on "Farmer Corner".',
      'Register using mobile number and Aadhaar.',
      'Select state, village, crop sown, and land holding survey number.',
      'Upload land record (Khatauni) and bank passbook, pay the nominal premium.',
      'Download and keep policy acknowledgement slip.'
    ],
    helpline: '14447 (किसान कॉल सेंटर)'
  },
  {
    id: 'kisan-credit-card',
    titleHi: 'किसान क्रेडिट कार्ड योजना (KCC - रियायती कृषि ऋण)',
    titleEn: 'Kisan Credit Card (KCC) Scheme',
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय एवं नाबार्ड (NABARD)',
    departmentEn: 'Ministry of Agriculture and NABARD, Government of India',
    category: 'agriculture',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'किसानों को मात्र 4% रियायती ब्याज दर पर ₹3 लाख तक का अल्पकालिक कृषि कार्यशील ऋण।',
    shortDescEn: 'Timely credit up to ₹3 Lakh at an effective subsidized interest rate of 4% for farming inputs and post-harvest.',
    benefitsHi: 'बिना गारंटी ₹1.60 लाख तक ऋण, समय पर भुगतान पर 3% की अतिरिक्त ब्याज छूट (व्याज अनुदान), रूपे कार्ड से एटीएम निकासी।',
    benefitsEn: 'Collateral-free up to ₹1.60 Lakh, 3% prompt repayment incentive brings effective interest to 4%, RuPay KCC card.',
    eligibilityCriteriaHi: [
      'कृषि भूमि के स्वामी किसान, काश्तकार, मौखिक पट्टेदार या स्वयं सहायता समूह।',
      'पशुपालक एवं मत्स्यपालक किसान भी ₹2 लाख तक KCC ऋण हेतु पात्र।'
    ],
    eligibilityCriteriaEn: [
      'Individual farmers, joint borrowers, tenant farmers and sharecroppers.',
      'Animal husbandry and fisheries farmers also eligible up to ₹2 Lakh.'
    ],
    requiredDocuments: ['aadhaar', 'land_record', 'bank_passbook', 'photos'],
    fee: 'आवेदन शुल्क शून्य (₹0)',
    officialUrl: 'https://pmkisan.gov.in',
    sourceDomain: 'pmkisan.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-22',
    isPublished: true,
    stepsHi: [
      'पीएम-किसान पोर्टल (pmkisan.gov.in) से "Download KCC Form" डाउनलोड करें।',
      'जमीन का रकबा, बोई जाने वाली फसल और बैंक बचत खाता विवरण भरें।',
      'खतौनी की नकल, आधार कार्ड और 2 फोटो संलग्न करें।',
      'अपनी शाखा (जहाँ पीएम-किसान की किस्त आती है) में जमा करें। बैंक 14 दिनों में KCC जारी करेगा।'
    ],
    stepsEn: [
      'Download the one-page KCC application form from pmkisan.gov.in.',
      'Fill in land area, crop details, and active bank account credentials.',
      'Attach Khatauni land record copy, Aadhaar copy, and photos.',
      'Submit to your home bank branch where PM-KISAN credits arrive. Bank must process within 14 days.'
    ],
    helpline: '1800 180 1551'
  },
  {
    id: 'up-scholarship-portal',
    titleHi: 'उत्तर प्रदेश छात्रवृत्ति एवं शुल्क प्रतिपूर्ति ऑनलाइन प्रणाली',
    titleEn: 'UP Scholarship and Fee Reimbursement Online System (Saksham)',
    departmentHi: 'समाज कल्याण, पिछड़ा वर्ग एवं अल्पसंख्यक कल्याण विभाग, उत्तर प्रदेश सरकार',
    departmentEn: 'Social Welfare & Backward Classes Welfare Dept, Government of UP',
    category: 'education',
    level: 'state',
    applicableStates: ['Uttar Pradesh'],
    shortDescHi: 'कक्षा 9, 10, 11, 12 एवं स्नातक/डिप्लोमा छात्रों हेतु छात्रवृत्ति एवं शिक्षण शुल्क की शत-प्रतिशत प्रतिपूर्ति।',
    shortDescEn: 'Pre-matric and post-matric state scholarships and tuition fee reimbursement for UP students.',
    benefitsHi: 'स्कूल/कॉलेज की गैर-वापसी योग्य अनिवार्य फीस की पूरी वापसी एवं मासिक छात्रवृत्ति प्रत्यक्ष बैंक खाते में।',
    benefitsEn: 'Full non-refundable tuition fee reimbursement plus annual maintenance allowance directly credited to student bank accounts.',
    eligibilityCriteriaHi: [
      'उत्तर प्रदेश का स्थायी निवासी एवं मान्यता प्राप्त संस्थान में नियमित अध्ययनरत छात्र।',
      'सामान्य/ओबीसी/अल्पसंख्यक हेतु पारिवारिक आय ₹2 लाख तक, एससी/एसटी हेतु ₹2.5 लाख तक।',
      'बैंक खाते में आधार और NPCI मैपिंग सक्रिय होना अनिवार्य है।'
    ],
    eligibilityCriteriaEn: [
      'Permanent resident of Uttar Pradesh enrolled in recognized school/college.',
      'Family income up to ₹2 Lakh for Gen/OBC/Minority; up to ₹2.5 Lakh for SC/ST.',
      'Aadhaar seeded bank account on NPCI mapper mandatory.'
    ],
    requiredDocuments: ['aadhaar', 'marksheet', 'income_cert', 'caste_cert', 'domicile_cert', 'bank_passbook'],
    fee: 'पोर्टल पर पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://scholarship.up.gov.in',
    sourceDomain: 'scholarship.up.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-25',
    isPublished: true,
    stepsHi: [
      'scholarship.up.gov.in पर "Student" टैब में "Registration" पर क्लिक करें।',
      'अपनी जाति श्रेणी और कक्षा (दशमोत्तर/पूर्वदशम) चुनकर आधार प्रमाणीकरण करें।',
      'शैक्षणिक विवरण, आय-जाति प्रमाण पत्र क्रमांक एवं संस्थान कोड भरें।',
      'आवेदन का प्रिंट निकालें और 3 दिनों के भीतर संबंधित स्कूल/कॉलेज में आवश्यक प्रतियों सहित जमा करें।'
    ],
    stepsEn: [
      'Visit scholarship.up.gov.in and click "Student" > "Registration".',
      'Select category (General/SC/ST/OBC) and course level (Pre/Post-Matric).',
      'Fill academic credentials, income/caste certificate verification numbers, and college code.',
      'Submit form, take printout and deposit hardcopy at your school/college within 3 days for online forward.'
    ],
    helpline: '1800 180 5131 / 0522-2288861'
  },
  {
    id: 'ignoaps-old-age-pension',
    titleHi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
    titleEn: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
    departmentHi: 'ग्रामीण विकास मंत्रालय एवं राज्य समाज कल्याण विभाग',
    departmentEn: 'Ministry of Rural Development & State Social Welfare Departments',
    category: 'pension',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: '60 वर्ष से अधिक आयु के बीपीएल वृद्ध नागरिकों को ₹1,000 से ₹1,500 प्रति माह की प्रत्यक्ष बैंक पेंशन सहायता।',
    shortDescEn: 'Monthly pension of ₹1,000 to ₹1,500 directly transferred to bank accounts of senior citizens aged 60+.',
    benefitsHi: 'बुढ़ापे में सम्मानजनक जीवनयापन हेतु नियमित मासिक पेंशन, बैंक खाते में स्वतः DBT अंतरण।',
    benefitsEn: 'Regular monthly pension credited directly to bank account for dignity in old age without dependency.',
    eligibilityCriteriaHi: [
      'आवेदक की आयु 60 वर्ष या उससे अधिक होनी चाहिए।',
      'आवेदक गरीबी रेखा से नीचे (BPL) परिवार से संबंधित होना चाहिए।',
      'केंद्र सरकार व राज्य सरकार के नियमों के अनुरूप आय सीमा लागू।'
    ],
    eligibilityCriteriaEn: [
      'Applicant must be 60 years of age or older.',
      'Must belong to a household living below poverty line (BPL).',
      'Valid Aadhaar and bank account seeded.'
    ],
    requiredDocuments: ['aadhaar', 'income_cert', 'domicile_cert', 'bank_passbook', 'photos'],
    fee: 'आवेदन पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://nsap.nic.in',
    sourceDomain: 'nsap.nic.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-21',
    isPublished: true,
    stepsHi: [
      'राष्ट्रीय सामाजिक सहायता कार्यक्रम (nsap.nic.in) या राज्य पेंशन पोर्टल (जैसे sspy-up.gov.in) पर जाएं।',
      '"वृद्धावस्था पेंशन ऑनलाइन आवेदन" विकल्प चुनें।',
      'व्यक्तिगत विवरण, जन्मतिथि प्रमाण और बीपीएल क्रमांक/आय प्रमाण पत्र भरें।',
      'बैंक पासबुक और आधार कार्ड की प्रति अपलोड करें।',
      'आवेदन रसीद संभालें; खंड विकास अधिकारी या समाज कल्याण अधिकारी द्वारा जांच उपरांत पेंशन स्वीकृत होती है।'
    ],
    stepsEn: [
      'Visit nsap.nic.in or state social security portal (e.g. sspy-up.gov.in).',
      'Select "Apply Online for Old Age Pension".',
      'Enter demographic details, age proof (Aadhaar), and BPL ration card/income credentials.',
      'Upload bank passbook and Aadhaar consent.',
      'Submit application and track status online; verified by BDO / District Social Welfare Officer.'
    ],
    helpline: '1800 180 5250'
  },
  {
    id: 'ignwps-widow-pension',
    titleHi: 'इंदिरा गांधी राष्ट्रीय विधवा पेंशन योजना (IGNWPS)',
    titleEn: 'Indira Gandhi National Widow Pension Scheme',
    departmentHi: 'ग्रामीण विकास मंत्रालय एवं महिला व बाल विकास विभाग',
    departmentEn: 'Ministry of Rural Development & Women Welfare Departments',
    category: 'pension',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'पति की मृत्यु के उपरांत 40 वर्ष या अधिक आयु की निराश्रित महिलाओं को ₹1,000 प्रति माह की नियमित पेंशन सहायता।',
    shortDescEn: 'Monthly pension support for destitute widows aged 40 and above living below poverty line.',
    benefitsHi: 'मासिक ₹1,000 की सुनिश्चित आर्थिक सहायता, बच्चों के पालन-पोषण में सहारा और सामाजिक सुरक्षा।',
    benefitsEn: 'Guaranteed ₹1,000 monthly DBT financial support for destitute widows and their children.',
    eligibilityCriteriaHi: [
      'महिला की आयु 40 वर्ष या अधिक होनी चाहिए और पति का देहांत हो चुका हो।',
      'परिवार गरीबी रेखा (BPL) श्रेणी में आता हो अथवा वार्षिक आय सीमा ₹2 लाख से कम हो।',
      'महिला ने पुनर्विवाह न किया हो।'
    ],
    eligibilityCriteriaEn: [
      'Widow aged 40 years or above whose husband has deceased.',
      'Household belongs to Below Poverty Line (BPL) or income under state threshold.',
      'Applicant has not remarried.'
    ],
    requiredDocuments: ['aadhaar', 'income_cert', 'domicile_cert', 'bank_passbook', 'photos'],
    fee: 'आवेदन पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://nsap.nic.in',
    sourceDomain: 'nsap.nic.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-23',
    isPublished: true,
    stepsHi: [
      'nsap.nic.in या राज्य के समाज कल्याण पोर्टल (जैसे sspy-up.gov.in) पर जाएं।',
      '"निराश्रित महिला (विधवा) पेंशन" विकल्प चुनें।',
      'पति का मृत्यु प्रमाण पत्र क्रमांक, महिला का आधार व बैंक खाता दर्ज करें।',
      'आय प्रमाण पत्र व शपथ पत्र अपलोड करें।',
      'सबमिट करने के बाद रसीद का प्रिंट लें। 30-45 दिनों में पेंशन बैंक खाते में शुरू हो जाएगी।'
    ],
    stepsEn: [
      'Visit nsap.nic.in or respective state pension portal (e.g. sspy-up.gov.in).',
      'Select "Widow / Destitute Women Pension".',
      'Enter deceased husband death certificate details, widow Aadhaar and bank details.',
      'Upload verified death certificate, income certificate and photograph.',
      'Submit application and save reference number; verification conducted by DWO within 30-45 days.'
    ],
    helpline: '1800 419 0001'
  },
  {
    id: 'swavlamban-udid-divyang',
    titleHi: 'विशिष्ट दिव्यांगता पहचान पत्र (UDID - स्वावलंबन पोर्टल)',
    titleEn: 'Unique Disability ID (UDID) Card - Swavlamban Portal',
    departmentHi: 'दिव्यांगजन सशक्तिकरण विभाग, सामाजिक न्याय एवं अधिकारिता मंत्रालय',
    departmentEn: 'Department of Empowerment of Persons with Disabilities, Ministry of Social Justice',
    category: 'disability',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'दिव्यांग नागरिकों के लिए पूरे देश में मान्य एक मात्र विशिष्ट पहचान पत्र, पेंशन एवं सहायक उपकरण सहायता।',
    shortDescEn: 'Single nationwide authentic digital identity card for persons with disabilities to access all government welfare.',
    benefitsHi: 'रेल/बस किराए में रियायत, दिव्यांग पेंशन, सहायक उपकरण (ट्राइसाइकिल/श्रवण यंत्र), शिक्षण आरक्षण और छात्रवृत्ति।',
    benefitsEn: 'Pan-India recognition, transit concessions, priority medical aid, free assistive aids and welfare benefits.',
    eligibilityCriteriaHi: [
      '40% या उससे अधिक दिव्यांगता (सक्षम मुख्य चिकित्सा अधिकारी द्वारा प्रमाणित) वाला कोई भी भारतीय नागरिक।',
      'जन्मजात या दुर्घटनाजन्य किसी भी 21 चिन्हित दिव्यांग श्रेणियों में शामिल व्यक्ति।'
    ],
    eligibilityCriteriaEn: [
      'Any Indian citizen with 40% or more certified disability under the RPwD Act 2016.',
      'Covers all 21 specified categories of disabilities.'
    ],
    requiredDocuments: ['aadhaar', 'domicile_cert', 'photos'],
    fee: 'UDID कार्ड बनाना पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://www.swavlambancard.gov.in',
    sourceDomain: 'swavlambancard.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-24',
    isPublished: true,
    stepsHi: [
      'स्वावलंबन पोर्टल (swavlambancard.gov.in) पर "Apply for Disability Certificate & UDID Card" पर क्लिक करें।',
      'व्यक्तिगत जानकारी, पता एवं दिव्यांगता का प्रकार (दृष्टिबाधित, मूक-बधिर, लोकोमोटर आदि) चुनें।',
      'पहचान प्रमाण (आधार) और श्वेत पृष्ठभूमि वाली पासपोर्ट फोटो अपलोड करें।',
      'नजदीकी जिला अस्पताल (CMO कार्यालय) में मेडिकल बोर्ड परीक्षण हेतु तिथि चुनें।',
      'मेडिकल बोर्ड सत्यापन के बाद ऑनलाइन क्यूआर-कोडेड UDID स्मार्ट कार्ड डाउनलोड करें।'
    ],
    stepsEn: [
      'Visit swavlambancard.gov.in and click "Apply for Disability Certificate & UDID Card".',
      'Enter personal credentials, resident address, and type of disability from the 21 recognized categories.',
      'Upload Aadhaar, signature/thumb impression, and recent photograph.',
      'Book a slot for medical assessment at the nearest District Civil Hospital (CMO Office).',
      'Upon board approval, download the digital UDID certificate and receive tamper-proof smart plastic card by post.'
    ],
    helpline: '011-24365019'
  },
  {
    id: 'pm-mudra-yojana',
    titleHi: 'प्रधानमंत्री मुद्रा योजना (PMMY - व्यापार ऋण)',
    titleEn: 'Pradhan Mantri Mudra Yojana (PMMY MSME Loans)',
    departmentHi: 'वित्तीय सेवाएं विभाग, वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Department of Financial Services, Ministry of Finance, Government of India',
    category: 'business',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: 'दुकान, व्यवसाय व सूक्ष्म उद्यमों हेतु बिना किसी गारंटी के ₹50,000 से लेकर ₹20 लाख तक का मुद्रा ऋण।',
    shortDescEn: 'Collateral-free business loans under Shishu (up to ₹50k), Kishore (up to ₹5L), and Tarun (up to ₹20L).',
    benefitsHi: 'बिना संपार्श्विक (No Collateral), उचित ब्याज दर, और नए व्यवसाय या मौजूदा दुकान के विस्तार हेतु पूंजी।',
    benefitsEn: 'Zero collateral requirements, affordable interest rates, and dedicated working capital Mudra Card.',
    eligibilityCriteriaHi: [
      'कोई भी भारतीय नागरिक जिसके पास गैर-कृषि आय सृजक सूक्ष्म व्यवसाय (दुकान, वर्कशॉप, सेवा) का प्रस्ताव हो।',
      'किसी भी बैंक या वित्तीय संस्थान का डिफाल्टर नहीं होना चाहिए।'
    ],
    eligibilityCriteriaEn: [
      'Any non-farm micro entrepreneur, shopkeeper, artisan, or small service business owner.',
      'Satisfactory credit track record without existing bank defaults.'
    ],
    requiredDocuments: ['aadhaar', 'pan', 'bank_passbook', 'photos'],
    fee: 'शिशु ऋण पर कोई प्रोसेसिंग फीस नहीं (₹0)',
    officialUrl: 'https://mudra.org.in',
    sourceDomain: 'mudra.org.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-25',
    isPublished: true,
    stepsHi: [
      'मुद्रा आधिकारिक पोर्टल (mudra.org.in) या जनसमर्थ पोर्टल (jansamarth.in) पर जाएं।',
      'ऋण की श्रेणी चुनें: शिशु (₹50,000 तक), किशोर (₹50,000 से ₹5 लाख) या तरुण (₹5 लाख से ₹20 लाख)।',
      'बिजनेस प्लान, दुकान का प्रमाण, आधार, पैन व 6 माह का बैंक स्टेटमेंट तैयार रखें।',
      'जनसमर्थ पोर्टल पर ऑनलाइन आवेदन करें अथवा निकटतम बैंक शाखा में आवेदन पत्र जमा करें।',
      'ऋण स्वीकृति उपरांत मुद्रा कार्ड प्राप्त करें जिससे एटीएम द्वारा कार्यशील पूंजी निकाली जा सकती है।'
    ],
    stepsEn: [
      'Visit mudra.org.in or the integrated JanSamarth loan portal (jansamarth.in).',
      'Select category: Shishu (up to ₹50,000), Kishore (₹50k to ₹5 Lakh), or Tarun (up to ₹20 Lakh).',
      'Prepare business project quotation, Aadhaar, PAN card, and 6-month bank statement.',
      'Submit digital application on JanSamarth or visit nearest public sector bank branch.',
      'Receive loan sanction and dedicated RuPay Mudra debit card for operational withdrawals.'
    ],
    helpline: '1800 180 1111 / 1800 11 0001'
  },
  {
    id: 'bihar-bhumi',
    titleHi: 'बिहार भूमि — ऑनलाइन दाखिल खारिज, जमाबंदी एवं खतियान नकल',
    titleEn: 'Bihar Bhumi — Online Land Mutation, Jamabandi & Revenue Records',
    departmentHi: 'राजस्व एवं भूमि सुधार विभाग, बिहार सरकार',
    departmentEn: 'Department of Revenue & Land Reforms, Govt. of Bihar',
    category: 'land_property',
    level: 'state',
    applicableStates: ['Bihar'],
    shortDescHi: 'बिहार राज्य के भूस्वामियों हेतु ऑनलाइन दाखिल-खारिज आवेदन, जमाबंदी पंजी, भू-लगान भुगतान एवं खतियान प्रति।',
    shortDescEn: 'Official land records portal for Bihar citizens to view certified Jamabandi, apply for mutation (Dakhil-Kharij), and pay land rent online.',
    benefitsHi: 'घर बैठे जमाबंदी नकल, खतियान विवरण, ऑनलाइन एलपीसी (भूमि कब्जा प्रमाण पत्र) एवं दाखिल-खारिज स्थिति जांच।',
    benefitsEn: 'Certified Jamabandi copy, online LPC (Land Possession Certificate), and mutation status checking.',
    eligibilityCriteriaHi: ['बिहार राज्य में कृषि या आवासीय भूमि के स्वामी', 'विलेख (केवाला), वंशावली या खतियानी अधिकार पत्र उपलब्ध हो'],
    eligibilityCriteriaEn: ['Landowners or legal heirs of agricultural/residential land in Bihar', 'Registered deed or ancestral land ownership record available'],
    requiredDocuments: ['जमीन की रजिस्ट्री प्रति (केवाला)', 'दाखिल-खारिज शुद्धि पत्र या पूर्व जमाबंदी विवरण', 'आधार कार्ड व मोबाइल नंबर'],
    fee: 'ऑनलाइन भूलेख व जमाबंदी अवलोकन निःशुल्क (₹0)',
    officialUrl: 'https://biharbhumi.bihar.gov.in',
    sourceDomain: 'biharbhumi.bihar.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-28',
    isPublished: true,
    stepsHi: [
      'biharbhumi.bihar.gov.in पर जाएं।',
      '"जमाबंदी पंजी देखें" या "ऑनलाइन दाखिल खारिज आवेदन" लिंक चुनें।',
      'अपना जिला, अंचल (Block) और मौजा चुनें।',
      'खाता नंबर, खेसरा नंबर या रैयत के नाम से खोजें और प्रमाणित डिजिटल नकल देखें।'
    ],
    stepsEn: [
      'Visit biharbhumi.bihar.gov.in official portal.',
      'Select "View Jamabandi Register" or "Apply Online Mutation".',
      'Select your District, Anchal (Block), and Mouza.',
      'Search via Khata number, Khesra number, or tenant name to view digital land records.'
    ],
    helpline: '1800 345 6215'
  },
  {
    id: 'rajasthan-apnakhata',
    titleHi: 'अपना खाता राजस्थान (ई-धरती) — ऑनलाइन जमाबंदी व नामांतरण',
    titleEn: 'Apna Khata Rajasthan (E-Dharti) — Online Jamabandi & Land Records',
    departmentHi: 'राजस्व मंडल, राजस्थान सरकार',
    departmentEn: 'Board of Revenue, Govt. of Rajasthan',
    category: 'land_property',
    level: 'state',
    applicableStates: ['Rajasthan'],
    shortDescHi: 'राजस्थान राज्य के किसानों हेतु ई-धरती पोर्टल द्वारा खेत की जमाबंदी नकल, खसरा नक्शा एवं नामांतरण प्रति।',
    shortDescEn: 'Rajasthan state official land record portal for digitally verified Jamabandi, Khasra maps, and mutation.',
    benefitsHi: 'तहसील के चक्कर बिना ऑनलाइन प्रमाणित नकल, पटवारी नामांतरण स्थिति एवं राजस्व अभिलेख सत्यापन।',
    benefitsEn: 'Certified land records, digital Jamabandi download, and mutation status checking.',
    eligibilityCriteriaHi: ['राजस्थान राज्य में भूमि स्वामी या काश्तकार'],
    eligibilityCriteriaEn: ['Landowner or legal tenant in Rajasthan'],
    requiredDocuments: ['खाता संख्या, खसरा संख्या या काश्तकार का नाम', 'आधार कार्ड'],
    fee: 'डिजिटल हस्ताक्षर युक्त नकल ₹20 सरकारी शुल्क, सामान्य अवलोकन निःशुल्क (₹0)',
    officialUrl: 'https://apnakhata.rajasthan.gov.in',
    sourceDomain: 'apnakhata.rajasthan.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-28',
    isPublished: true,
    stepsHi: [
      'apnakhata.rajasthan.gov.in पर जाएं और जिले का चयन करें।',
      'तहसील और फिर गांव (पटवार मंडल) चुनें।',
      'खाता संख्या या खसरा संख्या दर्ज करें।',
      'डिजिटल हस्ताक्षरित जमाबंदी नकल तुरंत डाउनलोड करें।'
    ],
    stepsEn: [
      'Go to apnakhata.rajasthan.gov.in and select district.',
      'Select Tehsil and village (Patwar Mandal).',
      'Enter Khata number or Khasra number.',
      'Download digitally signed Jamabandi copy.'
    ],
    helpline: '0145-2627719'
  },
  {
    id: 'mp-bhulekh',
    titleHi: 'मध्य प्रदेश भूलेख (MP Bhulekh) — खसरा, खतौनी व भू-नक्शा',
    titleEn: 'MP Bhulekh — Online Khasra, Khatauni & Land Maps (Madhya Pradesh)',
    departmentHi: 'राजस्व विभाग, मध्य प्रदेश शासन',
    departmentEn: 'Department of Revenue, Govt. of Madhya Pradesh',
    category: 'land_property',
    level: 'state',
    applicableStates: ['Madhya Pradesh'],
    shortDescHi: 'मध्य प्रदेश के किसानों व भूस्वामियों हेतु ऑनलाइन खसरा-खतौनी नकल, ऋण पुस्तिका एवं भू-नक्शा प्रति।',
    shortDescEn: 'Official revenue records portal of Madhya Pradesh for verified Khasra, Khatauni copies, and digital maps.',
    benefitsHi: 'पीएम-किसान एवं बैंक लोन हेतु अनिवार्य प्रमाणित खसरा नकल 1 मिनट में डाउनलोड।',
    benefitsEn: 'Instant certified Khasra/Khatauni download for PM-KISAN verification and bank agricultural credit.',
    eligibilityCriteriaHi: ['मध्य प्रदेश में भूमि स्वामी'],
    eligibilityCriteriaEn: ['Landholder in Madhya Pradesh'],
    requiredDocuments: ['खसरा नंबर या भूस्वामी का नाम', 'आधार कार्ड'],
    fee: 'सामान्य अवलोकन निःशुल्क (₹0), प्रमाणित प्रति ₹30',
    officialUrl: 'https://mpbhulekh.gov.in',
    sourceDomain: 'mpbhulekh.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-28',
    isPublished: true,
    stepsHi: [
      'mpbhulekh.gov.in पर जाएं।',
      '"भू-अभिलेख" (खसरा/खतौनी) विकल्प चुनें।',
      'जिला, तहसील और गांव चुनें।',
      'खसरा नंबर चुनकर ऑनलाइन प्रमाणित प्रति देखें व डाउनलोड करें।'
    ],
    stepsEn: [
      'Visit mpbhulekh.gov.in.',
      'Choose "Land Records" (Khasra/Khatauni).',
      'Select District, Tehsil, and Village.',
      'Pick Khasra number and download certified revenue copy.'
    ],
    helpline: '1800 233 1394'
  },
  {
    id: 'voter-id-eci',
    titleHi: 'मतदाता पहचान पत्र (Voter ID / EPIC) — नया आवेदन व ई-एपिक डाउनलोड',
    titleEn: 'Voter ID (EPIC) — New Registration & Digital e-EPIC Download',
    departmentHi: 'भारत निर्वाचन आयोग (ECI)',
    departmentEn: 'Election Commission of India (ECI)',
    category: 'identity',
    level: 'central',
    applicableStates: ['ALL'],
    shortDescHi: '18 वर्ष आयु पूर्ण करने वाले भारतीय नागरिकों हेतु नया वोटर आईडी कार्ड (Form 6), पता संशोधन एवं डिजिटल ई-एपिक डाउनलोड।',
    shortDescEn: 'Official Election Commission of India service for new voter enrollment, correction, and digital e-EPIC download.',
    benefitsHi: 'संवैधानिक मताधिकार का प्रयोग, राष्ट्रीय पहचान व पते का आधिकारिक प्रमाण एवं मुफ्त ई-एपिक पीडीएफ डाउनलोड।',
    benefitsEn: 'Constitutional right to vote, sovereign proof of identity and residence, and free digital e-EPIC download.',
    eligibilityCriteriaHi: ['भारतीय नागरिक', 'आयु 18 वर्ष या उससे अधिक', 'संबंधित निर्वाचन क्षेत्र का सामान्य निवासी'],
    eligibilityCriteriaEn: ['Citizen of India', 'Age 18 years or above', 'Ordinary resident of the polling constituency'],
    requiredDocuments: ['आयु प्रमाण (जन्म प्रमाण पत्र/10वीं मार्कशीट/आधार)', 'निवास प्रमाण (बिजली बिल/राशन कार्ड/पासपोर्ट)', 'पासपोर्ट साइज रंगीन फोटो'],
    fee: 'पूर्णतः निःशुल्क (₹0)',
    officialUrl: 'https://voters.eci.gov.in',
    sourceDomain: 'voters.eci.gov.in',
    sourceType: 'individually_verified',
    lastReviewed: '2026-10-28',
    isPublished: true,
    stepsHi: [
      'voters.eci.gov.in पोर्टल पर जाएं।',
      'नए मतदाता हेतु "Form 6" चुनें।',
      'व्यक्तिगत विवरण, जन्मतिथि, पता भरें और दस्तावेज अपलोड करें।',
      'बीएलओ (BLO) द्वारा भौतिक सत्यापन उपरांत वोटर आईडी कार्ड सीधे डाक द्वारा घर भेजा जाएगा।'
    ],
    stepsEn: [
      'Visit voters.eci.gov.in.',
      'Click on "Form 6" for new voter registration.',
      'Fill in applicant details, address, and upload KYC documents.',
      'Upon BLO field verification, physical EPIC card is dispatched to your residence by speed post.'
    ],
    helpline: '1950'
  }
];

