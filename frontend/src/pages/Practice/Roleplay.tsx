import { useEffect, useRef, useState } from 'react';
import { getLocaleForLanguage, speakText } from '../../lib/tts';
import { geminiApi } from '../../lib/api';

export default function Roleplay() {
  const [language, setLanguage] = useState('Hindi');
  const [scenario, setScenario] = useState('market');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai'; text: string }>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Init Web Speech Recognition if available
  useEffect(() => {
    const SR: any = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (SR) {
      const rec = new SR();
      rec.lang = 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e: any) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        setInput(transcript);
      };
      rec.onend = () => setListening(false);
      recognitionRef.current = rec;
    }
  }, []);

  const send = async () => {
    if (!input.trim()) return;
    const updated = [...messages, { role: 'user', text: input }];
    setMessages(updated);
    setInput('');
    setLoading(true);
    try {
      const res = await geminiApi.conversation(
        language,
        input,
        updated.map((m) => ({ role: m.role, message: m.text })),
        undefined
      );
      const reply = res.data?.reply || res.data?.message || '...';
      setMessages((m) => [...m, { role: 'ai', text: reply }]);
      speak(reply);
    } catch (e: any) {
      setMessages((m) => [...m, { role: 'ai', text: 'Failed to get reply.' }]);
    } finally {
      setLoading(false);
    }
  };

  const speak = (text: string) => {
    const locale = getLocaleForLanguage(language);
    speakText(text, locale);
  };

  const toggleMic = () => {
    const rec = recognitionRef.current;
    if (!rec) return;
    if (listening) {
      rec.stop();
      setListening(false);
    } else {
      try {
        setListening(true);
        rec.start();
      } catch {}
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Roleplay Chat</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card mb-4 flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm mb-1">Language</label>
            <select className="input-field w-full" value={language} onChange={(e) => setLanguage(e.target.value)}>
              {['Hindi','Kannada','Tamil','Telugu','Bengali','Malayalam','Marathi'].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm mb-1">Scenario</label>
            <select className="input-field w-full" value={scenario} onChange={(e) => setScenario(e.target.value)}>
              {['market','travel','restaurant','interview','relative-visit'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="card mb-4 h-[360px] overflow-auto">
          <div className="space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'text-right' : ''}>
                <span className={`inline-block px-3 py-2 rounded ${m.role==='user'?'bg-primary-600 text-white':'bg-gray-100'}`}>
                  {m.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card flex gap-2">
          <input
            className="input-field flex-1"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key==='Enter') send(); }}
          />
          <button className="btn-primary" type="button" onClick={() => speak(input || 'Hello')}>
            Speak
          </button>
          <button className={`btn-primary ${listening ? 'opacity-70' : ''}`} type="button" onClick={toggleMic}>
            {listening ? 'Stop' : 'Mic'}
          </button>
          <button className="btn-primary" disabled={loading} onClick={send}>{loading? 'Sending...' : 'Send'}</button>
        </div>
      </main>
    </div>
  );
}


