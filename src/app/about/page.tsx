import type { Metadata } from 'next';
import Link from 'next/link';
import { TIMELINE_ENTRIES } from '@/content/experience';
import { PROFILE } from '@/content/profile';

export const metadata: Metadata = {
  title: `About — ${PROFILE.name}`,
  description: `Engineering philosophy, verified experience areas, and career timeline for ${PROFILE.name}.`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-28 pb-20 md:px-8 space-y-12">
      <section className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Chapter 06 &amp; Identity — {PROFILE.name}
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
          {PROFILE.positioningLine}
        </h1>
        <p className="max-w-3xl text-lg text-[var(--text-secondary)]">
          {PROFILE.openingSupport}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/#chapter-06"
            className="rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-90"
          >
            View in 3D Evolution Chapter
          </Link>
          <a
            href={PROFILE.links.resumePath}
            download
            className="rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            Download Résumé
          </a>
        </div>
      </section>

      <section aria-labelledby="experience-areas-heading" className="space-y-4">
        <h2 id="experience-areas-heading" className="text-xl font-semibold text-[var(--text-primary)]">
          Verified Areas of Experience
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PROFILE.experienceAreas.map((area) => (
            <li
              key={area}
              className="glass-panel rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
            >
              {area}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="philosophy-heading" className="space-y-4">
        <h2 id="philosophy-heading" className="text-xl font-semibold text-[var(--text-primary)]">
          Engineering Philosophy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROFILE.philosophy.map((item) => (
            <article key={item.title} className="glass-panel rounded-2xl p-5 space-y-2">
              <h3 className="text-base font-semibold text-[var(--accent-primary)]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="timeline-heading" className="space-y-4">
        <h2 id="timeline-heading" className="text-xl font-semibold text-[var(--text-primary)]">
          Career Timeline
        </h2>
        <div className="space-y-4">
          {TIMELINE_ENTRIES.map((entry) => (
            <article key={entry.id} className="glass-panel rounded-2xl p-6 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--accent-primary)]">{entry.period}</span>
                <span className="font-mono text-xs text-[var(--text-secondary)]">{entry.focus}</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">{entry.title}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{entry.summary}</p>
              <ul className="list-disc pl-5 pt-1 space-y-1 text-sm text-[var(--text-secondary)]">
                {entry.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
