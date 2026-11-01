import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Bell, 
  X, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { UserNotification, LockerDocument } from '../types';

interface NotificationCenterProps {
  documents: LockerDocument[];
  onNavigateTab: (tab: string) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  documents,
  onNavigateTab
}) => {
  const { language } = useTranslation();
  const isHi = language === 'hi';

  const [isOpen, setIsOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'expiry' | 'deadlines' | 'updates'>('all');
  const [readIds, setReadIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('jansaathi_read_notifications');
      if (stored) return new Set(JSON.parse(stored));
    } catch {}
    return new Set();
  });

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Compute dynamic notifications
  const notifications: UserNotification[] = useMemo(() => {
    const list: UserNotification[] = [];
    const now = new Date();

    // 1. Digital Locker Document Expiry Alerts
    for (const doc of documents) {
      if (doc.expiryDate) {
        const expDate = new Date(doc.expiryDate);
        const diffTime = expDate.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) {
          list.push({
            id: `exp_over_${doc.id}`,
            type: 'expiry_alert',
            titleHi: `दस्तावेज़ समाप्त: ${doc.title}`,
            titleEn: `Document Expired: ${doc.title}`,
            messageHi: `आपका दस्तावेज़ "${doc.title}" समाप्त हो चुका है। कृपया तुरंत नवीनीकरण करें।`,
            messageEn: `Your document "${doc.title}" has expired. Please apply for renewal immediately.`,
            date: doc.expiryDate,
            isRead: readIds.has(`exp_over_${doc.id}`),
            actionTab: 'locker',
            urgent: true
          });
        } else if (diffDays <= 30) {
          list.push({
            id: `exp_soon_${doc.id}`,
            type: 'expiry_alert',
            titleHi: `दस्तावेज़ समाप्ति चेतावनी: ${doc.title}`,
            titleEn: `Expiry Warning: ${doc.title}`,
            messageHi: `आपका दस्तावेज़ "${doc.title}" अगले ${diffDays} दिनों में समाप्त होने वाला है।`,
            messageEn: `Your document "${doc.title}" will expire in ${diffDays} days.`,
            date: doc.expiryDate,
            isRead: readIds.has(`exp_soon_${doc.id}`),
            actionTab: 'locker',
            urgent: true
          });
        } else if (diffDays <= 60) {
          list.push({
            id: `exp_warn_${doc.id}`,
            type: 'expiry_alert',
            titleHi: `नवीनीकरण अनुस्मारक: ${doc.title}`,
            titleEn: `Renewal Reminder: ${doc.title}`,
            messageHi: `आपका दस्तावेज़ "${doc.title}" 60 दिनों में समाप्त होगा। नवीनीकरण प्रक्रिया देखें।`,
            messageEn: `Your document "${doc.title}" will expire in ${diffDays} days.`,
            date: doc.expiryDate,
            isRead: readIds.has(`exp_warn_${doc.id}`),
            actionTab: 'locker',
            urgent: false
          });
        }
      }
    }

    // 2. Official Statutory Deadlines
    list.push({
      id: 'notif_nsp_deadline',
      type: 'deadline',
      titleHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) - वन टाइम रजिस्ट्रेशन',
      titleEn: 'National Scholarship Portal (NSP) - OTR Renewal',
      messageHi: 'कक्षा 9-12 एवं उच्च शिक्षा छात्रवृत्ति हेतु OTR बायोमेट्रिक सत्यापन अवश्य पूरा करें।',
      messageEn: 'Ensure OTR biometric Aadhaar registration is completed before current batch closing.',
      date: '2026-11-15',
      isRead: readIds.has('notif_nsp_deadline'),
      linkUrl: 'https://scholarships.gov.in',
      urgent: false
    });

    list.push({
      id: 'notif_pmkisan_ekyc',
      type: 'deadline',
      titleHi: 'पीएम-किसान सम्मान निधि - अनिवार्य e-KYC',
      titleEn: 'PM-KISAN Samman Nidhi - Mandatory e-KYC',
      messageHi: 'आगामी ₹2,000 की किस्त पाने के लिए पीएम-किसान पोर्टल पर आधार ओटीपी e-KYC पूरा करें।',
      messageEn: 'Complete Aadhaar OTP or Face e-KYC on pmkisan.gov.in for prompt DBT transfer.',
      date: '2026-11-30',
      isRead: readIds.has('notif_pmkisan_ekyc'),
      linkUrl: 'https://pmkisan.gov.in',
      urgent: true
    });

    // 3. Government Scheme Updates
    list.push({
      id: 'notif_ayushman_vay',
      type: 'circular',
      titleHi: 'आयुष्मान वय वंदना - 70+ वरिष्ठ नागरिकों हेतु ₹5 लाख निःशुल्क इलाज',
      titleEn: 'Ayushman Vay Vandana - Free ₹5L Coverage for 70+ Seniors',
      messageHi: 'परिवार की आय सीमा के बिना 70 वर्ष या उससे अधिक आयु के सभी वृद्धों का नया गोल्डन कार्ड बनना प्रारंभ।',
      messageEn: 'All senior citizens aged 70 and above can now generate free Ayushman golden cards.',
      date: '2026-10-29',
      isRead: readIds.has('notif_ayushman_vay'),
      linkUrl: 'https://beneficiary.nha.gov.in',
      urgent: false
    });

    list.push({
      id: 'notif_sukanya_rates',
      type: 'circular',
      titleHi: 'सुकन्या समृद्धि योजना - 8.2% उच्चतम सुरक्षित ब्याज दर',
      titleEn: 'Sukanya Samriddhi Yojana - 8.2% Sovereign High Interest',
      messageHi: '10 वर्ष तक की बेटियों के नाम पर डाकघर या बैंक में सुकन्या खाता खुलवाएं व पूर्ण कर छूट पाएं।',
      messageEn: 'Avail highest 8.2% sovereign guaranteed compound interest and Section 80C tax exemption.',
      date: '2026-10-25',
      isRead: readIds.has('notif_sukanya_rates'),
      actionTab: 'services',
      urgent: false
    });

    return list;
  }, [documents, readIds]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const filteredList = useMemo(() => {
    if (activeFilter === 'expiry') {
      return notifications.filter(n => n.type === 'expiry_alert');
    }
    if (activeFilter === 'deadlines') {
      return notifications.filter(n => n.type === 'deadline');
    }
    if (activeFilter === 'updates') {
      return notifications.filter(n => n.type === 'circular');
    }
    return notifications;
  }, [notifications, activeFilter]);

  const markAllRead = () => {
    const next = new Set(readIds);
    notifications.forEach(n => next.add(n.id));
    setReadIds(next);
    localStorage.setItem('jansaathi_read_notifications', JSON.stringify(Array.from(next)));
  };

  const markItemRead = (id: string) => {
    const next = new Set(readIds);
    next.add(id);
    setReadIds(next);
    localStorage.setItem('jansaathi_read_notifications', JSON.stringify(Array.from(next)));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
        title={isHi ? 'सूचना केंद्र (Notifications)' : 'Notification Center'}
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notifications Drawer Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Header */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold font-serif">
                {isHi ? 'नागरिक सूचना केंद्र' : 'Smart Notifications'}
              </h3>
              {unreadCount > 0 && (
                <span className="bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {unreadCount} {isHi ? 'नए' : 'new'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-[11px] font-semibold text-slate-300 hover:text-amber-400 flex items-center gap-1 cursor-pointer"
                  title="सभी पढ़े"
                >
                  <Check className="w-3 h-3" />
                  <span>{isHi ? 'पढ़ा हुआ मार्क करें' : 'Mark all read'}</span>
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 p-2 bg-slate-50 border-b border-slate-100 text-xs overflow-x-auto">
            {[
              { id: 'all', labelHi: 'सभी', labelEn: 'All' },
              { id: 'expiry', labelHi: 'दस्तावेज़ समाप्ति', labelEn: 'Doc Expiry' },
              { id: 'deadlines', labelHi: 'अंतिम तिथियाँ', labelEn: 'Deadlines' },
              { id: 'updates', labelHi: 'सरकारी अपडेट', labelEn: 'Updates' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id as any)}
                className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-colors ${
                  activeFilter === f.id
                    ? 'bg-[#0B2545] text-white'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {isHi ? f.labelHi : f.labelEn}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="max-h-[360px] overflow-y-auto divide-y divide-slate-100">
            {filteredList.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                <p>{isHi ? 'कोई नई सूचना नहीं है' : 'No notifications in this category'}</p>
              </div>
            ) : (
              filteredList.map(item => {
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      markItemRead(item.id);
                      if (item.actionTab) {
                        onNavigateTab(item.actionTab);
                        setIsOpen(false);
                      }
                    }}
                    className={`p-3.5 hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-3 ${
                      !item.isRead ? 'bg-amber-50/40' : ''
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {item.type === 'expiry_alert' && (
                        <AlertTriangle className={`w-4 h-4 ${item.urgent ? 'text-red-600' : 'text-amber-600'}`} />
                      )}
                      {item.type === 'deadline' && (
                        <Clock className="w-4 h-4 text-indigo-600" />
                      )}
                      {item.type === 'circular' && (
                        <Sparkles className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className={`text-xs font-bold leading-tight ${item.urgent ? 'text-red-950 font-bold' : 'text-slate-900'}`}>
                          {isHi ? item.titleHi : item.titleEn}
                        </h4>
                        {!item.isRead && (
                          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                        {isHi ? item.messageHi : item.messageEn}
                      </p>

                      <div className="flex items-center justify-between mt-2 pt-1 text-[10px] text-slate-400">
                        <span>{item.date}</span>
                        {item.linkUrl ? (
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-blue-600 hover:underline flex items-center gap-0.5 font-bold"
                          >
                            <span>{isHi ? 'पोर्टल लिंक' : 'Portal'}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : (
                          <span className="text-amber-800 font-bold flex items-center gap-0.5">
                            <span>{isHi ? 'देखें' : 'View'}</span>
                            <ChevronRight className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
            <span className="text-[10px] text-slate-400 font-medium">
              {isHi ? 'जनसाथी सुरक्षित नागरिक अलर्ट' : 'JANSAATHI Sovereign Citizen Alerts'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
