export const PROFILE = {
  name: 'Dhananjay Uttam Koli',
  shortName: 'Dhananjay Koli',
  initials: 'DK',
  role: 'Computer Science & Business Systems Student · Aspiring Full Stack Developer',
  headline: 'Aspiring Full Stack Developer',
  tagline:
    "I'm a second-year engineering student passionate about software development, technology, problem-solving, and building practical digital solutions.",
  education: {
    year: 'SY B.Tech',
    program: 'Computer Science and Business Systems (CSBS)',
  },
  contact: {
    email: 'dhananjaykoli05@gmail.com',
    phone: '8390522403',
    linkedin: 'https://www.linkedin.com/in/mr-dhananjay-koli-23809a34b',
    github: 'https://github.com/dhananjaykoli2403',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'learning', label: 'Learning' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS = [
  {
    title: 'Programming & Web Fundamentals',
    skills: [
      { name: 'C Programming', status: 'Beginner', icon: 'Code2' },
      { name: 'Java', status: 'Beginner', icon: 'Coffee' },
      { name: 'HTML', status: 'Beginner', icon: 'CodeXml' },
      { name: 'CSS', status: 'Beginner', icon: 'PanelsTopLeft' },
      { name: 'JavaScript', status: 'Beginner', icon: 'Braces' },
    ],
  },
  {
    title: 'Development & Computer Science',
    skills: [
      { name: 'React.js', status: 'Currently Exploring', icon: 'Atom' },
      { name: 'Data Structures & Algorithms', status: 'Fundamentals', icon: 'Network' },
      { name: 'Git & GitHub', status: 'Development Workflow', icon: 'GitBranch' },
      { name: 'System Design', status: 'Currently Learning', icon: 'Boxes' },
      { name: 'VS Code', status: 'Development Environment', icon: 'Code2' },
    ],
  },
];

export const LEARNING_TOPICS = [
  {
    title: 'C++',
    description:
      'Exploring C++ as part of my programming and problem-solving journey.',
    icon: 'Code2',
  },
  {
    title: 'System Design',
    description:
      'Understanding software architecture, scalability, system components, and how large applications work.',
    icon: 'Boxes',
  },
  {
    title: 'Data Structures & Algorithms',
    description:
      'Strengthening problem-solving and programming fundamentals.',
    icon: 'Workflow',
  },
  {
    title: 'Full Stack Development',
    description:
      'Exploring modern frontend and backend development.',
    icon: 'Layers3',
  },
  {
    title: 'SQL',
    description:
      'Learning relational queries and database fundamentals.',
    icon: 'Blocks',
  },
  {
    title: 'Git & GitHub',
    description:
      'Using version control and repositories in my development workflow.',
    icon: 'GitBranch',
  },
  {
    title: 'Software Development',
    description:
      'Improving coding practices and building practical projects.',
    icon: 'Blocks',
  },
];

export const EXPERIENCES = [
  {
    organization: 'ByteARQ',
    position: 'Technical Head',
    description:
      'Working as Technical Head at ByteARQ, contributing to technical activities, student initiatives, coding events, and technology-focused club activities.',
    icon: 'Cpu',
  },
  {
    organization: 'E-Cell KITCOEK (Entrepreneurship Cell)',
    position: 'NEC Associate',
    description:
      'Actively involved in E-Cell activities, entrepreneurship initiatives, and student engagement. Exploring innovation, startup culture, teamwork, and entrepreneurial thinking.',
    icon: 'Lightbulb',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Hello World Hackathon',
    result: 'Runner-up',
    description:
      'Secured Runner-up position at the Hello World Hackathon, gaining practical experience in teamwork, problem-solving, innovation, and building solutions under time constraints.',
    icon: 'Trophy',
  },
  {
    title: 'ByteARQ',
    result: 'Technical Head',
    description:
      'Contributing to technical activities, student initiatives, coding events, and technology-focused club activities.',
    icon: 'Cpu',
  },
  {
    title: 'E-Cell KITCOEK',
    result: 'Associate NEC',
    description:
      'Participating in entrepreneurship initiatives, student engagement, innovation activities, and teamwork.',
    icon: 'Lightbulb',
  },
];

export const ACHIEVEMENT = ACHIEVEMENTS[0];

export const PROJECTS = [
  {
    name: 'Habit Tracker',
    description:
      'A full-stack habit tracking application that helps users build consistent daily routines, track their progress, and manage personal habits.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Supabase',
    ],
    features: [
      'User Authentication',
      'Google Sign-In (if configured)',
      'Personal Profile Management',
      'Create and Manage Habits',
      'Daily Habit Tracking',
      'Progress Monitoring',
      'Database Integration',
    ],
    github: 'https://github.com/dhananjaykoli2403/Habit-tracker',
  },
  {
    name: 'MahaSafar',
    description: 'Smart tourism and travel guide project.',
    technologies: [],
    github: 'https://github.com/search?q=user%3Adhananjaykoli2403+MahaSafar&type=repositories',
  },
  {
    name: 'RoomRadar',
    description: 'Campus classroom and lab availability tracking project.',
    technologies: [],
    github: 'https://github.com/search?q=user%3Adhananjaykoli2403+RoomRadar&type=repositories',
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: PROFILE.contact.github, icon: 'Github' },
  { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: 'Linkedin' },
  { label: 'Email', href: `mailto:${PROFILE.contact.email}`, icon: 'Mail' },
];
