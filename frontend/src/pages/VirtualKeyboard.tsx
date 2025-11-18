import { useMemo, useState } from 'react';
import { languageData } from '../lib/languageData';

export default function VirtualKeyboard() {
  const [language, setLanguage] = useState('Hindi');
  const [text, setText] = useState('');

  const keys = useMemo(() => {
    const data = languageData[language];
    const letters = [...(data?.vowels || []), ...(data?.consonants || [])].map((l) => l.char);
    return letters.slice(0, 48); // show a reasonable subset
  }, [language]);

  const add = (s: string) => setText((t) => t + s);
  const backspace = () => setText((t) => t.slice(0, -1));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Virtual Keyboard (IME)</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card mb-4 grid md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm mb-1">Language</label>
            <select className="input-field w-full" value={language} onChange={(e) => setLanguage(e.target.value)}>
              {Object.keys(languageData).map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Text</label>
            <textarea className="input-field w-full h-24" value={text} onChange={(e) => setText(e.target.value)} />
          </div>
        </div>

        <div className="card">
          <div className="grid grid-cols-8 gap-2">
            {keys.map((k, i) => (
              <button key={i} className="btn-primary" onClick={() => add(k)}>{k}</button>
            ))}
            <button className="btn-primary col-span-2" onClick={backspace}>Backspace</button>
          </div>
        </div>
      </main>
    </div>
  );
}


