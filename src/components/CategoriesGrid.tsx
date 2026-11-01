import React from 'react';
import { 
  Fingerprint, 
  FileCheck, 
  Wheat, 
  GraduationCap, 
  Tractor, 
  Briefcase, 
  HeartPulse, 
  Shield, 
  Baby, 
  Home, 
  Landmark, 
  TrendingUp, 
  Car,
  Layers
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { SERVICE_CATEGORIES } from '../data/statesAndCategories';
import { VERIFIED_GOVERNMENT_CATALOGUE } from '../data/verifiedCatalogue';

interface CategoriesGridProps {
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
}

export const CategoriesGrid: React.FC<CategoriesGridProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  const { language, t } = useTranslation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Fingerprint': return <Fingerprint className="w-6 h-6" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6" />;
      case 'Wheat': return <Wheat className="w-6 h-6" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6" />;
      case 'Tractor': return <Tractor className="w-6 h-6" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6" />;
      case 'Shield': return <Shield className="w-6 h-6" />;
      case 'Baby': return <Baby className="w-6 h-6" />;
      case 'Home': return <Home className="w-6 h-6" />;
      case 'Landmark': return <Landmark className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'Car': return <Car className="w-6 h-6" />;
      default: return <Layers className="w-6 h-6" />;
    }
  };

  const getSchemeCount = (categoryId: string) => {
    return VERIFIED_GOVERNMENT_CATALOGUE.filter(s => s.category === categoryId).length;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-amber-600 font-bold text-xs uppercase tracking-wider block mb-1">
            सरकारी सेवाएं एवं योजना निर्देशिका
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
            {language === 'hi' ? 'सभी मुख्य सरकारी श्रेणियां' : 'All Public Service Categories'}
          </h2>
        </div>
        
        {selectedCategory !== 'all' && (
          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200 transition-colors self-start sm:self-auto cursor-pointer"
          >
            {t.clearFilters} ({t.allCategories})
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
        {SERVICE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = getSchemeCount(cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
              className={`p-4 sm:p-5 rounded-2xl text-left transition-all border group cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected 
                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-lg scale-102 ring-2 ring-amber-400'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                  isSelected
                    ? 'bg-white/10 text-amber-300'
                    : 'bg-blue-50 text-blue-800 group-hover:bg-amber-50 group-hover:text-amber-600'
                }`}>
                  {getIcon(cat.iconName)}
                </div>
                <h3 className={`font-bold text-sm sm:text-base leading-snug mb-1 ${
                  isSelected ? 'text-white' : 'text-slate-900'
                }`}>
                  {language === 'hi' ? cat.nameHi : cat.nameEn}
                </h3>
                <p className={`text-xs line-clamp-2 leading-relaxed ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}>
                  {language === 'hi' ? cat.descriptionHi : cat.descriptionEn}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold">
                <span className={isSelected ? 'text-amber-300' : 'text-slate-500'}>
                  {count > 0 ? `${count} ${language === 'hi' ? 'योजनाएं' : 'services'}` : (language === 'hi' ? 'सत्यापित' : 'verified')}
                </span>
                <span className={`text-xs ${isSelected ? 'text-white' : 'text-blue-700 font-bold group-hover:translate-x-0.5 transition-transform'}`}>
                  →
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
