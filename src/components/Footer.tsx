import React from 'react';
import { ShieldCheck, PhoneCall, Globe, CheckCircle, ExternalLink, HeartHandshake } from 'lucide-react';
import { useTranslation } from '../lib/i18n';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      {/* Tricolor stripe */}
      <div className="h-1 w-full flex">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Mission & Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
                ज
              </div>
              <span className="text-xl font-black text-white tracking-tight">JANSAATHI (जनसाथी)</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footerDisclaimerText}
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-emerald-300 text-xs font-semibold">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.footerFreeGuarantee}</span>
            </div>
          </div>

          {/* National Helplines */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-amber-400" />
              {t.footerNationalHelplineTitle}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center justify-between p-2 rounded bg-slate-800/60 border border-slate-800">
                <span>{t.footerHelplineAadhaar}</span>
                <span className="font-mono text-amber-400 font-bold">1947</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-slate-800/60 border border-slate-800">
                <span>{t.footerHelplineAyushman}</span>
                <span className="font-mono text-amber-400 font-bold">14555</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-slate-800/60 border border-slate-800">
                <span>{t.footerHelplineCyber}</span>
                <span className="font-mono text-amber-400 font-bold">1930</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-slate-800/60 border border-slate-800">
                <span>{t.footerHelplineKisan}</span>
                <span className="font-mono text-amber-400 font-bold">155261</span>
              </li>
            </ul>
          </div>

          {/* Official Apex Portals */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              प्रमुख आधिकारिक पोर्टल
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>
                <a 
                  href="https://india.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  National Portal of India (india.gov.in)
                </a>
              </li>
              <li>
                <a 
                  href="https://myaadhaar.uidai.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  myAadhaar Portal (uidai.gov.in)
                </a>
              </li>
              <li>
                <a 
                  href="https://pmkisan.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  PM-KISAN Samman Nidhi (pmkisan.gov.in)
                </a>
              </li>
              <li>
                <a 
                  href="https://beneficiary.nha.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  Ayushman PM-JAY (nha.gov.in)
                </a>
              </li>
              <li>
                <a 
                  href="https://scholarships.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  National Scholarship Portal (scholarships.gov.in)
                </a>
              </li>
            </ul>
          </div>

          {/* Sovereign Security & Verification */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              सुरक्षा एवं डोमेन सत्यापन
            </h4>
            <div className="p-3 rounded-lg bg-slate-800/80 border border-slate-700 space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-1 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                केवल .gov.in और .nic.in पर भरोसा करें
              </p>
              <p className="text-[11px] text-slate-400 leading-normal">
                {t.footerSourceVerificationNote}
              </p>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-xs pt-1">
              <HeartHandshake className="w-4 h-4 text-rose-400" />
              <span>सत्यमेव जयते • जनहित में समर्पित</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright and legal */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>{t.footerRights}</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">
              Privacy Policy (शून्य डेटा संग्रह)
            </span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">
              Terms of Use (नागरिक शर्तें)
            </span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">
              Cyber Safety Guide
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
