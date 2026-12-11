export type SkillCategory = 'Programming & Query' | 'Web Development' | 'AI & Data Science';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  summary: string;
  iconName:
    | 'terminal'
    | 'code'
    | 'database'
    | 'layout'
    | 'palette'
    | 'braces'
    | 'globe'
    | 'barChart'
    | 'brain'
    | 'cpu';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  stack: string;
  shortDescription: string;
  detailedOverview: string;
  focusAreas: string[];
  showFeaturesOnCard?: boolean;
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  githubPlaceholderLabel: string;
}

export interface CertificationSlot {
  id: string;
  slotLabel: string;
  focusArea: string;
  status: string;
}

export interface ContactPlaceholder {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  placeholderValue: string;
  note: string;
}

export const PROFILE = {
  name: 'Deepthi Yadav.N',
  headline: 'B.Tech CSE (AI & ML) Student | Aspiring Software Developer',
  introduction:
    'I am a passionate computer science student interested in Artificial Intelligence, Machine Learning, Python programming and Web Development. I enjoy learning new technologies and building practical projects.',
  aboutParagraphs: [
    'I am a second-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru (2025–2029).',
    'My academic journey centers on building strong foundations in programming, data structures, relational databases, and modern web technologies while exploring how emerging AI and machine learning techniques can solve practical, everyday problems.',
  ],
  education: {
    degree: 'B.Tech CSE (Artificial Intelligence & Machine Learning)',
    institution: 'REVA University, Bengaluru',
    duration: '2025–2029',
    yearStatus: 'Second Year Undergraduate',
    coreInterests: [
      'Artificial Intelligence & Machine Learning',
      'Python Programming & Data Science',
      'Full-Stack Web Development Foundations',
      'Database Design & Structured Query Language',
    ],
  },
  heroImage: '/src/assets/images/hero_ai_neural_1796382823464.jpg',
  heroImageAlt:
    'Minimalist dark obsidian architectural sculpture accented with soft lavender rim lighting',
};

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Programming & Query',
    summary: 'Procedural logic, memory fundamentals, and structured problem solving.',
    iconName: 'terminal',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming & Query',
    summary: 'Scripting, data manipulation, and machine learning workflows.',
    iconName: 'code',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming & Query',
    summary: 'Relational schema design, queries, joins, and structured data retrieval.',
    iconName: 'database',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    summary: 'Semantic document structure and accessible web page markup.',
    iconName: 'layout',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    summary: 'Responsive layouts, Flexbox, Grid, and modern dark-theme styling.',
    iconName: 'palette',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Development',
    summary: 'Client-side interactivity, DOM manipulation, and dynamic UI logic.',
    iconName: 'braces',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Web Development',
    summary: 'Designing responsive, user-focused web applications end to end.',
    iconName: 'globe',
  },
  {
    id: 'data-science',
    name: 'Data Science',
    category: 'AI & Data Science',
    summary: 'Exploratory data analysis, pattern discovery, and dataset insights.',
    iconName: 'barChart',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'AI & Data Science',
    summary: 'Intelligent system concepts, decision logic, and applied AI workflows.',
    iconName: 'brain',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'AI & Data Science',
    summary: 'Supervised modeling concepts, feature analysis, and predictive workflows.',
    iconName: 'cpu',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resume-boost',
    title: 'Resume Improvement Assistant (ResumeBoost)',
    category: 'Artificial Intelligence · Full-Stack Web App',
    stack: 'React.js · TypeScript · Tailwind CSS · Supabase · Google Gemini AI API · Vercel',
    shortDescription:
      'An AI-powered web application that helps users analyze, improve, and rewrite their resumes. It evaluates resume content, identifies missing skills and improvement areas, and provides AI-generated suggestions to make resumes more professional and ATS-friendly.',
    detailedOverview:
      'An AI-powered web application that helps users analyze, improve, and rewrite their resumes. It evaluates resume content, identifies missing skills and improvement areas, and provides AI-generated suggestions to make resumes more professional and ATS-friendly.',
    focusAreas: [
      'Upload resumes for AI-powered analysis',
      'Analyze resume content and identify strengths and weaknesses',
      'Provide suggestions to improve resume quality',
      'AI-powered resume rewriting',
      'Generate professional and ATS-friendly resume content',
      'User-friendly interface with integrated frontend and backend',
      'Supabase integration for backend and database functionality',
    ],
    showFeaturesOnCard: true,
    image: '/src/assets/images/project_resume_boost_1796963044645.jpg',
    imageAlt: 'Layered dark translucent glass document sheets with subtle lavender grid highlights',
    githubUrl: 'https://github.com/hamsapriyadc27/ResumeBoost',
    liveDemoUrl: 'https://resumeboost-eight.vercel.app',
    githubPlaceholderLabel: 'GitHub Repository',
  },
  {
    id: 'skill-gap-analyzer',
    title: 'AI-Powered Student Skill Gap Analyzer',
    category: 'Artificial Intelligence · Career Tech',
    stack: 'Python · AI · Data Analysis · Web',
    shortDescription:
      'A project designed to help students identify missing skills and understand the skills required for their desired careers.',
    detailedOverview:
      'Built to bridge the gap between academic coursework and career readiness, this application maps a student’s existing technical competencies against target job role requirements and highlights priority skills to learn next.',
    focusAreas: [
      'Compares current student skill profiles against target career skill sets',
      'Highlights missing competencies to guide structured self-study',
      'Presents clear skill-readiness insights in a student-friendly interface',
    ],
    image: '/src/assets/images/project_skill_gap_1796382825036.jpg',
    imageAlt: 'Minimalist dark stepped blocks connected by soft lavender lines',
    githubPlaceholderLabel: 'GitHub Repository (Placeholder)',
  },
  {
    id: 'heart-disease-analysis',
    title: 'Heart Disease Analysis using Python',
    category: 'Data Science · Healthcare Analytics',
    stack: 'Python · Data Science · Exploratory Analysis',
    shortDescription:
      'Analyzing healthcare datasets and identifying meaningful patterns using Python and Data Science.',
    detailedOverview:
      'A data-driven exploration of clinical and demographic attributes in heart disease datasets, applying Python data science libraries to clean records, examine correlations, and surface key risk patterns.',
    focusAreas: [
      'Structured preprocessing and inspection of healthcare dataset attributes',
      'Visual and statistical exploration of health indicator relationships',
      'Pattern discovery aimed at supporting clearer clinical data interpretation',
    ],
    image: '/src/assets/images/project_heart_analysis_1796382825070.jpg',
    imageAlt: 'Translucent lavender waveform suspended over a dark precision grid',
    githubPlaceholderLabel: 'GitHub Repository (Placeholder)',
  },
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    category: 'Software Engineering · Database Systems',
    stack: 'Programming · SQL · Structured Workflows',
    shortDescription:
      'A structured management system designed to organize patient records, appointments, and core hospital workflows.',
    detailedOverview:
      'Designed around clean operational record-keeping, this system provides structured modules for managing patient registration, scheduling consultations, and maintaining organized administrative data.',
    focusAreas: [
      'Centralized record structure for patient details and visit tracking',
      'Organized appointment scheduling and departmental data handling',
      'Emphasis on clean input validation and reliable data retrieval',
    ],
    image: '/src/assets/images/project_hospital_system_1796382825167.jpg',
    imageAlt: 'Isometric dark architectural modules with soft lavender edge highlights',
    githubPlaceholderLabel: 'GitHub Repository (Placeholder)',
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Website',
    category: 'Web Development · Interactive UI',
    stack: 'HTML · CSS · JavaScript',
    shortDescription:
      'A responsive web application for browsing match schedules, exploring stadium sections, and booking IPL tickets.',
    detailedOverview:
      'A front-end web development project focused on delivering an intuitive sports ticket booking experience with clear fixture listings, stand selection flows, and responsive layout across screen sizes.',
    focusAreas: [
      'Interactive match fixture browsing and ticket selection flow',
      'Responsive stadium stand and booking summary presentation',
      'Clean layout structure crafted with HTML, CSS, and JavaScript',
    ],
    image: '/src/assets/images/project_ipl_booking_1796382825967.jpg',
    imageAlt: 'Minimalist stadium seating arcs lit in muted lavender at dusk',
    githubPlaceholderLabel: 'GitHub Repository (Placeholder)',
  },
  {
    id: 'tune-flow',
    title: 'Tune Flow',
    category: 'Web Development · Media Interface',
    stack: 'HTML · CSS · JavaScript · Web Development',
    shortDescription:
      'A web development project focused on delivering a clean, modern music and audio browsing interface.',
    detailedOverview:
      'Tune Flow explores responsive layout design and interactive web controls tailored for organizing tracks, playlists, and playback navigation in a streamlined browser experience.',
    focusAreas: [
      'Clean dark-themed audio interface with intuitive navigation controls',
      'Responsive grid and playlist presentation for desktop and mobile',
      'Built to strengthen core front-end web engineering fundamentals',
    ],
    image: '/src/assets/images/project_tune_flow_1796382826216.jpg',
    imageAlt: 'Flowing dark brushed metal acoustic wave ridges with lavender edge light',
    githubPlaceholderLabel: 'GitHub Repository (Placeholder)',
  },
];

export const CERTIFICATION_SLOTS: CertificationSlot[] = [
  {
    id: 'cert-slot-1',
    slotLabel: 'Certificate Slot 01',
    focusArea: 'Artificial Intelligence & Machine Learning',
    status: 'Placeholder — certificate details will be added once earned',
  },
  {
    id: 'cert-slot-2',
    slotLabel: 'Certificate Slot 02',
    focusArea: 'Python & Data Science',
    status: 'Placeholder — certificate details will be added once earned',
  },
  {
    id: 'cert-slot-3',
    slotLabel: 'Certificate Slot 03',
    focusArea: 'Web Development & SQL',
    status: 'Placeholder — certificate details will be added once earned',
  },
];

export const CONTACT_PLACEHOLDERS: ContactPlaceholder[] = [
  {
    id: 'email',
    label: 'Email',
    placeholderValue: 'your.email@example.com (Placeholder)',
    note: 'Direct email address placeholder — update with actual email before publishing.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    placeholderValue: 'linkedin.com/in/your-profile (Placeholder)',
    note: 'LinkedIn profile URL placeholder — update with actual profile link.',
  },
  {
    id: 'github',
    label: 'GitHub',
    placeholderValue: 'github.com/your-username (Placeholder)',
    note: 'GitHub account URL placeholder — update with actual repository profile.',
  },
];
