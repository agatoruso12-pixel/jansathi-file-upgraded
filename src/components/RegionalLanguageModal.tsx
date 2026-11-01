import React from 'react';
import { X, Globe2, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { Language } from '../types';

interface RegionalLanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LanguageOption {
  code: string;
  nameNative: string;
  nameEn: string;
  status: 'active' | 'in_development';
  script: string;
}

const REGIONAL_LANGUAGES: LanguageOption[] = [
  { code: 'hi', nameNative: 'हिंदी', nameEn: 'Hindi', status: 'active', script: 'देवनागरी' },
  { code: 'en', nameNative: 'English', nameEn: 'English', status: 'active', script: 'Latin' },
  { code: 'bn', nameNative: 'বাংলা', nameEn: 'Bengali', status: 'in_development', script: 'বাংলা' },
  { code: 'mr', nameNative: 'मराठी', nameEn: 'Marathi', status: 'in_development', script: 'देवनागरी' },
  { code: 'te', nameNative: 'తెలుగు', nameEn: 'Telugu', status: 'in_development', script: 'తెలుగు' },
  { code: 'ta', nameNative: 'தமிழ்', nameEn: 'Tamil', status: 'in_development', script: 'தமிழ்' },
  { code: 'gu', nameNative: 'ગુજરાતી', nameEn: 'Gujarati', status: 'in_development', script: 'ગુજરાતી' },
  { code: 'pa', nameNative: 'ਪੰਜਾਬੀ', nameEn: 'Punjabi', status: 'in_development', script: 'ਗੁਰਮੁਖੀ' },
  { code: 'kn', nameNative: 'ಕನ್ನಡ', nameEn: 'Kannada', status: 'in_development', script: 'ಕನ್ನಡ' },
  { code: 'ml', nameNative: 'മലയാളം', nameEn: 'Malayalam', status: 'in_development', script: 'മലയാളം' },
  { code: 'or', nameNative: 'ଓଡ଼ିଆ', nameEn: 'Odia', status: 'in_development', script: 'ଓଡ଼ିଆ' },
  { code: 'as', nameNative: 'অসমীয়া', nameEn: 'Assamese', status: 'in_development', script: 'অসমীয়া' },
  { code: 'ur', nameNative: 'اردو', nameEn: 'Urdu', status: 'in_development', script: 'عربی/فارسی' }
];

export const RegionalLanguageModal: React.FC<RegionalLanguageModalProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage, t } = useTranslation();

  if (!isOpen) return null;

  const isHi = language === 'hi';

  const handleSelectLanguage = (code: string, status: string) => {
    if (status === 'active') {
      setLanguage(code as Language);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-[#0B2545] to-[#002B49] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amber-300">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base font-serif">
                {isHi ? 'भाषा चुनें (Select Language)' : 'Select Your Preferred Language'}
              </h3>
              <p className="text-xs text-slate-300">
                {isHi ? 'सत्यापित बहुभाषी नागरिक सहायता' : 'Verified Multilingual Public Assistance'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              {isHi
                ? 'गुणवत्ता व सत्यता सुनिश्चित करने के लिए वर्तमान में हिंदी एवं अंग्रेजी पूर्णतः सत्यापित हैं। अन्य क्षेत्रीय भाषाएं शीघ्र उपलब्ध होंगी।'
                : 'Hindi and English are currently fully audited for 100% legal terminology accuracy. Other regional translations are undergoing verification.'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto p-1">
            {REGIONAL_LANGUAGES.map(lang => {
              const isSelected = language === lang.code;
              const isActive = lang.status === 'active';

              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelectLanguage(lang.code, lang.status)}
                  disabled={!isActive}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-md ring-2 ring-amber-400'
                      : isActive
                        ? 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50 cursor-pointer'
                        : 'bg-slate-50 text-slate-400 border-slate-200 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <span className="text-lg font-bold block">
                      {lang.nameNative}
                    </span>
                    <span className={`text-xs block ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                      {lang.nameEn}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className={`${isSelected ? 'text-amber-300' : 'text-slate-500'}`}>
                      {lang.script}
                    </span>
                    {isActive ? (
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">
                        सत्यापित
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[10px]">
                        शीघ्र
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
