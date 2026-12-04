export interface ProfileData {
  name: string;
  positioning: string[];
  positioningLine: string;
  openingStatement: string;
  openingSupport: string;
  closingStatement: string;
  location: string;
  availabilityNote: string;
  experienceAreas: string[];
  links: {
    email: string;
    linkedin: string;
    github: string;
    resumePath: string;
  };
  philosophy: {
    title: string;
    description: string;
  }[];
}

export const PROFILE: ProfileData = {
  name: 'Gokul Raj',
  positioning: [
    'Product Engineering Lead',
    'Full-Stack Engineer',
    'Systems Architecture',
    'AI Engineering',
  ],
  positioningLine:
    'Product Engineering Lead | Full-Stack Engineer | Systems Architecture | AI Engineering',
  openingStatement: "Engineering what's next.",
  openingSupport:
    'I build intelligent products, scalable systems and meaningful digital experiences.',
  closingStatement: 'Complexity is inevitable. Clarity is engineered.',
  location: '[PLACEHOLDER: City / Region]',
  availabilityNote: '[PLACEHOLDER: Open to select engineering leadership & architecture conversations]',
  experienceAreas: [
    'Product engineering',
    'Full-stack development',
    'React and JavaScript',
    'REST API development',
    'Database architecture',
    'Cloud infrastructure',
    'Authentication and security',
    'Distributed systems',
    'AI integrations',
    'Technical planning',
    'Debugging and testing',
    'Deployment and engineering coordination',
  ],
  links: {
    email: 'mailto:[PLACEHOLDER_EMAIL]',
    linkedin: 'https://www.linkedin.com/in/[PLACEHOLDER_LINKEDIN]',
    github: 'https://github.com/[PLACEHOLDER_GITHUB]',
    resumePath: '/resume/gokul-raj-resume-placeholder.txt',
  },
  philosophy: [
    {
      title: 'Clarity Over Complexity',
      description:
        'Complex domains become maintainable when system boundaries, contracts, and failure modes are explicit.',
    },
    {
      title: 'End-to-End Ownership',
      description:
        'Product quality bridges user-facing interfaces, APIs, database modeling, security boundaries, and delivery pipelines.',
    },
    {
      title: 'Pragmatic AI Engineering',
      description:
        'Intelligent workflows require deterministic guardrails, routing fallbacks, observability, and honest reliability engineering.',
    },
    {
      title: 'Measured Delivery',
      description:
        'Automated testing, staged environments, and crisp engineering coordination keep velocity sustainable in production.',
    },
  ],
};
