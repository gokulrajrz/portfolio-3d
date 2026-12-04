import type { Metadata } from 'next';
import Link from 'next/link';
import { FileDown, Mail, ExternalLink } from 'lucide-react';
import { PROFILE } from '@/content/profile';

export const metadata: Metadata = {
  title: `Contact — ${PROFILE.name}`,
  description: `Connect with ${PROFILE.name} — explore projects, download résumé, or reach out via LinkedIn and email.`,
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-28 pb-24 md:px-8 space-y-10">
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Chapter 07 — The Connection
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
          {PROFILE.closingStatement}
        </h1>
        <p className="text-base text-[var(--text-secondary)]">{PROFILE.availabilityNote}</p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/work"
          className="glass-panel rounded-2xl p-6 space-y-2 hover:border-[var(--accent-primary)] transition-colors"
        >
          <span className="font-mono text-xs text-[var(--accent-primary)]">01 / CASE STUDIES</span>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Explore Projects</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Review SkillPassport, Distributed Auth, AI Infrastructure, and Cloud Engineering studies.
          </p>
        </Link>

        <a
          href={PROFILE.links.resumePath}
          download
          className="glass-panel rounded-2xl p-6 space-y-2 hover:border-[var(--accent-primary)] transition-colors"
        >
          <span className="font-mono text-xs text-[var(--accent-primary)] inline-flex items-center gap-1.5">
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" /> 02 / RÉSUMÉ
          </span>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Download Résumé</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Direct download — never gated behind interactive sequences.
          </p>
        </a>

        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="glass-panel rounded-2xl p-6 space-y-2 hover:border-[var(--accent-primary)] transition-colors"
        >
          <span className="font-mono text-xs text-[var(--accent-primary)] inline-flex items-center gap-1.5">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> 03 / LINKEDIN
          </span>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">LinkedIn Profile</h2>
          <p className="text-sm text-[var(--text-secondary)]">{PROFILE.links.linkedin}</p>
        </a>

        <a
          href={PROFILE.links.email}
          className="glass-panel rounded-2xl p-6 space-y-2 hover:border-[var(--accent-primary)] transition-colors"
        >
          <span className="font-mono text-xs text-[var(--accent-primary)] inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" /> 04 / EMAIL
          </span>
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Direct Contact</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {PROFILE.links.email.replace('mailto:', '')}
          </p>
        </a>
      </section>
    </main>
  );
}
