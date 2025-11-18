/**
 * Landing Page - Redesigned with modern N5 Ninja inspired aesthetic
 * Main entry point for the application
 */

import { Link } from 'react-router-dom';
import { BookOpen, Brain, Globe, Sparkles, ArrowRight, Zap, ChevronDown, Target, Users, MessageSquare, Star, CheckCircle, GraduationCap, PlayCircle, CheckCircle2, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Github } from 'lucide-react';
import { useState, useEffect } from 'react';
import InteractiveGlobe from '../components/InteractiveGlobe';
import IndiaMap from '../components/IndiaMap';

const Landing = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showTop, setShowTop] = useState(false);

  // Curated working images of Indian landmarks
  const images = [
    { 
      src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80',
      alt: 'Taj Mahal, Agra'
    },
    { 
      src: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1920&q=80',
      alt: 'Hawa Mahal, Jaipur'
    },
    { 
      src: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1920&q=80',
      alt: 'Kerala Backwaters'
    },
    { 
      src: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=1920&q=80',
      alt: 'Gateway of India, Mumbai'
    },
    { 
      src: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1920&q=80',
      alt: 'Golden Temple, Amritsar'
    }
  ];

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Intersection Observer for scroll animations
  useEffect(() => {
    // Wait for DOM to be fully rendered
    const timeoutId = setTimeout(() => {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in-view');
            // Stop observing once animated for better performance
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      // Observe all elements with scroll-animate class
      const elementsToObserve = document.querySelectorAll('.scroll-animate');
      elementsToObserve.forEach((el) => observer.observe(el));

      // Store observer for cleanup
      (window as any).__scrollObserver = observer;
      (window as any).__scrollObserverElements = elementsToObserve;
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      if ((window as any).__scrollObserver) {
        const elements = (window as any).__scrollObserverElements;
        if (elements) {
          elements.forEach((el: Element) => (window as any).__scrollObserver.unobserve(el));
        }
      }
    };
  }, []);

  // Back-to-top toggle
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollToNextSection = () => {
    const languagesSection = document.getElementById('languages');
    if (languagesSection) {
      languagesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  const languages = [
    { 
      name: 'Hindi', 
      nativeScript: 'हिन्दी',
      letter: 'ह'
    },
    { 
      name: 'Bengali', 
      nativeScript: 'বাংলা',
      letter: 'ব'
    },
    { 
      name: 'Marathi', 
      nativeScript: 'मराठी',
      letter: 'म'
    },
    { 
      name: 'Telugu', 
      nativeScript: 'తెలుగు',
      letter: 'త'
    },
    { 
      name: 'Tamil', 
      nativeScript: 'தமிழ்',
      letter: 'த'
    },
    { 
      name: 'Gujarati', 
      nativeScript: 'ગુજરાતી',
      letter: 'ગ'
    },
    { 
      name: 'Urdu', 
      nativeScript: 'اردو',
      letter: 'ا'
    },
    { 
      name: 'Kannada', 
      nativeScript: 'ಕನ್ನಡ',
      letter: 'ಕ'
    },
    { 
      name: 'Odia', 
      nativeScript: 'ଓଡ଼ିଆ',
      letter: 'ଓ'
    },
    { 
      name: 'Malayalam', 
      nativeScript: 'മലയാളം',
      letter: 'മ'
    }
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Top Region: header + hero */}
      <section className="relative h-screen flex flex-col overflow-hidden">
        {/* Background slideshow */}
        <div className="absolute inset-0">
          {images.map((image, index) => (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Dark overlays for readability */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/50"></div>
        </div>

        {/* Header */}
        <header className="relative z-20 bg-transparent backdrop-blur-sm border-b border-white/10 flex-shrink-0">
          <div className="container mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-3 group">
                <img 
                  src="/logo.svg" 
                  alt="Fluento Logo" 
                  className="h-12 transition-transform duration-300 group-hover:scale-105" 
                />
              </Link>

              {/* Navigation */}
              <nav className="hidden md:flex items-center space-x-8">
                <a href="#features" className="relative text-gray-200 hover:text-white transition-all duration-300 font-medium group">
                  <span className="relative z-10">Features</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </a>
                <a href="#languages" className="relative text-gray-200 hover:text-white transition-all duration-300 font-medium group">
                  <span className="relative z-10">Languages</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </a>
                <a href="#how-it-works" className="relative text-gray-200 hover:text-white transition-all duration-300 font-medium group">
                  <span className="relative z-10">How it Works</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </a>
                <a href="#testimonials" className="relative text-gray-200 hover:text-white transition-all duration-300 font-medium group">
                  <span className="relative z-10">Reviews</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              </nav>

              {/* Auth Buttons */}
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="relative text-gray-200 hover:text-white transition-all duration-300 font-medium px-4 py-2 rounded-lg hover:bg-white/10 group overflow-hidden"
                >
                  <span className="relative z-10">Login</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </Link>
                <Link 
                  to="/register" 
                  className="relative px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 group overflow-hidden"
                >
                  <span className="relative z-10">Get Started</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 animate-pulse"></span>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-4 flex-1 flex flex-col justify-center items-center text-center py-4 overflow-hidden mt-8 md:mt-12">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-3 py-1.5 mb-2 md:mb-3">
            <Zap className="w-3 h-3 text-yellow-400" />
            <span className="text-white text-xs md:text-sm font-medium">MASTER INDIAN LANGUAGES WITH CONFIDENCE</span>
            <Zap className="w-3 h-3 text-yellow-400" />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-2 md:mb-3 text-white leading-tight">
            <span className="font-bitcount" style={{ fontFamily: "'Bitcount Grid Single', sans-serif" }}>FLUENTO</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              LANGUAGE MASTERY
            </span>
            <span className="inline-block ml-2 md:ml-3 animate-bounce">🚀</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-base lg:text-lg text-gray-200 mb-16 md:mb-20 leading-relaxed max-w-3xl mx-auto px-4">
            Master Hindi, Bengali, Tamil, and 7 more Indian languages with interactive exercises.
            Your path to language certification starts here. <span className="text-yellow-400">⚡</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4 md:mb-5">
            <Link 
              to="/register"
              className="group px-5 md:px-6 py-2.5 md:py-3 bg-white text-gray-900 rounded-xl font-bold text-sm md:text-base shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
            >
              <span>BEGIN YOUR JOURNEY</span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link 
              to="/register"
              className="px-5 md:px-6 py-2.5 md:py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold text-sm md:text-base hover:bg-white/20 transition-all duration-300 flex items-center space-x-2"
            >
              <MessageSquare className="w-4 h-4 md:w-5 md:h-5" />
              <span>TRY QUIZ</span>
            </Link>
          </div>

          {/* Motivational Text */}
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-3 md:p-4 max-w-2xl mx-auto mb-4 md:mb-5">
            <p className="text-base md:text-lg lg:text-xl text-white font-semibold mb-1">भारतीय भाषाओं में महारत हासिल करें! 🎯</p>
            <p className="text-gray-200 text-xs md:text-sm uppercase tracking-wider">LET'S MASTER INDIAN LANGUAGES TOGETHER</p>
        </div>

          {/* Scroll Down Indicator */}
          <div className="flex justify-center mt-auto pt-4">
        <button
              onClick={scrollToNextSection}
              className="flex flex-col items-center text-white/80 hover:text-white transition-colors duration-300 group"
              aria-label="Scroll to languages section"
            >
              <span className="text-xs font-medium mb-1 tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">Explore</span>
              <div className="relative">
                <ChevronDown className="w-5 h-5 md:w-6 md:h-6 animate-bounce" />
                <ChevronDown className="w-5 h-5 md:w-6 md:h-6 absolute top-0 left-0 animate-bounce" style={{ animationDelay: '0.2s', opacity: 0.5 }} />
              </div>
        </button>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="relative py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 scroll-animate" style={{ transitionDelay: '0.1s' }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Language
          </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start your journey with 10+ Indian languages. Master script, vocabulary, and conversation with interactive AI-powered lessons.
          </p>
        </div>
        
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-6xl mx-auto">
          {languages.map((lang, index) => (
              <Link
              key={lang.name}
                to="/register"
                className="group relative scroll-animate bg-white border-2 border-purple-200 rounded-2xl p-6 hover:border-purple-500 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 transition-all duration-500 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/30"
              style={{
                transitionDelay: `${0.2 + index * 0.08}s`
              }}
            >
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500 pointer-events-none"></div>
                
                <div className="text-center relative z-10">
                  <div className="text-6xl md:text-7xl mb-3 text-gray-700 group-hover:text-purple-600 transition-all duration-500 group-hover:scale-125 group-hover:rotate-3 transform">
                    {lang.letter}
                </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-purple-700 transition-colors duration-500">
                    {lang.name}
                      </h3>
                  <p className="text-sm text-gray-600 group-hover:text-purple-600 transition-colors duration-500">
                    {lang.nativeScript}
                  </p>
                    </div>
                    
                {/* Ripple effect on hover */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 via-transparent to-pink-400/0 group-hover:from-purple-400/20 group-hover:via-purple-400/10 group-hover:to-pink-400/20 transition-all duration-700 transform scale-0 group-hover:scale-100"></div>
                  </div>
              </Link>
            ))}
            </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 scroll-animate" style={{ transitionDelay: '0.1s' }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Fluento?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the future of language learning with AI-powered personalization
            </p>
        </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          <FeatureCard
              icon={<Brain className="w-12 h-12" />}
              title="AI-Powered Personalization"
            description="Gemini AI adapts to your learning style, generates custom exercises, and provides instant feedback"
              gradient="from-purple-500 to-pink-500"
              index={0}
          />
          <FeatureCard
              icon={<BookOpen className="w-12 h-12" />}
              title="Structured Learning Path"
            description="Master script, vocabulary, grammar, and conversation through our carefully designed 4-module system"
              gradient="from-blue-500 to-cyan-500"
              index={1}
          />
          <FeatureCard
              icon={<Sparkles className="w-12 h-12" />}
            title="Interactive Practice"
            description="Role-play scenarios, adaptive quizzes, and real-time conversation practice with AI"
              gradient="from-yellow-500 to-orange-500"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section id="learning-path" className="relative py-20 md:py-32 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 scroll-animate" style={{ transitionDelay: '0.1s' }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Your Learning Path
          </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A structured roadmap to guide you from beginner to language mastery
          </p>
        </div>

          <div className="max-w-5xl mx-auto">
            {/* Module Cards */}
            <div className="space-y-8 md:space-y-12 relative">
              {/* Vertical Timeline - Enhanced */}
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500 transform -translate-x-1/2 z-0 shadow-lg shadow-purple-500/50"></div>
              {/* Timeline Glow Effect */}
              <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-gradient-to-b from-purple-400/30 via-pink-400/30 to-purple-400/30 transform -translate-x-1/2 z-0 blur-sm"></div>

              {/* Module 1 */}
              <div className="relative flex items-center min-h-[200px]">
                {/* Icon with enhanced effects */}
                <div className="absolute left-1/2 top-1/2 z-30 timeline-icon">
                  {/* Main icon */}
                  <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30 border-4 border-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50">
                    <BookOpen className="w-8 h-8 text-white" />
              </div>
                </div>
                <div className="ml-24 md:ml-0 md:w-1/2 md:pr-12 scroll-animate" style={{ transitionDelay: '0.1s' }}>
                    <div className="bg-white border-2 border-purple-200 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl hover:shadow-purple-500/30 hover:border-purple-400 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/module">
                      <div className="flex items-center mb-3">
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold mr-3">MODULE 1</span>
                        <span className="text-sm text-gray-500">WEEKS 1-4</span>
              </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Introduction & Script Learning</h3>
                      <p className="text-gray-600 mb-4">Master the fundamentals of writing and reading the script</p>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center group-hover/module:text-purple-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module:scale-110 group-hover/module:text-purple-600 transition-all duration-300" />
                          <span>Learn all vowels and consonants</span>
                        </li>
                        <li className="flex items-center group-hover/module:text-purple-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module:scale-110 group-hover/module:text-purple-600 transition-all duration-300" />
                          <span>Practice writing with AI-generated words</span>
                        </li>
                        <li className="flex items-center group-hover/module:text-purple-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module:scale-110 group-hover/module:text-purple-600 transition-all duration-300" />
                          <span>Interactive pronunciation guides</span>
                        </li>
                      </ul>
                      </div>
                    </div>
                  {/* Example Box - Opposite Side */}
                  <div className="hidden md:block md:w-1/2 md:pl-12 scroll-animate" style={{ transitionDelay: '0.15s' }}>
                    <div className="bg-purple-50 border border-purple-300 rounded-xl p-4 shadow-md hover:border-purple-400 hover:shadow-lg hover:scale-105 transition-all duration-300 group-hover/module:scale-110">
                      <p className="text-xs font-semibold text-purple-900 mb-2">Example (Hindi):</p>
                      <div className="text-2xl md:text-3xl font-bold text-purple-700 mb-1">अ आ इ ई</div>
                      <p className="text-xs text-purple-600">Basic vowels: a, aa, i, ee</p>
                    </div>
              </div>
            </div>

              {/* Module 2 */}
              <div className="relative flex items-center min-h-[200px]">
                {/* Icon with enhanced effects */}
                <div className="absolute left-1/2 top-1/2 z-30 timeline-icon">
                  {/* Main icon */}
                  <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 border-4 border-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50">
                    <MessageSquare className="w-8 h-8 text-white" />
                      </div>
                      </div>
                {/* Example Box - Opposite Side (Left) */}
                <div className="hidden md:block md:w-1/2 md:pr-12 scroll-animate" style={{ transitionDelay: '0.25s' }}>
                  <div className="bg-blue-50 border border-blue-300 rounded-xl p-4 shadow-md hover:border-blue-400 hover:shadow-lg hover:scale-105 transition-all duration-300 group-hover/module2:scale-110">
                    <p className="text-xs font-semibold text-blue-900 mb-2">Example (Hindi Greetings):</p>
                    <div className="space-y-1">
                      <div className="text-xl md:text-2xl font-bold text-blue-700">नमस्ते</div>
                      <p className="text-xs text-blue-600">(Namaste) - Hello</p>
                      <div className="text-lg md:text-xl font-bold text-blue-700 mt-2">आप कैसे हैं?</div>
                      <p className="text-xs text-blue-600">(Aap kaise hain?) - How are you?</p>
                    </div>
              </div>
                </div>
                <div className="ml-24 md:ml-auto md:w-1/2 md:pl-12 scroll-animate" style={{ transitionDelay: '0.2s' }}>
                    <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl hover:shadow-blue-500/30 hover:border-blue-400 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/module2">
                      <div className="flex items-center mb-3">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold mr-3">MODULE 2</span>
                        <span className="text-sm text-gray-500">WEEKS 5-8</span>
              </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Basic Sentences & Vocabulary</h3>
                      <p className="text-gray-600 mb-4">Build your foundation with essential words and phrases</p>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center group-hover/module2:text-blue-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module2:scale-110 group-hover/module2:text-blue-600 transition-all duration-300" />
                          <span>Master common vocabulary (100+ words)</span>
                        </li>
                        <li className="flex items-center group-hover/module2:text-blue-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module2:scale-110 group-hover/module2:text-blue-600 transition-all duration-300" />
                          <span>Construct simple sentences</span>
                        </li>
                        <li className="flex items-center group-hover/module2:text-blue-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module2:scale-110 group-hover/module2:text-blue-600 transition-all duration-300" />
                          <span>Practice greetings and daily conversations</span>
                        </li>
                      </ul>
                    </div>
              </div>
            </div>

              {/* Module 3 */}
              <div className="relative flex items-center min-h-[200px]">
                {/* Icon with enhanced effects */}
                <div className="absolute left-1/2 top-1/2 z-30 timeline-icon">
                  {/* Main icon */}
                  <div className="relative w-16 h-16 bg-gradient-to-br from-yellow-500 via-orange-500 to-yellow-600 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/30 border-4 border-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-yellow-500/50">
                    <Brain className="w-8 h-8 text-white" />
              </div>
                </div>
                <div className="ml-24 md:ml-0 md:w-1/2 md:pr-12 scroll-animate" style={{ transitionDelay: '0.3s' }}>
                    <div className="bg-white border-2 border-yellow-200 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl hover:shadow-yellow-500/30 hover:border-yellow-400 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/module3">
                      <div className="flex items-center mb-3">
                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold mr-3">MODULE 3</span>
                        <span className="text-sm text-gray-500">WEEKS 9-12</span>
              </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">Grammar Fundamentals</h3>
                      <p className="text-gray-600 mb-4">Understand the rules and structures of the language</p>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center group-hover/module3:text-yellow-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module3:scale-110 group-hover/module3:text-yellow-600 transition-all duration-300" />
                          <span>Learn verb conjugations and tenses</span>
                        </li>
                        <li className="flex items-center group-hover/module3:text-yellow-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module3:scale-110 group-hover/module3:text-yellow-600 transition-all duration-300" />
                          <span>Master sentence structures</span>
                        </li>
                        <li className="flex items-center group-hover/module3:text-yellow-700 transition-colors duration-300">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module3:scale-110 group-hover/module3:text-yellow-600 transition-all duration-300" />
                          <span>AI-powered grammar explanations</span>
                        </li>
                      </ul>
                    </div>
                    </div>
                  {/* Example Box - Opposite Side (Right) */}
                  <div className="hidden md:block md:w-1/2 md:pl-12 scroll-animate" style={{ transitionDelay: '0.35s' }}>
                    <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-4 shadow-md hover:border-yellow-400 hover:shadow-lg hover:scale-105 transition-all duration-300 group-hover/module3:scale-110">
                      <p className="text-xs font-semibold text-yellow-900 mb-2">Example (Hindi Sentence Structure):</p>
                      <div className="bg-white rounded-lg p-3 border border-yellow-200">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-yellow-600 px-1.5 py-0.5 bg-yellow-100 rounded text-[10px]">Subject</span>
                          <span className="text-xs font-bold text-yellow-600 px-1.5 py-0.5 bg-yellow-100 rounded text-[10px]">Object</span>
                          <span className="text-xs font-bold text-yellow-600 px-1.5 py-0.5 bg-yellow-100 rounded text-[10px]">Verb</span>
                        </div>
                        <div className="text-lg md:text-xl font-bold text-yellow-700 mb-1">मैं पुस्तक पढ़ता हूँ</div>
                        <p className="text-xs text-yellow-600">(I read a book)</p>
                      </div>
                    </div>
              </div>
            </div>

              {/* Module 4 */}
              <div className="relative flex items-center min-h-[200px]">
                {/* Icon with enhanced effects */}
                <div className="absolute left-1/2 top-1/2 z-30 timeline-icon">
                  {/* Main icon */}
                  <div className="relative w-16 h-16 bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 border-4 border-white transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-green-500/50">
                    <Star className="w-8 h-8 text-white" />
                      </div>
                      </div>
                {/* Example Box - Opposite Side (Left) */}
                <div className="hidden md:block md:w-1/2 md:pr-12 scroll-animate" style={{ transitionDelay: '0.45s' }}>
                  <div className="bg-green-50 border border-green-300 rounded-xl p-4 shadow-md hover:border-green-400 hover:shadow-lg hover:scale-105 transition-all duration-300 group-hover/module4:scale-110">
                    <p className="text-xs font-semibold text-green-900 mb-2">Example (AI Conversation):</p>
                    <div className="bg-white rounded-lg p-3 border border-green-200 space-y-1.5">
                      <div className="flex items-start">
                        <span className="text-xs font-bold text-green-700 bg-green-100 px-1.5 py-0.5 rounded mr-2">You:</span>
                        <p className="text-xs font-medium text-green-800">मैं रेस्टोरेंट में खाना चाहता हूँ</p>
                      </div>
                      <div className="flex items-start">
                        <span className="text-xs font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded mr-2">AI:</span>
                        <p className="text-xs text-green-700">बहुत अच्छा! आप क्या ऑर्डर करेंगे?</p>
                    </div>
              </div>
                </div>
              </div>
                <div className="ml-24 md:ml-auto md:w-1/2 md:pl-12 scroll-animate" style={{ transitionDelay: '0.4s' }}>
                  <div className="bg-white border-2 border-green-200 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl hover:shadow-green-500/30 hover:border-green-400 hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/module4">
                    <div className="flex items-center mb-3">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold mr-3">MODULE 4</span>
                      <span className="text-sm text-gray-500">WEEKS 13-16</span>
              </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Review & Practice</h3>
                    <p className="text-gray-600 mb-4">Reinforce your learning and master real-world conversations</p>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center group-hover/module4:text-green-700 transition-colors duration-300">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module4:scale-110 group-hover/module4:text-green-600 transition-all duration-300" />
                        <span>Role-play scenarios with AI</span>
                      </li>
                      <li className="flex items-center group-hover/module4:text-green-700 transition-colors duration-300">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module4:scale-110 group-hover/module4:text-green-600 transition-all duration-300" />
                        <span>Adaptive quizzes and assessments</span>
                      </li>
                      <li className="flex items-center group-hover/module4:text-green-700 transition-colors duration-300">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 group-hover/module4:scale-110 group-hover/module4:text-green-600 transition-all duration-300" />
                        <span>Real-time conversation practice</span>
                      </li>
                    </ul>
            </div>
          </div>
        </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Globe & India Map Section */}
      <section className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden flex items-center">
        {/* Background Globe */}
        <div className="absolute inset-0 z-0">
          <InteractiveGlobe />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 container mx-auto px-4 w-full">
          <div className="text-center mb-12 scroll-animate">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              🌏 Languages Across India
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
              Explore the rich linguistic diversity of India - each region has its own unique language and culture.
            </p>
          </div>

          {/* India Map Container - This will trigger the zoom */}
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl border-2 border-white/30 shadow-2xl p-6 md:p-8 scroll-animate">
            <div className="h-[500px] md:h-[600px]">
              <IndiaMap />
            </div>
            <p className="text-center text-white mt-6 text-sm md:text-base font-medium">
              💡 Hover over states to learn more about their languages and cultures
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 scroll-animate" style={{ transitionDelay: '0.1s' }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What Our Learners Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of successful language learners
            </p>
            </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <TestimonialCard
              name="Priya Sharma"
              role="Software Engineer"
              location="Mumbai"
              rating={5}
              text="Fluento's AI-powered lessons helped me master Tamil in just 3 months! The personalized approach made learning so much easier."
              language="Tamil"
              index={0}
            />
            <TestimonialCard
              name="Rahul Patel"
              role="Student"
              location="Delhi"
              rating={5}
              text="The script trainer and roleplay features are amazing. I can now have basic conversations in Telugu with my colleagues."
              language="Telugu"
              index={1}
            />
            <TestimonialCard
              name="Anita Desai"
              role="Teacher"
              location="Bangalore"
              rating={5}
              text="As a teacher, I appreciate the structured learning path. My students love the interactive AI conversations!"
              language="Kannada"
              index={2}
            />
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <StatCard number="10,000+" label="Active Learners" icon={<Users className="w-8 h-8" />} index={0} />
            <StatCard number="10" label="Languages" icon={<Globe className="w-8 h-8" />} index={1} />
            <StatCard number="95%" label="Success Rate" icon={<Star className="w-8 h-8" />} index={2} />
            <StatCard number="24/7" label="AI Support" icon={<MessageSquare className="w-8 h-8" />} index={3} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600">
        <div className="container mx-auto px-4 text-center scroll-animate" style={{ transitionDelay: '0.1s' }}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Begin Your Language Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
            Join thousands of learners mastering Indian languages with AI-powered lessons
          </p>
          <Link 
            to="/register" 
            className="inline-block px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 scroll-animate"
            style={{ transitionDelay: '0.2s' }}
          >
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        {/* Top Gradient Bar */}
        <div className="h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        
        <div className="container mx-auto px-6 md:px-8 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
            {/* Fluento Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="w-6 h-6 text-purple-600" />
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Fluento
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                Master Indian languages with comprehensive AI-powered learning tools and structured courses.
              </p>
            </div>

            {/* Study Column */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Study</h4>
              <ul className="space-y-2.5">
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Scripts</span>
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Grammar</span>
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Vocabulary</span>
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Flashcards</span>
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Quizzes</span>
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">AI Chat</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* About Column */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">About</h4>
              <ul className="space-y-2.5 mb-4">
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Language Levels</span>
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="text-gray-600 hover:text-purple-600 transition-colors duration-200 text-sm flex items-center group">
                    <span className="group-hover:translate-x-1 transition-transform duration-200">Contact Us</span>
                  </Link>
                </li>
              </ul>
              <p className="text-gray-500 text-xs leading-relaxed">
                Structured learning paths for 10+ Indian languages with interactive exercises.
              </p>
            </div>

            {/* Connect Column */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Connect</h4>
              <div className="flex items-center space-x-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-purple-600 transition-all duration-200 hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-purple-600 transition-all duration-200 hover:scale-110"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:support@fluento.com" 
                  className="text-gray-600 hover:text-purple-600 transition-all duration-200 hover:scale-110"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <p className="text-gray-500 text-xs mt-4">
                Powered by Google Gemini AI
              </p>
            </div>
          </div>

          {/* Separator Line */}
          <div className="mt-8 pt-6 border-t border-gray-200"></div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <p className="text-gray-500 text-xs">
              © 2025 Fluento. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <Link to="/dashboard" className="hover:text-purple-600 transition-colors duration-200">Privacy Policy</Link>
              <span>•</span>
              <Link to="/dashboard" className="hover:text-purple-600 transition-colors duration-200">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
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
};

const FeatureCard = ({ icon, title, description, gradient, index }: { icon: React.ReactNode; title: string; description: string; gradient: string; index: number }) => (
  <div 
    className="group/feature scroll-animate bg-white border-2 border-purple-200 rounded-2xl p-6 md:p-8 hover:border-purple-400 transition-all duration-500 hover:scale-110 hover:-translate-y-2 shadow-lg hover:shadow-2xl hover:shadow-purple-500/30 relative overflow-hidden"
    style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
  >
    {/* Gradient overlay on hover */}
    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover/feature:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
    
    <div className="relative z-10">
      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${gradient} mb-4 group-hover/feature:scale-110 group-hover/feature:rotate-3 transition-all duration-500`}>
              {icon}
            </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover/feature:text-purple-700 transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 leading-relaxed group-hover/feature:text-gray-700 transition-colors duration-300">{description}</p>
      
      {/* Subtle shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/feature:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
            </div>
            </div>
);


const TestimonialCard = ({ name, role, location, rating, text, language, index }: { name: string; role: string; location: string; rating: number; text: string; language: string; index: number }) => (
  <div className="scroll-animate bg-white border-2 border-purple-200 rounded-2xl p-6 md:p-8 hover:border-purple-400 transition-all duration-300 shadow-lg hover:shadow-xl" style={{ transitionDelay: `${0.2 + index * 0.1}s` }}>
    <div className="flex items-center mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
      ))}
          </div>
    <p className="text-gray-700 mb-6 leading-relaxed italic">"{text}"</p>
    <div className="border-t border-purple-200 pt-4">
      <div className="font-bold text-gray-900">{name}</div>
      <div className="text-sm text-gray-600">{role} • {location}</div>
      <div className="mt-2 text-xs text-purple-600">Learning {language}</div>
      </div>
    </div>
  );

const StatCard = ({ number, label, icon, index }: { number: string; label: string; icon: React.ReactNode; index: number }) => (
  <div className="scroll-animate bg-white border-2 border-purple-200 rounded-xl p-6 text-center hover:border-purple-400 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl" style={{ transitionDelay: `${0.5 + index * 0.1}s` }}>
    <div className="flex justify-center mb-3 text-purple-600">
            {icon}
          </div>
    <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{number}</div>
    <div className="text-sm text-gray-600">{label}</div>
    </div>
  );

export default Landing;
