export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description?: string;
  projects?: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  company: string;
  period?: string;
  description: string;
  technologies: string[];
  highlights: string[];
  architectureHighlights: string[];
  role: string;
  colorGradient: string;
  mockupType: 'astrology' | 'social' | 'booking' | 'certificate' | 'analytics' | 'attendance';
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    description: string;
    tag?: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const DEVELOPER_INFO = {
  name: 'Anurag Randive',
  title: 'Flutter Developer',
  location: 'Mumbai, India',
  email: 'anuragashalatarandive@gmail.com',
  phone: '9768603195',
  github: 'https://github.com/anuraggggggg',
  bio: 'Flutter Developer based in Mumbai with professional experience building, refactoring, and optimizing production-ready mobile applications. Passionate about clean architecture, responsive UI, reactive state management (GetX, Provider, BLoC), and seamless REST API integration.',
  headline: 'Building fast, scalable mobile experiences with Flutter.',
  subheadline: 'Flutter Developer based in Mumbai, India with professional experience architecting real-world mobile applications across astrology, booking, healthcare, quality control, and workforce management.',
  snapshot: {
    role: 'Flutter Developer',
    location: 'Mumbai, India',
    primaryFramework: 'Flutter',
    language: 'Dart',
    stateManagement: 'GetX, Provider, BLoC',
    focus: 'Production Mobile Apps',
  }
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'lida-group',
    company: 'Lida Group',
    role: 'Flutter Developer',
    period: 'May 2024 – Present',
    location: 'Mumbai, India',
    description: 'Leading mobile app development for astrology and service platforms using Flutter & GetX.',
    projects: ['Jyotishi Customer App', 'Umeed App', 'Pandit (Astrologer Partner) App'],
    highlights: [
      'Designed and developed core features including astrology Panchang, Kundli generation, and love prediction modules from scratch for Jyotishi Customer App.',
      'Integrated multiple third-party REST APIs for real-time astrological data fetching, processing, and dynamic result rendering.',
      'Managed app-wide state using GetX, ensuring a scalable, maintainable, and reactive architecture with smooth multi-step navigation flows.',
      'Implemented PDF report generation for Kundli reports, enabling users to download and share personalized reports seamlessly.',
      'Contributed to end-to-end UI/UX enhancements and real-time REST API integration for Umeed App, optimizing performance by eliminating redundant widget rebuilds.',
      'Architected complete booking, scheduling, and payment gateway modules for Pandit (Astrologer Partner) App with live availability tracking via API polling.',
      'Handled complex edge cases in session booking logic to guarantee conflict-free scheduling and accurate time-slot management.'
    ]
  },
  {
    id: 'runtime-solutions',
    company: 'Runtime Solutions',
    role: 'Flutter Developer',
    period: 'July 2022 – April 2024',
    location: 'Mumbai, India',
    description: 'Developed and optimized enterprise Flutter applications utilizing Provider state management.',
    projects: ['Runtime Attendance App', 'Invespy App', 'Borosil App'],
    highlights: [
      'Contributed to full-cycle development of Runtime Attendance App, Invespy, and Borosil App, spanning UI development, API integration, and QA.',
      'Implemented and managed application-wide state using Provider, improving code scalability, testability, and long-term maintainability.',
      'Diagnosed and resolved complex UI/UX issues including layout inconsistencies, keyboard visibility conflicts, and navigation bugs.',
      'Refactored the entire Runtime Attendance App codebase, improving structure, readability, and extending daily usability features.',
      'Drove UI/UX enhancements across Invespy App and optimized widget rendering performance to boost frame rates.',
      'Developed an end-to-end quality certificate generation system for Borosil App with integrated QR code scanning and manual code entry.'
    ]
  },
  {
    id: 'oxstren',
    company: 'Oxstren Wearable Technologies Pvt. Ltd.',
    role: 'Product Expert & Technical Support Engineer',
    period: '2023 – 2024',
    location: 'Mumbai, India',
    description: 'Provided technical support and diagnostic insight to optimize product reliability and customer experience.',
    highlights: [
      'Delivered technical support to clients via phone, email, and remote access tools, ensuring timely issue resolution.',
      'Diagnosed and resolved product-level technical issues efficiently, minimizing client downtime.',
      'Collaborated with the engineering team to identify recurring issues and provide structured input for product improvements.',
      'Maintained detailed records of customer interactions, issue logs, and technical resolutions for internal knowledge base.'
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jyotishi',
    name: 'Jyotishi Customer App',
    subtitle: 'Astrology Panchang, Kundli Generation & Prediction App',
    company: 'Lida Group',
    role: 'Primary Flutter Developer',
    colorGradient: 'from-amber-500/20 via-cyan-500/20 to-blue-600/20',
    description: 'A feature-rich Flutter astrology application delivering real-time Panchang, custom Kundli PDF generation, and love prediction algorithms.',
    technologies: ['Flutter', 'Dart', 'GetX', 'REST APIs', 'PDF Generation', 'Reactive UI'],
    highlights: [
      'Designed and developed astrology Panchang, Kundli generation, and love prediction modules from scratch.',
      'Integrated third-party APIs for real-time data fetching, processing, and dynamic result rendering.',
      'Managed app-wide reactive state using GetX for instant screen updates and smooth multi-step navigation flows.',
      'Implemented native PDF generation enabling users to download and share detailed Kundli reports.',
      'Delivered fully responsive UI components ensuring consistent experience across all screen sizes.'
    ],
    architectureHighlights: [
      'GetX Dependency Injection for clean controller lifecycle management.',
      'Asynchronous JSON parsing pipeline for real-time planetary data processing.',
      'Context-aware screen transitions with multi-step input validation.'
    ],
    mockupType: 'astrology'
  },
  {
    id: 'umeed',
    name: 'Umeed App',
    subtitle: 'Healthcare & Community Engagement Platform',
    company: 'Lida Group',
    role: 'Flutter Developer (UI/UX & API Optimization)',
    colorGradient: 'from-emerald-500/20 via-teal-500/20 to-cyan-600/20',
    description: 'A mobile community platform enhanced for rapid REST API communication, reduced widget rebuilds, and maximum user retention.',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Widget Optimization', 'State Optimization'],
    highlights: [
      'Contributed to end-to-end UI/UX enhancements aligned with design specifications and product requirements.',
      'Integrated RESTful APIs for real-time data retrieval, processing, and seamless screen updates.',
      'Optimized app performance by eliminating redundant widget rebuilds and streamlining state transitions.',
      'Identified and resolved critical crash bugs, improving overall stability and user retention.'
    ],
    architectureHighlights: [
      'Selective widget rebuild scoping using const constructors & targeted GetX builders.',
      'Resilient API error handling wrapper with automatic fallback states.',
      'Optimized image & list view lazy loading for smooth scrolling.'
    ],
    mockupType: 'social'
  },
  {
    id: 'pandit',
    name: 'Pandit (Astrologer Partner) App',
    subtitle: 'Partner Booking, Scheduling & Session Management App',
    company: 'Lida Group',
    role: 'Lead Mobile Architect',
    colorGradient: 'from-violet-500/20 via-purple-500/20 to-indigo-600/20',
    description: 'An enterprise partner portal allowing astrologers to manage live bookings, real-time availability, schedule slots, and receive in-app payments.',
    technologies: ['Flutter', 'Dart', 'GetX', 'Payment Gateway', 'API Polling', 'State Synchronization'],
    highlights: [
      'Architected and implemented complete booking and scheduling modules for astrologer-client session management.',
      'Integrated secure payment gateways with proper error handling and automatic retry logic.',
      'Built real-time service update flows using API polling and state synchronization for live availability tracking.',
      'Handled edge cases in booking logic to ensure conflict-free scheduling and accurate time-slot management.',
      'Optimized UI/UX for intuitive navigation, reducing user drop-off during active sessions.'
    ],
    architectureHighlights: [
      'Conflict-free time slot matrix validator preventing overlapping appointments.',
      'Background polling service with exponential backoff for real-time status updates.',
      'Secure payment callback verification and state sync.'
    ],
    mockupType: 'booking'
  },
  {
    id: 'borosil',
    name: 'Borosil App',
    subtitle: 'Quality Certificate Generation & QR Scanning System',
    company: 'Runtime Solutions',
    role: 'Flutter Developer',
    colorGradient: 'from-blue-500/20 via-cyan-500/20 to-sky-600/20',
    description: 'An end-to-end industrial mobile solution for glass product verification using real-time API validation, QR scanning, and quality certificate retrieval.',
    technologies: ['Flutter', 'Dart', 'QR Code Scanning', 'REST APIs', 'Data Validation'],
    highlights: [
      'Developed an end-to-end system to generate quality certificates for glass products and bottles.',
      'Integrated QR code scanning and manual code entry flows for seamless certificate retrieval.',
      'Ensured robust REST API integration for fetching, validating, and displaying product data in real time.',
      'Designed responsive certification view screens with export and print capabilities.'
    ],
    architectureHighlights: [
      'Dual-input validation architecture (Camera QR stream + Manual text input buffer).',
      'Real-time data payload validation with clear visual verification indicators.',
      'Clean separation between data parsing layers and UI render controllers.'
    ],
    mockupType: 'certificate'
  },
  {
    id: 'invespy',
    name: 'Invespy App',
    subtitle: 'Financial Analytics & Investment Tracker',
    company: 'Runtime Solutions',
    role: 'Flutter Developer',
    colorGradient: 'from-indigo-500/20 via-blue-500/20 to-cyan-600/20',
    description: 'A polished financial tracking tool centered around screen rendering performance, visual consistency, and UI bug resolution.',
    technologies: ['Flutter', 'Dart', 'Provider', 'UI Debugging', 'Widget Optimization'],
    highlights: [
      'Drove UI/UX enhancements across multiple screens, improving visual consistency and usability.',
      'Resolved critical UI bugs and optimized widget rendering to boost overall app performance.',
      'Integrated backend REST APIs for real-time data fetching, processing, and synchronization across modules.',
      'Enhanced navigation flow and fixed layout overflows across various screen sizes.'
    ],
    architectureHighlights: [
      'Provider state architecture maintaining clear single-direction data flow.',
      'Widget tree restructuring to eliminate expensive layout recalculations.',
      'Custom styled components ensuring aesthetic uniformity across light & dark themes.'
    ],
    mockupType: 'analytics'
  },
  {
    id: 'attendance',
    name: 'Runtime Attendance App',
    subtitle: 'Workforce Attendance & HR Suite',
    company: 'Runtime Solutions',
    role: 'Flutter Developer',
    colorGradient: 'from-cyan-500/20 via-teal-500/20 to-emerald-600/20',
    description: 'A complete ground-up codebase refactoring and UI redesign of Runtime Solutions’ primary attendance mobile application.',
    technologies: ['Flutter', 'Dart', 'Provider', 'Code Refactoring', 'UI Redesign', 'Keyboard Management'],
    highlights: [
      'Refactored the entire codebase, dramatically improving code structure, readability, and long-term maintainability.',
      'Redesigned the complete UI for a modern, intuitive user experience.',
      'Diagnosed and resolved UI/UX issues including layout inconsistencies, keyboard visibility conflicts, and navigation bugs.',
      'Delivered multiple new features extending app functionality and improving daily workforce usability.'
    ],
    architectureHighlights: [
      'Clean Architecture refactor separating Data, Domain, and Presentation layers.',
      'Keyboard awareness listener prevents input field occlusion across all devices.',
      'Provider state containers for global user session and location tracking.'
    ],
    mockupType: 'attendance'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages & Frameworks',
    iconName: 'Code2',
    skills: [
      { name: 'Flutter', description: 'Cross-platform mobile app development framework', tag: 'Core' },
      { name: 'Dart', description: 'Strongly typed, object-oriented client language', tag: 'Core' }
    ]
  },
  {
    title: 'State Management',
    iconName: 'Cpu',
    skills: [
      { name: 'BLoC / flutter_bloc', description: 'Predictable state management & event-driven architecture pattern', tag: 'Architecture' },
      { name: 'GetX', description: 'Reactive state management, route management & dependency injection', tag: 'Primary' },
      { name: 'Provider', description: 'Scalable state management & dependency injection container', tag: 'Primary' }
    ]
  },
  {
    title: 'APIs & Integration',
    iconName: 'Globe',
    skills: [
      { name: 'REST APIs', description: 'Asynchronous HTTP communication & endpoint integration', tag: 'Integration' },
      { name: 'Real-time Data Handling', description: 'API polling, live synchronization & reactive data flows', tag: 'Data' },
      { name: 'JSON Parsing', description: 'Data serialization, model mapping & validation', tag: 'Data' }
    ]
  },
  {
    title: 'Development Tools',
    iconName: 'Wrench',
    skills: [
      { name: 'Git & GitHub', description: 'Version control, feature branching & collaborative workflow', tag: 'Tools' },
      { name: 'Android Studio', description: 'Native profiling, build configuration & emulator management', tag: 'IDE' },
      { name: 'VS Code', description: 'Flutter/Dart extension suite & rapid development workspace', tag: 'IDE' }
    ]
  },
  {
    title: 'Soft Skills',
    iconName: 'Users',
    skills: [
      { name: 'Communication', description: 'Clear technical documentation & client communication', tag: 'Soft Skill' },
      { name: 'Problem Solving', description: 'Root cause diagnosis, debugging & code optimization', tag: 'Soft Skill' },
      { name: 'Team Collaboration', description: 'Cross-functional teamwork with engineers & designers', tag: 'Soft Skill' }
    ]
  }
];

export const TECH_ORBIT_NODES = [
  { name: 'Flutter', category: 'Center', icon: 'FlutterIcon', isCenter: true },
  { name: 'Dart', category: 'Language', radius: '130px', delay: '0s' },
  { name: 'GetX', category: 'State', radius: '130px', delay: '3s' },
  { name: 'Provider', category: 'State', radius: '130px', delay: '6s' },
  { name: 'REST APIs', category: 'Backend', radius: '210px', delay: '1.5s' },
  { name: 'Git', category: 'Tool', radius: '210px', delay: '4.5s' },
  { name: 'GitHub', category: 'Tool', radius: '210px', delay: '7.5s' },
  { name: 'Android Studio', category: 'IDE', radius: '290px', delay: '2s' },
  { name: 'VS Code', category: 'IDE', radius: '290px', delay: '5.5s' },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering – Computer Engineering',
    institution: 'Chhatrapati Shivaji Maharaj Institute of Technology',
    period: '2020 – 2023',
    score: 'CGPA: 8.57'
  },
  {
    degree: 'Diploma – Computer Engineering',
    institution: 'Kala Vidya Mandir Institute of Technology',
    period: '2017 – 2019',
    score: 'CGPA: 6.9'
  }
];

export const CERTIFICATIONS = [
  {
    title: 'Flutter Development',
    issuer: 'Try and Catch Classes',
    badge: 'Certified',
    description: 'Comprehensive Flutter & Dart mobile application engineering certification.'
  }
];
