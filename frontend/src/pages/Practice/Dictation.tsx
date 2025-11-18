import { useEffect, useMemo, useRef, useState } from 'react';
import { getLocaleForLanguage, speakText } from '../../lib/tts';

export default function Dictation() {
  const [text, setText] = useState('');
  const [playing, setPlaying] = useState(false);
  const [language, setLanguage] = useState('Hindi');
  const [index, setIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const items = useMemo(() => {
    // Simple sample sentences per language
    const map: Record<string, string[]> = {
      Hindi: ['मुझे पानी चाहिए।', 'आप कैसे हैं?', 'यह कितने का है?'],
      Kannada: ['ನನಗೆ ನೀರು ಬೇಕು.', 'ನೀವು ಹೇಗಿದ್ದೀರಿ?', 'ಇದಕ್ಕೆ ಎಷ್ಟು?'],
      Tamil: ['எனக்கு தண்ணீர் வேண்டும்.', 'நீங்கள் எப்படி இருக்கிறீர்கள்?', 'இது எவ்வளவு?'],
      Telugu: ['నాకు నీళ్లు కావాలి.', 'మీరు ఎలా ఉన్నారు?', 'ఇది ఎంత?'],
      Bengali: ['আমার পানি দরকার।', 'আপনি কেমন আছেন?', 'এর দাম কত?'],
      Malayalam: ['എനിക്ക് വെള്ളം വേണം.', 'നിങ്ങൾ എങ്ങനെയുണ്ട്?', 'ഇത് എത്ര?'],
      Marathi: ['मला पाणी हवे आहे.', 'तुम्ही कसे आहात?', 'हे कितीला?'],
    };
    return map[language] || map.Hindi;
  }, [language]);

  // Placeholder audio; using TTS via SpeechSynthesis instead
  useEffect(() => {
    if (!audioRef.current) return;
    const a = audioRef.current;
    const onEnd = () => setPlaying(false);
    a.addEventListener('ended', onEnd);
    return () => a.removeEventListener('ended', onEnd);
  }, []);

  const speak = () => {
    const text = items[index];
    const locale = getLocaleForLanguage(language);
    setPlaying(true);
    speakText(text, locale, { onEnd: () => setPlaying(false), onError: () => setPlaying(false) });
  };

  const normalize = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
  const check = () => {
    const gold = normalize(items[index]);
    const got = normalize(text);
    const correct = gold === got;
    if (correct) {
      alert('Great! Exact match.');
    } else {
      // quick word overlap score
      const gw = gold.split(' ');
      const tw = got.split(' ');
      const hits = tw.filter(w => gw.includes(w)).length;
      const score = Math.round((hits / Math.max(gw.length, 1)) * 100);
      alert(`Close! Similarity ~${score}%\nExpected: ${items[index]}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Listening Dictation</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card mb-4">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm mb-1">Language</label>
              <select className="input-field w-full" value={language} onChange={(e) => { setLanguage(e.target.value); setIndex(0); setText(''); }}>
                {['Hindi','Kannada','Tamil','Telugu','Bengali','Malayalam','Marathi'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm mb-1">Sentence</label>
              <select className="input-field w-full" value={index} onChange={(e) => { setIndex(parseInt(e.target.value)); setText(''); }}>
                {items.map((_, i) => (
                  <option key={i} value={i}>Sentence {i+1}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">Press play, listen, and type exactly what you hear.</p>
          <div className="mt-4 flex items-center gap-2">
            <audio ref={audioRef} src="" />
            <button className="btn-primary" onClick={speak}>{playing ? 'Playing...' : 'Play'}</button>
            <button className="btn-primary" onClick={check}>Check</button>
          </div>
        </div>

        <div className="card">
          <label className="block text-sm mb-1">Your transcription</label>
          <textarea
            className="input-field w-full h-40"
            placeholder="Type here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
      </main>
    </div>
  );
}


