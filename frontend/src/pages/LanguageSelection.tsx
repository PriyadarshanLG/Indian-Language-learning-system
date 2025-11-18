import { Link } from 'react-router-dom';
import { useState } from 'react';

// Language data with professional metadata (2025 estimates)
const languages = [
  { 
    name: 'Hindi', 
    nativeName: 'हिन्दी',
    speakers: '609M+ speakers',
    difficulty: 'Intermediate',
    script: 'Devanagari',
    region: 'North & Central India',
    status: 'Official Language',
    family: 'Indo-Aryan',
    learningTime: '44 weeks',
    origin: 'Evolved from Sanskrit and Prakrit languages around the 7th century CE. Modern Standard Hindi developed during the 19th century, drawing from the Khariboli dialect of Delhi. It became an official language of India in 1950.'
  },
  { 
    name: 'Bengali', 
    nativeName: 'বাংলা',
    speakers: '284M+ speakers',
    difficulty: 'Intermediate',
    script: 'Bengali-Assamese',
    region: 'West Bengal, Bangladesh',
    status: 'Official Language',
    family: 'Indo-Aryan',
    learningTime: '44 weeks',
    origin: 'Emerged from Magadhi Prakrit and Pali around 1000-1200 CE in the Bengal region. It evolved through three distinct periods: Old Bengali (900-1400), Middle Bengali (1400-1800), and Modern Bengali (1800-present).'
  },
  { 
    name: 'Marathi', 
    nativeName: 'मराठी',
    speakers: '99M+ speakers',
    difficulty: 'Intermediate',
    script: 'Devanagari',
    region: 'Maharashtra, Goa',
    status: 'Regional Official',
    family: 'Indo-Aryan',
    learningTime: '44 weeks',
    origin: 'Descended from Maharashtri Prakrit around the 8th century CE. The earliest Marathi inscription dates to 739 CE. It flourished as a literary language during the Yadava dynasty (1187-1317) and the Maratha Empire.'
  },
  { 
    name: 'Telugu', 
    nativeName: 'తెలుగు',
    speakers: '96M+ speakers',
    difficulty: 'Advanced',
    script: 'Telugu',
    region: 'Andhra Pradesh, Telangana',
    status: 'Classical Language',
    family: 'Dravidian',
    learningTime: '88 weeks',
    origin: 'One of the oldest Dravidian languages, with inscriptions dating back to 575 CE. Telugu literature began flourishing in the 11th century. The language evolved from Proto-Dravidian and is known as the "Italian of the East" for its melodious nature.'
  },
  { 
    name: 'Tamil', 
    nativeName: 'தமிழ்',
    speakers: '86M+ speakers',
    difficulty: 'Advanced',
    script: 'Tamil',
    region: 'Tamil Nadu, Sri Lanka',
    status: 'Classical Language',
    family: 'Dravidian',
    learningTime: '88 weeks',
    origin: 'One of the longest-surviving classical languages in the world, with recorded history dating back over 2,000 years. Tamil Brahmi inscriptions from 500 BCE show its ancient roots. The Sangam literature (300 BCE - 300 CE) represents its classical period.'
  },
  { 
    name: 'Gujarati', 
    nativeName: 'ગુજરાતી',
    speakers: '62M+ speakers',
    difficulty: 'Intermediate',
    script: 'Gujarati',
    region: 'Gujarat, Mumbai',
    status: 'Regional Official',
    family: 'Indo-Aryan',
    learningTime: '44 weeks',
    origin: 'Evolved from Old Gujarati (1100-1500 CE), which descended from Sanskrit via Shauraseni Prakrit. The modern Gujarati script developed in the 16th century. It gained prominence during the Gujarat Sultanate and later periods.'
  },
  { 
    name: 'Urdu', 
    nativeName: 'اردو',
    speakers: '246M+ speakers',
    difficulty: 'Intermediate',
    script: 'Perso-Arabic',
    region: 'Pakistan, North India',
    status: 'Official Language',
    family: 'Indo-Aryan',
    learningTime: '44 weeks',
    origin: 'Developed in the 12th-13th century from the interaction between Persian, Arabic, and local Indian languages in the Delhi Sultanate. The word "Urdu" comes from Turkish, meaning "camp" or "army," reflecting its military camp origins.'
  },
  { 
    name: 'Kannada', 
    nativeName: 'ಕನ್ನಡ',
    speakers: '59M+ speakers',
    difficulty: 'Advanced',
    script: 'Kannada',
    region: 'Karnataka',
    status: 'Classical Language',
    family: 'Dravidian',
    learningTime: '88 weeks',
    origin: 'Ancient Dravidian language with literary tradition dating back to the 5th century CE. The Halmidi inscription (450 CE) is the earliest known Kannada text. Old Kannada flourished between 450-1200 CE, evolving into modern Kannada by the 16th century.'
  },
  { 
    name: 'Odia', 
    nativeName: 'ଓଡ଼ିଆ',
    speakers: '43M+ speakers',
    difficulty: 'Intermediate',
    script: 'Odia',
    region: 'Odisha',
    status: 'Classical Language',
    family: 'Indo-Aryan',
    learningTime: '44 weeks',
    origin: 'Emerged from Odra Prakrit around the 10th century CE. The earliest Odia inscription dates to 1051 CE. It developed a rich literary tradition with the Charyapada poetry and gained classical language status in 2014.'
  },
  { 
    name: 'Malayalam', 
    nativeName: 'മലയാളം',
    speakers: '36M+ speakers',
    difficulty: 'Advanced',
    script: 'Malayalam',
    region: 'Kerala, Lakshadweep',
    status: 'Classical Language',
    family: 'Dravidian',
    learningTime: '88 weeks',
    origin: 'Evolved from Tamil in the 9th-10th century CE as a distinct language. The earliest Malayalam inscription dates to 830 CE. It developed its unique identity through Sanskrit influence and local linguistic evolution in the Kerala region.'
  },
];

export default function LanguageSelection() {
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [infoModal, setInfoModal] = useState<typeof languages[0] | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-gradient-to-br from-cyan-300 to-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative z-10">
        {/* Header Section */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-lg">
          <div className="container mx-auto px-6 py-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 tracking-tight animate-fade-in">
                Select Your Language
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0, animation: 'fade-in 0.6s ease-out 0.2s forwards' }}>
                Choose from 10 major Indian languages and begin your comprehensive learning experience.
              </p>
            </div>
          </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-purple-100 p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group animate-scale-in">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">10</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Languages Available</div>
              <div className="mt-2 h-1 w-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-indigo-100 p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">1.62B+</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Combined Speakers</div>
              <div className="mt-2 h-1 w-16 mx-auto bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-cyan-100 p-6 text-center transform hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">9</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Writing Systems</div>
              <div className="mt-2 h-1 w-16 mx-auto bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </div>

          {/* Language Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {languages.map((lang, index) => (
              <Link
                key={lang.name}
                to={`/language/${lang.name}`}
                className="group"
                onMouseEnter={() => setSelectedLang(lang.name)}
                onMouseLeave={() => setSelectedLang(null)}
                style={{
                  animation: 'fadeInUp 0.6s ease-out forwards',
                  animationDelay: `${index * 0.08}s`,
                  opacity: 0
                }}
              >
                <div className={`
                  relative bg-white/95 backdrop-blur-sm rounded-2xl border-2 transition-all duration-500 overflow-hidden
                  ${selectedLang === lang.name 
                    ? 'border-purple-400 shadow-2xl shadow-purple-200 transform scale-105 -translate-y-2' 
                    : 'border-gray-200 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-100'
                  }
                  h-full flex flex-col
                  hover:rotate-1 group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-purple-50
                `}>
                  {/* Gradient Accent Bar */}
                  <div className={`h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 transform origin-left transition-transform duration-500 ${selectedLang === lang.name ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></div>
                  
                  {/* Decorative Corner Element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Header with Language Name */}
                  <div className="p-6 border-b border-gray-100/50 relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                        {lang.name}
                      </h3>
                      <svg 
                        className={`w-5 h-5 transition-all duration-500 ${
                          selectedLang === lang.name 
                            ? 'text-purple-600 transform translate-x-2 rotate-45' 
                            : 'text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1'
                        }`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="text-3xl font-semibold bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300 mb-2">
                      {lang.nativeName}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-grow flex flex-col justify-between relative z-10">
                    <div className="space-y-3">
                      <div className="flex items-center text-sm group/item transform transition-all duration-300 hover:translate-x-1">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center mr-3 group-hover/item:shadow-md transition-all duration-300">
                          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium group-hover/item:text-purple-700 transition-colors duration-300">{lang.speakers}</span>
                      </div>
                      
                      <div className="flex items-center text-sm group/item transform transition-all duration-300 hover:translate-x-1">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mr-3 group-hover/item:shadow-md transition-all duration-300">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium group-hover/item:text-blue-700 transition-colors duration-300">{lang.script} Script</span>
                      </div>
                      
                      <div className="flex items-center text-sm group/item transform transition-all duration-300 hover:translate-x-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 group-hover/item:shadow-md transition-all duration-300 ${
                          lang.difficulty === 'Advanced' 
                            ? 'bg-gradient-to-br from-amber-100 to-orange-100' 
                            : 'bg-gradient-to-br from-green-100 to-emerald-100'
                        }`}>
                          <svg className={`w-4 h-4 ${lang.difficulty === 'Advanced' ? 'text-amber-600' : 'text-green-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <span className={`font-semibold ${
                          lang.difficulty === 'Advanced' ? 'text-amber-600' : 'text-green-600'
                        }`}>
                          {lang.difficulty}
                        </span>
                      </div>
                    </div>

                    {/* More Info Button */}
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setInfoModal(lang);
                      }}
                      className="mt-4 inline-flex items-center justify-center px-3 py-2 text-xs font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 hover:text-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-md group/btn"
                    >
                      <svg className="w-4 h-4 mr-1.5 group-hover/btn:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      More Info
                    </button>
                  </div>

                  {/* Footer */}
                  <div className={`
                    px-6 py-4 border-t border-gray-100/50 transition-all duration-500 relative overflow-hidden
                    ${selectedLang === lang.name ? 'bg-gradient-to-r from-purple-50 to-pink-50' : 'bg-gray-50/50 group-hover:bg-gradient-to-r group-hover:from-purple-50 group-hover:to-pink-50'}
                  `}>
                    <div className="flex items-center justify-between text-sm font-semibold relative z-10">
                      <span className={`transition-colors duration-300 ${selectedLang === lang.name ? 'text-purple-700' : 'text-gray-700 group-hover:text-purple-700'}`}>
                        Begin Course
                      </span>
                      <svg className={`w-5 h-5 transition-all duration-500 ${selectedLang === lang.name ? 'text-purple-600 translate-x-2' : 'text-gray-500 group-hover:text-purple-600 group-hover:translate-x-1'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                    {/* Animated underline */}
                    <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ${selectedLang === lang.name ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Info Section */}
          <div className="mt-16 bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 rounded-2xl border border-purple-200/50 shadow-xl p-8 transform hover:scale-[1.01] transition-all duration-500 group/info backdrop-blur-sm">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4 transform group-hover/info:rotate-6 transition-transform duration-500">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
                  Professional Language Learning Platform
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Our structured curriculum is designed by linguistic experts to provide comprehensive language 
                education. Each course includes interactive lessons, cultural context, and practical applications 
                to ensure effective learning outcomes.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-start bg-white/60 rounded-xl p-4 transform hover:scale-105 hover:shadow-md transition-all duration-300 group/feature">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 group-hover/feature:rotate-12 transition-transform duration-300">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-800 font-medium group-hover/feature:text-green-700 transition-colors duration-300">Structured learning paths</span>
                </div>
                <div className="flex items-start bg-white/60 rounded-xl p-4 transform hover:scale-105 hover:shadow-md transition-all duration-300 group/feature">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 group-hover/feature:rotate-12 transition-transform duration-300">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-800 font-medium group-hover/feature:text-blue-700 transition-colors duration-300">Expert-designed curriculum</span>
                </div>
                <div className="flex items-start bg-white/60 rounded-xl p-4 transform hover:scale-105 hover:shadow-md transition-all duration-300 group/feature">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 group-hover/feature:rotate-12 transition-transform duration-300">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-800 font-medium group-hover/feature:text-purple-700 transition-colors duration-300">Progress tracking & analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </div>

      {/* Info Modal */}
      {infoModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div 
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{infoModal.name}</h2>
                <p className="text-xl text-gray-600 mt-1">{infoModal.nativeName}</p>
              </div>
              <button 
                onClick={() => setInfoModal(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Origin Section */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Origin & History
                </h3>
                <p className="text-gray-700 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">
                  {infoModal.origin}
                </p>
              </div>

              {/* Details Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">Region</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{infoModal.region}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">Speakers</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{infoModal.speakers}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">Writing System</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{infoModal.script} Script</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">Learning Time</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{infoModal.learningTime}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">Language Family</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{infoModal.family}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center mb-2">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">Official Status</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{infoModal.status}</p>
                </div>
              </div>

              {/* Start Learning Button */}
              <Link
                to={`/language/${infoModal.name}`}
                className="mt-6 w-full block text-center bg-slate-800 text-white py-3 rounded-lg font-semibold hover:bg-slate-700 transition-colors duration-200"
              >
                Start Learning {infoModal.name}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
