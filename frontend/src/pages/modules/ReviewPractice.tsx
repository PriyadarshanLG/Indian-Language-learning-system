// Module 4: Review & Practice
import { useParams } from 'react-router-dom';
export default function ReviewPractice() {
  const { languageId } = useParams();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow px-4 py-6">
        <h1 className="text-2xl font-bold">{languageId} Review & Practice</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold mb-3">Adaptive Quiz</h3>
            <p className="text-gray-600 mb-4">AI-generated questions based on your progress</p>
            <button className="btn-primary">Start Quiz</button>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-3">Reading Practice</h3>
            <p className="text-gray-600 mb-4">AI-generated stories at your level</p>
            <button className="btn-primary">Generate Story</button>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-3">Conversation</h3>
            <p className="text-gray-600 mb-4">Chat with AI tutor in {languageId}</p>
            <button className="btn-primary">Start Chat</button>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-3">Speaking Practice</h3>
            <p className="text-gray-600 mb-4">Record and get pronunciation feedback</p>
            <button className="btn-primary">Practice Speaking</button>
          </div>
        </div>
      </main>
    </div>
  );
}
