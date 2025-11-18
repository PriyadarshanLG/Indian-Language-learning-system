/**
 * Dashboard Page - Redesigned with interactive globe and India map
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import InteractiveGlobe from '../components/InteractiveGlobe';
import IndiaMap from '../components/IndiaMap';
import { 
  Pencil, 
  MessageSquare, 
  Headphones, 
  Brain, 
  FileText, 
  BookOpen, 
  Keyboard, 
  Play,
  Target,
  LogOut,
  User
} from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const [showEarth, setShowEarth] = useState(true);
  const [showPracticeModules, setShowPracticeModules] = useState(false);
  const [showIndiaMap, setShowIndiaMap] = useState(false);
  const [isZoomedIn, setIsZoomedIn] = useState(false);

  // Automatic zoom sequence on component mount
  useEffect(() => {
    console.log('🚀 Dashboard mounted - Starting automatic zoom sequence');
    
    // Start zoom in after 3.5 seconds (give time for users to see the globe rotate more)
    const zoomInTimer = setTimeout(() => {
      console.log('🔍 Auto-triggering zoom in...');
      setIsZoomedIn(true);
      window.dispatchEvent(new Event('earth:zoom'));
    }, 3500);

    return () => clearTimeout(zoomInTimer);
  }, []);

  // Listen for zoom animation completion and show India map
  useEffect(() => {
    const handleZoomComplete = (event: any) => {
      console.log('🎯 Dashboard: Zoom animation complete, showing India map in 500ms...');
      // Show the India map 500ms after zoom completes for smooth transition
      setTimeout(() => {
        setShowIndiaMap(true);
        console.log('✨ India map is now visible!');
        
        // After 8 seconds of showing the map, zoom back out
        setTimeout(() => {
          console.log('⬅️ Auto-zooming out after map display...');
          setIsZoomedIn(false);
          setShowIndiaMap(false);
          window.dispatchEvent(new Event('earth:zoomOut'));
        }, 8000);
      }, 500);
    };

    window.addEventListener('earth:zoomComplete', handleZoomComplete);
    return () => window.removeEventListener('earth:zoomComplete', handleZoomComplete);
  }, []);

  // Hide earth and show practice modules when scrolling down past the India map section
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Hide earth after scrolling down 700px (past the India map section)
      // This gives users time to interact with the map and see the zoom effect
      if (scrollY > 700) {
        setShowEarth(false);
        // Once practice modules appear, they stay visible (don't hide when scrolling back up)
        setShowPracticeModules(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const practiceModules = [
    {
      title: 'Script Trainer',
      description: 'Handwriting practice with touch and stroke canvas.',
      icon: Pencil,
      link: '/practice/script-trainer',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10'
    },
    {
      title: 'Roleplay Chat (AI)',
      description: 'Practice conversations with TTS and microphone input.',
      icon: MessageSquare,
      link: '/practice/roleplay',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10'
    },
    {
      title: 'Listening Dictation',
      description: 'TTS playback and instant accuracy checks.',
      icon: Headphones,
      link: '/practice/dictation',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/10 to-emerald-500/10'
    },
    {
      title: 'SRS Flashcards',
      description: 'Smart spaced repetition with local progress.',
      icon: Brain,
      link: '/practice/srs',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10'
    },
    {
      title: 'Placement Test',
      description: 'Find the right starting level.',
      icon: FileText,
      link: '/assessment/placement',
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-500/10 to-purple-500/10'
    },
    {
      title: 'Frequency Word Packs',
      description: '1K common words by tags.',
      icon: BookOpen,
      link: '/vocab/frequency',
      gradient: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-500/10 to-orange-500/10'
    },
    {
      title: 'Virtual Keyboard',
      description: 'Type in native scripts.',
      icon: Keyboard,
      link: '/tools/virtual-keyboard',
      gradient: 'from-teal-500 to-cyan-500',
      bgGradient: 'from-teal-500/10 to-cyan-500/10'
    },
    {
      title: 'Reels (Karaoke)',
      description: 'Short clips with subs.',
      icon: Play,
      link: '/media/reels',
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-500/10 to-rose-500/10'
    }
  ];

  return (
    <div className="min-h-screen bg-black relative">
      {/* Full Background Globe - Fixed only for opening slide, hidden after scroll */}
      {showEarth && (
        <div className="fixed inset-0 z-0">
          <InteractiveGlobe />
        </div>
      )}

      {/* Content Overlay */}
      <div className="relative z-10">
        {/* Header - fully transparent, no blur or border */}
        <header className="sticky top-0 z-50 bg-transparent">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <img 
                src="/logo.svg" 
                alt="Fluento Logo" 
                className="h-10 transition-transform duration-200 hover:scale-105" 
              />
            </Link>
            <div className="flex items-center space-x-4">
              <Link to="/profile" className="flex items-center space-x-2 hover:bg-white/10 rounded-lg px-3 py-2 transition-colors duration-200">
                <User className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">{user?.name || 'Profile'}</span>
              </Link>
              <button 
                onClick={logout}
                className="flex items-center space-x-2 text-white hover:text-red-300 hover:bg-white/10 rounded-lg px-3 py-2 transition-colors duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Welcome Section with India Map - Visible before scrolling */}
        <div className={`mb-16 transition-all duration-500 ${
          showPracticeModules 
            ? 'opacity-0 -translate-y-8 pointer-events-none h-0 overflow-hidden' 
            : 'opacity-100 translate-y-0'
        }`}>
          {/* India Map Container - Only appears after zoom */}
          <div className={`max-w-5xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl border-2 border-white/30 shadow-2xl p-6 md:p-8 transition-all duration-700 ${
            showIndiaMap 
              ? 'opacity-100 scale-100 translate-y-0' 
              : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
          }`}>
            <div className="h-[600px]">
              <IndiaMap />
            </div>
            <p className="text-center text-white/90 mt-4 text-sm md:text-base font-medium">
              💡 Hover over states to explore languages • Click to select your learning path
            </p>
          </div>
        </div>

        {/* Practice Modules - Only visible after scrolling */}
        <div className={`mb-10 transition-all duration-500 ${
          showPracticeModules 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8 pointer-events-none'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Target className="w-6 h-6 text-purple-600" />
              <h3 className="text-2xl font-bold text-gray-900">Practice & Learn</h3>
            </div>
            <div className="h-px flex-1 ml-4 bg-gradient-to-r from-gray-200 to-transparent" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {practiceModules.map((module, index) => {
              const Icon = module.icon;
              return (
                <Link
                  key={index}
                  to={module.link}
                  className="group bg-white/90 backdrop-blur-md rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className={`bg-gradient-to-br ${module.bgGradient} p-6 border-b border-gray-100`}>
                    <div className={`w-12 h-12 bg-gradient-to-br ${module.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-lg text-gray-900 mb-2">{module.title}</h4>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-gray-600">{module.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Removed duplicate Quick Actions block; top banner now serves as primary CTA */}
      </main>
      </div>
    </div>
  );
}
