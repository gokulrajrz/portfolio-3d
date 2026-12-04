'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { FileDown, Mail, ExternalLink, ArrowRight } from 'lucide-react';
import { UniverseControlsBar } from '@/components/navigation/UniverseControlsBar';
import { CHAPTER_NARRATIVES } from '@/content/chapters';
import {
  CORE_COMPONENTS,
  INFRASTRUCTURE_STAGES,
  INTELLIGENCE_STAGES,
  SYSTEM_NODES,
  TIMELINE_ENTRIES,
} from '@/content/experience';
import { PROFILE } from '@/content/profile';
import { CASE_STUDIES, SKILLPASSPORT_DOMAIN_NODES } from '@/content/projects';
import { UniverseShell } from '@/features/experience-3d/canvas/UniverseShell';
import { useUniverseState } from '@/hooks/useUniverseState';
import type { ChapterIndex } from '@/types/universe';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    setActiveChapter,
    setScrollProgress,
    goToChapter,
    skipIntro,
    selectedCorePartId,
    setSelectedCorePartId,
    selectedProductNodeId,
    setSelectedProductNodeId,
    selectedSystemNodeId,
    setSelectedSystemNodeId,
    selectedIntelligenceId,
    setSelectedIntelligenceId,
    selectedTunnelStageId,
    setSelectedTunnelStageId,
    setActiveCaseStudySlug,
  } = useUniverseState();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      CHAPTER_NARRATIVES.forEach((chapter) => {
        const section = document.getElementById(chapter.anchor);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveChapter(chapter.index as ChapterIndex),
          onEnterBack: () => setActiveChapter(chapter.index as ChapterIndex),
        });
      });
    }, container);

    return () => ctx.revert();
  }, [setActiveChapter, setScrollProgress]);

  const activeCorePart =
    CORE_COMPONENTS.find((p) => p.id === selectedCorePartId) ?? CORE_COMPONENTS[0];
  const activeProductNode =
    SKILLPASSPORT_DOMAIN_NODES.find((n) => n.id === selectedProductNodeId) ??
    SKILLPASSPORT_DOMAIN_NODES[0];
  const activeSystemNode =
    SYSTEM_NODES.find((n) => n.id === selectedSystemNodeId) ?? SYSTEM_NODES[2];
  const activeIntelligence =
    INTELLIGENCE_STAGES.find((s) => s.id === selectedIntelligenceId) ?? INTELLIGENCE_STAGES[1];
  const activeTunnelStage =
    INFRASTRUCTURE_STAGES.find((s) => s.id === selectedTunnelStageId) ?? INFRASTRUCTURE_STAGES[0];

  return (
    <>
      <UniverseShell />

      <main ref={containerRef} className="relative z-10 pb-36">
        {/* CHAPTER 00 — THE AWAKENING */}
        <section
          id={CHAPTER_NARRATIVES[0].anchor}
          aria-labelledby="ch00-title"
          className="min-h-screen flex items-center px-4 pt-24 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-2xl glass-panel rounded-3xl p-6 md:p-10 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                {CHAPTER_NARRATIVES[0].eyebrow}
              </p>
              <h1
                id="ch00-title"
                className="text-4xl md:text-6xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                {PROFILE.openingStatement}
              </h1>
              <p className="text-base md:text-xl leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.openingSupport}
              </p>
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                {PROFILE.positioningLine}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => goToChapter(1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90"
                >
                  <span>Explore the Core</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={skipIntro}
                  className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                >
                  Skip Intro
                </button>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {CHAPTER_NARRATIVES[0].interactionHint}
              </p>
            </div>
          </div>
        </section>

        {/* CHAPTER 01 — THE ENGINEERING CORE */}
        <section
          id={CHAPTER_NARRATIVES[1].anchor}
          aria-labelledby="ch01-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 glass-panel rounded-3xl p-6 md:p-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                {CHAPTER_NARRATIVES[1].eyebrow}
              </p>
              <h2 id="ch01-title" className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]">
                {CHAPTER_NARRATIVES[1].subtitle}
              </h2>
              <p className="text-sm md:text-base text-[var(--text-secondary)]">
                {CHAPTER_NARRATIVES[1].summary}
              </p>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Core engineering components">
                {CORE_COMPONENTS.map((part) => {
                  const selected = part.id === activeCorePart.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedCorePartId(part.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-slate-950 font-semibold'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {part.label}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] p-4 space-y-2">
                <p className="font-mono text-xs text-[var(--accent-primary)]">
                  {activeCorePart.capability}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">{activeCorePart.description}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {activeCorePart.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 02 — THE PRODUCT UNIVERSE */}
        <section
          id={CHAPTER_NARRATIVES[2].anchor}
          aria-labelledby="ch02-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl glass-panel rounded-3xl p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                  {CHAPTER_NARRATIVES[2].eyebrow}
                </p>
                <h2 id="ch02-title" className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]">
                  SkillPassport &amp; Product Ecosystem
                </h2>
                <p className="text-sm md:text-base text-[var(--text-secondary)]">
                  {CHAPTER_NARRATIVES[2].summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseStudySlug('skillpassport')}
                className="rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90"
              >
                Open SkillPassport Case Study
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {SKILLPASSPORT_DOMAIN_NODES.map((node) => {
                const selected = node.id === activeProductNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedProductNodeId(node.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-glow)]'
                        : 'border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/60'
                    }`}
                  >
                    <span className="block font-mono text-xs text-[var(--accent-primary)]">
                      {node.label}
                    </span>
                    <span className="mt-1 block text-[11px] text-[var(--text-secondary)] line-clamp-2">
                      {node.connectedTo.length} links
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-mono text-xs uppercase text-[var(--accent-primary)]">
                  Active Module: {activeProductNode.label}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{activeProductNode.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {CASE_STUDIES.map((cs) => (
                  <button
                    key={cs.slug}
                    type="button"
                    onClick={() => setActiveCaseStudySlug(cs.slug)}
                    className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    {cs.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 03 — THE SYSTEMS UNIVERSE */}
        <section
          id={CHAPTER_NARRATIVES[3].anchor}
          aria-labelledby="ch03-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl glass-panel rounded-3xl p-6 md:p-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              {CHAPTER_NARRATIVES[3].eyebrow}
            </p>
            <h2 id="ch03-title" className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]">
              {CHAPTER_NARRATIVES[3].subtitle}
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)]">
              {CHAPTER_NARRATIVES[3].summary}
            </p>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Systems universe nodes">
              {SYSTEM_NODES.map((node) => {
                const isSelected = node.id === activeSystemNode.id;
                const isConnected = activeSystemNode.connections.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedSystemNodeId(node.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-mono transition-all ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-slate-950 font-semibold'
                        : isConnected
                          ? 'border-[var(--accent-primary)]/60 bg-[var(--accent-glow)] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] opacity-65 hover:opacity-100'
                    }`}
                  >
                    {node.layer}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl border border-[var(--border-subtle)] p-5">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {activeSystemNode.label}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{activeSystemNode.summary}</p>
                <p className="font-mono text-xs text-[var(--accent-primary)]">
                  Connected: {activeSystemNode.connections.join(' • ')}
                </p>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-secondary)]">
                {activeSystemNode.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CHAPTER 04 — THE INTELLIGENCE LAB */}
        <section
          id={CHAPTER_NARRATIVES[4].anchor}
          aria-labelledby="ch04-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl glass-panel rounded-3xl p-6 md:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                {CHAPTER_NARRATIVES[4].eyebrow}
              </p>
              <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                Architectural Visualization (Non-Simulated)
              </span>
            </div>
            <h2 id="ch04-title" className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]">
              {CHAPTER_NARRATIVES[4].subtitle}
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)]">
              {CHAPTER_NARRATIVES[4].summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {INTELLIGENCE_STAGES.map((stage) => {
                const selected = stage.id === activeIntelligence.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedIntelligenceId(stage.id)}
                    className={`rounded-2xl border p-4 text-left space-y-1.5 transition-colors ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-glow)]'
                        : 'border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/60'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                      {stage.pattern}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{stage.label}</h3>
                    <p className="text-xs text-[var(--text-secondary)]">{stage.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* CHAPTER 05 — THE INFRASTRUCTURE TUNNEL */}
        <section
          id={CHAPTER_NARRATIVES[5].anchor}
          aria-labelledby="ch05-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl glass-panel rounded-3xl p-6 md:p-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              {CHAPTER_NARRATIVES[5].eyebrow}
            </p>
            <h2 id="ch05-title" className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]">
              {CHAPTER_NARRATIVES[5].subtitle}
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)]">
              {CHAPTER_NARRATIVES[5].summary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {INFRASTRUCTURE_STAGES.map((stage) => {
                const selected = stage.id === activeTunnelStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedTunnelStageId(stage.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-slate-950'
                        : 'border-[var(--border-subtle)] hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    <span className="block font-mono text-[11px] opacity-80">
                      Stage {stage.stageNumber}
                    </span>
                    <span className="block text-sm font-semibold">{stage.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] p-4 space-y-2">
              <h3 className="font-mono text-xs uppercase text-[var(--accent-primary)]">
                Stage {activeTunnelStage.stageNumber} — {activeTunnelStage.label}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">{activeTunnelStage.summary}</p>
              <div className="flex flex-wrap gap-2">
                {activeTunnelStage.gates.map((gate) => (
                  <span
                    key={gate}
                    className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {gate}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 06 — EVOLUTION */}
        <section
          id={CHAPTER_NARRATIVES[6].anchor}
          aria-labelledby="ch06-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-6xl glass-panel rounded-3xl p-6 md:p-8 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              {CHAPTER_NARRATIVES[6].eyebrow}
            </p>
            <h2 id="ch06-title" className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)]">
              {CHAPTER_NARRATIVES[6].subtitle}
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)]">
              {CHAPTER_NARRATIVES[6].summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TIMELINE_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-[var(--border-subtle)] p-4 space-y-2"
                >
                  <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                    {entry.period}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">{entry.title}</h3>
                  <p className="text-xs font-mono text-[var(--text-secondary)]">{entry.focus}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{entry.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 07 — THE CONNECTION */}
        <section
          id={CHAPTER_NARRATIVES[7].anchor}
          aria-labelledby="ch07-title"
          className="min-h-screen flex items-center px-4 py-20 md:px-10"
        >
          <div className="mx-auto w-full max-w-4xl glass-panel rounded-3xl p-8 md:p-12 text-center space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              {CHAPTER_NARRATIVES[7].eyebrow}
            </p>
            <h2
              id="ch07-title"
              className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {PROFILE.closingStatement}
            </h2>
            <p className="mx-auto max-w-2xl text-base text-[var(--text-secondary)]">
              {CHAPTER_NARRATIVES[7].summary}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/work"
                className="rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-slate-950 hover:opacity-90"
              >
                Explore Projects
              </Link>
              <a
                href={PROFILE.links.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <FileDown className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Download Résumé</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <UniverseControlsBar />
    </>
  );
}
