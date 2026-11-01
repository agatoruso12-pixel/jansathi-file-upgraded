import React, { useState } from 'react';
import { 
  Bookmark, 
  FileCheck2, 
  Settings, 
  Trash2, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  User as UserIcon,
  CheckCircle2,
  LogIn
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { User } from '../lib/firebase';
import { GovernmentService, SearchResultItem } from '../types';
import { INDIAN_STATES_AND_UTS } from '../data/statesAndCategories';

interface UserDashboardProps {
  currentUser: User | null;
  savedServices: GovernmentService[];
  onRemoveSavedService: (serviceId: string) => void;
  onOpenAiExplain: (service: SearchResultItem) => void;
  onNavigateHome: () => void;
  selectedState: string;
  setSelectedState: (state: string) => void;
  onOpenAuthModal: () => void;
  subView?: 'saved' | 'profile' | 'settings';
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  currentUser,
  savedServices,
  onRemoveSavedService,
  onOpenAiExplain,
  onNavigateHome,
  selectedState,
  setSelectedState,
  onOpenAuthModal,
  subView = 'saved'
}) => {
  const { language, setLanguage, t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'saved' | 'profile' | 'settings'>(subView);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState(false);

  // Sync if subView changes externally
  React.useEffect(() => {
    if (subView) {
      setActiveTab(subView);
    }
  }, [subView]);

  const handleSavePreferences = () => {
    setSavedSuccessMsg(true);
    setTimeout(() => setSavedSuccessMsg(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-in fade-in">
      
      {/* Citizen Profile Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 rounded-2xl bg-[#0B2545] text-amber-300 flex items-center justify-center font-bold text-2xl shadow-md shrink-0">
            {currentUser?.photoURL ? (
              <img 
                src={currentUser.photoURL} 
                alt="Profile" 
                className="w-full h-full rounded-2xl object-cover" 
              />
            ) : (
              <UserIcon className="w-8 h-8 text-amber-400" />
            )}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
              {currentUser?.displayName || (currentUser ? currentUser.email?.split('@')[0] : t.guestUser)}
            </h2>
            <p className="text-xs text-slate-500">
              {currentUser?.email || 'अतिथि नागरिक (Guest Session) — सभी खोज व सुविधाएं खुली हैं'}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3 text-blue-600" />
                {selectedState === 'ALL' ? t.allIndia : selectedState}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                <Bookmark className="w-3 h-3 text-emerald-600" />
                {savedServices.length} {language === 'hi' ? 'सहेजी गई योजनाएं' : 'Saved Schemes'}
              </span>
            </div>
          </div>
        </div>

        {!currentUser && (
          <button
            onClick={onOpenAuthModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2545] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-slate-800 transition-all shrink-0 cursor-pointer"
          >
            <LogIn className="w-4 h-4 text-amber-300" />
            <span>Google से सुरक्षित सिंक करें</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('saved')}
          className={`py-3 px-6 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'saved'
              ? 'border-[#0B2545] text-[#0B2545]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>{t.savedServicesTab}</span>
          <span className="ml-1 bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded-full">
            {savedServices.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`py-3 px-6 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'profile'
              ? 'border-[#0B2545] text-[#0B2545]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span>{t.navProfile}</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`py-3 px-6 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'settings'
              ? 'border-[#0B2545] text-[#0B2545]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>{t.navSettings}</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          {savedServices.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center mx-auto">
                <Bookmark className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{t.noSavedServices}</h3>
              <button
                onClick={onNavigateHome}
                className="px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-xs sm:text-sm font-bold hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
              >
                {t.browseServicesBtn}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedServices.map((service) => (
                <div 
                  key={service.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                        {service.sourceDomain}
                      </span>
                      <button
                        onClick={() => onRemoveSavedService(service.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 transition-colors rounded-lg hover:bg-rose-50"
                        title="हटाएं"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="font-bold text-base text-slate-900 leading-snug">
                      {language === 'hi' ? service.titleHi : service.titleEn}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {language === 'hi' ? service.shortDescHi : service.shortDescEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onOpenAiExplain({
                        id: service.id,
                        title: service.titleHi,
                        originalTitle: service.titleEn,
                        description: service.shortDescHi,
                        url: service.officialUrl,
                        domain: service.sourceDomain,
                        sourceType: service.sourceType,
                        isOfficialGov: true,
                        category: service.category
                      })}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{t.btnExplainAi}</span>
                    </button>

                    <a
                      href={service.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-blue-800"
                    >
                      <span>{t.btnVisitOfficialPortal}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs max-w-2xl space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <UserIcon className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t.navProfile}</h3>
              <p className="text-xs text-slate-500">{language === 'hi' ? 'नागरिक खाता एवं राज्य चयन' : 'Citizen Account and State Selection'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                {language === 'hi' ? 'नाम' : 'Full Name'}
              </label>
              <input
                type="text"
                disabled
                value={currentUser?.displayName || (language === 'hi' ? 'अतिथि नागरिक' : 'Guest Citizen')}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                {language === 'hi' ? 'ईमेल' : 'Email'}
              </label>
              <input
                type="text"
                disabled
                value={currentUser?.email || (language === 'hi' ? 'लॉगिन नहीं है (अतिथि सत्र)' : 'Not Signed In')}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                {t.profileStateSetting}
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-600"
              >
                <option value="ALL">{t.allIndia}</option>
                {INDIAN_STATES_AND_UTS.map((st) => (
                  <option key={st.id} value={st.nameEn}>
                    {language === 'hi' ? st.nameHi : st.nameEn} ({st.portalName})
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={handleSavePreferences}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                {t.savePreferencesBtn}
              </button>
              {savedSuccessMsg && (
                <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {t.preferencesSavedSuccess}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs max-w-2xl space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <Settings className="w-6 h-6 text-slate-700" />
            <div>
              <h3 className="text-lg font-bold text-slate-900">{t.navSettings}</h3>
              <p className="text-xs text-slate-500">{language === 'hi' ? 'भाषा एवं गोपनीयता प्राथमिकताएं' : 'Language and Privacy Preferences'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                {t.profileLangSetting}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`p-3 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                    language === 'hi'
                      ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  हिंदी (Default)
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`p-3 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{language === 'hi' ? 'सुरक्षा एवं गोपनीयता' : 'Security & Privacy'}</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.lockerSecurityNotice}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={handleSavePreferences}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                {t.savePreferencesBtn}
              </button>
              {savedSuccessMsg && (
                <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {t.preferencesSavedSuccess}
                </span>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
