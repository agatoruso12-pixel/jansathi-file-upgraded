import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  HelpCircle, 
  ShieldCheck, 
  Check, 
  Info, 
  ChevronRight, 
  ArrowRight,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { ReadAloudButton } from './ReadAloudButton';

interface FormFieldGuide {
  id: string;
  labelHi: string;
  labelEn: string;
  simpleExplanationHi: string;
  simpleExplanationEn: string;
  validFormatExample: string;
  commonMistakeHi: string;
  commonMistakeEn: string;
  requiredDocumentName: string;
}

interface SupportedForm {
  id: string;
  titleHi: string;
  titleEn: string;
  departmentHi: string;
  departmentEn: string;
  officialPortalUrl: string;
  fields: FormFieldGuide[];
}

const SUPPORTED_FORMS: SupportedForm[] = [
  {
    id: 'pm-kisan-form',
    titleHi: 'पीएम-किसान सम्मान निधि नया किसान पंजीकरण फॉर्म',
    titleEn: 'PM-KISAN New Farmer Registration Form',
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Agriculture & Farmers Welfare',
    officialPortalUrl: 'https://pmkisan.gov.in',
    fields: [
      {
        id: 'aadhaar_no',
        labelHi: 'आधार नंबर (12 अंक)',
        labelEn: 'Aadhaar Number (12 Digits)',
        simpleExplanationHi: 'आपका 12 अंकों का आधार नंबर। यह जरूरी है कि आधार में आपका मोबाइल नंबर जुड़ा हुआ (link) हो।',
        simpleExplanationEn: 'Your 12-digit Aadhaar number. Must have an active mobile number linked for OTP validation.',
        validFormatExample: 'XXXX-XXXX-1234 (बिना किसी स्पेस या केवल 12 अंक)',
        commonMistakeHi: 'गलत आधार नंबर डालना या ऐसा मोबाइल नंबर देना जो आधार से लिंक न हो।',
        commonMistakeEn: 'Entering an incorrect Aadhaar number or a number not linked with UIDAI.',
        requiredDocumentName: 'आधार कार्ड'
      },
      {
        id: 'bank_ifsc',
        labelHi: 'बैंक IFSC कोड एवं खाता संख्या',
        labelEn: 'Bank IFSC Code & Account Number',
        simpleExplanationHi: 'आपकी बैंक शाखा का 11 अक्षरों का IFSC कोड और खाता नंबर। खाता DBT और आधार से सीड होना चाहिए।',
        simpleExplanationEn: '11-character bank branch IFSC and account number. Account must be Aadhaar-seeded for DBT.',
        validFormatExample: 'SBIN0001234 (पहले 4 अक्षर बैंक नाम, 5वां शून्य, अंतिम 6 शाखा कोड)',
        commonMistakeHi: 'IFSC कोड में शून्य (0) की जगह अंग्रेजी अक्षर "O" टाइप कर देना।',
        commonMistakeEn: 'Typing letter "O" instead of digit zero (0) in the 5th position of IFSC.',
        requiredDocumentName: 'बैंक पासबुक / रद्द चेक'
      },
      {
        id: 'khatauni_gata',
        labelHi: 'जमीन का खसरा / गाटा संख्या एवं खाता संख्या',
        labelEn: 'Land Survey / Khasra / Gata & Khata Number',
        simpleExplanationHi: 'आपकी खेती की जमीन का सरकारी नंबर, जो आपकी खतौनी नकल में लिखा होता है।',
        simpleExplanationEn: 'Official land revenue plot number as printed on your certified Khatauni record.',
        validFormatExample: 'खाता संख्या: 00123, खसरा/गाटा संख्या: 456/1 या 789',
        commonMistakeHi: 'पुरानी खतौनी का नंबर डालना या हिस्सेदारी (Land Share) का सही विवरण न लिखना।',
        commonMistakeEn: 'Entering obsolete land numbers or omitting joint ownership area division.',
        requiredDocumentName: 'अद्यतन खतौनी नकल (भूलेख पोर्टल से प्राप्त)'
      },
      {
        id: 'land_holding_area',
        labelHi: 'कृषि भूमि का कुल रकबा (हेक्टेयर में)',
        labelEn: 'Total Landholding Area (in Hectares)',
        simpleExplanationHi: 'आपके हिस्से की कुल जमीन का क्षेत्रफल हेक्टेयर में। यदि बीघा या एकड़ में है तो हेक्टेयर में बदलें।',
        simpleExplanationEn: 'Land area strictly converted into Hectares (1 Hectare ≈ 3.95 Pucca Bigha).',
        validFormatExample: '0.8500 अथवा 1.2500 हेक्टेयर',
        commonMistakeHi: 'बीघा या एकड़ को सीधे हेक्टेयर के बॉक्स में लिख देना।',
        commonMistakeEn: 'Directly typing Bigha or Acre figures into the Hectare input field.',
        requiredDocumentName: 'खतौनी नकल'
      }
    ]
  },
  {
    id: 'sukanya-form',
    titleHi: 'सुकन्या समृद्धि योजना (SSY) डाकघर/बैंक खाता फॉर्म',
    titleEn: 'Sukanya Samriddhi Account Opening Form',
    departmentHi: 'डाक विभाग / वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Department of Posts / Ministry of Finance',
    officialPortalUrl: 'https://www.indiapost.gov.in',
    fields: [
      {
        id: 'child_name_dob',
        labelHi: 'बालिका का पूरा नाम एवं जन्म तिथि',
        labelEn: 'Girl Child Full Name & Date of Birth',
        simpleExplanationHi: 'बालिका का नाम बिल्कुल वैसा ही लिखें जैसा उसके जन्म प्रमाण पत्र (Birth Certificate) में दर्ज है।',
        simpleExplanationEn: 'Name and date of birth exactly matching the government municipal birth certificate.',
        validFormatExample: 'अनामिका सिंह (जन्म तिथि: 15/08/2018 - आयु 10 वर्ष से कम)',
        commonMistakeHi: 'अस्पताल के डिस्चार्ज कार्ड की अनुमानित तारीख लिखना (केवल जन्म प्रमाण पत्र की तारीख मान्य है)।',
        commonMistakeEn: 'Using informal hospital slips instead of certified Registrar Birth Certificate.',
        requiredDocumentName: 'नगर निगम / ग्राम पंचायत द्वारा जारी जन्म प्रमाण पत्र'
      },
      {
        id: 'guardian_kyc',
        labelHi: 'अभिभावक (माता या पिता) का आधार व पैन कार्ड',
        labelEn: 'Guardian (Parent) Aadhaar & PAN Card',
        simpleExplanationHi: 'खाता खोलने वाले माता या पिता का आधार कार्ड और पैन नंबर।',
        simpleExplanationEn: 'Identity and PAN details of the legal guardian operating the account until age 18.',
        validFormatExample: 'पैन फॉर्मेट: ABCDE1234F',
        commonMistakeHi: 'अभिभावक के नाम की स्पेलिंग और बालिका के जन्म प्रमाण पत्र में अभिभावक के नाम में अंतर होना।',
        commonMistakeEn: 'Spelling mismatch between parent name on birth certificate vs Aadhaar.',
        requiredDocumentName: 'माता/पिता का आधार व पैन कार्ड'
      },
      {
        id: 'initial_deposit',
        labelHi: 'प्रारंभिक जमा राशि (Initial Deposit)',
        labelEn: 'Initial Deposit Amount',
        simpleExplanationHi: 'खाता खोलते समय जमा की जाने वाली राशि। न्यूनतम ₹250 से खाता खुल जाता है।',
        simpleExplanationEn: 'Minimum opening deposit is ₹250, maximum ₹1,50,000 per financial year.',
        validFormatExample: '₹250 अथवा ₹1,000 (नकद अथवा चेक द्वारा)',
        commonMistakeHi: 'न्यूनतम ₹250 से कम राशि का चेक देना।',
        commonMistakeEn: 'Submitting a deposit below the minimum statutory limit of ₹250.',
        requiredDocumentName: 'नकद राशि अथवा चेक'
      }
    ]
  },
  {
    id: 'ayushman-form',
    titleHi: 'आयुष्मान भारत (PM-JAY) गोल्डन कार्ड ई-केवाईसी फॉर्म',
    titleEn: 'Ayushman Bharat Golden Card e-KYC Form',
    departmentHi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA)',
    departmentEn: 'National Health Authority (NHA)',
    officialPortalUrl: 'https://beneficiary.nha.gov.in',
    fields: [
      {
        id: 'family_id',
        labelHi: 'राशन कार्ड नंबर अथवा PMJAY फैमिली आईडी',
        labelEn: 'Ration Card Number or PMJAY Family ID',
        simpleExplanationHi: 'राशन कार्ड का 12 अंकों का नंबर जिसमें परिवार के सदस्यों के नाम दर्ज हैं।',
        simpleExplanationEn: 'Ration card number or SECC HHID mapping all eligible family members.',
        validFormatExample: '218900456789 (राशन कार्ड पर लिखा 12 अंकों का नंबर)',
        commonMistakeHi: 'ऐसे राशन कार्ड का नंबर देना जो अंत्योदय या पात्र गृहस्थी में सम्मिलित न हो।',
        commonMistakeEn: 'Providing numbers of non-NFSA or expired ration cards.',
        requiredDocumentName: 'राशन कार्ड'
      },
      {
        id: 'ekyc_biometric',
        labelHi: 'आधार ई-केवाईसी (OTP अथवा फेस ऑथेंटिकेशन)',
        labelEn: 'Aadhaar e-KYC (OTP or Face Auth)',
        simpleExplanationHi: 'मोबाइल पर आए 6 अंकों के OTP अथवा आयुष्मान ऐप से चेहरे के फोटो द्वारा सत्यापन।',
        simpleExplanationEn: 'Live digital verification via 6-digit Aadhaar OTP or mobile camera face scan.',
        validFormatExample: '6 अंकों का SMS OTP (जैसे 482910)',
        commonMistakeHi: '3 बार गलत OTP डालना जिससे आधार ई-केवाईसी 24 घंटे के लिए लॉक हो जाती है।',
        commonMistakeEn: 'Entering incorrect OTP repeatedly, leading to 24-hour temporary lockout.',
        requiredDocumentName: 'आधार कार्ड एवं लिंक मोबाइल'
      }
    ]
  },
  {
    id: 'vridha-pension-form',
    titleHi: 'वृद्धावस्था पेंशन (60+ वर्ष) ऑनलाइन आवेदन फॉर्म',
    titleEn: 'Old Age Pension (60+ Years) Online Form',
    departmentHi: 'समाज कल्याण विभाग',
    departmentEn: 'Department of Social Welfare',
    officialPortalUrl: 'https://sspy-up.gov.in',
    fields: [
      {
        id: 'applicant_age_proof',
        labelHi: 'आयु प्रमाण (60 वर्ष या अधिक)',
        labelEn: 'Age Proof (60 Years or Older)',
        simpleExplanationHi: 'आधार कार्ड या वोटर कार्ड जिसमें जन्म तिथि स्पष्ट दर्ज हो और आयु 60 वर्ष पूरी हो चुकी हो।',
        simpleExplanationEn: 'Official ID proving the applicant is at least 60 years old on application date.',
        validFormatExample: 'आधार कार्ड में जन्म तिथि 01/01/1964 या उससे पूर्व की होनी चाहिए।',
        commonMistakeHi: 'आधार में केवल जन्म का वर्ष (Year Only) लिखा होना और जन्मतिथि व माह न होना।',
        commonMistakeEn: 'Aadhaar card showing only birth year without certified day/month.',
        requiredDocumentName: 'आधार कार्ड / मतदाता पहचान पत्र'
      },
      {
        id: 'income_limit',
        labelHi: 'आय प्रमाण पत्र क्रमांक एवं वार्षिक आय',
        labelEn: 'Income Certificate Number & Annual Income',
        simpleExplanationHi: 'तहसीलदार द्वारा जारी आय प्रमाण पत्र का आवेदन क्रमांक और प्रमाण पत्र क्रमांक।',
        simpleExplanationEn: 'Income certificate credentials verifying annual family income is below ₹46,080 (Rural) or ₹56,460 (Urban).',
        validFormatExample: 'आवेदन क्रमांक: 241900..., प्रमाण पत्र क्रमांक: 241980...',
        commonMistakeHi: '3 वर्ष से अधिक पुराना (Expired) आय प्रमाण पत्र लगाना।',
        commonMistakeEn: 'Using an income certificate older than 3 years (already expired).',
        requiredDocumentName: 'नवीनतम आय प्रमाण पत्र'
      }
    ]
  }
];

export const FormFillingAssistant: React.FC = () => {
  const { language, t, simpleMode, simplify } = useTranslation();
  const [selectedFormId, setSelectedFormId] = useState<string>('pm-kisan-form');
  const [checkedFields, setCheckedFields] = useState<Record<string, boolean>>({});

  const isHi = language === 'hi';

  const currentForm = SUPPORTED_FORMS.find(f => f.id === selectedFormId) || SUPPORTED_FORMS[0];

  const handleToggleFieldCheck = (fieldId: string) => {
    setCheckedFields(prev => ({
      ...prev,
      [fieldId]: !prev[fieldId]
    }));
  };

  const totalFields = currentForm.fields.length;
  const completedFields = currentForm.fields.filter(f => checkedFields[f.id]).length;
  const progressPercent = Math.round((completedFields / totalFields) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Title & Overview Banner */}
      <div className="bg-gradient-to-br from-[#0B2545] to-[#002B49] text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold border border-amber-300/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{isHi ? 'सरकारी फॉर्म भरने में सरल सहायता' : 'Government Form Filling Assistant'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif">
              {isHi ? 'आवेदन पत्र भरने में सहायता' : 'Official Form Guidance & Checklist'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {isHi
                ? 'सरकारी फॉर्म भरते समय गलतियों से बचें। प्रत्येक कॉलम का मतलब सरल भाषा में समझें, सही फॉर्मेट का उदाहरण देखें और आधिकारिक पोर्टल पर निश्चिंत होकर आवेदन करें।'
                : 'Avoid application rejections. Understand every form field in simple language, check valid formatting examples, and apply securely.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center shrink-0">
            <span className="text-xs text-slate-300 block mb-1">
              {isHi ? 'दस्तावेज़ तैयारी प्रगति' : 'Readiness Progress'}
            </span>
            <div className="text-3xl font-black text-amber-400 font-mono">
              {progressPercent}%
            </div>
            <span className="text-[11px] text-slate-300">
              {completedFields}/{totalFields} {isHi ? 'कॉलम तैयार' : 'Fields Ready'}
            </span>
          </div>
        </div>
      </div>

      {/* Trust Notice */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 text-xs text-amber-900 font-medium">
        <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>{isHi ? 'महत्वपूर्ण नागरिक सुरक्षा सूचना: ' : 'Citizen Security Notice: '}</strong>
          {isHi
            ? 'जनसाथी केवल मार्गदर्शन प्रदान करता है। हम कभी भी आपका बैंक पासवर्ड, ओटीपी या गोपनीय डेटा नहीं मांगते। फॉर्म भरने के बाद हमेशा संबंधित विभाग के आधिकारिक .gov.in पोर्टल पर ही सबमिट करें।'
            : 'JANSAATHI is an advisory guidance tool. We NEVER collect sensitive passwords, banking OTPs, or private credentials. Always submit on verified .gov.in portals.'}
        </p>
      </div>

      {/* Form Selector Tabs */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          {isHi ? 'सहायता हेतु सरकारी फॉर्म चुनें:' : 'Select Government Form to Guide:'}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SUPPORTED_FORMS.map(form => {
            const isSelected = form.id === selectedFormId;
            return (
              <button
                key={form.id}
                type="button"
                onClick={() => {
                  setSelectedFormId(form.id);
                  setCheckedFields({});
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-md scale-102 ring-2 ring-amber-400'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${
                    isSelected ? 'bg-white/10 text-amber-300' : 'bg-blue-50 text-blue-700'
                  }`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm line-clamp-2">
                    {isHi ? form.titleHi : form.titleEn}
                  </h4>
                </div>
                <span className={`text-[11px] mt-2 block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {form.fields.length} {isHi ? 'मुख्य कॉलम' : 'key fields'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Details & Field-by-Field Breakdown */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
        
        {/* Active Form Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
              {isHi ? 'सत्यापित फॉर्म गाइड' : 'Verified Form Guide'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
              {isHi ? currentForm.titleHi : currentForm.titleEn}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {isHi ? currentForm.departmentHi : currentForm.departmentEn}
            </p>
          </div>

          <a
            href={currentForm.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
          >
            <span>{isHi ? 'आधिकारिक पोर्टल खोलें' : 'Open Official Portal'}</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
          </a>
        </div>

        {/* Field Cards */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-slate-900">
            {isHi ? 'प्रत्येक कॉलम का विवरण व सही भरने का तरीका:' : 'Field-by-Field Instructions & Valid Formats:'}
          </h4>

          {currentForm.fields.map((field, idx) => {
            const isChecked = Boolean(checkedFields[field.id]);
            const fieldNarration = `${field.labelHi}। इसका मतलब: ${field.simpleExplanationHi}। सही उदाहरण: ${field.validFormatExample}। सावधानी: ${field.commonMistakeHi}।`;

            return (
              <div
                key={field.id}
                className={`p-5 rounded-2xl border transition-all ${
                  isChecked
                    ? 'bg-emerald-50/50 border-emerald-300 shadow-xs'
                    : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  
                  {/* Left: Info */}
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0B2545] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h5 className="font-bold text-sm sm:text-base text-slate-900">
                        {isHi ? field.labelHi : field.labelEn}
                      </h5>
                      <span className="text-[11px] font-semibold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-md">
                        {field.requiredDocumentName}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium pl-9">
                      {isHi ? simplify(field.simpleExplanationHi) : field.simpleExplanationEn}
                    </p>

                    {/* Example & Common Mistake Boxes */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-9 pt-1 text-xs">
                      <div className="p-3 bg-white border border-emerald-200 rounded-xl space-y-1 shadow-2xs">
                        <span className="font-bold text-emerald-900 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          {isHi ? 'सही फॉर्मेट का उदाहरण:' : 'Valid Format Example:'}
                        </span>
                        <code className="text-slate-800 font-mono text-[11px] block bg-slate-50 p-1.5 rounded border border-slate-200">
                          {field.validFormatExample}
                        </code>
                      </div>

                      <div className="p-3 bg-white border border-amber-200 rounded-xl space-y-1 shadow-2xs">
                        <span className="font-bold text-amber-900 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                          {isHi ? 'अक्सर होने वाली गलती से बचें:' : 'Common Mistake to Avoid:'}
                        </span>
                        <p className="text-slate-600 leading-relaxed">
                          {isHi ? simplify(field.commonMistakeHi) : field.commonMistakeEn}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0">
                    <ReadAloudButton 
                      text={fieldNarration}
                      language={isHi ? 'hi' : 'en'}
                      size="sm"
                    />

                    <button
                      type="button"
                      onClick={() => handleToggleFieldCheck(field.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isChecked ? (isHi ? 'तैयार है' : 'Ready') : (isHi ? 'मेरे पास है' : 'I Have This')}</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Missing Information / Completion Checklist */}
        <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h5 className="font-bold text-blue-950 text-sm">
              {completedFields === totalFields
                ? (isHi ? '🎉 बधाई! आपके सभी कॉलम व कागजात तैयार हैं।' : '🎉 All Fields Ready for Submission!')
                : (isHi ? `आपके ${totalFields - completedFields} कॉलम अभी जांचना बाकी हैं।` : `${totalFields - completedFields} fields remaining to prepare.`)}
            </h5>
            <p className="text-xs text-blue-800">
              {isHi 
                ? 'सभी कागजात तैयार होने के बाद आप बिना किसी त्रुटि के आधिकारिक पोर्टल पर फॉर्म भर सकते हैं।'
                : 'With all details ready, you can proceed to the official government portal without errors.'}
            </p>
          </div>

          <a
            href={currentForm.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 cursor-pointer"
          >
            <span>{isHi ? 'पोर्टल पर फॉर्म भरें' : 'Fill on Official Portal'}</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </a>
        </div>

      </div>

    </div>
  );
};
