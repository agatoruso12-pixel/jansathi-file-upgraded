import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroSearch } from './components/HeroSearch';
import { CategoriesGrid } from './components/CategoriesGrid';
import { SearchResults } from './components/SearchResults';
import { AiExplanationModal } from './components/AiExplanationModal';
import { StateDirectoryModal } from './components/StateDirectoryModal';
import { DocumentChecklist } from './components/DocumentChecklist';
import { UserDashboard } from './components/UserDashboard';
import { DigitalLocker } from './components/DigitalLocker';
import { MyApplications } from './components/MyApplications';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { PersonalizedDiscovery } from './components/PersonalizedDiscovery';
import { EligibilityAssistant } from './components/EligibilityAssistant';
import { DocumentGuides } from './components/DocumentGuides';
import { ApplicationGuideModal } from './components/ApplicationGuideModal';
import { FamilyProfiles } from './components/FamilyProfiles';
import { NearbyCenters } from './components/NearbyCenters';
import { HelplineDirectory } from './components/HelplineDirectory';
import { FormFillingAssistant } from './components/FormFillingAssistant';
import { I18nProvider, useTranslation } from './lib/i18n';
import { auth, onAuthStateChanged, User, db } from './lib/firebase';
import { doc, setDoc, deleteDoc, getDocs, collection } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from './lib/firestoreErrors';
import { SearchResultItem, GovernmentService, DetectedConceptMeta, LockerDocument, FollowUpQuestion } from './types';
import { VERIFIED_GOVERNMENT_CATALOGUE } from './data/verifiedCatalogue';
import { analyzeSearchIntent } from './lib/searchIntelligence';
import { AlertCircle, RefreshCw } from 'lucide-react';


function MainApp() {
  const { language, t } = useTranslation();
  
  // App navigation state
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [detectedConcept, setDetectedConcept] = useState<DetectedConceptMeta | null>(null);
  const [isLiveSearch, setIsLiveSearch] = useState<boolean>(false);
  const [searchProviderNote, setSearchProviderNote] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  // Problem-based search states
  const [followUpQuestions, setFollowUpQuestions] = useState<FollowUpQuestion[]>([]);
  const [problemSummaryHi, setProblemSummaryHi] = useState<string>('');
  const [problemSummaryEn, setProblemSummaryEn] = useState<string>('');
  const [detectedLanguage, setDetectedLanguage] = useState<string>('');
  const [mostRelevantSchemes, setMostRelevantSchemes] = useState<SearchResultItem[]>([]);
  const [relatedSchemes, setRelatedSchemes] = useState<SearchResultItem[]>([]);
  const [governmentServices, setGovernmentServices] = useState<SearchResultItem[]>([]);
  const [requiredDocumentsList, setRequiredDocumentsList] = useState<string[]>([]);
  const [officialPortals, setOfficialPortals] = useState<SearchResultItem[]>([]);

  // Digital locker documents cache for notification center alerts
  const [lockerDocuments, setLockerDocuments] = useState<LockerDocument[]>(() => {
    try {
      const cached = localStorage.getItem('jansaathi_cached_documents');
      if (cached) return JSON.parse(cached);
    } catch {}
    return [];
  });

  // Modals
  const [stateModalOpen, setStateModalOpen] = useState<boolean>(false);
  const [aiExplainItem, setAiExplainItem] = useState<SearchResultItem | null>(null);
  const [applicationGuideItem, setApplicationGuideItem] = useState<SearchResultItem | null>(null);

  // Race condition guard using AbortController
  const abortControllerRef = useRef<AbortController | null>(null);

  // User Data: Saved Services & Document Checklist
  const [savedServiceIds, setSavedServiceIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('jansaathi_saved_ids');
      if (stored) return new Set(JSON.parse(stored));
    } catch {}
    return new Set(['pm-kisan', 'ayushman-bharat-pmjay']);
  });

  const [checklist, setChecklist] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem('jansaathi_checklist');
      if (stored) return JSON.parse(stored);
    } catch {}
    return { aadhaar: true, pan: true, bank_passbook: true, photos: true };
  });

  // Track Firebase auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        loadUserFirestoreData(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const loadUserFirestoreData = async (uid: string) => {
    try {
      const savedDocs = await getDocs(collection(db, 'users', uid, 'savedServices'));
      const ids = new Set<string>();
      savedDocs.forEach(docSnap => ids.add(docSnap.id));
      if (ids.size > 0) {
        setSavedServiceIds(ids);
      }

      // Fetch user documents for smart expiry notifications
      const docsSnap = await getDocs(collection(db, 'users', uid, 'documents'));
      const docsList: LockerDocument[] = [];
      docsSnap.forEach(dSnap => {
        docsList.push({ id: dSnap.id, ...dSnap.data() } as LockerDocument);
      });
      if (docsList.length > 0) {
        setLockerDocuments(docsList);
        localStorage.setItem('jansaathi_cached_documents', JSON.stringify(docsList));
      }
    } catch {
      // Offline fallback
    }
  };


  /**
   * Search execution with AbortController, input validation, and robust error handling
   */
  const performSearch = useCallback(async (queryOverride?: string, stateOverride?: string, categoryOverride?: string) => {
    const q = queryOverride !== undefined ? queryOverride : searchQuery;
    const st = stateOverride !== undefined ? stateOverride : selectedState;
    const cat = categoryOverride !== undefined ? categoryOverride : selectedCategory;

    // Input length validation
    const sanitizedQuery = (q || '').slice(0, 120).trim();

    // Abort previous in-flight search request to prevent race conditions
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsSearching(true);
    setSearchError(null);

    try {
      const params = new URLSearchParams();
      if (sanitizedQuery) params.set('q', sanitizedQuery);
      if (st && st !== 'ALL') params.set('state', st);
      if (cat && cat !== 'all') params.set('category', cat);

      const res = await fetch(`/api/search?${params.toString()}`, {
        signal: controller.signal
      });

      if (!res.ok) {
        throw new Error(`Search failed with status ${res.status}`);
      }

      const data = await res.json();
      setSearchResults(data.results || []);
      setIsLiveSearch(Boolean(data.isLiveSearch));
      setSearchProviderNote(data.searchProviderNote || '');
      setDetectedConcept(data.detectedConcept || null);
      setFollowUpQuestions(data.followUpQuestions || []);
      setProblemSummaryHi(data.problemSummaryHi || '');
      setProblemSummaryEn(data.problemSummaryEn || '');
      setDetectedLanguage(data.detectedLanguage || '');
      setMostRelevantSchemes(data.mostRelevantSchemes || []);
      setRelatedSchemes(data.relatedSchemes || []);
      setGovernmentServices(data.governmentServices || []);
      setRequiredDocumentsList(data.requiredDocumentsList || []);
      setOfficialPortals(data.officialPortals || []);
    } catch (err: unknown) {
      if ((err as Error)?.name === 'AbortError') {
        // Request was aborted by a newer search; ignore
        return;
      }
      console.error('Search request error:', err);
      setSearchError('सरकारी पोर्टलों से संपर्क में बाधा आई। सत्यापित स्थानीय निर्देशिका से परिणाम दर्शाए जा रहे हैं।');

      // Local semantic intent analysis fallback
      const localIntent = analyzeSearchIntent(sanitizedQuery);
      if (localIntent.detectedConcept) {
        setDetectedConcept({
          id: localIntent.detectedConcept.id,
          titleHi: localIntent.detectedConcept.conceptTitleHi,
          titleEn: localIntent.detectedConcept.conceptTitleEn,
          descHi: localIntent.detectedConcept.conceptDescHi,
          descEn: localIntent.detectedConcept.conceptDescEn,
          primaryCategory: localIntent.detectedConcept.primaryCategory,
          suggestedSchemeIds: localIntent.detectedConcept.suggestedSchemeIds
        });
      } else {
        setDetectedConcept(null);
      }

      // Honest fallback directly to verified catalogue with intent prioritization
      const filtered = VERIFIED_GOVERNMENT_CATALOGUE
        .filter(s => {
          if (cat !== 'all' && s.category !== cat) return false;
          if (st !== 'ALL' && !s.applicableStates.includes('ALL') && !s.applicableStates.includes(st)) return false;
          if (!sanitizedQuery) return true;
          if (localIntent.suggestedSchemeIds.includes(s.id)) return true;
          const text = [s.titleHi, s.titleEn, s.shortDescHi, s.shortDescEn, s.category].join(' ').toLowerCase();
          return localIntent.expandedKeywords.some(kw => text.includes(kw));
        })
        .map(s => ({
          id: s.id,
          title: language === 'hi' ? s.titleHi : s.titleEn,
          originalTitle: s.titleEn,
          description: language === 'hi' ? s.shortDescHi : s.shortDescEn,
          url: s.officialUrl,
          domain: s.sourceDomain,
          sourceType: 'local_catalogue' as const,
          isOfficialGov: true,
          category: s.category,
          applicableStates: s.applicableStates,
          lastChecked: s.lastReviewed,
          serviceId: s.id
        }));

      // Sort suggested schemes first
      if (localIntent.suggestedSchemeIds.length > 0) {
        filtered.sort((a, b) => {
          const aIdx = localIntent.suggestedSchemeIds.indexOf(a.id);
          const bIdx = localIntent.suggestedSchemeIds.indexOf(b.id);
          if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
          if (aIdx !== -1) return -1;
          if (bIdx !== -1) return 1;
          return 0;
        });
      }

      setSearchResults(filtered);
      setIsLiveSearch(false);
      setSearchProviderNote('जनसाथी सत्यापित निर्देशिका (स्थानीय बैकअप)');

    } finally {
      setIsSearching(false);
    }
  }, [searchQuery, selectedState, selectedCategory, language]);

  // Coordinated effect: Runs once on mount or when language changes
  useEffect(() => {
    performSearch();
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [language]);

  // Handler for state change
  const handleStateChange = (newState: string) => {
    setSelectedState(newState);
    performSearch(searchQuery, newState, selectedCategory);
  };

  // Handler for category change
  const handleCategoryChange = (newCategory: string) => {
    setSelectedCategory(newCategory);
    performSearch(searchQuery, selectedState, newCategory);
  };

  // Handler for answering smart follow-up questions
  const handleAnswerFollowUp = (paramKey: string, value: string) => {
    if (paramKey === 'state') {
      handleStateChange(value);
      performSearch(searchQuery, value, selectedCategory);
    } else if (paramKey === 'daughter_age') {
      const refined = `${searchQuery} ${value === '0_10' ? 'सुकन्या समृद्धि 0-10 वर्ष' : value === '10_18' ? 'स्कूल स्कॉलरशिप 10-18 वर्ष' : 'कॉलेज उच्च शिक्षा'}`;
      setSearchQuery(refined);
      performSearch(refined, selectedState, selectedCategory);
    } else if (paramKey === 'farmer_type') {
      const refined = `${searchQuery} ${value === 'crop_insurance' ? 'फसल बीमा क्लेम' : value === 'pm_kisan' ? 'पीएम किसान ₹6000' : 'किसान क्रेडिट कार्ड KCC'}`;
      setSearchQuery(refined);
      performSearch(refined, selectedState, selectedCategory);
    } else if (paramKey === 'student_class') {
      const refined = `${searchQuery} ${value === 'post_matric' ? '10th pass scholarship' : value === 'pre_matric' ? 'प्री-मैट्रिक' : 'कॉलेज उच्च शिक्षा'}`;
      setSearchQuery(refined);
      performSearch(refined, selectedState, selectedCategory);
    } else if (paramKey === 'land_size') {
      const refined = `${searchQuery} ${value === 'khatauni_copy' ? 'खतौनी नकल ऑनलाइन' : value === 'khasra_map' ? 'खसरा भू-नक्शा' : 'दाखिल खारिज'}`;
      setSearchQuery(refined);
      performSearch(refined, selectedState, selectedCategory);
    } else if (paramKey === 'beneficiary_type') {
      const refined = `${searchQuery} ${value === '70_plus' ? '70+ वय वंदना कार्ड' : '60+ वृद्धावस्था पेंशन'}`;
      setSearchQuery(refined);
      performSearch(refined, selectedState, selectedCategory);
    }
  };

  // Handler for query search submit
  const handleSearchSubmit = (q?: string) => {
    performSearch(q !== undefined ? q : searchQuery, selectedState, selectedCategory);
  };

  // Toggle Save Service
  const handleToggleSaveService = async (service: SearchResultItem) => {
    const id = service.serviceId || service.id;
    const nextSaved = new Set(savedServiceIds);
    const willSave = !nextSaved.has(id);

    if (willSave) {
      nextSaved.add(id);
    } else {
      nextSaved.delete(id);
    }

    setSavedServiceIds(nextSaved);
    localStorage.setItem('jansaathi_saved_ids', JSON.stringify(Array.from(nextSaved)));

    if (currentUser) {
      const path = `users/${currentUser.uid}/savedServices/${id}`;
      try {
        if (willSave) {
          await setDoc(doc(db, 'users', currentUser.uid, 'savedServices', id), {
            serviceId: id,
            userId: currentUser.uid,
            titleHi: service.title,
            titleEn: service.originalTitle || service.title,
            category: service.category || 'general',
            officialUrl: service.url,
            savedAt: new Date().toISOString()
          });
        } else {
          await deleteDoc(doc(db, 'users', currentUser.uid, 'savedServices', id));
        }
      } catch (err) {
        handleFirestoreError(err, willSave ? OperationType.CREATE : OperationType.DELETE, path);
      }
    }
  };

  // Toggle Document in Checklist
  const handleToggleDocument = async (docId: string) => {
    const nextChecklist = {
      ...checklist,
      [docId]: !checklist[docId]
    };
    setChecklist(nextChecklist);
    localStorage.setItem('jansaathi_checklist', JSON.stringify(nextChecklist));

    if (currentUser) {
      const path = `users/${currentUser.uid}/checklist/${docId}`;
      try {
        await setDoc(doc(db, 'users', currentUser.uid, 'checklist', docId), {
          documentId: docId,
          userId: currentUser.uid,
          hasDocument: nextChecklist[docId],
          updatedAt: new Date().toISOString()
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
  };

  const savedCatalogueList = VERIFIED_GOVERNMENT_CATALOGUE.filter(s => savedServiceIds.has(s.id));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* Header */}
      <Header
        currentUser={currentUser}
        savedCount={savedServiceIds.size}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedState={selectedState}
        setSelectedState={handleStateChange}
        onOpenStateModal={() => setStateModalOpen(true)}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        documents={lockerDocuments}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            <HeroSearch
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={handleSearchSubmit}
              selectedState={selectedState}
              setSelectedState={handleStateChange}
              selectedCategory={selectedCategory}
              setSelectedCategory={handleCategoryChange}
              isLoading={isSearching}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />

            {/* Error Banner if search had issues */}
            {searchError && (
              <div className="max-w-5xl mx-auto px-4 mt-4">
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-800">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{searchError}</span>
                  </div>
                  <button
                    onClick={() => performSearch()}
                    className="flex items-center gap-1 font-bold text-amber-900 hover:underline cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>पुनः प्रयास करें</span>
                  </button>
                </div>
              </div>
            )}

            {/* If user searched or filtered, display search results on top */}
            {(searchQuery.trim() || selectedCategory !== 'all') ? (
              <SearchResults
                results={searchResults}
                isLiveSearch={isLiveSearch}
                searchProviderNote={searchProviderNote}
                isLoading={isSearching}
                savedServiceIds={savedServiceIds}
                detectedConcept={detectedConcept}
                onToggleSaveService={handleToggleSaveService}
                onOpenAiExplain={(item) => setAiExplainItem(item)}
                onOpenApplicationGuide={(item) => setApplicationGuideItem(item)}
                onSelectCategory={handleCategoryChange}
                followUpQuestions={followUpQuestions}
                problemSummaryHi={problemSummaryHi}
                problemSummaryEn={problemSummaryEn}
                detectedLanguage={detectedLanguage}
                mostRelevantSchemes={mostRelevantSchemes}
                relatedSchemes={relatedSchemes}
                governmentServices={governmentServices}
                requiredDocumentsList={requiredDocumentsList}
                officialPortals={officialPortals}
                onAnswerFollowUp={handleAnswerFollowUp}
                searchQuery={searchQuery}
                selectedState={selectedState}
              />
            ) : null}

            {/* Categories Sector Grid */}
            <CategoriesGrid
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
            />

            {/* Default verified catalogue listing if no search is active */}
            {!searchQuery.trim() && selectedCategory === 'all' && (
              <div className="border-t border-slate-200 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                    प्रमुख एवं लोकप्रिय सरकारी योजनाएं
                  </span>
                </div>
                <SearchResults
                  results={searchResults}
                  isLiveSearch={isLiveSearch}
                  searchProviderNote={searchProviderNote}
                  isLoading={isSearching}
                  savedServiceIds={savedServiceIds}
                  detectedConcept={detectedConcept}
                  onToggleSaveService={handleToggleSaveService}
                  onOpenAiExplain={(item) => setAiExplainItem(item)}
                  onOpenApplicationGuide={(item) => setApplicationGuideItem(item)}
                  onSelectCategory={handleCategoryChange}
                  followUpQuestions={followUpQuestions}
                  problemSummaryHi={problemSummaryHi}
                  problemSummaryEn={problemSummaryEn}
                  detectedLanguage={detectedLanguage}
                  mostRelevantSchemes={mostRelevantSchemes}
                  relatedSchemes={relatedSchemes}
                  governmentServices={governmentServices}
                  requiredDocumentsList={requiredDocumentsList}
                  officialPortals={officialPortals}
                  onAnswerFollowUp={handleAnswerFollowUp}
                  searchQuery={searchQuery}
                  selectedState={selectedState}
                />
              </div>
            )}
          </div>
        )}


        {activeTab === 'services' && (
          <div className="py-6">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
              <h2 className="text-2xl font-bold font-serif text-slate-900">
                {t.navServices}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                सभी केंद्रीय एवं राज्य स्तरीय सत्यापित योजनाएं एवं प्रक्रिया
              </p>
            </div>
            <SearchResults
              results={searchResults}
              isLiveSearch={isLiveSearch}
              searchProviderNote={searchProviderNote}
              isLoading={isSearching}
              savedServiceIds={savedServiceIds}
              detectedConcept={detectedConcept}
              onToggleSaveService={handleToggleSaveService}
              onOpenAiExplain={(item) => setAiExplainItem(item)}
              onOpenApplicationGuide={(item) => setApplicationGuideItem(item)}
              onSelectCategory={handleCategoryChange}
              followUpQuestions={followUpQuestions}
              problemSummaryHi={problemSummaryHi}
              problemSummaryEn={problemSummaryEn}
              detectedLanguage={detectedLanguage}
              mostRelevantSchemes={mostRelevantSchemes}
              relatedSchemes={relatedSchemes}
              governmentServices={governmentServices}
              requiredDocumentsList={requiredDocumentsList}
              officialPortals={officialPortals}
              onAnswerFollowUp={handleAnswerFollowUp}
              searchQuery={searchQuery}
              selectedState={selectedState}
            />
          </div>
        )}

        {/* Personalized Services Discovery ("आपके लिए सरकारी योजनाएँ") */}
        {activeTab === 'discovery' && (
          <PersonalizedDiscovery
            selectedState={selectedState}
            setSelectedState={handleStateChange}
            savedServiceIds={savedServiceIds}
            onToggleSaveService={handleToggleSaveService}
            onOpenAiExplain={(item) => setAiExplainItem(item)}
          />
        )}

        {/* Family Profiles ("मेरा परिवार") */}
        {activeTab === 'family' && (
          <FamilyProfiles
            currentUser={currentUser}
            onOpenAuthModal={() => setAuthModalOpen(true)}
            onOpenAiExplain={(item) => setAiExplainItem(item)}
            savedServiceIds={savedServiceIds}
            onToggleSaveService={handleToggleSaveService}
          />
        )}

        {/* Form Filling Assistant ("फॉर्म भरने में सहायता") */}
        {activeTab === 'form_assistant' && (
          <FormFillingAssistant />
        )}

        {/* Nearby Centers & Helpdesks ("नजदीकी जन सेवा केंद्र") */}
        {activeTab === 'centers' && (
          <NearbyCenters />
        )}

        {/* Emergency & Welfare Helpline Directory ("सरकारी हेल्पलाइन") */}
        {activeTab === 'helplines' && (
          <HelplineDirectory />
        )}

        {/* Scheme Eligibility Assistant */}
        {activeTab === 'eligibility' && (
          <EligibilityAssistant />
        )}

        {/* Government Document Guides */}
        {activeTab === 'guides' && (
          <DocumentGuides />
        )}


        {/* 3. My Digital Documents (मेरा डिजिटल दस्तावेज़) */}
        {activeTab === 'locker' && (
          <DigitalLocker
            currentUser={currentUser}
            onOpenAuthModal={() => setAuthModalOpen(true)}
            onNavigateApplications={() => setActiveTab('applications')}
          />
        )}

        {/* 4. Saved Services (सहेजी गई सेवाएं) */}
        {activeTab === 'saved' && (
          <UserDashboard
            currentUser={currentUser}
            savedServices={savedCatalogueList}
            subView="saved"
            onRemoveSavedService={(id) => {
              const item = VERIFIED_GOVERNMENT_CATALOGUE.find(s => s.id === id);
              if (item) {
                handleToggleSaveService({
                  id: item.id,
                  title: item.titleHi,
                  description: item.shortDescHi,
                  url: item.officialUrl,
                  domain: item.sourceDomain,
                  sourceType: item.sourceType,
                  isOfficialGov: true,
                  category: item.category
                });
              }
            }}
            onOpenAiExplain={(item) => setAiExplainItem(item)}
            onNavigateHome={() => setActiveTab('home')}
            selectedState={selectedState}
            setSelectedState={handleStateChange}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}

        {/* 5. My Applications (मेरे सरकारी आवेदन) */}
        {activeTab === 'applications' && (
          <MyApplications
            currentUser={currentUser}
            onOpenAuthModal={() => setAuthModalOpen(true)}
            onNavigateLocker={() => setActiveTab('locker')}
          />
        )}

        {/* 6. My Profile (मेरी प्रोफाइल) */}
        {activeTab === 'profile' && (
          <UserDashboard
            currentUser={currentUser}
            savedServices={savedCatalogueList}
            subView="profile"
            onRemoveSavedService={(id) => {
              const item = VERIFIED_GOVERNMENT_CATALOGUE.find(s => s.id === id);
              if (item) {
                handleToggleSaveService({
                  id: item.id,
                  title: item.titleHi,
                  description: item.shortDescHi,
                  url: item.officialUrl,
                  domain: item.sourceDomain,
                  sourceType: item.sourceType,
                  isOfficialGov: true,
                  category: item.category
                });
              }
            }}
            onOpenAiExplain={(item) => setAiExplainItem(item)}
            onNavigateHome={() => setActiveTab('home')}
            selectedState={selectedState}
            setSelectedState={handleStateChange}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}

        {/* 7. Settings (सेटिंग्स) */}
        {activeTab === 'settings' && (
          <UserDashboard
            currentUser={currentUser}
            savedServices={savedCatalogueList}
            subView="settings"
            onRemoveSavedService={(id) => {
              const item = VERIFIED_GOVERNMENT_CATALOGUE.find(s => s.id === id);
              if (item) {
                handleToggleSaveService({
                  id: item.id,
                  title: item.titleHi,
                  description: item.shortDescHi,
                  url: item.officialUrl,
                  domain: item.sourceDomain,
                  sourceType: item.sourceType,
                  isOfficialGov: true,
                  category: item.category
                });
              }
            }}
            onOpenAiExplain={(item) => setAiExplainItem(item)}
            onNavigateHome={() => setActiveTab('home')}
            selectedState={selectedState}
            setSelectedState={handleStateChange}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}

        {/* Legacy / Direct Dashboard */}
        {activeTab === 'dashboard' && (
          <UserDashboard
            currentUser={currentUser}
            savedServices={savedCatalogueList}
            subView="saved"
            onRemoveSavedService={(id) => {
              const item = VERIFIED_GOVERNMENT_CATALOGUE.find(s => s.id === id);
              if (item) {
                handleToggleSaveService({
                  id: item.id,
                  title: item.titleHi,
                  description: item.shortDescHi,
                  url: item.officialUrl,
                  domain: item.sourceDomain,
                  sourceType: item.sourceType,
                  isOfficialGov: true,
                  category: item.category
                });
              }
            }}
            onOpenAiExplain={(item) => setAiExplainItem(item)}
            onNavigateHome={() => setActiveTab('home')}
            selectedState={selectedState}
            setSelectedState={handleStateChange}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}

        {/* Document Readiness Checklist */}
        {activeTab === 'checklist' && (
          <DocumentChecklist
            checklist={checklist}
            onToggleDocument={handleToggleDocument}
            onSelectService={(service) => {
              setAiExplainItem({
                id: service.id,
                title: service.titleHi,
                originalTitle: service.titleEn,
                description: service.shortDescHi,
                url: service.officialUrl,
                domain: service.sourceDomain,
                sourceType: service.sourceType,
                isOfficialGov: true,
                category: service.category
              });
            }}
          />
        )}

        {/* Admin Panel */}
        {activeTab === 'admin' && (
          <AdminPanel
            currentUser={currentUser}
            onNavigateHome={() => setActiveTab('home')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* State Selection Directory Modal */}
      <StateDirectoryModal
        isOpen={stateModalOpen}
        onClose={() => setStateModalOpen(false)}
        selectedState={selectedState}
        onSelectState={handleStateChange}
      />

      {/* AI Explanation Modal */}
      <AiExplanationModal
        item={aiExplainItem}
        onClose={() => setAiExplainItem(null)}
      />

      {/* Application Guide Step-by-Step Modal */}
      <ApplicationGuideModal
        item={applicationGuideItem}
        onClose={() => setApplicationGuideItem(null)}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
        }}
      />

    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <MainApp />
    </I18nProvider>
  );
}
