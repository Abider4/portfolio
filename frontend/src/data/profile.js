/**
 * Default (real) identity data used until the API profile loads, and as a
 * graceful fallback when the database is temporarily unreachable.
 * This is factual information, not invented portfolio content.
 */
export const DEFAULT_PROFILE = {
  name: 'Abider Mifta',
  title: 'Software Engineer | Full-Stack Web Developer',
  intro: 'I build modern web applications, backend systems, and practical software solutions.',
  about:
    "I'm Abider Mifta, a Software Engineering student and developer from Bishoftu, Ethiopia.\n\nMy journey in software development has involved academic learning, independent practice, and practical development experience.\n\nI work across frontend and backend development, building responsive interfaces, REST APIs, and database-driven applications.\n\nThrough my studies and internship experience, I have gained practical exposure to application development, backend integration, database design, and software engineering principles.\n\nI'm continuously developing my technical abilities and interested in building reliable software that solves real-world problems.",
  email: 'amabidermifta@gmail.com',
  phone: '+251969304204',
  location: 'Bishoftu, Ethiopia',
  github_url: 'https://github.com/Abider4',
  linkedin_url: null,
  cv_file: 'cv.pdf',
};

export const SKILLS = [
  {
    group: 'Frontend Development',
    icon: 'bi-layout-text-window-reverse',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    group: 'Backend Development',
    icon: 'bi-hdd-network',
    items: ['Node.js', 'Express.js', 'REST API Development', 'Backend Architecture'],
  },
  {
    group: 'Programming Languages',
    icon: 'bi-code-slash',
    items: ['C++', 'Python', 'Java'],
  },
  {
    group: 'Databases',
    icon: 'bi-database',
    items: ['MySQL', 'SQL', 'Relational Database Design'],
  },
  {
    group: 'Tools & Technologies',
    icon: 'bi-tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker'],
  },
];

export const EXPERIENCE = [
  {
    meta: 'INTERNSHIP',
    role: 'Software Development Intern',
    org: 'Mesob One Step Center',
    points: [
      'Frontend dashboard development for HRMS-related screens.',
      'Backend REST API integration.',
      'Leave management functionality.',
      'Employee registration-related features.',
      'Database interaction with SQL structures.',
      'Collaborated with the development team on system integration.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
  },
  {
    meta: 'EXPERIENCE',
    role: 'Website Developer',
    org: 'Stepping Stone Advertising, Addis Ababa',
    points: [
      'Developed and maintained responsive client websites.',
      'Created marketing materials including layouts, brochures, and presentations.',
      'Worked on multiple concurrent client tasks under deadline pressure.',
    ],
    tech: ['HTML', 'CSS', 'Bootstrap'],
  },
];

export const EDUCATION = [
  {
    meta: 'DEGREE IN PROGRESS',
    role: 'B.Sc. in Software Engineering',
    org: 'Haramaya University',
    icon: 'bi-mortarboard',
    points: [
      'Studying core software engineering principles, algorithms, data structures, and relational database design.',
      'Applying software design and web engineering concepts to academic and real-world system projects.',
    ],
  },
  {
    meta: 'TRAINING',
    role: 'Full-Stack Website Development',
    org: 'Evangadi Tech',
    icon: 'bi-code-square',
    points: [
      'Completed practical full-stack web development training focused on modern frontend interfaces and backend APIs.',
      'Built hands-on applications using HTML, CSS, JavaScript, React, Node.js, and SQL databases.',
    ],
  },
];

export const SERVICES = [
  {
    icon: 'bi-window-stack',
    title: 'Web Development',
    desc: 'Responsive websites and modern user interfaces built with React and clean semantic markup.',
  },
  {
    icon: 'bi-hdd-rack',
    title: 'Backend Development',
    desc: 'REST APIs, server-side functionality, and application logic with Node.js and Express.',
  },
  {
    icon: 'bi-diagram-3',
    title: 'Database Development',
    desc: 'Relational database design, SQL, and MySQL integration for data-driven applications.',
  },
  {
    icon: 'bi-layers',
    title: 'Full-Stack Application Development',
    desc: 'Complete applications integrating frontend, backend, and database tiers end to end.',
  },
];
