// Module 1: Script Learning
import { useParams } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';
import { progressApi } from '../../lib/api';
import { languageData } from '../../lib/languageData';

export default function ScriptLearning() {
  const { languageId } = useParams();
  // Resolve language key case-insensitively and with slug support
  const resolvedKey = useMemo(() => {
    if (!languageId) return 'Hindi';
    const lc = String(languageId).toLowerCase();
    // Build a lookup: lowercase name -> canonical key, and slug (kebab) -> key
    const entries = Object.keys(languageData).map((k) => {
      const lower = k.toLowerCase();
      const slug = lower.replace(/\s+/g, '-');
      return [lower, k, slug] as const;
    });
    for (const [lower, key, slug] of entries) {
      if (lc === lower || lc === slug) return key;
    }
    return 'Hindi';
  }, [languageId]);
  const langData = languageData[resolvedKey];

  const [activeTab, setActiveTab] = useState<'Vowels' | 'Consonants'>('Vowels');
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const [learnedIds, setLearnedIds] = useState<Set<string>>(new Set());
  const [savingId, setSavingId] = useState<string | null>(null);
  const letters = useMemo(() => activeTab === 'Vowels' ? langData.vowels : langData.consonants, [activeTab, langData]);

  // Load voices on mount and when tab changes
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Trigger voices to load (some browsers need this)
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        console.log('Loaded voices:', voices.length);
        if (voices.length > 0) {
          console.log('Available languages:', [...new Set(voices.map(v => v.lang))]);
          setVoicesLoaded(true);
        }
      };
      
      // Load voices immediately
      loadVoices();
      
      // Some browsers need a small delay to load voices
      const timeout = setTimeout(loadVoices, 100);
      
      // Listen for voices changed event
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      
      // Cleanup
      return () => {
        clearTimeout(timeout);
        window.speechSynthesis.cancel();
        setSpeakingIndex(null);
        window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      };
    }
  }, [activeTab]);

  const totalCount = langData.vowels.length + langData.consonants.length;
  const learnedCount = learnedIds.size;
  const progress = Math.round((learnedCount / Math.max(1, totalCount)) * 100);

  // Load saved progress for this language (module 1: Script)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await progressApi.getProgress(resolvedKey);
        const modules = res.data?.progress?.modules || [];
        const mod1 = modules.find((m: any) => m.moduleNumber === 1);
        const ids: string[] = (mod1?.completedLessons || []).filter((id: string) => id.startsWith('script:'));
        if (mounted) setLearnedIds(new Set(ids));
      } catch {}
    })();
    return () => { mounted = false; };
  }, [resolvedKey]);

  const lessonIdFor = (tab: 'Vowels' | 'Consonants', char: string) => `script:${tab}:${char}`;

  const toggleLearned = async (id: string, isLearned: boolean) => {
    setSavingId(id);
    try {
      if (isLearned) {
        // remove
        await progressApi.updateModule(resolvedKey, 1, { lessonId: id, learned: false });
        setLearnedIds(prev => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      } else {
        // add
        await progressApi.updateModule(resolvedKey, 1, { lessonId: id, learned: true });
        setLearnedIds(prev => new Set([...prev, id]));
      }
    } catch {} finally {
      setSavingId(null);
    }
  };

  // Basic TTS using Web Speech API with per-language locale mapping
  const ttsLang = useMemo(() => {
    const map: Record<string, string> = {
      Hindi: 'hi-IN',
      Kannada: 'kn-IN',
      Marathi: 'mr-IN',
      Tamil: 'ta-IN',
      Telugu: 'te-IN',
      Bengali: 'bn-IN',
      Malayalam: 'ml-IN',
      Gujarati: 'gu-IN',
      Urdu: 'ur-IN',
      Odia: 'or-IN',
    };
    return map[resolvedKey] || 'en-IN';
  }, [resolvedKey]);

  const speak = (char: string, roman: string, index: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Set speaking state
    setSpeakingIndex(index);

    // Get voices - they should be loaded by useEffect, but ensure we have them
    const voices = window.speechSynthesis.getVoices();
    
    // Create utterance - speak native character
    const speakText = char;
    const speakLang = ttsLang;
    const utterance = new SpeechSynthesisUtterance(speakText);
    
    // Try to find the best voice for the language
    // Prefer native language voices, then regional variants, then defaults
    let selectedVoice = null;
    let hasLanguageMatch = false;
    if (voices.length > 0) {
      const langCode = ttsLang.split('-')[0];
      
      // Priority order: exact match > language match > regional match > default
      selectedVoice = voices.find(v => v.lang === ttsLang && v.localService)
        || voices.find(v => v.lang === ttsLang)
        || voices.find(v => v.lang.startsWith(langCode + '-') && v.localService)
        || voices.find(v => v.lang.startsWith(langCode + '-'))
        || voices.find(v => v.lang === langCode && v.localService)
        || voices.find(v => v.lang === langCode)
        || voices.find(v => v.default && v.localService)
        || voices.find(v => v.default)
        || voices.find(v => v.localService)
        || voices[0];
      
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.voiceURI = selectedVoice.voiceURI;
        hasLanguageMatch = !!selectedVoice.lang && (selectedVoice.lang === ttsLang || selectedVoice.lang.startsWith(langCode));
      }
    }
    // If no matching voice, we still try speaking with default voice in native script
    // and notify once to install a language voice pack if unavailable
    if (!hasLanguageMatch) {
      console.warn(`No voice found for ${ttsLang}. Install the ${resolvedKey} speech pack for better pronunciation.`);
    }
    
    // Set language and optimize speech parameters for clarity and sweetness
    utterance.lang = speakLang;
    utterance.rate = 0.75;  // Slightly slower for better clarity
    utterance.pitch = 1.1;  // Slightly higher pitch for sweetness
    utterance.volume = 1.0; // Full volume for clarity

    // Handle speech end
    utterance.onend = () => {
      setSpeakingIndex(null);
      console.log('Speech completed for:', char);
    };

    // Handle speech error with smart fallback
    utterance.onerror = (error) => {
      console.error('Speech error:', error);
      setSpeakingIndex(null);
      
      // Fallback: Try with native character again but with different voice
      const fallbackVoices = window.speechSynthesis.getVoices();
      if (fallbackVoices.length > 0) {
        const langCode = ttsLang.split('-')[0];
        const alternateVoice = fallbackVoices.find(v => v.lang.startsWith(langCode))
          || fallbackVoices.find(v => v.lang.includes('IN'))
          || fallbackVoices[0];
        
        const fallbackUtterance = new SpeechSynthesisUtterance(char);
        if (alternateVoice) {
          fallbackUtterance.voice = alternateVoice;
        }
        fallbackUtterance.lang = ttsLang;
        fallbackUtterance.rate = 0.75;
        fallbackUtterance.pitch = 1.1;
        fallbackUtterance.volume = 1.0;
        
        fallbackUtterance.onend = () => {
          setSpeakingIndex(null);
        };
        
        fallbackUtterance.onerror = () => {
          setSpeakingIndex(null);
          console.error('Fallback speech also failed');
        };
        
        window.speechSynthesis.speak(fallbackUtterance);
      } else {
        setSpeakingIndex(null);
      }
    };

    // Speak immediately (must be called synchronously within user interaction)
    try {
      window.speechSynthesis.speak(utterance);
      console.log('Speaking native character:', char, 'with lang:', ttsLang, 'voice:', selectedVoice?.name);
    } catch (error) {
      console.error('Failed to speak:', error);
      setSpeakingIndex(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">{resolvedKey} Script Learning</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        {/* Tabs + Progress + Letters Grid (combined) */}
        <div className="card mb-4">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <div className="flex items-center gap-2">
              {(['Vowels','Consonants'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTab === tab ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex-1 md:w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500" style={{ width: `${progress}%` }}></div>
              </div>
              <span className="text-sm text-gray-600 min-w-[60px] text-right">{progress}%</span>
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-3">{activeTab}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {letters.map((item, i) => {
              const isSpeaking = speakingIndex === i;
              const id = lessonIdFor(activeTab, item.char);
              const isLearned = learnedIds.has(id);
              return (
                <div key={`${item.char}-${i}`} className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow p-5 flex flex-col items-center">
                  <div className="text-5xl leading-none text-indigo-800">{item.char}</div>
                  <div className="mt-3 text-gray-700 font-medium">{item.roman}</div>
                  <div className="mt-3 flex items-center gap-3">
                    <button 
                      className={`px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center min-w-[40px] ${
                        isSpeaking 
                          ? 'bg-blue-500 text-white scale-110 shadow-lg animate-pulse' 
                          : 'bg-gray-100 text-blue-600 hover:bg-blue-50 hover:scale-105 active:scale-95'
                      }`}
                      aria-label={`Play sound for ${item.char}`}
                      onClick={() => speak(item.char, item.roman, i)}
                      disabled={isSpeaking}
                      type="button"
                    >
                      <span className="text-lg">{isSpeaking ? '🔊' : '🔊'}</span>
                    </button>
                    <button
                      className={`px-3 py-2 rounded-lg transition-all duration-200 min-w-[40px] ${isLearned ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-emerald-600 hover:bg-emerald-50'}`}
                      aria-label={isLearned ? 'Marked learned' : 'Mark as learned'}
                      onClick={() => toggleLearned(id, isLearned)}
                      disabled={savingId === id}
                      type="button"
                    >
                      {isLearned ? '✓' : '✓'}
                    </button>
                  </div>
                  {item.exampleWords && item.exampleWords.length > 0 && (
                    <ul className="text-xs mt-3 text-gray-600 list-disc list-inside w-full">
                      {item.exampleWords.slice(0, 2).map((ex, idx) => (
                        <li key={idx}>
                          <span className="font-medium mr-1">{ex.word}</span>
                          <span className="text-gray-500">— {ex.meaning}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Example Vocabulary */}
        <div className="card mb-6 mt-4">
          <h2 className="text-xl font-semibold mb-4">Example Vocabulary</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {langData.vocab.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
                <div className="text-xl">{item.word}</div>
                <div className="text-sm mt-1 text-gray-500">{item.meaning}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-2">Practice with AI</h3>
          <button className="btn-primary">Generate Custom Words</button>
        </div>
      </main>
    </div>
  );
}
