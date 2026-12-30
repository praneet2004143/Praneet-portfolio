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
    "I'm Praneet R, a Computer Science and Engineering graduate from VSB College of Engineering & Technical Campus, Coimbatore, focused on Full Stack Development with React.js, Node.js, Express.js, Java, and modern databases.",
    "Through my Full Stack Developer internship working on a real-world internal Learning Management System (LMS) and personal software projects, I have gained hands-on experience in responsive frontend interfaces, backend REST API development, authentication, and relational database management."
  ],
  stats: [
    { value: '4+', label: 'Projects explored' },
    { value: '15+', label: 'Technologies learned' },
    { value: '2026', label: 'Graduation year' },
    { value: 'Open', label: 'To opportunities' },
  ]
}

// Technical Competencies categorized by domain (only portfolio-supported technologies)
export const skills = [
  {
    title: 'Frontend',
    subtitle: 'Interactive web experiences',
    iconName: 'MonitorSmartphone',
    colorClass: 'skill-icon-sky',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    subtitle: 'Reliable server-side solutions',
    iconName: 'Terminal',
    colorClass: 'skill-icon-violet',
    tags: ['Node.js', 'Express.js', 'Java', 'REST APIs', 'JWT']
  },
  {
    title: 'Database',
    subtitle: 'Secure data management',
    iconName: 'Database',
    colorClass: 'skill-icon-emerald',
    tags: ['MySQL', 'Supabase', 'Relational Schemas', 'SQL Queries']
  },
  {
    title: 'Tools & DevOps',
    subtitle: 'Modern development toolkit',
    iconName: 'Wrench',
    colorClass: 'skill-icon-amber',
    tags: ['Git', 'GitHub', 'VS Code', 'Azure DevOps', 'Vite']
  },
]

// Technologies & Tools organized into 5 categories (18 technologies)
export const techStackCategories = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'HTML5', color: 'tech-icon-html' },
      { name: 'CSS3', color: 'tech-icon-css' },
      { name: 'JavaScript', color: 'tech-icon-js' },
      { name: 'React.js', color: 'tech-icon-react' },
    ],
  },
  {
    category: 'Backend Development',
    items: [
      { name: 'Node.js', color: 'tech-icon-node' },
      { name: 'Express.js', color: 'tech-icon-express' },
      { name: 'Python', color: 'tech-icon-python' },
      { name: 'Java', color: 'tech-icon-java' },
    ],
  },
  {
    category: 'Database Technologies',
    items: [
      { name: 'MySQL', color: 'tech-icon-mysql' },
      { name: 'PostgreSQL', color: 'tech-icon-postgres' },
      { name: 'Supabase', color: 'tech-icon-supabase' },
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      { name: 'Git', color: 'tech-icon-git' },
      { name: 'GitHub', color: 'tech-icon-github' },
      { name: 'VS Code', color: 'tech-icon-vscode' },
      { name: 'Postman', color: 'tech-icon-postman' },
      { name: 'SSMS', color: 'tech-icon-ssms' },
    ],
  },
  {
    category: 'Deployment & Cloud',
    items: [
      { name: 'Render', color: 'tech-icon-render' },
      { name: 'Azure', color: 'tech-icon-azure' },
    ],
  },
]

// Primary Technologies with badge styling
export const stack = techStackCategories.flatMap((group) => group.items)

// Featured Software Projects
// TODO: Replace `github` profile links with exact repository URLs and add `liveUrl` where deployed.
export const projects = [
  {
    title: 'Full Stack Password Manager',
    category: 'React · Node.js · Supabase',
    tag: 'Security',
    description: 'A secure full-stack password management web application with user authentication, encrypted credential storage, and cloud database synchronization.',
    image: '/projects/full-stack-password-manager.jpg',
    iconName: 'ShieldCheck',
    technologies: ['React.js', 'Node.js', 'Supabase'],
    github: 'https://github.com/praneet2004143', // TODO: Add specific repo URL
    liveUrl: null, // TODO: Add live demo URL if deployed
    highlights: ['Master Key Protection', 'Credential Encryption', 'Supabase Auth', 'Category Filtering']
  },
  {
    title: 'Internal Learning Management System (LMS)',
    category: 'React · JavaScript · CSS',
    tag: 'Internship',
    description: 'Contributed to the development of an internal Learning Management System (LMS), enhancing frontend interfaces and user experience across multiple modules.',
    image: null,
    iconName: 'Sparkles',
    technologies: ['React.js', 'JavaScript', 'CSS', 'Azure DevOps', 'Git'],
    github: null, // Internal company project (no public repository)
    liveUrl: null, // Internal deployment
    highlights: ['Responsive UI Modules', 'Enhanced User Experience', 'Cross-Module Frontend', 'Azure DevOps Workflow']
  },
  {
    title: 'Hospital Management System',
    category: 'Java · MySQL',
    tag: 'Backend',
    description: 'An efficient hospital management solution for organizing patient records, appointment scheduling, and doctor allocations.',
    image: '/projects/hospital-management-system.jpg',
    iconName: 'ShieldCheck',
    technologies: ['Java', 'MySQL'],
    github: 'https://github.com/praneet2004143', // TODO: Add specific repo URL
    liveUrl: null, // TODO: Add live demo URL if deployed
    highlights: ['Patient Record Management', 'Appointment Scheduling', 'Doctor Allocations', 'MySQL Relational Schema']
  },
  {
    title: 'Online Voting System using Blockchain',
    category: 'Java · Blockchain',
    tag: 'Security',
    description: 'A secure online voting concept designed to support transparent, tamper-resistant vote recording and reliable verification.',
    image: '/projects/online-voting-system.jpg',
    iconName: 'Zap',
    technologies: ['Java', 'Blockchain'],
    github: 'https://github.com/praneet2004143', // TODO: Add specific repo URL
    liveUrl: null, // TODO: Add live demo URL if deployed
    highlights: ['Voter Authentication', 'Immutable Ledger Concept', 'Transparent Counting', 'Audit Trail']
  },
  {
    title: 'Smart AI Email Reply Generator',
    category: 'React · Node.js',
    tag: 'Full Stack / AI',
    description: 'An AI-powered email reply interface designed to analyze message context and draft prompt responses to make everyday communication effortless.',
    image: '/projects/smart-ai-email-reply-generator.jpg',
    iconName: 'Sparkles',
    technologies: ['React.js', 'Node.js'],
    github: 'https://github.com/praneet2004143', // TODO: Add specific repo URL
    liveUrl: null, // TODO: Add live demo URL if deployed
    highlights: ['Context-Aware Prompting', 'Tone Selection', 'Fast Generation', 'React UI']
  },
]

// Professional Experience & Internships
export const experience = [
  {
    role: 'Full Stack Intern',
    company: 'Emergere Technologies',
    date: '2026 — Present',
    status: 'Current',
    colorClass: 'experience-icon-indigo',
    description: 'Contributed to the development of an internal Learning Management System (LMS), enhancing frontend interfaces and user experience across multiple modules while collaborating with senior developers.',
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
    score: '7.53',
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
