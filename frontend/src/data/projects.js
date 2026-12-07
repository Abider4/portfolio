/**
 * Static project data.
 * To add or update a project, edit this file and redeploy.
 * Fields match the shape used by ProjectCard and ProjectDetails.
 */
export const PROJECTS = [
  {
    id: 1,
    slug: 'hr-management-system',
    title: 'HR Management System (HRMS)',
    category: 'Enterprise Web Application',
    status: 'in_progress',
    short_description:
      'An enterprise HR management system involving employee management, leave management, and integrated HR services. Developed as part of a collaborative internship project.',
    problem:
      'Mesob One Step Center needed a unified system to manage employee records, leave requests, and HR services that were previously handled through scattered manual processes.',
    objectives: [
      'Support day-to-day HR operations in one system',
      'Provide role-appropriate access to HR data',
      'Keep employee and leave records consistent and auditable',
    ],
    features: [
      'Employee management',
      'Leave management',
      'HR services dashboard',
      'Employee registration-related features',
      'REST API integration',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    my_contribution:
      'As a software development intern I worked on frontend dashboard screens, backend API integration, leave management and employee registration-related features, and database interaction with SQL structures, collaborating with the development team on system integration. The system was a team effort — I did not build the whole application independently.',
    github_url: null,
    demo_url: null,
    image: '/assets/img/portfolio/bg_3.jpg',
    screenshots: [],
  },
  {
    id: 2,
    slug: 'academic-timetabling-system',
    title: 'Academic Timetabling & Resource Optimization System',
    category: 'Academic / Software Engineering Project',
    status: 'in_progress',
    short_description:
      'A web-based academic scheduling system designed to coordinate courses, lecturers, student groups, classrooms, and laboratories while managing scheduling conflicts and unexpected disruptions. Under development.',
    problem:
      'Academic institutions struggle to build conflict-free timetables that use classrooms, laboratories, and lecturer availability efficiently, and disruptions force costly manual rescheduling.',
    objectives: [
      'Coordinate courses, lecturers, groups, and rooms in one model',
      'Detect and help resolve scheduling conflicts',
      'Handle unexpected disruptions with targeted rescheduling',
    ],
    features: [
      'Course scheduling',
      'Lecturer availability management',
      'Classroom and laboratory allocation',
      'Conflict detection',
      'Disruption management',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL'],
    my_contribution: 'Designing and developing the system as a software engineering project.',
    github_url: null,
    demo_url: null,
    image: null,
    screenshots: [],
  },
  {
    id: 3,
    slug: 'portfolio-platform',
    title: 'Portfolio Platform (this site)',
    category: 'Full-Stack Web Application',
    status: 'completed',
    short_description:
      'A fully static portfolio application built with React and Vite, deployed on Vercel. Contact form powered by Formspree. All content is managed through local data files.',
    problem:
      'I wanted a portfolio that demonstrates a real full-stack mindset instead of a static page, with clean architecture, honest project content, and zero-dependency deployment.',
    objectives: [
      'Clean static architecture deployable to Vercel with no backend',
      'All content managed from organized local data files',
      'Contact form that works without a database',
    ],
    features: [
      'React + Vite static build',
      'Project detail pages with React Router',
      'Formspree contact form with client-side validation',
      'Dark design system with teal accent',
      'Responsive sidebar navigation',
    ],
    technologies: ['React', 'Vite', 'React Router', 'Formspree', 'CSS'],
    my_contribution:
      'Designed and implemented the entire application: component architecture, design system, data layer, routing, and Vercel deployment configuration.',
    github_url: 'https://github.com/Abider4/portfolio',
    demo_url: null,
    image: '/assets/img/profile.png',
    screenshots: [],
  },
];

/** Look up a single project by slug. Returns undefined if not found. */
export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
