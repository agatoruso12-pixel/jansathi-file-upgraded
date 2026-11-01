import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Filter, 
  Mic,
  FolderLock,
  Bookmark,
  ClipboardCheck,
  Users,
  Building2,
  PhoneCall,
  Volume2
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { INDIAN_STATES_AND_UTS, SERVICE_CATEGORIES } from '../data/statesAndCategories';
import { VoiceSearchModal } from './VoiceSearchModal';
import { ReadAloudButton } from './ReadAloudButton';

interface HeroSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearch: (q?: string) => void;
  selectedState: string;
  setSelectedState: (state: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  isLoading: boolean;
  onNavigateTab?: (tab: string) => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  searchQuery,
  setSearchQuery,
  onSearch,
  selectedState,
  setSelectedState,
  selectedCategory,
  setSelectedCategory,
  isLoading,
  onNavigateTab
}) => {
  const { language, t, simpleMode, toggleSimpleMode } = useTranslation();
  const [showFilters, setShowFilters] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  const isHi = language === 'hi';

  const problemExamples = [
    {
      label: 'Meri beti ke liye paisa mil sakta hai?',
      tag: 'बेटी / Girl Child',
      query: 'Meri beti ke liye paisa mil sakta hai?'
    },
    {
      label: 'Mujhe kisan ki subsidy chahiye',
      tag: 'किसान / Farmer',
      query: 'Mujhe kisan ki subsidy chahiye'
    },
    {
      label: 'Buzurg pension kaise milegi?',
      tag: 'बुजुर्ग / Senior 60+',
      query: 'Buzurg pension kaise milegi?'
    },
    {
      label: 'Mere paas zameen hai, khatauni kaise nikale?',
      tag: 'जमीन / भूलेख',
      query: 'Mere paas zameen hai, khatauni kaise nikale?'
    },
    {
      label: '10th pass students ke liye scholarship?',
      tag: 'छात्र / Student',
      query: '10th pass students ke liye scholarship?'
    },
    {
      label: 'Fasal kharab ho gayi, ab kya karun?',
      tag: 'फसल बीमा / Crop Loss',
      query: 'Fasal kharab ho gayi, ab kya karun?'
    },
    {
      label: 'विधवा पेंशन के लिए आवेदन कैसे करें?',
      tag: 'विधवा / Widow Pension',
      query: 'विधवा पेंशन के लिए आवेदन कैसे करें?'
    },
    {
      label: 'दिव्यांग (UDID) प्रमाण पत्र कैसे बनेगा?',
      tag: 'दिव्यांग / Disability',
      query: 'दिव्यांग UDID प्रमाण पत्र कैसे बनेगा?'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleChipClick = (queryText: string) => {
    setSearchQuery(queryText);
    onSearch(queryText);
  };

  const heroVoiceText = isHi
    ? 'नमस्ते! आपको किस चीज़ में सरकारी मदद चाहिए? अपनी समस्या बोलकर या लिखकर बताएं।'
    : 'Welcome! What government assistance do you need? Speak or type your problem.';

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-[#0B2545] to-[#001D3D] text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto text-center space-y-5">
        
        {/* Verified Badge & Simple Mode Toggle */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-amber-300 font-medium shadow-inner">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t.slogan}</span>
          </div>

          {/* Simple Language Mode Pill Button */}
          <button
            type="button"
            onClick={toggleSimpleMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              simpleMode
                ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-white/50'
                : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/20'
            }`}
            title="सरल भाषा मोड (Easy Language Mode)"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{isHi ? (simpleMode ? '✓ सरल भाषा मोड चालू' : 'सरल भाषा मोड') : (simpleMode ? '✓ Simple Mode ON' : 'Simple Mode')}</span>
          </button>

          <ReadAloudButton 
            text={heroVoiceText}
            language={isHi ? 'hi' : 'en'}
            size="sm"
          />
        </div>

        {/* Hero Greeting as requested in Section 4 */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-serif text-white leading-tight">
            {isHi ? 'नमस्ते! आपको किस चीज़ में सरकारी मदद चाहिए?' : 'Namaste! What government assistance do you need?'}
          </h1>
          <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto font-medium">
            {isHi 
              ? 'योजना का नाम जाने बिना अपनी समस्या सीधे अपनी भाषा में बोलकर या लिखकर बताएं।'
              : 'Describe your situation naturally without needing to know official government scheme names.'}
          </p>
        </div>

        {/* Universal Search Bar Form */}
        <form onSubmit={handleSubmit} className="mt-6 max-w-3xl mx-auto">
          <div className="relative flex flex-col sm:flex-row items-stretch bg-white rounded-3xl p-2 sm:p-2.5 shadow-2xl shadow-blue-950/60 border-2 border-white/80 focus-within:border-amber-400 focus-within:ring-4 focus-within:ring-amber-400/20 transition-all">
            
            {/* Search Input */}
            <div className="relative flex-1 flex items-center">
              <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isHi ? 'अपनी समस्या लिखें या बोलकर बताएं (जैसे: बेटी की पढ़ाई, किसान सब्सिडी, खतौनी)...' : 'Type or speak your problem (e.g. daughter scholarship, farmer subsidy)...'}
                className="w-full pl-3 pr-2 py-3 text-slate-900 placeholder:text-slate-400 text-sm sm:text-base font-semibold rounded-xl focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); onSearch(''); }}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Large Voice Search Button */}
              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 mr-1 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 font-bold text-xs transition-all shadow-2xs hover:scale-102 cursor-pointer shrink-0"
                title={isHi ? 'बोलकर बताएं (Voice Search)' : 'Speak your problem'}
              >
                <Mic className="w-4 h-4 text-amber-600 animate-pulse" />
                <span className="hidden md:inline">{isHi ? 'बोलकर बताएं' : 'Speak'}</span>
              </button>
            </div>

            {/* Quick State Selector in Search Input */}
            <div className="sm:border-l border-slate-200 flex items-center px-2 py-1 sm:py-0">
              <div className="flex items-center gap-1.5 w-full">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <select
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                  }}
                  className="bg-transparent text-slate-700 text-xs sm:text-sm font-bold py-2 pr-4 focus:outline-none cursor-pointer truncate max-w-[120px] sm:max-w-[150px]"
                >
                  <option value="ALL">{t.allIndia}</option>
                  {INDIAN_STATES_AND_UTS.map((st) => (
                    <option key={st.id} value={st.nameEn}>
                      {language === 'hi' ? st.nameHi : st.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Submit Button as requested in Section 4: "मुझे सरकारी मदद चाहिए" */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 sm:mt-0 flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-sm sm:text-base rounded-2xl transition-all shadow-md active:scale-98 disabled:opacity-75 cursor-pointer shrink-0"
            >
              {isLoading ? (
                <span className="inline-block w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <span>{isHi ? 'मुझे सरकारी मदद चाहिए' : 'Find Government Help'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Filter toggle bar */}
          <div className="flex items-center justify-between text-xs text-slate-300 mt-2.5 px-2">
            <span className="text-[11px] sm:text-xs text-slate-300 font-medium">
              {isHi ? '✓ हिंदी, इंग्लिश व हिंग्लिश में कोई भी समस्या पूछें' : '✓ Ask any query in Hindi, English or Hinglish'}
            </span>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer text-amber-300 font-semibold"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>{showFilters ? 'फिल्टर छुपाएं' : 'श्रेणी अनुसार फिल्टर'}</span>
              {selectedCategory !== 'all' && (
                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
              )}
            </button>
          </div>

          {/* Category Dropdown if opened */}
          {showFilters && (
            <div className="mt-3 p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-left text-xs flex flex-wrap gap-2 animate-in fade-in">
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); onSearch(searchQuery); }}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {t.allCategories}
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => { setSelectedCategory(cat.id); onSearch(searchQuery); }}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {language === 'hi' ? cat.nameHi : cat.nameEn}
                </button>
              ))}
            </div>
          )}
        </form>

        {/* Quick Access Sections as specified in Section 4 */}
        <div className="pt-2">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab?.('locker')}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex flex-col items-center justify-center gap-1 group cursor-pointer"
            >
              <FolderLock className="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-center leading-tight">{isHi ? 'मेरे दस्तावेज़' : 'My Documents'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab?.('saved')}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex flex-col items-center justify-center gap-1 group cursor-pointer"
            >
              <Bookmark className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-center leading-tight">{isHi ? 'सेव योजनाएँ' : 'Saved Schemes'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab?.('applications')}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex flex-col items-center justify-center gap-1 group cursor-pointer"
            >
              <ClipboardCheck className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-center leading-tight">{isHi ? 'मेरे आवेदन' : 'Applications'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab?.('family')}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex flex-col items-center justify-center gap-1 group cursor-pointer"
            >
              <Users className="w-5 h-5 text-pink-400 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-center leading-tight">{isHi ? 'मेरा परिवार' : 'My Family'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab?.('centers')}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex flex-col items-center justify-center gap-1 group cursor-pointer"
            >
              <Building2 className="w-5 h-5 text-teal-300 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-center leading-tight">{isHi ? 'नजदीकी केंद्र' : 'Help Centers'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab?.('helplines')}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all flex flex-col items-center justify-center gap-1 group cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
              <span className="text-[11px] font-bold text-center leading-tight">{isHi ? 'हेल्पलाइन' : 'Helplines'}</span>
            </button>
          </div>
        </div>

        {/* Problem-Based Search Quick Examples */}
        <div className="pt-2 text-left">
          <p className="text-xs text-amber-300 mb-2 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{isHi ? 'समस्या के अनुसार खोजें (योजना का नाम जाने बिना सीधे अपनी समस्या बताएं):' : 'Search by citizen problem (No need to know official scheme name):'}</span>
          </p>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {problemExamples.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleChipClick(item.query)}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-slate-100 hover:text-white transition-all cursor-pointer shadow-2xs hover:scale-102"
              >
                <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-400/20 px-1.5 py-0.5 rounded-full group-hover:bg-amber-400/30">
                  {item.tag}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Voice Search Modal */}
        <VoiceSearchModal
          isOpen={voiceModalOpen}
          onClose={() => setVoiceModalOpen(false)}
          onTranscript={(spokenText) => {
            setSearchQuery(spokenText);
            onSearch(spokenText);
          }}
        />

      </div>
    </div>
  );
};
