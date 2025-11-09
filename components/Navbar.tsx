'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import { useI18n } from './I18nProvider';

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang } = useI18n();
  const isFr = lang === 'fr';

  const navItems = [
    { href: '/trim-silence', label: isFr ? 'Coupe silence' : 'Trim Silence' },
    { href: '/audio-cutter', label: isFr ? 'Audio cutter' : 'Audio Cutter' },
    { href: '/amplify-audio', label: isFr ? 'Amplifier' : 'Amplify' },
    { href: '/normalize-audio', label: isFr ? 'Normaliser' : 'Normalize' },
    { href: '/boost-volume', label: isFr ? 'Booster' : 'Boost' },
    { href: '/remove-background-noise', label: isFr ? 'Anti-bruit' : 'Remove Noise' },
  ];

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header className="w-full py-4 px-4 md:px-8 flex items-center justify-between">
      <Link href="/" className="text-xl font-semibold tracking-tight flex items-center gap-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-glow">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 12c4-6 12-6 16 0" strokeLinecap="round" />
            <path d="M4 12c4 6 12 6 16 0" strokeLinecap="round" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        </span>
        Audio Booster
      </Link>
      <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-primary transition">
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden h-10 w-10 rounded-full border bg-white/70 dark:bg-white/10 backdrop-blur-xl flex items-center justify-center shadow-soft hover:shadow-glow transition"
          style={{ borderColor: 'var(--border-soft)' }}
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
        <LanguageToggle />
        <button
          onClick={toggleTheme}
          className="h-10 w-10 rounded-full border bg-white/70 dark:bg-white/10 backdrop-blur-xl flex items-center justify-center shadow-soft hover:shadow-glow transition"
          style={{ borderColor: 'var(--border-soft)' }}
          aria-label="Toggle theme"
        >
          {mounted && resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
      <div
        className={`lg:hidden fixed top-16 left-0 right-0 z-40 px-4 transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="rounded-2xl border bg-white shadow-xl dark:bg-[#111523] dark:border-white/10 p-5 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block text-base font-medium text-gray-900 dark:text-white"
              onClick={closeMobileMenu}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#tools-list"
            className="block text-base font-semibold text-primary"
            onClick={closeMobileMenu}
          >
            {isFr ? 'Tous les outils' : 'All tools'}
          </Link>
        </div>
      </div>
    </header>
  );
}
