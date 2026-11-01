import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  FolderLock, 
  Upload, 
  Camera, 
  FileText, 
  File, 
  Image as ImageIcon, 
  Download, 
  Trash2, 
  Eye, 
  Star, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Folder, 
  FolderPlus, 
  Search, 
  SlidersHorizontal, 
  ShieldCheck, 
  Lock, 
  LogIn, 
  X, 
  ExternalLink, 
  RefreshCw,
  Sparkles,
  Calendar,
  Info,
  ChevronRight,
  Filter,
  Edit3,
  DownloadCloud
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { User, db, storage } from '../lib/firebase';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage';
import { LockerDocument, LockerCategory, LockerFolder } from '../types';
import { LOCKER_CATEGORIES, LOCKER_SUBCATEGORIES } from '../data/statesAndCategories';

interface DigitalLockerProps {
  currentUser: User | null;
  onOpenAuthModal: () => void;
  onNavigateApplications?: () => void;
}

export const DigitalLocker: React.FC<DigitalLockerProps> = ({
  currentUser,
  onOpenAuthModal,
  onNavigateApplications
}) => {
  const { language, t } = useTranslation();

  // Documents & Folders state
  const [documents, setDocuments] = useState<LockerDocument[]>([]);
  const [folders, setFolders] = useState<LockerFolder[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedFolderId, setSelectedFolderId] = useState<string>('all');
  const [showStarredOnly, setShowStarredOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'name'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Modals state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [isCreateFolderModalOpen, setIsCreateFolderModalOpen] = useState<boolean>(false);
  const [previewDoc, setPreviewDoc] = useState<LockerDocument | null>(null);
  const [deleteConfirmDoc, setDeleteConfirmDoc] = useState<LockerDocument | null>(null);
  const [editDoc, setEditDoc] = useState<LockerDocument | null>(null);

  // Edit Form state
  const [editTitle, setEditTitle] = useState<string>('');
  const [editCategory, setEditCategory] = useState<LockerCategory>('identity');
  const [editSubcategory, setEditSubcategory] = useState<string>('aadhaar_card');
  const [editFolderId, setEditFolderId] = useState<string>('');
  const [editIssueDate, setEditIssueDate] = useState<string>('');
  const [editExpiryDate, setEditExpiryDate] = useState<string>('');
  const [editNotes, setEditNotes] = useState<string>('');
  const [editReplacementFile, setEditReplacementFile] = useState<File | null>(null);
  const [editReplacementPreviewUrl, setEditReplacementPreviewUrl] = useState<string | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState<boolean>(false);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  // Upload Form state
  const [formTitle, setFormTitle] = useState<string>('');
  const [formCategory, setFormCategory] = useState<LockerCategory>('identity');
  const [formSubcategory, setFormSubcategory] = useState<string>('aadhaar_card');
  const [formFolderId, setFormFolderId] = useState<string>('');
  const [formIssueDate, setFormIssueDate] = useState<string>('');
  const [formExpiryDate, setFormExpiryDate] = useState<string>('');
  const [formNotes, setFormNotes] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState<boolean>(true);

  // New Folder Form state
  const [folderName, setFolderName] = useState<string>('');
  const [folderColor, setFolderColor] = useState<string>('blue');

  // File Inputs references
  const standardFileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Toast / feedback message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Local storage demo fallback when offline or guest user
  const GUEST_STORAGE_KEY = 'jansaathi_guest_locker_docs';
  const GUEST_FOLDERS_KEY = 'jansaathi_guest_locker_folders';

  // Real-time Firestore sync
  useEffect(() => {
    if (!currentUser) {
      // Load guest preview documents from localStorage
      try {
        const stored = localStorage.getItem(GUEST_STORAGE_KEY);
        if (stored) {
          setDocuments(JSON.parse(stored));
        } else {
          // Initial sample demonstration documents so user sees value immediately
          const demoDocs: LockerDocument[] = [
            {
              id: 'demo_aadhaar',
              userId: 'guest',
              title: language === 'hi' ? 'मेरा आधार कार्ड (मास्क्ड)' : 'My Aadhaar Card (Masked)',
              category: 'identity',
              subcategory: 'aadhaar_card',
              fileName: 'aadhaar_masked_demo.pdf',
              fileType: 'application/pdf',
              fileSize: 1450000,
              fileUrl: 'https://uidai.gov.in',
              storagePath: 'demo/aadhaar',
              issueDate: '2021-04-15',
              notes: language === 'hi' ? 'मास्क्ड आधार (xxxx-xxxx-8842) - मोबाइल नंबर से लिंक' : 'Masked Aadhaar with OTP mobile linked',
              isFavorite: true,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            },
            {
              id: 'demo_khatauni',
              userId: 'guest',
              title: language === 'hi' ? 'खतौनी नकल 1428-1433' : 'Khatauni Land Record Copy',
              category: 'land_property',
              subcategory: 'khatauni',
              fileName: 'khatauni_nakal.pdf',
              fileType: 'application/pdf',
              fileSize: 820000,
              fileUrl: 'https://upbhulekh.gov.in',
              storagePath: 'demo/khatauni',
              issueDate: '2023-01-10',
              notes: language === 'hi' ? 'गाटा संख्या 245/1 - पीएम किसान हेतु प्रमाणित' : 'Survey No 245/1 - Verified for PM-KISAN',
              isFavorite: false,
              createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
              updatedAt: new Date(Date.now() - 86400000 * 3).toISOString()
            }
          ];
          setDocuments(demoDocs);
          localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(demoDocs));
        }

        const storedFolders = localStorage.getItem(GUEST_FOLDERS_KEY);
        if (storedFolders) {
          setFolders(JSON.parse(storedFolders));
        } else {
          const sampleFolders: LockerFolder[] = [
            { id: 'fld_pm_kisan', userId: 'guest', name: 'पीएम-किसान कागजात', color: 'emerald', createdAt: new Date().toISOString() },
            { id: 'fld_property', userId: 'guest', name: 'जमीन व मकान', color: 'amber', createdAt: new Date().toISOString() }
          ];
          setFolders(sampleFolders);
          localStorage.setItem(GUEST_FOLDERS_KEY, JSON.stringify(sampleFolders));
        }
      } catch (e) {
        console.error('Error loading guest locker data:', e);
      }
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Listen to user's documents subcollection
    const docsQuery = query(
      collection(db, 'users', currentUser.uid, 'documents'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeDocs = onSnapshot(docsQuery, (snapshot) => {
      const docsList: LockerDocument[] = [];
      snapshot.forEach((docSnap) => {
        docsList.push({ id: docSnap.id, ...docSnap.data() } as LockerDocument);
      });
      setDocuments(docsList);
      setIsLoading(false);
    }, (error) => {
      console.warn('Firestore documents subscription fallback to local cache:', error);
      setIsLoading(false);
    });

    // Listen to user's folders subcollection
    const foldersQuery = query(
      collection(db, 'users', currentUser.uid, 'folders'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeFolders = onSnapshot(foldersQuery, (snapshot) => {
      const foldersList: LockerFolder[] = [];
      snapshot.forEach((docSnap) => {
        foldersList.push({ id: docSnap.id, ...docSnap.data() } as LockerFolder);
      });
      setFolders(foldersList);
    }, (error) => {
      console.warn('Firestore folders subscription error:', error);
    });

    return () => {
      unsubscribeDocs();
      unsubscribeFolders();
    };
  }, [currentUser, language]);

  // Handle File selection (drag/drop or input)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (file: File) => {
    setUploadError(null);
    // Allowed formats: PDF, JPG, JPEG, PNG, WEBP
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError(language === 'hi' 
        ? 'केवल PDF, JPG, PNG या WEBP प्रारूप समर्थित हैं।' 
        : 'Only PDF, JPG, PNG or WEBP formats are supported.');
      return;
    }

    // Size check: 15MB max
    if (file.size > 15 * 1024 * 1024) {
      setUploadError(language === 'hi' 
        ? 'फाइल का आकार 15MB से कम होना चाहिए।' 
        : 'File size must be less than 15MB.');
      return;
    }

    setSelectedFile(file);

    // Default title if empty
    if (!formTitle) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      setFormTitle(cleanName);
    }

    // Create thumbnail preview if image
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFilePreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setFilePreviewUrl(null);
    }
  };

  // Upload Document Submit
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setUploadError(language === 'hi' ? 'कृपया दस्तावेज़ का नाम दर्ज करें।' : 'Please enter a document title.');
      return;
    }

    if (!selectedFile && !filePreviewUrl) {
      setUploadError(language === 'hi' ? 'कृपया दस्तावेज़ फाइल चुनें।' : 'Please select a document file.');
      return;
    }

    if (!privacyConsent) {
      setUploadError(language === 'hi' ? 'कृपया गोपनीयता एवं सत्यापन सहमति पर टिक करें।' : 'Please accept the privacy consent.');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    const docId = `doc_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const nowIso = new Date().toISOString();
    const fileName = selectedFile ? selectedFile.name : `${formTitle}.pdf`;
    const fileType = selectedFile ? selectedFile.type : 'application/pdf';
    const fileSize = selectedFile ? selectedFile.size : 102400;

    let storagePath = `users/${currentUser?.uid || 'guest'}/documents/${docId}/${fileName}`;
    let fileUrl = '';

    try {
      if (currentUser && selectedFile) {
        // Authenticated Firebase Storage Upload
        try {
          const fileRef = ref(storage, storagePath);
          const uploadSnapshot = await uploadBytes(fileRef, selectedFile);
          fileUrl = await getDownloadURL(uploadSnapshot.ref);
        } catch (storageErr) {
          console.warn('Firebase Storage upload warning, using client-side secure blob fallback:', storageErr);
          // If storage fails, read as DataURL for offline/safe storage
          if (filePreviewUrl) {
            fileUrl = filePreviewUrl;
          } else {
            fileUrl = await new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.readAsDataURL(selectedFile);
            });
          }
        }
      } else if (selectedFile) {
        // Guest mode fallback
        fileUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(selectedFile);
        });
      }

      const newDoc: LockerDocument = {
        id: docId,
        userId: currentUser ? currentUser.uid : 'guest',
        title: formTitle.trim(),
        category: formCategory,
        subcategory: formSubcategory,
        fileName,
        fileType,
        fileSize,
        fileUrl: fileUrl || 'https://digilocker.gov.in',
        storagePath,
        issueDate: formIssueDate || undefined,
        expiryDate: formExpiryDate || undefined,
        notes: formNotes.trim() || undefined,
        isFavorite: false,
        folderId: formFolderId || undefined,
        createdAt: nowIso,
        updatedAt: nowIso
      };

      if (currentUser) {
        // Write to Firestore under users/{userId}/documents/{docId}
        const docRef = doc(db, 'users', currentUser.uid, 'documents', docId);
        await setDoc(docRef, newDoc);
      } else {
        // Update local state and localStorage
        const updated = [newDoc, ...documents];
        setDocuments(updated);
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updated));
      }

      showToast(t.lockerDocSavedSuccess);
      closeUploadModal();
    } catch (err: any) {
      console.error('Error saving document:', err);
      setUploadError(err.message || 'दस्तावेज़ सहेजने में त्रुटि हुई। कृपया पुनः प्रयास करें।');
    } finally {
      setIsUploading(false);
    }
  };

  const closeUploadModal = () => {
    setIsUploadModalOpen(false);
    setFormTitle('');
    setFormCategory('identity');
    setFormSubcategory('aadhaar_card');
    setFormFolderId('');
    setFormIssueDate('');
    setFormExpiryDate('');
    setFormNotes('');
    setSelectedFile(null);
    setFilePreviewUrl(null);
    setUploadError(null);
  };

  // Toggle Favorite / Star
  const handleToggleFavorite = async (docItem: LockerDocument, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedFavorite = !docItem.isFavorite;

    if (currentUser) {
      try {
        const docRef = doc(db, 'users', currentUser.uid, 'documents', docItem.id);
        await setDoc(docRef, { isFavorite: updatedFavorite, updatedAt: new Date().toISOString() }, { merge: true });
      } catch (err) {
        console.error('Failed to update favorite status:', err);
      }
    } else {
      const updated = documents.map(d => d.id === docItem.id ? { ...d, isFavorite: updatedFavorite } : d);
      setDocuments(updated);
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updated));
    }
  };

  // Delete Document
  const handleDeleteDocument = async (docItem: LockerDocument) => {
    try {
      if (currentUser) {
        // Delete Firestore doc
        await deleteDoc(doc(db, 'users', currentUser.uid, 'documents', docItem.id));
        // Delete Storage file if available
        if (docItem.storagePath) {
          try {
            const fileRef = ref(storage, docItem.storagePath);
            await deleteObject(fileRef);
          } catch {
            // Ignore if already gone
          }
        }
      } else {
        const updated = documents.filter(d => d.id !== docItem.id);
        setDocuments(updated);
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updated));
      }

      setDeleteConfirmDoc(null);
      if (previewDoc?.id === docItem.id) {
        setPreviewDoc(null);
      }
      showToast(t.lockerDocDeletedSuccess);
    } catch (err) {
      console.error('Error deleting document:', err);
      alert('दस्तावेज़ हटाने में त्रुटि हुई।');
    }
  };

  // Create Custom Folder
  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!folderName.trim()) return;

    const folderId = `fld_${Date.now()}`;
    const newFolder: LockerFolder = {
      id: folderId,
      userId: currentUser ? currentUser.uid : 'guest',
      name: folderName.trim(),
      color: folderColor,
      createdAt: new Date().toISOString()
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, 'users', currentUser.uid, 'folders', folderId), newFolder);
      } catch (err) {
        console.error('Error creating folder in Firestore:', err);
      }
    } else {
      const updated = [newFolder, ...folders];
      setFolders(updated);
      localStorage.setItem(GUEST_FOLDERS_KEY, JSON.stringify(updated));
    }

    setFolderName('');
    setIsCreateFolderModalOpen(false);
    showToast(t.lockerFolderCreatedSuccess);
  };

  // Download Document file
  const handleDownload = (docItem: LockerDocument, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!docItem.fileUrl) return;

    const link = document.createElement('a');
    link.href = docItem.fileUrl;
    link.download = docItem.fileName || `${docItem.title}.pdf`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Open Edit Modal
  const handleOpenEdit = (docItem: LockerDocument, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditDoc(docItem);
    setEditTitle(docItem.title);
    setEditCategory(docItem.category);
    setEditSubcategory(docItem.subcategory);
    setEditFolderId(docItem.folderId || '');
    setEditIssueDate(docItem.issueDate || '');
    setEditExpiryDate(docItem.expiryDate || '');
    setEditNotes(docItem.notes || '');
    setEditReplacementFile(null);
    setEditReplacementPreviewUrl(null);
  };

  const handleReplacementFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      alert(language === 'hi' ? 'फाइल 15MB से कम होनी चाहिए।' : 'File size must be under 15MB.');
      return;
    }
    setEditReplacementFile(file);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setEditReplacementPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setEditReplacementPreviewUrl(null);
    }
  };

  // Save Document Edits
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDoc || !editTitle.trim()) return;
    setIsSavingEdit(true);

    let updatedFileName = editDoc.fileName;
    let updatedFileType = editDoc.fileType;
    let updatedFileSize = editDoc.fileSize;
    let updatedFileUrl = editDoc.fileUrl;
    let updatedStoragePath = editDoc.storagePath;

    try {
      if (editReplacementFile) {
        updatedFileName = editReplacementFile.name;
        updatedFileType = editReplacementFile.type;
        updatedFileSize = editReplacementFile.size;

        if (currentUser) {
          updatedStoragePath = `users/${currentUser.uid}/documents/${editDoc.id}/${editReplacementFile.name}`;
          try {
            const fileRef = ref(storage, updatedStoragePath);
            const uploadSnapshot = await uploadBytes(fileRef, editReplacementFile);
            updatedFileUrl = await getDownloadURL(uploadSnapshot.ref);
          } catch {
            updatedFileUrl = await new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.readAsDataURL(editReplacementFile);
            });
          }
        } else {
          updatedFileUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.readAsDataURL(editReplacementFile);
          });
        }
      }

      const nowIso = new Date().toISOString();
      const updatedDoc: LockerDocument = {
        ...editDoc,
        title: editTitle.trim(),
        category: editCategory,
        subcategory: editSubcategory,
        folderId: editFolderId || undefined,
        issueDate: editIssueDate || undefined,
        expiryDate: editExpiryDate || undefined,
        notes: editNotes.trim() || undefined,
        fileName: updatedFileName,
        fileType: updatedFileType,
        fileSize: updatedFileSize,
        fileUrl: updatedFileUrl,
        storagePath: updatedStoragePath,
        updatedAt: nowIso
      };

      if (currentUser) {
        const docRef = doc(db, 'users', currentUser.uid, 'documents', editDoc.id);
        await setDoc(docRef, updatedDoc, { merge: true });
      } else {
        const updatedList = documents.map(d => d.id === editDoc.id ? updatedDoc : d);
        setDocuments(updatedList);
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(updatedList));
      }

      if (previewDoc?.id === editDoc.id) {
        setPreviewDoc(updatedDoc);
      }

      setEditDoc(null);
      showToast(language === 'hi' ? 'दस्तावेज़ विवरण सफलतापूर्वक अपडेट किया गया!' : 'Document details updated successfully!');
    } catch (err: any) {
      console.error('Error updating document:', err);
      alert(language === 'hi' ? 'दस्तावेज़ अपडेट करने में त्रुटि हुई।' : 'Error updating document details.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  // Export All Documents Manifest
  const handleExportAll = () => {
    if (documents.length === 0) {
      showToast(language === 'hi' ? 'एक्सपोर्ट करने के लिए कोई दस्तावेज़ नहीं है' : 'No documents to export');
      return;
    }

    const manifest = {
      platform: 'JANSAATHI (जनसाथी) Digital Locker',
      exportedAt: new Date().toISOString(),
      totalDocuments: documents.length,
      totalFolders: folders.length,
      folders: folders.map(f => ({ id: f.id, name: f.name, color: f.color })),
      documents: documents.map(d => ({
        id: d.id,
        title: d.title,
        category: d.category,
        subcategory: d.subcategory,
        fileName: d.fileName,
        fileType: d.fileType,
        fileSize: d.fileSize,
        issueDate: d.issueDate,
        expiryDate: d.expiryDate,
        notes: d.notes,
        isFavorite: d.isFavorite,
        folderId: d.folderId,
        createdAt: d.createdAt
      }))
    };

    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jansaathi_documents_manifest_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(t.lockerExportSuccess);
  };

  // Calculate days until expiry
  const getExpiryStatus = (expiryDateStr?: string) => {
    if (!expiryDateStr) return null;
    const expiry = new Date(expiryDateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { status: 'expired', label: language === 'hi' ? 'वैधता समाप्त' : 'Expired', color: 'bg-rose-100 text-rose-700 border-rose-200' };
    } else if (diffDays <= 30) {
      return { status: 'expiring', label: language === 'hi' ? `${diffDays} दिन में समाप्त` : `Expires in ${diffDays}d`, color: 'bg-amber-100 text-amber-800 border-amber-200' };
    } else {
      return { status: 'valid', label: language === 'hi' ? 'वैध' : 'Valid', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    }
  };

  // Filtered & Sorted documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((d) => {
      // Category filter
      if (selectedCategory !== 'all' && d.category !== selectedCategory) {
        return false;
      }
      // Subcategory filter
      if (selectedSubcategory !== 'all' && d.subcategory !== selectedSubcategory) {
        return false;
      }
      // Folder filter
      if (selectedFolderId !== 'all') {
        if (selectedFolderId === 'unassigned' && d.folderId) return false;
        if (selectedFolderId !== 'unassigned' && d.folderId !== selectedFolderId) return false;
      }
      // Starred filter
      if (showStarredOnly && !d.isFavorite) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = d.title.toLowerCase().includes(q);
        const matchesNotes = d.notes ? d.notes.toLowerCase().includes(q) : false;
        const matchesFile = d.fileName.toLowerCase().includes(q);
        const matchesSubcat = d.subcategory.toLowerCase().includes(q);
        if (!matchesTitle && !matchesNotes && !matchesFile && !matchesSubcat) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else {
        return a.title.localeCompare(b.title);
      }
    });
  }, [documents, selectedCategory, selectedSubcategory, selectedFolderId, showStarredOnly, searchQuery, sortBy]);

  // Document Counts by category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: documents.length };
    documents.forEach(doc => {
      counts[doc.category] = (counts[doc.category] || 0) + 1;
    });
    return counts;
  }, [documents]);

  // Expiring count
  const expiringCount = useMemo(() => {
    return documents.filter(d => {
      if (!d.expiryDate) return false;
      const status = getExpiryStatus(d.expiryDate);
      return status?.status === 'expiring' || status?.status === 'expired';
    }).length;
  }, [documents]);

  const starredCount = useMemo(() => {
    return documents.filter(d => d.isFavorite).length;
  }, [documents]);

  // Subcategories available for current selected category in upload modal
  const availableSubcategories = useMemo(() => {
    return LOCKER_SUBCATEGORIES.filter(s => s.category === formCategory);
  }, [formCategory]);

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-800 animate-slide-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Banner / Hero Header */}
      <div className="bg-gradient-to-b from-[#0B2545] to-[#081B33] text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-3 border border-amber-500/30">
                <Lock className="w-3.5 h-3.5" />
                <span>{t.lockerSecurityNotice}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black font-serif tracking-tight text-white flex items-center gap-3">
                <FolderLock className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
                <span>{t.lockerTitle}</span>
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                {t.lockerSubtitle}
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg hover:shadow-amber-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{t.lockerUploadBtn}</span>
              </button>

              <button
                onClick={() => {
                  setIsUploadModalOpen(true);
                  setTimeout(() => cameraInputRef.current?.click(), 200);
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4 text-emerald-400" />
                <span>{t.lockerCameraOption}</span>
              </button>

              <button
                onClick={() => setIsCreateFolderModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all cursor-pointer"
              >
                <FolderPlus className="w-4 h-4 text-blue-400" />
                <span className="hidden sm:inline">{t.lockerCreateFolder}</span>
              </button>

              <button
                onClick={handleExportAll}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all cursor-pointer"
                title={t.lockerExportAllBtn}
              >
                <DownloadCloud className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">{t.lockerExportAllBtn}</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">{t.lockerTotalDocs}</span>
                <FileText className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">
                {documents.length}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">{t.lockerCategoriesCount}</span>
                <Folder className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">
                {Object.keys(categoryCounts).filter(k => k !== 'all' && categoryCounts[k] > 0).length} / 6
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">{language === 'hi' ? 'वैधता समाप्ति सूचना' : 'Expiring Soon'}</span>
                <Clock className={`w-4 h-4 ${expiringCount > 0 ? 'text-rose-400' : 'text-slate-400'}`} />
              </div>
              <div className={`text-2xl sm:text-3xl font-black mt-1 ${expiringCount > 0 ? 'text-amber-300' : 'text-white'}`}>
                {expiringCount}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">{language === 'hi' ? 'पसंदीदा दस्तावेज़' : 'Starred'}</span>
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white mt-1">
                {starredCount}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Unauthenticated Guest Notice Banner */}
        {!currentUser && (
          <div className="mb-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {t.lockerRequiresAuthTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {t.lockerRequiresAuthDesc}
                </p>
              </div>
            </div>
            <button
              onClick={onOpenAuthModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B2545] text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-[#133763] transition-colors shrink-0 shadow-xs"
            >
              <LogIn className="w-4 h-4 text-amber-400" />
              <span>{t.loginBtn}</span>
            </button>
          </div>
        )}

        {/* Categories Bar (6 Categories as requested) */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <span>{language === 'hi' ? 'दस्तावेज़ मुख्य श्रेणियां' : 'Document Categories'}</span>
            </h2>
            {onNavigateApplications && (
              <button 
                onClick={onNavigateApplications}
                className="text-xs font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1"
              >
                <span>{t.lockerApplicationTrackingTitle}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {/* All Category Pill */}
            <button
              onClick={() => { setSelectedCategory('all'); setSelectedSubcategory('all'); }}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <FileText className={`w-4 h-4 ${selectedCategory === 'all' ? 'text-amber-400' : 'text-slate-500'}`} />
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {documents.length}
                </span>
              </div>
              <span className="text-xs sm:text-sm font-bold leading-tight">
                {language === 'hi' ? 'सभी दस्तावेज़' : 'All Documents'}
              </span>
            </button>

            {/* 6 Individual Categories */}
            {LOCKER_CATEGORIES.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.id); setSelectedSubcategory('all'); }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-blue-950 text-white border-blue-950 shadow-md ring-2 ring-blue-500/20'
                      : `${cat.bgLight} border-slate-200 hover:border-slate-300 hover:shadow-xs`
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-xs font-semibold ${isSelected ? 'text-amber-300' : cat.color}`}>
                      • {cat.id === 'identity' ? 'ID' : cat.id === 'land_property' ? 'Land' : cat.id === 'education' ? 'Edu' : cat.id === 'financial' ? 'Finance' : cat.id === 'government' ? 'Govt' : 'Personal'}
                    </span>
                    <span className={`text-xs px-1.5 py-0.2 rounded-full font-bold ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-700 shadow-2xs'
                    }`}>
                      {count}
                    </span>
                  </div>
                  <div>
                    <h4 className={`text-xs sm:text-sm font-bold leading-snug line-clamp-1 ${
                      isSelected ? 'text-white' : 'text-slate-900'
                    }`}>
                      {language === 'hi' ? cat.nameHi : cat.nameEn}
                    </h4>
                    <p className={`text-[10px] mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}>
                      {language === 'hi' ? cat.descriptionHi : cat.descriptionEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search, Filter & View Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.lockerSearchPlaceholder}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-slate-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Pills & Sort Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Folder Selector if any */}
              {folders.length > 0 && (
                <select
                  value={selectedFolderId}
                  onChange={(e) => setSelectedFolderId(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">{language === 'hi' ? 'सभी फोल्डर' : 'All Folders'}</option>
                  {folders.map(f => (
                    <option key={f.id} value={f.id}>📁 {f.name}</option>
                  ))}
                  <option value="unassigned">{language === 'hi' ? 'बिना फोल्डर के' : 'Unassigned'}</option>
                </select>
              )}

              {/* Starred Only Toggle */}
              <button
                onClick={() => setShowStarredOnly(!showStarredOnly)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  showStarredOnly
                    ? 'bg-amber-50 text-amber-900 border-amber-300 shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${showStarredOnly ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
                <span>{t.lockerFavoritesOnly}</span>
              </button>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 ml-1" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none py-1 pr-1 cursor-pointer"
                >
                  <option value="newest">{t.lockerSortNewest}</option>
                  <option value="oldest">{t.lockerSortOldest}</option>
                  <option value="name">{t.lockerSortName}</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Documents Content Grid / List */}
        {isLoading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-600">{t.loadingText}</p>
          </div>
        ) : filteredDocuments.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-8 sm:p-12 text-center max-w-2xl mx-auto my-8">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <FolderLock className="w-8 h-8" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              {t.lockerNoDocsTitle}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              {t.lockerNoDocsDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B2545] text-white text-sm font-bold rounded-xl hover:bg-[#133763] transition-all shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>{t.lockerUploadBtn}</span>
              </button>
              {(selectedCategory !== 'all' || searchQuery || showStarredOnly) && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                    setSelectedFolderId('all');
                    setSearchQuery('');
                    setShowStarredOnly(false);
                  }}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  {t.clearFilters}
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Documents Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredDocuments.map((docItem) => {
              const catMeta = LOCKER_CATEGORIES.find(c => c.id === docItem.category);
              const subcatMeta = LOCKER_SUBCATEGORIES.find(s => s.id === docItem.subcategory);
              const expiryStatus = getExpiryStatus(docItem.expiryDate);
              const isPdf = docItem.fileType === 'application/pdf';

              return (
                <div
                  key={docItem.id}
                  onClick={() => setPreviewDoc(docItem)}
                  className="group bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer relative"
                >
                  {/* Top card row: category pill + star button */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${catMeta?.bgLight || 'bg-slate-100'} ${catMeta?.borderColor || 'border-slate-200'} ${catMeta?.color || 'text-slate-700'}`}>
                          {language === 'hi' ? catMeta?.nameHi : catMeta?.nameEn}
                        </span>

                        {expiryStatus && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${expiryStatus.color}`}>
                            {expiryStatus.label}
                          </span>
                        )}

                        {subcatMeta?.isSensitiveId && (
                          <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.2 rounded">
                            {language === 'hi' ? 'मास्क्ड' : 'Masked ID'}
                          </span>
                        )}
                      </div>

                      {/* Favorite / Star Button */}
                      <button
                        onClick={(e) => handleToggleFavorite(docItem, e)}
                        className="p-1 text-slate-400 hover:text-amber-500 rounded-lg hover:bg-amber-50 transition-colors"
                        title="पसंदीदा में जोड़ें / Star"
                      >
                        <Star className={`w-4 h-4 ${docItem.isFavorite ? 'text-amber-500 fill-amber-500' : ''}`} />
                      </button>
                    </div>

                    {/* File Icon & Document Title */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isPdf ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
                      }`}>
                        {isPdf ? <FileText className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-blue-700 transition-colors line-clamp-2">
                          {docItem.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                          {subcatMeta ? (language === 'hi' ? subcatMeta.nameHi : subcatMeta.nameEn) : docItem.fileName}
                        </p>
                      </div>
                    </div>

                    {/* Notes preview if any */}
                    {docItem.notes && (
                      <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2 mb-3 line-clamp-2 italic border border-slate-100">
                        "{docItem.notes}"
                      </p>
                    )}

                    {/* Dates metadata */}
                    <div className="space-y-1 text-[11px] text-slate-500 mb-4">
                      {docItem.issueDate && (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{t.lockerIssueDateLabel}: {docItem.issueDate}</span>
                        </div>
                      )}
                      {docItem.expiryDate && (
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{t.lockerExpiryDateLabel}: {docItem.expiryDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom: File size and Action buttons */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono text-[11px]">
                      {(docItem.fileSize / 1024 > 1024) 
                        ? `${(docItem.fileSize / (1024 * 1024)).toFixed(1)} MB` 
                        : `${Math.round(docItem.fileSize / 1024)} KB`}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); setPreviewDoc(docItem); }}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title={language === 'hi' ? 'पूर्वावलोकन देखें' : 'Preview'}
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => handleOpenEdit(docItem, e)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                        title={t.lockerEditDocBtn}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => handleDownload(docItem, e)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                        title={t.lockerDownloadBtn}
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteConfirmDoc(docItem);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title={t.lockerDeleteBtn}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* 1. UPLOAD DOCUMENT MODAL                                                  */}
      {/* ========================================================================= */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0B2545] to-[#133763] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FolderLock className="w-6 h-6 text-amber-400" />
                <h3 className="font-bold text-base sm:text-lg">
                  {t.lockerUploadModalTitle}
                </h3>
              </div>
              <button
                onClick={closeUploadModal}
                className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleUploadSubmit} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              {/* Sensitive ID Security Notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{t.lockerMaskedAadhaarNotice}</span>
              </div>

              {/* Error feedback if any */}
              {uploadError && (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-800 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}

              {/* Document Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.lockerDocTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. मेरा आधार कार्ड / 10वीं मार्कशीट / खतौनी' : 'e.g. My Aadhaar Card, 10th Marksheet, Land Deed'}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-medium"
                />
              </div>

              {/* Category & Subcategory Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.lockerCategoryLabel}
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => {
                      const newCat = e.target.value as LockerCategory;
                      setFormCategory(newCat);
                      const firstSub = LOCKER_SUBCATEGORIES.find(s => s.category === newCat);
                      if (firstSub) setFormSubcategory(firstSub.id);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {LOCKER_CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>
                        {language === 'hi' ? c.nameHi : c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.lockerSubcategoryLabel}
                  </label>
                  <select
                    value={formSubcategory}
                    onChange={(e) => setFormSubcategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {availableSubcategories.map(s => (
                      <option key={s.id} value={s.id}>
                        {language === 'hi' ? s.nameHi : s.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Custom Folder Assignment (Optional) */}
              {folders.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.lockerMoveFolder}
                  </label>
                  <select
                    value={formFolderId}
                    onChange={(e) => setFormFolderId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">{language === 'hi' ? 'कोई फोल्डर नहीं (सामान्य)' : 'No Folder (General)'}</option>
                    {folders.map(f => (
                      <option key={f.id} value={f.id}>📁 {f.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* File Upload / Camera Zone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t.lockerSelectFileLabel}
                </label>

                {/* Hidden Native File Inputs */}
                <input
                  ref={standardFileInputRef}
                  type="file"
                  accept=".pdf,image/jpeg,image/png,image/jpg,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-4 text-center hover:border-blue-500 transition-colors bg-slate-50/50">
                  {selectedFile ? (
                    <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
                      <div className="flex items-center gap-3 overflow-hidden">
                        {filePreviewUrl ? (
                          <img src={filePreviewUrl} alt="Preview" className="w-10 h-10 object-cover rounded-lg shrink-0" />
                        ) : (
                          <FileText className="w-8 h-8 text-blue-600 shrink-0" />
                        )}
                        <div className="text-left truncate">
                          <p className="text-xs font-bold text-slate-800 truncate">{selectedFile.name}</p>
                          <p className="text-[11px] text-slate-500 font-mono">{(selectedFile.size / 1024).toFixed(0)} KB</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => { setSelectedFile(null); setFilePreviewUrl(null); }}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-center gap-3 mb-2">
                        <button
                          type="button"
                          onClick={() => standardFileInputRef.current?.click()}
                          className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs rounded-xl border border-slate-200 shadow-2xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5 text-blue-600" />
                          <span>{language === 'hi' ? 'कंप्यूटर/फोन से चुनें' : 'Choose File'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => cameraInputRef.current?.click()}
                          className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs rounded-xl border border-slate-200 shadow-2xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{t.lockerCameraOption}</span>
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        PDF, JPG, PNG • Max 15MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Issue Date & Expiry Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.lockerIssueDateLabel}
                  </label>
                  <input
                    type="date"
                    value={formIssueDate}
                    onChange={(e) => setFormIssueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.lockerExpiryDateLabel}
                  </label>
                  <input
                    type="date"
                    value={formExpiryDate}
                    onChange={(e) => setFormExpiryDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.lockerNotesLabel}
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. बैंक खाता से लिंक, आवेदन संदर्भ या पहचान विवरण' : 'e.g. Registered in Land revenue office, bank linked'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Privacy Consent Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="mt-1 rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span className="text-xs text-slate-600 leading-tight">
                    {t.lockerPrivacyConsentNotice}
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeUploadModal}
                  disabled={isUploading}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  disabled={isUploading || !privacyConsent}
                  className="px-5 py-2.5 bg-[#0B2545] hover:bg-[#133763] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isUploading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                      <span>{t.lockerUploadingMsg}</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-amber-300" />
                      <span>{t.lockerSaveDocBtn}</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. DOCUMENT PREVIEW MODAL                                                 */}
      {/* ========================================================================= */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3 overflow-hidden pr-2">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <h3 className="font-bold text-sm sm:text-base text-white truncate">
                    {previewDoc.title}
                  </h3>
                  <p className="text-xs text-slate-400 truncate">
                    {previewDoc.fileName} • {new Date(previewDoc.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(previewDoc)}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                  title={t.lockerDownloadBtn}
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Preview Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100 flex items-center justify-center">
              {previewDoc.fileType.startsWith('image/') || previewDoc.fileUrl.startsWith('data:image/') ? (
                <img
                  src={previewDoc.fileUrl}
                  alt={previewDoc.title}
                  className="max-h-[60vh] max-w-full rounded-xl object-contain shadow-md border border-slate-200 bg-white"
                />
              ) : (
                <div className="bg-white rounded-2xl p-8 sm:p-12 text-center max-w-md border border-slate-200 shadow-sm">
                  <FileText className="w-16 h-16 text-rose-500 mx-auto mb-4" />
                  <h4 className="font-bold text-slate-900 text-base mb-1">
                    {previewDoc.title}
                  </h4>
                  <p className="text-xs text-slate-500 mb-6">
                    {previewDoc.fileName} ({(previewDoc.fileSize / 1024).toFixed(0)} KB)
                  </p>
                  <button
                    onClick={() => handleDownload(previewDoc)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.lockerDownloadBtn}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Modal Footer with Metadata */}
            <div className="bg-white p-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-slate-800">
                  {language === 'hi' ? 'श्रेणी:' : 'Category:'} {previewDoc.category}
                </span>
                {previewDoc.issueDate && (
                  <span>{t.lockerIssueDateLabel}: {previewDoc.issueDate}</span>
                )}
                {previewDoc.expiryDate && (
                  <span>{t.lockerExpiryDateLabel}: {previewDoc.expiryDate}</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(previewDoc)}
                  className="text-amber-700 hover:text-amber-800 font-semibold flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 rounded-xl transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{t.lockerEditDocBtn}</span>
                </button>

                <button
                  onClick={() => {
                    setDeleteConfirmDoc(previewDoc);
                  }}
                  className="text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1.5 px-3 py-1.5 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.lockerDeleteBtn}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2.5. EDIT DOCUMENT MODAL                                                  */}
      {/* ========================================================================= */}
      {editDoc && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0B2545] to-[#133763] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Edit3 className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base sm:text-lg">
                  {t.lockerEditModalTitle}
                </h3>
              </div>
              <button
                onClick={() => setEditDoc(null)}
                className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {/* Document Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.lockerDocTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Category & Subcategory */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.lockerCategoryLabel}
                  </label>
                  <select
                    value={editCategory}
                    onChange={(e) => {
                      const newCat = e.target.value as LockerCategory;
                      setEditCategory(newCat);
                      const subcats = LOCKER_SUBCATEGORIES.filter(s => s.category === newCat);
                      if (subcats.length > 0) setEditSubcategory(subcats[0].id);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {LOCKER_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {language === 'hi' ? c.nameHi : c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.lockerSubcategoryLabel}
                  </label>
                  <select
                    value={editSubcategory}
                    onChange={(e) => setEditSubcategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {LOCKER_SUBCATEGORIES.filter(s => s.category === editCategory).map((s) => (
                      <option key={s.id} value={s.id}>
                        {language === 'hi' ? s.nameHi : s.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Move to Folder */}
              {folders.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.lockerMoveFolder}
                  </label>
                  <select
                    value={editFolderId}
                    onChange={(e) => setEditFolderId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">{language === 'hi' ? 'कोई फोल्डर नहीं (सामान्य)' : 'None (General Locker)'}</option>
                    {folders.map(f => (
                      <option key={f.id} value={f.id}>📁 {f.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Replace Document File (Optional) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t.lockerReplaceDocBtn} ({language === 'hi' ? 'वैकल्पिक' : 'Optional'})
                </label>
                <input
                  ref={editFileInputRef}
                  type="file"
                  accept=".pdf,image/jpeg,image/png,image/jpg,image/webp"
                  onChange={handleReplacementFileChange}
                  className="hidden"
                />

                <div className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex items-center justify-between">
                  {editReplacementFile ? (
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div className="truncate">
                        <p className="text-xs font-bold text-slate-800 truncate">{editReplacementFile.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{(editReplacementFile.size / 1024).toFixed(0)} KB</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span className="truncate">{editDoc.fileName}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    {editReplacementFile && (
                      <button
                        type="button"
                        onClick={() => { setEditReplacementFile(null); setEditReplacementPreviewUrl(null); }}
                        className="text-slate-400 hover:text-rose-600 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => editFileInputRef.current?.click()}
                      className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs rounded-lg border border-slate-200 cursor-pointer shadow-2xs"
                    >
                      {editReplacementFile 
                        ? (language === 'hi' ? 'अन्य चुनें' : 'Change') 
                        : (language === 'hi' ? 'नई फाइल चुनें' : 'Select New File')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Issue Date & Expiry Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.lockerIssueDateLabel}
                  </label>
                  <input
                    type="date"
                    value={editIssueDate}
                    onChange={(e) => setEditIssueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.lockerExpiryDateLabel}
                  </label>
                  <input
                    type="date"
                    value={editExpiryDate}
                    onChange={(e) => setEditExpiryDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.lockerNotesLabel}
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditDoc(null)}
                  disabled={isSavingEdit}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSavingEdit ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                      <span>{language === 'hi' ? 'सहेज रहे हैं...' : 'Saving...'}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-slate-950" />
                      <span>{language === 'hi' ? 'बदलाव सहेजें' : 'Save Changes'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. CREATE FOLDER MODAL                                                    */}
      {/* ========================================================================= */}
      {isCreateFolderModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 sm:p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <FolderPlus className="w-5 h-5 text-blue-600" />
                <span>{t.lockerCreateFolder}</span>
              </div>
              <button onClick={() => setIsCreateFolderModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateFolder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {language === 'hi' ? 'फोल्डर का नाम' : 'Folder Name'}
                </label>
                <input
                  type="text"
                  required
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. भूमि दस्तावेज, स्कॉलरशिप कागजात' : 'e.g. Land Records, Scholarships'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {language === 'hi' ? 'रंग चुनें' : 'Color Tag'}
                </label>
                <div className="flex items-center gap-2">
                  {['blue', 'emerald', 'amber', 'purple', 'rose', 'cyan'].map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setFolderColor(col)}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        folderColor === col ? 'ring-2 ring-offset-2 ring-slate-800 scale-110' : 'opacity-80'
                      } ${
                        col === 'blue' ? 'bg-blue-500 border-blue-600' :
                        col === 'emerald' ? 'bg-emerald-500 border-emerald-600' :
                        col === 'amber' ? 'bg-amber-500 border-amber-600' :
                        col === 'purple' ? 'bg-purple-500 border-purple-600' :
                        col === 'rose' ? 'bg-rose-500 border-rose-600' :
                        'bg-cyan-500 border-cyan-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateFolderModalOpen(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  {t.closeBtn}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  {language === 'hi' ? 'फोल्डर बनाएं' : 'Create Folder'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. DELETE CONFIRMATION MODAL                                              */}
      {/* ========================================================================= */}
      {deleteConfirmDoc && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 text-center mb-2">
              {t.lockerDeleteBtn}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 text-center leading-relaxed mb-6">
              {t.lockerConfirmDelete}
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setDeleteConfirmDoc(null)}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                {language === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                onClick={() => handleDeleteDocument(deleteConfirmDoc)}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                {t.lockerDeleteBtn}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
