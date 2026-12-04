'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Monitor, Moon, Sun, FileDown } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { PROFILE } from '@/content/profile';

const NAV_LINKS = [
  { href: '/', label: 'Universe' },
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/lab', label: 'Lab' },
  { href: '/contact', label: 'Contact' },
];

const emptySubscribe = () => () => {};

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const cycleTheme = () => {
    if (!mounted) return;
    if (theme === 'dark') setTheme('light');
    else if (theme === 'light') setTheme('system');
    else setTheme('dark');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 py-3 md:px-8">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--bg-surface-strong)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--text-primary)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl glass-panel px-4 py-2.5 shadow-sm">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-primary)]"
          />
          <span>{PROFILE.name}</span>
          <span className="hidden lg:inline font-mono text-[11px] font-normal text-[var(--text-secondary)]">
            / Engineering Universe
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 md:gap-2">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-xs md:text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent-glow)] text-[var(--accent-primary)] border border-[var(--border-subtle)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.links.resumePath}
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
          >
            <FileDown className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Résumé</span>
          </a>

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={
              mounted ? `Switch theme (current: ${theme ?? 'system'})` : 'Switch color theme'
            }
            title={mounted ? `Theme: ${theme ?? 'system'}` : 'Theme'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
          >
            {mounted && theme === 'light' ? (
              <Sun className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            ) : mounted && theme === 'dark' ? (
              <Moon className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            ) : (
              <Monitor className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            )}
            <span className="hidden md:inline uppercase">{mounted ? (theme ?? 'sys') : 'theme'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
