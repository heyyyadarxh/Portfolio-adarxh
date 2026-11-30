export type TechCategory = 'all' | 'languages' | 'web' | 'ai-tools';

export interface TechItem {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<TechCategory, 'all'>;
  accentHex: string;
  secondaryHex: string;
  role: string;
  usage: string;
}

export type ProjectDemoType = 'phishguard' | 'phytoscope' | 'hoodcam';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Completed' | 'In Development';
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  githubLabel: string;
  hasLiveDemo: boolean;
  demoType: ProjectDemoType;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export const PROFILE = {
  name: 'Adarsh Kumar Ray',
  shortBrand: 'ADARSH RAY',
  headline: 'Building Ideas Into Reality',
  identityLeft: 'Software Developer',
  identityRight: 'Tech Enthusiast',
  location: 'Jalandhar, Punjab, India',
  university: 'DAV University, Jalandhar',
  degree: 'Bachelor of Computer Applications (BCA)',
  degreeYears: '2025 – 2028',
  email: 'adarshray142@gmail.com',
  githubUrl: 'https://github.com/heyyyadarxh',
  githubHandle: 'heyyyadarxh',
  linkedinUrl: 'https://www.linkedin.com/in/adarsh-kumar-ray',
  linkedinHandle: 'Adarsh Kumar Ray',
  summary:
    'BCA student at DAV University with a strong foundation in software development, programming, database management, and data analysis. Focused on turning curiosity in AI/ML, computer vision, and full-stack engineering into practical, dependable software.',
  softSkills: [
    'Communication',
    'Leadership',
    'Teamwork',
    'Problem-Solving',
    'Coordination',
    'Time Management',
  ],
  languagesSpoken: ['English', 'Hindi'],
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

export const TECH_STACK: TechItem[] = [
  {
    id: 'python',
    name: 'Python',
    shortLabel: 'Py',
    category: 'languages',
    accentHex: '#3776AB',
    secondaryHex: '#FFD43B',
    role: 'Primary AI & Backend Language',
    usage: 'Deep learning pipelines, Flask APIs, OpenCV image processing, and data workflows.',
  },
  {
    id: 'java',
    name: 'Java',
    shortLabel: 'Java',
    category: 'languages',
    accentHex: '#EA580C',
    secondaryHex: '#3B82F6',
    role: 'Object-Oriented Engineering',
    usage: 'Core BCA coursework in OOP principles, algorithms, and structured application design.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JS',
    category: 'web',
    accentHex: '#EAB308',
    secondaryHex: '#18181B',
    role: 'Interactive Web Logic',
    usage: 'Dynamic frontend interfaces, asynchronous client requests, and interactive UI tooling.',
  },
  {
    id: 'react',
    name: 'React',
    shortLabel: 'React',
    category: 'web',
    accentHex: '#38BDF8',
    secondaryHex: '#0F172A',
    role: 'Component-Driven Interfaces',
    usage: 'Modular web applications with responsive state management and clean user flows.',
  },
  {
    id: 'html',
    name: 'HTML',
    shortLabel: 'HTML5',
    category: 'web',
    accentHex: '#E34F26',
    secondaryHex: '#FFFFFF',
    role: 'Semantic Web Architecture',
    usage: 'Accessible document structures, forms, and clean markup across web platforms.',
  },
  {
    id: 'css',
    name: 'CSS',
    shortLabel: 'CSS3',
    category: 'web',
    accentHex: '#2563EB',
    secondaryHex: '#FFFFFF',
    role: 'Visual Systems & Responsive Layout',
    usage: 'Modern grid/flexbox layouts, responsive interfaces, and polished visual styling.',
  },
  {
    id: 'sql',
    name: 'SQL',
    shortLabel: 'SQL',
    category: 'languages',
    accentHex: '#6366F1',
    secondaryHex: '#C4B5FD',
    role: 'Relational Data & SQLite',
    usage: 'Schema design, DBMS fundamentals, and SQLite diagnostic history analytics.',
  },
  {
    id: 'git',
    name: 'Git',
    shortLabel: 'Git',
    category: 'ai-tools',
    accentHex: '#F05032',
    secondaryHex: '#FFFFFF',
    role: 'Version Control Workflow',
    usage: 'Branching, commit hygiene, and collaborative engineering across academic and personal projects.',
  },
  {
    id: 'github',
    name: 'GitHub',
    shortLabel: 'GH',
    category: 'ai-tools',
    accentHex: '#18181B',
    secondaryHex: '#A855F7',
    role: 'Open Source & Project Hosting',
    usage: 'Source hosting, project documentation, and portfolio repository management.',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    shortLabel: 'NumPy',
    category: 'ai-tools',
    accentHex: '#4DABCF',
    secondaryHex: '#1D4ED8',
    role: 'Numerical Computing',
    usage: 'Fast tensor arrays, image pixel transformations, and matrix operations for ML models.',
  },
  {
    id: 'pandas',
    name: 'Pandas',
    shortLabel: 'Pandas',
    category: 'ai-tools',
    accentHex: '#8B5CF6',
    secondaryHex: '#F472B6',
    role: 'Data Wrangling & Analysis',
    usage: 'Cleaning structured datasets, feature extraction, and diagnostic analytics summaries.',
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    shortLabel: 'TF',
    category: 'ai-tools',
    accentHex: '#FF6F00',
    secondaryHex: '#F59E0B',
    role: 'Deep Learning & Transfer Learning',
    usage: 'Training and deploying EfficientNetB0 and Keras models for PhytoScope AI.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phishguard',
    index: '01',
    title: 'PhishGuard',
    subtitle: 'Intelligent Phishing URL Detection & Analysis',
    category: 'Cybersecurity & Machine Learning',
    status: 'Completed',
    image: '/src/assets/images/project_phishguard_1796047136453.jpg',
    imageAlt: 'PhishGuard faceted obsidian security prism refracting purple and blue threat-analysis beams',
    description:
      'An intelligent URL inspection engine that evaluates structural, lexical, and domain-spoofing signals to flag malicious phishing links before users interact with them.',
    highlights: [
      'Inspects host structure, lookalike brand spoofing, suspicious TLDs, IP literals, and credential lure keywords.',
      'Translates raw lexical heuristics into transparent, human-readable risk scores and explainable threat indicators.',
      'Designed for rapid screening of unfamiliar links in everyday student and enterprise workflows.',
    ],
    stack: ['Python', 'JavaScript', 'React', 'Machine Learning', 'Heuristics'],
    githubUrl: 'https://github.com/heyyyadarxh',
    githubLabel: 'GitHub Profile',
    hasLiveDemo: true,
    demoType: 'phishguard',
  },
  {
    id: 'phytoscope',
    index: '02',
    title: 'PhytoScope AI',
    subtitle: 'Plant Disease Prediction & Diagnostic Platform',
    category: 'Deep Learning & Computer Vision',
    status: 'Completed',
    image: '/src/assets/images/project_phytoscope_1796047138177.jpg',
    imageAlt: 'PhytoScope AI botanical leaf illuminated by precision lavender and blue optical scanning grid lines',
    description:
      'AI-powered plant pathology platform combining EfficientNetB0 transfer learning with OpenCV leaf segmentation, infection severity estimation, visual heatmaps, and SQLite diagnostic analytics.',
    highlights: [
      'Deep learning classification pipeline built with EfficientNetB0, TensorFlow, and Keras.',
      'OpenCV leaf segmentation, infection severity percentage estimation, and visual lesion heatmap generation.',
      'Flask web platform backed by SQLite diagnostic history, analytics dashboard, and crop treatment guidance.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Flask', 'SQLite', 'NumPy', 'Pandas'],
    githubUrl: 'https://github.com/heyyyadarxh/Plant-Disease-Prediction',
    githubLabel: 'View Repository',
    hasLiveDemo: true,
    demoType: 'phytoscope',
  },
  {
    id: 'hoodcam',
    index: '03',
    title: 'HoodCam',
    subtitle: 'Pose-Guided Camera Application',
    category: 'Computer Vision · In Development',
    status: 'In Development',
    image: '/src/assets/images/project_hoodcam_1796047137259.jpg',
    imageAlt: 'HoodCam matte obsidian camera lens surrounded by luminous violet and rose framing guide arcs',
    description:
      'A real-time pose-guided camera experience currently in active development, pairing body-keypoint guidance overlays with intuitive framing feedback for effortless composition.',
    highlights: [
      'Live skeletal landmark alignment overlays designed to guide framing and posture before shutter capture.',
      'Minimal low-latency viewfinder UI focused on clear visual cues without cluttered controls.',
      'Currently iterating on keypoint stability, silhouette templates, and mobile camera pipeline performance.',
    ],
    stack: ['Computer Vision', 'Python', 'OpenCV', 'JavaScript', 'Pose Estimation'],
    githubUrl: 'https://github.com/heyyyadarxh',
    githubLabel: 'GitHub Profile',
    hasLiveDemo: false,
    demoType: 'hoodcam',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'lumax-hr',
    role: 'HR Intern',
    organization: 'Lumax Auto Technologies Limited',
    location: 'Bhiwadi, Rajasthan',
    period: 'June 2026 – July 2026 · 45 Days',
    summary:
      'Contributed directly to corporate human resources operations, candidate onboarding, and structured documentation inside a leading automotive manufacturing organization.',
    responsibilities: [
      'Assisted in recruitment workflows and structured employee onboarding activities.',
      'Supported employee documentation and accurate HR record maintenance.',
      'Coordinated candidate interviews and internal employee communications.',
      'Assisted with attendance tracking, leave management, and daily HR administration.',
    ],
  },
  {
    id: 'dav-placement',
    role: 'Student Placement Coordinator',
    organization: 'DAV University · EWL Program',
    location: 'Jalandhar, Punjab',
    period: 'December 2025 – April 2026',
    summary:
      'Helped bridge campus talent with visiting recruiters by coordinating logistics, communications, and scheduling across more than fifteen placement drives.',
    responsibilities: [
      'Assisted in coordinating 15+ campus placement drives and interview rounds.',
      'Managed student registrations, interview schedules, and placement communications.',
      'Liaised with visiting recruiters to ensure smooth campus recruitment execution.',
      'Maintained organized placement records and verified student documentation.',
    ],
  },
  {
    id: 'dav-cr',
    role: 'Class Representative',
    organization: 'DAV University',
    location: 'Jalandhar, Punjab',
    period: '1 Year',
    summary:
      'Acted as the primary liaison between BCA faculty and peers to streamline academic schedules, event coordination, and student advocacy.',
    responsibilities: [
      'Served as a clear communication bridge between university faculty and classmates.',
      'Coordinated academic schedules, technical events, and timely announcements.',
      'Represented student concerns constructively and supported cohort coordination.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'debugging-winner',
    index: '01',
    title: 'Winner — Debugging Competition (Bug The Byte)',
    issuer: 'Tech Fest CSA / I-Test Fest · First Year BCA',
    year: '2025',
    detail:
      'Secured first place in the campus debugging competition by diagnosing logical, syntax, and runtime defects under timed competitive constraints.',
  },
  {
    id: 'lumax-certs',
    index: '02',
    title: 'HR Internship Completion & Recognition Certificates',
    issuer: 'Lumax Auto Technologies Limited',
    year: '2026',
    detail:
      'Awarded both the HR Internship Completion Certificate and an additional Recognition Certificate for reliable execution across 45 days of corporate HR operations.',
  },
  {
    id: 'placement-appreciation',
    index: '03',
    title: 'Placement Cell Appreciation Certificate',
    issuer: 'DAV University Placement Cell',
    year: '2026',
    detail:
      'Recognized for active leadership and coordination across 15+ campus recruitment drives, recruiter logistics, and student placement readiness.',
  },
  {
    id: 'nss-volunteer',
    index: '04',
    title: 'NSS Volunteer & Campus Community Service',
    issuer: 'National Service Scheme · DAV University',
    year: 'Active',
    detail:
      'Contributed to community outreach, collaborative campus initiatives, and student-led coordination alongside academic engineering studies.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca-dav',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'DAV University, Jalandhar',
    period: '2025 – 2028',
    detail:
      'Relevant Coursework: Java, Object-Oriented Programming, DBMS, SQL, and Programming Fundamentals.',
  },
  {
    id: 'senior-secondary',
    degree: 'Senior Secondary (12th) — Commerce',
    institution: 'CM Arts College, Darbhanga',
    period: '2025',
    detail: 'Completed Senior Secondary examination with 78.8%.',
  },
];

export interface PhytoSample {
  id: string;
  crop: string;
  condition: string;
  confidence: number;
  severityPercent: number;
  status: 'Healthy' | 'Moderate' | 'Severe';
  secondaryPredictions: { label: string; score: number }[];
  visualMarkers: string;
  treatment: string[];
  heatmapZone: { cx: number; cy: number; rx: number; ry: number; color: string };
}

export const PHYTO_SAMPLES: PhytoSample[] = [
  {
    id: 'tomato-early-blight',
    crop: 'Tomato',
    condition: 'Early Blight (Alternaria solani)',
    confidence: 96.4,
    severityPercent: 28,
    status: 'Moderate',
    secondaryPredictions: [
      { label: 'Tomato Early Blight', score: 96.4 },
      { label: 'Tomato Septoria Leaf Spot', score: 2.3 },
      { label: 'Tomato Target Spot', score: 1.3 },
    ],
    visualMarkers: 'Concentric dark brown target rings detected across lower-right lamina cells.',
    treatment: [
      'Prune and safely dispose of affected lower foliage to curb spore spread.',
      'Apply copper-based or chlorothalonil fungicide per crop safety interval.',
      'Switch to base-level irrigation to keep leaf surfaces dry overnight.',
    ],
    heatmapZone: { cx: 62, cy: 56, rx: 19, ry: 15, color: 'rgba(244, 114, 182, 0.52)' },
  },
  {
    id: 'potato-late-blight',
    crop: 'Potato',
    condition: 'Late Blight (Phytophthora infestans)',
    confidence: 94.8,
    severityPercent: 46,
    status: 'Severe',
    secondaryPredictions: [
      { label: 'Potato Late Blight', score: 94.8 },
      { label: 'Potato Early Blight', score: 3.9 },
      { label: 'Healthy Leaf', score: 1.3 },
    ],
    visualMarkers: 'Irregular water-soaked necrotic patches concentrated near leaf margins and midrib.',
    treatment: [
      'Isolate affected plants immediately to protect adjacent rows during humid weather.',
      'Use recommended systemic oomycete protectants before rainfall cycles.',
      'Monitor soil drainage and avoid overhead evening watering.',
    ],
    heatmapZone: { cx: 48, cy: 44, rx: 25, ry: 18, color: 'rgba(239, 68, 68, 0.55)' },
  },
  {
    id: 'apple-scab',
    crop: 'Apple',
    condition: 'Apple Scab (Venturia inaequalis)',
    confidence: 92.1,
    severityPercent: 19,
    status: 'Moderate',
    secondaryPredictions: [
      { label: 'Apple Scab', score: 92.1 },
      { label: 'Cedar Apple Rust', score: 5.1 },
      { label: 'Apple Black Rot', score: 2.8 },
    ],
    visualMarkers: 'Olive-brown velvety lesions segmented along primary lateral veins.',
    treatment: [
      'Clear fallen leaves around the orchard base to reduce overwintering inoculum.',
      'Improve canopy airflow through selective winter pruning.',
      'Apply preventative sulfur or captan sprays during early spring bud break.',
    ],
    heatmapZone: { cx: 38, cy: 52, rx: 16, ry: 13, color: 'rgba(168, 85, 247, 0.55)' },
  },
  {
    id: 'healthy-leaf',
    crop: 'Tomato',
    condition: 'Healthy Foliage',
    confidence: 98.7,
    severityPercent: 0,
    status: 'Healthy',
    secondaryPredictions: [
      { label: 'Healthy Foliage', score: 98.7 },
      { label: 'Early Blight', score: 0.8 },
      { label: 'Bacterial Spot', score: 0.5 },
    ],
    visualMarkers: 'Uniform chlorophyll distribution with intact venation and zero necrotic lesions.',
    treatment: [
      'No curative intervention needed — maintain balanced watering and nutrient schedule.',
      'Continue periodic visual scans after prolonged rainfall or humidity spikes.',
    ],
    heatmapZone: { cx: 50, cy: 50, rx: 14, ry: 10, color: 'rgba(52, 211, 153, 0.25)' },
  },
];
