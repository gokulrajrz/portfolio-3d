import type { Metadata } from 'next';
import Link from 'next/link';
import { CASE_STUDIES, SKILLPASSPORT_DOMAIN_NODES } from '@/content/projects';
import { PROFILE } from '@/content/profile';
import { CaseStudyViewer } from '@/features/projects/CaseStudyViewer';

export const metadata: Metadata = {
  title: `Work & Case Studies — ${PROFILE.name}`,
  description:
    'Featured engineering case studies including SkillPassport (sanitized), Distributed Authentication, AI Infrastructure, and Cloud Engineering.',
};

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-28 pb-20 md:px-8 space-y-10">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Featured Engineering Work
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
          Product &amp; Systems Case Studies
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-secondary)]">
          Every project below is fully accessible directly here without completing any interactive 3D sequence.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/#chapter-02"
            className="rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-90"
          >
            Explore in 3D Product Universe
          </Link>
        </div>
      </header>

      <section aria-labelledby="skillpassport-map" className="glass-panel rounded-2xl p-6 space-y-4">
        <h2 id="skillpassport-map" className="text-lg font-semibold text-[var(--text-primary)]">
          SkillPassport Domain Ecosystem
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SKILLPASSPORT_DOMAIN_NODES.map((node) => (
            <div key={node.id} className="rounded-xl border border-[var(--border-subtle)] p-4 space-y-1">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                {node.label}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">{node.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-8">
        {CASE_STUDIES.map((study) => (
          <CaseStudyViewer key={study.slug} study={study} />
        ))}
      </div>
    </main>
  );
}
