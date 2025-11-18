import { useMemo, useState } from 'react';

type Q = { id: string; prompt: string; options: string[]; answer: number; skill: 'script' | 'vocab' | 'listening' };

export default function PlacementTest() {
  const questions = useMemo<Q[]>(() => ([
    { id: 'q1', prompt: 'Identify the letter: ಅ', options: ['a (Kannada)', 'ka (Hindi)', 'ta (Tamil)'], answer: 0, skill: 'script' },
    { id: 'q2', prompt: 'Meaning of “नमस्ते”', options: ['Thanks', 'Hello', 'Water'], answer: 1, skill: 'vocab' },
    { id: 'q3', prompt: 'Identify the letter: க', options: ['ka (Tamil)', 'ga (Kannada)', 'ma (Malayalam)'], answer: 0, skill: 'script' },
    { id: 'q4', prompt: 'Meaning of “പാൽ”', options: ['Milk', 'Road', 'Tree'], answer: 0, skill: 'vocab' },
  ]), []);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[idx];

  const submit = (choice: number) => {
    if (choice === q.answer) setScore((s) => s + 1);
    if (idx + 1 < questions.length) setIdx((i) => i + 1); else setDone(true);
  };

  const recommendation = useMemo(() => {
    const pct = (score / questions.length) * 100;
    if (pct >= 80) return 'Start at Module 2 or 3 (Basic Sentences / Grammar).';
    if (pct >= 50) return 'Start at Module 1 and fast-track review.';
    return 'Begin at Module 1 (Script + Basics).';
  }, [score, questions.length]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Placement Test</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        {!done ? (
          <div className="card max-w-2xl mx-auto">
            <div className="text-sm text-gray-500 mb-2">Question {idx + 1} / {questions.length}</div>
            <div className="text-lg font-semibold mb-4">{q.prompt}</div>
            <div className="grid gap-2">
              {q.options.map((opt, i) => (
                <button key={i} className="btn-primary text-left" onClick={() => submit(i)}>{opt}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className="card max-w-xl mx-auto text-center">
            <div className="text-3xl font-bold mb-2">Score: {score} / {questions.length}</div>
            <div className="text-gray-700 mb-4">{recommendation}</div>
            <a href="/languages" className="btn-primary inline-block">Go to Learning Path</a>
          </div>
        )}
      </main>
    </div>
  );
}


