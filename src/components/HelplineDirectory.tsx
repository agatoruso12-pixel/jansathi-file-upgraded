import React, { useState } from 'react';
import { 
  PhoneCall, 
  ExternalLink, 
  ShieldCheck, 
  Clock, 
  AlertCircle, 
  Search, 
  Heart, 
  User, 
  Baby, 
  Building2, 
  Tractor, 
  Sparkles,
  PhoneForwarded
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { ReadAloudButton } from './ReadAloudButton';

export interface HelplineItem {
  id: string;
  number: string;
  nameHi: string;
  nameEn: string;
  category: 'emergency' | 'farmer' | 'health' | 'women_child' | 'senior' | 'scholarship' | 'identity' | 'cyber';
  timingHi: string;
  timingEn: string;
  descHi: string;
  descEn: string;
  isTollFree: boolean;
  departmentHi: string;
  departmentEn: string;
  officialUrl?: string;
}

const VERIFIED_HELPLINES: HelplineItem[] = [
  {
    id: 'pmkisan_helpline',
    number: '155261',
    nameHi: 'पीएम-किसान सम्मान निधि राष्ट्रीय हेल्पलाइन',
    nameEn: 'PM-KISAN National Helpline',
    category: 'farmer',
    timingHi: 'सोमवार से शनिवार: 24×7 आईवीआर एवं प्रातः 9 से सायं 6 बजे ऑपरेटर',
    timingEn: 'Mon - Sat: 24/7 IVR & 9:00 AM - 6:00 PM Live Agent',
    descHi: 'किस्त न आने, लैंड सीडिंग समस्या, ई-केवाईसी एवं बैंक आधार लिंकिंग समाधान।',
    descEn: 'Installment tracking, land seeding status, and e-KYC bank issues.',
    isTollFree: true,
    departmentHi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
    departmentEn: 'Ministry of Agriculture & Farmers Welfare',
    officialUrl: 'https://pmkisan.gov.in'
  },
  {
    id: 'ayushman_helpline',
    number: '14555',
    nameHi: 'आयुष्मान भारत (PM-JAY) राष्ट्रीय टोल-फ्री हेल्पलाइन',
    nameEn: 'Ayushman Bharat (PM-JAY) National Toll-Free',
    category: 'health',
    timingHi: '24 घंटे • 365 दिन (निशुल्क सेवा)',
    timingEn: '24 Hours • 365 Days (Toll-Free)',
    descHi: 'सूचीबद्ध अस्पतालों की जानकारी, गोल्डन कार्ड निर्माण सहायता व ₹5 लाख मुफ्त इलाज संबंधी शिकायतें।',
    descEn: 'Empanelled hospitals, Golden card issuance, and ₹5 Lakh cashless treatment guidance.',
    isTollFree: true,
    departmentHi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA)',
    departmentEn: 'National Health Authority (NHA)',
    officialUrl: 'https://pmjay.gov.in'
  },
  {
    id: 'elderline',
    number: '14567',
    nameHi: 'एल्डरलाइन - वरिष्ठ नागरिक राष्ट्रीय हेल्पलाइन (Elderline)',
    nameEn: 'Elderline - Senior Citizens National Helpline',
    category: 'senior',
    timingHi: 'प्रतिदिन: प्रातः 8:00 से सायं 8:00 बजे तक',
    timingEn: 'Daily: 8:00 AM - 8:00 PM',
    descHi: 'वृद्धावस्था पेंशन, भरण-पोषण, कानूनी सलाह एवं वरिष्ठ नागरिकों की सुरक्षा व सहायता।',
    descEn: 'Old age pensions, maintenance, legal aid, and safety assistance for 60+ citizens.',
    isTollFree: true,
    departmentHi: 'सामाजिक न्याय एवं अधिकारिता मंत्रालय',
    departmentEn: 'Ministry of Social Justice & Empowerment',
    officialUrl: 'https://elderline.dosje.gov.in'
  },
  {
    id: 'women_helpline',
    number: '181',
    nameHi: 'महिला हेल्पलाइन (Women in Distress Helpline)',
    nameEn: 'Women Helpline (One Stop Center Scheme)',
    category: 'women_child',
    timingHi: '24 घंटे • 7 दिन उपलब्ध',
    timingEn: '24/7 Dedicated Support',
    descHi: 'घरेलू हिंसा, कानूनी सहायता, चिकित्सा व परामर्श और संकटग्रस्त महिलाओं हेतु आपातकालीन आश्रय।',
    descEn: 'Emergency rescue, legal counseling, medical support for women facing distress.',
    isTollFree: true,
    departmentHi: 'महिला एवं बाल विकास मंत्रालय',
    departmentEn: 'Ministry of Women & Child Development',
    officialUrl: 'https://wcd.nic.in'
  },
  {
    id: 'childline',
    number: '1098',
    nameHi: 'चाइल्डलाइन - बाल आपातकालीन राष्ट्रीय हेल्पलाइन',
    nameEn: 'Childline - National Emergency Helpline for Children',
    category: 'women_child',
    timingHi: '24 घंटे • 7 दिन उपलब्ध',
    timingEn: '24/7 Dedicated Support',
    descHi: 'देखभाल, संरक्षण की आवश्यकता वाले बच्चों, बाल मजदूरी व बाल विवाह की रोकथाम हेतु।',
    descEn: 'Emergency assistance, rescue, and protection for children in need.',
    isTollFree: true,
    departmentHi: 'महिला एवं बाल विकास मंत्रालय',
    departmentEn: 'Ministry of Women & Child Development',
    officialUrl: 'https://childlineindia.org'
  },
  {
    id: 'cyber_crime',
    number: '1930',
    nameHi: 'राष्ट्रीय साइबर वित्तीय धोखाधड़ी हेल्पलाइन',
    nameEn: 'National Cyber Financial Crime Helpline',
    category: 'cyber',
    timingHi: '24 घंटे आपातकालीन सेवा (गोल्डन ऑवर में तुरंत कॉल करें)',
    timingEn: '24/7 Emergency Support (Call within golden hour)',
    descHi: 'ऑनलाइन बैंक फ्रॉड, फर्जी लिंक व ओटीपी धोखाधड़ी होने पर तुरंत बैंक खाते को फ्रीज कराने हेतु।',
    descEn: 'Immediate intervention to freeze accounts in online banking fraud and phishing.',
    isTollFree: true,
    departmentHi: 'गृह मंत्रालय, भारत सरकार (I4C)',
    departmentEn: 'Ministry of Home Affairs (I4C)',
    officialUrl: 'https://cybercrime.gov.in'
  },
  {
    id: 'aadhaar_uidai',
    number: '1947',
    nameHi: 'आधार (UIDAI) संपर्क केंद्र एवं हेल्पलाइन',
    nameEn: 'Aadhaar (UIDAI) Contact Center & Toll-Free',
    category: 'identity',
    timingHi: 'सोमवार से शनिवार प्रातः 7:00 से रात्रि 11:00, रविवार प्रातः 8:00 से सायं 5:00',
    timingEn: 'Mon - Sat: 7:00 AM - 11:00 PM, Sun: 8:00 AM - 5:00 PM',
    descHi: 'आधार जनरेट स्थिति, पीवीसी कार्ड ऑर्डर, मोबाइल लिंक स्थिति व निकटतम आधार केंद्र की जानकारी।',
    descEn: 'Aadhaar update status, PVC card tracking, mobile seeding, and enrollment center locator.',
    isTollFree: true,
    departmentHi: 'भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)',
    departmentEn: 'Unique Identification Authority of India (UIDAI)',
    officialUrl: 'https://uidai.gov.in'
  },
  {
    id: 'scholarship_nsp',
    number: '0120-6619540',
    nameHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) हेल्पडेस्क',
    nameEn: 'National Scholarship Portal (NSP) Helpdesk',
    category: 'scholarship',
    timingHi: 'कार्यदिवस: प्रातः 9:30 से सायं 5:30 बजे तक',
    timingEn: 'Working Days: 9:30 AM - 5:30 PM',
    descHi: 'प्री-मैट्रिक, पोस्ट-मैट्रिक छात्रवृत्ति आवेदन स्थिति, बायोमेट्रिक प्रमाणीकरण व भुगतान समाधान।',
    descEn: 'Scholarship application queries, institute verification, and biometric auth issues.',
    isTollFree: false,
    departmentHi: 'इलेक्ट्रॉनिक्स और सूचना प्रौद्योगिकी मंत्रालय (MeitY)',
    departmentEn: 'Ministry of Electronics & Information Technology',
    officialUrl: 'https://scholarships.gov.in'
  },
  {
    id: 'divyang_udid',
    number: '011-24365019',
    nameHi: 'दिव्यांगजन सशक्तिकरण एवं UDID कार्ड हेल्पलाइन',
    nameEn: 'Empowerment of Persons with Disabilities & UDID Helpline',
    category: 'emergency',
    timingHi: 'सोमवार से शुक्रवार: प्रातः 9:30 से सायं 5:30 बजे',
    timingEn: 'Mon - Fri: 9:30 AM - 5:30 PM',
    descHi: 'स्वावलंबन UDID कार्ड, अस्पताल मेडिकल बोर्ड असेसमेंट व दिव्यांग पेंशन सहायता।',
    descEn: 'UDID card issuance, hospital assessment boards, and disability welfare schemes.',
    isTollFree: false,
    departmentHi: 'दिव्यांगजन सशक्तिकरण विभाग',
    departmentEn: 'Department of Empowerment of Persons with Disabilities',
    officialUrl: 'https://swavlambancard.gov.in'
  }
];

export const HelplineDirectory: React.FC = () => {
  const { language, t, simpleMode, simplify } = useTranslation();
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const isHi = language === 'hi';

  const CATEGORIES = [
    { id: 'all', labelHi: 'सभी हेल्पलाइन', labelEn: 'All Helplines' },
    { id: 'farmer', labelHi: 'किसान सहायता', labelEn: 'Farmer' },
    { id: 'health', labelHi: 'स्वास्थ्य / आयुष्मान', labelEn: 'Health' },
    { id: 'senior', labelHi: 'वरिष्ठ नागरिक (Elderline)', labelEn: 'Senior Citizen' },
    { id: 'women_child', labelHi: 'महिला व बाल विकास', labelEn: 'Women & Child' },
    { id: 'cyber', labelHi: 'साइबर अपराध (1930)', labelEn: 'Cyber Crime' },
    { id: 'identity', labelHi: 'आधार / पहचान', labelEn: 'Identity' },
    { id: 'scholarship', labelHi: 'छात्रवृत्ति', labelEn: 'Scholarships' }
  ];

  const filteredHelplines = VERIFIED_HELPLINES.filter(item => {
    if (selectedCat !== 'all' && item.category !== selectedCat) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = item.nameHi.toLowerCase().includes(q) ||
                    item.nameEn.toLowerCase().includes(q) ||
                    item.number.includes(q) ||
                    item.descHi.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Title Banner */}
      <div className="bg-gradient-to-br from-[#0B2545] to-[#002B49] text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full text-xs font-bold border border-rose-400/20">
            <PhoneCall className="w-3.5 h-3.5 text-rose-300" />
            <span>{isHi ? 'सत्यापित सरकारी टोल-फ्री निर्देशिका' : 'Verified Official Toll-Free Directory'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif">
            {isHi ? 'मदद लें एवं आपातकालीन सरकारी हेल्पलाइन' : 'Verified Public Helplines & Support'}
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            {isHi
              ? 'बिना किसी माध्यम के सीधे संबंधित सरकारी विभागों से संपर्क करें। किसान, स्वास्थ्य, बुजुर्ग, महिला, साइबर सुरक्षा व आधार से संबंधित सभी आधिकारिक टोल-फ्री नंबर।'
              : 'Direct verified contact numbers for government departments across farming, healthcare, elder care, women welfare, and cyber defense.'}
          </p>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-xs text-emerald-900 font-medium">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>{isHi ? 'सुरक्षा आश्वासन: ' : 'Safety Guarantee: '}</strong>
          {isHi
            ? 'यहाँ दिए गए सभी नंबर भारत सरकार के आधिकारिक पोर्टल्स से सत्यापित हैं। जनसाथी एक स्वतंत्र नागरिक सहायता मंच है, किसी भी सरकारी अधिकारी को निजी बैंक पिन या ओटीपी न बताएं।'
            : 'All helplines are verified against sovereign government ministry portals. Never share bank OTPs or confidential passwords on any telephone call.'}
        </p>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              placeholder={isHi ? 'हेल्पलाइन नाम, विभाग या नंबर से खोजें...' : 'Search by helpline name, department, or number...'}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {CATEGORIES.slice(0, 5).map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCat === cat.id
                    ? 'bg-[#0B2545] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {isHi ? cat.labelHi : cat.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Helplines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredHelplines.map(item => {
          const narration = `${item.nameHi}। नंबर: ${item.number}। कार्य समय: ${item.timingHi}। विवरण: ${item.descHi}।`;

          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md">
                        {isHi ? item.departmentHi : item.departmentEn}
                      </span>
                      {item.isTollFree && (
                        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                          {isHi ? 'टोल-फ्री' : 'Toll-Free'}
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-base text-slate-900 leading-snug">
                      {isHi ? item.nameHi : item.nameEn}
                    </h4>
                  </div>

                  <ReadAloudButton 
                    text={narration}
                    language={isHi ? 'hi' : 'en'}
                    size="sm"
                  />
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200/70 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-500 block">
                      {isHi ? 'आधिकारिक नंबर:' : 'Official Number:'}
                    </span>
                    <span className="text-xl sm:text-2xl font-black font-mono text-[#0B2545] tracking-wider">
                      {item.number}
                    </span>
                  </div>

                  <a
                    href={`tel:${item.number.replace(/[^0-9]/g, '')}`}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>{isHi ? 'कॉल करें' : 'Call'}</span>
                  </a>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {isHi ? simplify(item.descHi) : item.descEn}
                </p>

                <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{isHi ? item.timingHi : item.timingEn}</span>
                </div>
              </div>

              {item.officialUrl && (
                <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isHi ? 'आधिकारिक पोर्टल देखें' : 'Visit Portal'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
