import React, { useState } from 'react';
import { X, Search, MapPin, ExternalLink, Check, ShieldCheck } from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { INDIAN_STATES_AND_UTS, StateInfo } from '../data/statesAndCategories';

interface StateDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedState: string;
  onSelectState: (stateName: string) => void;
}

export const StateDirectoryModal: React.FC<StateDirectoryModalProps> = ({
  isOpen,
  onClose,
  selectedState,
  onSelectState
}) => {
  const { language, t } = useTranslation();
  const [filterQuery, setFilterQuery] = useState('');
  const [tab, setTab] = useState<'all' | 'state' | 'ut'>('all');

  if (!isOpen) return null;

  const filteredList = INDIAN_STATES_AND_UTS.filter(item => {
    const matchesTab = tab === 'all' || item.type === tab;
    const query = filterQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      item.nameEn.toLowerCase().includes(query) || 
      item.nameHi.includes(query) ||
      item.portalName.toLowerCase().includes(query);
    return matchesTab && matchesSearch;
  });

  const handleSelect = (stateName: string) => {
    onSelectState(stateName);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-[#0B2545] text-white p-5 sm:p-6 shrink-0 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-xs font-semibold mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.navStates}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-serif">
              {language === 'hi' ? 'सभी 28 राज्य एवं 8 केंद्र शासित प्रदेश' : 'All 28 States & 8 Union Territories'}
            </h3>
            <p className="text-xs text-slate-300">
              {language === 'hi' 
                ? 'अपने राज्य का चयन करें या सीधे राज्य के अधिकृत ई-डिस्ट्रिक्ट पोर्टल पर जाएं' 
                : 'Select your state or explore official state citizen portals'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={language === 'hi' ? 'राज्य या पोर्टल का नाम खोजें...' : 'Search state or portal...'}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => setTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                tab === 'all' ? 'bg-[#0B2545] text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              सभी (36)
            </button>
            <button
              onClick={() => setTab('state')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                tab === 'state' ? 'bg-[#0B2545] text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              राज्य (28)
            </button>
            <button
              onClick={() => setTab('ut')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                tab === 'ut' ? 'bg-[#0B2545] text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              केंद्र शासित (8)
            </button>
          </div>
        </div>

        {/* State Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          
          {/* Option for All-India / National */}
          <div 
            onClick={() => handleSelect('ALL')}
            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              selectedState === 'ALL'
                ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500'
                : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
            }`}
          >
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wide block">
                संपूर्ण भारत
              </span>
              <h4 className="font-bold text-sm text-slate-900">
                {t.allIndia}
              </h4>
              <p className="text-[11px] text-slate-500">सभी केंद्रीय एवं राज्य सेवाएं</p>
            </div>
            {selectedState === 'ALL' && (
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <Check className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {filteredList.map((st) => {
            const isSelected = selectedState.toLowerCase() === st.nameEn.toLowerCase();

            return (
              <div
                key={st.id}
                className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {st.type === 'state' ? 'राज्य (State)' : 'UT'}
                    </span>
                    <button
                      onClick={() => handleSelect(st.nameEn)}
                      className="text-[11px] font-bold text-blue-700 hover:underline cursor-pointer"
                    >
                      {isSelected ? 'चयनित' : 'चुनें'}
                    </button>
                  </div>
                  <h4 
                    onClick={() => handleSelect(st.nameEn)}
                    className="font-bold text-sm text-slate-900 cursor-pointer hover:text-blue-900"
                  >
                    {language === 'hi' ? st.nameHi : st.nameEn}
                  </h4>
                  <p className="text-[11px] text-slate-500">{st.nameEn}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-600 truncate max-w-[140px]">
                    {st.portalName}
                  </span>
                  <a
                    href={st.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-slate-400 hover:text-amber-600 transition-colors"
                    title={`${st.portalName} आधिकारिक पोर्टल खोलें`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>सभी 36 राज्य एवं केंद्र शासित प्रदेशों के आधिकारिक ई-डिस्ट्रिक्ट पोर्टल लिंक</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100"
          >
            {t.closeBtn}
          </button>
        </div>

      </div>
    </div>
  );
};
