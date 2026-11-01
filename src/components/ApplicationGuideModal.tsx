import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  CheckCircle2, 
  FileText, 
  MapPin, 
  Globe, 
  Clock, 
  HelpCircle, 
  PhoneCall, 
  ExternalLink, 
  ShieldCheck, 
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { SearchResultItem, GovernmentService } from '../types';
import { VERIFIED_GOVERNMENT_CATALOGUE } from '../data/verifiedCatalogue';
import { ReadAloudButton } from './ReadAloudButton';

interface ApplicationGuideModalProps {
  item: SearchResultItem | null;
  onClose: () => void;
}

export const ApplicationGuideModal: React.FC<ApplicationGuideModalProps> = ({ item, onClose }) => {
  const { language, t, simpleMode, simplify } = useTranslation();
  const [copied, setCopied] = useState<boolean>(false);

  if (!item) return null;

  const isHi = language === 'hi';

  // Find detailed catalogue entry if available for richer metadata
  const catalogueEntry: GovernmentService | undefined = VERIFIED_GOVERNMENT_CATALOGUE.find(
    s => s.id === item.serviceId || s.id === item.id || s.officialUrl === item.url
  );

  const title = isHi ? item.title : (item.originalTitle || item.title);
  const department = isHi 
    ? (item.officialDepartmentHi || catalogueEntry?.departmentHi || 'संबंधित शासकीय मंत्रालय / विभाग')
    : (item.officialDepartmentEn || catalogueEntry?.departmentEn || 'Concerned Government Ministry / Department');
  const fee = item.fee || catalogueEntry?.fee || (isHi ? 'शासकीय नियमानुसार (निःशुल्क अथवा न्यूनतम शुल्क)' : 'As per official rules (Free or standard fee)');
  const helpline = catalogueEntry?.helpline || '1800-11-0031 (राष्ट्रीय नागरिक सेवा पोर्टल)';

  const eligibilityList = item.eligibilityCriteriaHi && item.eligibilityCriteriaHi.length > 0
    ? (isHi ? item.eligibilityCriteriaHi : (item.eligibilityCriteriaEn || item.eligibilityCriteriaHi))
    : (catalogueEntry 
        ? (isHi ? catalogueEntry.eligibilityCriteriaHi : catalogueEntry.eligibilityCriteriaEn)
        : [isHi ? 'भारतीय नागरिकता एवं संबंधित राज्य का मूल निवासी होना अनिवार्य।' : 'Must be an Indian citizen with valid residence status.']);

  const stepsList = item.applicationStepsHi && item.applicationStepsHi.length > 0
    ? (isHi ? item.applicationStepsHi : (item.applicationStepsEn || item.applicationStepsHi))
    : (catalogueEntry 
        ? (isHi ? catalogueEntry.stepsHi : catalogueEntry.stepsEn)
        : [
            isHi ? 'आधिकारिक सरकारी पोर्टल (.gov.in / .nic.in) पर जाएं।' : 'Visit the official government portal (.gov.in / .nic.in).',
            isHi ? 'नया नागरिक पंजीकरण करें और आवश्यक विवरण भरें।' : 'Complete new citizen registration and fill in required details.',
            isHi ? 'स्व-प्रमाणित आवश्यक दस्तावेज अपलोड करें।' : 'Upload self-attested copies of required documents.',
            isHi ? 'फॉर्म सबमिट कर पावती रसीद सुरक्षित रखें।' : 'Submit form and safely retain the acknowledgement slip.'
          ]);

  const documentsList = item.requiredDocuments || catalogueEntry?.requiredDocuments || ['aadhaar', 'bank_passbook', 'domicile_cert', 'photos'];

  const DOC_NAME_MAP: Record<string, { hi: string; en: string }> = {
    aadhaar: { hi: 'आधार कार्ड (मोबाइल लिंक होना चाहिए)', en: 'Aadhaar Card (Mobile Linked)' },
    pan: { hi: 'पैन कार्ड (PAN Card)', en: 'PAN Card' },
    income_cert: { hi: 'आय प्रमाण पत्र (सक्षम तहसीलदार द्वारा जारी)', en: 'Income Certificate (Issued by Tehsildar)' },
    caste_cert: { hi: 'जाति प्रमाण पत्र (SC/ST/OBC हेतु)', en: 'Caste Certificate (For SC/ST/OBC)' },
    domicile_cert: { hi: 'मूल निवास प्रमाण पत्र', en: 'Domicile / Residence Certificate' },
    bank_passbook: { hi: 'बैंक पासबुक / रद्द चेक (DBT सक्रिय खाता)', en: 'Bank Account Passbook (DBT Active)' },
    ration_card: { hi: 'राशन कार्ड (परिवार की सूची)', en: 'Ration Card' },
    photos: { hi: 'हालिया पासपोर्ट साइज फोटो', en: 'Recent Passport Size Photographs' },
    land_record: { hi: 'खसरा-खतौनी नकल (भूलेख रिकॉर्ड)', en: 'Land Records / Khatauni Copy' },
    marksheet: { hi: 'शैक्षणिक अंकतालिका / मार्कशीट', en: 'Educational Marksheets / Certificates' },
    disability_cert: { hi: 'दिव्यांगता प्रमाण पत्र / UDID कार्ड', en: 'Disability Certificate / UDID Card' },
    birth_cert: { hi: 'जन्म प्रमाण पत्र', en: 'Birth Certificate' },
    death_cert: { hi: 'मृत्यु प्रमाण पत्र', en: 'Death Certificate' },
  };

  const getDocName = (d: string) => {
    return DOC_NAME_MAP[d] ? (isHi ? DOC_NAME_MAP[d].hi : DOC_NAME_MAP[d].en) : d.replace(/_/g, ' ');
  };

  // Build audio text for read aloud
  const fullNarrationText = `${title}। ${department}। आवेदन कैसे करें: ${stepsList.join('. ')}। जरूरी दस्तावेज: ${documentsList.map(d => getDocName(d)).join(', ')}। आधिकारिक पोर्टल: ${item.url}। हेल्पलाइन: ${helpline}।`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(item.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-[#0B2545] to-[#002B49] text-white flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider bg-white/10 px-2.5 py-0.5 rounded-full">
                  {isHi ? 'आवेदन मार्गदर्शिका' : 'Application Guide'}
                </span>
                <span className="text-xs text-slate-300 font-medium">
                  {fee}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-serif text-white mt-1">
                {title}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                {department}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ReadAloudButton 
              text={fullNarrationText}
              language={isHi ? 'hi' : 'en'}
              size="sm"
            />
            <button
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 text-sm">

          {/* Trust Alert */}
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-2.5 text-xs text-emerald-900 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span>
                {isHi 
                  ? 'यह मार्गदर्शिका भारत सरकार एवं राज्य प्रशासन के आधिकारिक नियमों पर आधारित है। किसी भी बिचौलिए या दलाल को अतिरिक्त राशि न दें।'
                  : 'This guide is formulated directly from official Government notifications. Never pay unverified commission to agents.'}
              </span>
            </div>
          </div>

          {/* Section 1: Who Can Apply? (पात्रता) */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-black text-xs flex items-center justify-center">1</span>
              <span>{isHi ? (simpleMode ? 'कौन लाभ ले सकता है? (योग्यता)' : 'कौन आवेदन कर सकता है? (पात्रता शर्तें)') : 'Who Can Apply? (Eligibility Criteria)'}</span>
            </h4>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2">
              {eligibilityList.map((crit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{simplify(crit)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Required Documents (जरूरी सरकारी कागज़) */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 font-black text-xs flex items-center justify-center">2</span>
              <span>{isHi ? (simpleMode ? 'कौन से सरकारी कागज तैयार रखें?' : 'कौन से दस्तावेज़ जरूरी हैं?') : 'What Documents Are Required?'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {documentsList.map((docId, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 shadow-2xs">
                  <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{getDocName(docId)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Where to Apply? (कहाँ आवेदन करना है?) */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-black text-xs flex items-center justify-center">3</span>
              <span>{isHi ? 'कहाँ आवेदन करना है?' : 'Where To Apply?'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-blue-900">
                  <Globe className="w-4 h-4 text-blue-700" />
                  <span>{isHi ? 'विकल्प A: ऑनलाइन पोर्टल' : 'Option A: Online Portal'}</span>
                </div>
                <p className="text-blue-800">
                  {isHi ? 'घर बैठे मोबाइल या कंप्यूटर से आधिकारिक सरकारी वेबसाइट पर सीधे आवेदन करें।' : 'Apply directly from your mobile or PC on the verified government portal.'}
                </p>
              </div>

              <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-900">
                  <MapPin className="w-4 h-4 text-amber-700" />
                  <span>{isHi ? 'विकल्प B: नजदीकी जन सेवा केंद्र (CSC)' : 'Option B: Common Service Center (CSC)'}</span>
                </div>
                <p className="text-amber-800">
                  {isHi ? 'निकटतम ग्राम पंचायत सीएससी अथवा तहसील काउंटर पर जाकर ऑपरेटर से फॉर्म भरवाएं।' : 'Visit your nearest Gram Panchayat CSC or Tehsil counter for assisted filling.'}
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Step-by-Step Online Application (ऑनलाइन आवेदन की चरणबद्ध प्रक्रिया) */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center">4</span>
              <span>{isHi ? 'ऑनलाइन आवेदन कैसे करें? (कदम-दर-कदम)' : 'How To Apply Online? (Step-by-Step)'}</span>
            </h4>
            <div className="space-y-2">
              {stepsList.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl">
                  <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    {idx + 1}
                  </span>
                  <div className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                    {simplify(step)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5 & 6: After Submission & Tracking */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
              <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>{isHi ? 'आवेदन के बाद क्या होगा?' : 'What Happens After Submission?'}</span>
              </h5>
              <p className="text-slate-600 leading-relaxed">
                {isHi 
                  ? 'संबंधित ब्लॉक अथवा तहसील स्तर पर दस्तावेजों की जांच (Verification) होगी। डीबीटी के तहत लाभ सीधे आपके आधार लिंक बैंक खाते में भेजा जाएगा।'
                  : 'Document verification takes place at the Block/Tehsil level. Approved financial benefits are credited directly via DBT to your Aadhaar-seeded bank account.'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
              <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-600" />
                <span>{isHi ? 'स्थिति (Status) कैसे जांचें?' : 'How To Check Status?'}</span>
              </h5>
              <p className="text-slate-600 leading-relaxed">
                {isHi 
                  ? 'आवेदन जमा करते समय मिले "Application Number" या आधार नंबर द्वारा आधिकारिक पोर्टल पर "Track Status" में जाकर प्रगति देख सकते हैं।'
                  : 'Track progress on the official portal using your Application Acknowledgment Number or registered Aadhaar.'}
              </p>
            </div>
          </div>

          {/* Section 7: Helpline Support */}
          <div className="p-4 bg-blue-50/60 border border-blue-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-blue-950 block">
                  {isHi ? 'आधिकारिक सरकारी सहायता हेल्पलाइन' : 'Official Government Support Helpline'}
                </span>
                <span className="text-blue-800 font-semibold text-sm">
                  {helpline}
                </span>
              </div>
            </div>
            <a
              href={`tel:${helpline.split(' ')[0].replace(/[^0-9]/g, '')}`}
              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{isHi ? 'कॉल करें' : 'Call Now'}</span>
            </a>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 border border-slate-200 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (isHi ? 'लिंक कॉपी हो गया' : 'Copied!') : (isHi ? 'पोर्टल लिंक कॉपी करें' : 'Copy Portal Link')}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              {isHi ? 'बंद करें' : 'Close'}
            </button>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-md shadow-slate-900/10 transition-all cursor-pointer"
            >
              <span>{isHi ? 'आधिकारिक पोर्टल खोलें' : 'Open Official Portal'}</span>
              <ExternalLink className="w-4 h-4 text-amber-300" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
