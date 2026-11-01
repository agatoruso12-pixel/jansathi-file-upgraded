/**
 * JANSAATHI (जनसाथी) — Indian Public Services Search Intelligence
 * Comprehensive Synonyms, Phonetic Transliterations & Intent Clusters
 */

export interface ConceptIntent {
  id: string;
  conceptTitleHi: string;
  conceptTitleEn: string;
  conceptDescHi: string;
  conceptDescEn: string;
  primaryCategory: string;
  matchedKeywords: string[];
  suggestedSchemeIds: string[];
  relevantStates?: string[];
}

export const SYNONYM_CLUSTERS: Record<string, ConceptIntent> = {
  girl_child: {
    id: 'girl_child',
    conceptTitleHi: 'बेटी एवं बालिका कल्याण संबंधित सरकारी योजनाएँ',
    conceptTitleEn: 'Government Schemes & Welfare for Daughters and Girls',
    conceptDescHi: 'बालिकाओं की शिक्षा, स्वास्थ्य, वित्तीय सुरक्षा एवं छात्रवृत्ति से जुड़ी सभी केंद्रीय व राज्य स्तरीय योजनाएं',
    conceptDescEn: 'Central and state schemes supporting girl child education, health, financial security and welfare',
    primaryCategory: 'women_child',
    matchedKeywords: [
      'beti', 'बेटी', 'betiya', 'बेटियां', 'betiyan', 'ladki', 'लड़की', 'ladkiyan', 'लड़कियां',
      'kanya', 'कन्या', 'kanyayein', 'कन्याएं', 'daughter', 'daughters', 'girl', 'girls',
      'girl child', 'female child', 'sukanya', 'सुकन्या', 'balika', 'बालिका', 'kanya sumangala',
      'कन्या सुमंगला', 'beti bachao', 'बेटी बचाओ', 'beti padhao', 'बेटी पढ़ाओ', 'laadli', 'लाडली',
      'shishu', 'baby girl', 'single girl child', 'udaan', 'pragati', 'begum hazrat',
      'meri beti', 'beti ke liye', 'beti ke liye paisa', 'ladki ki padhai', 'beti ke janam',
      'kanya ke liye koi yojana', 'scholarship for daughter', 'kanya yojana'
    ],
    suggestedSchemeIds: [
      'sukanya-samriddhi',
      'beti-bachao-beti-padhao',
      'up-kanya-sumangala',
      'pragati-scholarship-girls',
      'national-scholarship-portal',
      'crs-birth-registration'
    ]
  },
  farmer: {
    id: 'farmer',
    conceptTitleHi: 'किसान एवं कृषि कल्याण संबंधित सरकारी योजनाएँ',
    conceptTitleEn: 'Government Schemes for Farmers & Agriculture Welfare',
    conceptDescHi: 'पीएम-किसान, फसल बीमा, किसान क्रेडिट कार्ड, खाद-बीज सब्सिडी एवं कृषि सहायता',
    conceptDescEn: 'PM-KISAN, crop insurance, Kisan Credit Card (KCC), fertilizer subsidies & agri-support',
    primaryCategory: 'agriculture',
    matchedKeywords: [
      'kisan', 'किसान', 'kisaan', 'farmer', 'farmers', 'kheti', 'खेती', 'khet', 'खेत',
      'annadata', 'अन्नदाता', 'krishi', 'कृषि', 'fasal', 'फसल', 'fasal bima', 'फसल बीमा',
      'pm kisan', 'पीएम किसान', 'kcc', 'केसीसी', 'kisan credit card', 'khad', 'खाद',
      'beej', 'बीज', 'soil health', 'mandi', 'e-nam', 'tractor', 'sinchai', 'सिंचाई',
      'kisan subsidy', 'kisan ki subsidy', 'subsidy chahiye', 'fasal kharab', 'fasal kharab ho gayi',
      'fasal nuksan', 'kisan ko fayda', 'kisan ko sarkar se kya fayda', 'help for farming', 'financial help for farming'
    ],
    suggestedSchemeIds: [
      'pm-kisan',
      'pm-fasal-bima',
      'kisan-credit-card',
      'up-bhulekh-khatauni'
    ]
  },
  student: {
    id: 'student',
    conceptTitleHi: 'छात्र एवं शिक्षा छात्रवृत्ति संबंधित सरकारी योजनाएँ',
    conceptTitleEn: 'Government Schemes for Students & Education Scholarships',
    conceptDescHi: 'प्री-मैट्रिक, पोस्ट-मैट्रिक, उच्च शिक्षा, शुल्क प्रतिपूर्ति एवं राष्ट्रीय छात्रवृत्ति पोर्टल',
    conceptDescEn: 'Pre-matric, post-matric, higher education, fee reimbursements and National Scholarship Portal',
    primaryCategory: 'education',
    matchedKeywords: [
      'student', 'students', 'vidyarthi', 'विद्यार्थी', 'chhatra', 'छात्र', 'chhatraen', 'छात्राएं',
      'padhai', 'पढ़ाई', 'shiksha', 'शिक्षा', 'scholarship', 'छात्रवृत्ति', 'fellowship',
      'college', 'कॉलेज', 'school', 'स्कूल', 'fee', 'फीस', 'fee waiver', 'otr', 'nsp',
      'education loan', 'laptop', 'tablet', 'study', 'exam', 'admission',
      'padhai ke liye paise', '10th pass scholarship', '10th pass students', 'college fees', 'college fees help', 'fees ke liye help'
    ],
    suggestedSchemeIds: [
      'national-scholarship-portal',
      'up-scholarship-portal',
      'pragati-scholarship-girls'
    ]
  },
  senior_citizen: {
    id: 'senior_citizen',
    conceptTitleHi: 'वरिष्ठ नागरिक एवं वृद्धावस्था पेंशन योजनाएँ',
    conceptTitleEn: 'Government Schemes for Senior Citizens & Old Age Pension',
    conceptDescHi: 'वृद्धावस्था पेंशन, आयुष्मान वय वंदना (70+ निःशुल्क इलाज), अटल पेंशन एवं वरिष्ठ नागरिक कल्याण',
    conceptDescEn: 'Old age pension, Ayushman Vay Vandana (70+ free healthcare), Atal Pension and elder care',
    primaryCategory: 'pension',
    matchedKeywords: [
      'senior citizen', 'old age', 'elderly', 'buzurg', 'बुजुर्ग', 'bujurg', 'vridha', 'वृद्ध',
      'vridhavastha', 'वृद्धावस्था', 'budhapa', 'बुढ़ापा', 'pension', 'पेंशन', '60 plus',
      '70 plus', '70+', 'vayoshri', 'वयोश्री', 'atal pension', 'अटल पेंशन', 'apy', 'vriddha',
      'buzurg pension', 'buzurg pension kaise', 'father is 65', 'वृद्धावस्था पेंशन आवेदन', 'bujurg sahayata'
    ],
    suggestedSchemeIds: [
      'ignoaps-old-age-pension',
      'ayushman-bharat-pmjay',
      'atal-pension-yojana'
    ]
  },
  widow: {
    id: 'widow',
    conceptTitleHi: 'विधवा एवं निराश्रित महिला पेंशन योजनाएँ',
    conceptTitleEn: 'Government Pension & Welfare for Widows and Destitute Women',
    conceptDescHi: 'पति की मृत्यु के बाद मासिक आर्थिक सहायता, विधवा पेंशन एवं महिला संबल योजनाएँ',
    conceptDescEn: 'Monthly financial assistance for widows, state widow pension and women support schemes',
    primaryCategory: 'pension',
    matchedKeywords: [
      'widow', 'widows', 'vidhwa', 'विधवा', 'vidhva', 'nirashrit mahila', 'निराश्रित महिला',
      'pati ki mrityu', 'पति की मृत्यु', 'single woman', 'destitute women', 'ekal nari',
      'vidhwa pension', 'vidhwa pension kaise', 'विधवा पेंशन आवेदन'
    ],
    suggestedSchemeIds: [
      'ignwps-widow-pension',
      'up-edistrict-certificates',
      'ration-card-onorc'
    ]
  },
  divyang: {
    id: 'divyang',
    conceptTitleHi: 'दिव्यांगजन (विकलांग) कल्याण एवं यूडीआईडी कार्ड',
    conceptTitleEn: 'Welfare Schemes & UDID Cards for Persons with Disabilities (Divyangjan)',
    conceptDescHi: 'विशिष्ट दिव्यांगता पहचान पत्र (UDID), दिव्यांग पेंशन, सहायक उपकरण एवं आरक्षण सहायता',
    conceptDescEn: 'Unique Disability ID (UDID), Divyangjan pension, assistive aids and welfare benefits',
    primaryCategory: 'disability',
    matchedKeywords: [
      'disability', 'disabled', 'divyang', 'दिव्यांग', 'divyangjan', 'दिव्यांगजन', 'viklang',
      'विकलांग', 'handicap', 'handicapped', 'pwd', 'blind', 'deaf', 'udid', 'यूडीआईडी',
      'swavlamban', 'स्वावलंबन', 'adip', 'prosthetics', 'tricycle',
      'divyang certificate', 'viklang certificate', 'udid card', 'दिव्यांग प्रमाण पत्र', 'divyang certificate online'
    ],
    suggestedSchemeIds: [
      'swavlamban-udid-divyang',
      'ayushman-bharat-pmjay',
      'national-scholarship-portal'
    ]
  },
  ration: {
    id: 'ration',
    conceptTitleHi: 'राशन कार्ड, खाद्यान्न एवं वन नेशन वन राशन कार्ड',
    conceptTitleEn: 'Ration Card, Food Security & One Nation One Ration Card',
    conceptDescHi: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA), मुफ्त गेहूं-चावल, अंत्योदय कार्ड एवं राशन में नाम जोड़ना',
    conceptDescEn: 'NFSA subsidized and free foodgrains, Antyodaya cards, One Nation One Ration Card portability',
    primaryCategory: 'ration',
    matchedKeywords: [
      'ration', 'rashan', 'राशन', 'ration card', 'राशन कार्ड', 'khadyann', 'खाद्यान्न',
      'food', 'gehu', 'गेहूं', 'chawal', 'चावल', 'bpl', 'बीपीएल', 'antyodaya', 'अंत्योदय',
      'aay', 'phh', 'kotedar', 'कोटेदार', 'fair price shop', 'fps', 'onorc', 'nfsa'
    ],
    suggestedSchemeIds: [
      'ration-card-onorc',
      'ayushman-bharat-pmjay'
    ]
  },
  land_records: {
    id: 'land_records',
    conceptTitleHi: 'भूलेख, खतौनी, खसरा एवं जमीन रजिस्ट्री अभिलेख',
    conceptTitleEn: 'Land Records, Khatauni, Khasra & Property Registration',
    conceptDescHi: 'जमीन की खतौनी नकल, खसरा, भू-नक्शा, दाखिल-खारिज स्थिति एवं संपत्ति पंजीकरण',
    conceptDescEn: 'Online certified Khatauni copy, Khasra, digitized land maps, mutation and property registration',
    primaryCategory: 'land_property',
    matchedKeywords: [
      'khatauni', 'खतौनी', 'khasra', 'खसरा', 'bhulekh', 'भूलेख', 'jameen', 'जमीन',
      'property', 'संपत्ति', 'registry', 'रजिस्ट्री', 'jamabandi', 'जमाबंदी', 'dakhil kharij',
      'दाखिल खारिज', 'mutation', 'bhu naksha', 'भू नक्शा', 'ror', 'patta', 'पट्टा', 'lekhpal',
      'zameen hai', 'zameen hai khatauni kaise nikale', 'khatauni kaise nikale', 'check land records',
      'zameen ka record', 'khasra number se zameen', 'khasra number', 'zameen check', 'जमीन का रिकॉर्ड', 'online zameen'
    ],
    suggestedSchemeIds: [
      'up-bhulekh-khatauni',
      'pm-kisan'
    ]
  },
  health: {
    id: 'health',
    conceptTitleHi: 'स्वास्थ्य, आयुष्मान कार्ड एवं निःशुल्क इलाज योजनाएँ',
    conceptTitleEn: 'Healthcare, Ayushman Bharat & Free Hospitalization Schemes',
    conceptDescHi: '₹5 लाख तक का कैशलेस अस्पताल इलाज, जन औषधि केंद्र, दवाइयां एवं स्वास्थ्य सुरक्षा',
    conceptDescEn: 'Cashless hospital treatment up to ₹5 Lakh, Jan Aushadhi generic medicines and health schemes',
    primaryCategory: 'health',
    matchedKeywords: [
      'health', 'swasthya', 'स्वास्थ्य', 'ilaj', 'इलाज', 'hospital', 'अस्पताल', 'dawai', 'दवाई',
      'ayushman', 'आयुष्मान', 'pmjay', 'pm-jay', 'golden card', 'गोल्डन कार्ड', 'bima',
      'insurance', 'bimari', 'बीमारी', 'medical', 'operation', 'jan aushadhi'
    ],
    suggestedSchemeIds: [
      'ayushman-bharat-pmjay'
    ]
  },
  housing: {
    id: 'housing',
    conceptTitleHi: 'प्रधानमंत्री आवास योजना (पक्का मकान सहायता)',
    conceptTitleEn: 'Pradhan Mantri Awas Yojana (Pucca Housing Assistance)',
    conceptDescHi: 'ग्रामीण एवं शहरी क्षेत्रों में बेघर व कच्चे मकान वालों को पक्के मकान निर्माण हेतु सरकारी अनुदान',
    conceptDescEn: 'Government subsidies for construction of dignified pucca houses in rural and urban areas',
    primaryCategory: 'housing',
    matchedKeywords: [
      'housing', 'awas', 'आवास', 'makan', 'मकान', 'ghar', 'घर', 'pmay', 'पीएम आवास',
      'indira awas', 'इंदिरा आवास', 'pucca ghar', 'पक्का घर', 'home loan subsidy'
    ],
    suggestedSchemeIds: [
      'pm-awas-yojana'
    ]
  },
  employment: {
    id: 'employment',
    conceptTitleHi: 'रोजगार, श्रमिक कल्याण एवं पारंपरिक कारीगर योजनाएँ',
    conceptTitleEn: 'Employment, Unorganized Labour & Artisan Schemes',
    conceptDescHi: 'ई-श्रम कार्ड, पीएम विश्वकर्मा योजना, मनरेगा जॉब कार्ड एवं टूलकिट सहायता',
    conceptDescEn: 'e-Shram card, PM Vishwakarma scheme, MGNREGA job card and toolkit grants for workers',
    primaryCategory: 'employment',
    matchedKeywords: [
      'employment', 'rozgar', 'रोजगार', 'job', 'नौकरी', 'shramik', 'श्रमिक', 'mazdoor', 'मजदूर',
      'eshram', 'ईश्रम', 'e-shram', 'mgnrega', 'मनरेगा', 'nrega', 'नरेगा', 'job card',
      'vishwakarma', 'विश्वकर्मा', 'karigar', 'कारीगर', 'artisan', 'kaushal', 'skill', 'shram'
    ],
    suggestedSchemeIds: [
      'eshram-card',
      'pm-vishwakarma',
      'udyam-registration'
    ]
  },
  business: {
    id: 'business',
    conceptTitleHi: 'व्यवसाय, दुकान, एमएसएमई एवं सरकारी ऋण योजनाएँ',
    conceptTitleEn: 'Business, Retail Shops, MSME & Government Credit Schemes',
    conceptDescHi: 'उद्यम पंजीकरण, पीएम मुद्रा ऋण, छोटे व्यापारियों हेतु बिना गारंटी लोन एवं उद्योग प्रोत्साहन',
    conceptDescEn: 'Udyam registration, PM Mudra loans, collateral-free credit for shopkeepers and enterprises',
    primaryCategory: 'business',
    matchedKeywords: [
      'business', 'vyapar', 'व्यापार', 'dukan', 'दुकान', 'dukandar', 'दुकानदार', 'udyam', 'उद्यम',
      'msme', 'एमएसएमई', 'mudra', 'मुद्रा', 'mudra loan', 'loan', 'ऋण', 'karz', 'कर्ज',
      'startup', 'credit', 'sme'
    ],
    suggestedSchemeIds: [
      'udyam-registration',
      'pm-mudra-yojana',
      'pm-vishwakarma'
    ]
  },
  identity: {
    id: 'identity',
    conceptTitleHi: 'नागरिक पहचान, आधार, पैन एवं ड्राइविंग लाइसेंस',
    conceptTitleEn: 'Citizen Identity, Aadhaar, PAN & Driving Licences',
    conceptDescHi: 'आधार कार्ड अपडेट, तत्काल ई-पैन कार्ड, लर्निंग व परमानेंट ड्राइविंग लाइसेंस एवं डिजिलॉकर',
    conceptDescEn: 'Aadhaar updates, instant e-PAN issuance, Sarathi driving licences and DigiLocker',
    primaryCategory: 'identity',
    matchedKeywords: [
      'identity', 'aadhaar', 'आधार', 'aadhar', 'pan', 'पैन', 'pan card', 'voter id', 'वोटर',
      'driving license', 'driving licence', 'dl', 'डीएल', 'sarathi', 'सारथी', 'digilocker',
      'डिजिलॉकर', 'parivahan', 'परिवहन', 'id card', 'pehchan'
    ],
    suggestedSchemeIds: [
      'aadhaar-update',
      'instant-epan',
      'sarathi-driving-license',
      'digilocker'
    ]
  },
  certificates: {
    id: 'certificates',
    conceptTitleHi: 'सरकारी प्रमाण पत्र (जाति, आय, निवास एवं जन्म प्रमाण पत्र)',
    conceptTitleEn: 'Government Revenue Certificates (Caste, Income, Domicile & Birth)',
    conceptDescHi: 'तहसील के चक्कर बिना ऑनलाइन जाति, आय, निवास, जन्म एवं मृत्यु प्रमाण पत्र आवेदन',
    conceptDescEn: 'Digitally signed caste, income, residence/domicile, and civil registration birth certificates',
    primaryCategory: 'certificates',
    matchedKeywords: [
      'certificate', 'certificates', 'praman patra', 'प्रमाण पत्र', 'caste', 'जाति', 'jati',
      'income', 'आय', 'aay', 'domicile', 'निवास', 'niwas', 'birth certificate', 'जन्म प्रमाण पत्र',
      'janam', 'edistrict', 'ई-डिस्ट्रिक्ट', 'e-district', 'esathi', 'crs', 'tehsildar'
    ],
    suggestedSchemeIds: [
      'up-edistrict-certificates',
      'crs-birth-registration'
    ]
  }
};

/**
 * Phonetic character maps & common typo substitutions for Indian Romanized Hindi / Hinglish
 */
export const PHONETIC_CORRECTIONS: Record<string, string> = {
  'kisaan': 'kisan',
  'kissaan': 'kisan',
  'kheshra': 'khasra',
  'khasara': 'khasra',
  'khatoni': 'khatauni',
  'khataoni': 'khatauni',
  'bhulekh': 'bhulekh',
  'bhu-lekh': 'bhulekh',
  'adhaar': 'aadhaar',
  'aadhar': 'aadhaar',
  'aaddhar': 'aadhaar',
  'adahar': 'aadhaar',
  'sukany': 'sukanya',
  'sukanyaa': 'sukanya',
  'samridhi': 'samriddhi',
  'samriddi': 'samriddhi',
  'bety': 'beti',
  'betiyaan': 'betiya',
  'betya': 'betiya',
  'kany': 'kanya',
  'ladky': 'ladki',
  'larki': 'ladki',
  'larkiya': 'ladki',
  'chhatra': 'chhatra',
  'chhatr': 'chhatra',
  'chhatravriti': 'scholarship',
  'chhatravritti': 'scholarship',
  'bujurg': 'buzurg',
  'bujurgon': 'buzurg',
  'vriddh': 'vridha',
  'vidhva': 'vidhwa',
  'vidhawa': 'vidhwa',
  'viklang': 'divyang',
  'rashan': 'ration',
  'raashan': 'ration',
  'rasan': 'ration',
  'ayshman': 'ayushman',
  'ayusman': 'ayushman',
  'aayushman': 'ayushman',
  'vishwakarmaa': 'vishwakarma',
  'vishwakarma': 'vishwakarma',
  'vishwa karma': 'vishwakarma',
  'eshraam': 'eshram',
  'e-sram': 'eshram',
  'shraam': 'shramik'
};

export const INDIAN_STATES_ALIASES: Record<string, string> = {
  'up': 'Uttar Pradesh',
  'uttar pradesh': 'Uttar Pradesh',
  'u.p.': 'Uttar Pradesh',
  'bihar': 'Bihar',
  'rajasthan': 'Rajasthan',
  'raj': 'Rajasthan',
  'mp': 'Madhya Pradesh',
  'madhya pradesh': 'Madhya Pradesh',
  'm.p.': 'Madhya Pradesh',
  'maharashtra': 'Maharashtra',
  'mh': 'Maharashtra',
  'delhi': 'Delhi',
  'nct of delhi': 'Delhi',
  'punjab': 'Punjab',
  'haryana': 'Haryana',
  'gujarat': 'Gujarat',
  'gj': 'Gujarat',
  'karnataka': 'Karnataka',
  'tamil nadu': 'Tamil Nadu',
  'tn': 'Tamil Nadu',
  'west bengal': 'West Bengal',
  'wb': 'West Bengal',
  'bengal': 'West Bengal',
  'kerala': 'Kerala',
  'odisha': 'Odisha',
  'orissa': 'Odisha',
  'andhra pradesh': 'Andhra Pradesh',
  'ap': 'Andhra Pradesh',
  'telangana': 'Telangana',
  'ts': 'Telangana',
  'assam': 'Assam',
  'jharkhand': 'Jharkhand',
  'chhattisgarh': 'Chhattisgarh',
  'cg': 'Chhattisgarh',
  'uttarakhand': 'Uttarakhand',
  'uk': 'Uttarakhand',
  'himachal pradesh': 'Himachal Pradesh',
  'hp': 'Himachal Pradesh',
  'jammu and kashmir': 'Jammu & Kashmir',
  'j&k': 'Jammu & Kashmir',
  'goa': 'Goa'
};

