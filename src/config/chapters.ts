import type { ChapterConfig, ChapterId } from '@/types/universe';

export const CHAPTERS: ChapterConfig[] = [
  {
    id: 'awakening',
    index: 0,
    code: '00',
    title: 'THE AWAKENING',
    subtitle: "Engineering what's next.",
    summary: 'I build intelligent products, scalable systems and meaningful digital experiences.',
    anchor: 'chapter-00',
    modelPath: '/models/engineering-core.glb',
    fallbackImage: '/fallbacks/chapter-00-awakening.svg',
    camera: {
      desktop: { position: [0, 0.6, 8.2], target: [0, 0, 0], fov: 42 },
      tablet: { position: [0, 0.7, 9.2], target: [0, 0, 0], fov: 46 },
      mobile: { position: [0, 1.4, 10.6], target: [0, -0.5, 0], fov: 50 },
    },
  },
  {
    id: 'core',
    index: 1,
    code: '01',
    title: 'THE ENGINEERING CORE',
    subtitle: 'Anatomy of engineered capability',
    summary:
      'Outer housing, internal mechanisms, and energy conduits separate into independently inspectable capabilities.',
    anchor: 'chapter-01',
    modelPath: '/models/engineering-core.glb',
    fallbackImage: '/fallbacks/chapter-01-core.svg',
    camera: {
      desktop: { position: [3.8, 2.0, 6.2], target: [0, 0, 0], fov: 40 },
      tablet: { position: [3.2, 2.2, 7.2], target: [0, 0, 0], fov: 44 },
      mobile: { position: [0, 2.8, 9.4], target: [0, -0.4, 0], fov: 50 },
    },
  },
  {
    id: 'products',
    index: 2,
    code: '02',
    title: 'THE PRODUCT UNIVERSE',
    subtitle: 'Connected digital product ecosystems',
    summary:
      'Featuring SkillPassport — mapping learners, skills, learning journeys, assessments, opportunities, and product experiences.',
    anchor: 'chapter-02',
    modelPath: '/models/product-universe.glb',
    fallbackImage: '/fallbacks/chapter-02-products.svg',
    camera: {
      desktop: { position: [-2.6, 1.6, 8.6], target: [0, 0.2, 0], fov: 44 },
      tablet: { position: [-1.8, 1.8, 9.8], target: [0, 0.1, 0], fov: 48 },
      mobile: { position: [0, 2.2, 11.8], target: [0, -0.5, 0], fov: 52 },
    },
  },
  {
    id: 'architecture',
    index: 3,
    code: '03',
    title: 'THE SYSTEMS UNIVERSE',
    subtitle: 'Distributed architecture explorer',
    summary:
      'Explore sanitized production topologies across frontend, APIs, distributed authentication, services, databases, cloud, and integrations.',
    anchor: 'chapter-03',
    modelPath: '/models/architecture-universe.glb',
    fallbackImage: '/fallbacks/chapter-03-architecture.svg',
    camera: {
      desktop: { position: [0.4, 3.2, 10.2], target: [0, 0, 0], fov: 45 },
      tablet: { position: [0.2, 3.6, 11.4], target: [0, 0, 0], fov: 48 },
      mobile: { position: [0, 4.4, 13.5], target: [0, -0.6, 0], fov: 54 },
    },
  },
  {
    id: 'intelligence',
    index: 4,
    code: '04',
    title: 'THE INTELLIGENCE LAB',
    subtitle: 'AI orchestration, routing & reliability',
    summary:
      'Architectural visualization of model routing, structured workflows, evaluation gates, and fallback reliability.',
    anchor: 'chapter-04',
    modelPath: '/models/intelligence-lab.glb',
    fallbackImage: '/fallbacks/chapter-04-intelligence.svg',
    camera: {
      desktop: { position: [2.8, 1.2, 7.8], target: [0, 0.1, 0], fov: 42 },
      tablet: { position: [2.0, 1.6, 9.0], target: [0, 0.1, 0], fov: 46 },
      mobile: { position: [0, 2.2, 11.2], target: [0, -0.4, 0], fov: 52 },
    },
  },
  {
    id: 'infrastructure',
    index: 5,
    code: '05',
    title: 'THE INFRASTRUCTURE TUNNEL',
    subtitle: 'Development → Build → Testing → Staging → Production',
    summary:
      'Travel through automated software delivery stages, environment gates, and resilient cloud pipelines.',
    anchor: 'chapter-05',
    modelPath: '/models/infrastructure-tunnel.glb',
    fallbackImage: '/fallbacks/chapter-05-infrastructure.svg',
    camera: {
      desktop: { position: [0, 0.4, 14.0], target: [0, 0.2, -16], fov: 52 },
      tablet: { position: [0, 0.6, 14.5], target: [0, 0.2, -16], fov: 54 },
      mobile: { position: [0, 0.9, 15.0], target: [0, -0.2, -16], fov: 58 },
    },
  },
  {
    id: 'evolution',
    index: 6,
    code: '06',
    title: 'EVOLUTION',
    subtitle: 'Continuous transformation & engineering journey',
    summary:
      'Infrastructure morphs into new geometric forms alongside Gokul Raj’s engineering philosophy, leadership, and timeline.',
    anchor: 'chapter-06',
    modelPath: '/models/morphing-geometry.glb',
    fallbackImage: '/fallbacks/chapter-06-evolution.svg',
    camera: {
      desktop: { position: [-2.4, 1.5, 7.4], target: [0, 0.2, 0], fov: 42 },
      tablet: { position: [-1.5, 1.8, 8.6], target: [0, 0.1, 0], fov: 46 },
      mobile: { position: [0, 2.0, 10.4], target: [0, -0.4, 0], fov: 52 },
    },
  },
  {
    id: 'connection',
    index: 7,
    code: '07',
    title: 'THE CONNECTION',
    subtitle: 'Complexity is inevitable. Clarity is engineered.',
    summary:
      'Components re-converge into the unified core. Explore case studies, download résumé, or start a conversation.',
    anchor: 'chapter-07',
    modelPath: '/models/engineering-core.glb',
    fallbackImage: '/fallbacks/chapter-07-connection.svg',
    camera: {
      desktop: { position: [0, 0.5, 6.8], target: [0, 0, 0], fov: 38 },
      tablet: { position: [0, 0.8, 7.8], target: [0, 0, 0], fov: 42 },
      mobile: { position: [0, 1.3, 9.4], target: [0, -0.4, 0], fov: 48 },
    },
  },
];

export const CHAPTER_BY_ID: Record<ChapterId, ChapterConfig> = Object.fromEntries(
  CHAPTERS.map((chapter) => [chapter.id, chapter]),
) as Record<ChapterId, ChapterConfig>;
