import { DEFAULT_PROFILE } from './profile.js';
import { getProjectBySlug } from './projects.js';

export const SITE_URL = 'https://portfolio-alpha-virid-ilntlqejre.vercel.app';
export const DEFAULT_IMAGE = `${SITE_URL}/assets/img/hero-artwork.webp`;

export function getHomeSeo() {
  const title = 'Abider Mifta — Software Engineer & Full-Stack Web Developer';
  const description =
    'Abider Mifta is a Software Engineer and Full-Stack Web Developer building React, JavaScript, Node.js, Python, C++, and MySQL web systems.';
  const canonical = `${SITE_URL}/`;

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: DEFAULT_PROFILE.name,
    url: canonical,
    image: DEFAULT_IMAGE,
    jobTitle: 'Software Engineer & Full-Stack Web Developer',
    description,
    email: `mailto:${DEFAULT_PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bishoftu',
      addressCountry: 'Ethiopia',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Haramaya University',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Evangadi Tech',
      },
    ],
    knowsAbout: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Python',
      'C++',
      'Java',
      'MySQL',
      'SQL',
      'REST APIs',
      'HTML5',
      'CSS3',
      'Git',
      'Docker',
    ],
    sameAs: [DEFAULT_PROFILE.github_url].filter(Boolean),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: title,
    url: canonical,
    inLanguage: 'en',
    description,
    author: {
      '@type': 'Person',
      name: DEFAULT_PROFILE.name,
      url: canonical,
    },
  };

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    image: DEFAULT_IMAGE,
    imageAlt: 'Abider Mifta — Software Engineer and Full-Stack Web Developer',
    schemas: [personSchema, websiteSchema],
  };
}

export function getProjectSeo(project) {
  if (!project) {
    return {
      title: 'Project Not Found — Abider Mifta',
      description: 'Requested project page on Abider Mifta portfolio.',
      canonical: `${SITE_URL}/`,
      ogType: 'website',
      image: DEFAULT_IMAGE,
      imageAlt: 'Abider Mifta Portfolio',
      schemas: [],
    };
  }

  const canonical = `${SITE_URL}/project/${project.slug}`;
  const title = `${project.title} — ${project.category} | Abider Mifta`;
  const techList = (project.technologies || []).join(', ');
  const description = project.short_description;
  const image = project.image ? `${SITE_URL}${project.image}` : DEFAULT_IMAGE;

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': project.github_url ? 'SoftwareSourceCode' : 'CreativeWork',
    name: project.title,
    description: project.short_description,
    url: canonical,
    image,
    author: {
      '@type': 'Person',
      name: DEFAULT_PROFILE.name,
      url: `${SITE_URL}/`,
    },
    keywords: techList,
    ...(project.github_url
      ? {
          codeRepository: project.github_url,
          programmingLanguage: project.technologies,
        }
      : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${SITE_URL}/#projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: canonical,
      },
    ],
  };

  return {
    title,
    description,
    canonical,
    ogType: 'article',
    image,
    imageAlt: `${project.title} — ${project.category}`,
    schemas: [projectSchema, breadcrumbSchema],
  };
}

export function getSeoForPath(pathname) {
  if (pathname === '/' || pathname === '') {
    return getHomeSeo();
  }
  const match = pathname.match(/^\/project\/([^/]+)\/?$/);
  if (match) {
    return getProjectSeo(getProjectBySlug(match[1]));
  }
  return getHomeSeo();
}
