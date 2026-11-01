import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Coins, 
  ExternalLink,
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { SearchResultItem, AiExplanationResponse } from '../types';
import { ReadAloudButton } from './ReadAloudButton';

interface AiExplanationModalProps {
  item: SearchResultItem | null;
  onClose: () => void;
}

export const AiExplanationModal: React.FC<AiExplanationModalProps> = ({ item, onClose }) => {
  const { language, t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(true);
  const [explanation, setExplanation] = useState<AiExplanationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!item) return;

    let isMounted = true;
    setLoading(true);
    setError(null);

    const fetchExplanation = async () => {
      try {
        const response = await fetch('/api/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: item.title,
            officialUrl: item.url,
            description: item.description,
            language,
            query: item.title
          })
        });

        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }

        const data: AiExplanationResponse = await response.json();
        if (isMounted) {
          setExplanation(data);
          setLoading(false);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Could not generate explanation');
          setLoading(false);
        }
      }
    };

    fetchExplanation();

    return () => {
      isMounted = false;
    };
  }, [item, language]);

  if (!item) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(item.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-5 sm:p-6 shrink-0 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.aiModalTitle}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-serif leading-snug">
              {item.title}
            </h3>
            <p className="text-xs text-slate-300">
              {t.aiModalSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {explanation && (
              <ReadAloudButton
                text={`${item.title}। ${explanation.summary}। मुख्य पात्रता: ${explanation.keyEligibility.join('. ')}। आवेदन प्रक्रिया: ${explanation.stepByStepProcess.join('. ')}।`}
                language={language === 'hi' ? 'hi' : 'en'}
                size="sm"
              />
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
          
          {loading && (
            <div className="py-16 text-center space-y-4">
              <div className="inline-block w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="font-semibold text-slate-800">{t.aiGenerating}</p>
              <p className="text-xs text-slate-500">आधिकारिक सरकारी नियमों एवं अधिसूचनाओं का विश्लेषण हो रहा है...</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-xs space-y-2">
              <p className="font-bold flex items-center gap-1.5 text-sm">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                स्पष्टीकरण लोड नहीं हो सका
              </p>
              <p>कृपया सीधे आधिकारिक पोर्टल पर जाकर नियमावली का अवलोकन करें:</p>
              <a 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-mono text-indigo-700 underline break-all font-semibold"
              >
                {item.url}
              </a>
            </div>
          )}

          {explanation && (
            <div className="space-y-6">
              
              {/* Section 1: Summary */}
              <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-2xl space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-blue-700" />
                  {t.aiSectionSummary}
                </h4>
                <p className="text-slate-800 leading-relaxed font-medium">
                  {explanation.summary}
                </p>
              </div>

              {/* Section 2: Key Eligibility */}
              {explanation.keyEligibility && explanation.keyEligibility.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {t.aiSectionEligibility}
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {explanation.keyEligibility.map((crit, idx) => (
                      <li key={idx} className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                        <span className="leading-normal">{crit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Section 3: Documents Required */}
              {explanation.documentsRequired && explanation.documentsRequired.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-amber-600" />
                    {t.aiSectionDocuments}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {explanation.documentsRequired.map((doc, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-amber-50/80 border border-amber-200/80 text-amber-900 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Section 4: Steps */}
              {explanation.stepByStepProcess && explanation.stepByStepProcess.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    {t.aiSectionSteps}
                  </h4>
                  <div className="space-y-2">
                    {explanation.stepByStepProcess.map((step, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3 text-xs">
                        <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="leading-relaxed font-medium text-slate-800">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Section 5: Fees */}
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-xs text-emerald-900">
                <Coins className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold">{t.aiSectionFees}: </span>
                  <span className="font-semibold">{explanation.fees || 'निःशुल्क (Free)'}</span>
                </div>
              </div>

              {/* Section 6: Warnings & Advisory */}
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2 text-xs text-amber-900">
                <h5 className="font-bold flex items-center gap-1.5 text-amber-950">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  {t.aiSectionAdvisory}
                </h5>
                <p className="leading-relaxed">
                  {t.officialAdvisoryText}
                </p>
                {explanation.importantWarnings && explanation.importantWarnings.map((warn, i) => (
                  <p key={i} className="font-medium text-amber-800 flex items-center gap-1.5">
                    • {warn}
                  </p>
                ))}
              </div>

              {/* Section 7: Source Citations */}
              <div className="p-3 bg-slate-100 rounded-xl space-y-1.5 text-xs">
                <span className="font-bold text-slate-700 block">{t.aiSectionSources}:</span>
                <div className="flex items-center justify-between gap-2">
                  <a 
                    href={explanation.officialVerificationUrl || item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-700 font-mono underline hover:text-indigo-900 truncate"
                  >
                    {explanation.officialVerificationUrl || item.url}
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'कॉपी हुआ' : 'कॉपी'}</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 shrink-0 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>सत्यापित सरकारी स्रोत आधारित स्पष्टीकरण</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100"
            >
              {t.closeBtn}
            </button>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#133763] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md"
            >
              <span>{t.btnVisitOfficialPortal}</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
