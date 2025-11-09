'use client';

import { useI18n } from './I18nProvider';

export default function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <div
      className="flex items-center gap-2 rounded-full border bg-white/60 dark:bg-white/10 px-1 py-1 backdrop-blur"
      style={{ borderColor: 'var(--border-soft)' }}
    >
      {(['fr', 'en'] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
            lang === code
              ? 'bg-primary text-white shadow-soft'
              : 'text-muted hover:text-softBlack dark:hover:text-white'
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
