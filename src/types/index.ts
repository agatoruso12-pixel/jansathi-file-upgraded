export type Language = 'hi' | 'en';

export type SourceType = 
  | 'individually_verified'
  | 'candidate_gov'
  | 'local_catalogue'
  | 'other_institutional'
  | 'third_party'
  | 'suspicious'
  | 'verification_pending'
  | 'official_gov';

export type SchemeLevel = 'central' | 'state';

export interface GovernmentService {
  id: string;
  titleHi: string;
  titleEn: string;
  departmentHi: string;
  departmentEn: string;
  category: string;
  level: SchemeLevel;
  applicableStates: string[]; // State names or ['ALL']
  shortDescHi: string;
  shortDescEn: string;
  benefitsHi: string;
  benefitsEn: string;
  eligibilityCriteriaHi: string[];
  eligibilityCriteriaEn: string[];
  requiredDocuments: string[]; // Document IDs or labels
  fee: string; // e.g. "निःशुल्क (Free)" or nominal fee
  officialUrl: string;
  sourceDomain: string;
  sourceType: SourceType;
  lastReviewed: string; // YYYY-MM-DD
  isPublished: boolean;
  stepsHi: string[];
  stepsEn: string[];
  helpline?: string;
}

export interface FollowUpOption {
  labelHi: string;
  labelEn: string;
  value: string;
}

export interface FollowUpQuestion {
  id: string;
  questionHi: string;
  questionEn: string;
  parameterKey: 'state' | 'daughter_age' | 'student_class' | 'land_size' | 'beneficiary_type' | 'farmer_type';
  options: FollowUpOption[];
}

export interface ProblemIntent {
  detectedLanguage: 'hi' | 'en' | 'hinglish' | 'roman_hi';
  problemCategory: string;
  problemSummaryHi: string;
  problemSummaryEn: string;
  targetBeneficiaries: string[];
  inferredState?: string;
  followUpQuestions?: FollowUpQuestion[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  originalTitle?: string;
  description: string;
  url: string;
  domain: string;
  sourceType: SourceType;
  isOfficialGov: boolean;
  category: string;
  applicableStates?: string[];
  lastChecked?: string;
  serviceId?: string; // If mapped to a catalogue entry
  confidence?: 'high' | 'medium' | 'pending';
  // Problem-based search enriched attributes
  matchReasonHi?: string;
  matchReasonEn?: string;
  level?: SchemeLevel;
  targetBeneficiariesHi?: string;
  targetBeneficiariesEn?: string;
  eligibilityCriteriaHi?: string[];
  eligibilityCriteriaEn?: string[];
  benefitsHi?: string;
  benefitsEn?: string;
  requiredDocuments?: string[];
  applicationStepsHi?: string[];
  applicationStepsEn?: string[];
  officialDepartmentHi?: string;
  officialDepartmentEn?: string;
  fee?: string;
  resultCategory?: 'most_relevant' | 'related' | 'service' | 'document' | 'portal';
}

export interface DetectedConceptMeta {
  id: string;
  titleHi: string;
  titleEn: string;
  descHi: string;
  descEn: string;
  primaryCategory: string;
  suggestedSchemeIds?: string[];
}

export interface SearchResponse {
  query: string;
  total: number;
  results: SearchResultItem[];
  isLiveSearch: boolean;
  searchProviderNote?: string;
  suggestedCategories?: string[];
  detectedConcept?: DetectedConceptMeta | null;
  expandedKeywords?: string[];
  followUpQuestions?: FollowUpQuestion[];
  problemSummaryHi?: string;
  problemSummaryEn?: string;
  detectedLanguage?: 'hi' | 'en' | 'hinglish' | 'roman_hi';
  // Categorized result sets
  mostRelevantSchemes?: SearchResultItem[];
  relatedSchemes?: SearchResultItem[];
  governmentServices?: SearchResultItem[];
  requiredDocumentsList?: string[];
  officialPortals?: SearchResultItem[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
  relatedServices?: SearchResultItem[];
}

export interface UserPreferences {
  state: string;
  district?: string;
  persona?: 'student' | 'farmer' | 'senior_citizen' | 'woman' | 'working_professional' | 'divyang' | 'all';
  preferredLanguage: Language;
}

export interface SearchAnalyticsSummary {
  totalSearches: number;
  zeroResultCount: number;
  topCategories: { category: string; count: number }[];
  frequentHinglishTerms: { term: string; count: number }[];
  commonProblemQueries: { query: string; count: number }[];
  recentSearches: {
    query: string;
    category: string;
    language: string;
    state: string;
    resultCount: number;
    timestamp: string;
  }[];
}


export interface AiExplanationRequest {
  query: string;
  title: string;
  officialUrl: string;
  description?: string;
  language: Language;
}

export interface AiExplanationResponse {
  summary: string;
  keyEligibility: string[];
  documentsRequired: string[];
  stepByStepProcess: string[];
  fees: string;
  importantWarnings: string[];
  sourceCitations: string[];
  officialVerificationUrl: string;
}

export interface CitizenDocument {
  id: string;
  nameHi: string;
  nameEn: string;
  descriptionHi: string;
  descriptionEn: string;
  category: 'identity' | 'income_caste' | 'financial' | 'educational' | 'residence';
  officialIssuer: string;
  issuingPortalUrl: string;
}

export type LockerCategory = 
  | 'identity' 
  | 'land_property' 
  | 'education' 
  | 'financial' 
  | 'government' 
  | 'personal';

export interface LockerSubcategoryItem {
  id: string;
  nameHi: string;
  nameEn: string;
  category: LockerCategory;
  isSensitiveId?: boolean; // e.g. Aadhaar / PAN
}

export interface LockerDocument {
  id: string;
  userId: string;
  title: string;
  category: LockerCategory;
  subcategory: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  fileUrl: string; // Private storage reference or authenticated URL
  storagePath: string;
  issueDate?: string;
  expiryDate?: string;
  notes?: string;
  isFavorite: boolean;
  folderId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LockerFolder {
  id: string;
  userId: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface UserChecklistState {
  [documentId: string]: boolean;
}

export interface UserProfile {
  userId: string;
  displayName?: string;
  email?: string;
  preferredLanguage: Language;
  state?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuditLog {
  id: string;
  adminEmail: string;
  action: string;
  targetId: string;
  details?: string;
  timestamp: string;
}

export type ApplicationStatus = 'submitted' | 'under_review' | 'doc_verification' | 'approved' | 'rejected';

export interface CitizenApplication {
  id: string;
  userId: string;
  serviceTitle: string;
  serviceId?: string;
  department: string;
  applicationNumber: string;
  appliedDate: string;
  status: ApplicationStatus;
  portalUrl?: string;
  receiptFileName?: string;
  receiptUrl?: string;
  notes?: string;
  updatedAt: string;
}

export interface SchemeEligibilityCriteria {
  id: string;
  questionHi: string;
  questionEn: string;
  hintHi?: string;
  hintEn?: string;
  isMandatory: boolean;
}

export interface SchemeEligibilityModel {
  schemeId: string;
  titleHi: string;
  titleEn: string;
  departmentHi: string;
  departmentEn: string;
  officialUrl: string;
  criteria: SchemeEligibilityCriteria[];
  requiredDocs: string[];
}

export interface DocumentGuideItem {
  id: string;
  titleHi: string;
  titleEn: string;
  shortDescHi: string;
  shortDescEn: string;
  departmentHi: string;
  departmentEn: string;
  officialPortalUrl: string;
  officialPortalName: string;
  processingTimeHi: string;
  processingTimeEn: string;
  officialFeeHi: string;
  officialFeeEn: string;
  helpline: string;
  requiredDocuments: string[];
  stepsHi: { title: string; desc: string }[];
  stepsEn: { title: string; desc: string }[];
  keyTipsHi: string[];
  keyTipsEn: string[];
}

export type NotificationType = 'expiry_alert' | 'deadline' | 'circular' | 'status_update';

export interface UserNotification {
  id: string;
  type: NotificationType;
  titleHi: string;
  titleEn: string;
  messageHi: string;
  messageEn: string;
  date: string;
  isRead: boolean;
  linkUrl?: string;
  actionTab?: string;
  urgent?: boolean;
}
