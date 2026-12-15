/**
 * Static project data.
 * To add or update a project, edit this file and redeploy.
 * Fields match the shape used by ProjectCard and ProjectDetails.
 */
export const PROJECTS = [
  {
    id: 5,
    slug: 'abdi-architectural-portfolio',
    title: 'Abdi — Architectural Portfolio',
    category: 'Editorial Portfolio Website',
    status: 'completed',
    short_description:
      'A minimalist, editorial-style static architecture portfolio showcasing Abdi\'s spatial philosophy, design capabilities, and architectural project studies with refined typography and photography-led layouts.',
    problem:
      'Abdi needed a professional online presence that felt like an architectural publication — not a generic developer template — while remaining fully static, fast, and easy to update without touching UI code.',
    objectives: [
      'Achieve an editorial, publication-inspired aesthetic suited to architecture',
      'Keep all content in a single data file so projects can be added without editing components',
      'Deploy as a zero-backend static site with no ongoing infrastructure costs',
      'Support filterable project categories and an interactive project detail modal',
    ],
    features: [
      'Category filtering: Residential, Commercial, Interior Design, Institutional, Conceptual',
      'Interactive project detail modal with multi-image gallery and specification table',
      'Scroll-reveal animations via custom IntersectionObserver hook',
      'Responsive mobile drawer navigation with scroll-aware sticky header',
      'One-click email clipboard copy with live confirmation',
      'Open Graph and Twitter Card SEO metadata',
      'Custom SVG architectural monogram favicon',
      'Zero external UI libraries — entirely custom CSS design system',
    ],
    technologies: ['React 19', 'Vite', 'JavaScript', 'CSS3', 'Google Fonts', 'Vercel'],
    my_contribution:
      'Solo project. Defined the architectural domain direction, visual aesthetic, branding, section architecture, and static-only requirements. Configured GitHub integration and Vercel deployment. Built the full component structure, custom CSS design system, and centralized data schema (portfolioData.js) so all content can be updated without touching UI code.',
    github_url: 'https://github.com/Abider2/Abdis-Portfolio',
    demo_url: 'https://abdisportfolio.vercel.app/',
    image: 'https://abdisportfolio.vercel.app/images/hero-pavilion.jpg',
    screenshots: [
      'https://abdisportfolio.vercel.app/images/hero-pavilion.jpg',
      'https://abdisportfolio.vercel.app/images/project-courtyard-house.jpg',
      'https://abdisportfolio.vercel.app/images/project-gallery-commercial.jpg',
      'https://abdisportfolio.vercel.app/images/about-studio.jpg',
    ],
  },
  {
    id: 4,
    slug: 'bethel-makeup-artist',
    title: 'Bethel — Makeup Artist Portfolio',
    category: 'Frontend Web Application',
    status: 'completed',
    short_description:
      'A professional portfolio and booking website for Betelhem, a makeup artist based in Ethiopia. Showcases services, portfolio looks, and lets clients send booking inquiries — live on Vercel.',
    problem:
      'Betelhem needed a professional online presence to showcase her makeup work, list her services, and let potential clients reach her easily — without a backend or ongoing hosting costs.',
    objectives: [
      'Present services and portfolio looks in an elegant, image-first layout',
      'Allow clients to submit booking inquiries via WhatsApp or email',
      'Support both English and Amharic to reach a local audience',
      'Deploy as a fully static site with zero ongoing infrastructure costs',
    ],
    features: [
      'Hero section with calls to action',
      'Services section: bridal, engagement, event, photoshoot, natural, special-occasion',
      'Portfolio gallery with category filters and image lightbox',
      'Testimonials section',
      'Booking inquiry form (WhatsApp / email integration)',
      'English ↔ Amharic language switch with saved preference',
      'Scroll-reveal animations',
      'Fully responsive mobile navigation',
    ],
    technologies: ['React 19', 'Vite 6', 'JavaScript', 'CSS3', 'Lucide React'],
    my_contribution:
      'Designed and built the entire frontend from scratch: layout, component architecture, bilingual (English/Amharic) content system, portfolio gallery with lightbox, booking inquiry integration, and Vercel deployment.',
    github_url: 'https://github.com/Abider4/bethel',
    demo_url: 'https://bethel-sigma.vercel.app/',
    image: 'https://bethel-sigma.vercel.app/images/hero-editorial.jpg',
    screenshots: ['https://bethel-sigma.vercel.app/images/hero-editorial.jpg'],
  },
  {
    id: 1,
    slug: 'hr-management-system',
    title: 'HR Management System (HRMS)',
    category: 'Enterprise Web Application',
    status: 'completed',
    short_description:
      'A fully operational enterprise HR management system built for Mesob One Step Center. Handles employee records, leave management, and HR services — now live and in active use.',
    problem:
      'Mesob One Step Center needed a unified digital system to replace scattered manual processes for managing employee records, leave requests, and day-to-day HR operations.',
    objectives: [
      'Centralize all HR operations into one reliable system',
      'Provide role-appropriate access for HR staff and employees',
      'Automate leave management and employee registration workflows',
      'Deliver a maintainable, database-driven application ready for production',
    ],
    features: [
      'Employee registration and profile management',
      'Leave request and approval workflow',
      'HR services dashboard',
      'Role-based access control',
      'REST API backend with MySQL database',
      'Responsive React frontend',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    my_contribution:
      'Contributed to this project as a software development intern at Mesob One Step Center. My work included building frontend dashboard screens, integrating backend REST APIs, implementing leave management functionality, developing employee registration-related features, and writing SQL queries for database interaction. The system was built collaboratively with the development team and is now live and in active use at the organization.',
    github_url: null,
    demo_url: null,
    image: '/assets/img/projects/mesob-logo.png',
    screenshots: ['/assets/img/projects/mesob-logo.png'],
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
      'Dark gold design system',
      'Responsive navigation and mobile layout',
    ],
    technologies: ['React', 'Vite', 'React Router', 'Formspree', 'CSS'],
    my_contribution:
      'Designed and implemented the entire application: component architecture, design system, data layer, routing, and Vercel deployment configuration.',
    github_url: 'https://github.com/Abider4/portfolio',
    demo_url: null,
    image: '/assets/img/hero-artwork.webp',
    imageSrcSet: '/assets/img/hero-artwork-480.webp 480w, /assets/img/hero-artwork.webp 864w',
    screenshots: [],
  },
];

/** Look up a single project by slug. Returns undefined if not found. */
export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
