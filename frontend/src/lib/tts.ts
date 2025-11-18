// Shared Text-to-Speech utilities used across pages

export const languageToLocale: Record<string, string> = {
  Hindi: 'hi-IN',
  Kannada: 'kn-IN',
  Marathi: 'mr-IN',
  Tamil: 'ta-IN',
  Telugu: 'te-IN',
  Bengali: 'bn-IN',
  Malayalam: 'ml-IN',
  Gujarati: 'gu-IN',
  Urdu: 'ur-IN',
  Odia: 'or-IN',
};

export function getLocaleForLanguage(languageOrLocale: string): string {
  if (!languageOrLocale) return 'en-IN';
  // If looks like a locale (contains '-') return as-is
  if (languageOrLocale.includes('-')) return languageOrLocale;
  return languageToLocale[languageOrLocale] || 'en-IN';
}

type SpeakOptions = {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (e: any) => void;
};

export function speakText(
  text: string,
  languageOrLocale: string,
  opts: SpeakOptions = {}
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (!text || !text.trim()) return;

  const locale = getLocaleForLanguage(languageOrLocale);
  const voices = window.speechSynthesis.getVoices();
  const langCode = locale.split('-')[0];

  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  const voice =
    voices.find(v => v.lang === locale && (v as any).localService)
    || voices.find(v => v.lang === locale)
    || voices.find(v => v.lang?.startsWith(langCode + '-') && (v as any).localService)
    || voices.find(v => v.lang?.startsWith(langCode + '-'))
    || voices.find(v => v.lang === langCode && (v as any).localService)
    || voices.find(v => v.lang === langCode)
    || voices.find(v => v.default)
    || voices[0];

  if (voice) utter.voice = voice as SpeechSynthesisVoice;
  utter.lang = locale;
  utter.rate = opts.rate ?? 0.95;
  utter.pitch = opts.pitch ?? 1.0;
  if (opts.onStart) utter.onstart = opts.onStart;
  if (opts.onEnd) utter.onend = opts.onEnd;
  if (opts.onError) utter.onerror = opts.onError;

  window.speechSynthesis.speak(utter);
}




