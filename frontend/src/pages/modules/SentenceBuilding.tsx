// Module 2: Sentence Building
import { useParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { dailySentences } from '../../lib/languageData';
import { progressApi } from '../../lib/api';
import { getLocaleForLanguage, speakText } from '../../lib/tts';

type Item = { native: string; translation: string };

export default function SentenceBuilding() {
  const { languageId } = useParams();
  const [sentences, setSentences] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [learnedIds, setLearnedIds] = useState<Set<string>>(new Set());
  const [savingId, setSavingId] = useState<string | null>(null);

  const resolvedKey = useMemo(() => {
    if (!languageId) return 'Hindi';
    const s = String(languageId).replace(/-/g, ' ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }, [languageId]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      setError(null);
      // 1) Load from JSON static pack if present (code-split per language)
      try {
        const slug = resolvedKey.toLowerCase().replace(/\s+/g, '-');
        const pack: { default: Item[] } = await import(`../../lib/sentences/${slug}.json`);
        if (Array.isArray(pack.default) && pack.default.length > 0) {
          const base = pack.default;
          const padded: Item[] = [];
          while (padded.length < 100) {
            for (const it of base) {
              if (padded.length >= 100) break;
              padded.push(it);
            }
            if (base.length === 0) break;
          }
          setSentences(padded.slice(0, 100));
          return;
        }
      } catch {}

      // 2) Fallback to embedded small set in languageData
      const local = dailySentences[resolvedKey] || [];
      const padded: Item[] = [];
      while (padded.length < 100 && local.length > 0) {
        for (const it of local) {
          if (padded.length >= 100) break;
          padded.push(it);
        }
      }
      setSentences(padded.slice(0, 100));
      if (local.length === 0) setError('No local sentences found for this language.');
    } catch (e) {
      setError('Failed to load daily sentences.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setSentences([]);
    fetchAll();
  }, [resolvedKey]);

  const remaining = Math.max(0, 100 - sentences.length);

  // Load learned ticks for Module 2 (Basic Sentences)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await progressApi.getProgress(resolvedKey);
        const modules = res.data?.progress?.modules || [];
        const mod2 = modules.find((m: any) => m.moduleNumber === 2);
        const ids: string[] = (mod2?.completedLessons || []).filter((id: string) => id.startsWith('sentences:'));
        if (mounted) setLearnedIds(new Set(ids));
      } catch {}
    })();
    return () => { mounted = false; };
  }, [resolvedKey]);

  const ttsLang = useMemo(() => getLocaleForLanguage(resolvedKey), [resolvedKey]);

  const speak = (text: string, index: number) => {
    speakText(text, ttsLang, { onStart: () => setSpeakingIndex(index), onEnd: () => setSpeakingIndex(null), onError: () => setSpeakingIndex(null) });
  };

  const lessonIdFor = (native: string) => `sentences:${native}`;

  const toggleLearned = async (id: string, isLearned: boolean) => {
    setSavingId(id);
    try {
      if (isLearned) {
        await progressApi.updateModule(resolvedKey, 2, { lessonId: id, learned: false });
        setLearnedIds(prev => { const next = new Set(prev); next.delete(id); return next; });
      } else {
        await progressApi.updateModule(resolvedKey, 2, { lessonId: id, learned: true });
        setLearnedIds(prev => new Set([...prev, id]));
      }
    } catch {}
    finally { setSavingId(null); }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow px-4 py-6">
        <h1 className="text-2xl font-bold">{resolvedKey} Sentence Building</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">100 Daily-use Sentences</h2>
            <span className="text-sm text-gray-600">{loading ? 'Loading…' : `${sentences.length}/100`}</span>
          </div>
          {error && (
            <div className="mb-3 text-sm text-red-600">{error}</div>
          )}
          <div className="space-y-3">
            {sentences.map((s, i) => {
              const id = lessonIdFor(s.native);
              const isLearned = learnedIds.has(id);
              const isSpeaking = speakingIndex === i;
              return (
                <div key={i} className="bg-gray-50 p-3 rounded">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-lg">{s.native}</p>
                      <p className="text-sm text-gray-600">{s.translation}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        className={`px-3 py-2 rounded-lg min-w-[40px] ${isSpeaking ? 'bg-blue-500 text-white' : 'bg-gray-100 text-blue-600 hover:bg-blue-50'}`}
                        onClick={() => speak(s.native, i)}
                        aria-label="Speak sentence"
                        type="button"
                      >
                        🔊
                      </button>
                      <button
                        className={`px-3 py-2 rounded-lg min-w-[40px] ${isLearned ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-emerald-600 hover:bg-emerald-50'}`}
                        onClick={() => toggleLearned(id, isLearned)}
                        disabled={savingId === id}
                        aria-label={isLearned ? 'Unmark learned' : 'Mark learned'}
                        type="button"
                      >
                        ✓
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* All 100 are fetched automatically; no manual loading button */}
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">AI Conversation Practice</h3>
          <button className="btn-primary">Start Roleplay</button>
        </div>
      </main>
    </div>
  );
}
