import React, { useState, useEffect, useCallback } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Edit3, 
  Activity, 
  Layers, 
  Globe2, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Lock, 
  Save,
  Search,
  History,
  RefreshCw
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { User } from '../lib/firebase';
import { GovernmentService, AuditLog, SearchAnalyticsSummary } from '../types';
import { verifyGovernmentSource } from '../lib/domainVerifier';
import { SERVICE_CATEGORIES } from '../data/statesAndCategories';

interface AdminPanelProps {
  currentUser: User | null;
  onNavigateHome: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser, onNavigateHome }) => {
  const { language, t } = useTranslation();
  
  // State for server-verified authorization
  const [isServerAuthorized, setIsServerAuthorized] = useState<boolean | null>(null);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'add' | 'verify' | 'analytics' | 'audit'>('overview');
  const [servicesList, setServicesList] = useState<GovernmentService[]>([]);
  const [isLoadingServices, setIsLoadingServices] = useState<boolean>(false);
  const [searchAnalytics, setSearchAnalytics] = useState<SearchAnalyticsSummary | null>(null);
  const [metrics, setMetrics] = useState<{
    totalServices: number;
    publishedCount: number;
    draftCount: number;
    statesCovered: number;
    totalAuditLogs: number;
    systemStatus: string;
  } | null>(null);

  // URL test tool state
  const [testUrl, setTestUrl] = useState('');
  const [testResult, setTestResult] = useState<ReturnType<typeof verifyGovernmentSource> | null>(null);

  // Form State
  const [formTitleHi, setFormTitleHi] = useState('');
  const [formTitleEn, setFormTitleEn] = useState('');
  const [formDeptHi, setFormDeptHi] = useState('');
  const [formDeptEn, setFormDeptEn] = useState('');
  const [formCategory, setFormCategory] = useState('identity');
  const [formLevel, setFormLevel] = useState<'central' | 'state'>('central');
  const [formOfficialUrl, setFormOfficialUrl] = useState('');
  const [formDescHi, setFormDescHi] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [formFee, setFormFee] = useState('निःशुल्क (Free)');
  const [formIsPublished, setFormIsPublished] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);

  // Get Auth Token helper
  const getAuthToken = useCallback(async (): Promise<string | null> => {
    if (!currentUser) return null;
    try {
      return await currentUser.getIdToken();
    } catch {
      return null;
    }
  }, [currentUser]);

  // 1. Verify Authorization with Server
  const verifyAuthorization = useCallback(async () => {
    if (!currentUser) {
      setIsServerAuthorized(false);
      setCheckingAuth(false);
      return;
    }

    setCheckingAuth(true);
    setAuthError(null);

    try {
      const token = await currentUser.getIdToken();
      const res = await fetch('/api/admin/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        setIsServerAuthorized(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setIsServerAuthorized(false);
        setAuthError(data.message || 'Server rejected administrative credentials.');
      }
    } catch (err) {
      setIsServerAuthorized(false);
      setAuthError(err instanceof Error ? err.message : 'Network error during authorization.');
    } finally {
      setCheckingAuth(false);
    }
  }, [currentUser]);

  useEffect(() => {
    verifyAuthorization();
  }, [verifyAuthorization]);

  // 2. Fetch Admin Data when authorized
  const loadAdminData = useCallback(async () => {
    const token = await getAuthToken();
    if (!token) return;

    setIsLoadingServices(true);
    try {
      // Metrics
      const mRes = await fetch('/api/admin/metrics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (mRes.ok) {
        const mData = await mRes.json();
        setMetrics(mData);
      }

      // Services
      const sRes = await fetch('/api/admin/services', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (sRes.ok) {
        const sData = await sRes.json();
        setServicesList(sData);
      }

      // Audit Logs
      const aRes = await fetch('/api/admin/audit-logs', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (aRes.ok) {
        const aData = await aRes.json();
        setAuditLogs(aData);
      }

      // Search Intelligence Analytics
      const anRes = await fetch('/api/admin/search-analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (anRes.ok) {
        const anData = await anRes.json();
        setSearchAnalytics(anData);
      }
    } catch (err) {
      console.error('Failed loading admin data:', err);
    } finally {
      setIsLoadingServices(false);
    }
  }, [getAuthToken]);

  useEffect(() => {
    if (isServerAuthorized) {
      loadAdminData();
    }
  }, [isServerAuthorized, loadAdminData]);

  // Create Service Handler
  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitleHi || !formOfficialUrl) return;

    const token = await getAuthToken();
    if (!token) {
      setFormFeedback({ type: 'error', msg: 'Session expired. Please sign in again.' });
      return;
    }

    setIsSubmitting(true);
    setFormFeedback(null);

    const payload: Partial<GovernmentService> = {
      titleHi: formTitleHi,
      titleEn: formTitleEn || formTitleHi,
      departmentHi: formDeptHi || 'भारत सरकार',
      departmentEn: formDeptEn || 'Government of India',
      category: formCategory,
      level: formLevel,
      applicableStates: ['ALL'],
      shortDescHi: formDescHi,
      shortDescEn: formDescEn || formDescHi,
      benefitsHi: 'सरकारी लाभ एवं सेवा',
      benefitsEn: 'Public benefit and government service',
      eligibilityCriteriaHi: ['सत्यापित नागरिक'],
      eligibilityCriteriaEn: ['Eligible residents'],
      requiredDocuments: ['aadhaar'],
      fee: formFee,
      officialUrl: formOfficialUrl,
      isPublished: formIsPublished,
      stepsHi: ['आधिकारिक पोर्टल पर जाएं और आवेदन करें।'],
      stepsEn: ['Visit the official portal and submit the application.']
    };

    try {
      const res = await fetch('/api/admin/services', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Server returned ${res.status}`);
      }

      const resData = await res.json();
      setFormFeedback({ type: 'success', msg: 'सेवा सफलतापूर्वक डेटाबेस में जोड़ी गई!' });
      
      // Reset form
      setFormTitleHi('');
      setFormTitleEn('');
      setFormOfficialUrl('');
      setFormDescHi('');
      
      // Refresh list
      loadAdminData();
      setTimeout(() => {
        setFormFeedback(null);
        setActiveTab('services');
      }, 1500);
    } catch (err: unknown) {
      setFormFeedback({ 
        type: 'error', 
        msg: err instanceof Error ? err.message : 'डेटाबेस में सुरक्षित करने में त्रुटि।' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle Publish Handler
  const togglePublish = async (serviceId: string, currentStatus: boolean) => {
    const token = await getAuthToken();
    if (!token) return;

    try {
      const res = await fetch(`/api/admin/services/${serviceId}/publish`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ isPublished: !currentStatus })
      });

      if (res.ok) {
        setServicesList(prev => prev.map(s => s.id === serviceId ? { ...s, isPublished: !currentStatus } : s));
        loadAdminData();
      } else {
        alert('स्थिति अद्यतन करने में सर्वर विफलता।');
      }
    } catch {
      alert('नेटवर्क त्रुटि: स्थिति अद्यतन नहीं हो सकी।');
    }
  };

  // Delete Service Handler
  const handleDeleteService = async (serviceId: string) => {
    if (!confirm('क्या आप वाकई इस सेवा को डेटाबेस से हटाना चाहते हैं?')) return;

    const token = await getAuthToken();
    if (!token) return;

    try {
      const res = await fetch(`/api/admin/services/${serviceId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        setServicesList(prev => prev.filter(s => s.id !== serviceId));
        loadAdminData();
      } else {
        alert('हटाने में विफलता।');
      }
    } catch {
      alert('नेटवर्क त्रुटि।');
    }
  };

  const handleTestDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testUrl.trim()) return;
    const res = verifyGovernmentSource(testUrl);
    setTestResult(res);
  };

  // Render Loading or Denied
  if (checkingAuth) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="inline-block w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-slate-700">सुरक्षित प्रशासनिक प्रमाणीकरण सत्यापित किया जा रहा है...</p>
      </div>
    );
  }

  if (!isServerAuthorized) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4 animate-in fade-in">
        <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">{t.adminUnauthorized}</h2>
        <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
          {authError || t.adminUnauthorizedDesc}
        </p>
        <button
          onClick={onNavigateHome}
          className="px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-sm font-bold shadow-sm"
        >
          होम पेज पर वापस जाएं
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-purple-300 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>सर्वर-प्रमाणित व्यवस्थापक पोर्टल (Server-Verified Admin)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif">
            {t.adminPanelTitle}
          </h2>
          <p className="text-xs text-purple-200">
            सत्यापित व्यवस्थापक: <span className="font-mono font-bold text-amber-300">{currentUser?.email}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={loadAdminData}
            className="p-2 text-purple-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            title="डेटा रीफ्रेश करें"
          >
            <RefreshCw className={`w-4 h-4 ${isLoadingServices ? 'animate-spin' : ''}`} />
          </button>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-semibold text-emerald-300">डेटाबेस सुरक्षित व सक्रिय</span>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex flex-wrap border-b border-slate-200 gap-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'overview'
              ? 'border-purple-800 text-purple-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>{t.adminOverview}</span>
        </button>

        <button
          onClick={() => setActiveTab('services')}
          className={`py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'services'
              ? 'border-purple-800 text-purple-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{t.adminManageServices} ({servicesList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('add')}
          className={`py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'add'
              ? 'border-purple-800 text-purple-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{t.adminAddService}</span>
        </button>

        <button
          onClick={() => setActiveTab('verify')}
          className={`py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'verify'
              ? 'border-purple-800 text-purple-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Globe2 className="w-4 h-4" />
          <span>डोमेन सत्यापन परीक्षक</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'analytics'
              ? 'border-purple-800 text-purple-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Search className="w-4 h-4 text-amber-600" />
          <span>खोज एनालिटिक्स ({searchAnalytics?.totalSearches ?? 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`py-3 px-5 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'audit'
              ? 'border-purple-800 text-purple-900'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <History className="w-4 h-4" />
          <span>{t.adminAuditLogs} ({auditLogs.length})</span>
        </button>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">{t.adminTotalServices}</span>
              <span className="text-3xl font-black text-slate-900 block mt-1">{metrics?.totalServices ?? servicesList.length}</span>
              <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">सत्यापित डेटाबेस में सक्रिय</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">{t.adminPublishedCount}</span>
              <span className="text-3xl font-black text-emerald-700 block mt-1">
                {metrics?.publishedCount ?? servicesList.filter(s => s.isPublished).length}
              </span>
              <span className="text-[11px] text-slate-500 font-semibold mt-1 block">नागरिकों हेतु लाइव</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">{t.adminStatesCount}</span>
              <span className="text-3xl font-black text-blue-700 block mt-1">36</span>
              <span className="text-[11px] text-slate-500 font-semibold mt-1 block">28 राज्य + 8 UTs निर्देशिका</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">ऑडिट लॉग्स</span>
              <span className="text-3xl font-black text-purple-700 block mt-1">{auditLogs.length}</span>
              <span className="text-[11px] text-purple-600 font-semibold mt-1 block">सुरक्षित व अपरिवर्तनीय</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Manage Services */}
      {activeTab === 'services' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900">{t.adminManageServices}</h3>
            <span className="text-xs text-slate-500">सभी परिवर्तन सीधे डेटाबेस में सहेजे जाते हैं</span>
          </div>

          <div className="divide-y divide-slate-100">
            {servicesList.map((svc) => (
              <div key={svc.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      svc.isPublished 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {svc.isPublished ? t.adminPublished : t.adminDraft}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{svc.sourceDomain}</span>
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 rounded">{svc.category}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{svc.titleHi}</h4>
                  <p className="text-xs text-slate-500">{svc.titleEn}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => togglePublish(svc.id, svc.isPublished)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      svc.isPublished
                        ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                    }`}
                  >
                    {svc.isPublished ? 'ड्राफ्ट में डालें' : 'लाइव प्रकाशित करें'}
                  </button>

                  <button
                    onClick={() => handleDeleteService(svc.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors"
                    title="हटाएं"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <a
                    href={svc.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded"
                    title="पोर्टल देखें"
                  >
                    <Eye className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Add Service */}
      {activeTab === 'add' && (
        <form onSubmit={handleCreateService} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs max-w-3xl">
          <h3 className="text-lg font-bold text-slate-900">{t.adminAddService}</h3>

          {formFeedback && (
            <div className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${
              formFeedback.type === 'success' 
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' 
                : 'bg-rose-50 border border-rose-200 text-rose-800'
            }`}>
              {formFeedback.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-600" />}
              <span>{formFeedback.msg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.adminFormTitleHi}</label>
              <input
                type="text"
                required
                value={formTitleHi}
                onChange={e => setFormTitleHi(e.target.value)}
                placeholder="उदा. उत्तर प्रदेश वृद्धावस्था पेंशन"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.adminFormTitleEn}</label>
              <input
                type="text"
                value={formTitleEn}
                onChange={e => setFormTitleEn(e.target.value)}
                placeholder="e.g. UP Old Age Pension Scheme"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.adminFormCategory}</label>
              <select
                value={formCategory}
                onChange={e => setFormCategory(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              >
                {SERVICE_CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>{language === 'hi' ? c.nameHi : c.nameEn}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.adminFormLevel}</label>
              <select
                value={formLevel}
                onChange={e => setFormLevel(e.target.value as 'central' | 'state')}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              >
                <option value="central">Central (केंद्रीय)</option>
                <option value="state">State (राज्य)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.adminFormOfficialUrl}</label>
            <input
              type="url"
              required
              value={formOfficialUrl}
              onChange={e => setFormOfficialUrl(e.target.value)}
              placeholder="https://sspy-up.gov.in"
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{t.adminFormDescHi}</label>
            <textarea
              rows={3}
              value={formDescHi}
              onChange={e => setFormDescHi(e.target.value)}
              placeholder="संक्षिप्त विवरण दर्ज करें..."
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isPub"
              checked={formIsPublished}
              onChange={e => setFormIsPublished(e.target.checked)}
              className="w-4 h-4 rounded text-purple-700"
            />
            <label htmlFor="isPub" className="text-xs font-bold text-slate-700">{t.adminPublishToggle}</label>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm rounded-xl shadow-md cursor-pointer flex items-center gap-2 disabled:opacity-75"
            >
              {isSubmitting ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>{t.adminSaveServiceBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Tab 4: Verify Domain tool */}
      {activeTab === 'verify' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs max-w-2xl">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-purple-700" />
            <span>आधिकारिक संप्रभु डोमेन सत्यापन परीक्षक (Domain Verifier)</span>
          </h3>
          <p className="text-xs text-slate-600">
            किसी भी पोर्टल का URL दर्ज करके जांचें कि क्या वह भारत सरकार का वास्तविक संप्रभु डोमेन (.gov.in / .nic.in) है।
          </p>

          <form onSubmit={handleTestDomain} className="flex gap-2">
            <input
              type="text"
              value={testUrl}
              onChange={e => setTestUrl(e.target.value)}
              placeholder="e.g. https://myaadhaar.uidai.gov.in or https://fake-yojana.xyz"
              className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
            >
              जांचें
            </button>
          </form>

          {testResult && (
            <div className={`p-4 rounded-xl border space-y-2 text-xs ${
              testResult.isOfficialGov
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}>
              <div className="flex items-center justify-between font-bold">
                <span>डोमेन: {testResult.domain}</span>
                <span className="px-2 py-0.5 rounded text-[11px] bg-white border">
                  विश्वास स्कोर: {testResult.trustScore}/100
                </span>
              </div>
              <p className="font-semibold">{language === 'hi' ? testResult.verificationNoteHi : testResult.verificationNoteEn}</p>
            </div>
          )}
        </div>
      )}

      {/* Tab: Search Analytics & Intelligence Gaps */}
      {activeTab === 'analytics' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">कुल नागरिक खोज (Total Searches)</span>
              <span className="text-3xl font-black text-slate-900 block mt-1">{searchAnalytics?.totalSearches ?? 0}</span>
              <span className="text-[11px] text-blue-600 font-semibold mt-1 block">समस्या-आधारित क्वेरीज़</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">शून्य परिणाम (Zero Results Gaps)</span>
              <span className="text-3xl font-black text-amber-600 block mt-1">{searchAnalytics?.zeroResultCount ?? 0}</span>
              <span className="text-[11px] text-slate-500 font-semibold mt-1 block">योजना सूची विस्तार हेतु संकेत</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">शीर्ष समस्या श्रेणी (Top Category)</span>
              <span className="text-xl font-bold text-purple-900 block mt-2 capitalize truncate">
                {searchAnalytics?.topCategories?.[0]?.category || 'General Welfare'}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
                {searchAnalytics?.topCategories?.[0]?.count ? `${searchAnalytics.topCategories[0].count} खोज` : 'सक्रिय'}
              </span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">हिंग्लिश / रोमन हिंदी शब्द</span>
              <span className="text-3xl font-black text-indigo-700 block mt-1">
                {searchAnalytics?.frequentHinglishTerms?.length ?? 0}
              </span>
              <span className="text-[11px] text-slate-500 font-semibold mt-1 block">स्वतः पहचानी गई शब्दावली</span>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-center gap-2 text-xs text-blue-900">
            <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
            <span>
              <strong>गोपनीयता नीति संरक्षण:</strong> जनसाथी किसी भी नागरिक का आधार नंबर, बैंक विवरण, नाम या व्यक्तिगत चैट इतिहास कभी लॉग नहीं करता। यहाँ केवल एकत्रित समस्या शब्दावली व श्रेणियाँ प्रदर्शित की जाती हैं ताकि योजना निर्देशिका को सुधारा जा सके।
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Common Problem Queries */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Search className="w-4 h-4 text-amber-600" />
                <span>सर्वाधिक खोजी गई नागरिक समस्याएँ (Top Problem Searches)</span>
              </h4>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {searchAnalytics?.commonProblemQueries && searchAnalytics.commonProblemQueries.length > 0 ? (
                  searchAnalytics.commonProblemQueries.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-xs">
                      <span className="font-semibold text-slate-800">"{item.query}"</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold">{item.count} बार</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">नागरिकों द्वारा खोजे जाने पर समस्याएँ यहाँ दिखाई देंगी।</p>
                )}
              </div>
            </div>

            {/* Frequent Hinglish & Roman Hindi Terms */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-indigo-600" />
                <span>लोकप्रिय हिंग्लिश व बोलचाल के शब्द (Hinglish Vocabulary)</span>
              </h4>
              <div className="flex flex-wrap gap-2 max-h-72 overflow-y-auto pt-1">
                {searchAnalytics?.frequentHinglishTerms && searchAnalytics.frequentHinglishTerms.length > 0 ? (
                  searchAnalytics.frequentHinglishTerms.map((term, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 font-medium">
                      {term.term} <span className="text-indigo-400 font-bold">({term.count})</span>
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">हिंग्लिश शब्दावली यहाँ एकत्रित होगी।</p>
                )}
              </div>
            </div>
          </div>

          {/* Recent Searches (Privacy-Conscious Aggregate Table) */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-900">हालिया समस्या खोज रिकॉर्ड (Recent Search Stream)</h4>
                <p className="text-[11px] text-slate-500">नागरिक पहचान मुक्त (Anonymized) लाइव खोज निगरानी</p>
              </div>
              <button
                onClick={loadAdminData}
                className="px-3 py-1 bg-white border border-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                ताज़ा करें
              </button>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {searchAnalytics?.recentSearches && searchAnalytics.recentSearches.length > 0 ? (
                searchAnalytics.recentSearches.map((log, idx) => (
                  <div key={idx} className="p-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-slate-900">"{log.query}"</span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] uppercase font-bold">
                        {log.category}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">
                        {log.language}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-400 text-[11px]">
                      <span>राज्य: {log.state || 'All India'}</span>
                      <span className={log.resultCount > 0 ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>
                        {log.resultCount} परिणाम
                      </span>
                      <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-slate-400 italic">
                  नागरिक खोज सत्र प्रारंभ होने पर लाइव रिकॉर्ड यहाँ प्रदर्शित होंगे।
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Audit Logs */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200">
            <h3 className="font-bold text-sm text-slate-900">{t.adminAuditLogs}</h3>
            <p className="text-[11px] text-slate-500">सभी प्रशासनिक परिवर्तन एवं सत्यापन घटनाओं का अपरिवर्तनीय रिकॉर्ड</p>
          </div>

          <div className="divide-y divide-slate-100 font-mono text-xs">
            {auditLogs.map(log => (
              <div key={log.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-purple-700">{log.action}</span>
                    <span className="text-slate-400">({log.targetId})</span>
                  </div>
                  <p className="text-slate-600 font-sans mt-0.5">{log.details}</p>
                </div>
                <div className="text-[11px] text-slate-400 shrink-0 text-right">
                  <div>{log.adminEmail}</div>
                  <div>{new Date(log.timestamp).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
