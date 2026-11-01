import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  FileText, 
  Building2, 
  ExternalLink, 
  AlertCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { CITIZEN_KEY_DOCUMENTS } from '../data/statesAndCategories';
import { VERIFIED_GOVERNMENT_CATALOGUE } from '../data/verifiedCatalogue';
import { CitizenDocument, GovernmentService } from '../types';

interface DocumentChecklistProps {
  checklist: Record<string, boolean>;
  onToggleDocument: (docId: string) => void;
  onSelectService: (service: GovernmentService) => void;
}

export const DocumentChecklist: React.FC<DocumentChecklistProps> = ({
  checklist,
  onToggleDocument,
  onSelectService
}) => {
  const { language, t } = useTranslation();

  const totalDocuments = CITIZEN_KEY_DOCUMENTS.length;
  const possessedCount = Object.values(checklist).filter(Boolean).length;
  const readinessPercent = Math.round((possessedCount / totalDocuments) * 100);

  // Evaluate which schemes the user is 100% ready for
  const readySchemes: GovernmentService[] = [];
  const partiallyReadySchemes: { service: GovernmentService; missingDocs: string[] }[] = [];

  for (const scheme of VERIFIED_GOVERNMENT_CATALOGUE) {
    if (!scheme.requiredDocuments || scheme.requiredDocuments.length === 0) continue;

    const missing = scheme.requiredDocuments.filter(docId => !checklist[docId]);
    if (missing.length === 0) {
      readySchemes.push(scheme);
    } else if (missing.length <= 2) {
      partiallyReadySchemes.push({ service: scheme, missingDocs: missing });
    }
  }

  const getDocName = (docId: string): string => {
    const doc = CITIZEN_KEY_DOCUMENTS.find(d => d.id === docId);
    if (!doc) return docId;
    return language === 'hi' ? doc.nameHi : doc.nameEn;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Title & Introduction */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full uppercase tracking-wider">
          नागरिक सशक्तिकरण टूल
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
          {t.checklistTitle}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          {t.checklistSubtitle}
        </p>
      </div>

      {/* Readiness Score Card */}
      <div className="bg-gradient-to-r from-[#0B2545] to-[#133763] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-lg font-bold text-amber-300">
              {t.readinessScore}
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl sm:text-5xl font-black">{readinessPercent}%</span>
              <span className="text-slate-300 text-sm">
                ({possessedCount} / {totalDocuments} दस्तावेज तैयार)
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-md">
              जितने अधिक आवश्यक दस्तावेज आपके पास होंगे, सरकारी योजनाओं में आवेदन की स्वीकृति उतनी ही तीव्र होगी।
            </p>
          </div>

          {/* Meter Bar */}
          <div className="w-full md:w-72 bg-white/10 rounded-2xl p-4 border border-white/20 text-center space-y-2">
            <span className="text-xs font-bold text-amber-300 block">
              तत्काल आवेदन हेतु तैयार योजनाएं
            </span>
            <span className="text-3xl font-extrabold text-white block">
              {readySchemes.length}
            </span>
            <div className="w-full bg-slate-700/50 h-3 rounded-full overflow-hidden p-0.5">
              <div 
                className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${readinessPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Interactive Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-600" />
            <span>{t.tickDocumentsDesc}</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            (क्लिक करके चेक / अनचेक करें)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CITIZEN_KEY_DOCUMENTS.map((doc) => {
            const isChecked = Boolean(checklist[doc.id]);

            return (
              <div
                key={doc.id}
                onClick={() => onToggleDocument(doc.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  isChecked
                    ? 'bg-emerald-50/60 border-emerald-300 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm sm:text-base text-slate-900">
                      {language === 'hi' ? doc.nameHi : doc.nameEn}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {language === 'hi' ? doc.descriptionHi : doc.descriptionEn}
                  </p>
                  <div className="pt-1.5 flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="font-medium text-slate-700">
                      जारीकर्ता: {doc.officialIssuer}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-1 shrink-0 transition-transform active:scale-90"
                >
                  {isChecked ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-100" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-300 hover:text-slate-400" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Matching Schemes section */}
      <div className="space-y-6 pt-6 border-t border-slate-200">
        
        {/* 100% Ready Schemes */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base sm:text-lg font-bold">
              {t.eligibleSchemesTitle} ({readySchemes.length})
            </h3>
          </div>

          {readySchemes.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
              ऊपर दिए गए दस्तावेजों में से जो आपके पास उपलब्ध हैं उन्हें चेक करें। जब सभी आवश्यक दस्तावेज उपलब्ध होंगे, पात्र योजनाएं यहां दिखाई देंगी।
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {readySchemes.map((s) => (
                <div
                  key={s.id}
                  onClick={() => onSelectService(s)}
                  className="p-4 bg-white rounded-2xl border border-emerald-200 hover:border-emerald-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold mb-2">
                      100% दस्तावेज तैयार
                    </span>
                    <h4 className="font-bold text-sm text-slate-900 leading-snug">
                      {language === 'hi' ? s.titleHi : s.titleEn}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {language === 'hi' ? s.shortDescHi : s.shortDescEn}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-blue-700 font-bold">
                    <span>विवरण देखें</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Schemes requiring 1 or 2 more docs */}
        {partiallyReadySchemes.length > 0 && (
          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-2 text-slate-800">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <h3 className="text-base sm:text-lg font-bold">
                योजनाएं जिनके लिए केवल 1-2 दस्तावेज शेष हैं ({partiallyReadySchemes.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {partiallyReadySchemes.slice(0, 6).map(({ service, missingDocs }) => (
                <div 
                  key={service.id}
                  className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-sm text-slate-900">
                      {language === 'hi' ? service.titleHi : service.titleEn}
                    </h4>
                    <button
                      onClick={() => onSelectService(service)}
                      className="text-xs font-bold text-blue-700 hover:underline shrink-0"
                    >
                      देखें
                    </button>
                  </div>

                  <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-900 space-y-1">
                    <span className="font-semibold block">{t.missingDocsForScheme}</span>
                    <div className="flex flex-wrap gap-1">
                      {missingDocs.map(id => (
                        <span key={id} className="px-2 py-0.5 rounded bg-white text-amber-800 font-bold border border-amber-200">
                          {getDocName(id)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
