import { useRef, useState } from 'react';
import { languageData } from '../lib/languageData';

export default function ScriptTrainer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);
  const [language, setLanguage] = useState('Kannada');
  const [letterIndex, setLetterIndex] = useState(0);

  const getPos = (e: React.MouseEvent<HTMLCanvasElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.MouseEvent<HTMLCanvasElement, MouseEvent>) => {
    setIsDrawing(true);
    setLastPoint(getPos(e));
  };

  const move = (e: React.MouseEvent<HTMLCanvasElement, MouseEvent>) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const pos = getPos(e);
    if (lastPoint) {
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
    setLastPoint(pos);
  };

  const end = () => {
    setIsDrawing(false);
    setLastPoint(null);
  };

  const clearCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
  };

  // Touch support
  const touchPos = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const t = e.touches[0];
    return { x: t.clientX - rect.left, y: t.clientY - rect.top };
  };
  const tStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setIsDrawing(true);
    setLastPoint(touchPos(e));
  };
  const tMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    const pos = touchPos(e);
    if (lastPoint) {
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
    setLastPoint(pos);
  };
  const tEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setIsDrawing(false);
    setLastPoint(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Script Trainer (Handwriting)</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card">
          <div className="flex items-center justify-between mb-4 gap-4">
            <div className="flex gap-2 items-end">
              <div>
                <label className="block text-sm mb-1">Language</label>
                <select className="input-field" value={language} onChange={(e) => { setLanguage(e.target.value); setLetterIndex(0); clearCanvas(); }}>
                  {Object.keys(languageData).map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm mb-1">Letter</label>
                <select className="input-field" value={letterIndex} onChange={(e) => { setLetterIndex(parseInt(e.target.value)); clearCanvas(); }}>
                  {(languageData[language]?.vowels || []).concat(languageData[language]?.consonants || []).map((v, i) => (
                    <option key={i} value={i}>{v.char} ({v.roman})</option>
                  ))}
                </select>
              </div>
            </div>
            <button className="btn-primary" onClick={clearCanvas}>Clear</button>
          </div>
          <div className="w-full overflow-auto relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
              <div className="text-gray-300" style={{ fontSize: '160px', lineHeight: 1 }}>{((languageData[language]?.vowels || []).concat(languageData[language]?.consonants || []))[letterIndex]?.char}</div>
            </div>
            <canvas
              ref={canvasRef}
              width={800}
              height={400}
              className="w-full bg-white rounded border border-gray-200 touch-none"
              onMouseDown={start}
              onMouseMove={move}
              onMouseUp={end}
              onMouseLeave={end}
              onTouchStart={tStart}
              onTouchMove={tMove}
              onTouchEnd={tEnd}
            />
          </div>
        </div>
      </main>
    </div>
  );
}


