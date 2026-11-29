/**
 * Centralized Portfolio Data
 * Contains all static content, links, project records, skills, and certifications.
 */

// Navigation Items: [Display Label, Section Element ID]
export const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Personal Info', 'personal-info'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Tech Stack', 'tech-stack'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
]

// Personal & Profile Details
export const personalInfo = {
  name: 'Praneet R',
  shortName: 'PR',
  headline: 'Full Stack Developer',
  roles: ['Full Stack Developer', 'Java Developer'],
  email: 'svtpraneet@gmail.com',
  location: 'Coimbatore, Tamil Nadu',
  qualification: 'B.E. Computer Science & Engineering',
  github: 'https://github.com/praneet2004143',
  linkedin: 'https://www.linkedin.com/in/praneet-r-257501320/',
  avatarUrl: '/praneet.jpg',
  resumeUrl: '/Praneet_Resume.pdf',
  status: 'Open to opportunities',
  bio: "I'm a passionate developer who enjoys building modern, responsive, and secure web applications using React.js, Node.js, Express.js, Java, and modern databases.",
  about: [
    "I'm Praneet R, a Computer Science and Engineering graduate from VSB College of Engineering & Technical Campus, Coimbatore. I enjoy turning ideas into reliable applications through thoughtful UI, clean code, and secure backend development.",
    "My projects have helped me explore full-stack development, database management, authentication, and software engineering practices. I'm eager to contribute to meaningful products and keep growing as a developer."
  ],
  stats: [
    { value: '4+', label: 'Projects explored' },
    { value: '15+', label: 'Technologies learned' },
    { value: '2026', label: 'Graduation year' },
    { value: 'Open', label: 'To opportunities' },
  ]
}

// Technical Competencies categorized by domain
export const skills = [
  {
    title: 'Frontend',
    subtitle: 'Interactive web experiences',
    iconName: 'MonitorSmartphone',
    colorClass: 'skill-icon-sky',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS']
  },
  {
    title: 'Database',
    subtitle: 'Secure data management',
    iconName: 'Database',
    colorClass: 'skill-icon-emerald',
    tags: ['MySQL', 'Supabase', 'Relational Schemas', 'SQL Queries']
  },
  {
    title: 'Backend',
    subtitle: 'Reliable server-side solutions',
    iconName: 'Terminal',
    colorClass: 'skill-icon-violet',
    tags: ['Java', 'Node.js', 'Express.js', 'REST APIs', 'JWT']
  },
  {
    title: 'Tools & DevOps',
    subtitle: 'Modern development toolkit',
    iconName: 'Wrench',
    colorClass: 'skill-icon-amber',
    tags: ['VS Code', 'Git', 'GitHub', 'Azure DevOps', 'Vite']
  },
]

// Primary Technologies with badge styling
export const stack = [
  { name: 'React.js', short: 'Re', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  { name: 'Node.js', short: 'N', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { name: 'Express.js', short: 'Ex', color: 'bg-slate-100 text-slate-700 border-slate-300' },
  { name: 'Java', short: '☕', color: 'bg-orange-50 text-orange-700 border-orange-200' },
  { name: 'MySQL', short: 'My', color: 'bg-sky-50 text-sky-700 border-sky-200' },
  { name: 'Supabase', short: '↗', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { name: 'VS Code', short: '</>', color: 'bg-blue-50 text-blue-700 border-blue-200' },
]

// Featured Software Projects
export const projects = [
  {
    title: 'Hospital Management System',
    category: 'Java · MySQL',
    tag: 'Backend',
    description: 'An efficient hospital management solution for organizing patient records, appointment scheduling, and doctor allocations.',
    image: '/projects/hospital-management-system.jpg',
    iconName: 'ShieldCheck',
    github: 'https://github.com/praneet2004143',
    highlights: ['Patient Record Management', 'Appointment Scheduling', 'Doctor Allocations', 'MySQL Relational Schema']
  },
  {
    title: 'Online Voting System',
    category: 'Java · Blockchain',
    tag: 'Security',
    description: 'A secure online voting concept designed to support transparent, tamper-resistant vote recording and reliable verification.',
    image: '/projects/online-voting-system.jpg',
    iconName: 'Zap',
    github: 'https://github.com/praneet2004143',
    highlights: ['Voter Authentication', 'Immutable Ledger Concept', 'Transparent Counting', 'Audit Trail']
  },
  {
    title: 'Smart AI Email Reply Generator',
    category: 'React · Node.js',
    tag: 'Full Stack / AI',
    description: 'An AI-powered email reply interface designed to analyze message context and draft prompt responses to make everyday communication effortless.',
    image: '/projects/smart-ai-email-reply-generator.jpg',
    iconName: 'Sparkles',
    github: 'https://github.com/praneet2004143',
    highlights: ['Context-Aware Prompting', 'Tone Selection', 'Fast Generation', 'React UI']
  },
  {
    title: 'Password Management System',
    category: 'React · Supabase',
    tag: 'Security',
    description: 'A secure password management web app with user authentication, credential encryption, and real-time cloud database synchronization.',
    image: '/projects/password-management-system.jpg',
    iconName: 'ShieldCheck',
    github: 'https://github.com/praneet2004143',
    highlights: ['Master Key Protection', 'Credential Encryption', 'Supabase Auth', 'Category Filtering']
  }
]

// Professional Experience & Internships
export const experience = [
  {
    role: 'Full Stack Intern',
    company: 'Emergere Technologies',
    date: '2026 — Present',
    status: 'Current',
    colorClass: 'experience-icon-indigo',
    description: 'Contributing to an internal Learning Management System (LMS) by building responsive user interfaces, collaborating with senior developers, and enhancing frontend experiences across multiple modules.',
    tags: ['React.js', 'JavaScript', 'CSS', 'Azure DevOps', 'Git']
  },
]

// Key Milestones & Achievements
export const achievements = [
  {
    title: 'Full Stack Developer Internship',
    year: '2026',
    description: 'Contributed to the development of an internal Learning Management System (LMS), enhancing frontend interfaces and user experience.',
    iconName: 'BriefcaseBusiness'
  },
  {
    title: 'Password Management System',
    year: '2026',
    description: 'Developed a secure password management application using React.js, Node.js and Supabase, with authentication and encrypted password storage.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'B.E. in Computer Science and Engineering',
    year: '2026',
    description: 'Pursuing/completing a Bachelor of Engineering in Computer Science and Engineering at VSB College of Engineering & Technical Campus.',
    iconName: 'GraduationCap'
  },
]

// Professional Certifications & Course Credentials
export const certificates = [
  {
    title: 'React Basics',
    issuer: 'Meta (Coursera)',
    color: 'text-sky-500',
    id: '6P2BM8GD5MLZ',
    date: 'Oct 29, 2026',
    file: '/certificates/meta-react-basics-certificate.pdf',
    image: '/certificates/meta-react-basics-certificate.png',
    pdfFile: '/certificates/meta-react-basics-certificate.pdf',
    fileType: 'pdf',
    verificationUrl: 'https://coursera.org/verify/6P2BM8GD5MLZ',
    details: 'Authorized by Meta and offered through Coursera, taught by Meta Experts. Validates core foundational skills in React, component architecture, JSX, props, state management, and modern interactive web development.'
  },
  {
    title: 'B.E. Computer Science and Engineering – Course Completion',
    issuer: 'V.S.B. College of Engineering Technical Campus',
    color: 'text-amber-500',
    id: 'VSBCETC/CC/2025-26/723722104110',
    date: 'April / May 2026',
    file: '/certificates/vsb-course-completion-certificate.jpg',
    image: '/certificates/vsb-course-completion-certificate.jpg',
    pdfFile: null,
    fileType: 'image',
    details: 'Official Course Completion Certificate for Bachelor Degree in Computer Science and Engineering from V.S.B. College of Engineering Technical Campus (Autonomous Institution, Anna University).'
  },
  {
    title: 'Java for Beginners',
    issuer: 'Infosys Springboard (Infosys Limited)',
    color: 'text-orange-500',
    id: 'Issued: September 8, 2024',
    date: 'September 5, 2024',
    file: '/certificates/infosys-java-certificate.pdf',
    image: '/certificates/infosys-java-certificate.png',
    pdfFile: '/certificates/infosys-java-certificate.pdf',
    fileType: 'pdf',
    verificationUrl: 'https://verify.onwingspan.com',
    details: 'Awarded by Infosys Springboard for successfully completing the Java for Beginners coursework covering Object-Oriented Programming, core Java fundamentals, and programming logic.'
  },
  {
    title: 'Oracle Cloud Infrastructure 2023 AI Certified Foundations Associate',
    issuer: 'Oracle University',
    color: 'text-red-500',
    id: '100650559OCI23AIFCA',
    date: 'May 14, 2024',
    file: '/certificates/oracle-cloud-ai-certificate.pdf',
    image: '/certificates/oracle-cloud-ai-certificate.png',
    pdfFile: '/certificates/oracle-cloud-ai-certificate.pdf',
    fileType: 'pdf',
    details: 'Official Certificate of Recognition awarded by Oracle Corporation verifying certified foundations associate status in Oracle Cloud Infrastructure and AI technologies.'
  },
  {
    title: 'TCS iON Career Edge - Young Professional',
    issuer: 'TCS iON (Tata Consultancy Services)',
    color: 'text-cyan-600',
    id: '119854-26831941-1016',
    date: '26 Sep 2024',
    file: '/certificates/tcs-ion-career-edge-certificate.pdf',
    image: '/certificates/tcs-ion-career-edge-certificate.png',
    pdfFile: '/certificates/tcs-ion-career-edge-certificate.pdf',
    fileType: 'pdf',
    details: 'Awarded by Tata Consultancy Services covering Communication Skills, Soft Skills, Business Etiquette, IT Foundational Skills, and Overview of Artificial Intelligence.'
  },
]

// Academic Background Details - Timeline Data
export const educationList = [
  {
    id: 'edu-college',
    period: '2022 — 2026',
    degree: 'B.E. Computer Science & Engineering',
    institution: 'VSB College of Engineering & Technical Campus',
    score: '8.86',
    scoreLabel: 'CGPA',
    location: 'Coimbatore, Tamil Nadu',
    finalYearProject: 'Smart AI Email Reply Generator',
    hasCertificate: true,
    iconName: 'GraduationCap',
  },
  {
    id: 'edu-hsc',
    period: '2022',
    degree: 'Higher Secondary Certificate',
    institution: 'R.G.R Matric Higher Secondary School',
    score: '61%',
    scoreLabel: null,
    location: null,
    finalYearProject: null,
    hasCertificate: false,
    iconName: 'BookOpen',
  },
  {
    id: 'edu-sslc',
    period: '2020',
    degree: 'Secondary School Leaving Certificate',
    institution: 'SRV Excel Matric Higher Secondary School',
    score: '81%',
    scoreLabel: null,
    location: null,
    finalYearProject: null,
    hasCertificate: false,
    iconName: 'School',
  },
]

export const education = educationList[0]
