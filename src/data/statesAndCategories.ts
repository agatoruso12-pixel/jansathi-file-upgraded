import { CitizenDocument, LockerSubcategoryItem } from '../types';

export interface StateInfo {
  id: string;
  nameEn: string;
  nameHi: string;
  type: 'state' | 'ut';
  portalName: string;
  portalUrl: string;
}

export interface CategoryInfo {
  id: string;
  nameEn: string;
  nameHi: string;
  iconName: string;
  color: string;
  descriptionEn: string;
  descriptionHi: string;
}

export const INDIAN_STATES_AND_UTS: StateInfo[] = [
  // 28 States
  { id: 'AP', nameEn: 'Andhra Pradesh', nameHi: 'आंध्र प्रदेश', type: 'state', portalName: 'MeeSeva AP', portalUrl: 'https://meeseva.ap.gov.in' },
  { id: 'AR', nameEn: 'Arunachal Pradesh', nameHi: 'अरुणाचल प्रदेश', type: 'state', portalName: 'eService Arunachal', portalUrl: 'https://eservice.arunachal.gov.in' },
  { id: 'AS', nameEn: 'Assam', nameHi: 'असम', type: 'state', portalName: 'Sewa Setu', portalUrl: 'https://sewasetu.assam.gov.in' },
  { id: 'BR', nameEn: 'Bihar', nameHi: 'बिहार', type: 'state', portalName: 'RTPS Bihar', portalUrl: 'https://serviceonline.bihar.gov.in' },
  { id: 'CG', nameEn: 'Chhattisgarh', nameHi: 'छत्तीसगढ़', type: 'state', portalName: 'e-District CG', portalUrl: 'https://edistrict.cgstate.gov.in' },
  { id: 'GA', nameEn: 'Goa', nameHi: 'गोवा', type: 'state', portalName: 'Goa Online', portalUrl: 'https://goaonline.gov.in' },
  { id: 'GJ', nameEn: 'Gujarat', nameHi: 'गुजरात', type: 'state', portalName: 'Digital Gujarat', portalUrl: 'https://www.digitalgujarat.gov.in' },
  { id: 'HR', nameEn: 'Haryana', nameHi: 'हरियाणा', type: 'state', portalName: 'Antyodaya Saral', portalUrl: 'https://saralharyana.gov.in' },
  { id: 'HP', nameEn: 'Himachal Pradesh', nameHi: 'हिमाचल प्रदेश', type: 'state', portalName: 'e-District HP', portalUrl: 'https://edistrict.hp.gov.in' },
  { id: 'JH', nameEn: 'Jharkhand', nameHi: 'झारखंड', type: 'state', portalName: 'JharSewa', portalUrl: 'https://jharsewa.jharkhand.gov.in' },
  { id: 'KA', nameEn: 'Karnataka', nameHi: 'कर्नाटक', type: 'state', portalName: 'Seva Sindhu', portalUrl: 'https://sevasindhu.karnataka.gov.in' },
  { id: 'KL', nameEn: 'Kerala', nameHi: 'केरल', type: 'state', portalName: 'e-District Kerala', portalUrl: 'https://edistrict.kerala.gov.in' },
  { id: 'MP', nameEn: 'Madhya Pradesh', nameHi: 'मध्य प्रदेश', type: 'state', portalName: 'MP e-District', portalUrl: 'https://mpedistrict.gov.in' },
  { id: 'MH', nameEn: 'Maharashtra', nameHi: 'महाराष्ट्र', type: 'state', portalName: 'Aaple Sarkar', portalUrl: 'https://aaplesarkar.mahaonline.gov.in' },
  { id: 'MN', nameEn: 'Manipur', nameHi: 'मणिपुर', type: 'state', portalName: 'e-District Manipur', portalUrl: 'https://eservicesmanipur.gov.in' },
  { id: 'ML', nameEn: 'Meghalaya', nameHi: 'मेघालय', type: 'state', portalName: 'e-District Meghalaya', portalUrl: 'https://megedistrict.gov.in' },
  { id: 'MZ', nameEn: 'Mizoram', nameHi: 'मिज़ोरम', type: 'state', portalName: 'e-District Mizoram', portalUrl: 'https://edistrict.mizoram.gov.in' },
  { id: 'NL', nameEn: 'Nagaland', nameHi: 'नागालैंड', type: 'state', portalName: 'Nagaland State Portal', portalUrl: 'https://nagaland.gov.in' },
  { id: 'OD', nameEn: 'Odisha', nameHi: 'ओडिशा', type: 'state', portalName: 'Odisha One', portalUrl: 'https://odishaone.gov.in' },
  { id: 'PB', nameEn: 'Punjab', nameHi: 'पंजाब', type: 'state', portalName: 'e-Sewa Punjab', portalUrl: 'https://esewa.punjab.gov.in' },
  { id: 'RJ', nameEn: 'Rajasthan', nameHi: 'राजस्थान', type: 'state', portalName: 'e-Mitra', portalUrl: 'https://emitra.rajasthan.gov.in' },
  { id: 'SK', nameEn: 'Sikkim', nameHi: 'सिक्किम', type: 'state', portalName: 'e-Services Sikkim', portalUrl: 'https://sikkim.gov.in' },
  { id: 'TN', nameEn: 'Tamil Nadu', nameHi: 'तमिलनाडु', type: 'state', portalName: 'e-Sevai TNeGA', portalUrl: 'https://tnesevai.tn.gov.in' },
  { id: 'TS', nameEn: 'Telangana', nameHi: 'तेलंगाना', type: 'state', portalName: 'T-App Folio', portalUrl: 'https://meeseva.telangana.gov.in' },
  { id: 'TR', nameEn: 'Tripura', nameHi: 'त्रिपुरा', type: 'state', portalName: 'e-District Tripura', portalUrl: 'https://edistrict.tripura.gov.in' },
  { id: 'UP', nameEn: 'Uttar Pradesh', nameHi: 'उत्तर प्रदेश', type: 'state', portalName: 'e-District UP', portalUrl: 'https://edistrict.up.gov.in' },
  { id: 'UK', nameEn: 'Uttarakhand', nameHi: 'उत्तराखंड', type: 'state', portalName: 'e-District Uttarakhand', portalUrl: 'https://edistrict.uk.gov.in' },
  { id: 'WB', nameEn: 'West Bengal', nameHi: 'पश्चिम बंगाल', type: 'state', portalName: 'e-District West Bengal', portalUrl: 'https://edistrict.wb.gov.in' },

  // 8 Union Territories
  { id: 'AN', nameEn: 'Andaman & Nicobar Islands', nameHi: 'अंडमान और निकोबार द्वीप समूह', type: 'ut', portalName: 'e-District Andaman', portalUrl: 'https://edistrict.andaman.gov.in' },
  { id: 'CH', nameEn: 'Chandigarh', nameHi: 'चंडीगढ़', type: 'ut', portalName: 'e-Services Chandigarh', portalUrl: 'https://chandigarh.gov.in' },
  { id: 'DN', nameEn: 'Dadra & Nagar Haveli and Daman & Diu', nameHi: 'दादरा एवं नगर हवेली और दमन एवं दीव', type: 'ut', portalName: 'e-Services DNH&DD', portalUrl: 'https://ddd.gov.in' },
  { id: 'DL', nameEn: 'Delhi (NCT)', nameHi: 'दिल्ली (राष्ट्रीय राजधानी क्षेत्र)', type: 'ut', portalName: 'e-District Delhi', portalUrl: 'https://edistrict.delhigovt.nic.in' },
  { id: 'JK', nameEn: 'Jammu & Kashmir', nameHi: 'जम्मू और कश्मीर', type: 'ut', portalName: 'e-UNNAT J&K', portalUrl: 'https://eunnat.jk.gov.in' },
  { id: 'LA', nameEn: 'Ladakh', nameHi: 'लद्दाख', type: 'ut', portalName: 'e-District Ladakh', portalUrl: 'https://ladakh.gov.in' },
  { id: 'LD', nameEn: 'Lakshadweep', nameHi: 'लक्षद्वीप', type: 'ut', portalName: 'Lakshadweep Services', portalUrl: 'https://lakshadweep.gov.in' },
  { id: 'PY', nameEn: 'Puducherry', nameHi: 'पुदुच्चेरी', type: 'ut', portalName: 'e-District Puducherry', portalUrl: 'https://edistrict.py.gov.in' }
];

export const SERVICE_CATEGORIES: CategoryInfo[] = [
  {
    id: 'identity',
    nameEn: 'Identity & Aadhaar/PAN',
    nameHi: 'पहचान पत्र एवं आधार/पैन',
    iconName: 'Fingerprint',
    color: 'amber',
    descriptionEn: 'Aadhaar updates, Instant e-PAN, Voter ID & Passport',
    descriptionHi: 'आधार कार्ड सुधार, नया आधार, ई-पैन एवं मतदाता पहचान'
  },
  {
    id: 'certificates',
    nameEn: 'Certificates (Caste/Income/Birth)',
    nameHi: 'प्रमाण पत्र (जाति/आय/निवास/जन्म)',
    iconName: 'FileCheck',
    color: 'emerald',
    descriptionEn: 'Official revenue and civil registration certificates',
    descriptionHi: 'राजस्व एवं नागरिक पंजीयन के आधिकारिक प्रमाण पत्र'
  },
  {
    id: 'ration',
    nameEn: 'Ration Card & Food Security',
    nameHi: 'राशन कार्ड एवं खाद्य सुरक्षा',
    iconName: 'Wheat',
    color: 'amber',
    descriptionEn: 'One Nation One Ration Card, NFSA food rations',
    descriptionHi: 'वन नेशन वन राशन कार्ड, राशन वितरण एवं नया कार्ड'
  },
  {
    id: 'education',
    nameEn: 'Education & Scholarships',
    nameHi: 'शिक्षा एवं छात्रवृत्ति',
    iconName: 'GraduationCap',
    color: 'blue',
    descriptionEn: 'National scholarship portal, fee waivers & student aids',
    descriptionHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल, फीस प्रतिपूर्ति व सहायता'
  },
  {
    id: 'agriculture',
    nameEn: 'Agriculture & Farmer Welfare',
    nameHi: 'कृषि एवं किसान कल्याण',
    iconName: 'Tractor',
    color: 'green',
    descriptionEn: 'PM-KISAN Samman Nidhi, crop insurance & subsidies',
    descriptionHi: 'पीएम-किसान सम्मान निधि, फसल बीमा व कृषि अनुदान'
  },
  {
    id: 'employment',
    nameEn: 'Employment & Skill Training',
    nameHi: 'रोजगार एवं कौशल विकास',
    iconName: 'Briefcase',
    color: 'indigo',
    descriptionEn: 'E-Shram portal, PMKVY, apprenticeship and job fairs',
    descriptionHi: 'ई-श्रम कार्ड, कौशल विकास मिशन व रोजगार पंजीकरण'
  },
  {
    id: 'health',
    nameEn: 'Health & Medical (PM-JAY)',
    nameHi: 'स्वास्थ्य एवं चिकित्सा (आयुष्मान)',
    iconName: 'HeartPulse',
    color: 'rose',
    descriptionEn: 'Ayushman Bharat card up to ₹5 Lakh free treatment',
    descriptionHi: 'आयुष्मान भारत कार्ड ₹5 लाख तक का निशुल्क इलाज'
  },
  {
    id: 'pension',
    nameEn: 'Pension & Social Security',
    nameHi: 'पेंशन एवं सामाजिक सुरक्षा',
    iconName: 'Shield',
    color: 'purple',
    descriptionEn: 'Old age, widow, disability pension & Atal Pension',
    descriptionHi: 'वृद्धावस्था, विधवा, दिव्यांग पेंशन व अटल पेंशन'
  },
  {
    id: 'women_child',
    nameEn: 'Women & Child Welfare',
    nameHi: 'महिला एवं बाल कल्याण',
    iconName: 'Baby',
    color: 'pink',
    descriptionEn: 'Sukanya Samriddhi, Matru Vandana & Mahila portals',
    descriptionHi: 'सुकन्या समृद्धि योजना, मातृ वंदना व महिला सशक्तिकरण'
  },
  {
    id: 'housing',
    nameEn: 'Housing & Shelter (PMAY)',
    nameHi: 'आवास योजना (पीएम आवास)',
    iconName: 'Home',
    color: 'teal',
    descriptionEn: 'Pradhan Mantri Awas Yojana Urban & Gramin subsidies',
    descriptionHi: 'प्रधानमंत्री आवास योजना ग्रामीण व शहरी पक्का मकान'
  },
  {
    id: 'banking',
    nameEn: 'Banking & Financial Inclusion',
    nameHi: 'बैंकिंग एवं वित्तीय समावेशन',
    iconName: 'Landmark',
    color: 'cyan',
    descriptionEn: 'PM Jan Dhan zero balance account, PMJJBY insurance',
    descriptionHi: 'पीएम जन धन योजना, जीवन ज्योति व सुरक्षा बीमा'
  },
  {
    id: 'business',
    nameEn: 'Business, MSME & Loans',
    nameHi: 'व्यापार, एमएसएमई एवं मुद्रा ऋण',
    iconName: 'TrendingUp',
    color: 'orange',
    descriptionEn: 'Udyam registration, PM Mudra Yojana collateral-free loans',
    descriptionHi: 'उद्यम पंजीकरण, पीएम मुद्रा योजना व पीएम स्वनिधि ऋण'
  },
  {
    id: 'transport',
    nameEn: 'Transport & Driving License',
    nameHi: 'परिवहन एवं ड्राइविंग लाइसेंस',
    iconName: 'Car',
    color: 'slate',
    descriptionEn: 'Sarathi Parivahan, learner and permanent driving license',
    descriptionHi: 'सारथी परिवहन, लर्निंग व परमानेंट ड्राइविंग लाइसेंस'
  }
];

export const CITIZEN_KEY_DOCUMENTS: CitizenDocument[] = [
  {
    id: 'aadhaar',
    nameEn: 'Aadhaar Card (Mobile Linked)',
    nameHi: 'आधार कार्ड (मोबाइल से लिंक)',
    descriptionEn: '12-digit biometric identity card with updated phone number for OTP verification',
    descriptionHi: '12 अंकों का विशिष्ट पहचान पत्र जिसमें ओटीपी के लिए वर्तमान मोबाइल नंबर लिंक हो',
    category: 'identity',
    officialIssuer: 'Unique Identification Authority of India (UIDAI)',
    issuingPortalUrl: 'https://myaadhaar.uidai.gov.in'
  },
  {
    id: 'pan',
    nameEn: 'PAN Card',
    nameHi: 'पैन कार्ड (स्थायी खाता संख्या)',
    descriptionEn: '10-character alphanumeric income tax identifier, required for direct bank credit',
    descriptionHi: 'आयकर विभाग द्वारा जारी 10 अंकों का पैन कार्ड, प्रत्यक्ष लाभ अंतरण (DBT) में आवश्यक',
    category: 'identity',
    officialIssuer: 'Income Tax Department (e-Filing)',
    issuingPortalUrl: 'https://www.incometax.gov.in'
  },
  {
    id: 'bank_passbook',
    nameEn: 'Bank Passbook / Cancelled Cheque',
    nameHi: 'बैंक पासबुक / बैंक खाता विवरण',
    descriptionEn: 'Active bank account linked with Aadhaar (DBT enabled) with clear IFSC code',
    descriptionHi: 'आधार एवं डीबीटी से लिंक सक्रिय बचत खाता जिसमें आईएफएससी कोड स्पष्ट हो',
    category: 'financial',
    officialIssuer: 'Scheduled Commercial / Public Sector / Gramin Banks',
    issuingPortalUrl: 'https://pmjdy.gov.in'
  },
  {
    id: 'income_cert',
    nameEn: 'Income Certificate (आय प्रमाण पत्र)',
    nameHi: 'आय प्रमाण पत्र (विगत 3 वर्षों का मान्य)',
    descriptionEn: 'Issued by Tehsildar / Revenue Officer certifying annual family income',
    descriptionHi: 'तहसीलदार/राजस्व विभाग द्वारा जारी परिवार की वार्षिक आय का प्रमाण पत्र',
    category: 'income_caste',
    officialIssuer: 'State Revenue Department (e-District)',
    issuingPortalUrl: 'https://edistrict.up.gov.in'
  },
  {
    id: 'caste_cert',
    nameEn: 'Caste / Category Certificate (जाति प्रमाण पत्र)',
    nameHi: 'जाति प्रमाण पत्र (SC / ST / OBC / EWS)',
    descriptionEn: 'Required for reserved category benefits, fee waivers, and scholarships',
    descriptionHi: 'आरक्षित श्रेणी के लाभ, छात्रवृत्ति एवं आरक्षण हेतु आवश्यक प्रमाण पत्र',
    category: 'income_caste',
    officialIssuer: 'Sub-Divisional Magistrate / Tehsildar',
    issuingPortalUrl: 'https://serviceonline.bihar.gov.in'
  },
  {
    id: 'domicile_cert',
    nameEn: 'Domicile / Residence Certificate (निवास प्रमाण पत्र)',
    nameHi: 'मूल निवास प्रमाण पत्र',
    descriptionEn: 'Proof of permanent residency in the respective State/UT',
    descriptionHi: 'संबंधित राज्य में स्थायी निवास का आधिकारिक प्रमाण पत्र',
    category: 'residence',
    officialIssuer: 'District Administration / Revenue Authority',
    issuingPortalUrl: 'https://serviceonline.gov.in'
  },
  {
    id: 'ration_card',
    nameEn: 'Ration Card (खाद्य राशन कार्ड)',
    nameHi: 'राशन कार्ड (AAY / PHH / BPL)',
    descriptionEn: 'National Food Security Act card listing all household family members',
    descriptionHi: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम के तहत सभी सदस्यों के नाम वाला राशन कार्ड',
    category: 'residence',
    officialIssuer: 'Food and Civil Supplies Department',
    issuingPortalUrl: 'https://nfsa.gov.in'
  },
  {
    id: 'photos',
    nameEn: 'Passport Size Photographs (हालिया फोटो)',
    nameHi: 'हालिया पासपोर्ट साइज रंगीन फोटो',
    descriptionEn: 'Recent colored photos with white/light background, scanned under 50KB',
    descriptionHi: 'सफेद या हल्के पृष्ठभूमि वाली हाल की 2 से 4 पासपोर्ट साइज रंगीन फोटो',
    category: 'identity',
    officialIssuer: 'Self / Studio',
    issuingPortalUrl: 'https://digilocker.gov.in'
  },
  {
    id: 'land_record',
    nameEn: 'Land Record / Khasra-Khatauni (भूलेख)',
    nameHi: 'खसरा-खतौनी / जमाबंदी प्रतिलिपि',
    descriptionEn: 'Mandatory for PM-KISAN, crop insurance, and agricultural credit',
    descriptionHi: 'पीएम-किसान, फसल बीमा एवं कृषि सब्सिडी के लिए जमीन का कानूनी दस्तावेज',
    category: 'financial',
    officialIssuer: 'State Land Records / Bhulekh Department',
    issuingPortalUrl: 'https://upbhulekh.gov.in'
  },
  {
    id: 'marksheet',
    nameEn: '10th / 12th / Highest Marksheet (शैक्षणिक प्रमाण पत्र)',
    nameHi: '10वीं / 12वीं अंकतालिका व उत्तीर्ण प्रमाण पत्र',
    descriptionEn: 'Required for all education scholarships, apprenticeships, and youth schemes',
    descriptionHi: 'छात्रवृत्ति, कौशल प्रशिक्षण व प्रतियोगी योजनाओं के लिए शैक्षणिक अंकतालिका',
    category: 'educational',
    officialIssuer: 'State Education Board / CBSE / University',
    issuingPortalUrl: 'https://scholarships.gov.in'
  }
];

export interface LockerCategoryMeta {
  id: 'identity' | 'land_property' | 'education' | 'financial' | 'government' | 'personal';
  nameEn: string;
  nameHi: string;
  icon: string;
  color: string;
  bgLight: string;
  borderColor: string;
  descriptionEn: string;
  descriptionHi: string;
}

export const LOCKER_CATEGORIES: LockerCategoryMeta[] = [
  {
    id: 'identity',
    nameEn: 'Identity Documents',
    nameHi: 'पहचान दस्तावेज़',
    icon: 'Fingerprint',
    color: 'text-amber-600',
    bgLight: 'bg-amber-50',
    borderColor: 'border-amber-200',
    descriptionEn: 'Aadhaar, PAN, Voter ID, Passport & Driving Licence',
    descriptionHi: 'आधार कार्ड, पैन कार्ड, मतदाता पहचान, पासपोर्ट व डीएल'
  },
  {
    id: 'land_property',
    nameEn: 'Land & Property Documents',
    nameHi: 'भूमि एवं संपत्ति दस्तावेज़',
    icon: 'Home',
    color: 'text-emerald-700',
    bgLight: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    descriptionEn: 'Khatauni, Khasra, Land Registry, Jamabandi & Deeds',
    descriptionHi: 'खतौनी, खसरा, रजिस्ट्री, जमाबंदी व भूलेख रिकॉर्ड'
  },
  {
    id: 'education',
    nameEn: 'Education Documents',
    nameHi: 'शैक्षणिक दस्तावेज़',
    icon: 'GraduationCap',
    color: 'text-blue-700',
    bgLight: 'bg-blue-50',
    borderColor: 'border-blue-200',
    descriptionEn: '10th/12th Marksheet, Degrees, Caste, Income & Domicile',
    descriptionHi: '10वीं/12वीं अंकतालिका, डिग्री, जाति, आय व निवास प्रमाण'
  },
  {
    id: 'financial',
    nameEn: 'Financial Documents',
    nameHi: 'वित्तीय दस्तावेज़',
    icon: 'Landmark',
    color: 'text-cyan-700',
    bgLight: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    descriptionEn: 'Bank Passbooks, Statements, Insurance & Pension Records',
    descriptionHi: 'बैंक पासबुक, विवरण, बीमा पॉलिसी व पेंशन दस्तावेज़'
  },
  {
    id: 'government',
    nameEn: 'Government Documents',
    nameHi: 'सरकारी दस्तावेज़',
    icon: 'ShieldCheck',
    color: 'text-indigo-700',
    bgLight: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    descriptionEn: 'Ration Card, Ayushman Card, E-Shram & Labour Cards',
    descriptionHi: 'राशन कार्ड, आयुष्मान कार्ड, ई-श्रम, लेबर व मनरेगा कार्ड'
  },
  {
    id: 'personal',
    nameEn: 'Personal Documents',
    nameHi: 'व्यक्तिगत दस्तावेज़',
    icon: 'FileText',
    color: 'text-purple-700',
    bgLight: 'bg-purple-50',
    borderColor: 'border-purple-200',
    descriptionEn: 'Photos, Family Records, Medical Prescriptions & PDFs',
    descriptionHi: 'पासपोर्ट फोटो, पारिवारिक कागजात व मेडिकल रिपोर्ट्स'
  }
];

export const LOCKER_SUBCATEGORIES: LockerSubcategoryItem[] = [
  // Identity
  { id: 'aadhaar_card', nameHi: 'आधार कार्ड (मास्क्ड)', nameEn: 'Aadhaar Card (Masked)', category: 'identity', isSensitiveId: true },
  { id: 'pan_card', nameHi: 'पैन कार्ड (PAN Card)', nameEn: 'PAN Card', category: 'identity', isSensitiveId: true },
  { id: 'voter_id', nameHi: 'मतदाता पहचान पत्र (Voter ID)', nameEn: 'Voter ID Card', category: 'identity' },
  { id: 'passport', nameHi: 'पासपोर्ट (Passport)', nameEn: 'Passport', category: 'identity' },
  { id: 'driving_licence', nameHi: 'ड्राइविंग लाइसेंस (DL)', nameEn: 'Driving Licence', category: 'identity' },
  { id: 'birth_cert', nameHi: 'जन्म प्रमाण पत्र (Birth Certificate)', nameEn: 'Birth Certificate', category: 'identity' },

  // Land & Property
  { id: 'khatauni', nameHi: 'खतौनी (Khatauni)', nameEn: 'Khatauni', category: 'land_property' },
  { id: 'khasra', nameHi: 'खसरा (Khasra)', nameEn: 'Khasra', category: 'land_property' },
  { id: 'land_record', nameHi: 'भूमि रिकॉर्ड (Land Record)', nameEn: 'Land Record', category: 'land_property' },
  { id: 'registry_deed', nameHi: 'जमीन की रजिस्ट्री (Sale Deed)', nameEn: 'Property Sale Deed / Registry', category: 'land_property' },
  { id: 'jamabandi', nameHi: 'जमाबंदी (Jamabandi)', nameEn: 'Jamabandi', category: 'land_property' },
  { id: 'property_tax', nameHi: 'गृहकर / संपत्ति कर रसीद', nameEn: 'Property Tax Receipt', category: 'land_property' },
  { id: 'other_land_doc', nameHi: 'अन्य भूमि संबंधित दस्तावेज़', nameEn: 'Other Land Documents', category: 'land_property' },

  // Education
  { id: 'marksheet_10', nameHi: '10वीं अंकतालिका (10th Marksheet)', nameEn: '10th Marksheet', category: 'education' },
  { id: 'marksheet_12', nameHi: '12वीं अंकतालिका (12th Marksheet)', nameEn: '12th Marksheet', category: 'education' },
  { id: 'degree_cert', nameHi: 'स्नातक / परास्नातक डिग्री', nameEn: 'Graduation / Degree Certificate', category: 'education' },
  { id: 'diploma_cert', nameHi: 'डिप्लोमा प्रमाण पत्र', nameEn: 'Diploma Certificate', category: 'education' },
  { id: 'tc_cert', nameHi: 'स्थानांतरण प्रमाण पत्र (TC)', nameEn: 'Transfer Certificate (TC)', category: 'education' },
  { id: 'character_cert', nameHi: 'चरित्र प्रमाण पत्र', nameEn: 'Character Certificate', category: 'education' },
  { id: 'caste_certificate', nameHi: 'जाति प्रमाण पत्र (Caste Certificate)', nameEn: 'Caste Certificate', category: 'education' },
  { id: 'income_certificate', nameHi: 'आय प्रमाण पत्र (Income Certificate)', nameEn: 'Income Certificate', category: 'education' },
  { id: 'domicile_certificate', nameHi: 'मूल निवास प्रमाण पत्र (Domicile)', nameEn: 'Domicile Certificate', category: 'education' },

  // Financial
  { id: 'bank_passbook_doc', nameHi: 'बैंक पासबुक (Bank Passbook)', nameEn: 'Bank Passbook', category: 'financial' },
  { id: 'bank_statement', nameHi: 'बैंक विवरण (Bank Statement)', nameEn: 'Bank Statement', category: 'financial' },
  { id: 'insurance_policy', nameHi: 'बीमा पॉलिसी (Insurance Document)', nameEn: 'Insurance Policy', category: 'financial' },
  { id: 'pension_ppo', nameHi: 'पेंशन आदेश (PPO / Pension Record)', nameEn: 'Pension Payment Order (PPO)', category: 'financial' },
  { id: 'loan_doc', nameHi: 'ऋण संबंधी दस्तावेज़ (Loan Document)', nameEn: 'Loan Documents', category: 'financial' },
  { id: 'other_finance', nameHi: 'अन्य वित्तीय रिकॉर्ड', nameEn: 'Other Financial Record', category: 'financial' },

  // Government
  { id: 'ration_card_doc', nameHi: 'राशन कार्ड (Ration Card)', nameEn: 'Ration Card', category: 'government' },
  { id: 'ayushman_card_doc', nameHi: 'आयुष्मान भारत कार्ड (PM-JAY)', nameEn: 'Ayushman Bharat Card', category: 'government' },
  { id: 'eshram_card_doc', nameHi: 'ई-श्रम कार्ड (e-Shram)', nameEn: 'e-Shram Card', category: 'government' },
  { id: 'labour_card', nameHi: 'लेबर कार्ड / श्रमिक कार्ड', nameEn: 'Labour Card', category: 'government' },
  { id: 'mgnrega_card', nameHi: 'मनरेगा जॉब कार्ड (MGNREGA)', nameEn: 'MGNREGA Job Card', category: 'government' },
  { id: 'scheme_cert', nameHi: 'सरकारी योजना लाभार्थी प्रमाण पत्र', nameEn: 'Government Scheme Certificate', category: 'government' },
  { id: 'other_gov_doc', nameHi: 'अन्य सरकारी पहचान', nameEn: 'Other Government ID', category: 'government' },

  // Personal
  { id: 'passport_photo', nameHi: 'पासपोर्ट साइज रंगीन फोटो', nameEn: 'Passport-size Photographs', category: 'personal' },
  { id: 'family_doc', nameHi: 'पारिवारिक रिकॉर्ड / रजिस्टर प्रति', nameEn: 'Family Documents / Register Copy', category: 'personal' },
  { id: 'medical_report', nameHi: 'चिकित्सा / मेडिकल रिपोर्ट', nameEn: 'Medical Reports & Prescriptions', category: 'personal' },
  { id: 'important_pdf', nameHi: 'महत्वपूर्ण व्यक्तिगत PDF', nameEn: 'Important Personal PDF', category: 'personal' },
  { id: 'other_personal', nameHi: 'अन्य व्यक्तिगत फाइल', nameEn: 'Other Personal File', category: 'personal' }
];

