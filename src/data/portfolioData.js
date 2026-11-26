export const PERSONAL_INFO = {
  name: 'Aryan Singh',
  roleBadge: 'BSC Student | Bio Technology',
  roleShort: 'BSc Biotech Student',
  college: 'JECRC University',
  location: 'Jaipur, India',
  email: 'aryannchawda@gmail.com',
  linkedin: {
    label: 'Aryansingh',
    url: 'https://www.linkedin.com/in/aryansingh',
  },
  github: {
    label: 'GITHUB',
    url: 'https://github.com',
  },
  heroIntro:
    'I am a BSc Biotechnology student at JECRC University exploring the intersection of life sciences, Artificial Intelligence, and modern Web Development—turning curiosity into practical digital projects.',
  aboutSummary:
    'I am a BSc Biotech student interested in technology, artificial intelligence, and web development. I am continuously learning modern technologies and building practical projects that connect scientific thinking with real-world software solutions.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Biotech Foundation',
    description:
      'Studying core biological sciences, lab methodologies, and analytical problem-solving at JECRC University.',
    accent: 'teal',
  },
  {
    title: 'AI & Generative AI',
    description:
      'Exploring machine intelligence, prompt engineering, and AI-powered tools to accelerate research and creativity.',
    accent: 'indigo',
  },
  {
    title: 'Web Development',
    description:
      'Designing responsive, clean, and interactive interfaces using React, Tailwind CSS, and modern web standards.',
    accent: 'cyan',
  },
  {
    title: 'Practical Builder',
    description:
      'Focused on hands-on learning—shipping student-focused tools, AI experiments, and digital workflows.',
    accent: 'violet',
  },
];

export const EDUCATION_DATA = {
  degree: 'Bachelor of Science (B.Sc.) in Biotechnology',
  field: 'Biotech',
  college: 'JECRC University',
  location: 'Jaipur, India',
  year: 'Pursuing • Undergraduate Program',
  summary:
    'Developing a strong scientific foundation in biotechnology while actively bridging biological concepts with modern computing, artificial intelligence, and digital product building.',
  learningAreas: [
    'Molecular Biology & Genetics',
    'Biochemistry & Cell Biology',
    'Microbiology & Lab Techniques',
    'Bioinformatics & Computational Thinking',
    'Artificial Intelligence in Science',
    'Modern Web & Digital Systems',
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'personal-professional',
    title: 'Personal & Professional Skills',
    subtitle: 'Growth mindset, adaptability & execution',
    accent: 'cyan',
    skills: ['Problem Solving', 'Critical Thinking', 'Time Management', 'Self-Learning', 'Adaptability'],
  },
  {
    id: 'modern-tech',
    title: 'Modern Technology Skills',
    subtitle: 'Staying fluent with emerging tech stacks',
    accent: 'indigo',
    skills: ['Cloud & SaaS Tools', 'Git & Version Control', 'Tech Research', 'Workflow Automation', 'Digital Systems'],
  },
  {
    id: 'business',
    title: 'Business Skills',
    subtitle: 'Understanding value, strategy & product sense',
    accent: 'violet',
    skills: ['Product Thinking', 'Project Planning', 'Market Awareness', 'Goal Setting', 'Execution Strategy'],
  },
  {
    id: 'communication',
    title: 'Communication Skills',
    subtitle: 'Clear collaboration across science & tech',
    accent: 'teal',
    skills: ['Technical Writing', 'Presentations', 'Active Listening', 'Team Collaboration', 'Documentation'],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    subtitle: 'Applying smart systems to everyday challenges',
    accent: 'indigo',
    skills: ['AI Fundamentals', 'Model Evaluation', 'AI-Assisted Research', 'Data Literacy', 'Applied AI Tools'],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    subtitle: 'Prompt craft, synthesis & rapid prototyping',
    accent: 'violet',
    skills: ['Prompt Engineering', 'LLM Workflows', 'Content Synthesis', 'AI Coding Assistants', 'Creative Ideation'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Building responsive, accessible web apps',
    accent: 'cyan',
    skills: ['React', 'Vite', 'Tailwind CSS', 'HTML5 & CSS3', 'JavaScript (ES6+)', 'Responsive UI'],
  },
  {
    id: 'digital-productivity',
    title: 'Digital Productivity',
    subtitle: 'Organized systems for study & shipping',
    accent: 'teal',
    skills: ['Notion & Knowledge Bases', 'Study Workflows', 'Task Prioritization', 'Research Organization', 'Focus Systems'],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    shortDescription:
      'A cosmic-themed, responsive personal portfolio built to present my Biotechnology background, tech skills, and practical projects with clean UI/UX.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Lucide Icons', 'HTML5 Canvas'],
    status: 'Live Showcase',
    accent: 'cyan',
    highlights: [
      'Interactive cosmic starfield background with reduced-motion accessibility support.',
      'Modular section architecture covering Education, 8 Skill domains, Projects, and extendable Achievements.',
      'Mobile-first responsive design with accessible navigation drawer and zero-backend contact options.',
    ],
    liveUrl: '#home',
    repoUrl: 'https://github.com',
  },
  {
    id: 'ai-website-project',
    title: 'AI Website Project',
    category: 'Artificial Intelligence & Web',
    shortDescription:
      'An interactive AI-focused web experience exploring prompt workflows, smart content generation, and clean user interfaces for everyday student tasks.',
    technologies: ['React', 'Tailwind CSS', 'Generative AI', 'Prompt Design', 'REST Concepts'],
    status: 'Practical Build',
    accent: 'violet',
    highlights: [
      'Designed around structured prompt templates for study summaries and biotech concept explanations.',
      'Clean card-based interface minimizing clutter and keeping AI outputs readable on mobile and desktop.',
      'Built to explore how Generative AI integrates cleanly into modern frontend web applications.',
    ],
    liveUrl: '#projects',
    repoUrl: 'https://github.com',
  },
  {
    id: 'student-productivity-project',
    title: 'Student Productivity Project',
    category: 'Digital Productivity',
    shortDescription:
      'A focused productivity workspace concept helping college students organize study blocks, track assignments, and manage daily learning goals.',
    technologies: ['JavaScript', 'React', 'Tailwind CSS', 'LocalStorage', 'UI/UX Design'],
    status: 'Practical Build',
    accent: 'teal',
    highlights: [
      'Task and study-session organization tailored for science & tech coursework.',
      'Lightweight client-side persistence so students can track progress quickly without account friction.',
      'Clean visual hierarchy built for distraction-free daily planning.',
    ],
    liveUrl: '#projects',
    repoUrl: 'https://github.com',
  },
];

/**
 * ACHIEVEMENTS SECTION
 * Easily add your future Certifications, Hackathons, Courses, Awards, and Other Achievements here!
 * Just push a new object into ACHIEVEMENTS_ITEMS with one of the categories:
 * 'Certifications' | 'Hackathons' | 'Courses' | 'Awards' | 'Other'
 */
export const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Certifications',
  'Hackathons',
  'Courses',
  'Awards',
  'Other',
];

export const ACHIEVEMENTS_ITEMS = [
  {
    id: 'cert-slot',
    category: 'Certifications',
    title: 'Certifications & Credentials',
    issuer: 'Ready to Add • Online & University',
    date: 'Upcoming / Ongoing',
    status: 'Ready to Showcase',
    description:
      'Space reserved for upcoming verified certificates in Biotechnology, Artificial Intelligence, Generative AI, and Web Development.',
  },
  {
    id: 'hackathon-slot',
    category: 'Hackathons',
    title: 'Hackathons & Build Sprints',
    issuer: 'Ready to Add • Tech & Biotech Events',
    date: 'Upcoming / Ongoing',
    status: 'Ready to Showcase',
    description:
      'Dedicated slot to document hackathon participations, team prototypes, problem statements, and demo outcomes.',
  },
  {
    id: 'courses-slot',
    category: 'Courses',
    title: 'Specialized Courses & Workshops',
    issuer: 'JECRC University & Self-Paced Platforms',
    date: 'In Progress',
    status: 'Active Learning',
    description:
      'Tracking structured coursework across B.Sc. Biotechnology, modern frontend development, and applied AI tools.',
  },
  {
    id: 'awards-slot',
    category: 'Awards',
    title: 'Awards & Academic Honors',
    issuer: 'Ready to Add • Academic & Co-Curricular',
    date: 'Future Milestones',
    status: 'Ready to Showcase',
    description:
      'Section prepared to highlight academic recognitions, project distinctions, and campus competition honors.',
  },
  {
    id: 'other-slot',
    category: 'Other',
    title: 'Community & Other Achievements',
    issuer: 'Ready to Add • Clubs & Initiatives',
    date: 'Ongoing',
    status: 'Ready to Showcase',
    description:
      'Placeholder for seminars, student community contributions, open-source commits, and leadership milestones.',
  },
];
