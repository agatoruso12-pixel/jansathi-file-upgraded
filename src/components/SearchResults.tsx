import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  MapPin, 
  FileText, 
  Coins, 
  AlertTriangle,
  Building,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  ArrowRight,
  Info,
  Layers,
  FileCheck
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { SearchResultItem, DetectedConceptMeta, FollowUpQuestion } from '../types';
import { VERIFIED_GOVERNMENT_CATALOGUE } from '../data/verifiedCatalogue';
import { verifyGovernmentSource } from '../lib/domainVerifier';
import { ConversationalSearchModal } from './ConversationalSearchModal';
import { ReadAloudButton } from './ReadAloudButton';
import { BookOpen } from 'lucide-react';

interface SearchResultsProps {
  results: SearchResultItem[];
  isLiveSearch: boolean;
  searchProviderNote?: string;
  isLoading: boolean;
  savedServiceIds: Set<string>;
  detectedConcept?: DetectedConceptMeta | null;
  onToggleSaveService: (service: SearchResultItem) => void;
  onOpenAiExplain: (service: SearchResultItem) => void;
  onOpenApplicationGuide?: (service: SearchResultItem) => void;
  onSelectCategory: (cat: string) => void;
  // Problem-based search extensions
  followUpQuestions?: FollowUpQuestion[];
  problemSummaryHi?: string;
  problemSummaryEn?: string;
  detectedLanguage?: string;
  mostRelevantSchemes?: SearchResultItem[];
  relatedSchemes?: SearchResultItem[];
  governmentServices?: SearchResultItem[];
  requiredDocumentsList?: string[];
  officialPortals?: SearchResultItem[];
  onAnswerFollowUp?: (paramKey: string, value: string) => void;
  searchQuery?: string;
  selectedState?: string;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  isLiveSearch,
  searchProviderNote,
  isLoading,
  savedServiceIds,
  detectedConcept,
  onToggleSaveService,
  onOpenAiExplain,
  onOpenApplicationGuide,
  onSelectCategory,
  followUpQuestions = [],
  problemSummaryHi,
  problemSummaryEn,
  detectedLanguage,
  mostRelevantSchemes = [],
  relatedSchemes = [],
  governmentServices = [],
  requiredDocumentsList = [],
  officialPortals = [],
  onAnswerFollowUp,
  searchQuery = '',
  selectedState = 'ALL'
}) => {
  const { language, t, simpleMode, simplify } = useTranslation();
  const isHi = language === 'hi';

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [safetyModalUrl, setSafetyModalUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'most_relevant' | 'related' | 'services' | 'documents' | 'portals'>('all');
  const [conversationalService, setConversationalService] = useState<SearchResultItem | null>(null);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getSourceBadge = (type: string, url: string) => {
    const check = verifyGovernmentSource(url);
    if (check.isIndividuallyVerified) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{isHi ? check.badgeLabelHi : check.badgeLabelEn}</span>
        </span>
      );
    }
    if (check.sourceType === 'candidate_gov') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>{isHi ? check.badgeLabelHi : check.badgeLabelEn}</span>
        </span>
      );
    }
    if (type === 'local_catalogue') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t.verifiedCatalogueSource}</span>
        </span>
      );
    }
    if (check.sourceType === 'other_institutional') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold">
          <span>{isHi ? check.badgeLabelHi : check.badgeLabelEn}</span>
        </span>
      );
    }
    if (check.sourceType === 'suspicious') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 border border-rose-300 text-xs font-bold">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
          <span>{isHi ? check.badgeLabelHi : check.badgeLabelEn}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
        <Clock className="w-3.5 h-3.5 text-amber-600" />
        <span>{isHi ? check.badgeLabelHi : check.badgeLabelEn}</span>
      </span>
    );
  };

  const handlePortalClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    setSafetyModalUrl(url);
  };

  const confirmNavigate = () => {
    if (safetyModalUrl) {
      window.open(safetyModalUrl, '_blank', 'noopener,noreferrer');
      setSafetyModalUrl(null);
    }
  };

  // Determine which list to show based on active tab
  let displayResults = results;
  if (activeTab === 'most_relevant') {
    displayResults = mostRelevantSchemes.length > 0 ? mostRelevantSchemes : results.slice(0, 3);
  } else if (activeTab === 'related') {
    displayResults = relatedSchemes.length > 0 ? relatedSchemes : results;
  } else if (activeTab === 'services') {
    displayResults = governmentServices.length > 0 ? governmentServices : results.filter(r => r.category === 'certificates' || r.category === 'identity');
  } else if (activeTab === 'portals') {
    displayResults = officialPortals.length > 0 ? officialPortals : results;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Section 5 Mandatory Header: आपकी समस्या को समझकर ये सरकारी सेवाएँ खोजी गई हैं। */}
      <div className="bg-gradient-to-r from-blue-900 via-[#0B2545] to-[#133763] text-white p-5 sm:p-6 rounded-2xl shadow-lg border border-blue-800/80 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold shadow-xs shrink-0">
              <Sparkles className="w-5 h-5 text-amber-950" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-amber-300">
                {isHi 
                  ? 'आपकी समस्या को समझकर ये सरकारी सेवाएँ खोजी गई हैं।' 
                  : 'These government services were identified based on your described problem.'}
              </h2>
              {searchQuery && (
                <p className="text-xs text-slate-200 mt-0.5">
                  <span className="text-slate-400">{isHi ? 'आपकी समस्या: ' : 'Your Query: '}</span>
                  <span className="font-semibold italic text-amber-200">"{searchQuery}"</span>
                </p>
              )}
            </div>
          </div>

          {/* AI Guide Chat Opener */}
          <button
            onClick={() => {
              setConversationalService(null);
              setIsChatModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold text-white transition-all shadow-xs cursor-pointer hover:scale-102 shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-amber-300" />
            <span>{isHi ? 'AI सहायक से प्रश्न पूछें' : 'Chat with AI Guide'}</span>
          </button>
        </div>

        {/* Intelligence Context Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          {problemSummaryHi && (
            <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-slate-200 font-medium">
              🏷️ {isHi ? problemSummaryHi : problemSummaryEn}
            </span>
          )}
          {detectedLanguage && (
            <span className="px-2.5 py-1 rounded-md bg-blue-800/80 border border-blue-700 text-blue-200 font-medium capitalize">
              🌐 {detectedLanguage === 'hi' ? 'हिंदी (Hindi)' : detectedLanguage === 'hinglish' ? 'हिंग्लिश (Hinglish)' : 'English'}
            </span>
          )}
          {selectedState && selectedState !== 'ALL' && (
            <span className="px-2.5 py-1 rounded-md bg-emerald-900/60 border border-emerald-700/80 text-emerald-200 font-medium flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-400" />
              <span>{isHi ? `राज्य: ${selectedState}` : `State: ${selectedState}`}</span>
            </span>
          )}
          <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 font-mono text-[11px]">
            {isLiveSearch ? '⚡ Live Web Grounded (.gov.in)' : '🏛️ Verified Catalogue'}
          </span>
        </div>
      </div>

      {/* Section 4: Smart Follow-Up Questions Card */}
      {followUpQuestions && followUpQuestions.length > 0 && onAnswerFollowUp && (
        <div className="bg-amber-50/90 border-2 border-amber-300 rounded-2xl p-5 shadow-sm space-y-3.5 animate-in fade-in">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <HelpCircle className="w-4 h-4 text-amber-700" />
            <span>{isHi ? 'सटीक खोज के लिए एक छोटा सवाल (Smart Follow-Up):' : 'Answer a quick detail to refine results:'}</span>
          </div>

          <div className="space-y-3">
            {followUpQuestions.map((q) => (
              <div key={q.id} className="space-y-1.5">
                <p className="text-xs sm:text-sm font-semibold text-slate-800">
                  {isHi ? q.questionHi : q.questionEn}
                </p>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => onAnswerFollowUp(q.parameterKey, opt.value)}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-600 hover:text-white border border-amber-300 text-xs font-medium text-slate-800 transition-all shadow-2xs hover:scale-102 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{isHi ? opt.labelHi : opt.labelEn}</span>
                      <ArrowRight className="w-3 h-3 text-amber-500 hover:text-white" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Provider note */}
      {searchProviderNote && (
        <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200">
          <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span>{searchProviderNote}</span>
        </div>
      )}

      {/* Section 5: Categorized Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 text-xs sm:text-sm font-semibold">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'all'
              ? 'bg-[#0B2545] text-white shadow-xs font-bold'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          {isHi ? `सभी परिणाम (${results.length})` : `All Results (${results.length})`}
        </button>

        {mostRelevantSchemes.length > 0 && (
          <button
            onClick={() => setActiveTab('most_relevant')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'most_relevant'
                ? 'bg-[#0B2545] text-white shadow-xs font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isHi ? `सबसे प्रासंगिक योजनाएँ (${mostRelevantSchemes.length})` : `Most Relevant (${mostRelevantSchemes.length})`}
          </button>
        )}

        {relatedSchemes.length > 0 && (
          <button
            onClick={() => setActiveTab('related')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'related'
                ? 'bg-[#0B2545] text-white shadow-xs font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isHi ? `अन्य संबंधित योजनाएँ (${relatedSchemes.length})` : `Other Related (${relatedSchemes.length})`}
          </button>
        )}

        {governmentServices.length > 0 && (
          <button
            onClick={() => setActiveTab('services')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'services'
                ? 'bg-[#0B2545] text-white shadow-xs font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isHi ? `सरकारी सेवाएँ व प्रमाण-पत्र (${governmentServices.length})` : `Services & Certificates (${governmentServices.length})`}
          </button>
        )}

        {requiredDocumentsList.length > 0 && (
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'documents'
                ? 'bg-[#0B2545] text-white shadow-xs font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isHi ? `आवश्यक दस्तावेज़ (${requiredDocumentsList.length})` : `Required Documents (${requiredDocumentsList.length})`}
          </button>
        )}

        {officialPortals.length > 0 && (
          <button
            onClick={() => setActiveTab('portals')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'portals'
                ? 'bg-[#0B2545] text-white shadow-xs font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isHi ? `आधिकारिक पोर्टल (${officialPortals.length})` : `Official Portals (${officialPortals.length})`}
          </button>
        )}
      </div>

      {/* Tab: Required Documents Checklist Overview */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <FileCheck className="w-5 h-5 text-emerald-600" />
            <h3>{isHi ? 'खोजे गए परिणामों हेतु आवश्यक आधिकारिक दस्तावेज़ चेकलिस्ट' : 'Aggregated Required Documents Checklist'}</h3>
          </div>
          <p className="text-xs text-slate-500">
            {isHi 
              ? 'उपरोक्त योजनाओं एवं सेवाओं में आवेदन के लिए आम तौर पर निम्नलिखित वैध प्रमाणपत्रों की आवश्यकता होती है:' 
              : 'The following official documents are commonly required when applying for these schemes:'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            {requiredDocumentsList.map((doc, dIdx) => (
              <div key={dIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span className="text-xs font-semibold text-slate-800">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results List */}
      {activeTab !== 'documents' && (
        <div className="space-y-5">
          {displayResults.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center space-y-3 border border-slate-200">
              <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">
                {isHi ? 'इस श्रेणी में कोई परिणाम नहीं मिला' : 'No results found in this tab'}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                {isHi ? 'कृपया "सभी परिणाम" टैब चुनें अथवा अन्य शब्दों से खोजें।' : 'Please select the "All Results" tab or refine your query.'}
              </p>
              <button
                onClick={() => setActiveTab('all')}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800"
              >
                {isHi ? 'सभी परिणाम देखें' : 'View All Results'}
              </button>
            </div>
          ) : (
            displayResults.map((item) => {
              const isSaved = savedServiceIds.has(item.id);
              const isExpanded = expandedId === item.id;
              const catalogueEntry = item.serviceId 
                ? VERIFIED_GOVERNMENT_CATALOGUE.find(s => s.id === item.serviceId)
                : VERIFIED_GOVERNMENT_CATALOGUE.find(s => s.id === item.id);

              return (
                <div 
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md transition-all overflow-hidden"
                >
                  <div className="p-5 sm:p-6 space-y-4">
                    
                    {/* Top Row: Badges & Level */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Sovereign Source Badge */}
                        {getSourceBadge(item.sourceType, item.url)}

                        {/* Central vs State Badge */}
                        {item.level && (
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            item.level === 'central'
                              ? 'bg-blue-100 text-blue-900 border border-blue-200'
                              : 'bg-purple-100 text-purple-900 border border-purple-200'
                          }`}>
                            {item.level === 'central' 
                              ? (isHi ? '🇮🇳 केंद्रीय सरकार' : '🇮🇳 Central Govt') 
                              : (isHi ? '🏛️ राज्य सरकार' : '🏛️ State Govt')}
                          </span>
                        )}

                        {/* State Availability */}
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>
                            {item.applicableStates && !item.applicableStates.includes('ALL')
                              ? item.applicableStates.join(', ')
                              : (isHi ? 'संपूर्ण भारत (All India)' : 'All India')}
                          </span>
                        </span>
                      </div>

                      {/* Actions: Read Aloud & Bookmark */}
                      <div className="flex items-center gap-1.5">
                        <ReadAloudButton 
                          text={`${item.title}। ${item.description}`}
                          language={isHi ? 'hi' : 'en'}
                          size="sm"
                        />
                        <button
                          onClick={() => onToggleSaveService(item)}
                          className={`p-2 rounded-xl transition-colors cursor-pointer ${
                            isSaved 
                              ? 'text-amber-600 bg-amber-50 hover:bg-amber-100' 
                              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                          }`}
                          title={isSaved ? t.btnSaved : t.btnSaveService}
                        >
                          {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Section 5 Point 2: Why this result matches the user's problem */}
                    {item.matchReasonHi && (
                      <div className="p-3 bg-amber-50/80 border border-amber-200/90 rounded-xl text-xs text-amber-950 flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-amber-900">
                            {isHi ? 'आपकी समस्या से मिलान का कारण: ' : 'Why this matches your problem: '}
                          </span>
                          <span className="leading-relaxed">
                            {isHi ? item.matchReasonHi : (item.matchReasonEn || item.matchReasonHi)}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Title & Department */}
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 hover:text-blue-900 transition-colors">
                        {item.title}
                      </h3>
                      {item.officialDepartmentHi && (
                        <p className="text-xs text-slate-500 font-semibold mt-0.5 flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{isHi ? item.officialDepartmentHi : (item.officialDepartmentEn || item.officialDepartmentHi)}</span>
                        </p>
                      )}
                    </div>

                    {/* Short Description */}
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Benefits & Criteria Overview */}
                    {(item.benefitsHi || item.fee) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                        {item.benefitsHi && (
                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2">
                            <Coins className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-slate-800">{isHi ? 'योजना के लाभ: ' : 'Key Benefits: '}</span>
                              <span className="text-slate-600">{isHi ? item.benefitsHi : (item.benefitsEn || item.benefitsHi)}</span>
                            </div>
                          </div>
                        )}
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-slate-800">{isHi ? 'सरकारी शुल्क: ' : 'Official Fee: '}</span>
                            <span className="text-slate-600">{item.fee || 'निःशुल्क (₹0)'}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Ask AI Assistant for this Scheme */}
                        <button
                          onClick={() => {
                            setConversationalService(item);
                            setIsChatModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4 text-blue-700" />
                          <span>{isHi ? 'इस योजना पर प्रश्न पूछें' : 'Ask AI Guide'}</span>
                        </button>

                        {/* Section 7 Application Guide Modal */}
                        {onOpenApplicationGuide && (
                          <button
                            type="button"
                            onClick={() => onOpenApplicationGuide(item)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-bold shadow-2xs transition-colors cursor-pointer"
                            title="आवेदन कैसे करें"
                          >
                            <BookOpen className="w-4 h-4 text-emerald-700" />
                            <span>{isHi ? 'आवेदन कैसे करें?' : 'How to Apply?'}</span>
                          </button>
                        )}

                        {/* AI Deep Explanation Modal */}
                        <button
                          onClick={() => onOpenAiExplain(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>{t.btnExplainAi}</span>
                        </button>

                        {/* Step-by-Step Toggle */}
                        {(catalogueEntry || item.applicationStepsHi) && (
                          <button
                            onClick={() => toggleExpand(item.id)}
                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                          >
                            <span>{t.btnStepByStep}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        )}
                      </div>

                      {/* Visit Official Portal Link */}
                      <button
                        onClick={(e) => handlePortalClick(e, item.url)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0"
                      >
                        <span>{t.btnVisitOfficialPortal}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>

                    {/* Expandable Step-by-Step Guide Accordion */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-200 bg-slate-50/80 -mx-5 -mb-5 sm:-mx-6 sm:-mb-6 p-5 sm:p-6 space-y-4 animate-in fade-in">
                        
                        {/* Eligibility Criteria */}
                        {(item.eligibilityCriteriaHi || catalogueEntry?.eligibilityCriteriaHi) && (
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                              {isHi ? 'पात्रता की शर्तें' : 'Eligibility Criteria'}
                            </h4>
                            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                              {((isHi ? (item.eligibilityCriteriaHi || catalogueEntry?.eligibilityCriteriaHi) : (item.eligibilityCriteriaEn || catalogueEntry?.eligibilityCriteriaEn)) || []).map((crit, idx) => (
                                <li key={idx}>{crit}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Step-by-Step Guide */}
                        {(item.applicationStepsHi || catalogueEntry?.stepsHi) && (
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                              {isHi ? 'आवेदन प्रक्रिया के चरण' : 'Application Steps'}
                            </h4>
                            <ol className="list-decimal pl-5 space-y-1.5 text-xs text-slate-700 font-medium">
                              {((isHi ? (item.applicationStepsHi || catalogueEntry?.stepsHi) : (item.applicationStepsEn || catalogueEntry?.stepsEn)) || []).map((st, idx) => (
                                <li key={idx} className="leading-relaxed">{st}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {/* Required Documents Pills */}
                        {(item.requiredDocuments || catalogueEntry?.requiredDocuments) && (
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                              {t.aiSectionDocuments}
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {(item.requiredDocuments || catalogueEntry?.requiredDocuments || []).map((docId, dIdx) => (
                                <span 
                                  key={dIdx}
                                  className="px-2.5 py-1 rounded bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                                >
                                  {docId}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Verified Date if recorded */}
                        {item.lastChecked && (
                          <div className="text-[11px] text-slate-400 font-mono pt-1">
                            {isHi ? `अंतिम समीक्षा व सत्यापन: ${item.lastChecked}` : `Last audited and verified: ${item.lastChecked}`}
                          </div>
                        )}

                      </div>
                    )}

                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Conversational Assistant Modal */}
      <ConversationalSearchModal
        isOpen={isChatModalOpen}
        onClose={() => {
          setIsChatModalOpen(false);
          setConversationalService(null);
        }}
        initialQuery={searchQuery}
        selectedState={selectedState}
        targetService={conversationalService}
      />

      {/* Safety Interstitial Modal for External Portal Navigation */}
      {safetyModalUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 border border-slate-200">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">
                {isHi ? 'आधिकारिक सरकारी पोर्टल पर प्रस्थान' : 'Proceeding to Official Government Portal'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.portalWarningModal}
              </p>
              <div className="p-3 bg-slate-100 rounded-lg text-xs font-mono text-slate-800 break-all select-all">
                {safetyModalUrl}
              </div>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 space-y-1">
              <p className="font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                {isHi ? 'नागरिक सुरक्षा स्मरण:' : 'Citizen Security Reminder:'}
              </p>
              <p>
                {isHi 
                  ? 'किसी भी वेबसाइट पर अपना बैंक पासवर्ड या ओटीपी कभी साझा न करें। जनसाथी पूरी तरह मुफ्त है।' 
                  : 'Never share your bank password, PIN, or OTP on any portal. JANSAATHI services are completely free.'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSafetyModalUrl(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                {t.closeBtn}
              </button>
              <button
                onClick={confirmNavigate}
                className="px-5 py-2 rounded-xl bg-[#0B2545] hover:bg-[#133763] text-white text-sm font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>{isHi ? 'आधिकारिक पोर्टल पर आगे बढ़ें' : 'Proceed to Official Portal'}</span>
                <ExternalLink className="w-4 h-4 text-amber-300" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
