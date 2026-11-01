import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  Heart, 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Plus, 
  X, 
  Bookmark,
  User,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { User as FirebaseUser, db } from '../lib/firebase';
import { collection, doc, setDoc, deleteDoc, onSnapshot, getDocs } from 'firebase/firestore';
import { VERIFIED_GOVERNMENT_CATALOGUE } from '../data/verifiedCatalogue';
import { GovernmentService, SearchResultItem } from '../types';
import { ReadAloudButton } from './ReadAloudButton';

export interface FamilyMember {
  id: string;
  name: string;
  relation: 'self' | 'father' | 'mother' | 'son' | 'daughter' | 'grandfather' | 'grandmother' | 'spouse' | 'other';
  age: number;
  gender: 'male' | 'female' | 'other';
  occupation: 'farmer' | 'student' | 'senior' | 'homemaker' | 'labourer' | 'unemployed' | 'business';
  isStudent?: boolean;
  isDivyang?: boolean;
  ownsLand?: boolean;
  notes?: string;
  createdAt: string;
}

interface FamilyProfilesProps {
  currentUser: FirebaseUser | null;
  onOpenAuthModal: () => void;
  onOpenAiExplain: (service: SearchResultItem) => void;
  savedServiceIds: Set<string>;
  onToggleSaveService: (service: SearchResultItem) => void;
}

const RELATION_LABELS: Record<string, { hi: string; en: string }> = {
  self: { hi: 'स्वयं (Self)', en: 'Self' },
  father: { hi: 'पिता (Father)', en: 'Father' },
  mother: { hi: 'माता (Mother)', en: 'Mother' },
  son: { hi: 'बेटा (Son)', en: 'Son' },
  daughter: { hi: 'बेटी (Daughter)', en: 'Daughter' },
  grandfather: { hi: 'दादा / नाना (Grandfather)', en: 'Grandfather' },
  grandmother: { hi: 'दादी / नानी (Grandmother)', en: 'Grandmother' },
  spouse: { hi: 'पति / पत्नी (Spouse)', en: 'Spouse' },
  other: { hi: 'अन्य सदस्य (Other)', en: 'Other' }
};

const OCCUPATION_LABELS: Record<string, { hi: string; en: string }> = {
  farmer: { hi: 'किसान / काश्तकार', en: 'Farmer / Cultivator' },
  student: { hi: 'विद्यार्थी / छात्र', en: 'Student' },
  senior: { hi: 'वरिष्ठ नागरिक (60+)', en: 'Senior Citizen' },
  homemaker: { hi: 'गृहिणी / महिला', en: 'Homemaker' },
  labourer: { hi: 'श्रमिक / असंगठित मजदूर', en: 'Daily Wage / Labourer' },
  business: { hi: 'व्यापारी / दुकानदार', en: 'Self-Employed / Business' },
  unemployed: { hi: 'रोजगार इच्छुक / युवा', en: 'Job Seeker / Unemployed' }
};

export const FamilyProfiles: React.FC<FamilyProfilesProps> = ({
  currentUser,
  onOpenAuthModal,
  onOpenAiExplain,
  savedServiceIds,
  onToggleSaveService
}) => {
  const { language, t, simpleMode, simplify } = useTranslation();
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formRelation, setFormRelation] = useState<FamilyMember['relation']>('daughter');
  const [formAge, setFormAge] = useState<number>(8);
  const [formGender, setFormGender] = useState<FamilyMember['gender']>('female');
  const [formOccupation, setFormOccupation] = useState<FamilyMember['occupation']>('student');
  const [formIsDivyang, setFormIsDivyang] = useState<boolean>(false);
  const [formOwnsLand, setFormOwnsLand] = useState<boolean>(false);
  const [formNotes, setFormNotes] = useState('');

  const isHi = language === 'hi';
  const GUEST_FAMILY_KEY = 'jansaathi_guest_family_profiles';

  // Load members
  useEffect(() => {
    if (!currentUser) {
      try {
        const stored = localStorage.getItem(GUEST_FAMILY_KEY);
        if (stored) {
          const list = JSON.parse(stored);
          setMembers(list);
          if (list.length > 0 && !selectedMemberId) {
            setSelectedMemberId(list[0].id);
          }
        } else {
          // Initial sample family profile
          const sample: FamilyMember[] = [
            {
              id: 'mem_daughter_demo',
              name: 'अनामिका (बेटी)',
              relation: 'daughter',
              age: 8,
              gender: 'female',
              occupation: 'student',
              isStudent: true,
              createdAt: new Date().toISOString()
            },
            {
              id: 'mem_father_demo',
              name: 'रामप्रसाद (पिता जी)',
              relation: 'father',
              age: 62,
              gender: 'male',
              occupation: 'farmer',
              ownsLand: true,
              createdAt: new Date().toISOString()
            }
          ];
          setMembers(sample);
          setSelectedMemberId(sample[0].id);
          localStorage.setItem(GUEST_FAMILY_KEY, JSON.stringify(sample));
        }
      } catch (e) {
        console.error('Error loading guest family:', e);
      }
      return;
    }

    const unsub = onSnapshot(collection(db, 'users', currentUser.uid, 'familyMembers'), (snapshot) => {
      const list: FamilyMember[] = [];
      snapshot.forEach(docSnap => {
        list.push({ id: docSnap.id, ...docSnap.data() } as FamilyMember);
      });
      setMembers(list);
      if (list.length > 0 && !selectedMemberId) {
        setSelectedMemberId(list[0].id);
      }
    });

    return () => unsub();
  }, [currentUser]);

  const activeMember = members.find(m => m.id === selectedMemberId) || members[0];

  // Dynamic tailored schemes calculator for active family member
  const recommendedSchemes = React.useMemo(() => {
    if (!activeMember) return [];

    return VERIFIED_GOVERNMENT_CATALOGUE.filter(scheme => {
      if (!scheme.isPublished) return false;

      // 1. Daughter / Girl child
      if (activeMember.relation === 'daughter' || (activeMember.gender === 'female' && activeMember.age < 18)) {
        if (scheme.id === 'sukanya-samriddhi' && activeMember.age <= 10) return true;
        if (scheme.id === 'up-kanya-sumangala') return true;
        if (scheme.id === 'beti-bachao-beti-padhao') return true;
        if (scheme.id === 'national-scholarship-portal' && activeMember.age >= 6) return true;
      }

      // 2. Farmer / Landowner
      if (activeMember.occupation === 'farmer' || activeMember.ownsLand) {
        if (scheme.id === 'pm-kisan' || scheme.id === 'pm-fasal-bima' || scheme.id === 'kisan-credit-card' || scheme.id === 'up-bhulekh-khatauni') {
          return true;
        }
      }

      // 3. Senior Citizen (60+)
      if (activeMember.age >= 60 || activeMember.relation === 'grandfather' || activeMember.relation === 'grandmother') {
        if (scheme.id === 'up-vridhavastha-pension' || scheme.id === 'ayushman-bharat-pmjay' || scheme.category === 'pension') {
          return true;
        }
      }

      // 4. Student
      if (activeMember.occupation === 'student' || activeMember.isStudent) {
        if (scheme.category === 'education' || scheme.id === 'national-scholarship-portal' || scheme.id === 'up-scholarship-portal') {
          return true;
        }
      }

      // 5. Divyangjan
      if (activeMember.isDivyang && scheme.id === 'swavlamban-udid-divyang') {
        return true;
      }

      // 6. Universal schemes (Ayushman Bharat, Ration, DigiLocker)
      if (scheme.id === 'ayushman-bharat-pmjay' || scheme.id === 'digilocker' || scheme.id === 'ration-card-nfsa') {
        return true;
      }

      return false;
    });
  }, [activeMember]);

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const memberData: FamilyMember = {
      id: editingMember ? editingMember.id : `member_${Date.now()}`,
      name: formName.trim(),
      relation: formRelation,
      age: Number(formAge) || 18,
      gender: formGender,
      occupation: formOccupation,
      isDivyang: formIsDivyang,
      ownsLand: formOwnsLand,
      notes: formNotes.trim(),
      createdAt: editingMember ? editingMember.createdAt : new Date().toISOString()
    };

    if (currentUser) {
      await setDoc(doc(db, 'users', currentUser.uid, 'familyMembers', memberData.id), memberData);
    } else {
      const updated = editingMember 
        ? members.map(m => m.id === memberData.id ? memberData : m)
        : [...members, memberData];
      setMembers(updated);
      localStorage.setItem(GUEST_FAMILY_KEY, JSON.stringify(updated));
    }

    setSelectedMemberId(memberData.id);
    setIsAddModalOpen(false);
    setEditingMember(null);
    resetForm();
  };

  const handleDeleteMember = async (id: string) => {
    if (confirm(isHi ? 'क्या आप इस परिवार के सदस्य की प्रोफाइल हटाना चाहते हैं?' : 'Remove this family profile?')) {
      if (currentUser) {
        await deleteDoc(doc(db, 'users', currentUser.uid, 'familyMembers', id));
      } else {
        const updated = members.filter(m => m.id !== id);
        setMembers(updated);
        localStorage.setItem(GUEST_FAMILY_KEY, JSON.stringify(updated));
      }
      if (selectedMemberId === id) {
        const remaining = members.filter(m => m.id !== id);
        if (remaining.length > 0) setSelectedMemberId(remaining[0].id);
      }
    }
  };

  const resetForm = () => {
    setFormName('');
    setFormRelation('daughter');
    setFormAge(8);
    setFormGender('female');
    setFormOccupation('student');
    setFormIsDivyang(false);
    setFormOwnsLand(false);
    setFormNotes('');
  };

  const openEditModal = (m: FamilyMember) => {
    setEditingMember(m);
    setFormName(m.name);
    setFormRelation(m.relation);
    setFormAge(m.age);
    setFormGender(m.gender);
    setFormOccupation(m.occupation);
    setFormIsDivyang(Boolean(m.isDivyang));
    setFormOwnsLand(Boolean(m.ownsLand));
    setFormNotes(m.notes || '');
    setIsAddModalOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0B2545] to-[#002B49] text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold border border-emerald-400/20">
              <Users className="w-3.5 h-3.5 text-emerald-300" />
              <span>{isHi ? 'परिवार कल्याण प्रोफाइल' : 'Family Welfare Profiles'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif">
              {isHi ? 'मेरा परिवार (Family Scheme Discovery)' : 'My Family Help Profiles'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {isHi
                ? 'अपने परिवार के सदस्यों (जैसे बेटी, पिता, बुजुर्ग माता, या स्वयं) की प्रोफाइल जोड़ें। जनसाथी प्रत्येक सदस्य की आयु व स्थिति के अनुसार उपयुक्त सरकारी योजनाओं की सूची तैयार करेगा।'
                : 'Create profiles for family members (daughter, father, mother, etc.) to discover tailored government benefits specific to their age and occupation.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm();
              setEditingMember(null);
              setIsAddModalOpen(true);
            }}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all shrink-0 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isHi ? '+ नया सदस्य जोड़ें' : '+ Add Family Member'}</span>
          </button>
        </div>
      </div>

      {/* Member Selector Carousel */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          {isHi ? 'सदस्य चुनें जिनकी योजनाएँ देखना चाहते हैं:' : 'Select Member to View Eligible Schemes:'}
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {members.map(member => {
            const isSelected = member.id === selectedMemberId;
            return (
              <div
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-md ring-2 ring-amber-400'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      isSelected ? 'bg-white/10 text-amber-300' : 'bg-blue-50 text-blue-800'
                    }`}>
                      {member.name.charAt(0)}
                    </span>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditModal(member);
                        }}
                        className={`p-1 rounded hover:bg-white/20 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}
                        title="Edit"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteMember(member.id);
                        }}
                        className={`p-1 rounded hover:bg-rose-500/20 text-rose-400`}
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h4 className="font-bold text-sm truncate">
                    {member.name}
                  </h4>
                  <p className={`text-xs mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {RELATION_LABELS[member.relation] ? (isHi ? RELATION_LABELS[member.relation].hi : RELATION_LABELS[member.relation].en) : member.relation} • {member.age} वर्ष
                  </p>
                </div>

                <span className={`text-[11px] font-semibold mt-3 block ${isSelected ? 'text-amber-300' : 'text-emerald-700'}`}>
                  {OCCUPATION_LABELS[member.occupation] ? (isHi ? OCCUPATION_LABELS[member.occupation].hi : OCCUPATION_LABELS[member.occupation].en) : member.occupation}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommended Schemes for Active Member */}
      {activeMember && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {isHi ? `${activeMember.name} हेतु संस्तुत योजनाएँ` : `Tailored for ${activeMember.name}`}
                </span>
                <span className="text-xs text-slate-500">
                  {recommendedSchemes.length} {isHi ? 'योजनाएं उपलब्ध' : 'schemes found'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900">
                {isHi ? 'उपयुक्त सरकारी लाभ व कल्याण योजनाएँ' : 'Recommended Government Benefits'}
              </h3>
            </div>

            <ReadAloudButton 
              text={`${activeMember.name} के लिए संस्तुत योजनाएं: ${recommendedSchemes.map(s => s.titleHi).join(', ')}`}
              language={isHi ? 'hi' : 'en'}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedSchemes.map(scheme => {
              const isSaved = savedServiceIds.has(scheme.id);
              const searchItem: SearchResultItem = {
                id: scheme.id,
                title: isHi ? scheme.titleHi : scheme.titleEn,
                originalTitle: scheme.titleEn,
                description: isHi ? scheme.shortDescHi : scheme.shortDescEn,
                url: scheme.officialUrl,
                domain: scheme.sourceDomain,
                sourceType: scheme.sourceType,
                isOfficialGov: true,
                category: scheme.category,
                serviceId: scheme.id
              };

              return (
                <div
                  key={scheme.id}
                  className="p-5 rounded-2xl border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all bg-slate-50/50 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md">
                        {isHi ? scheme.departmentHi : scheme.departmentEn}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSaveService(searchItem)}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isSaved ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-white text-slate-400 border-slate-200 hover:text-slate-700'
                        }`}
                        title={isSaved ? 'Saved' : 'Save'}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <h4 className="font-bold text-base text-slate-900">
                      {isHi ? scheme.titleHi : scheme.titleEn}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {isHi ? simplify(scheme.shortDescHi) : scheme.shortDescEn}
                    </p>

                    <div className="pt-1">
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                        लाभ: {scheme.benefitsHi}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenAiExplain(searchItem)}
                      className="font-bold text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{isHi ? 'विस्तार से समझें' : 'Explain'}</span>
                    </button>

                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-slate-900 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isHi ? 'आधिकारिक पोर्टल' : 'Portal'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add / Edit Member Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-in fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 bg-[#0B2545] text-white flex items-center justify-between">
              <h3 className="font-bold text-base flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-amber-400" />
                <span>{editingMember ? (isHi ? 'सदस्य प्रोफाइल संपादित करें' : 'Edit Member Profile') : (isHi ? 'नया परिवार सदस्य जोड़ें' : 'Add Family Member')}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-300 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="font-bold text-slate-800 block mb-1">
                  {isHi ? 'सदस्य का नाम (या पहचान):' : 'Member Name:'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isHi ? 'उदा. अनामिका (बेटी) या रामप्रसाद' : 'e.g. Anamika (Daughter)'}
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">
                    {isHi ? 'संबंध (Relationship):' : 'Relationship:'}
                  </label>
                  <select
                    value={formRelation}
                    onChange={e => setFormRelation(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 text-sm bg-white"
                  >
                    {Object.entries(RELATION_LABELS).map(([key, val]) => (
                      <option key={key} value={key}>{isHi ? val.hi : val.en}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">
                    {isHi ? 'आयु (Age in Years):' : 'Age (Years):'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={110}
                    required
                    value={formAge}
                    onChange={e => setFormAge(parseInt(e.target.value, 10) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">
                    {isHi ? 'लिंग (Gender):' : 'Gender:'}
                  </label>
                  <select
                    value={formGender}
                    onChange={e => setFormGender(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 text-sm bg-white"
                  >
                    <option value="female">{isHi ? 'महिला / बालिका' : 'Female'}</option>
                    <option value="male">{isHi ? 'पुरुष / बालक' : 'Male'}</option>
                    <option value="other">{isHi ? 'अन्य' : 'Other'}</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">
                    {isHi ? 'मुख्य पेशा / वर्ग:' : 'Occupation / Role:'}
                  </label>
                  <select
                    value={formOccupation}
                    onChange={e => setFormOccupation(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 text-sm bg-white"
                  >
                    {Object.entries(OCCUPATION_LABELS).map(([key, val]) => (
                      <option key={key} value={key}>{isHi ? val.hi : val.en}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formOwnsLand}
                    onChange={e => setFormOwnsLand(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="font-medium text-slate-700">
                    {isHi ? 'खेती की जमीन इनके नाम पर है (Landowner)' : 'Owns Agricultural Land'}
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsDivyang}
                    onChange={e => setFormIsDivyang(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="font-medium text-slate-700">
                    {isHi ? 'दिव्यांगजन हैं (Person with Disability)' : 'Person with Disability (UDID eligible)'}
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold cursor-pointer"
                >
                  {isHi ? 'रद्द करें' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-slate-800 text-white font-bold shadow-md cursor-pointer"
                >
                  {isHi ? 'सुरक्षित करें' : 'Save Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
