import { useMemo, useState } from 'react';

type Word = { id: string; lang: string; word: string; meaning: string; tags: string[] };

export default function FrequencyWords() {
  const [language, setLanguage] = useState('Hindi');
  const [tag, setTag] = useState('all');
  const words = useMemo<Word[]>(() => ([
    { id: 'h1', lang: 'Hindi', word: 'पानी', meaning: 'water', tags: ['food','daily'] },
    { id: 'h2', lang: 'Hindi', word: 'बाज़ार', meaning: 'market', tags: ['travel','daily'] },
    { id: 'kn1', lang: 'Kannada', word: 'ನೀರು', meaning: 'water', tags: ['food','daily'] },
    { id: 'ta1', lang: 'Tamil', word: 'தண்ணீர்', meaning: 'water', tags: ['food','daily'] },
  ]), []);

  const tags = ['all','daily','food','travel','family','health','directions'];
  const filtered = words.filter(w => w.lang === language && (tag === 'all' || w.tags.includes(tag)));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Frequency Word Packs</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card mb-4 grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-1">Language</label>
            <select className="input-field w-full" value={language} onChange={(e) => setLanguage(e.target.value)}>
              {['Hindi','Kannada','Tamil','Telugu','Bengali','Malayalam','Marathi'].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Tag</label>
            <select className="input-field w-full" value={tag} onChange={(e) => setTag(e.target.value)}>
              {tags.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="card">
          <div className="grid md:grid-cols-3 gap-3">
            {filtered.map((w) => (
              <div className="character-card" key={w.id}>
                <div className="text-xl">{w.word}</div>
                <div className="text-sm text-gray-600">{w.meaning}</div>
                <div className="text-xs mt-1 text-gray-500">{w.tags.join(', ')}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}


