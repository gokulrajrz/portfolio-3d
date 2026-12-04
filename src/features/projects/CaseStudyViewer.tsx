import type { CaseStudy } from '@/types/universe';

export function CaseStudyViewer({ study }: { study: CaseStudy }) {
  const sections: { number: string; title: string; body: string | string[] }[] = [
    { number: '01', title: 'Problem', body: study.problem },
    { number: '02', title: 'Context', body: study.context },
    { number: '03', title: 'My role', body: study.role },
    { number: '04', title: 'Engineering approach', body: study.engineeringApproach },
    { number: '05', title: 'Architecture', body: study.architecture },
    { number: '06', title: 'Technical decisions', body: study.technicalDecisions },
    { number: '07', title: 'Challenges', body: study.challenges },
    { number: '08', title: 'Verified outcomes', body: study.verifiedOutcomes },
    { number: '09', title: 'Technologies used', body: study.technologiesUsed },
  ];

  return (
    <article
      aria-labelledby={`case-study-${study.slug}`}
      className="glass-panel rounded-2xl p-6 md:p-8 space-y-6"
    >
      <header className="space-y-2 border-b border-[var(--border-subtle)] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
            {study.pillar}
          </span>
          {study.confidentialityNote && (
            <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
              Sanitized Architecture Overview
            </span>
          )}
        </div>
        <h2
          id={`case-study-${study.slug}`}
          className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          {study.title}
        </h2>
        <p className="text-base text-[var(--text-secondary)]">{study.tagline}</p>
        {study.confidentialityNote && (
          <p className="text-xs text-[var(--text-secondary)] italic">{study.confidentialityNote}</p>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sections.map((section) => (
          <section
            key={section.number}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-universe)]/50 p-4 space-y-2"
          >
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              <span>{section.number}</span>
              <span>{section.title}</span>
            </h3>
            {Array.isArray(section.body) ? (
              section.number === '09' ? (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {section.body.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="list-disc pl-4 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {section.body.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )
            ) : (
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{section.body}</p>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
