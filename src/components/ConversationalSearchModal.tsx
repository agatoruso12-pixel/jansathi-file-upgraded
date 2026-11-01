import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Send, 
  X, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  HelpCircle,
  AlertCircle,
  RefreshCw,
  Building
} from 'lucide-react';
import { useTranslation } from '../lib/i18n';
import { SearchResultItem, ChatMessage } from '../types';

interface ConversationalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  selectedState?: string;
  targetService?: SearchResultItem | null;
  onSelectService?: (service: SearchResultItem) => void;
}

export const ConversationalSearchModal: React.FC<ConversationalSearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = '',
  selectedState = 'ALL',
  targetService = null,
  onSelectService
}) => {
  const { language } = useTranslation();
  const isHi = language === 'hi';

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize or reset conversation when opened
  useEffect(() => {
    if (isOpen) {
      const welcomeText = targetService
        ? (isHi 
            ? `नमस्ते! मैं जनसाथी AI सहायक हूँ। आप **${targetService.title}** के बारे में कोई भी प्रश्न पूछ सकते हैं—जैसे आवेदन प्रक्रिया, पात्रता, या आवश्यक दस्तावेज़।`
            : `Hello! I am your JANSAATHI AI Guide. Ask me anything about **${targetService.title}**—such as application steps, required documents, or eligibility criteria.`)
        : (isHi
            ? `नमस्ते! जनसाथी समस्या-आधारित खोज में आपका स्वागत है। आप अपनी समस्या अपनी भाषा (हिंदी, हिंग्लिश या अंग्रेजी) में लिख सकते हैं, जैसे: "मेरी बेटी के लिए पैसा मिल सकता है?", "मुझे किसान की सब्सिडी चाहिए", या "बुजुर्ग पेंशन कैसे मिलेगी?"।`
            : `Hello! Welcome to JANSAATHI Problem-Based Search. You can describe your situation in simple words (e.g., "Financial help for my daughter", "Farmer subsidy query", or "How to get old age pension").`);

      const defaultPrompts = targetService 
        ? [
            isHi ? 'मैं आवेदन कैसे करूँ?' : 'How do I apply step-by-step?',
            isHi ? 'कौन से दस्तावेज़ लगेंगे?' : 'What documents are required?',
            isHi ? 'आधिकारिक वेबसाइट कौन सी है?' : 'What is the official website URL?',
            isHi ? 'क्या मैं पात्र हूँ?' : 'Am I eligible?',
            isHi ? 'इस योजना का मुख्य लाभ क्या है?' : 'What are the key benefits?'
          ]
        : [
            isHi ? 'मेरी बेटी के लिए पैसा मिल सकता है?' : 'Can I get financial help for my daughter?',
            isHi ? 'मुझे किसान की सब्सिडी चाहिए' : 'I need farmer subsidy assistance',
            isHi ? 'बुजुर्ग पेंशन कैसे मिलेगी?' : 'How to get old age pension?',
            isHi ? 'मेरे पास जमीन है, खतौनी कैसे निकाले?' : 'How to check my land Khatauni online?'
          ];

      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text: welcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setSuggestedPrompts(defaultPrompts);

      // If initialQuery is provided and different from empty, auto-send or prepopulate
      if (initialQuery && !targetService) {
        handleSendMessage(initialQuery);
      }
    }
  }, [isOpen, targetService, isHi]);

  // Scroll to bottom on message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/search/converse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6).map(m => ({ sender: m.sender, text: m.text })),
          currentSchemeId: targetService?.id || null,
          state: selectedState,
          language
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `assistant_${Date.now()}`,
        sender: 'assistant',
        text: data.reply || (isHi ? 'उत्तर प्राप्त नहीं हो सका।' : 'Could not generate a response.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
      if (Array.isArray(data.suggestedPrompts) && data.suggestedPrompts.length > 0) {
        setSuggestedPrompts(data.suggestedPrompts);
      }
    } catch (err: unknown) {
      console.error('Conversational Search Error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'assistant',
          text: isHi
            ? 'क्षमा करें, नेटवर्क अथवा सर्वर त्रुटि के कारण उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें अथवा नीचे दिए गए त्वरित विकल्पों पर क्लिक करें।'
            : 'Sorry, a temporary network or server error occurred. Please try again or select one of the suggested prompts below.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full h-[90vh] max-h-[700px] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0B2545] to-[#133E72] text-white flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold shadow-md">
              <Sparkles className="w-5 h-5 text-amber-900" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {isHi ? 'जनसाथी AI समस्या सहायक' : 'JANSAATHI Problem-Based AI Guide'}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                  {isHi ? 'सत्यापित स्रोत' : 'Verified Sources'}
                </span>
              </div>
              <p className="text-xs text-slate-300 truncate max-w-[280px] sm:max-w-md">
                {targetService 
                  ? `${targetService.title} (${targetService.domain})`
                  : (isHi ? 'बिना योजना का नाम जाने अपनी समस्या बताएं' : 'Describe your problem in plain words')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Service Banner if contextual */}
        {targetService && (
          <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200/80 flex items-center justify-between text-xs text-amber-900 shrink-0">
            <div className="flex items-center gap-1.5 truncate">
              <Building className="w-4 h-4 text-amber-700 shrink-0" />
              <span className="font-semibold">{targetService.title}</span>
              <span className="text-amber-700 font-mono text-[11px]">({targetService.domain})</span>
            </div>
            <a 
              href={targetService.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-700 font-bold hover:underline shrink-0 ml-2"
            >
              <span>{isHi ? 'आधिकारिक पोर्टल' : 'Official Portal'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/60">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 text-sm leading-relaxed shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-[#0B2545] text-white rounded-br-xs font-medium'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
                }`}
              >
                {/* Formatted markdown-like text */}
                <div className="whitespace-pre-wrap space-y-2">
                  {msg.text.split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx}>
                      {paragraph.split('\n').map((line, lIdx) => (
                        <span key={lIdx} className="block">
                          {line.startsWith('• ') || line.startsWith('- ') ? (
                            <span className="inline-flex items-start gap-1.5 pl-1">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>{line.replace(/^[-•]\s*/, '')}</span>
                            </span>
                          ) : (
                            line
                          )}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>

                <div
                  className={`text-[10px] mt-1.5 font-mono ${
                    msg.sender === 'user' ? 'text-blue-200 text-right' : 'text-slate-400 text-left'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 rounded-2xl p-3.5 max-w-[200px] shadow-xs">
              <RefreshCw className="w-3.5 h-3.5 text-blue-600 animate-spin" />
              <span>{isHi ? 'उत्तर तैयार हो रहा है...' : 'Generating answer...'}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts Pills */}
        {suggestedPrompts.length > 0 && (
          <div className="px-4 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0 max-h-24 overflow-y-auto">
            <span className="text-[11px] font-bold text-slate-500 mr-1 flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-amber-500" />
              {isHi ? 'त्वरित प्रश्न:' : 'Quick Questions:'}
            </span>
            {suggestedPrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(p)}
                disabled={isLoading}
                className="text-xs px-2.5 py-1 rounded-full bg-slate-100 hover:bg-amber-50 hover:text-amber-900 border border-slate-200 hover:border-amber-300 text-slate-700 font-medium transition-all cursor-pointer shadow-2xs text-left"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Trust & Eligibility Disclaimer Bar */}
        <div className="px-4 py-1.5 bg-slate-100 border-t border-slate-200 text-[10px] text-slate-500 flex items-center justify-between shrink-0">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            {isHi 
              ? 'जनसाथी AI केवल संभावित पात्रता व आधिकारिक प्रक्रिया बताता है। अंतिम स्वीकृति संबंधित विभाग द्वारा दी जाती है।'
              : 'Guidance only. Final eligibility & approval is granted exclusively by the official department.'}
          </span>
          <span className="font-semibold text-slate-600">.gov.in / .nic.in</span>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              targetService
                ? (isHi ? 'जैसे: "मैं आवेदन कैसे करूँ?", "कौन से दस्तावेज़ लगेंगे?"' : 'E.g., "How do I apply?", "Required documents?"')
                : (isHi ? 'अपनी समस्या लिखें (जैसे: "मेरी बेटी के लिए पैसा मिल सकता है?")...' : 'Describe your problem (e.g. "Can I get help for daughter?")...')
            }
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2545] font-medium"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-2.5 bg-[#0B2545] hover:bg-[#133E72] disabled:opacity-50 text-white rounded-xl transition-all shadow-md cursor-pointer shrink-0"
            title="Send"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
