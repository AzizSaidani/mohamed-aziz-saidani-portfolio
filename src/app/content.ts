export interface Project {
  readonly title: string;
  readonly status: string;
  readonly summary: string;
  readonly work: readonly string[];
  readonly tech: string;
}

export interface Role {
  readonly company: string;
  readonly from: string;
  readonly to: string;
  readonly summary: string;
}

export interface SkillGroup {
  readonly name: string;
  readonly items: string;
}

export const PROJECTS: readonly Project[] = [
  {
    title: 'Insurance brokerage CRM',
    status: 'In production, still being developed',
    summary:
      'The system brokerage staff use every working day for clients, contracts, payments and messages. I set up its codebase and work on both the frontend and the backend.',
    work: [
      'Moved the company’s legacy data into the new CRM, using scripts that could be rehearsed without writing anything and a screen for reviewing anomalies.',
      'Built the core of the Gmail integration: account connection, push notifications and background import.',
      'Cut daily Firestore reads by about 80% together with a colleague. I made the first rounds of fixes.',
    ],
    tech: 'Angular, Signal Store, TypeScript, Node.js, Firebase, Pub/Sub, Elasticsearch',
  },
  {
    title: 'AIBS Partner Portal',
    status: 'Delivered on web, iOS and Android',
    summary:
      'A web and mobile application for insurance partners, built by a team. I no longer work on it.',
    work: [
      'Built core parts of the notification system: store, pagination and unread counter.',
      'Co-built the collections module and wrote unit tests for reducers, effects, selectors and components.',
      'Added iOS support to the Flutter app and handled its iOS deployment.',
    ],
    tech: 'Angular, NgRx, Firebase, Flutter, Jasmine and Karma',
  },
  {
    title: 'E-signature mobile app',
    status: 'Built, not released yet',
    summary:
      'A Flutter app for checking someone’s identity and signing documents. I was its only developer.',
    work: [
      'Built phone and email code verification, ID capture, face detection and handwritten signature.',
      'Wrote about 100 automated tests.',
    ],
    tech: 'Flutter, Dart, BLoC, ML Kit',
  },
];

export const ROLES: readonly Role[] = [
  {
    company: 'Karma Solution',
    from: 'Mar 2025',
    to: 'Present',
    summary:
      'Full-stack work on the CRM, from specifications to deployment. I also mentor three newer developers.',
  },
  {
    company: 'Solution Group',
    from: 'Mar 2024',
    to: 'Mar 2025',
    summary:
      'Reusable Angular components for the team’s shared library, and iOS support for a Flutter app.',
  },
  {
    company: 'Karma Solution',
    from: 'Mar 2023',
    to: 'Mar 2024',
    summary: 'My first developer job, on the web and mobile versions of the partner portal.',
  },
];

export const SKILLS: readonly SkillGroup[] = [
  { name: 'Frontend', items: 'Angular, TypeScript, RxJS, NgRx, Signal Store, SCSS' },
  {
    name: 'Backend',
    items: 'Node.js, Express, REST APIs, Cloud Functions, Firestore, Pub/Sub, Elasticsearch',
  },
  { name: 'Mobile', items: 'Flutter, Dart, BLoC' },
  { name: 'Testing and delivery', items: 'Jasmine and Karma, bloc_test, Git, GitHub Actions' },
  { name: 'Languages', items: 'Arabic (native), English (B2), French (B1), German (A1)' },
];
