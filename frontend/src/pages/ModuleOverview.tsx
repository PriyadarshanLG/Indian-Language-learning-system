// Language Learning Path - Modern, attractive UI with premium design
import { useMemo, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { progressApi } from '../lib/api';
import { languageData } from '../lib/languageData';

type ModuleMeta = {
  number: number;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  progress: number;
  gradient: string;
  iconBg: string;
};

// SVG Icon Components - Attractive, modern graphics with depth and visual appeal
const ScriptIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Alphabet letters with decorative background */}
    <rect x="3" y="5" width="8" height="12" rx="1.5" fill="currentColor" opacity="0.15"/>
    <rect x="13" y="5" width="8" height="12" rx="1.5" fill="currentColor" opacity="0.15"/>
    {/* Letter A */}
    <path d="M7 8L9 8L10 15H8.5L8 12H6L5.5 15H4L5 8H7Z" fill="currentColor" opacity="0.95"/>
    <path d="M6.5 10H7.5L7 11H6.5L6.5 10Z" fill="currentColor" opacity="0.95"/>
    {/* Letter B */}
    <path d="M14 8H17.5C18.3284 8 19 8.67157 19 9.5C19 10.3284 18.3284 11 17.5 11H15.5V12.5H17.5C18.3284 12.5 19 13.1716 19 14C19 14.8284 18.3284 15.5 17.5 15.5H14V8Z" fill="currentColor" opacity="0.95"/>
    <path d="M15.5 9.5H17.5C17.7761 9.5 18 9.72386 18 10C18 10.2761 17.7761 10.5 17.5 10.5H15.5V9.5Z" fill="currentColor" opacity="0.95"/>
    <path d="M15.5 13H17.5C17.7761 13 18 13.2239 18 13.5C18 13.7761 17.7761 14 17.5 14H15.5V13Z" fill="currentColor" opacity="0.95"/>
    {/* Decorative underline */}
    <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
  </svg>
);

const VocabularyIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Main speech bubble */}
    <ellipse cx="12" cy="12" rx="8" ry="7" fill="currentColor" opacity="0.2"/>
    <ellipse cx="12" cy="11.5" rx="7" ry="6.5" fill="currentColor" opacity="0.25"/>
    {/* Speech bubble tail */}
    <path d="M6 18L8 16L10 18L8 16L8 14L6 16V18Z" fill="currentColor" opacity="0.3"/>
    {/* Conversation lines */}
    <line x1="8" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
    <line x1="8" y1="13" x2="14" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
    {/* Small accent bubbles */}
    <circle cx="18" cy="6" r="2.5" fill="currentColor" opacity="0.6"/>
    <circle cx="18" cy="6" r="1.5" fill="currentColor" opacity="0.8"/>
    <circle cx="5" cy="19" r="1.5" fill="currentColor" opacity="0.5"/>
  </svg>
);

const GrammarIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Bottom book */}
    <rect x="4" y="6" width="16" height="14" rx="1.5" fill="currentColor" opacity="0.25"/>
    {/* Top book */}
    <rect x="5" y="4" width="16" height="14" rx="1.5" fill="currentColor" opacity="0.3"/>
    {/* Middle book */}
    <rect x="6" y="5" width="14" height="12" rx="1" fill="currentColor" opacity="0.35"/>
    {/* Book lines */}
    <line x1="8" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
    <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
    <line x1="8" y1="15" x2="13" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
    {/* Bookmark ribbon */}
    <path d="M19 6L21 8L19 10V6Z" fill="currentColor" opacity="0.8"/>
    <path d="M19 6L20 7L19 8V6Z" fill="currentColor" opacity="0.6"/>
  </svg>
);

const ReviewIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Trophy base */}
    <rect x="8" y="19" width="8" height="2" rx="1" fill="currentColor" opacity="0.8"/>
    <rect x="9" y="18" width="6" height="1" rx="0.5" fill="currentColor" opacity="0.6"/>
    {/* Trophy cup body */}
    <path d="M7 6C7 5.44772 7.44772 5 8 5H16C16.5523 5 17 5.44772 17 6V13C17 15.7614 14.7614 18 12 18C9.23858 18 7 15.7614 7 13V6Z" fill="currentColor" opacity="0.3"/>
    <path d="M8 6V13C8 15.2091 9.79086 17 12 17C14.2091 17 16 15.2091 16 13V6H8Z" fill="currentColor" opacity="0.4"/>
    {/* Trophy handles */}
    <path d="M6 8C6 7.44772 6.44772 7 7 7C7.55228 7 8 7.44772 8 8V10C8 10.5523 7.55228 11 7 11C6.44772 11 6 10.5523 6 10V8Z" fill="currentColor" opacity="0.25"/>
    <path d="M16 8C16 7.44772 16.4477 7 17 7C17.5523 7 18 7.44772 18 8V10C18 10.5523 17.5523 11 17 11C16.4477 11 16 10.5523 16 10V8Z" fill="currentColor" opacity="0.25"/>
    {/* Checkmark */}
    <path d="M9.5 9L11.5 11L14.5 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.95"/>
    {/* Star on top */}
    <path d="M12 4L12.8 6.4L15.4 6.4L13.2 8L14 10.4L12 9L10 10.4L10.8 8L8.6 6.4L11.2 6.4L12 4Z" fill="currentColor" opacity="0.8"/>
  </svg>
);

const BookIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left page */}
    <path d="M4 5C4 3.89543 4.89543 3 6 3H12V19H6C4.89543 19 4 18.1046 4 17V5Z" fill="currentColor" opacity="0.25"/>
    {/* Right page */}
    <path d="M12 3H18C19.1046 3 20 3.89543 20 5V17C20 18.1046 19.1046 19 18 19H12V3Z" fill="currentColor" opacity="0.3"/>
    {/* Book spine */}
    <rect x="6" y="3" width="12" height="16" rx="1" fill="currentColor" opacity="0.15"/>
    {/* Text lines */}
    <line x1="7" y1="7" x2="11" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    <line x1="7" y1="10" x2="11" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    <line x1="13" y1="7" x2="17" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    <line x1="13" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    <line x1="7" y1="13" x2="10" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    <line x1="14" y1="13" x2="17" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
    {/* Decorative dots */}
    <circle cx="8.5" cy="16" r="0.75" fill="currentColor" opacity="0.6"/>
    <circle cx="15.5" cy="16" r="0.75" fill="currentColor" opacity="0.6"/>
  </svg>
);

export default function ModuleOverview() {
  const { languageId } = useParams();
  const [moduleProgress, setModuleProgress] = useState<Record<number, number>>({});

  // Enhanced per-language theme with icon backgrounds
  const languageTheme = useMemo(() => {
    const key = String(languageId || '').toLowerCase();
    const themes: Record<string, { gradients: string[]; iconBgs: string[] }> = {
      hindi: {
        gradients: [
          'from-violet-500 via-purple-500 to-fuchsia-500',
          'from-teal-500 via-emerald-500 to-cyan-500',
          'from-amber-500 via-orange-500 to-pink-500',
          'from-sky-500 via-blue-500 to-indigo-600',
        ],
        iconBgs: [
          'from-violet-400 to-blue-500',
          'from-teal-400 to-emerald-500',
          'from-amber-400 to-orange-500',
          'from-sky-400 to-blue-600',
        ],
      },
      tamil: {
        gradients: [
          'from-rose-500 via-pink-500 to-fuchsia-500',
          'from-emerald-500 via-lime-500 to-green-500',
          'from-orange-500 via-red-500 to-rose-500',
          'from-indigo-500 via-violet-500 to-purple-600',
        ],
        iconBgs: [
          'from-rose-400 to-pink-500',
          'from-emerald-400 to-green-500',
          'from-orange-400 to-red-500',
          'from-indigo-400 to-purple-600',
        ],
      },
      kannada: {
        gradients: [
          'from-indigo-500 via-blue-500 to-cyan-500',
          'from-fuchsia-500 via-purple-500 to-violet-500',
          'from-lime-500 via-green-500 to-emerald-500',
          'from-amber-500 via-orange-500 to-red-500',
        ],
        iconBgs: [
          'from-indigo-400 to-blue-500',
          'from-fuchsia-400 to-purple-500',
          'from-lime-400 to-green-500',
          'from-amber-400 to-orange-500',
        ],
      },
    };
    return themes[key] || themes['hindi'];
  }, [languageId]);

  // Resolve canonical language key to read totals
  const resolvedKey = useMemo(() => {
    if (!languageId) return 'Hindi';
    const lc = String(languageId).toLowerCase();
    const entries = Object.keys(languageData).map((k) => {
      const lower = k.toLowerCase();
      const slug = lower.replace(/\s+/g, '-');
      return [lower, k, slug] as const;
    });
    for (const [lower, key, slug] of entries) {
      if (lc === lower || lc === slug) return key;
    }
    return 'Hindi';
  }, [languageId]);

  // Load progress initially and on page focus for near-real-time updates
  useEffect(() => {
    let mounted = true;
    const fetchProgress = async () => {
      try {
        const res = await progressApi.getProgress(resolvedKey);
        const progress = res.data?.progress;
        const mod1 = progress?.modules?.find((m: any) => m.moduleNumber === 1);
        const lessons: string[] = (mod1?.completedLessons || []).filter((id: string) => id.startsWith('script:'));
        const totalLetters = (languageData[resolvedKey]?.vowels?.length || 0) + (languageData[resolvedKey]?.consonants?.length || 0);
        const p1 = Math.min(100, Math.round((lessons.length / Math.max(1, totalLetters)) * 100));
        if (mounted) setModuleProgress({ 1: p1 });
      } catch {
        if (mounted) setModuleProgress({});
      }
    };
    fetchProgress();

    const onFocus = () => fetchProgress();
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      mounted = false;
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [resolvedKey]);

  // Define modules with enhanced styling
  const modules: ModuleMeta[] = useMemo(() => {
    const theme = languageTheme;
    return [
      {
        number: 1,
        title: 'Introduction & Script Learning',
        description:
          'Learn the alphabet, sounds and writing system to build a solid foundation.',
        Icon: ScriptIcon,
        progress: moduleProgress[1] ?? 0,
        gradient: theme.gradients[0],
        iconBg: theme.iconBgs[0],
      },
      {
        number: 2,
        title: 'Basic Sentences & Vocabulary',
        description:
          'Start speaking with everyday phrases, essential words and common patterns.',
        Icon: VocabularyIcon,
        progress: 0,
        gradient: theme.gradients[1],
        iconBg: theme.iconBgs[1],
      },
      {
        number: 3,
        title: 'Grammar Fundamentals',
        description:
          'Understand sentence structure, tenses and key grammar rules with examples.',
        Icon: GrammarIcon,
        progress: 0,
        gradient: theme.gradients[2],
        iconBg: theme.iconBgs[2],
      },
      {
        number: 4,
        title: 'Review & Practice',
        description:
          'Reinforce your learning with reviews, quizzes and practical activities.',
        Icon: ReviewIcon,
        progress: 0,
        gradient: theme.gradients[3],
        iconBg: theme.iconBgs[3],
      },
    ];
  }, [languageTheme, moduleProgress]);

  // Nicely formatted language heading
  const languageLabel = useMemo(() => {
    if (!languageId) return 'Language';
    const s = String(languageId).replace(/-/g, ' ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }, [languageId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50/40 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-gradient-to-br from-pink-400/20 to-fuchsia-400/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite_reverse]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-[float_12s_ease-in-out_infinite]" />
      </div>

      {/* Premium header section */}
      <header className="relative z-10">
        <div className="container mx-auto px-4 pt-12 pb-8 md:pt-16 md:pb-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-4 animate-[fadeInUp_0.6s_ease-out]">
              <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-6 shadow-lg shadow-indigo-500/30 animate-[bounce-subtle_3s_ease-in-out_infinite]">
                <BookIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent mb-4 leading-tight">
                {languageLabel} Learning Path
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Follow the guided path below. Start at Module 1 and progress at your pace.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Premium module cards */}
      <main className="relative z-10 container mx-auto px-4 pb-16 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-5 md:space-y-6">
            {modules.map((mod, idx) => {
              const progressWidth = `${Math.min(100, Math.max(0, mod.progress))}%`;
              const ctaLabel = mod.progress > 0 ? 'Continue' : 'Start';
              const isLocked = false; // Can be used to lock future modules
              
              return (
                <Link
                  key={mod.number}
                  to={`/language/${languageId}/module/${mod.number}`}
                  className={`group relative block bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl border border-gray-200/50 overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-indigo-300/50 animate-[slideIn_0.7s_ease-out_both] hover:border-indigo-300/50 ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                  aria-label={`Open Module ${mod.number}: ${mod.title}`}
                  style={{ animationDelay: `${idx * 120}ms` }}
                >
                  {/* Gradient accent bar */}
                  <div className={`h-2 bg-gradient-to-r ${mod.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2.5s_infinite] transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </div>

                  <div className="p-6 md:p-8 relative">
                    <div className="flex items-start gap-5 md:gap-6">
                      {/* Premium icon container */}
                      <div className="flex-shrink-0 relative">
                        <div className={`relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${mod.iconBg} shadow-lg shadow-indigo-500/20 flex items-center justify-center transform transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-indigo-500/30`}>
                          <mod.Icon 
                            className="w-8 h-8 md:w-10 md:h-10 text-white transform transition-transform duration-500 group-hover:scale-110"
                            aria-hidden
                          />
                          {/* Icon glow effect */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${mod.iconBg} opacity-0 group-hover:opacity-30 blur-xl rounded-2xl transition-opacity duration-500 -z-10`} />
                        </div>
                        {/* Module number badge */}
                        <div className="absolute -top-2 -right-2 w-7 h-7 md:w-8 md:h-8 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center shadow-md">
                          <span className="text-xs md:text-sm font-bold text-indigo-600">{mod.number}</span>
                        </div>
                      </div>

                      {/* Content section */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex-1">
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors duration-300">
                              {mod.title}
                            </h3>
                            <p className="text-sm md:text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                              {mod.description}
                            </p>
                          </div>
                          
                          {/* Premium CTA button */}
                          <div className="hidden sm:flex items-center">
                            <span className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${mod.gradient} text-white font-semibold text-sm shadow-md shadow-indigo-500/30 transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-indigo-500/40`}>
                              {ctaLabel}
                              <span className="inline-block transform transition-transform duration-300 group-hover:translate-x-1">
                                →
                              </span>
                            </span>
                          </div>
                        </div>

                        {/* Enhanced Progress section */}
                        <div className="mt-5 pt-4 border-t border-gray-100">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                              Progress
                            </span>
                            <span className="text-sm font-bold text-gray-700">
                              {mod.progress}%
                            </span>
                          </div>
                          <div className="h-3 bg-gray-100 rounded-full overflow-hidden relative shadow-inner">
                            {/* Progress fill with gradient */}
                            <div
                              className={`h-full bg-gradient-to-r ${mod.gradient} rounded-full transition-all duration-1000 ease-out group-hover:brightness-110 relative overflow-hidden shadow-sm`}
                              style={{ width: progressWidth }}
                            >
                              {/* Animated shimmer */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[shimmer_2s_infinite] transform translate-x-[-100%]" />
                            </div>
                            {/* Progress glow */}
                            <div 
                              className={`absolute inset-0 bg-gradient-to-r ${mod.gradient} opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-500 rounded-full`}
                              style={{ width: progressWidth }}
                            />
                          </div>
                        </div>

                        {/* Mobile CTA */}
                        <div className="sm:hidden mt-4">
                          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${mod.gradient} text-white font-medium text-sm shadow-md`}>
                            {ctaLabel}
                            <span>→</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover overlay effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${mod.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />
                  
                  {/* Click ripple effect */}
                  <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-indigo-500/0 group-active:bg-indigo-500/10 transition-colors duration-300 rounded-3xl" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
