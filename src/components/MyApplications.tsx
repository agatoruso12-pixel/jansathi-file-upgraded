import React, { useState, useEffect } from 'react';
import { 
  ClipboardCheck, 
  Plus, 
  ExternalLink, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Trash2, 
  Search, 
  Filter, 
  X, 
  Calendar, 
  Building2, 
  ShieldCheck,
  RefreshCw,
  FolderLock
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { User, db } from '../lib/firebase';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { CitizenApplication, ApplicationStatus } from '../types';

interface MyApplicationsProps {
  currentUser: User | null;
  onOpenAuthModal: () => void;
  onNavigateLocker: () => void;
}

export const MyApplications: React.FC<MyApplicationsProps> = ({
  currentUser,
  onOpenAuthModal,
  onNavigateLocker
}) => {
  const { language, t } = useTranslation();

  const [applications, setApplications] = useState<CitizenApplication[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formDept, setFormDept] = useState('');
  const [formAppNum, setFormAppNum] = useState('');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formStatus, setFormStatus] = useState<ApplicationStatus>('submitted');
  const [formPortalUrl, setFormPortalUrl] = useState('');
  const [formNotes, setFormNotes] = useState('');

  const GUEST_APPS_KEY = 'jansaathi_guest_applications';

  useEffect(() => {
    if (!currentUser) {
      try {
        const stored = localStorage.getItem(GUEST_APPS_KEY);
        if (stored) {
          setApplications(JSON.parse(stored));
        } else {
          // Demo sample applications
          const initialSamples: CitizenApplication[] = [
            {
              id: 'app_pmkisan_demo',
              userId: 'guest',
              serviceTitle: language === 'hi' ? 'पीएम किसान सम्मान निधि नया पंजीकरण' : 'PM-KISAN Samman Nidhi New Registration',
              department: 'कृषि एवं किसान कल्याण मंत्रालय',
              applicationNumber: 'PMK-UP-2024-8849201',
              appliedDate: '2024-03-12',
              status: 'under_review',
              portalUrl: 'https://pmkisan.gov.in',
              notes: 'तहसील स्तर पर भूलेख सत्यापन प्रक्रियाधीन है।',
              updatedAt: new Date().toISOString()
            },
            {
              id: 'app_income_demo',
              userId: 'guest',
              serviceTitle: language === 'hi' ? 'आय प्रमाण पत्र आवेदन' : 'Income Certificate Application',
              department: 'राजस्व विभाग (e-District)',
              applicationNumber: 'ED-UP-INC-2024-102938',
              appliedDate: '2024-02-18',
              status: 'approved',
              portalUrl: 'https://edistrict.up.gov.in',
              notes: 'प्रमाण पत्र डिजिटल रूप से जारी हो गया है।',
              updatedAt: new Date().toISOString()
            }
          ];
          setApplications(initialSamples);
          localStorage.setItem(GUEST_APPS_KEY, JSON.stringify(initialSamples));
        }
      } catch (e) {
        console.error('Error loading guest apps:', e);
      }
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const q = query(
      collection(db, 'users', currentUser.uid, 'applications'),
      orderBy('appliedDate', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: CitizenApplication[] = [];
      snapshot.forEach(docSnap => {
        list.push({ id: docSnap.id, ...docSnap.data() } as CitizenApplication);
      });
      setApplications(list);
      setIsLoading(false);
    }, (error) => {
      console.warn('Firestore apps subscription error:', error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser, language]);

  const handleCreateApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formAppNum.trim()) return;

    const appId = `app_${Date.now()}`;
    const newApp: CitizenApplication = {
      id: appId,
      userId: currentUser ? currentUser.uid : 'guest',
      serviceTitle: formTitle.trim(),
      department: formDept.trim() || (language === 'hi' ? 'संबंधित सरकारी विभाग' : 'Concerned Dept'),
      applicationNumber: formAppNum.trim(),
      appliedDate: formDate,
      status: formStatus,
      portalUrl: formPortalUrl.trim() || undefined,
      notes: formNotes.trim() || undefined,
      updatedAt: new Date().toISOString()
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, 'users', currentUser.uid, 'applications', appId), newApp);
      } catch (err) {
        console.error('Error saving application to Firestore:', err);
      }
    } else {
      const updated = [newApp, ...applications];
      setApplications(updated);
      localStorage.setItem(GUEST_APPS_KEY, JSON.stringify(updated));
    }

    setIsAddModalOpen(false);
    setFormTitle('');
    setFormDept('');
    setFormAppNum('');
    setFormPortalUrl('');
    setFormNotes('');
  };

  const handleDelete = async (appId: string) => {
    if (!confirm(language === 'hi' ? 'क्या आप इस आवेदन रिकॉर्ड को हटाना चाहते हैं?' : 'Delete this application record?')) return;

    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'users', currentUser.uid, 'applications', appId));
      } catch (err) {
        console.error('Error deleting application:', err);
      }
    } else {
      const updated = applications.filter(a => a.id !== appId);
      setApplications(updated);
      localStorage.setItem(GUEST_APPS_KEY, JSON.stringify(updated));
    }
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'submitted':
        return { label: language === 'hi' ? 'जमा किया गया (Submitted)' : 'Submitted', color: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'under_review':
        return { label: language === 'hi' ? 'समीक्षाधीन (Under Review)' : 'Under Review', color: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'doc_verification':
        return { label: language === 'hi' ? 'दस्तावेज़ सत्यापन (Verification)' : 'Doc Verification', color: 'bg-purple-50 text-purple-700 border-purple-200' };
      case 'approved':
        return { label: language === 'hi' ? 'स्वीकृत / जारी (Approved)' : 'Approved', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'rejected':
        return { label: language === 'hi' ? 'अस्वीकृत (Rejected)' : 'Rejected', color: 'bg-rose-50 text-rose-700 border-rose-200' };
    }
  };

  const filtered = applications.filter(a => {
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return a.serviceTitle.toLowerCase().includes(q) || 
             a.applicationNumber.toLowerCase().includes(q) ||
             a.department.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 flex items-center gap-2.5">
            <ClipboardCheck className="w-8 h-8 text-blue-600" />
            <span>{t.lockerApplicationTrackingTitle}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            {t.lockerApplicationTrackingDesc}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#0B2545] hover:bg-[#133763] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>{language === 'hi' ? 'नया आवेदन जोड़ें' : 'Track New Application'}</span>
          </button>
          
          <button
            onClick={onNavigateLocker}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 shadow-2xs transition-colors cursor-pointer"
          >
            <FolderLock className="w-4 h-4 text-emerald-600" />
            <span>{t.navLocker}</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? 'आवेदन क्रमांक या योजना से खोजें...' : 'Search application number or scheme...'}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {['all', 'submitted', 'under_review', 'approved'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                statusFilter === st
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st === 'all' ? (language === 'hi' ? 'सभी आवेदन' : 'All') :
               st === 'submitted' ? (language === 'hi' ? 'जमा' : 'Submitted') :
               st === 'under_review' ? (language === 'hi' ? 'समीक्षाधीन' : 'Under Review') :
               (language === 'hi' ? 'स्वीकृत' : 'Approved')}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      {isLoading ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-2" />
          <p className="text-xs text-slate-500">{t.loadingText}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-8 sm:p-12 text-center max-w-xl mx-auto">
          <ClipboardCheck className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 text-base mb-1">
            {t.lockerNoApplicationsYet}
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            {language === 'hi' ? 'आधिकारिक पोर्टलों पर आवेदन के उपरांत उनकी रसीद संख्या यहां दर्ज करें ताकि आप स्थिति पर नजर रख सकें।' : 'Keep track of all your government submissions and reference numbers.'}
          </p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-[#0B2545] text-white text-xs font-bold rounded-xl"
          >
            {language === 'hi' ? 'पहला आवेदन जोड़ें' : 'Add First Application'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((app) => {
            const badge = getStatusBadge(app.status);
            return (
              <div
                key={app.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badge.color}`}>
                      {badge.label}
                    </span>
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {app.serviceTitle}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{app.department}</span>
                  </p>

                  <div className="bg-slate-50 rounded-xl p-3 my-3 border border-slate-100 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">{language === 'hi' ? 'आवेदन क्रमांक:' : 'Application Ref:'}</span>
                      <span className="font-mono font-bold text-slate-900 select-all">{app.applicationNumber}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-500">
                      <span>{language === 'hi' ? 'आवेदन तिथि:' : 'Applied Date:'}</span>
                      <span>{app.appliedDate}</span>
                    </div>
                  </div>

                  {app.notes && (
                    <p className="text-xs text-slate-600 italic mb-3">
                      "{app.notes}"
                    </p>
                  )}
                </div>

                {app.portalUrl && (
                  <div className="pt-3 border-t border-slate-100">
                    <a
                      href={app.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1.5"
                    >
                      <span>{language === 'hi' ? 'आधिकारिक पोर्टल पर स्थिति जांचें' : 'Check Status on Official Portal'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add Application Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-blue-600" />
                <span>{language === 'hi' ? 'नया सरकारी आवेदन ट्रैक करें' : 'Track New Application'}</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateApplication} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {language === 'hi' ? 'योजना / सेवा का नाम *' : 'Service / Scheme Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. पीएम किसान सम्मान निधि / आय प्रमाण पत्र' : 'e.g. PM-KISAN, Caste Certificate'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {language === 'hi' ? 'आवेदन संदर्भ क्रमांक (Ref Number) *' : 'Application Ref Number *'}
                </label>
                <input
                  type="text"
                  required
                  value={formAppNum}
                  onChange={(e) => setFormAppNum(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. UP/2024/0987654' : 'e.g. UP/2024/0987654'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-mono font-bold focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {language === 'hi' ? 'आवेदन तिथि' : 'Applied Date'}
                  </label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {language === 'hi' ? 'वर्तमान स्थिति' : 'Current Status'}
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as ApplicationStatus)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="submitted">{language === 'hi' ? 'जमा किया गया' : 'Submitted'}</option>
                    <option value="under_review">{language === 'hi' ? 'समीक्षाधीन' : 'Under Review'}</option>
                    <option value="doc_verification">{language === 'hi' ? 'दस्तावेज़ सत्यापन' : 'Doc Verification'}</option>
                    <option value="approved">{language === 'hi' ? 'स्वीकृत / जारी' : 'Approved'}</option>
                    <option value="rejected">{language === 'hi' ? 'अस्वीकृत' : 'Rejected'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {language === 'hi' ? 'आधिकारिक पोर्टल लिंक (वैकल्पिक)' : 'Official Portal URL (Optional)'}
                </label>
                <input
                  type="url"
                  value={formPortalUrl}
                  onChange={(e) => setFormPortalUrl(e.target.value)}
                  placeholder="https://serviceonline.gov.in"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {language === 'hi' ? 'टिप्पणी / नोट्स' : 'Notes'}
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. लेखपाल से सत्यापन शेष' : 'e.g. Inward verification pending'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0B2545] hover:bg-[#133763] text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  {language === 'hi' ? 'सहेजें' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
