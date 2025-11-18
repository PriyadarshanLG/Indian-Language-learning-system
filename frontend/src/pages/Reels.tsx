import { useEffect, useRef, useState } from 'react';

export default function Reels() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [captions, setCaptions] = useState<Array<{ t: number; text: string }>>([
    { t: 0, text: 'नमस्ते दोस्त' },
    { t: 1, text: 'आप कैसे हैं?' },
    { t: 3, text: 'मुझे पानी चाहिए' },
  ]);
  const [current, setCurrent] = useState('');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      const t = v.currentTime;
      const idx = captions.findIndex((c, i) => t >= c.t && (i === captions.length - 1 || t < captions[i + 1].t));
      if (idx >= 0) setCurrent(captions[idx].text);
    };
    v.addEventListener('timeupdate', onTime);
    return () => v.removeEventListener('timeupdate', onTime);
  }, [captions]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="page-header px-4 py-6">
        <h1 className="text-2xl font-bold">Short Reels (Karaoke Subtitles)</h1>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="card relative overflow-hidden">
          <video ref={videoRef} controls className="w-full bg-black rounded" src="" />
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span className="px-3 py-1 bg-black/60 text-white rounded text-lg">{current}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-4">This is a scaffold. Hook to real clips and caption timings for karaoke highlighting.</p>
      </main>
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-purple-500/40 transition-all duration-300 hover:translate-y-[-2px]"
          aria-label="Back to top"
        >
          TO TOP
        </button>
      )}
    </div>
  );
}


