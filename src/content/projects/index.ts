import type { CaseStudy, ProductDomainNode } from '@/types/universe';

export const SKILLPASSPORT_DOMAIN_NODES: ProductDomainNode[] = [
  {
    id: 'learners',
    label: 'Learners',
    summary:
      'Unified learner profiles capturing verified skill signals, learning progression, and career readiness.',
    connectedTo: ['skills', 'learning-journeys', 'assessments', 'product-experiences'],
    position: [-2.8, 1.3, 0.4],
  },
  {
    id: 'skills',
    label: 'Skills',
    summary:
      'Structured competency taxonomy linking capabilities, proficiency levels, and market demand.',
    connectedTo: ['learners', 'assessments', 'opportunities'],
    position: [0.0, 2.0, -0.6],
  },
  {
    id: 'learning-journeys',
    label: 'Learning journeys',
    summary:
      'Adaptive pathways connecting foundational modules, applied projects, and milestone verification.',
    connectedTo: ['learners', 'skills', 'assessments'],
    position: [-2.3, -1.1, 0.7],
  },
  {
    id: 'assessments',
    label: 'Assessments',
    summary:
      'Multi-modal evaluation workflows translating practical performance into structured evidence.',
    connectedTo: ['skills', 'learning-journeys', 'opportunities'],
    position: [2.4, 1.1, 0.5],
  },
  {
    id: 'opportunities',
    label: 'Opportunities',
    summary:
      'Skill-aligned employability matching connecting verified readiness with relevant roles.',
    connectedTo: ['skills', 'assessments', 'product-experiences'],
    position: [2.7, -1.0, -0.4],
  },
  {
    id: 'product-experiences',
    label: 'Product experiences',
    summary:
      'Cohesive web interfaces delivering guided workflows for learners, educators, and partners.',
    connectedTo: ['learners', 'opportunities', 'learning-journeys'],
    position: [0.1, -1.7, 0.9],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'skillpassport',
    title: 'SkillPassport',
    tagline: 'AI-powered learning and employability platform',
    pillar: 'Featured Case Study — Chapter 02',
    confidentialityNote:
      'Sanitized architectural overview. Proprietary schemas, internal metrics, and confidential organizational details are omitted.',
    problem:
      'Learners and employability ecosystems often struggle with fragmented skill records, disconnected learning tools, and opaque readiness signals between training and opportunity matching.',
    context:
      'A multi-surface learning and employability platform connecting learners, structured skill taxonomies, guided learning journeys, assessments, and opportunity pathways.',
    role: 'Product Engineering Lead & Full-Stack Systems Architect — [PLACEHOLDER: Exact role dates and team scope].',
    engineeringApproach:
      'Designed modular domain boundaries separating learner experience surfaces, core API contracts, assessment workflows, and AI-assisted enrichment so each domain can evolve without tight coupling.',
    architecture:
      'React/JavaScript frontend applications communicating via structured REST APIs and role-aware authentication gates to modular backend services, relational data models, and orchestrated AI workflow pipelines.',
    technicalDecisions: [
      'Modeled explicit domain relationships linking learners, skills, journeys, assessments, and opportunities rather than storing flat unstructured profiles.',
      'Enforced multi-role access boundaries at API and session layers to isolate distinct stakeholder capabilities.',
      'Integrated AI capabilities behind structured orchestration and validation steps rather than coupling UI components directly to model providers.',
    ],
    challenges: [
      'Balancing rich interactive product experiences with clean API latency and predictable state transitions across multi-step user journeys.',
      'Maintaining data integrity and clear authorization boundaries across diverse user roles and workflows.',
    ],
    verifiedOutcomes: [
      '[PLACEHOLDER: Verified user adoption, delivery, or platform outcomes supplied by Gokul Raj]',
      'Delivered a unified, extensible architecture spanning product UI, API contracts, database design, and AI integration.',
    ],
    technologiesUsed: [
      'React',
      'JavaScript / TypeScript',
      'REST APIs',
      'Relational Database Architecture',
      'Authentication & RBAC',
      'AI Workflow Integrations',
      'Cloud Infrastructure',
    ],
    relatedNodes: ['learners', 'skills', 'learning-journeys', 'assessments', 'opportunities', 'product-experiences'],
  },
  {
    slug: 'distributed-authentication-architecture',
    title: 'Distributed Authentication Architecture',
    tagline: 'Secure authentication, session management and multi-role access control',
    pillar: 'Systems & Security Pillar',
    confidentialityNote:
      'Generalized security architecture pattern avoiding proprietary implementation secrets.',
    problem:
      'Growing product ecosystems require consistent identity verification, session integrity, and multi-role access control across multiple applications and backend services.',
    context:
      'Multi-application engineering environment where distinct user personas and administrative roles interact with shared APIs and protected domain data.',
    role: 'Systems Architect & Full-Stack Engineer — [PLACEHOLDER: Engagement details].',
    engineeringApproach:
      'Standardized token/session lifecycle management, explicit role/permission boundaries, and defense-in-depth validation across gateway and service layers.',
    architecture:
      'Centralized identity verification paired with scoped session tokens, middleware authorization guards, audit-friendly boundaries, and clean separation between public and privileged endpoints.',
    technicalDecisions: [
      'Centralized authentication and role claims verification so downstream REST services enforce consistent authorization policies.',
      'Designed explicit session expiration, refresh boundaries, and least-privilege role scoping.',
    ],
    challenges: [
      'Supporting seamless UX across interconnected surfaces without weakening token hygiene or role isolation.',
      'Debugging and testing multi-role edge cases deterministically across environments.',
    ],
    verifiedOutcomes: [
      '[PLACEHOLDER: Verified reliability or security milestones supplied by Gokul Raj]',
      'Established reusable multi-role access control patterns across connected services.',
    ],
    technologiesUsed: [
      'Authentication & Session Management',
      'Multi-Role Access Control (RBAC)',
      'REST APIs',
      'Security Middleware',
      'Automated Testing',
    ],
    relatedNodes: ['authentication', 'apis', 'backend-services'],
  },
  {
    slug: 'ai-infrastructure',
    title: 'AI Infrastructure',
    tagline: 'AI integrations, model routing and intelligent workflows',
    pillar: 'Intelligence Lab Pillar',
    problem:
      'Direct one-off model calls inside application handlers create brittle prompts, inconsistent output formats, latency spikes, and single-provider lock-in.',
    context:
      'Production-oriented AI workflows supporting structured product features where deterministic validation, routing, and graceful degradation are required.',
    role: 'AI Engineering & Platform Architect — [PLACEHOLDER: Engagement details].',
    engineeringApproach:
      'Treated AI capabilities as orchestrated software pipelines with explicit schema contracts, model routing rules, fallback handling, and observability.',
    architecture:
      'Application Layer → Orchestration & Prompt Contract Layer → Model Router → Primary/Fallback Providers + Structured Output Validator → Downstream Domain Persistence.',
    technicalDecisions: [
      'Separated prompt/workflow orchestration from UI and core database transactions.',
      'Added structured validation, timeout budgets, and fallback strategies for non-deterministic model responses.',
    ],
    challenges: [
      'Keeping latency predictable and outputs structurally reliable under variable upstream model behavior.',
      'Designing testable boundaries around probabilistic components.',
    ],
    verifiedOutcomes: [
      '[PLACEHOLDER: Verified AI workflow metrics or benchmarks supplied by Gokul Raj]',
      'Enabled modular AI integrations that can swap or route across models cleanly.',
    ],
    technologiesUsed: [
      'AI Integrations',
      'Model Routing',
      'Structured Workflows',
      'REST APIs',
      'TypeScript / JavaScript',
    ],
    relatedNodes: ['routing', 'orchestration', 'reliability'],
  },
  {
    slug: 'cloud-and-platform-engineering',
    title: 'Cloud and Platform Engineering',
    tagline: 'Deployment, infrastructure planning, environment management and engineering automation',
    pillar: 'Infrastructure Tunnel Pillar',
    problem:
      'Manual deployments and inconsistent environments slow iteration and introduce avoidable production regressions.',
    context:
      'Full lifecycle software delivery spanning local development, automated builds, verification testing, staging validation, and production release.',
    role: 'Product Engineering Lead & Cloud Infrastructure Planner — [PLACEHOLDER: Engagement details].',
    engineeringApproach:
      'Standardized environment parity, staged promotion gates (`Development → Build → Testing → Staging → Production`), and automated deployment coordination.',
    architecture:
      'Source Control → CI Build & Type/Test Gates → Isolated Staging Verification → Repeatable Cloud Infrastructure Deployment & Monitoring.',
    technicalDecisions: [
      'Separated environment configurations cleanly from application codebases.',
      'Prioritized reproducible build pipelines and pre-release checks before production promotion.',
    ],
    challenges: [
      'Coordinating multi-service releases cleanly while maintaining fast feedback loops for product engineers.',
      'Preventing configuration drift across development, staging, and production.',
    ],
    verifiedOutcomes: [
      '[PLACEHOLDER: Verified deployment frequency or reliability metrics supplied by Gokul Raj]',
      'Established structured delivery pipelines and clear engineering coordination workflows.',
    ],
    technologiesUsed: [
      'Cloud Infrastructure',
      'CI/CD Automation',
      'Environment Management',
      'Debugging & Testing',
      'Cloudflare / Static & Edge Deployment',
    ],
    relatedNodes: ['development', 'build', 'testing', 'staging', 'production'],
  },
];
