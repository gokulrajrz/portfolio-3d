import { CHAPTERS } from '@/config/chapters';
import type { ChapterConfig, ChapterId } from '@/types/universe';

export interface ChapterNarrativeMeta extends ChapterConfig {
  eyebrow: string;
  interactionHint: string;
}

const NARRATIVE_EXTRAS: Record<ChapterId, { eyebrow: string; interactionHint: string }> = {
  awakening: {
    eyebrow: 'Chapter 00 — The Awakening',
    interactionHint: 'Move pointer to interact with particles, scroll to explore, or skip intro.',
  },
  core: {
    eyebrow: 'Chapter 01 — The Engineering Core',
    interactionHint: 'Drag to orbit or click any exploded component to inspect capabilities.',
  },
  products: {
    eyebrow: 'Chapter 02 — The Product Universe',
    interactionHint: 'Select SkillPassport domain nodes or floating holographic panels to read case studies.',
  },
  architecture: {
    eyebrow: 'Chapter 03 — The Systems Universe',
    interactionHint: 'Click any architectural node to isolate its upstream and downstream connections.',
  },
  intelligence: {
    eyebrow: 'Chapter 04 — The Intelligence Lab',
    interactionHint: 'Architectural visualization of AI model routing, orchestration, and reliability.',
  },
  infrastructure: {
    eyebrow: 'Chapter 05 — The Infrastructure Tunnel',
    interactionHint: 'Scroll through the delivery tunnel or select any stage from Development to Production.',
  },
  evolution: {
    eyebrow: 'Chapter 06 — Evolution',
    interactionHint: 'Inspect the morphed geometric stages alongside Gokul Raj’s engineering timeline.',
  },
  connection: {
    eyebrow: 'Chapter 07 — The Connection',
    interactionHint: 'Explore projects, download résumé, connect on LinkedIn, or reach out directly.',
  },
};

export const CHAPTER_NARRATIVES: ChapterNarrativeMeta[] = CHAPTERS.map((chapter) => ({
  ...chapter,
  ...NARRATIVE_EXTRAS[chapter.id],
}));
