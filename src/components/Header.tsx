import React, { useState } from 'react';
import { 
  Building2, 
  Globe2, 
  MapPin, 
  Bookmark, 
  LogIn, 
  LogOut, 
  ShieldCheck, 
  Menu, 
  X,
  User as UserIcon,
  Sparkles,
  CheckCircle2,
  FolderLock,
  ClipboardCheck,
  Settings,
  Compass,
  HelpCircle,
  BookOpen,
  Users,
  PhoneCall,
  FileText
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { User, loginWithGoogle, logoutUser } from '../lib/firebase';
import { INDIAN_STATES_AND_UTS } from '../data/statesAndCategories';
import { NotificationCenter } from './NotificationCenter';
import { LockerDocument } from '../types';
import { RegionalLanguageModal } from './RegionalLanguageModal';

interface HeaderProps {
  currentUser: User | null;
  savedCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedState: string;
  setSelectedState: (state: string) => void;
  onOpenStateModal: () => void;
  onOpenAuthModal: () => void;
  documents?: LockerDocument[];
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  savedCount,
  activeTab,
  setActiveTab,
  selectedState,
  setSelectedState,
  onOpenStateModal,
  onOpenAuthModal,
  documents = [],
}) => {
  const { language, setLanguage, t, simpleMode, toggleSimpleMode } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langModalOpen, setLangModalOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'hi' ? 'en' : 'hi');
  };

  const isAdmin = currentUser?.email === 'agatoruso5@gmail.com' || currentUser?.email === 'agatoruso12@gmail.com';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Tricolor top strip */}
      <div className="h-1.5 w-full flex">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      {/* Free Public Service banner */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 font-medium border-b border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide">
              <CheckCircle2 className="w-3 h-3 text-amber-400" />
              100% FREE
            </span>
            <span>{t.freeServiceNotice}</span>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
            {/* Simple Language Mode Header Switch */}
            <button
              type="button"
              onClick={toggleSimpleMode}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                simpleMode 
                  ? 'bg-amber-400 text-slate-950 shadow-xs' 
                  : 'bg-white/10 hover:bg-white/20 text-slate-300'
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>{simpleMode ? 'सरल भाषा मोड चालू' : 'सरल भाषा मोड'}</span>
            </button>

            <span className="hidden sm:inline">हेल्पलाइन: 155261 (किसान) | 14555 (आयुष्मान)</span>
            
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              .gov.in Verified
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Platform Name */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#002B49] flex items-center justify-center text-white shadow-md shadow-slate-900/10 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 font-serif">
                  JANSAATHI
                </span>
                <span className="text-sm sm:text-base font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                  जनसाथी
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate max-w-[180px] sm:max-w-md">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden 2xl:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'home'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {t.navHome}
            </button>

            <button
              onClick={() => setActiveTab('services')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'services'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {t.navServices}
            </button>

            {/* Personalized Service Discovery ("आपके लिए सरकारी योजनाएँ") */}
            <button
              onClick={() => setActiveTab('discovery')}
              className={`px-3 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'discovery'
                  ? 'text-indigo-950 bg-indigo-100/90 shadow-2xs font-extrabold ring-1 ring-indigo-300'
                  : 'text-indigo-800 bg-indigo-50/60 hover:bg-indigo-100/80'
              }`}
            >
              <Compass className="w-4 h-4 text-indigo-600" />
              <span>{t.navDiscovery}</span>
            </button>

            {/* My Family Profiles (मेरा परिवार) */}
            <button
              onClick={() => setActiveTab('family')}
              className={`px-3 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'family'
                  ? 'text-pink-950 bg-pink-100/90 shadow-2xs font-extrabold ring-1 ring-pink-300'
                  : 'text-pink-800 bg-pink-50/60 hover:bg-pink-100/80'
              }`}
            >
              <Users className="w-4 h-4 text-pink-600" />
              <span>{t.navFamily}</span>
            </button>

            {/* Form Assistant */}
            <button
              onClick={() => setActiveTab('form_assistant')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'form_assistant'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.navFormAssistant}</span>
            </button>

            {/* Nearby Centers */}
            <button
              onClick={() => setActiveTab('centers')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'centers'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-teal-600" />
              <span>{t.navCenters}</span>
            </button>

            {/* Helplines */}
            <button
              onClick={() => setActiveTab('helplines')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'helplines'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5 text-rose-600" />
              <span>{t.navHelpline}</span>
            </button>

            {/* My Digital Documents (मेरा डिजिटल दस्तावेज़) */}
            <button
              onClick={() => setActiveTab('locker')}
              className={`px-3 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'locker'
                  ? 'text-amber-900 bg-amber-100/90 shadow-2xs font-extrabold ring-1 ring-amber-300'
                  : 'text-amber-800 bg-amber-50/60 hover:bg-amber-100/80'
              }`}
            >
              <FolderLock className="w-4 h-4 text-amber-600" />
              <span>{t.navLocker}</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'saved'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.navSavedServices}</span>
              {savedCount > 0 && (
                <span className="bg-amber-500 text-white text-[11px] px-1.5 py-0.2 rounded-full font-bold">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('applications')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'applications'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>{t.navApplications}</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                  activeTab === 'admin'
                    ? 'text-purple-700 bg-purple-50 font-bold'
                    : 'text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.navAdmin}</span>
              </button>
            )}
          </nav>

          {/* Action buttons (Notification Center, Language Switch, State & Auth) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* State Badge button */}
            <button
              onClick={onOpenStateModal}
              className="hidden lg:flex px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors items-center gap-1"
              title={selectedState === 'ALL' ? t.allIndia : selectedState}
            >
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span className="max-w-[90px] truncate">{selectedState === 'ALL' ? t.allIndia : selectedState}</span>
            </button>

            {/* Notification Center */}
            <NotificationCenter
              documents={documents || []}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />

            {/* Language Switch Button with Modal Trigger */}
            <div className="flex items-center">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-l-lg border border-r-0 border-slate-300 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 transition-all cursor-pointer"
                title="हिंदी / English बदलें"
              >
                <Globe2 className="w-3.5 h-3.5 text-[#FF9933]" />
                <span>{t.switchLang}</span>
              </button>
              <button
                type="button"
                onClick={() => setLangModalOpen(true)}
                className="px-2 py-1.5 rounded-r-lg border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                title="क्षेत्रीय भाषाएं (12+ Languages)"
              >
                ▼
              </button>
            </div>

            {/* Auth Button */}
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setActiveTab('profile')}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  {currentUser.photoURL ? (
                    <img 
                      src={currentUser.photoURL} 
                      alt={currentUser.displayName || 'User'} 
                      className="w-6 h-6 rounded-full border border-slate-300 object-cover" 
                    />
                  ) : (
                    <UserIcon className="w-4 h-4 text-slate-600" />
                  )}
                  <span className="max-w-[80px] sm:max-w-[100px] truncate hidden md:inline font-semibold">
                    {currentUser.displayName || currentUser.email?.split('@')[0]}
                  </span>
                </button>
                <button
                  onClick={logoutUser}
                  className="p-1.5 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  title={t.logoutBtn}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2545] hover:bg-[#133763] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all hover:shadow-md cursor-pointer shrink-0"
              >
                <LogIn className="w-4 h-4 text-amber-300" />
                <span>{t.loginBtn}</span>
              </button>
            )}

            {/* Mobile menu hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="2xl:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="2xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 space-y-1.5 shadow-lg max-h-[80vh] overflow-y-auto">
          <button
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold ${
              activeTab === 'home' ? 'bg-blue-50 text-blue-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            {t.navHome}
          </button>
          <button
            onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold ${
              activeTab === 'services' ? 'bg-blue-50 text-blue-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            {t.navServices}
          </button>
          <button
            onClick={() => { setActiveTab('discovery'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              activeTab === 'discovery' ? 'bg-indigo-50 text-indigo-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Compass className="w-4 h-4 text-indigo-600" />
            <span>{t.navDiscovery}</span>
          </button>
          <button
            onClick={() => { setActiveTab('family'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              activeTab === 'family' ? 'bg-pink-50 text-pink-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4 text-pink-600" />
            <span>{t.navFamily}</span>
          </button>
          <button
            onClick={() => { setActiveTab('form_assistant'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              activeTab === 'form_assistant' ? 'bg-blue-50 text-blue-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <FileText className="w-4 h-4 text-blue-600" />
            <span>{t.navFormAssistant}</span>
          </button>
          <button
            onClick={() => { setActiveTab('centers'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              activeTab === 'centers' ? 'bg-teal-50 text-teal-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Building2 className="w-4 h-4 text-teal-600" />
            <span>{t.navCenters}</span>
          </button>
          <button
            onClick={() => { setActiveTab('helplines'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              activeTab === 'helplines' ? 'bg-rose-50 text-rose-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <PhoneCall className="w-4 h-4 text-rose-600" />
            <span>{t.navHelpline}</span>
          </button>
          <button
            onClick={() => { setActiveTab('locker'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold flex items-center justify-between ${
              activeTab === 'locker' ? 'bg-amber-100 text-amber-950 ring-1 ring-amber-300' : 'bg-amber-50/70 text-amber-900 hover:bg-amber-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <FolderLock className="w-4 h-4 text-amber-600" />
              <span>{t.navLocker}</span>
            </div>
            <span className="text-[10px] bg-amber-500 text-slate-950 font-black px-1.5 py-0.5 rounded">NEW</span>
          </button>
          <button
            onClick={() => { setActiveTab('saved'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center justify-between ${
              activeTab === 'saved' ? 'bg-blue-50 text-blue-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-blue-600" />
              <span>{t.navSavedServices}</span>
            </div>
            {savedCount > 0 && (
              <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {savedCount}
              </span>
            )}
          </button>
          <button
            onClick={() => { setActiveTab('applications'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              activeTab === 'applications' ? 'bg-blue-50 text-blue-900 font-bold' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <ClipboardCheck className="w-4 h-4 text-indigo-600" />
            <span>{t.navApplications}</span>
          </button>
          <button
            onClick={() => { onOpenStateModal(); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-amber-900 bg-amber-50/70 flex items-center justify-between"
          >
            <span>{t.selectedState} {selectedState === 'ALL' ? t.allIndia : selectedState}</span>
            <MapPin className="w-4 h-4 text-amber-600" />
          </button>
          {isAdmin && (
            <button
              onClick={() => { setActiveTab('admin'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-purple-700 bg-purple-50 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>{t.navAdmin}</span>
            </button>
          )}
        </div>
      )}

      {/* Regional Language Modal */}
      <RegionalLanguageModal
        isOpen={langModalOpen}
        onClose={() => setLangModalOpen(false)}
      />
    </header>
  );
};
