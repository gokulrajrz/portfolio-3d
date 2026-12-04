import type {
  CoreComponentSpec,
  InfrastructureStageSpec,
  IntelligenceStageSpec,
  SystemNodeSpec,
  TimelineEntry,
} from '@/types/universe';

export const CORE_COMPONENTS: CoreComponentSpec[] = [
  {
    id: 'core-outer-shell',
    meshName: 'Core_OuterShell',
    label: 'Product Engineering Shell',
    capability: 'Product Engineering & Frontend Systems',
    description:
      'High-craft React & JavaScript interfaces shaping complex workflows into intuitive user-facing digital products.',
    technologies: ['Product engineering', 'React and JavaScript', 'Full-stack development'],
    explodeOffset: [0, 1.35, 0],
  },
  {
    id: 'core-api-ring',
    meshName: 'Core_APIRing',
    label: 'API & Service Ring',
    capability: 'REST API & Distributed Systems',
    description:
      'Explicit contracts, service boundaries, and resilient communication layers connecting product surfaces to domain logic.',
    technologies: ['REST API development', 'Distributed systems', 'Debugging and testing'],
    explodeOffset: [1.45, 0.35, 0.35],
  },
  {
    id: 'core-security-lock',
    meshName: 'Core_SecurityCore',
    label: 'Authentication & Security Lock',
    capability: 'Authentication, Session & RBAC Architecture',
    description:
      'Multi-role access control, secure session lifecycle management, and principled authorization boundaries.',
    technologies: ['Authentication and security', 'Distributed systems'],
    explodeOffset: [-1.45, 0.35, -0.35],
  },
  {
    id: 'core-data-vault',
    meshName: 'Core_DataVault',
    label: 'Database & Persistence Vault',
    capability: 'Database Architecture',
    description:
      'Normalized domain modeling, relational integrity, and query structures designed for clarity and scale.',
    technologies: ['Database architecture', 'Technical planning'],
    explodeOffset: [0, -1.35, 0.4],
  },
  {
    id: 'core-energy-conduits',
    meshName: 'Core_EnergyConduits',
    label: 'AI & Cloud Conduits',
    capability: 'AI Integrations & Cloud Infrastructure',
    description:
      'Orchestrated AI workflows, model routing, automated pipelines, and production cloud coordination.',
    technologies: ['AI integrations', 'Cloud infrastructure', 'Deployment and engineering coordination'],
    explodeOffset: [0.85, -0.55, -1.2],
  },
];

export const SYSTEM_NODES: SystemNodeSpec[] = [
  {
    id: 'frontend',
    layer: 'Frontend',
    label: 'Frontend Applications',
    summary: 'Responsive React/JavaScript interfaces with predictable state, accessibility, and resilient error boundaries.',
    responsibilities: [
      'Component architecture and client state orchestration',
      'Accessible, responsive interaction patterns',
      'Optimistic feedback with strict server-state reconciliation',
    ],
    reliabilityPatterns: ['Graceful loading/error states', 'Strict TypeScript contracts'],
    technologies: ['React', 'JavaScript / TypeScript', 'Next.js'],
    connections: ['apis', 'authentication'],
    position: [-3.4, 1.4, 1.2],
  },
  {
    id: 'apis',
    layer: 'APIs',
    label: 'REST API Gateway',
    summary: 'Contract-driven REST endpoints handling schema validation, rate limits, and clean domain routing.',
    responsibilities: [
      'Request validation and versioned API contracts',
      'Consistent error envelopes and pagination semantics',
      'Gateway routing to specialized backend services',
    ],
    reliabilityPatterns: ['Input schema validation', 'Idempotency & bounded timeouts'],
    technologies: ['REST APIs', 'OpenAPI Contracts', 'Gateway Middleware'],
    connections: ['frontend', 'authentication', 'backend-services'],
    position: [-1.1, 1.8, 0.2],
  },
  {
    id: 'authentication',
    layer: 'Authentication',
    label: 'Distributed Auth & RBAC',
    summary: 'Session management, identity verification, and multi-role access control across services.',
    responsibilities: [
      'Token & session issuance and verification',
      'Multi-role permission enforcement (RBAC)',
      'Tenant/role isolation across API boundaries',
    ],
    reliabilityPatterns: ['Least-privilege claims', 'Centralized policy verification'],
    technologies: ['Authentication & Security', 'Session Management', 'RBAC'],
    connections: ['frontend', 'apis', 'backend-services'],
    position: [-1.6, -0.9, 1.4],
  },
  {
    id: 'backend-services',
    layer: 'Backend services',
    label: 'Modular Backend Services',
    summary: 'Domain services encapsulating core business workflows, orchestration, and asynchronous processing.',
    responsibilities: [
      'Domain logic isolation and transactional boundaries',
      'Workflow orchestration and background coordination',
      'AI pipeline invocation and deterministic validation',
    ],
    reliabilityPatterns: ['Retry with backoff', 'Explicit domain boundaries'],
    technologies: ['Distributed Systems', 'Service Orchestration', 'Testing'],
    connections: ['apis', 'authentication', 'databases', 'external-integrations'],
    position: [1.0, 0.5, 0.0],
  },
  {
    id: 'databases',
    layer: 'Databases',
    label: 'Database Architecture',
    summary: 'Structured relational persistence, indexing strategy, and migration-safe schema evolution.',
    responsibilities: [
      'Entity relationship modeling and referential integrity',
      'Query optimization and access-pattern indexing',
      'Safe schema migrations across staged environments',
    ],
    reliabilityPatterns: ['Transactional consistency', 'Indexed read paths'],
    technologies: ['Database Architecture', 'SQL / Relational Modeling'],
    connections: ['backend-services', 'cloud-infrastructure'],
    position: [1.5, -1.6, 0.9],
  },
  {
    id: 'cloud-infrastructure',
    layer: 'Cloud infrastructure',
    label: 'Cloud & Platform Layer',
    summary: 'Environment isolation, automated CI/CD delivery, observability, and edge-first static hosting.',
    responsibilities: [
      'Multi-environment configuration and secret separation',
      'Automated build, test, and deployment pipelines',
      'Edge delivery and runtime observability',
    ],
    reliabilityPatterns: ['Staged promotion gates', 'Immutable static assets'],
    technologies: ['Cloud Infrastructure', 'Deployment Automation', 'Cloudflare'],
    connections: ['databases', 'backend-services', 'external-integrations'],
    position: [3.3, -0.5, -0.8],
  },
  {
    id: 'external-integrations',
    layer: 'External integrations',
    label: 'External & AI Integrations',
    summary: 'Model providers, third-party APIs, and webhook consumers wrapped behind anti-corruption adapters.',
    responsibilities: [
      'Adapter boundaries isolating external API changes',
      'Multi-model AI routing and structured response parsing',
      'Webhook verification and idempotent ingestion',
    ],
    reliabilityPatterns: ['Circuit breaking & fallbacks', 'Strict output validation'],
    technologies: ['AI Integrations', 'Model Routing', 'Webhook Adapters'],
    connections: ['backend-services', 'cloud-infrastructure'],
    position: [3.2, 1.7, -0.4],
  },
];

export const INTELLIGENCE_STAGES: IntelligenceStageSpec[] = [
  {
    id: 'ingress',
    label: 'Context & Contract Assembly',
    pattern: 'Structured Input Shaping',
    description:
      'Normalizes user/domain context into typed prompt contracts and enforces PII/scope boundaries before model invocation.',
    reliabilityControls: ['Typed schema validation', 'Context length budgeting'],
    position: [-2.6, 0.8, 0.5],
  },
  {
    id: 'routing',
    label: 'Model Routing Layer',
    pattern: 'Capability & Latency Routing',
    description:
      'Selects appropriate model tiers based on task complexity, latency budget, and deterministic fallback availability.',
    reliabilityControls: ['Primary + fallback provider routing', 'Timeout enforcement'],
    position: [0.0, 1.2, -0.4],
  },
  {
    id: 'orchestration',
    label: 'Workflow Orchestration',
    pattern: 'Multi-Step Tool & Logic Pipelines',
    description:
      'Coordinates sequential and parallel reasoning/enrichment steps with deterministic application logic between calls.',
    reliabilityControls: ['Idempotent step state', 'Bounded retry policies'],
    position: [0.3, -1.0, 0.7],
  },
  {
    id: 'reliability',
    label: 'Verification & Guardrails',
    pattern: 'Output Validation & Observability',
    description:
      'Validates structured outputs against strict schemas, logs latency/failure signals, and degrades gracefully on anomalies.',
    reliabilityControls: ['Schema parsing & repair', 'Fallback safe responses'],
    position: [2.7, 0.3, -0.3],
  },
];

export const INFRASTRUCTURE_STAGES: InfrastructureStageSpec[] = [
  {
    id: 'development',
    stageNumber: '01',
    label: 'Development',
    summary: 'Typed local workflows, modular architecture boundaries, and reproducible dev environments.',
    gates: ['TypeScript strict checks', 'Local unit verification', 'Isolated config'],
    zOffset: 10,
  },
  {
    id: 'build',
    stageNumber: '02',
    label: 'Build',
    summary: 'Deterministic bundling, asset optimization, Draco/Meshopt GLB verification, and static export.',
    gates: ['Zero build warnings/errors', 'Asset budget verification', 'Immutable hashes'],
    zOffset: 3,
  },
  {
    id: 'testing',
    stageNumber: '03',
    label: 'Testing',
    summary: 'Automated unit, integration, E2E, and accessibility checks guarding regressions before promotion.',
    gates: ['Vitest unit suite', 'Playwright E2E flows', 'axe-core accessibility checks'],
    zOffset: -4,
  },
  {
    id: 'staging',
    stageNumber: '04',
    label: 'Staging',
    summary: 'Production-like verification environment validating environment parity, auth boundaries, and performance.',
    gates: ['Environment parity check', 'Visual & Web Vitals QA', 'Release sign-off'],
    zOffset: -11,
  },
  {
    id: 'production',
    stageNumber: '05',
    label: 'Production',
    summary: 'Resilient global delivery, clean cache headers, observability, and continuous engineering coordination.',
    gates: ['Zero-downtime rollout', 'Cache & edge headers', 'Live telemetry & rollback readiness'],
    zOffset: -18,
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'foundation',
    period: '[PLACEHOLDER: Early Career Dates]',
    title: 'Full-Stack & Core Web Foundations',
    focus: 'React, JavaScript, REST APIs & Relational Databases',
    summary:
      'Built strong fundamentals across frontend interfaces, API design, database modeling, and debugging discipline.',
    highlights: [
      'Full-stack web development with React and JavaScript',
      'Structured REST API and relational database architecture',
    ],
    isPlaceholder: true,
  },
  {
    id: 'systems',
    period: '[PLACEHOLDER: Systems Architecture Period]',
    title: 'Distributed Systems, Security & Cloud Infrastructure',
    focus: 'Authentication, Multi-Role Access & Platform Reliability',
    summary:
      'Expanded into distributed architecture, secure session/auth systems, environment management, and deployment automation.',
    highlights: [
      'Distributed authentication & multi-role access control patterns',
      'Cloud infrastructure planning and delivery pipeline automation',
    ],
    isPlaceholder: true,
  },
  {
    id: 'lead-ai',
    period: '[PLACEHOLDER: Current / Product Engineering Lead Dates]',
    title: 'Product Engineering Lead & AI Systems',
    focus: 'SkillPassport, AI Orchestration & Engineering Coordination',
    summary:
      'Leading end-to-end product engineering, technical planning, AI integrations, and cross-functional engineering execution.',
    highlights: [
      'Product engineering leadership on SkillPassport (sanitized overview)',
      'AI integrations, model routing, and reliability-focused workflows',
    ],
    isPlaceholder: true,
  },
];
