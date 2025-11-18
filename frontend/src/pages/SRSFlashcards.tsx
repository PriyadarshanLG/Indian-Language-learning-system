import { useEffect, useMemo, useState } from 'react';

type Card = { id: string; front: string; back: string; bucket: number };

export default function SRSFlashcards() {
  const [cards, setCards] = useState<Card[]>([
    { id: '1', front: 'ಅ', back: 'a (Kannada)', bucket: 1 },
    { id: '2', front: 'क', back: 'ka (Hindi)', bucket: 1 },
    { id: '3', front: 'வீடு', back: 'house (Tamil)', bucket: 1 },
  ]);
  const [current, setCurrent] = useState(0);
  const [showBack, setShowBack] = useState(false);

  const queue = useMemo(() => cards.sort((a, b) => a.bucket - b.bucket), [cards]);
  const card = queue[current % queue.length];

  const mark = (correct: boolean) => {
    setCards((prev) => prev.map((c) => c.id === card.id ? { ...c, bucket: Math.max(1, Math.min(5, c.bucket + (correct ? 1 : -1))) } : c));
    setShowBack(false);
    setCurrent((i) => i + 1);
  };

  // Persist to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('srs-cards');
    if (saved) {
      try { setCards(JSON.parse(saved)); } catch {}
    }
  }, []);
  useEffect(() => {
    localStorage.setItem('srs-cards', JSON.stringify(cards));
  }, [cards]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">SRS Flashcards</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card max-w-xl mx-auto text-center">
          <div className="text-gray-500 text-sm mb-2">Bucket {card.bucket}</div>
          <div className="character-card cursor-pointer" onClick={() => setShowBack((s) => !s)}>
            <div className="text-3xl">{showBack ? card.back : card.front}</div>
          </div>
          <div className="mt-4 flex gap-2 justify-center">
            <button className="btn-primary" onClick={() => mark(false)}>Hard</button>
            <button className="btn-primary" onClick={() => mark(true)}>Easy</button>
          </div>
        </div>
      </main>
    </div>
  );
}


