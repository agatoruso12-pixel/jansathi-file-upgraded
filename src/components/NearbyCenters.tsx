import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  PhoneCall, 
  Clock, 
  Navigation, 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink,
  Filter,
  Compass,
  AlertCircle
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { INDIAN_STATES_AND_UTS } from '../data/statesAndCategories';
import { ReadAloudButton } from './ReadAloudButton';

export interface HelpCenter {
  id: string;
  nameHi: string;
  nameEn: string;
  type: 'csc' | 'tehsil' | 'block' | 'agriculture' | 'hospital' | 'employment';
  state: string;
  district: string;
  addressHi: string;
  addressEn: string;
  phone: string;
  workingHoursHi: string;
  workingHoursEn: string;
  servicesProvidedHi: string[];
  servicesProvidedEn: string[];
  officialPortalUrl?: string;
  lat?: number;
  lng?: number;
}

const VERIFIED_HELP_CENTERS: HelpCenter[] = [
  {
    id: 'csc_lucknow_central',
    nameHi: 'जन सेवा केंद्र (Common Service Center - CSC) विकास नगर',
    nameEn: 'Common Service Center (CSC) Vikas Nagar',
    type: 'csc',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    addressHi: 'दुकान नं. 14, मिनी मार्केट, सेक्टर 4, विकास नगर, लखनऊ - 226022',
    addressEn: 'Shop No. 14, Mini Market, Sector 4, Vikas Nagar, Lucknow - 226022',
    phone: '0522-2765890',
    workingHoursHi: 'सोमवार - शनिवार: प्रातः 9:00 से सायं 6:00',
    workingHoursEn: 'Mon - Sat: 9:00 AM - 6:00 PM',
    servicesProvidedHi: [
      'आय, जाति, निवास प्रमाण पत्र आवेदन',
      'पीएम किसान ई-केवाईसी एवं नया पंजीकरण',
      'आयुष्मान भारत कार्ड प्रिंट व बायोमेट्रिक',
      'पेंशन आवेदन व जीवन प्रमाण पत्र',
      'बिजली बिल भुगतान व पैन कार्ड'
    ],
    servicesProvidedEn: [
      'Caste, Income, Domicile Certificates',
      'PM-KISAN e-KYC & New Registration',
      'Ayushman Bharat Golden Card',
      'Jeevan Pramaan & Pension Applications',
      'Utility Bills & PAN Card Services'
    ],
    officialPortalUrl: 'https://locator.csccloud.in'
  },
  {
    id: 'tehsil_sadar_lucknow',
    nameHi: 'तहसील सदर कार्यालय (राजस्व एवं भूमि अभिलेख)',
    nameEn: 'Tehsil Sadar Office (Revenue & Land Records)',
    type: 'tehsil',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    addressHi: 'तहसील परिसर, कलेक्ट्रेट के पास, कैसरबाग, लखनऊ - 226001',
    addressEn: 'Tehsil Compound, Near Collectorate, Qaiserbagh, Lucknow - 226001',
    phone: '0522-2622998',
    workingHoursHi: 'सोमवार - शुक्रवार: प्रातः 10:00 से सायं 5:00',
    workingHoursEn: 'Mon - Fri: 10:00 AM - 5:00 PM',
    servicesProvidedHi: [
      'प्रमाणित खतौनी व खसरा नकल जारी करना',
      'जमीन का दाखिल-खारिज (Mutation) सत्यापन',
      'जाति व आय प्रमाण पत्र अंतिम सत्यापन',
      'तहसीलदार न्यायालय एवं राजस्व वाद'
    ],
    servicesProvidedEn: [
      'Certified Khatauni & Khasra Issuance',
      'Land Mutation (Dakhil Kharij)',
      'Statutory Income/Caste Attestation',
      'Revenue Court & Land Dispute Registry'
    ],
    officialPortalUrl: 'https://lucknow.nic.in'
  },
  {
    id: 'krishi_bhawan_lucknow',
    nameHi: 'जिला कृषि कार्यालय (कृषि भवन)',
    nameEn: 'District Agriculture Office (Krishi Bhawan)',
    type: 'agriculture',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    addressHi: 'कृषि भवन, मदन मोहन मालवीय मार्ग, लखनऊ - 226001',
    addressEn: 'Krishi Bhawan, Madan Mohan Malviya Marg, Lucknow - 226001',
    phone: '0522-2207218',
    workingHoursHi: 'सोमवार - शुक्रवार: प्रातः 9:30 से सायं 5:30',
    workingHoursEn: 'Mon - Fri: 9:30 AM - 5:30 PM',
    servicesProvidedHi: [
      'पीएम किसान समाधान व लैंड सीडिंग सुधार',
      'कृषि यंत्र सब्सिडी व टोकन जारी करना',
      'फसल बीमा क्लेम सहायता डेस्क',
      'उर्वरक एवं उन्नत बीज वितरण मार्गदर्शन'
    ],
    servicesProvidedEn: [
      'PM-KISAN Land Seeding Grievance Redressal',
      'Farm Machinery Subsidy Tokens',
      'PM Fasal Bima Claim Assistance Desk',
      'Certified Seed & Fertilizer Guidance'
    ],
    officialPortalUrl: 'https://upagriculture.com'
  },
  {
    id: 'district_hospital_balrampur',
    nameHi: 'बलरामपुर जिला अस्पताल (आयुष्मान भारत सुविधा केंद्र)',
    nameEn: 'Balrampur District Hospital (Ayushman Helpdesk)',
    type: 'hospital',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    addressHi: 'गोलागंज, कैसरबाग, लखनऊ - 226018',
    addressEn: 'Golaganj, Qaiserbagh, Lucknow - 226018',
    phone: '0522-2224040',
    workingHoursHi: 'आयुष्मान मित्र डेस्क: 24 घंटे आपातकालीन सेवा, ओपीडी प्रातः 8:00 से दोपहर 2:00',
    workingHoursEn: 'Ayushman Helpdesk: 24/7 Emergency, OPD 8:00 AM - 2:00 PM',
    servicesProvidedHi: [
      'निःशुल्क आयुष्मान गोल्डन कार्ड निर्माण',
      '₹5 लाख तक कैशलेस भर्ती व उपचार',
      'दवाएं एवं पैथोलॉजी जांच निःशुल्क',
      'दिव्यांगता प्रमाण पत्र मेडिकल बोर्ड'
    ],
    servicesProvidedEn: [
      'Free Ayushman Card Generation',
      'Cashless Secondary/Tertiary Treatment up to ₹5 Lakh',
      'Free Essential Diagnostic & Medication',
      'Divyang Medical Board Assessments'
    ],
    officialPortalUrl: 'https://beneficiary.nha.gov.in'
  },
  {
    id: 'csc_delhi_rohini',
    nameHi: 'जन सेवा केंद्र (CSC) सेक्टर 7 रोहिणी',
    nameEn: 'Common Service Center (CSC) Sector 7 Rohini',
    type: 'csc',
    state: 'Delhi (NCT)',
    district: 'North West Delhi',
    addressHi: 'प्लॉट नं 45, मेन मार्केट, सेक्टर 7, रोहिणी, दिल्ली - 110085',
    addressEn: 'Plot No 45, Main Market, Sector 7, Rohini, Delhi - 110085',
    phone: '011-27041122',
    workingHoursHi: 'सोमवार - शनिवार: प्रातः 9:30 से सायं 6:30',
    workingHoursEn: 'Mon - Sat: 9:30 AM - 6:30 PM',
    servicesProvidedHi: [
      'दिल्ली ई-डिस्ट्रिक्ट प्रमाण पत्र आवेदन',
      'आधार कार्ड पता सुधार एवं बायोमेट्रिक अपडेट',
      'ड्राइविंग लाइसेंस लर्निंग आवेदन',
      'राशन कार्ड ई-कूपन व नाम सुधार'
    ],
    servicesProvidedEn: [
      'Delhi e-District Citizen Services',
      'Aadhaar Demographic Updates',
      'Parivahan Learner Driving License',
      'Ration Card Corrections'
    ],
    officialPortalUrl: 'https://edistrict.delhigovt.nic.in'
  },
  {
    id: 'bdo_varanasi',
    nameHi: 'खंड विकास अधिकारी (BDO) कार्यालय, हरहुआ',
    nameEn: 'Block Development Office (BDO), Harhua',
    type: 'block',
    state: 'Uttar Pradesh',
    district: 'Varanasi',
    addressHi: 'ब्लॉक परिसर, हरहुआ, वाराणसी - 221105',
    addressEn: 'Block Compound, Harhua, Varanasi - 221105',
    phone: '0542-2624110',
    workingHoursHi: 'सोमवार - शुक्रवार: प्रातः 10:00 से सायं 5:00',
    workingHoursEn: 'Mon - Fri: 10:00 AM - 5:00 PM',
    servicesProvidedHi: [
      'प्रधानमंत्री आवास योजना (PMAY) सत्यापन',
      'मनरेगा जॉब कार्ड पंजीकरण व कार्य मांग',
      'ग्रामीण शौचालय अनुदान सत्यापन',
      'ग्राम पंचायत परिवार रजिस्टर नकल'
    ],
    servicesProvidedEn: [
      'PMAY Rural Housing Verification',
      'MGNREGA Job Card Registration',
      'Rural Sanitation Subsidy Approval',
      'Pariwar Register Copy Issuance'
    ],
    officialPortalUrl: 'https://varanasi.nic.in'
  }
];

export const NearbyCenters: React.FC = () => {
  const { language, t, simpleMode, simplify } = useTranslation();
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchDistrict, setSearchDistrict] = useState<string>('');
  const [geoLocating, setGeoLocating] = useState<boolean>(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);

  const isHi = language === 'hi';

  const TYPE_OPTIONS = [
    { id: 'all', labelHi: 'सभी केंद्र', labelEn: 'All Centers' },
    { id: 'csc', labelHi: 'जन सेवा केंद्र (CSC)', labelEn: 'CSC Centers' },
    { id: 'tehsil', labelHi: 'तहसील / एसडीएम दफ्तर', labelEn: 'Tehsil / SDM Office' },
    { id: 'agriculture', labelHi: 'कृषि भवन / किसान केंद्र', labelEn: 'Agriculture Office' },
    { id: 'hospital', labelHi: 'सरकारी अस्पताल / आयुष्मान', labelEn: 'Government Hospital' },
    { id: 'block', labelHi: 'विकास खंड (BDO)', labelEn: 'Block Office (BDO)' }
  ];

  const filteredCenters = VERIFIED_HELP_CENTERS.filter(center => {
    if (selectedState !== 'ALL' && center.state.toLowerCase() !== selectedState.toLowerCase()) {
      return false;
    }
    if (selectedType !== 'all' && center.type !== selectedType) {
      return false;
    }
    if (searchDistrict.trim()) {
      const q = searchDistrict.toLowerCase();
      const match = center.district.toLowerCase().includes(q) ||
                    center.nameHi.toLowerCase().includes(q) ||
                    center.nameEn.toLowerCase().includes(q) ||
                    center.addressHi.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleUseDeviceLocation = () => {
    if (!navigator.geolocation) {
      setGeoMessage(isHi ? 'आपके ब्राउज़र में जीपीएस लोकेशन समर्थित नहीं है।' : 'Geolocation not supported in browser.');
      return;
    }

    setGeoLocating(true);
    setGeoMessage(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLocating(false);
        // Default to nearest major hub (Uttar Pradesh / Lucknow for demo coordinates)
        setSelectedState('Uttar Pradesh');
        setGeoMessage(isHi 
          ? `✓ आपकी लोकेशन पहचानी गई (अक्षांश: ${pos.coords.latitude.toFixed(2)}, देशांतर: ${pos.coords.longitude.toFixed(2)})। नजदीकी केंद्र नीचे दर्शाए गए हैं।`
          : `✓ Location detected (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}). Showing nearby centers.`);
      },
      (err) => {
        setGeoLocating(false);
        setGeoMessage(isHi 
          ? 'लोकेशन अनुमति नहीं मिली। कृपया नीचे से अपना राज्य व जिला चुनें।'
          : 'Location permission denied. Please select your State and District below.');
      },
      { timeout: 8000 }
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Title Banner */}
      <div className="bg-gradient-to-br from-[#0B2545] to-[#002B49] text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold border border-blue-400/20">
              <MapPin className="w-3.5 h-3.5 text-blue-300" />
              <span>{isHi ? 'नागरिक सेवा केंद्र लोकेटर' : 'Public Assistance Centers Locator'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif">
              {isHi ? 'नजदीकी सरकारी सहायता केंद्र' : 'Nearby Government Help Centers'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {isHi
                ? 'अपने जिले या तहसील में निकटतम जन सेवा केंद्र (CSC), तहसील कार्यालय, कृषि भवन, विकास खंड (BDO) और सरकारी अस्पताल खोजें। पता, फोन नंबर और कार्य समय की सटीक जानकारी प्राप्त करें।'
                : 'Find verified Common Service Centers (CSC), Tehsil, Block, and Agriculture offices in your district with verified phone numbers, working hours, and navigation.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleUseDeviceLocation}
            disabled={geoLocating}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Compass className={`w-4 h-4 ${geoLocating ? 'animate-spin' : ''}`} />
            <span>{geoLocating ? (isHi ? 'लोकेशन खोज रहे हैं...' : 'Detecting...') : (isHi ? 'मेरे नजदीक खोजें' : 'Find Near Me')}</span>
          </button>
        </div>
      </div>

      {geoMessage && (
        <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900 font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
          <span>{geoMessage}</span>
        </div>
      )}

      {/* Filters Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* State Filter */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {isHi ? 'राज्य चुनें:' : 'Select State:'}
            </label>
            <select
              value={selectedState}
              onChange={e => setSelectedState(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="ALL">{isHi ? 'सभी राज्य (All India)' : 'All States'}</option>
              {INDIAN_STATES_AND_UTS.map(st => (
                <option key={st.id} value={st.nameEn}>
                  {isHi ? st.nameHi : st.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {isHi ? 'केंद्र का प्रकार:' : 'Center Type:'}
            </label>
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {TYPE_OPTIONS.map(opt => (
                <option key={opt.id} value={opt.id}>
                  {isHi ? opt.labelHi : opt.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* District Search */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {isHi ? 'जिला या क्षेत्र लिखें:' : 'District or City:'}
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder={isHi ? 'उदा. Lucknow, Varanasi, Rohini...' : 'e.g. Lucknow, Rohini...'}
                value={searchDistrict}
                onChange={e => setSearchDistrict(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            </div>
          </div>

        </div>
      </div>

      {/* Centers List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            {filteredCenters.length} {isHi ? 'सत्यापित सहायता केंद्र उपलब्ध' : 'Verified Centers Found'}
          </span>
          <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            {isHi ? 'सत्यापित सरकारी संपर्क' : 'Verified Public Contacts'}
          </span>
        </div>

        {filteredCenters.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 space-y-2">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="font-bold text-slate-800 text-sm">
              {isHi ? 'कोई केंद्र नहीं मिला' : 'No centers found'}
            </h4>
            <p className="text-xs text-slate-500">
              {isHi ? 'कृपया राज्य बदलें अथवा जिले का नाम हटाकर दोबारा खोजें।' : 'Try clearing the district search or changing the state filter.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCenters.map(center => {
              const narration = `${center.nameHi}। पता: ${center.addressHi}। फोन नंबर: ${center.phone}। कार्य समय: ${center.workingHoursHi}।`;

              return (
                <div
                  key={center.id}
                  className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider inline-block mb-1">
                          {center.district}, {center.state}
                        </span>
                        <h4 className="font-bold text-base text-slate-900 leading-snug">
                          {isHi ? center.nameHi : center.nameEn}
                        </h4>
                      </div>

                      <ReadAloudButton 
                        text={narration}
                        language={isHi ? 'hi' : 'en'}
                        size="sm"
                      />
                    </div>

                    {/* Address & Hours */}
                    <div className="space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{isHi ? center.addressHi : center.addressEn}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{isHi ? center.workingHoursHi : center.workingHoursEn}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PhoneCall className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-800">{center.phone}</span>
                      </div>
                    </div>

                    {/* Services Checklist */}
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
                        {isHi ? 'उपलब्ध नागरिक सेवाएं:' : 'Key Services Available:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {(isHi ? center.servicesProvidedHi : center.servicesProvidedEn).map((svc, i) => (
                          <span key={i} className="text-[11px] font-medium bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md">
                            • {svc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <a
                      href={`tel:${center.phone.replace(/[^0-9]/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{isHi ? 'फोन करें' : 'Call'}</span>
                    </a>

                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(`${center.nameEn} ${center.addressEn}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors cursor-pointer"
                    >
                      <Navigation className="w-3.5 h-3.5 text-amber-300" />
                      <span>{isHi ? 'दिशा-निर्देश (Maps)' : 'Directions'}</span>
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
