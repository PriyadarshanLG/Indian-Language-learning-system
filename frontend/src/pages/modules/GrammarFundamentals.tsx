// Module 3: Grammar Fundamentals
import { useParams } from 'react-router-dom';
export default function GrammarFundamentals() {
  const { languageId } = useParams();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow px-4 py-6">
        <h1 className="text-2xl font-bold">{languageId} Grammar</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">Grammar Topics</h2>
          <div className="space-y-2">
            <div className="p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100">Nouns & Pronouns</div>
            <div className="p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100">Verbs & Tenses</div>
            <div className="p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100">Sentence Structure</div>
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Need Help?</h3>
          <button className="btn-primary">Ask AI to Simplify</button>
        </div>
      </main>
    </div>
  );
}
