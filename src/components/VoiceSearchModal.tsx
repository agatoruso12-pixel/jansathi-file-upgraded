import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Volume2, AlertCircle, RefreshCw } from 'lucide-react';
import { useTranslation } from '../lib/i18n';

interface VoiceSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTranscript: (query: string) => void;
}

// Window interface augmentation for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export const VoiceSearchModal: React.FC<VoiceSearchModalProps> = ({
  isOpen,
  onClose,
  onTranscript
}) => {
  const { language, t } = useTranslation();
  const [speechLang, setSpeechLang] = useState<'hi-IN' | 'en-IN'>(language === 'hi' ? 'hi-IN' : 'en-IN');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setSpeechLang(language === 'hi' ? 'hi-IN' : 'en-IN');
  }, [language]);

  useEffect(() => {
    if (!isOpen) {
      stopListening();
      setTranscript('');
      setErrorMessage(null);
      return;
    }

    // Check Web Speech API support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      setErrorMessage(
        language === 'hi'
          ? 'आपके ब्राउज़र में वॉइस सर्च समर्थित नहीं है। कृपया Chrome या Edge का उपयोग करें अथवा टेक्स्ट द्वारा खोजें।'
          : 'Voice search is not supported in this browser. Please use Chrome or Edge, or type your query.'
      );
      return;
    }

    setIsSupported(true);
    startListening();

    return () => {
      stopListening();
    };
  }, [isOpen, speechLang]);

  const startListening = () => {
    setErrorMessage(null);
    setTranscript('');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    try {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }

      const recognition = new SpeechRecognition();
      recognition.lang = speechLang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let interimText = '';
        let finalText = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalText += event.results[i][0].transcript;
          } else {
            interimText += event.results[i][0].transcript;
          }
        }

        const currentText = (finalText || interimText).trim();
        setTranscript(currentText);

        if (finalText) {
          setTimeout(() => {
            onTranscript(finalText.trim());
            onClose();
          }, 600);
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setErrorMessage(
            language === 'hi'
              ? 'माइक्रोफ़ोन अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें।'
              : 'Microphone access was denied. Please allow microphone permissions in browser settings.'
          );
        } else if (event.error === 'no-speech') {
          setErrorMessage(
            language === 'hi'
              ? 'कोई आवाज़ सुनाई नहीं दी। कृपया पुनः बोलें।'
              : 'No speech was detected. Please try speaking again.'
          );
        } else {
          setErrorMessage(
            language === 'hi'
              ? 'आवाज़ पहचानने में त्रुटि हुई। कृपया पुनः प्रयास करें।'
              : `Voice recognition error (${event.error}). Please try again.`
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Speech recognition start failed:', err);
      setIsListening(false);
      setErrorMessage(
        language === 'hi'
          ? 'माइक्रोफ़ोन शुरू करने में समस्या आई।'
          : 'Unable to initialize microphone.'
      );
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    setIsListening(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-center relative overflow-hidden">
        {/* Top color bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="h-full w-1/3 bg-[#FF9933]"></div>
          <div className="h-full w-1/3 bg-white"></div>
          <div className="h-full w-1/3 bg-[#138808]"></div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          title="बंद करें"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mt-2 mb-4">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 py-1 px-3 rounded-full mx-auto w-fit">
            <Volume2 className="w-3.5 h-3.5" />
            <span>{language === 'hi' ? 'जनसाथी वॉइस सर्च' : 'JANSAATHI Voice Search'}</span>
          </div>
          <h3 className="text-xl font-bold font-serif text-slate-900 mt-2">
            {isListening
              ? language === 'hi' ? 'बोलिए, हम सुन रहे हैं...' : 'Listening... Speak now'
              : language === 'hi' ? 'अपनी खोज बोलें' : 'Speak your query'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {language === 'hi'
              ? 'जैसे: "बेटी की योजनाएं", "किसान सम्मान निधि", "छात्रवृत्ति पोर्टल"'
              : 'e.g. "Beti schemes", "PM Kisan", "Scholarships for students"'}
          </p>
        </div>

        {/* Listening Animation / Mic Visualizer */}
        <div className="my-6 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            {isListening && (
              <>
                <div className="absolute w-28 h-28 rounded-full bg-amber-400/20 animate-ping"></div>
                <div className="absolute w-24 h-24 rounded-full bg-amber-500/20 animate-pulse"></div>
              </>
            )}

            <button
              onClick={isListening ? stopListening : startListening}
              disabled={!isSupported}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-lg ${
                isListening
                  ? 'bg-gradient-to-tr from-amber-600 to-amber-500 text-white shadow-amber-500/40 scale-105'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {isListening ? (
                <Mic className="w-9 h-9 animate-pulse" />
              ) : (
                <MicOff className="w-8 h-8 text-slate-400" />
              )}
            </button>
          </div>

          {/* Sound wave bars when listening */}
          {isListening && (
            <div className="flex items-center gap-1.5 mt-5 h-6">
              <span className="w-1 bg-amber-500 rounded-full h-3 animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1 bg-amber-600 rounded-full h-6 animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1 bg-amber-500 rounded-full h-4 animate-bounce"></span>
              <span className="w-1 bg-amber-600 rounded-full h-5 animate-bounce [animation-delay:-0.2s]"></span>
              <span className="w-1 bg-amber-500 rounded-full h-3 animate-bounce [animation-delay:-0.35s]"></span>
            </div>
          )}
        </div>

        {/* Live Transcript Display */}
        {transcript ? (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl mb-4">
            <span className="text-xs text-slate-400 block mb-1">
              {language === 'hi' ? 'पहचाने गए शब्द:' : 'Recognized words:'}
            </span>
            <p className="text-base font-bold text-slate-800 italic">
              "{transcript}"
            </p>
          </div>
        ) : null}

        {/* Error message if any */}
        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-2xl mb-4 flex items-center gap-2 text-xs text-red-700 text-left">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Language selector toggle & Retry button */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
            <span>{language === 'hi' ? 'भाषा:' : 'Language:'}</span>
            <button
              onClick={() => {
                setSpeechLang('hi-IN');
                if (isListening) startListening();
              }}
              className={`px-2 py-1 rounded-md font-semibold text-xs transition-colors ${
                speechLang === 'hi-IN'
                  ? 'bg-amber-100 text-amber-800 font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              हिन्दी (Hindi)
            </button>
            <button
              onClick={() => {
                setSpeechLang('en-IN');
                if (isListening) startListening();
              }}
              className={`px-2 py-1 rounded-md font-semibold text-xs transition-colors ${
                speechLang === 'en-IN'
                  ? 'bg-amber-100 text-amber-800 font-bold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              English (India)
            </button>
          </div>

          {!isListening && isSupported && (
            <button
              onClick={startListening}
              className="flex items-center gap-1 px-3 py-1.5 bg-[#0B2545] hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'पुनः बोलें' : 'Speak Again'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
