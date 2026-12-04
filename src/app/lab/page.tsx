'use client';

import Link from 'next/link';
import { useState } from 'react';
import { INFRASTRUCTURE_STAGES, INTELLIGENCE_STAGES, SYSTEM_NODES } from '@/content/experience';

export default function LabPage() {
  const [selectedSystemId, setSelectedSystemId] = useState<string>('authentication');
  const selectedNode = SYSTEM_NODES.find((n) => n.id === selectedSystemId) ?? SYSTEM_NODES[0];

  return (
    <main className="mx-auto max-w-6xl px-4 pt-28 pb-20 md:px-8 space-y-12">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Chapters 03, 04 &amp; 05 — Systems, AI &amp; Delivery Lab
        </p>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
          Interactive Architecture &amp; AI Reliability Lab
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-secondary)]">
          Sanitized architectural representations of distributed systems, AI workflow orchestration, and staged delivery pipelines.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/#chapter-03"
            className="rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-90"
          >
            Open 3D Systems Universe
          </Link>
        </div>
      </header>

      <section aria-labelledby="systems-explorer-heading" className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="space-y-1">
          <h2 id="systems-explorer-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            Distributed Systems Explorer
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Select a component to highlight its boundaries, upstream/downstream connections, and reliability patterns.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="System architecture components">
          {SYSTEM_NODES.map((node) => {
            const active = node.id === selectedNode.id;
            const connected = selectedNode.connections.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSystemId(node.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-mono transition-all ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-slate-950 font-semibold'
                    : connected
                      ? 'border-[var(--accent-primary)]/60 bg-[var(--accent-glow)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)] opacity-70 hover:opacity-100'
                }`}
              >
                {node.layer}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 rounded-xl border border-[var(--border-subtle)] p-5">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              {selectedNode.layer}
            </span>
            <h3 className="text-xl font-semibold text-[var(--text-primary)]">{selectedNode.label}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{selectedNode.summary}</p>
            <div>
              <h4 className="font-mono text-xs uppercase text-[var(--text-secondary)] mb-1">
                Connected Components
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.connections.map((conn) => (
                  <button
                    key={conn}
                    type="button"
                    onClick={() => setSelectedSystemId(conn)}
                    className="rounded-md border border-[var(--border-subtle)] px-2 py-1 font-mono text-xs text-[var(--accent-primary)] hover:border-[var(--accent-primary)]"
                  >
                    → {conn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h4 className="font-mono text-xs uppercase text-[var(--text-secondary)] mb-1">
                Responsibilities
              </h4>
              <ul className="list-disc pl-4 space-y-1 text-sm text-[var(--text-secondary)]">
                {selectedNode.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase text-[var(--text-secondary)] mb-1">
                Reliability Patterns
              </h4>
              <ul className="flex flex-wrap gap-2">
                {selectedNode.reliabilityPatterns.map((p) => (
                  <li
                    key={p}
                    className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ai-lab-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="ai-lab-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            AI Engineering Visualization (Non-Simulated Architecture Patterns)
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Honest architectural representation of model routing, orchestration, and verification guardrails—not a simulated live LLM claim.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INTELLIGENCE_STAGES.map((stage) => (
            <article key={stage.id} className="glass-panel rounded-2xl p-5 space-y-2">
              <span className="font-mono text-xs text-[var(--accent-primary)]">{stage.pattern}</span>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{stage.label}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{stage.description}</p>
              <ul className="flex flex-wrap gap-2 pt-1">
                {stage.reliabilityControls.map((ctrl) => (
                  <li
                    key={ctrl}
                    className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {ctrl}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="pipeline-heading" className="space-y-4">
        <h2 id="pipeline-heading" className="text-xl font-semibold text-[var(--text-primary)]">
          Software Delivery Pipeline Stages
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {INFRASTRUCTURE_STAGES.map((stage) => (
            <article key={stage.id} className="glass-panel rounded-2xl p-4 space-y-2">
              <span className="font-mono text-xs text-[var(--accent-primary)]">
                Stage {stage.stageNumber}
              </span>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{stage.label}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{stage.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
