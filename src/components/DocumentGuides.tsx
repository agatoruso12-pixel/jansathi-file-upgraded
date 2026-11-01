import React, { useState } from 'react';
import { 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  FileCheck2, 
  Clock, 
  Coins, 
  PhoneCall, 
  ShieldCheck, 
  AlertCircle,
  HelpCircle,
  FileText
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { DocumentGuideItem } from '../types';

export const DOCUMENT_GUIDES_DATA: DocumentGuideItem[] = [
  {
    id: 'guide-khatauni',
    titleHi: 'खतौनी एवं खसरा नकल ऑनलाइन कैसे निकालें (भूलेख)',
    titleEn: 'How to View & Download Khatauni & Khasra (Bhulekh Land Records)',
    shortDescHi: 'उत्तर प्रदेश भूलेख पोर्टल से अपनी जमीन का अधिकार अभिलेख (खतौनी नकल) एवं गाटा संख्या ऑनलाइन देखने की चरणबद्ध प्रक्रिया।',
    shortDescEn: 'Step-by-step procedure to view and download certified land ownership records (Khatauni) online.',
    departmentHi: 'राजस्व परिषद, उत्तर प्रदेश सरकार',
    departmentEn: 'Board of Revenue, Government of Uttar Pradesh',
    officialPortalUrl: 'https://upbhulekh.gov.in',
    officialPortalName: 'upbhulekh.gov.in',
    processingTimeHi: 'तत्काल (रियल-टाइम 2 मिनट में)',
    processingTimeEn: 'Instant (within 2 minutes online)',
    officialFeeHi: 'ऑनलाइन देखना पूर्णतः निःशुल्क (प्रमाणित प्रति ₹15)',
    officialFeeEn: 'Free online viewing (Certified copy ₹15)',
    helpline: '0522-2217145 (राजस्व हेल्पलाइन)',
    requiredDocuments: [
      'जनपद (जिले), तहसील एवं गांव का नाम',
      'खसरा / गाटा संख्या अथवा खाता संख्या अथवा खातेदार (जमीन मालिक) का नाम'
    ],
    stepsHi: [
      { title: 'पोर्टल खोलें', desc: 'ब्राउज़र में आधिकारिक वेबसाइट upbhulekh.gov.in खोलें।' },
      { title: 'सेवा चुनें', desc: '"खतौनी (अधिकार अभिलेख) की नकल देखें" विकल्प पर क्लिक करें और सुरक्षा कैप्चा भरें।' },
      { title: 'स्थान चुनें', desc: 'सूची से अपना जनपद (जिला), तहसील और फिर अपने गांव का पहला अक्षर चुनकर गांव चुनें।' },
      { title: 'गाटा या नाम से खोजें', desc: 'अपनी जमीन का गाटा संख्या दर्ज करें अथवा खातेदार का नाम दर्ज करके खोजें।' },
      { title: 'नकल देखें व सुरक्षित करें', desc: 'खातेदार के नाम पर क्लिक कर "उद्धरण देखें" दबाएं। आपकी खतौनी स्क्रीन पर आ जाएगी, इसे PDF सेव या प्रिंट कर लें।' }
    ],
    stepsEn: [
      { title: 'Open Official Portal', desc: 'Navigate to the official portal: upbhulekh.gov.in.' },
      { title: 'Select Service', desc: 'Click "View Khatauni (Record of Rights)" and solve captcha.' },
      { title: 'Select Location', desc: 'Choose your District, Tehsil, and Village from the dropdowns.' },
      { title: 'Search by Gata or Name', desc: 'Enter Khasra/Gata number or search by owner name.' },
      { title: 'View & Print', desc: 'Click "View Extract" to display complete landholding and print as PDF.' }
    ],
    keyTipsHi: [
      'पीएम-किसान या कृषि ऋण के लिए अद्यतन खतौनी ही मान्य होती है।',
      'यदि जमीन पर कोई बैंक बंधक (Loan/Mortgage) है तो वह खतौनी की दाईं ओर "टिप्पणी" कॉलम में दर्ज दिखाई देगा।'
    ],
    keyTipsEn: [
      'Only the latest certified Khatauni is accepted for PM-KISAN or crop loan applications.',
      'Bank loans and mortgages are displayed on the right-hand remarks column.'
    ]
  },
  {
    id: 'guide-instant-pan',
    titleHi: 'मात्र 10 मिनट में निःशुल्क तत्काल ई-पैन कार्ड बनाएं',
    titleEn: 'Get Free Instant e-PAN Card in 10 Minutes via Aadhaar',
    shortDescHi: 'आयकर विभाग की नई ई-फाइलिंग सुविधा द्वारा आधार ई-केवाईसी के माध्यम से बिना किसी शुल्क के वैध डिजिटल पैन कार्ड प्राप्त करें।',
    shortDescEn: 'Generate an authentic, digitally signed Permanent Account Number (PAN) card for free via Aadhaar OTP.',
    departmentHi: 'आयकर विभाग, वित्त मंत्रालय, भारत सरकार',
    departmentEn: 'Income Tax Department, Ministry of Finance',
    officialPortalUrl: 'https://www.incometax.gov.in/iec/fposervices/#/pre-login/instant-e-pan',
    officialPortalName: 'incometax.gov.in',
    processingTimeHi: '10 मिनट में तैयार',
    processingTimeEn: 'Ready within 10 minutes',
    officialFeeHi: 'पूर्णतः निःशुल्क (₹0)',
    officialFeeEn: 'Completely Free (₹0)',
    helpline: '1800 180 1961',
    requiredDocuments: [
      '12 अंकों का आधार नंबर',
      'आधार से लिंक सक्रिय मोबाइल नंबर (OTP सत्यापन हेतु)'
    ],
    stepsHi: [
      { title: 'ई-फाइलिंग पोर्टल पर जाएं', desc: 'incometax.gov.in खोलें और "Instant e-PAN" विकल्प पर क्लिक करें।' },
      { title: 'नया ई-पैन चुनें', desc: '"Get New e-PAN" बटन दबाएं।' },
      { title: 'आधार नंबर प्रविष्ट करें', desc: 'अपना आधार नंबर भरें और नियम व शर्तें स्वीकार करें।' },
      { title: 'OTP सत्यापित करें', desc: 'आधार से लिंक मोबाइल पर आया 6 अंकों का OTP दर्ज करें।' },
      { title: 'विवरण जांचें व डाउनलोड करें', desc: 'नाम, जन्मतिथि व फोटो जांचकर सबमिट करें। 10 मिनट बाद "Check Status / Download PAN" से पासवर्ड-सुरक्षित PDF डाउनलोड करें।' }
    ],
    stepsEn: [
      { title: 'Open e-Filing Portal', desc: 'Go to incometax.gov.in and click "Instant e-PAN".' },
      { title: 'Get New e-PAN', desc: 'Click the "Get New e-PAN" button.' },
      { title: 'Enter Aadhaar', desc: 'Provide 12-digit Aadhaar and consent to validation.' },
      { title: 'Verify OTP', desc: 'Enter the 6-digit OTP sent to Aadhaar-registered mobile.' },
      { title: 'Download PAN PDF', desc: 'Confirm details and download password-protected e-PAN after 10 minutes.' }
    ],
    keyTipsHi: [
      'ई-पैन कार्ड की पीडीएफ फाइल का पासवर्ड आपकी जन्मतिथि होती है (DDMMYYYY फॉर्मेट में, बिना स्लैश)।',
      'यह डिजिटल ई-पैन बैंक खाता खोलने एवं सभी कानूनी कार्यों के लिए प्लास्टिक कार्ड के समान ही 100% मान्य है।'
    ],
    keyTipsEn: [
      'The PDF password is your date of birth in DDMMYYYY format without spaces or slashes.',
      'Digitally signed e-PAN is 100% legally at par with physical laminated PAN cards.'
    ]
  },
  {
    id: 'guide-birth-cert',
    titleHi: 'बच्चे का जन्म प्रमाण पत्र (Birth Certificate) ऑनलाइन आवेदन',
    titleEn: 'Apply Online for Child Birth Certificate (CRS Portal)',
    shortDescHi: 'नागरिक पंजीकरण प्रणाली (CRS) द्वारा नवजात बालक/बालिका का आधिकारिक जन्म प्रमाण पत्र पंजीकरण प्रक्रिया।',
    shortDescEn: 'Official national portal procedure to register and obtain digitally signed birth certificates.',
    departmentHi: 'भारत के महारजिस्ट्रार कार्यालय (ORGI), गृह मंत्रालय',
    departmentEn: 'Office of the Registrar General of India, Ministry of Home Affairs',
    officialPortalUrl: 'https://crsorgi.gov.in',
    officialPortalName: 'crsorgi.gov.in',
    processingTimeHi: '7 से 15 कार्यदिवस',
    processingTimeEn: '7 to 15 working days',
    officialFeeHi: '21 दिनों के भीतर ₹0 (निःशुल्क) | 21 से 30 दिन: ₹2 | 1 वर्ष बाद SDM आदेश',
    officialFeeEn: 'Free within 21 days | ₹2 within 30 days | SDM order after 1 year',
    helpline: '1800 11 0031',
    requiredDocuments: [
      'अस्पताल से प्राप्त जन्म सूचना पर्ची (Discharge Summary / Birth Slip)',
      'माता एवं पिता दोनों का आधार कार्ड',
      'माता-पिता का विवाह प्रमाण पत्र अथवा संयुक्त शपथ पत्र (यदि लागू हो)'
    ],
    stepsHi: [
      { title: 'CRS पोर्टल पर जाएं', desc: 'crsorgi.gov.in पर जाएं और "General Public Signup" से खाता बनाएं।' },
      { title: 'आवेदन प्रपत्र भरें', desc: 'शिशु का नाम, लिंग, जन्मतिथि, जन्म स्थान (अस्पताल या घर) का पता भरें।' },
      { title: 'माता-पिता का विवरण दें', desc: 'माता व पिता का आधार नंबर, शैक्षणिक स्तर एवं व्यवसाय भरें।' },
      { title: 'अस्पताल पर्ची संलग्न करें', desc: 'अस्पताल से प्राप्त जन्म सूचना पर्ची को PDF या JPG में अपलोड करें।' },
      { title: 'रजिस्ट्रार सत्यापन', desc: 'फॉर्म सबमिट कर प्रिंट लें। स्थानीय रजिस्ट्रार (नगर पालिका या ग्राम विकास अधिकारी) द्वारा सत्यापन उपरांत डिजिटल प्रमाण पत्र डाउनलोड करें।' }
    ],
    stepsEn: [
      { title: 'Sign up on CRS', desc: 'Visit crsorgi.gov.in and create a citizen public account.' },
      { title: 'Fill Birth Details', desc: 'Enter child name, gender, date and place of birth.' },
      { title: 'Parent Credentials', desc: 'Provide parents Aadhaar and residence details.' },
      { title: 'Upload Proof', desc: 'Upload hospital institutional delivery summary or doctor slip.' },
      { title: 'Registrar Approval', desc: 'Download digitally signed certificate upon Registrar verification.' }
    ],
    keyTipsHi: [
      'जन्म के 21 दिनों के भीतर आवेदन करने पर कोई विलंब शुल्क नहीं लगता।',
      'सुकन्या समृद्धि खाता, स्कूल प्रवेश एवं पासपोर्ट के लिए जन्म प्रमाण पत्र प्राथमिक साक्ष्य है।'
    ],
    keyTipsEn: [
      'Always apply within 21 days to avoid statutory late penalties.',
      'Birth certificate is mandatory for Sukanya Samriddhi and school enrollment.'
    ]
  },
  {
    id: 'guide-driving-licence',
    titleHi: 'घर बैठे लर्निंग एवं परमानेंट ड्राइविंग लाइसेंस आवेदन (सारथी)',
    titleEn: 'Apply for Learner & Driving Licence Online (Sarathi Parivahan)',
    shortDescHi: 'आरटीओ के चक्कर लगाए बिना आधार प्रमाणीकरण द्वारा घर बैठे ऑनलाइन टेस्ट देकर लर्निंग लाइसेंस प्राप्त करें।',
    shortDescEn: 'Aadhaar-based contactless learner license test and appointment booking for driving licence.',
    departmentHi: 'सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH), भारत सरकार',
    departmentEn: 'Ministry of Road Transport and Highways',
    officialPortalUrl: 'https://sarathi.parivahan.gov.in',
    officialPortalName: 'sarathi.parivahan.gov.in',
    processingTimeHi: 'लर्निंग लाइसेंस: उसी दिन (ऑनलाइन टेस्ट पास होने पर)',
    processingTimeEn: 'Learner Licence: Same day online',
    officialFeeHi: 'लर्निंग लाइसेंस: ₹150 - ₹200 | स्थायी DL टेस्ट: ₹300 - ₹500',
    officialFeeEn: 'LL: ₹150 - ₹200 | Permanent DL Test: ₹300 - ₹500',
    helpline: '0120-4925505',
    requiredDocuments: [
      'आधार कार्ड (सक्रिय मोबाइल लिंक सहित)',
      'पासपोर्ट साइज फोटो एवं हस्ताक्षर (सफेद कागज पर)',
      'आयु प्रमाण पत्र (10वीं की मार्कशीट या जन्म प्रमाण पत्र)'
    ],
    stepsHi: [
      { title: 'राज्य चुनें', desc: 'sarathi.parivahan.gov.in पर जाकर अपना राज्य (जैसे उत्तर प्रदेश) चुनें।' },
      { title: 'Apply for LL', desc: '"Apply for Learner Licence" पर क्लिक करें और "Submit via Aadhaar" चुनें।' },
      { title: 'आधार OTP सत्यापन', desc: 'आधार OTP से विवरण स्वतः भर जाएगा। अपने वाहन की श्रेणी (जैसे MCWG / LMV) चुनें।' },
      { title: 'शुल्क भुगतान', desc: 'ऑनलाइन डेबिट कार्ड, UPI या नेटबैंकिंग से सरकारी शुल्क जमा करें।' },
      { title: 'ऑनलाइन टेस्ट दें', desc: 'रोड सेफ्टी ट्यूटोरियल देखें और घर बैठे कंप्यूटर/मोबाइल कैमरे के सामने ऑनलाइन LL टेस्ट पास कर तुरंत लाइसेंस प्रिंट करें।' }
    ],
    stepsEn: [
      { title: 'Select Resident State', desc: 'Open sarathi.parivahan.gov.in and choose your state.' },
      { title: 'Contactless Application', desc: 'Select "Apply for Learner Licence" with Aadhaar authentication.' },
      { title: 'Select Vehicle Class', desc: 'Select motorcycle with gear (MCWG) or Light Motor Vehicle (LMV).' },
      { title: 'Statutory Fee', desc: 'Pay government fee via UPI/Netbanking.' },
      { title: 'Online Test & Issuance', desc: 'Watch safety video, pass the online camera-proctored test, and download LL.' }
    ],
    keyTipsHi: [
      'लर्निंग लाइसेंस 6 माह तक वैध होता है। इसके बनने के 30 दिन बाद कभी भी स्थायी DL के लिए आवेदन किया जा सकता है।',
      'अपने लाइसेंस को डिजिलॉकर या एम-परिवहन ऐप में जोड़ें; यह पुलिस जांच में 100% कानूनी मान्य है।'
    ],
    keyTipsEn: [
      'Learner licence is valid for 6 months. Apply for permanent DL after 30 days.',
      'Add your DL to DigiLocker or mParivahan for legal physical-free transit.'
    ]
  },
  {
    id: 'guide-ration-card',
    titleHi: 'नया राशन कार्ड बनवाना एवं परिवार के सदस्य का नाम जोड़ना',
    titleEn: 'Apply for New Ration Card & Add Family Member (NFSA)',
    shortDescHi: 'राष्ट्रीय खाद्य सुरक्षा के तहत नया राशन कार्ड आवेदन, नए बच्चे/सदस्य का नाम जोड़ना एवं ई-केवाईसी प्रक्रिया।',
    shortDescEn: 'Procedure to apply for NFSA ration cards, member additions and mandatory e-KYC.',
    departmentHi: 'खाद्य एवं रसद विभाग, उत्तर प्रदेश / उपभोक्ता मामले मंत्रालय',
    departmentEn: 'Food and Civil Supplies Department, Govt of UP / Ministry of Consumer Affairs',
    officialPortalUrl: 'https://fcs.up.gov.in',
    officialPortalName: 'fcs.up.gov.in',
    processingTimeHi: '15 से 30 कार्यदिवस',
    processingTimeEn: '15 to 30 working days',
    officialFeeHi: 'नया कार्ड आवेदन: ₹20 सरकारी शुल्क (अनाज वितरण पूर्णतः ₹0 मुफ्त)',
    officialFeeEn: 'New Card Application: ₹20 (Monthly foodgrains 100% Free)',
    helpline: '1967 (टोल-फ्री) / 1800 1800 150',
    requiredDocuments: [
      'परिवार की महिला मुखिया का आधार कार्ड एवं बैंक पासबुक',
      'परिवार के सभी सदस्यों के आधार कार्ड (अनिवार्य)',
      'आय प्रमाण पत्र (तहसीलदार द्वारा जारी)',
      'निवास प्रमाण (बिजली बिल / निवास प्रमाण पत्र)'
    ],
    stepsHi: [
      { title: 'पात्रता सूची में नाम जांचें', desc: 'fcs.up.gov.in पर "राशन कार्ड की पात्रता सूची" में अपना नाम खोजें।' },
      { title: 'ई-डिस्ट्रिक्ट या CSC पर आवेदन', desc: 'निकटतम जन सेवा केंद्र (CSC) या eDistrict Citizen Login से नया राशन कार्ड फॉर्म भरें।' },
      { title: 'मुखिया व सदस्यों का विवरण', desc: 'परिवार की वरिष्ठ महिला को मुखिया बनाएं और सभी सदस्यों के आधार जोड़ें।' },
      { title: 'दस्तावेज अपलोड व सबमिट', desc: 'आय प्रमाण व बैंक पासबुक संलग्न करें। आपूर्ति निरीक्षक (Supply Inspector) द्वारा सत्यापन किया जाएगा।' },
      { title: 'बायोमेट्रिक ई-केवाईसी', desc: 'राशन कोटेदार की ई-पॉस (e-PoS) मशीन पर सभी सदस्यों का आधार अंगूठा सत्यापन कराएं।' }
    ],
    stepsEn: [
      { title: 'Check Existing NFSA List', desc: 'Verify existing ration registry status on state food portal.' },
      { title: 'Apply at CSC or Portal', desc: 'Fill application via e-District or local Common Service Centre.' },
      { title: 'Senior Female Head', desc: 'Senior female must be family head; enter Aadhaar for all members.' },
      { title: 'Inspector Verification', desc: 'Area supply inspector verifies dwelling and family criteria.' },
      { title: 'Biometric e-KYC', desc: 'Complete Aadhaar biometric verification at local Fair Price Shop.' }
    ],
    keyTipsHi: [
      'सभी सदस्यों का आधार राशन कार्ड से लिंक होना अनिवार्य है, अन्यथा उनका राशन बंद हो सकता है।',
      'वन नेशन वन राशन कार्ड योजना के अंतर्गत आप देश के किसी भी शहर में अपने हिस्से का राशन प्राप्त कर सकते हैं।'
    ],
    keyTipsEn: [
      'Seeding Aadhaar for all units is mandatory to avoid ration cancellation.',
      'ONORC allows migrant workers to lift rations anywhere across India.'
    ]
  },
  {
    id: 'guide-caste-income-domicile',
    titleHi: 'आय, जाति एवं निवास प्रमाण पत्र घर बैठे ऑनलाइन बनाएं',
    titleEn: 'Apply Online for Income, Caste & Domicile Certificates',
    shortDescHi: 'उत्तर प्रदेश ई-डिस्ट्रिक्ट (eSathi) पोर्टल द्वारा बिना लेखपाल या तहसील के चक्कर लगाए डिजिटल प्रमाण पत्र पाने की प्रक्रिया।',
    shortDescEn: 'Online procedure to obtain certified digital Caste, Income and Domicile certificates in UP.',
    departmentHi: 'राजस्व विभाग, उत्तर प्रदेश सरकार',
    departmentEn: 'Revenue Department, Government of Uttar Pradesh',
    officialPortalUrl: 'https://edistrict.up.gov.in',
    officialPortalName: 'edistrict.up.gov.in',
    processingTimeHi: '7 से 15 कार्यदिवस',
    processingTimeEn: '7 to 15 working days',
    officialFeeHi: 'मात्र ₹15 प्रति प्रमाण पत्र (ऑनलाइन भुगतान)',
    officialFeeEn: 'Nominal ₹15 per certificate (online payment)',
    helpline: '0522-2304706',
    requiredDocuments: [
      'आवेदक का आधार कार्ड',
      'पासपोर्ट साइज फोटो (JPG 20-50 KB)',
      'स्व-प्रमाणित घोषणा पत्र (पोर्टल से डाउनलोड कर हस्ताक्षरित)',
      'राशन कार्ड अथवा बिजली बिल'
    ],
    stepsHi: [
      { title: 'ई-साथी पोर्टल खोलें', desc: 'edistrict.up.gov.in पर "नागरिक साथी (Citizen Login)" पर जाएं और यूजर आईडी बनाएं।' },
      { title: 'प्रमाण पत्र चुनें', desc: 'लॉगिन कर "आवेदन पत्र प्रमाण पत्र सेवा" में से आय, जाति अथवा निवास चुनें।' },
      { title: 'फॉर्म भरें', desc: 'पिता/पति का नाम, वर्तमान व स्थायी पता, आय का स्रोत व परिवार के सदस्यों का ब्यौरा भरें।' },
      { title: 'फोटो व घोषणा पत्र अपलोड करें', desc: 'फोटो, आधार कार्ड एवं हस्ताक्षरित स्व-प्रमाणित घोषणा पत्र अपलोड करें।' },
      { title: '₹15 शुल्क जमा करें', desc: 'नेटबैंकिंग/UPI से ₹15 का शुल्क अदा करें। लेखपाल/तहसीलदार द्वारा सत्यापन के बाद इसी पोर्टल से प्रमाण पत्र डाउनलोड करें।' }
    ],
    stepsEn: [
      { title: 'eSathi Citizen Login', desc: 'Go to edistrict.up.gov.in and click "Citizen Login (eSathi)".' },
      { title: 'Select Certificate', desc: 'Choose Caste, Income, or Domicile certificate.' },
      { title: 'Fill Form', desc: 'Fill applicant address, parental details and annual income sources.' },
      { title: 'Upload Attachments', desc: 'Upload passport photo, signed self-declaration and Aadhaar.' },
      { title: 'Pay ₹15 Online', desc: 'Pay nominal fee via UPI and download digitally signed certificate upon approval.' }
    ],
    keyTipsHi: [
      'आय प्रमाण पत्र जारी होने की तिथि से 3 वर्ष तक वैध रहता है।',
      'प्रमाण पत्र पर मुहर या हस्ताक्षर की आवश्यकता नहीं होती; यह डिजिटल हस्ताक्षर एवं क्यूआर कोड से सत्यापित होता है।'
    ],
    keyTipsEn: [
      'Income certificates are valid for 3 years from issuance date.',
      'Digital signature with QR code is legally valid without physical seals.'
    ]
  }
];

export const DocumentGuides: React.FC = () => {
  const { language } = useTranslation();
  const isHi = language === 'hi';
  const [openGuideId, setOpenGuideId] = useState<string>(DOCUMENT_GUIDES_DATA[0].id);

  const toggleGuide = (id: string) => {
    setOpenGuideId(prev => (prev === id ? '' : id));
  };

  return (
    <div className="py-8 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-gradient-to-br from-[#0B2545] to-[#002B49] rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold mb-3 border border-amber-400/30">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>{isHi ? 'नागरिक सेवा मार्गदर्शिका' : 'Citizen Service Guides'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold font-serif text-white tracking-tight">
            {isHi ? 'सरकारी दस्तावेज़ मार्गदर्शिका' : 'Official Government Document Guides'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-2xl leading-relaxed">
            {isHi
              ? 'खतौनी, ई-पैन, जन्म प्रमाण पत्र, ड्राइविंग लाइसेंस और आय-जाति प्रमाण पत्र बनवाने की आधिकारिक व सटीक चरणबद्ध प्रक्रिया।'
              : 'Authoritative, step-by-step procedures to obtain and verify essential Indian government documents and records.'}
          </p>
        </div>

        {/* Guides Accordion List */}
        <div className="space-y-4">
          {DOCUMENT_GUIDES_DATA.map((guide) => {
            const isOpen = openGuideId === guide.id;
            return (
              <div 
                key={guide.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
              >
                {/* Header click */}
                <button
                  onClick={() => toggleGuide(guide.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
                      {isHi ? guide.departmentHi : guide.departmentEn}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 font-serif">
                      {isHi ? guide.titleHi : guide.titleEn}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {isHi ? guide.shortDescHi : guide.shortDescEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-200">
                      <Clock className="w-3 h-3 text-emerald-600" />
                      <span>{isHi ? guide.processingTimeHi : guide.processingTimeEn}</span>
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-slate-100 animate-in fade-in duration-150">
                    {/* Metadata row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
                      <div>
                        <span className="text-slate-400 block font-medium">{isHi ? 'सरकारी पोर्टल:' : 'Official Portal:'}</span>
                        <a 
                          href={guide.officialPortalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-blue-700 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <span>{guide.officialPortalName}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">{isHi ? 'सरकारी शुल्क:' : 'Official Fee:'}</span>
                        <span className="font-bold text-slate-900 mt-0.5 block">
                          {isHi ? guide.officialFeeHi : guide.officialFeeEn}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">{isHi ? 'हेल्पलाइन नंबर:' : 'Helpline:'}</span>
                        <span className="font-bold text-slate-900 mt-0.5 block flex items-center gap-1">
                          <PhoneCall className="w-3 h-3 text-emerald-600" />
                          <span>{guide.helpline}</span>
                        </span>
                      </div>
                    </div>

                    {/* Required Documents Checklist */}
                    <div className="mb-6">
                      <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-2 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-amber-600" />
                        <span>{isHi ? 'आवश्यक दस्तावेज (Document Checklist):' : 'Required Documents:'}</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {guide.requiredDocuments.map((doc, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Step-by-Step Flowchart */}
                    <div className="mb-6">
                      <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-3">
                        {isHi ? 'आवेदन की चरणबद्ध प्रक्रिया (Step-by-Step Procedure):' : 'Step-by-Step Process:'}
                      </h4>
                      <div className="space-y-3">
                        {(isHi ? guide.stepsHi : guide.stepsEn).map((st, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                            <span className="w-6 h-6 rounded-full bg-[#0B2545] text-white text-xs font-bold flex items-center justify-center shrink-0">
                              {sIdx + 1}
                            </span>
                            <div>
                              <span className="text-xs font-bold text-slate-900 block">{st.title}</span>
                              <span className="text-xs text-slate-600 mt-0.5 block leading-relaxed">{st.desc}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Key Pro Tips */}
                    <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-2xl mb-6">
                      <span className="text-xs font-bold text-amber-900 block mb-1 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                        <span>{isHi ? 'महत्वपूर्ण सावधानियां एवं सुझाव:' : 'Important Advice & Pro-Tips:'}</span>
                      </span>
                      <ul className="space-y-1 text-xs text-amber-800">
                        {(isHi ? guide.keyTipsHi : guide.keyTipsEn).map((tip, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-1.5">
                            <span>•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Direct Portal Link Button */}
                    <div className="flex justify-end">
                      <a
                        href={guide.officialPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B2545] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
                      >
                        <span>{isHi ? 'आधिकारिक सरकारी पोर्टल खोलें' : 'Open Official Portal'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
