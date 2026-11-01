import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ExternalLink, 
  FileText, 
  HelpCircle, 
  ShieldCheck, 
  Info,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { SchemeEligibilityModel } from '../types';

export const POPULAR_SCHEMES_ELIGIBILITY: SchemeEligibilityModel[] = [
  {
    schemeId: 'sukanya-samriddhi',
    titleHi: 'सुकन्या समृद्धि योजना (SSY - बेटियों का सुरक्षित भविष्य)',
    titleEn: 'Sukanya Samriddhi Yojana (Girl Child Savings)',
    departmentHi: 'डाक विभाग एवं वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Department of Posts & Ministry of Finance',
    officialUrl: 'https://www.indiapost.gov.in/Financial/Pages/Content/Sukanya-Samriddhi-Account.aspx',
    requiredDocs: ['Aadhaar Card (Guardian)', 'Birth Certificate of Daughter', 'Passport Size Photos', 'PAN Card (Guardian)'],
    criteria: [
      {
        id: 'ssy_age',
        questionHi: 'क्या आपकी बेटी की आयु 10 वर्ष से कम है?',
        questionEn: 'Is your daughter below 10 years of age?',
        hintHi: 'खाता केवल 10 वर्ष से कम उम्र की बालिकाओं के नाम ही खोला जा सकता है।',
        hintEn: 'Account can only be opened for girl children below 10 years of age.',
        isMandatory: true
      },
      {
        id: 'ssy_count',
        questionHi: 'क्या आपके परिवार में दो या उससे कम बेटियों के नाम खाता खोला जा रहा है?',
        questionEn: 'Is the account being opened for up to 2 daughters in the family?',
        hintHi: 'एक परिवार में अधिकतम दो बालिकाओं के नाम खाता खुल सकता है (जुड़वा/ट्रिपलेट मामलों में छूट)।',
        hintEn: 'Maximum 2 accounts per family allowed (exceptions for twin/triplet births).',
        isMandatory: true
      },
      {
        id: 'ssy_citizen',
        questionHi: 'क्या बालिका और अभिभावक दोनों भारत के निवासी नागरिक हैं?',
        questionEn: 'Are both the daughter and guardian resident Indian citizens?',
        isMandatory: true
      }
    ]
  },
  {
    schemeId: 'up-kanya-sumangala',
    titleHi: 'मुख्यमंत्री कन्या सुमंगला योजना (उत्तर प्रदेश)',
    titleEn: 'Mukhyamantri Kanya Sumangala Yojana (UP)',
    departmentHi: 'महिला कल्याण विभाग, उत्तर प्रदेश सरकार',
    departmentEn: 'Department of Women Welfare, Government of Uttar Pradesh',
    officialUrl: 'https://mksy.up.gov.in',
    requiredDocs: ['Aadhaar of Parents & Daughter', 'Birth Certificate', 'UP Domicile Certificate', 'Income Certificate (< ₹3 Lakh)', 'Bank Passbook'],
    criteria: [
      {
        id: 'mksy_state',
        questionHi: 'क्या आपका परिवार उत्तर प्रदेश का स्थायी निवासी है?',
        questionEn: 'Is your family a permanent resident of Uttar Pradesh?',
        hintHi: 'उत्तर प्रदेश का निवास प्रमाण पत्र अनिवार्य है।',
        hintEn: 'UP Domicile certificate is mandatory.',
        isMandatory: true
      },
      {
        id: 'mksy_income',
        questionHi: 'क्या आपके परिवार की कुल वार्षिक आय ₹3,00,000 (तीन लाख) या उससे कम है?',
        questionEn: 'Is your total family annual income ₹3,00,000 or less?',
        hintHi: 'तहसीलदार द्वारा जारी आय प्रमाण पत्र मान्य होगा।',
        hintEn: 'Valid Tehsildar income certificate required.',
        isMandatory: true
      },
      {
        id: 'mksy_daughters',
        questionHi: 'क्या आपके परिवार में अधिकतम दो बेटियां हैं?',
        questionEn: 'Does your family have a maximum of two daughters?',
        hintHi: 'जुड़वा बेटियों के मामले में तीसरी बालिका भी पात्र है।',
        hintEn: 'Third child eligible only in case of twin birth in second pregnancy.',
        isMandatory: true
      }
    ]
  },
  {
    schemeId: 'pm-kisan',
    titleHi: 'प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)',
    titleEn: 'PM-KISAN Samman Nidhi Yojana',
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Agriculture & Farmers Welfare',
    officialUrl: 'https://pmkisan.gov.in',
    requiredDocs: ['Aadhaar Card', 'Land Khatauni / Khasra Record', 'Bank Passbook (Aadhaar Seeded)', 'Active Mobile Number'],
    criteria: [
      {
        id: 'pmk_land',
        questionHi: 'क्या आपके या आपके परिवार के नाम राजस्व अभिलेखों में कृषि योग्य भूमि दर्ज है?',
        questionEn: 'Do you hold cultivable agricultural land registered in revenue records?',
        isMandatory: true
      },
      {
        id: 'pmk_tax',
        questionHi: 'क्या परिवार का कोई भी सदस्य आयकर (Income Tax) नहीं भरता है?',
        questionEn: 'Is no member of your family an income tax payer?',
        hintHi: 'विगत वर्ष में आयकर भरने वाले व्यक्ति योजना हेतु अपात्र हैं।',
        hintEn: 'Persons who paid income tax in last assessment year are excluded.',
        isMandatory: true
      },
      {
        id: 'pmk_pension',
        questionHi: 'क्या आपको ₹10,000 या अधिक की सरकारी/अर्ध-सरकारी मासिक पेंशन नहीं मिलती?',
        questionEn: 'Do you NOT receive a government/statutory pension exceeding ₹10,000/month?',
        isMandatory: true
      },
      {
        id: 'pmk_ekyc',
        questionHi: 'क्या आपके बैंक खाते में आधार एवं एनपीसीआई (NPCI) मैपिंग सक्रिय है?',
        questionEn: 'Is your bank account seeded with Aadhaar and active on NPCI mapper?',
        isMandatory: true
      }
    ]
  },
  {
    schemeId: 'ayushman-bharat',
    titleHi: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY)',
    titleEn: 'Ayushman Bharat PM-JAY (Golden Card)',
    departmentHi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA), स्वास्थ्य मंत्रालय',
    departmentEn: 'National Health Authority, Ministry of Health',
    officialUrl: 'https://beneficiary.nha.gov.in',
    requiredDocs: ['Ration Card / NFSA List Slip', 'Aadhaar Card', 'Active Mobile Number for OTP'],
    criteria: [
      {
        id: 'pmjay_target',
        questionHi: 'क्या आपका परिवार राष्ट्रीय खाद्य सुरक्षा (राशन कार्ड) अथवा SECC 2011 वंचित सूची में शामिल है?',
        questionEn: 'Is your family listed in NFSA Ration database or SECC 2011 deprived list?',
        isMandatory: true
      },
      {
        id: 'pmjay_senior',
        questionHi: 'अथवा क्या परिवार में कोई वरिष्ठ नागरिक हैं जिनकी आयु 70 वर्ष या उससे अधिक है?',
        questionEn: 'OR is there any senior citizen in the household aged 70 years or older?',
        hintHi: '70+ वर्ष के सभी वरिष्ठ नागरिक बिना आय सीमा के आयुष्मान वय वंदना कार्ड हेतु पात्र हैं।',
        hintEn: 'All senior citizens aged 70+ are eligible under Ayushman Vay Vandana regardless of income.',
        isMandatory: false
      }
    ]
  },
  {
    schemeId: 'pm-awas',
    titleHi: 'प्रधानमंत्री आवास योजना (PMAY - पक्का मकान सहायता)',
    titleEn: 'Pradhan Mantri Awas Yojana (PMAY)',
    departmentHi: 'आवासन और शहरी कार्य मंत्रालय / ग्रामीण विकास मंत्रालय',
    departmentEn: 'Ministry of Housing and Urban Affairs / Rural Development',
    officialUrl: 'https://pmaymis.gov.in',
    requiredDocs: ['Aadhaar Card', 'Bank Passbook', 'Income Certificate', 'Land / Current Kutcha House Photo', 'Ration Card'],
    criteria: [
      {
        id: 'pmay_house',
        questionHi: 'क्या आपके परिवार के किसी भी सदस्य के नाम देश में कहीं भी कोई पक्का मकान नहीं है?',
        questionEn: 'Does no member of your family own a pucca house anywhere in India?',
        isMandatory: true
      },
      {
        id: 'pmay_income',
        questionHi: 'क्या आपकी वार्षिक पारिवारिक आय सीमा में है (EWS: ₹3 लाख तक / LIG: ₹6 लाख तक)?',
        questionEn: 'Is your annual family income within limits (EWS up to ₹3L / LIG up to ₹6L)?',
        isMandatory: true
      }
    ]
  },
  {
    schemeId: 'old-age-pension',
    titleHi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
    titleEn: 'Indira Gandhi National Old Age Pension Scheme',
    departmentHi: 'ग्रामीण विकास मंत्रालय एवं समाज कल्याण विभाग',
    departmentEn: 'Ministry of Rural Development & Social Welfare',
    officialUrl: 'https://nsap.nic.in',
    requiredDocs: ['Aadhaar Card', 'Age Proof Certificate', 'BPL Ration Card or Tehsildar Income Certificate', 'Bank Passbook'],
    criteria: [
      {
        id: 'oap_age',
        questionHi: 'क्या आवेदक की आयु 60 वर्ष या उससे अधिक है?',
        questionEn: 'Is the applicant 60 years of age or older?',
        isMandatory: true
      },
      {
        id: 'oap_bpl',
        questionHi: 'क्या आवेदक गरीबी रेखा से नीचे (BPL) परिवार अथवा निर्धन वर्ग से संबंधित है?',
        questionEn: 'Does the applicant belong to a Below Poverty Line (BPL) or indigent household?',
        isMandatory: true
      }
    ]
  }
];

export const EligibilityAssistant: React.FC = () => {
  const { language } = useTranslation();
  const isHi = language === 'hi';

  const [selectedSchemeId, setSelectedSchemeId] = useState<string>('sukanya-samriddhi');
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const activeScheme = POPULAR_SCHEMES_ELIGIBILITY.find(s => s.schemeId === selectedSchemeId) || POPULAR_SCHEMES_ELIGIBILITY[0];

  const handleToggleAnswer = (questionId: string, value: boolean) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Evaluation
  const mandatoryCount = activeScheme.criteria.filter(c => c.isMandatory).length;
  const answeredMandatoryTrue = activeScheme.criteria.filter(c => c.isMandatory && answers[c.id] === true).length;
  const answeredMandatoryFalse = activeScheme.criteria.filter(c => c.isMandatory && answers[c.id] === false).length;

  let verdictStatus: 'eligible' | 'conditional' | 'ineligible' | 'answering' = 'answering';
  if (answeredMandatoryFalse > 0) {
    verdictStatus = 'ineligible';
  } else if (answeredMandatoryTrue === mandatoryCount) {
    verdictStatus = 'eligible';
  } else if (Object.keys(answers).length > 0) {
    verdictStatus = 'conditional';
  }

  const resetAnswers = () => {
    setAnswers({});
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>{isHi ? 'पात्रता स्व-मूल्यांकन सहायक' : 'Eligibility Self-Assessment Assistant'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
            {isHi ? 'योजना पात्रता जांचें (Scheme Eligibility Checker)' : 'Check Scheme Eligibility'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            {isHi
              ? 'प्रमुख सरकारी योजनाओं के निर्धारित मानदंडों के आधार पर अपनी पात्रता का तुरंत प्रारंभिक आकलन करें और आवश्यक दस्तावेजों की सूची देखें।'
              : 'Assess preliminary eligibility for major government schemes based on published official rules and view required document checklists.'}
          </p>

          {/* Scheme Selection Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {POPULAR_SCHEMES_ELIGIBILITY.map(sch => (
              <button
                key={sch.schemeId}
                onClick={() => {
                  setSelectedSchemeId(sch.schemeId);
                  resetAnswers();
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedSchemeId === sch.schemeId
                    ? 'bg-[#0B2545] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {isHi ? sch.titleHi.split('(')[0] : sch.titleEn.split('(')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Scheme Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-8">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
              {isHi ? activeScheme.departmentHi : activeScheme.departmentEn}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
              {isHi ? activeScheme.titleHi : activeScheme.titleEn}
            </h2>
          </div>

          {/* Questionnaire Criteria List */}
          <div className="space-y-4 mb-8">
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
              {isHi ? 'पात्रता प्रश्नोत्तरी (हाँ या नहीं चुनें):' : 'Eligibility Questions (Select Yes or No):'}
            </h3>

            {activeScheme.criteria.map((item, idx) => {
              const currentVal = answers[item.id];
              return (
                <div 
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-colors ${
                    currentVal === true 
                      ? 'bg-emerald-50/60 border-emerald-200' 
                      : currentVal === false 
                        ? 'bg-red-50/60 border-red-200' 
                        : 'bg-slate-50/70 border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-xs font-bold text-slate-400 mr-2">#{idx + 1}</span>
                      <span className="text-sm font-bold text-slate-900">
                        {isHi ? item.questionHi : item.questionEn}
                      </span>
                      {(item.hintHi || item.hintEn) && (
                        <p className="text-xs text-slate-500 mt-1 pl-4 border-l-2 border-slate-300">
                          {isHi ? item.hintHi : item.hintEn}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleToggleAnswer(item.id, true)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                          currentVal === true
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isHi ? 'हाँ (Yes)' : 'Yes'}</span>
                      </button>

                      <button
                        onClick={() => handleToggleAnswer(item.id, false)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                          currentVal === false
                            ? 'bg-red-700 text-white shadow-xs'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-red-50'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{isHi ? 'नहीं (No)' : 'No'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verdict Box */}
          <div className="rounded-2xl p-6 border mb-8 bg-slate-50 border-slate-200">
            <div className="flex items-start gap-3">
              {verdictStatus === 'eligible' && (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {verdictStatus === 'conditional' && (
                <Info className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              )}
              {verdictStatus === 'ineligible' && (
                <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
              )}
              {verdictStatus === 'answering' && (
                <HelpCircle className="w-6 h-6 text-slate-400 shrink-0 mt-0.5" />
              )}

              <div className="flex-1">
                <h4 className="text-base font-bold text-slate-900">
                  {verdictStatus === 'eligible' && (isHi ? 'बधाई हो! आप योजना के प्राथमिक मानदंडों के अनुसार पात्र प्रतीत होते हैं।' : 'Eligible! You appear to meet the preliminary published criteria.')}
                  {verdictStatus === 'conditional' && (isHi ? 'कृपया शेष प्रश्नों का उत्तर दें या सरकारी पोर्टल पर नियम देखें।' : 'Incomplete: Please answer all questions to evaluate eligibility.')}
                  {verdictStatus === 'ineligible' && (isHi ? 'आप इस योजना के प्राथमिक अनिवार्य मानदंडों को पूरा नहीं करते हैं।' : 'Not Eligible: You do not meet one or more mandatory criteria.')}
                  {verdictStatus === 'answering' && (isHi ? 'पात्रता जांचने हेतु ऊपर दिए गए प्रश्नों का उत्तर दें।' : 'Answer the questions above to assess your eligibility.')}
                </h4>

                <p className="text-xs text-slate-600 mt-1">
                  {isHi 
                    ? `अनिवार्य मानदंड पूर्ण: ${answeredMandatoryTrue} / ${mandatoryCount}`
                    : `Mandatory criteria fulfilled: ${answeredMandatoryTrue} / ${mandatoryCount}`}
                </p>
              </div>

              <a
                href={activeScheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 bg-[#0B2545] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0"
              >
                <span>{isHi ? 'आधिकारिक पोर्टल खोलें' : 'Official Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-3 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>{isHi ? 'आवेदन हेतु आवश्यक दस्तावेज:' : 'Required Application Documents:'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeScheme.requiredDocs.map((docName, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl text-xs text-slate-800 font-medium border border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  <span>{docName}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Statutory Disclaimer */}
          <div className="mt-8 p-4 bg-amber-50/80 border border-amber-200 rounded-2xl flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block mb-0.5">
                {isHi ? 'सांविधिक सूचना एवं अस्वीकरण (Statutory Disclaimer):' : 'Statutory Disclaimer:'}
              </span>
              <span>
                {isHi
                  ? 'यह परिणाम केवल प्रारंभिक मार्गदर्शन एवं नागरिक सहायता हेतु है। अंतिम पात्रता, सत्यापन एवं लाभ स्वीकृति संबंधित सरकारी विभाग अथवा आधिकारिक पोर्टल द्वारा ही निर्धारित की जाती है।'
                  : 'This assessment is provided solely for preliminary citizen guidance. Final eligibility, biometric verification and grant approval are determined exclusively by the respective nodal government authority.'}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
