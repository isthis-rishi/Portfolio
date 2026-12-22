// Selected projects data.
// Every project supports both `liveUrl` (Live Demo) and `githubUrl` (GitHub repository).
// Add missing URLs directly below to activate those links in the UI.

export const PROJECTS = [
  {
    id: 'suraksha-kumbh',
    number: '01',
    featured: true,
    title: 'Suraksha Kumbh',
    category: 'Crisis Management / Emergency Response',
    description:
      'Suraksha Kumbh is a digital crisis-management platform designed to improve emergency coordination and situational awareness during large-scale gatherings. It provides a centralized digital environment to support organized crisis response and critical information management.',
    stack: [],
    tags: [
      'Crisis Management',
      'Emergency Response',
      'Situational Awareness',
      'Live Demo',
    ],
    stackPlaceholder: 'Live platform · Tech stack not listed',
    liveUrl: 'https://crisiscore.gurindersingh.dev/',
    githubUrl: '', // [ADD GITHUB REPOSITORY URL]
    previewType: 'suraksha',
    statusLabel: 'Live Demo',
    previewDomain: 'crisiscore.gurindersingh.dev',
  },
  {
    id: 'fpmis',
    number: '02',
    featured: true,
    title: 'FPMIS – Forensic Post-Mortem Intelligence System',
    category: 'Forensic Technology / Digital Investigation',
    description:
      'FPMIS is a technology-driven forensic intelligence platform designed to streamline post-mortem investigation workflows and improve forensic information management. It focuses on bringing investigation-related processes into a centralized digital environment, supporting organized data handling and forensic operations.',
    stack: [],
    tags: [
      'Forensic Technology',
      'Digital Investigation',
      'Workflow Management',
      'Live Demo',
    ],
    stackPlaceholder: 'Live platform · Tech stack not listed',
    liveUrl: 'https://fpmis.gurindersingh.dev/auth/login',
    githubUrl: '', // [ADD GITHUB REPOSITORY URL]
    previewType: 'fpmis',
    statusLabel: 'Live Demo',
    previewDomain: 'fpmis.gurindersingh.dev/auth/login',
  },
  {
    id: 'healthlink',
    number: '03',
    featured: false,
    title: 'HealthLink – AI-Powered Community Healthcare System',
    category: 'AI / Healthcare Technology / Full-Stack Development',
    description:
      'HealthLink is an AI-powered community healthcare platform that connects patients, doctors, clinics, and pharmacies through an integrated digital ecosystem. It incorporates an AI-based symptom checker for preliminary health assessment, an SOS emergency system with live location tracking, nearby healthcare facility notifications, and role-based dashboards. The platform aims to improve healthcare accessibility, emergency coordination, and patient information management.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'Python',
      'NLP/ML',
      'MySQL',
      'Firebase',
      'JWT',
    ],
    tags: [
      'AI / NLP',
      'Healthcare',
      'Full-Stack',
      'React.js',
      'Node.js',
      'Python',
      'MySQL',
      'Firebase',
      'JWT',
    ],
    liveUrl: '', // [ADD LIVE DEMO URL]
    githubUrl: 'https://github.com/isthis-rishi/Health-Link-AI-Healthcare',
    previewType: 'healthlink',
    statusLabel: 'GitHub Repository',
    previewDomain: 'github.com/isthis-rishi/Health-Link-AI-Healthcare',
  },
  {
    id: 'rbla',
    number: '04',
    featured: false,
    title: 'RBLA – Role-Based Learning Application',
    category: 'Full-Stack Development / EdTech',
    description:
      'RBLA (Role-Based Learning Application) is a digital learning platform designed to provide a structured learning environment with role-specific access and functionality. It focuses on user authentication, role-based access control, permission management, and customized interfaces for different types of users.',
    stack: [], // Add verified technologies from the RBLA repository when available
    tags: [
      'EdTech',
      'Full-Stack',
      'RBAC',
      'Authentication',
      'Permissions',
    ],
    stackPlaceholder: 'Verified stack pending source link',
    liveUrl: '', // [ADD LIVE DEMO URL]
    githubUrl: '', // [ADD GITHUB REPOSITORY URL]
    previewType: 'rbla',
    statusLabel: 'Role-Based System',
    previewDomain: 'rbac // access-control',
  },
];
