export type ChapterId =
  | 'awakening'
  | 'core'
  | 'products'
  | 'architecture'
  | 'intelligence'
  | 'infrastructure'
  | 'evolution'
  | 'connection';

export type ChapterIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ViewportTier = 'desktop' | 'tablet' | 'mobile';

export type QualityTier = 'high' | 'medium' | 'low';

export interface Vector3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface ChapterCameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export interface ChapterConfig {
  id: ChapterId;
  index: ChapterIndex;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  anchor: string;
  modelPath: string;
  fallbackImage: string;
  camera: Record<ViewportTier, ChapterCameraPreset>;
}

export interface CoreComponentSpec {
  id: string;
  meshName: string;
  label: string;
  capability: string;
  description: string;
  technologies: string[];
  explodeOffset: [number, number, number];
}

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  pillar: string;
  confidentialityNote?: string;
  problem: string;
  context: string;
  role: string;
  engineeringApproach: string;
  architecture: string;
  technicalDecisions: string[];
  challenges: string[];
  verifiedOutcomes: string[];
  technologiesUsed: string[];
  relatedNodes?: string[];
}

export interface ProductDomainNode {
  id: string;
  label: 'Learners' | 'Skills' | 'Learning journeys' | 'Assessments' | 'Opportunities' | 'Product experiences';
  summary: string;
  connectedTo: string[];
  position: [number, number, number];
}

export interface SystemNodeSpec {
  id: string;
  layer:
    | 'Frontend'
    | 'APIs'
    | 'Authentication'
    | 'Backend services'
    | 'Databases'
    | 'Cloud infrastructure'
    | 'External integrations';
  label: string;
  summary: string;
  responsibilities: string[];
  reliabilityPatterns: string[];
  technologies: string[];
  connections: string[];
  position: [number, number, number];
}

export interface IntelligenceStageSpec {
  id: string;
  label: string;
  pattern: string;
  description: string;
  reliabilityControls: string[];
  position: [number, number, number];
}

export interface InfrastructureStageSpec {
  id: string;
  stageNumber: string;
  label: 'Development' | 'Build' | 'Testing' | 'Staging' | 'Production';
  summary: string;
  gates: string[];
  zOffset: number;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  focus: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}
