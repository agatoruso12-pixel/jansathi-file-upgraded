import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  MapPin, 
  User, 
  CheckCircle2, 
  ExternalLink, 
  Bookmark, 
  Check, 
  Filter, 
  HelpCircle, 
  ShieldCheck, 
  ArrowRight,
  RefreshCw,
  Users,
  Briefcase,
  GraduationCap,
  Heart,
  Landmark,
  Home
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { VERIFIED_GOVERNMENT_CATALOGUE } from '../data/verifiedCatalogue';
import { INDIAN_STATES_AND_UTS } from '../data/statesAndCategories';
import { GovernmentService, SearchResultItem } from '../types';

interface PersonalizedDiscoveryProps {
  selectedState: string;
  setSelectedState: (state: string) => void;
  savedServiceIds: Set<string>;
  onToggleSaveService: (service: SearchResultItem) => void;
  onOpenAiExplain: (service: SearchResultItem) => void;
}

export const PersonalizedDiscovery: React.FC<PersonalizedDiscoveryProps> = ({
  selectedState,
  setSelectedState,
  savedServiceIds,
  onToggleSaveService,
  onOpenAiExplain
}) => {
  const { language, t } = useTranslation();

  // Citizen preference filter state
  const [persona, setPersona] = useState<string>('all');
  const [ageGroup, setAgeGroup] = useState<string>('all');
  const [gender, setGender] = useState<string>('all');
  const [incomeBracket, setIncomeBracket] = useState<string>('all');
  const [ownsLand, setOwnsLand] = useState<boolean | null>(null);
  const [isBpl, setIsBpl] = useState<boolean | null>(null);

  const isHi = language === 'hi';

  const PERSONA_OPTIONS = [
    { id: 'all', labelHi: 'सभी नागरिक', labelEn: 'All Citizens', icon: Users },
    { id: 'girl_child', labelHi: 'बेटी / बालिका / महिला', labelEn: 'Daughter / Girl / Woman', icon: Heart },
    { id: 'farmer', labelHi: 'किसान / काश्तकार', labelEn: 'Farmer / Cultivator', icon: Landmark },
    { id: 'student', labelHi: 'छात्र / युवा', labelEn: 'Student / Youth', icon: GraduationCap },
    { id: 'senior', labelHi: 'वरिष्ठ नागरिक (60+)', labelEn: 'Senior Citizen (60+)', icon: User },
    { id: 'shramik', labelHi: 'श्रमिक / असंगठित मजदूर', labelEn: 'Labourer / Worker', icon: Briefcase },
    { id: 'business', labelHi: 'दुकानदार / छोटा व्यापारी', labelEn: 'Shopkeeper / Business', icon: Briefcase },
    { id: 'divyang', labelHi: 'दिव्यांगजन', labelEn: 'Person with Disability', icon: HelpCircle }
  ];

  // Matched schemes calculation
  const matchedSchemes = useMemo(() => {
    return VERIFIED_GOVERNMENT_CATALOGUE.filter(scheme => {
      if (!scheme.isPublished) return false;

      // State check
      if (selectedState !== 'ALL' && selectedState !== 'All India') {
        const isApplicable = scheme.applicableStates.includes('ALL') ||
                             scheme.applicableStates.some(st => st.toLowerCase() === selectedState.toLowerCase());
        if (!isApplicable) return false;
      }

      // Persona matching
      if (persona === 'girl_child') {
        const isGirlScheme = scheme.id === 'sukanya-samriddhi' || 
                             scheme.id === 'beti-bachao-beti-padhao' ||
                             scheme.id === 'up-kanya-sumangala' ||
                             scheme.id === 'pragati-scholarship-girls' ||
                             scheme.category === 'women_child';
        if (!isGirlScheme && scheme.id !== 'national-scholarship-portal' && scheme.id !== 'ayushman-bharat-pmjay') {
          return false;
        }
      } else if (persona === 'farmer') {
        const isFarmerScheme = scheme.category === 'agriculture' || 
                               scheme.id === 'pm-kisan' || 
                               scheme.id === 'pm-fasal-bima' || 
                               scheme.id === 'kisan-credit-card' || 
                               scheme.id === 'up-bhulekh-khatauni';
        if (!isFarmerScheme) return false;
      } else if (persona === 'student') {
        const isStudentScheme = scheme.category === 'education' || 
                                scheme.id === 'national-scholarship-portal' || 
                                scheme.id === 'up-scholarship-portal' || 
                                scheme.id === 'pragati-scholarship-girls';
        if (!isStudentScheme) return false;
      } else if (persona === 'senior') {
        const isSeniorScheme = scheme.category === 'pension' || 
                               scheme.id === 'ignoaps-old-age-pension' || 
                               scheme.id === 'atal-pension-yojana' || 
                               scheme.id === 'ayushman-bharat-pmjay';
        if (!isSeniorScheme) return false;
      } else if (persona === 'shramik') {
        const isWorkerScheme = scheme.id === 'eshram-card' || 
                               scheme.id === 'pm-vishwakarma' || 
                               scheme.category === 'employment' || 
                               scheme.id === 'ration-card-onorc';
        if (!isWorkerScheme) return false;
      } else if (persona === 'business') {
        const isBizScheme = scheme.id === 'udyam-registration' || 
                            scheme.id === 'pm-mudra-yojana' || 
                            scheme.category === 'business';
        if (!isBizScheme) return false;
      } else if (persona === 'divyang') {
        const isDivyangScheme = scheme.id === 'swavlamban-udid-divyang' || 
                                scheme.id === 'ayushman-bharat-pmjay' || 
                                scheme.category === 'disability';
        if (!isDivyangScheme) return false;
      }

      // Land ownership specific check
      if (ownsLand === false && (scheme.id === 'pm-kisan' || scheme.id === 'kisan-credit-card')) {
        return false;
      }

      // Gender check
      if (gender === 'male' && (scheme.id === 'sukanya-samriddhi' || scheme.id === 'up-kanya-sumangala' || scheme.id === 'pragati-scholarship-girls' || scheme.id === 'ignwps-widow-pension')) {
        return false;
      }

      return true;
    });
  }, [selectedState, persona, ageGroup, gender, incomeBracket, ownsLand, isBpl]);

  const resetFilters = () => {
    setPersona('all');
    setAgeGroup('all');
    setGender('all');
    setIncomeBracket('all');
    setOwnsLand(null);
    setIsBpl(null);
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="bg-gradient-to-br from-[#0B2545] via-[#133E68] to-[#002B49] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden mb-8">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold mb-3 border border-amber-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{isHi ? 'व्यक्तिगत योजना खोज' : 'Personalized Scheme Discovery'}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-serif tracking-tight text-white">
              {isHi ? 'आपके लिए सरकारी योजनाएँ' : 'Government Schemes Tailored for You'}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 mt-2 leading-relaxed">
              {isHi
                ? 'अपनी श्रेणी, आयु व राज्य का चयन करें और अपने परिवार के लिए सर्वाधिक उपयुक्त कल्याणकारी योजनाओं की सटीक जानकारी प्राप्त करें।'
                : 'Select your persona, age and state to discover the most relevant welfare schemes and entitlements for you and your family.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-slate-300">
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {isHi ? 'शून्य गोपनीय डेटा संग्रह (No PII Required)' : 'Zero Personal Data Stored'}
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                {isHi ? '100% सत्यापित आधिकारिक पोर्टल' : '100% Verified Official Portals'}
              </span>
            </div>
          </div>
        </div>

        {/* Discovery Filter Controls */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs mb-8">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-bold text-slate-900 font-serif">
                {isHi ? 'अपनी प्राथमिकताएं चुनें' : 'Choose Your Profile Criteria'}
              </h2>
            </div>
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-slate-500 hover:text-amber-700 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{isHi ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. State Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>{isHi ? 'राज्य / केंद्र शासित प्रदेश:' : 'State / Union Territory:'}</span>
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500 outline-hidden"
              >
                <option value="ALL">{isHi ? 'संपूर्ण भारत (All India Central Schemes)' : 'All India'}</option>
                <option value="Uttar Pradesh">उत्तर प्रदेश (Uttar Pradesh)</option>
                {INDIAN_STATES_AND_UTS.map(st => (
                  <option key={st.id} value={st.nameEn}>
                    {isHi ? st.nameHi : st.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Gender Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {isHi ? 'लिंग (Gender):' : 'Gender:'}
              </label>
              <div className="flex gap-2">
                {[
                  { id: 'all', labelHi: 'सभी', labelEn: 'All' },
                  { id: 'female', labelHi: 'महिला / बालिका', labelEn: 'Female' },
                  { id: 'male', labelHi: 'पुरुष', labelEn: 'Male' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setGender(opt.id)}
                    className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      gender === opt.id
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {isHi ? opt.labelHi : opt.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Age Group */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {isHi ? 'आयु वर्ग (Age Group):' : 'Age Group:'}
              </label>
              <select
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500 outline-hidden"
              >
                <option value="all">{isHi ? 'सभी आयु वर्ग' : 'All Age Groups'}</option>
                <option value="child">{isHi ? '0 - 18 वर्ष (बच्चे / बालिकाएं)' : '0 - 18 Years (Children/Girls)'}</option>
                <option value="youth">{isHi ? '18 - 35 वर्ष (युवा / छात्र / कामगार)' : '18 - 35 Years (Youth/Students)'}</option>
                <option value="adult">{isHi ? '36 - 59 वर्ष (प्रौढ़ / परिवार प्रमुख)' : '36 - 59 Years (Adults)'}</option>
                <option value="senior">{isHi ? '60+ वर्ष (वरिष्ठ नागरिक)' : '60+ Years (Senior Citizens)'}</option>
              </select>
            </div>
          </div>

          {/* Persona Card Grid */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-700 mb-3">
              {isHi ? 'आपकी प्रमुख श्रेणी या पेशा (Beneficiary Persona):' : 'Your Primary Category or Persona:'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PERSONA_OPTIONS.map(opt => {
                const IconComponent = opt.icon;
                const isSelected = persona === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setPersona(opt.id)}
                    className={`p-3 rounded-2xl border text-left flex flex-col gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-400 text-amber-950 shadow-xs'
                        : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <IconComponent className={`w-5 h-5 ${isSelected ? 'text-amber-600' : 'text-slate-500'}`} />
                    <span className="text-xs font-bold leading-tight">
                      {isHi ? opt.labelHi : opt.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Overview & Schemes Grid */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold font-serif text-slate-900">
              {isHi ? 'आपके लिए उपयुक्त योजनाएं' : 'Matched Schemes for You'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isHi 
                ? `कुल ${matchedSchemes.length} सत्यापित सरकारी योजनाएं खोजी गईं`
                : `Found ${matchedSchemes.length} verified government welfare schemes`}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full">
            {isHi ? 'सत्यापित पोर्टल' : 'Verified Portals'}
          </span>
        </div>

        {matchedSchemes.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
            <HelpCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">
              {isHi ? 'चयनित प्राथमिकताओं के अनुसार कोई योजना नहीं मिली' : 'No schemes match your exact criteria'}
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              {isHi ? 'कृपया अन्य श्रेणी या राज्य का चयन करके पुनः प्रयास करें।' : 'Try selecting different filters or choosing All India.'}
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-[#0B2545] text-white rounded-xl text-xs font-bold hover:bg-slate-800"
            >
              {isHi ? 'सभी योजनाएं देखें' : 'View All Schemes'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {matchedSchemes.map(scheme => {
              const isSaved = savedServiceIds.has(scheme.id);
              return (
                <div 
                  key={scheme.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Tag Badges */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                        {scheme.level === 'central' ? (isHi ? 'केंद्रीय योजना' : 'Central Scheme') : (isHi ? 'राज्य स्तरीय योजना' : 'State Scheme')}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {isHi ? '100% निःशुल्क जानकारी' : 'Free Info'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-slate-900 font-serif leading-snug">
                      {isHi ? scheme.titleHi : scheme.titleEn}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      {isHi ? scheme.departmentHi : scheme.departmentEn}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-slate-700 mt-2.5 line-clamp-2 leading-relaxed">
                      {isHi ? scheme.shortDescHi : scheme.shortDescEn}
                    </p>

                    {/* Key Benefits Callout */}
                    <div className="mt-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                      <span className="font-bold text-slate-800 block mb-0.5">
                        {isHi ? 'मुख्य लाभ:' : 'Key Benefit:'}
                      </span>
                      <span className="text-slate-600 line-clamp-2">
                        {isHi ? scheme.benefitsHi : scheme.benefitsEn}
                      </span>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onOpenAiExplain({
                        id: scheme.id,
                        title: isHi ? scheme.titleHi : scheme.titleEn,
                        originalTitle: scheme.titleEn,
                        description: isHi ? scheme.shortDescHi : scheme.shortDescEn,
                        url: scheme.officialUrl,
                        domain: scheme.sourceDomain,
                        sourceType: scheme.sourceType,
                        isOfficialGov: true,
                        category: scheme.category
                      })}
                      className="text-xs font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      {isHi ? 'विस्तृत विवरण देखें' : 'View Full Details'}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onToggleSaveService({
                          id: scheme.id,
                          title: isHi ? scheme.titleHi : scheme.titleEn,
                          originalTitle: scheme.titleEn,
                          description: isHi ? scheme.shortDescHi : scheme.shortDescEn,
                          url: scheme.officialUrl,
                          domain: scheme.sourceDomain,
                          sourceType: scheme.sourceType,
                          isOfficialGov: true,
                          category: scheme.category
                        })}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isSaved 
                            ? 'bg-amber-100 text-amber-700 border-amber-300' 
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                        title={isSaved ? (isHi ? 'सहेजी गई' : 'Saved') : (isHi ? 'सहेजें' : 'Save')}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>

                      <a
                        href={scheme.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-bold text-white bg-[#0B2545] hover:bg-slate-800 px-3 py-1.5 rounded-lg transition-colors shadow-2xs"
                      >
                        <span>{isHi ? 'आधिकारिक पोर्टल' : 'Official Portal'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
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
