export type MockupKind = 'clients' | 'inbox' | 'notifications' | 'identity' | 'signature';

export interface Project {
  readonly title: string;
  readonly status: string;
  readonly summary: string;
  readonly work: readonly string[];
  readonly tech: readonly string[];
  readonly mockup: MockupKind;
}

export interface Role {
  readonly company: string;
  readonly period: string;
  readonly summary: string;
}

export interface Group {
  readonly name: string;
  readonly items: readonly string[];
}

export const FACTS: readonly { readonly name: string; readonly value: string }[] = [
  { name: 'Experience', value: 'Nearly 4 years' },
  { name: 'Main skills', value: 'Angular, TypeScript, Node.js' },
  { name: 'Languages', value: 'English B2, French B1' },
  { name: 'Based in', value: 'Tunis, Tunisia' },
];

export const PROJECTS: readonly Project[] = [
  {
    title: 'Customer management platform',
    status: 'Web app, used in production every working day',
    summary:
      'One place for a brokerage team to manage clients, contracts, payments and messages. I set up the codebase and work on both the frontend and the backend.',
    work: [
      'Built the core of the Gmail integration that staff use every day',
      'Moved the company’s existing data into the new system',
      'Cut daily database reads by about 80% with a colleague',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'Firebase', 'Elasticsearch'],
    mockup: 'inbox',
  },
  {
    title: 'AIBS Partner Portal',
    status: 'Web, iOS and Android app, delivered',
    summary: 'A portal for business partners, built as a team.',
    work: [
      'Built core parts of the notification system',
      'Co-built the payment collections module and wrote unit tests',
      'Added iOS support to the mobile app and handled its deployment',
    ],
    tech: ['Angular', 'NgRx', 'Firebase', 'Flutter', 'Jasmine'],
    mockup: 'notifications',
  },
  {
    title: 'E-signature app',
    status: 'Mobile app, built and waiting for release',
    summary: 'Confirms who someone is, then lets them sign documents on their phone.',
    work: [
      'Built the whole app as its only developer',
      'Added ID capture, face detection and handwritten signature',
      'Wrote about 100 automated tests',
    ],
    tech: ['Flutter', 'Dart', 'BLoC', 'ML Kit'],
    mockup: 'identity',
  },
];

export const SKILLS: readonly Group[] = [
  { name: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Signal Store', 'SCSS'] },
  {
    name: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Firebase', 'Firestore', 'Google Pub/Sub'],
  },
  { name: 'Mobile', items: ['Flutter', 'Dart', 'BLoC'] },
  {
    name: 'Testing and tools',
    items: ['Jasmine', 'Karma', 'Git', 'GitHub Actions', 'Claude Code'],
  },
];

export const ROLES: readonly Role[] = [
  {
    company: 'Karma Solution',
    period: 'Mar 2025 to present',
    summary:
      'I build features across the frontend and backend, handle deployments and production issues, and mentor three newer developers.',
  },
  {
    company: 'Solution Group',
    period: 'Mar 2024 to Mar 2025',
    summary: 'I built reusable Angular components for the team and brought a Flutter app to iOS.',
  },
  {
    company: 'Karma Solution',
    period: 'Mar 2023 to Mar 2024',
    summary: 'My first developer job, working on web and mobile features and writing unit tests.',
  },
];
