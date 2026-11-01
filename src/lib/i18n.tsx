import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

export interface Translations {
  // Brand & Header
  brandName: string;
  tagline: string;
  slogan: string;
  freeServiceNotice: string;
  navHome: string;
  navServices: string;
  navChecklist: string;
  navStates: string;
  navDashboard: string;
  navLocker: string;
  navSavedServices: string;
  navApplications: string;
  navProfile: string;
  navSettings: string;
  navAdmin: string;
  navDiscovery: string;
  navEligibility: string;
  navGuides: string;
  navNotifications: string;
  navFamily: string;
  navCenters: string;
  navHelpline: string;
  navFormAssistant: string;
  navAppGuide: string;
  simpleModeTitle: string;
  simpleModeDesc: string;
  listenReadAloud: string;
  voiceSearchTitle: string;
  loginBtn: string;
  logoutBtn: string;
  guestUser: string;
  myAccount: string;
  switchLang: string;
  selectedState: string;
  allIndia: string;
  changeState: string;

  // Digital Locker
  lockerTitle: string;
  lockerSubtitle: string;
  lockerTotalDocs: string;
  lockerCategoriesCount: string;
  lockerExpiringNotice: string;
  lockerUploadBtn: string;
  lockerSearchPlaceholder: string;
  lockerFilterCategory: string;
  lockerSortBy: string;
  lockerSortNewest: string;
  lockerSortOldest: string;
  lockerSortName: string;
  lockerFavoritesOnly: string;
  lockerNoDocsTitle: string;
  lockerNoDocsDesc: string;
  lockerUploadModalTitle: string;
  lockerDocTitleLabel: string;
  lockerCategoryLabel: string;
  lockerSubcategoryLabel: string;
  lockerSelectFileLabel: string;
  lockerCameraOption: string;
  lockerIssueDateLabel: string;
  lockerExpiryDateLabel: string;
  lockerNotesLabel: string;
  lockerPrivacyConsentNotice: string;
  lockerMaskedAadhaarNotice: string;
  lockerSaveDocBtn: string;
  lockerUploadingMsg: string;
  lockerPreviewModalTitle: string;
  lockerDownloadBtn: string;
  lockerDeleteBtn: string;
  lockerConfirmDelete: string;
  lockerReplaceDocBtn: string;
  lockerCustomFolders: string;
  lockerCreateFolder: string;
  lockerMoveFolder: string;
  lockerFolderCreatedSuccess: string;
  lockerDocSavedSuccess: string;
  lockerDocDeletedSuccess: string;
  lockerEditDocBtn: string;
  lockerEditModalTitle: string;
  lockerExportAllBtn: string;
  lockerExportSuccess: string;
  lockerMoveFolderSuccess: string;
  lockerSecurityNotice: string;
  lockerRequiresAuthTitle: string;
  lockerRequiresAuthDesc: string;
  lockerApplicationTrackingTitle: string;
  lockerApplicationTrackingDesc: string;
  lockerNoApplicationsYet: string;

  // Search Engine
  searchPlaceholder: string;
  searchButton: string;
  searchPromptVoice: string;
  popularSearchesLabel: string;
  searchEx1: string;
  searchEx2: string;
  searchEx3: string;
  searchEx4: string;
  searchEx5: string;
  searchEx6: string;
  searchingStatus: string;
  resultsFound: string;
  noResultsTitle: string;
  noResultsDesc: string;
  liveSearchSource: string;
  verifiedCatalogueSource: string;
  officialGovBadge: string;
  verificationPendingBadge: string;
  otherSourceBadge: string;
  lastCheckedLabel: string;
  domainLabel: string;
  stateLabel: string;

  // Actions & AI Explanation
  btnExplainAi: string;
  btnStepByStep: string;
  btnChecklist: string;
  btnSaveService: string;
  btnSaved: string;
  btnVisitOfficialPortal: string;
  portalWarningModal: string;
  aiModalTitle: string;
  aiModalSubtitle: string;
  aiGenerating: string;
  aiSectionSummary: string;
  aiSectionEligibility: string;
  aiSectionDocuments: string;
  aiSectionSteps: string;
  aiSectionFees: string;
  aiSectionAdvisory: string;
  aiSectionSources: string;
  officialAdvisoryText: string;
  closeBtn: string;

  // Categories & Filters
  allCategories: string;
  filterByState: string;
  filterByCategory: string;
  centralSchemes: string;
  stateSchemes: string;
  clearFilters: string;

  // Document Readiness Checklist
  checklistTitle: string;
  checklistSubtitle: string;
  readinessScore: string;
  readyToApplyCount: string;
  tickDocumentsDesc: string;
  iHaveThisDocument: string;
  missingThisDocument: string;
  eligibleSchemesTitle: string;
  missingDocsForScheme: string;
  whereToGetDoc: string;
  issuingAuthority: string;

  // User Dashboard
  dashboardTitle: string;
  savedServicesTab: string;
  myChecklistTab: string;
  myProfileTab: string;
  noSavedServices: string;
  browseServicesBtn: string;
  profileStateSetting: string;
  profileLangSetting: string;
  savePreferencesBtn: string;
  preferencesSavedSuccess: string;

  // Admin Dashboard
  adminPanelTitle: string;
  adminOverview: string;
  adminManageServices: string;
  adminAddService: string;
  adminAuditLogs: string;
  adminTotalServices: string;
  adminPublishedCount: string;
  adminStatesCount: string;
  adminSystemStatus: string;
  adminFormTitleHi: string;
  adminFormTitleEn: string;
  adminFormCategory: string;
  adminFormLevel: string;
  adminFormOfficialUrl: string;
  adminFormDescHi: string;
  adminFormDescEn: string;
  adminFormFee: string;
  adminPublishToggle: string;
  adminSaveServiceBtn: string;
  adminEditBtn: string;
  adminDeleteBtn: string;
  adminPublished: string;
  adminDraft: string;
  adminUnpublished: string;
  adminUnauthorized: string;
  adminUnauthorizedDesc: string;

  // Footer & Compliance
  footerDisclaimersTitle: string;
  footerDisclaimerText: string;
  footerFreeGuarantee: string;
  footerNationalHelplineTitle: string;
  footerHelplineAadhaar: string;
  footerHelplineAyushman: string;
  footerHelplineCyber: string;
  footerHelplineKisan: string;
  footerRights: string;
  footerSourceVerificationNote: string;

  // Auth Dialog
  authModalTitle: string;
  authModalSubtitle: string;
  authGoogleBtn: string;
  authGuestBtn: string;
  authPrivacyAssurance: string;
  authNoSensitiveData: string;

  // Common Feedback
  loadingText: string;
  errorOccurred: string;
  retryBtn: string;
  copiedToast: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  hi: {
    // Brand & Header
    brandName: 'जनसाथी (JANSAATHI)',
    tagline: 'सरकारी सेवाओं की सही जानकारी, अब आपकी अपनी भाषा में।',
    slogan: 'सत्यापित पोर्टल • पारदर्शी मार्गदर्शन • 100% निःशुल्क',
    freeServiceNotice: 'नागरिक सूचना: यह मंच सभी नागरिकों के लिए पूर्णतः निःशुल्क है। किसी भी मध्यस्थ को शुल्क न दें।',
    navHome: 'होम',
    navServices: 'सरकारी सेवाएं',
    navChecklist: 'दस्तावेज चेकलिस्ट',
    navStates: 'राज्य व केंद्र शासित प्रदेश',
    navDashboard: 'डैशबोर्ड',
    navLocker: 'मेरा डिजिटल दस्तावेज़',
    navSavedServices: 'सहेजी गई सेवाएं',
    navApplications: 'मेरे आवेदन',
    navProfile: 'मेरी प्रोफाइल',
    navSettings: 'सेटिंग्स',
    navAdmin: 'प्रशासन (Admin)',
    navDiscovery: 'आपके लिए योजनाएँ',
    navEligibility: 'पात्रता जांचें',
    navGuides: 'दस्तावेज़ मार्गदर्शिका',
    navNotifications: 'सूचना केंद्र',
    navFamily: 'मेरा परिवार',
    navCenters: 'नजदीकी केंद्र',
    navHelpline: 'हेल्पलाइन',
    navFormAssistant: 'फॉर्म सहायता',
    navAppGuide: 'आवेदन गाइड',
    simpleModeTitle: 'सरल भाषा मोड',
    simpleModeDesc: 'कठिन सरकारी शब्दों को आसान बोलचाल में समझें',
    listenReadAloud: 'सुनकर समझें',
    voiceSearchTitle: 'वॉइस सर्च',
    loginBtn: 'लॉगिन करें',
    logoutBtn: 'लॉग आउट',
    guestUser: 'नागरिक अतिथि',
    myAccount: 'मेरा खाता',
    switchLang: 'English',
    selectedState: 'राज्य:',
    allIndia: 'संपूर्ण भारत (केंद्र व सभी राज्य)',
    changeState: 'राज्य बदलें',

    // Digital Locker (मेरा डिजिटल दस्तावेज़)
    lockerTitle: 'मेरा डिजिटल दस्तावेज़ (My Digital Locker)',
    lockerSubtitle: 'अपने सभी आवश्यक व्यक्तिगत, सरकारी एवं संपत्ति संबंधी दस्तावेजों को एक सुरक्षित स्थान पर रखें, व्यवस्थित करें और कभी भी डाउनलोड करें।',
    lockerTotalDocs: 'कुल सुरक्षित दस्तावेज़',
    lockerCategoriesCount: 'सक्रिय श्रेणियां',
    lockerExpiringNotice: 'दस्तावेज़ जिनकी वैधता शीघ्र समाप्त हो रही है',
    lockerUploadBtn: 'नया दस्तावेज़ अपलोड करें',
    lockerSearchPlaceholder: 'दस्तावेज़ नाम या विवरण से खोजें...',
    lockerFilterCategory: 'श्रेणी चुनें',
    lockerSortBy: 'क्रमबद्ध करें',
    lockerSortNewest: 'नवीनतम पहले',
    lockerSortOldest: 'पुरातन पहले',
    lockerSortName: 'नाम (A-Z)',
    lockerFavoritesOnly: 'केवल पसंदीदा (Starred)',
    lockerNoDocsTitle: 'इस श्रेणी में कोई दस्तावेज़ नहीं है',
    lockerNoDocsDesc: 'अपने महत्वपूर्ण सरकारी कागजात, मार्कशीट, भूमि रिकॉर्ड या आईडी कार्ड सुरक्षित रखने के लिए ऊपर "नया दस्तावेज़ अपलोड करें" पर क्लिक करें।',
    lockerUploadModalTitle: 'डिजिटल लॉकर में दस्तावेज़ सुरक्षित करें',
    lockerDocTitleLabel: 'दस्तावेज़ का शीर्षक / नाम *',
    lockerCategoryLabel: 'दस्तावेज़ की मुख्य श्रेणी *',
    lockerSubcategoryLabel: 'दस्तावेज़ का प्रकार (Subcategory) *',
    lockerSelectFileLabel: 'दस्तावेज़ फाइल चुनें (PDF, JPG, PNG - अधिकतम 15MB) *',
    lockerCameraOption: 'कैमरे से फोटो खींचें',
    lockerIssueDateLabel: 'जारी होने की तिथि (Issue Date)',
    lockerExpiryDateLabel: 'वैधता समाप्ति तिथि (Expiry Date)',
    lockerNotesLabel: 'अतिरिक्त विवरण / नोट्स (वैकल्पिक)',
    lockerPrivacyConsentNotice: 'गोपनीयता सहमति: आपके दस्तावेज़ पूर्णतः निजी और एन्क्रिप्टेड हैं। केवल आप ही अपने लॉगिन खाते से इन्हें देख या डाउनलोड कर सकते हैं।',
    lockerMaskedAadhaarNotice: 'सुरक्षा सूचना: आधार कार्ड अपलोड करते समय कृपया मास्क्ड आधार (Masked Aadhaar) का उपयोग करें जिसमें पहले 8 अंक गुप्त (xxxx-xxxx) हों।',
    lockerSaveDocBtn: 'लॉकर में सुरक्षित सहेजें',
    lockerUploadingMsg: 'दस्तावेज़ सुरक्षित रूप से अपलोड हो रहा है...',
    lockerPreviewModalTitle: 'दस्तावेज़ पूर्वावलोकन',
    lockerDownloadBtn: 'डाउनलोड करें',
    lockerDeleteBtn: 'स्थायी रूप से हटाएं',
    lockerConfirmDelete: 'क्या आप वाकई इस दस्तावेज़ को स्थायी रूप से हटाना चाहते हैं? यह क्रिया वापस नहीं ली जा सकती।',
    lockerReplaceDocBtn: 'दस्तावेज़ बदलें',
    lockerCustomFolders: 'कस्टम फोल्डर',
    lockerCreateFolder: 'नया फोल्डर बनाएं',
    lockerMoveFolder: 'फोल्डर में ले जाएं',
    lockerFolderCreatedSuccess: 'नया फोल्डर सफलतापूर्वक बनाया गया!',
    lockerDocSavedSuccess: 'दस्तावेज़ डिजिटल लॉकर में सुरक्षित रूप से सहेजा गया!',
    lockerDocDeletedSuccess: 'दस्तावेज़ सफलतापूर्वक हटा दिया गया।',
    lockerEditDocBtn: 'विवरण संपादित करें',
    lockerEditModalTitle: 'दस्तावेज़ विवरण संपादित करें',
    lockerExportAllBtn: 'सभी दस्तावेज़ एक्सपोर्ट करें',
    lockerExportSuccess: 'दस्तावेज़ सूची सफलतापूर्वक एक्सपोर्ट की गई!',
    lockerMoveFolderSuccess: 'दस्तावेज़ सफलतापूर्वक फोल्डर में स्थानांतरित किया गया!',
    lockerSecurityNotice: 'शून्य-ज्ञान एन्क्रिप्शन • व्यक्तिगत डेटा का पूर्ण अलगाव • 100% निःशुल्क',
    lockerRequiresAuthTitle: 'डिजिटल लॉकर का उपयोग करने हेतु लॉगिन करें',
    lockerRequiresAuthDesc: 'अपने दस्तावेजों को सुरक्षित व गोपनीय रखने के लिए कृपया Google खाते से लॉगिन करें।',
    lockerApplicationTrackingTitle: 'मेरे सरकारी आवेदन (My Applications)',
    lockerApplicationTrackingDesc: 'विभिन्न सरकारी पोर्टलों पर किए गए आवेदनों के संदर्भ क्रमांक, आवेदन रसीदें और वर्तमान स्थिति को एक स्थान पर ट्रैक करें।',
    lockerNoApplicationsYet: 'अभी तक कोई सक्रिय आवेदन ट्रैक नहीं किया गया है। सरकारी योजनाओं में आवेदन के उपरांत उनकी रसीद यहां सुरक्षित रख सकते हैं।',

    // Search Engine
    searchPlaceholder: 'सरकारी सेवा खोजें (उदा. आधार कार्ड कैसे बनवाएं, किसान सम्मान निधि, आय प्रमाण पत्र)...',
    searchButton: 'खोजें',
    searchPromptVoice: 'बोलकर खोजें या टाइप करें',
    popularSearchesLabel: 'अक्सर खोजी जाने वाली सरकारी सेवाएं:',
    searchEx1: 'आधार कार्ड कैसे बनवाएं?',
    searchEx2: 'किसान सम्मान निधि',
    searchEx3: 'आयुष्मान भारत कार्ड',
    searchEx4: 'जाति और आय प्रमाण पत्र',
    searchEx5: 'ड्राइविंग लाइसेंस ऑनलाइन',
    searchEx6: 'वृद्धावस्था पेंशन आवेदन',
    searchingStatus: 'सरकारी पोर्टलों एवं सत्यापित डेटाबेस में खोज जारी है...',
    resultsFound: 'सत्यापित परिणाम प्राप्त हुए',
    noResultsTitle: 'कोई सीधा परिणाम नहीं मिला',
    noResultsDesc: 'कृपया अन्य शब्दों या अपनी भाषा में खोजें, अथवा नीचे दी गई श्रेणियों में से चुनें।',
    liveSearchSource: 'लाइव सरकारी खोज परिणाम',
    verifiedCatalogueSource: 'जनसाथी सत्यापित सरकारी निर्देशिका',
    officialGovBadge: 'आधिकारिक सरकारी पोर्टल',
    verificationPendingBadge: 'सत्यापन प्रक्रियाधीन',
    otherSourceBadge: 'तृतीय-पक्ष / अन्य स्रोत',
    lastCheckedLabel: 'अंतिम सत्यापन:',
    domainLabel: 'आधिकारिक डोमेन:',
    stateLabel: 'लागू क्षेत्र:',

    // Actions & AI Explanation
    btnExplainAi: 'सरल भाषा में समझें (AI)',
    btnStepByStep: 'आवेदन प्रक्रिया एवं चरण',
    btnChecklist: 'आवश्यक दस्तावेज',
    btnSaveService: 'सुरक्षित रखें',
    btnSaved: 'सहेजा गया',
    btnVisitOfficialPortal: 'आधिकारिक पोर्टल पर जाएं',
    portalWarningModal: 'आप अब आधिकारिक सरकारी पोर्टल पर जा रहे हैं। कृपया अंतिम आवेदन केवल उसी अधिकृत पते पर करें।',
    aiModalTitle: 'सरल भाषा में सरकारी योजना का स्पष्टीकरण',
    aiModalSubtitle: 'सत्यापित सरकारी स्रोतों से निकाला गया निष्पक्ष विवरण (कोई बनावटी जानकारी नहीं)',
    aiGenerating: 'AI द्वारा आधिकारिक सरकारी पोर्टल का विश्लेषण किया जा रहा है...',
    aiSectionSummary: 'संक्षिप्त परिचय एवं उद्देश्य',
    aiSectionEligibility: 'पात्रता की मुख्य शर्तें',
    aiSectionDocuments: 'ज़रूरी कागजात / दस्तावेज',
    aiSectionSteps: 'आवेदन के चरण-दर-चरण निर्देश',
    aiSectionFees: 'सरकारी शुल्क एवं फीस',
    aiSectionAdvisory: 'महत्वपूर्ण चेतावनी एवं सुरक्षा सलाह',
    aiSectionSources: 'सत्यापित संदर्भ स्रोत',
    officialAdvisoryText: 'अस्वीकरण: नियमों में समय-समय पर सरकारी संशोधन संभव हैं। कृपया अंतिम आवेदन से पूर्व आधिकारिक पोर्टल पर दी गई नियमावली की पुनः जांच अवश्य करें। जनसाथी किसी प्रकार का शुल्क नहीं लेता।',
    closeBtn: 'बंद करें',

    // Categories & Filters
    allCategories: 'सभी श्रेणियां',
    filterByState: 'राज्य अनुसार फिल्टर करें',
    filterByCategory: 'श्रेणी चुनें',
    centralSchemes: 'केंद्रीय योजनाएं',
    stateSchemes: 'राज्य स्तरीय सेवाएं',
    clearFilters: 'फिल्टर हटाएं',

    // Document Readiness Checklist
    checklistTitle: 'नागरिक दस्तावेज तैयारी जांच (Document Readiness)',
    checklistSubtitle: 'जानें कि आपके पास कौन-कौन से आवश्यक दस्तावेज तैयार हैं और आप किन-किन योजनाओं के लिए तुरंत पात्र हैं।',
    readinessScore: 'आपकी दस्तावेज तैयारी स्कोर:',
    readyToApplyCount: 'योजनाएं जिनके लिए आप पूरी तरह तैयार हैं',
    tickDocumentsDesc: 'जो दस्तावेज आपके पास वर्तमान में उपलब्ध हैं, उन्हें चुनें:',
    iHaveThisDocument: 'मेरे पास यह दस्तावेज है',
    missingThisDocument: 'दस्तावेज नहीं है / बनवाना बाकी है',
    eligibleSchemesTitle: 'आपके तैयार दस्तावेजों के आधार पर पात्र योजनाएं:',
    missingDocsForScheme: 'इस योजना के लिए आवश्यक शेष दस्तावेज:',
    whereToGetDoc: 'यह दस्तावेज कहां से बनवाएं?',
    issuingAuthority: 'जारीकर्ता प्राधिकरण:',

    // User Dashboard
    dashboardTitle: 'नागरिक डैशबोर्ड',
    savedServicesTab: 'सहेजी गई सेवाएं व योजनाएं',
    myChecklistTab: 'मेरी दस्तावेज चेकलिस्ट',
    myProfileTab: 'नागरिक प्राथमिकताएं',
    noSavedServices: 'आपने अभी तक कोई योजना सहेजी नहीं है। योजनाओं पर "सुरक्षित रखें" पर क्लिक करके उन्हें यहां देखें।',
    browseServicesBtn: 'योजनाएं खोजें',
    profileStateSetting: 'आपका गृह राज्य / संघ क्षेत्र:',
    profileLangSetting: 'प्राथमिक भाषा:',
    savePreferencesBtn: 'प्राथमिकताएं सहेजें',
    preferencesSavedSuccess: 'आपकी प्राथमिकताएं सफलतापूर्वक अपडेट हो गईं!',

    // Admin Dashboard
    adminPanelTitle: 'जनसाथी प्रशासनिक प्रबंधन (Admin Dashboard)',
    adminOverview: 'प्लेटफॉर्म अवलोकन व सांख्यिकी',
    adminManageServices: 'सेवाएं एवं योजनाएं प्रबंधन',
    adminAddService: 'नई सरकारी सेवा जोड़ें',
    adminAuditLogs: 'सुरक्षा एवं परिवर्तन ऑडिट लॉग्स',
    adminTotalServices: 'कुल सरकारी सेवाएं',
    adminPublishedCount: 'प्रकाशित सेवाएं',
    adminStatesCount: 'कवर किए गए राज्य/UT',
    adminSystemStatus: 'सिस्टम स्थिति: सामान्य व सुरक्षित',
    adminFormTitleHi: 'सेवा का नाम (हिंदी में)',
    adminFormTitleEn: 'सेवा का नाम (अंग्रेजी में)',
    adminFormCategory: 'श्रेणी (Category)',
    adminFormLevel: 'स्तर (Central / State)',
    adminFormOfficialUrl: 'आधिकारिक पोर्टल URL (.gov.in / .nic.in)',
    adminFormDescHi: 'संक्षिप्त विवरण (हिंदी में)',
    adminFormDescEn: 'संक्षिप्त विवरण (अंग्रेजी में)',
    adminFormFee: 'शुल्क विवरण',
    adminPublishToggle: 'नागरिकों के लिए तुरंत प्रकाशित करें',
    adminSaveServiceBtn: 'सेवा सुरक्षित करें',
    adminEditBtn: 'संपादित करें',
    adminDeleteBtn: 'हटाएं',
    adminPublished: 'प्रकाशित',
    adminDraft: 'प्रारूप (Draft)',
    adminUnpublished: 'अप्रकाशित',
    adminUnauthorized: 'प्रवेश निषेध',
    adminUnauthorizedDesc: 'इस पृष्ठ तक केवल अधिकृत प्रशासनिक खातों (agatoruso5@gmail.com) की ही पहुंच है।',

    // Footer & Compliance
    footerDisclaimersTitle: 'सार्वजनिक सेवा सत्यनिष्ठा एवं अस्वीकरण',
    footerDisclaimerText: 'जनसाथी (JANSAATHI) भारतीय नागरिकों को सरकारी योजनाओं एवं सेवाओं की सटीक, पारदर्शी व सत्यापित जानकारी उनकी भाषा में प्रदान करने वाला स्वतंत्र लोक-कल्याणकारी मंच है। यह किसी भी नागरिक से किसी प्रकार का शुल्क नहीं लेता। सभी अंतिम आवेदन संबंधित मंत्रालयों के आधिकारिक .gov.in या .nic.in पोर्टलों पर ही किए जाने चाहिए।',
    footerFreeGuarantee: '100% निःशुल्क नागरिक सेवा • कोई विज्ञापन नहीं • कोई व्यक्तिगत डेटा संग्रह नहीं',
    footerNationalHelplineTitle: 'राष्ट्रीय आपातकालीन एवं सरकारी हेल्पलाइन:',
    footerHelplineAadhaar: 'आधार हेल्पलाइन: 1947',
    footerHelplineAyushman: 'आयुष्मान भारत: 14555',
    footerHelplineCyber: 'साइबर वित्तीय धोखाधड़ी: 1930',
    footerHelplineKisan: 'किसान कॉल सेंटर: 155261',
    footerRights: 'जनसाथी - डिजिटल इंडिया के सिद्धांतों पर आधारित सार्वजनिक सेवा मंच।',
    footerSourceVerificationNote: 'सभी यूआरएल भारत सरकार के अधिकृत डोमेन सुरक्षा मानकों के अनुसार नियमित जांचे जाते हैं।',

    // Auth Dialog
    authModalTitle: 'जनसाथी में लॉगिन करें',
    authModalSubtitle: 'अपनी पसंदीदा सेवाएं सहेजें और दस्तावेज तैयारी प्रगति को सुरक्षित रखें।',
    authGoogleBtn: 'Google खाते से सुरक्षित लॉगिन करें',
    authGuestBtn: 'अतिथि के रूप में जारी रखें (बिना लॉगिन)',
    authPrivacyAssurance: 'गोपनीयता की गारंटी:',
    authNoSensitiveData: 'हम कभी भी आपका आधार नंबर, पैन नंबर, बैंक पासवर्ड या ओटीपी नहीं मांगते और न ही स्टोर करते हैं। केवल आपकी भाषा प्राथमिकता और सहेजी गई योजनाओं की सूची सुरक्षित रखी जाती है।',

    // Common Feedback
    loadingText: 'लोड हो रहा है...',
    errorOccurred: 'एक त्रुटि उत्पन्न हुई। कृपया पुनः प्रयास करें।',
    retryBtn: 'पुनः प्रयास करें',
    copiedToast: 'लिंक कॉपी हो गया!'
  },
  en: {
    // Brand & Header
    brandName: 'JANSAATHI (जनसाथी)',
    tagline: 'Accurate Government Services Information, in Your Own Language.',
    slogan: 'Verified Portals • Transparent Guidance • 100% Free',
    freeServiceNotice: 'Citizen Notice: This platform is completely FREE for all citizens. Never pay any fee to middlemen.',
    navHome: 'Home',
    navServices: 'Government Services',
    navChecklist: 'Document Checklist',
    navStates: 'States & UTs',
    navDashboard: 'Dashboard',
    navLocker: 'My Digital Locker',
    navSavedServices: 'Saved Services',
    navApplications: 'My Applications',
    navProfile: 'My Profile',
    navSettings: 'Settings',
    navAdmin: 'Admin',
    navDiscovery: 'Schemes For You',
    navEligibility: 'Eligibility Checker',
    navGuides: 'Document Guides',
    navNotifications: 'Notifications',
    navFamily: 'My Family',
    navCenters: 'Nearby Centers',
    navHelpline: 'Helplines',
    navFormAssistant: 'Form Assistant',
    navAppGuide: 'Application Guide',
    simpleModeTitle: 'Simple Language Mode',
    simpleModeDesc: 'Understand difficult government terms in plain language',
    listenReadAloud: 'Listen & Understand',
    voiceSearchTitle: 'Voice Search',
    loginBtn: 'Sign In',
    logoutBtn: 'Sign Out',
    guestUser: 'Citizen Guest',
    myAccount: 'My Account',
    switchLang: 'हिंदी',
    selectedState: 'State:',
    allIndia: 'All India (Central & All States)',
    changeState: 'Change State',

    // Digital Locker (My Digital Locker)
    lockerTitle: 'My Digital Locker (मेरा डिजिटल दस्तावेज़)',
    lockerSubtitle: 'Securely store, organize, preview, download and manage all your important personal, government, land and educational records in one encrypted vault.',
    lockerTotalDocs: 'Total Stored Documents',
    lockerCategoriesCount: 'Active Categories',
    lockerExpiringNotice: 'Documents Nearing Expiration',
    lockerUploadBtn: 'Upload New Document',
    lockerSearchPlaceholder: 'Search documents by title or notes...',
    lockerFilterCategory: 'Filter by Category',
    lockerSortBy: 'Sort By',
    lockerSortNewest: 'Newest First',
    lockerSortOldest: 'Oldest First',
    lockerSortName: 'Name (A-Z)',
    lockerFavoritesOnly: 'Starred Only',
    lockerNoDocsTitle: 'No documents in this category',
    lockerNoDocsDesc: 'Safely store your government IDs, marksheet, land registry, or certificates by clicking "Upload New Document" above.',
    lockerUploadModalTitle: 'Save Document to Digital Locker',
    lockerDocTitleLabel: 'Document Title / Name *',
    lockerCategoryLabel: 'Primary Category *',
    lockerSubcategoryLabel: 'Document Subcategory *',
    lockerSelectFileLabel: 'Choose File (PDF, JPG, PNG - Max 15MB) *',
    lockerCameraOption: 'Take Photo with Camera',
    lockerIssueDateLabel: 'Issue Date',
    lockerExpiryDateLabel: 'Expiry Date',
    lockerNotesLabel: 'Additional Notes / Identification Memo (Optional)',
    lockerPrivacyConsentNotice: 'Privacy Consent: Your documents are strictly private and encrypted. Only you can view or download them using your authenticated login.',
    lockerMaskedAadhaarNotice: 'Security Notice: When storing Aadhaar, please use a Masked Aadhaar with the first 8 digits hidden (xxxx-xxxx).',
    lockerSaveDocBtn: 'Save to Encrypted Locker',
    lockerUploadingMsg: 'Securely uploading document...',
    lockerPreviewModalTitle: 'Document Preview',
    lockerDownloadBtn: 'Download Document',
    lockerDeleteBtn: 'Delete Permanently',
    lockerConfirmDelete: 'Are you sure you want to permanently delete this document? This action cannot be undone.',
    lockerReplaceDocBtn: 'Replace Document',
    lockerCustomFolders: 'Custom Folders',
    lockerCreateFolder: 'Create New Folder',
    lockerMoveFolder: 'Move to Folder',
    lockerFolderCreatedSuccess: 'New folder successfully created!',
    lockerDocSavedSuccess: 'Document successfully saved to your digital locker!',
    lockerDocDeletedSuccess: 'Document successfully deleted.',
    lockerEditDocBtn: 'Edit Details',
    lockerEditModalTitle: 'Edit Document Details',
    lockerExportAllBtn: 'Export All Documents',
    lockerExportSuccess: 'Document manifest exported successfully!',
    lockerMoveFolderSuccess: 'Document moved to folder successfully!',
    lockerSecurityNotice: 'Zero-Knowledge Privacy • Strict User Isolation • 100% Free',
    lockerRequiresAuthTitle: 'Sign in to Access Digital Locker',
    lockerRequiresAuthDesc: 'Please sign in with your Google account to access your private encrypted document locker.',
    lockerApplicationTrackingTitle: 'My Government Applications',
    lockerApplicationTrackingDesc: 'Track application reference numbers, acknowledgement receipts, and current processing status for government schemes in one place.',
    lockerNoApplicationsYet: 'No active scheme applications tracked yet. Save your application receipts after applying on official portals.',

    // Search Engine
    searchPlaceholder: 'Search government services (e.g., Aadhaar update, PM Kisan, Birth certificate, Driving license)...',
    searchButton: 'Search',
    searchPromptVoice: 'Type or search in Hindi or English',
    popularSearchesLabel: 'Frequently Searched Public Services:',
    searchEx1: 'How to update Aadhaar card?',
    searchEx2: 'PM-KISAN Samman Nidhi',
    searchEx3: 'Ayushman Bharat Card',
    searchEx4: 'Caste and Income Certificate',
    searchEx5: 'Driving License Online',
    searchEx6: 'Old Age Pension Application',
    searchingStatus: 'Querying official portals & verified directory...',
    resultsFound: 'verified services found',
    noResultsTitle: 'No exact matches found',
    noResultsDesc: 'Try searching with alternate terms or select from the government categories below.',
    liveSearchSource: 'Live Government Search Results',
    verifiedCatalogueSource: 'JANSAATHI Verified Directory',
    officialGovBadge: 'Official Government Portal',
    verificationPendingBadge: 'Verification Pending',
    otherSourceBadge: 'Third-party / Other Source',
    lastCheckedLabel: 'Last verified:',
    domainLabel: 'Official Domain:',
    stateLabel: 'Applicability:',

    // Actions & AI Explanation
    btnExplainAi: 'Explain in Simple Words (AI)',
    btnStepByStep: 'Application Steps & Process',
    btnChecklist: 'Required Documents',
    btnSaveService: 'Save Service',
    btnSaved: 'Saved',
    btnVisitOfficialPortal: 'Visit Official Portal',
    portalWarningModal: 'You are now navigating to the official government portal. Complete all final applications on this verified URL only.',
    aiModalTitle: 'Plain Language Government Scheme Breakdown',
    aiModalSubtitle: 'Extracted strictly from verified government sources (No fabricated details)',
    aiGenerating: 'AI analyzing official portal documentation...',
    aiSectionSummary: 'Summary & Core Objectives',
    aiSectionEligibility: 'Key Eligibility Criteria',
    aiSectionDocuments: 'Mandatory Documents Required',
    aiSectionSteps: 'Step-by-Step Application Guide',
    aiSectionFees: 'Official Statutory Fees',
    aiSectionAdvisory: 'Critical Warnings & Safety Advisory',
    aiSectionSources: 'Verified Source Citations',
    officialAdvisoryText: 'Disclaimer: Government rules and eligibility may be revised periodically. Always verify requirements on the official .gov.in/.nic.in portal before final submission. JANSAATHI charges no fees.',
    closeBtn: 'Close',

    // Categories & Filters
    allCategories: 'All Categories',
    filterByState: 'Filter by State/UT',
    filterByCategory: 'Choose Category',
    centralSchemes: 'Central Schemes',
    stateSchemes: 'State-Specific Services',
    clearFilters: 'Clear Filters',

    // Document Readiness Checklist
    checklistTitle: 'Citizen Document Readiness Checker',
    checklistSubtitle: 'Check which essential documents you already possess to see which government schemes you can apply for immediately.',
    readinessScore: 'Your Document Readiness Score:',
    readyToApplyCount: 'Schemes you are 100% ready to apply for',
    tickDocumentsDesc: 'Select the documents currently available with you:',
    iHaveThisDocument: 'I have this document ready',
    missingThisDocument: 'Missing / Need to apply',
    eligibleSchemesTitle: 'Schemes Ready for Your Current Documents:',
    missingDocsForScheme: 'Pending documents needed for this scheme:',
    whereToGetDoc: 'Where to obtain this document?',
    issuingAuthority: 'Issuing Authority:',

    // User Dashboard
    dashboardTitle: 'Citizen Dashboard',
    savedServicesTab: 'Saved Services & Schemes',
    myChecklistTab: 'My Document Checklist',
    myProfileTab: 'Citizen Preferences',
    noSavedServices: 'No saved services yet. Click "Save Service" on any scheme card to review them here.',
    browseServicesBtn: 'Browse Schemes',
    profileStateSetting: 'Your State / Union Territory:',
    profileLangSetting: 'Preferred Language:',
    savePreferencesBtn: 'Save Preferences',
    preferencesSavedSuccess: 'Your preferences have been successfully updated!',

    // Admin Dashboard
    adminPanelTitle: 'JANSAATHI Administrative Management',
    adminOverview: 'Platform Overview & Metrics',
    adminManageServices: 'Services & Schemes Catalogue',
    adminAddService: 'Add New Government Service',
    adminAuditLogs: 'Security & Mutation Audit Logs',
    adminTotalServices: 'Total Services Curated',
    adminPublishedCount: 'Published Live',
    adminStatesCount: 'States & UTs Covered',
    adminSystemStatus: 'System Status: Operational & Secure',
    adminFormTitleHi: 'Service Title (Hindi)',
    adminFormTitleEn: 'Service Title (English)',
    adminFormCategory: 'Category',
    adminFormLevel: 'Level (Central / State)',
    adminFormOfficialUrl: 'Official Portal URL (.gov.in / .nic.in)',
    adminFormDescHi: 'Short Description (Hindi)',
    adminFormDescEn: 'Short Description (English)',
    adminFormFee: 'Fee Details',
    adminPublishToggle: 'Publish immediately to public',
    adminSaveServiceBtn: 'Save Government Service',
    adminEditBtn: 'Edit',
    adminDeleteBtn: 'Delete',
    adminPublished: 'Published',
    adminDraft: 'Draft',
    adminUnpublished: 'Unpublished',
    adminUnauthorized: 'Access Denied',
    adminUnauthorizedDesc: 'Only authorized administrative identities (agatoruso5@gmail.com) have access to this portal.',

    // Footer & Compliance
    footerDisclaimersTitle: 'Public Service Integrity & Notice',
    footerDisclaimerText: 'JANSAATHI is an independent public-interest technology platform dedicated to making Indian government services discoverable and understandable for all citizens in their own language. The platform is completely free and never charges citizens. All official applications must be executed on verified .gov.in or .nic.in ministry portals.',
    footerFreeGuarantee: '100% Free Public Service • Zero Ads • No Personal PII Data Harvested',
    footerNationalHelplineTitle: 'National Emergency & Citizen Helplines:',
    footerHelplineAadhaar: 'Aadhaar Helpline: 1947',
    footerHelplineAyushman: 'Ayushman Bharat: 14555',
    footerHelplineCyber: 'Cyber Crime Reporting: 1930',
    footerHelplineKisan: 'Kisan Call Centre: 155261',
    footerRights: 'JANSAATHI — Public Service Technology Platform.',
    footerSourceVerificationNote: 'All external portals are continuously monitored for sovereign domain compliance.',

    // Auth Dialog
    authModalTitle: 'Sign in to JANSAATHI',
    authModalSubtitle: 'Save your bookmarked services and track your document readiness across devices.',
    authGoogleBtn: 'Sign in securely with Google',
    authGuestBtn: 'Continue as Guest (No account needed)',
    authPrivacyAssurance: 'Privacy Assurance:',
    authNoSensitiveData: 'We NEVER collect or store Aadhaar numbers, PAN credentials, passwords, or OTPs. Only your chosen state and saved bookmark list are stored securely.',

    // Common Feedback
    loadingText: 'Loading...',
    errorOccurred: 'An error occurred. Please try again.',
    retryBtn: 'Retry',
    copiedToast: 'Link copied to clipboard!'
  }
};

/**
 * Translates and clarifies complex government bureaucratic vocabulary into simple conversational everyday Hindi
 */
export function simplifyGovText(text: string): string {
  if (!text) return '';
  return text
    .replace(/पात्रता मानदंड/g, 'कौन लाभ ले सकता है')
    .replace(/पात्रता शर्तें/g, 'जरूरी शर्तें')
    .replace(/पात्रता/g, 'लाभ लेने की योग्यता')
    .replace(/अभिलेख/g, 'सरकारी कागज')
    .replace(/खतौनी नकल/g, 'जमीन के मालिकाना हक का कागज')
    .replace(/स्व-प्रमाणित/g, 'स्वयं का हस्ताक्षर किया हुआ')
    .replace(/सक्षम प्राधिकारी/g, 'जिले का अधिकृत सरकारी दफ्तर')
    .replace(/स्वीकृति/g, 'मंजूरी')
    .replace(/प्रत्यक्ष लाभ अंतरण \(DBT\)/g, 'सीधे बैंक खाते में पैसा')
    .replace(/डीबीटी/g, 'सीधे बैंक में पैसा')
    .replace(/अनिवार्य/g, 'बेहद जरूरी')
    .replace(/दस्तावेज/g, 'सरकारी कागज')
    .replace(/दस्तावेज़/g, 'सरकारी कागज')
    .replace(/संशोधन/g, 'सुधार')
    .replace(/प्रत्याशित/g, 'संभावित')
    .replace(/अधिवास प्रमाण पत्र/g, 'मूल निवास प्रमाण पत्र')
    .replace(/प्रक्रिया/g, 'तरीका');
}

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  simpleMode: boolean;
  setSimpleMode: (mode: boolean) => void;
  toggleSimpleMode: () => void;
  t: Translations;
  simplify: (text: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  language: 'hi',
  setLanguage: () => {},
  simpleMode: false,
  setSimpleMode: () => {},
  toggleSimpleMode: () => {},
  t: TRANSLATIONS.hi,
  simplify: (text: string) => text
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('jansaathi_lang');
      if (saved === 'en' || saved === 'hi') return saved;
    } catch {
      // fallback
    }
    return 'hi'; // Hindi is the default language
  });

  const [simpleMode, setSimpleModeState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('jansaathi_simple_mode');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const setLanguage = (lang: Language) => {
    setLangState(lang);
    try {
      localStorage.setItem('jansaathi_lang', lang);
      document.documentElement.lang = lang;
    } catch {
      // fallback
    }
  };

  const setSimpleMode = (mode: boolean) => {
    setSimpleModeState(mode);
    try {
      localStorage.setItem('jansaathi_simple_mode', mode ? 'true' : 'false');
    } catch {
      // fallback
    }
  };

  const toggleSimpleMode = () => {
    setSimpleMode(!simpleMode);
  };

  const simplify = (text: string): string => {
    if (!simpleMode || language !== 'hi') return text;
    return simplifyGovText(text);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <I18nContext.Provider value={{ 
      language, 
      setLanguage, 
      simpleMode, 
      setSimpleMode, 
      toggleSimpleMode, 
      t: TRANSLATIONS[language],
      simplify 
    }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useTranslation = () => useContext(I18nContext);
