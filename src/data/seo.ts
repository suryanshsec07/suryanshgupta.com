import { profile } from './profile';
import { projects } from './projects';

export const SITE_URL = 'https://suryanshgupta.com';
export const SITE_IMAGE_URL = `${SITE_URL}/profile.jpg`;
export const SITE_IMAGE_ALT =
  'Suryansh Gupta (suryanshsec07) — Cybersecurity & Information Technology Student';
export const LAST_MODIFIED = '2026-12-11';

export type SeoRouteKey =
  | 'home'
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'certifications'
  | 'contact'
  | 'notFound';

export interface RouteSeoConfig {
  key: SeoRouteKey;
  path: string;
  outputFile?: string;
  title: string;
  description: string;
  canonicalUrl: string | null;
  robots: string;
  ogType: 'website';
  jsonLd: Record<string, unknown> | null;
}

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const IMAGE_ID = `${SITE_URL}/#person-image`;
const PROFILE_PAGE_ID = `${SITE_URL}/#profilepage`;

const personEntity = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  alternateName: 'suryanshsec07',
  url: `${SITE_URL}/`,
  image: {
    '@type': 'ImageObject',
    '@id': IMAGE_ID,
    url: SITE_IMAGE_URL,
    contentUrl: SITE_IMAGE_URL,
    width: 460,
    height: 575,
    caption: `${profile.name} (suryanshsec07)`,
  },
  description:
    'Suryansh Gupta (suryanshsec07) is a B.Tech Information Technology student at Ajay Kumar Garg Engineering College (AKGEC) focused on cybersecurity, network security, traffic analysis, and web application security.',
  jobTitle: 'B.Tech Information Technology Student & Cybersecurity Enthusiast',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: profile.education.institution,
    alternateName: 'AKGEC',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ghaziabad',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
  },
  homeLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ghaziabad',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
  },
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: [
    'Cybersecurity',
    'Network Security',
    'Web Application Security',
    'Traffic Analysis',
    'Vulnerability Assessment',
    'SQL Injection',
    'Nmap',
    'Wireshark',
    'John the Ripper',
    'BeEF',
    'Kali Linux',
    'Python',
    'SOC & Blue Team Fundamentals',
  ],
  mainEntityOfPage: {
    '@id': PROFILE_PAGE_ID,
  },
};

const websiteEntity = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: profile.name,
  alternateName: ['suryanshsec07', 'Suryansh Gupta Portfolio'],
  description:
    'Official portfolio website of Suryansh Gupta (suryanshsec07), B.Tech Information Technology student at AKGEC specializing in cybersecurity, network security, traffic analysis, and web application security.',
  inLanguage: 'en',
  publisher: {
    '@id': PERSON_ID,
  },
  author: {
    '@id': PERSON_ID,
  },
};

function createBreadcrumb(name: string, url: string) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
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
        name,
        item: url,
      },
    ],
  };
}

export const routeSeoMap: Record<SeoRouteKey, RouteSeoConfig> = {
  home: {
    key: 'home',
    path: '/',
    outputFile: 'index.html',
    title: 'Suryansh Gupta | Cybersecurity Enthusiast & IT Student',
    description:
      'Portfolio of Suryansh Gupta (suryanshsec07), B.Tech IT student at AKGEC focused on cybersecurity, network security, traffic analysis, and web security.',
    canonicalUrl: `${SITE_URL}/`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'ProfilePage',
          '@id': PROFILE_PAGE_ID,
          url: `${SITE_URL}/`,
          name: 'Suryansh Gupta | Cybersecurity Enthusiast & IT Student',
          description:
            'Portfolio of Suryansh Gupta (suryanshsec07), B.Tech IT student at AKGEC focused on cybersecurity, network security, traffic analysis, and web security.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
          about: { '@id': PERSON_ID },
          primaryImageOfPage: { '@id': IMAGE_ID },
          dateModified: LAST_MODIFIED,
        },
      ],
    },
  },
  about: {
    key: 'about',
    path: '/about',
    outputFile: 'about.html',
    title: 'About Suryansh Gupta (suryanshsec07) | AKGEC IT & Cybersecurity',
    description:
      'Learn about Suryansh Gupta (suryanshsec07), B.Tech Information Technology student at Ajay Kumar Garg Engineering College (AKGEC), and his cybersecurity focus.',
    canonicalUrl: `${SITE_URL}/about`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'AboutPage',
          '@id': `${SITE_URL}/about#webpage`,
          url: `${SITE_URL}/about`,
          name: 'About Suryansh Gupta (suryanshsec07) | AKGEC IT & Cybersecurity',
          description:
            'Learn about Suryansh Gupta (suryanshsec07), B.Tech Information Technology student at Ajay Kumar Garg Engineering College (AKGEC), and his cybersecurity focus.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_URL}/about#breadcrumb` },
          dateModified: LAST_MODIFIED,
        },
        createBreadcrumb('About', `${SITE_URL}/about`),
      ],
    },
  },
  projects: {
    key: 'projects',
    path: '/projects',
    outputFile: 'projects.html',
    title: 'Cybersecurity Projects — Suryansh Gupta (suryanshsec07)',
    description:
      'Explore cybersecurity projects by Suryansh Gupta (suryanshsec07), including a Python multithreaded Network Port Scanner and MediRoza web app security testing.',
    canonicalUrl: `${SITE_URL}/projects`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_URL}/projects#webpage`,
          url: `${SITE_URL}/projects`,
          name: 'Cybersecurity Projects — Suryansh Gupta (suryanshsec07)',
          description:
            'Explore cybersecurity projects by Suryansh Gupta (suryanshsec07), including a Python multithreaded Network Port Scanner and MediRoza web app security testing.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          mainEntity: { '@id': `${SITE_URL}/projects#list` },
          breadcrumb: { '@id': `${SITE_URL}/projects#breadcrumb` },
          dateModified: LAST_MODIFIED,
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/projects#list`,
          name: 'Suryansh Gupta Cybersecurity Projects',
          itemListElement: projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'SoftwareSourceCode',
              name: project.title,
              description: project.description,
              codeRepository: project.githubUrl,
              url: project.githubUrl,
              author: { '@id': PERSON_ID },
              keywords: [...project.technologies, ...project.skills].join(', '),
            },
          })),
        },
        createBreadcrumb('Projects', `${SITE_URL}/projects`),
      ],
    },
  },
  experience: {
    key: 'experience',
    path: '/experience',
    outputFile: 'experience.html',
    title: 'Experience & Internships — Suryansh Gupta (suryanshsec07)',
    description:
      'Cybersecurity internships, Google Gemini Student Ambassador role, and AKGEC mentoring experience of Suryansh Gupta across VOIS, NetworkWalks, and Campus Connect.',
    canonicalUrl: `${SITE_URL}/experience`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/experience#webpage`,
          url: `${SITE_URL}/experience`,
          name: 'Experience & Internships — Suryansh Gupta (suryanshsec07)',
          description:
            'Cybersecurity internships, Google Gemini Student Ambassador role, and AKGEC mentoring experience of Suryansh Gupta across VOIS, NetworkWalks, and Campus Connect.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_URL}/experience#breadcrumb` },
          dateModified: LAST_MODIFIED,
        },
        createBreadcrumb('Experience', `${SITE_URL}/experience`),
      ],
    },
  },
  skills: {
    key: 'skills',
    path: '/skills',
    outputFile: 'skills.html',
    title: 'Technical Skills — Suryansh Gupta (suryanshsec07)',
    description:
      'Technical skills of Suryansh Gupta (suryanshsec07) in network security, web application security, Nmap, Wireshark, John the Ripper, Kali Linux, and Python.',
    canonicalUrl: `${SITE_URL}/skills`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/skills#webpage`,
          url: `${SITE_URL}/skills`,
          name: 'Technical Skills — Suryansh Gupta (suryanshsec07)',
          description:
            'Technical skills of Suryansh Gupta (suryanshsec07) in network security, web application security, Nmap, Wireshark, John the Ripper, Kali Linux, and Python.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_URL}/skills#breadcrumb` },
          dateModified: LAST_MODIFIED,
        },
        createBreadcrumb('Skills', `${SITE_URL}/skills`),
      ],
    },
  },
  certifications: {
    key: 'certifications',
    path: '/certifications',
    outputFile: 'certifications.html',
    title: 'Certifications & Achievements — Suryansh Gupta (suryanshsec07)',
    description:
      'Verified cybersecurity certifications and achievements of Suryansh Gupta (suryanshsec07), including CNSF, TryHackMe, Tata Forage, Cisco, and Google recognition.',
    canonicalUrl: `${SITE_URL}/certifications`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/certifications#webpage`,
          url: `${SITE_URL}/certifications`,
          name: 'Certifications & Achievements — Suryansh Gupta (suryanshsec07)',
          description:
            'Verified cybersecurity certifications and achievements of Suryansh Gupta (suryanshsec07), including CNSF, TryHackMe, Tata Forage, Cisco, and Google recognition.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_URL}/certifications#breadcrumb` },
          dateModified: LAST_MODIFIED,
        },
        createBreadcrumb('Certifications', `${SITE_URL}/certifications`),
      ],
    },
  },
  contact: {
    key: 'contact',
    path: '/contact',
    outputFile: 'contact.html',
    title: 'Contact Suryansh Gupta (suryanshsec07) | Cybersecurity Portfolio',
    description:
      'Contact Suryansh Gupta (suryanshsec07) via email, LinkedIn, or GitHub for cybersecurity internships, Blue Team/SOC opportunities, and technical collaboration.',
    canonicalUrl: `${SITE_URL}/contact`,
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        websiteEntity,
        personEntity,
        {
          '@type': 'ContactPage',
          '@id': `${SITE_URL}/contact#webpage`,
          url: `${SITE_URL}/contact`,
          name: 'Contact Suryansh Gupta (suryanshsec07) | Cybersecurity Portfolio',
          description:
            'Contact Suryansh Gupta (suryanshsec07) via email, LinkedIn, or GitHub for cybersecurity internships, Blue Team/SOC opportunities, and technical collaboration.',
          inLanguage: 'en',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_URL}/contact#breadcrumb` },
          dateModified: LAST_MODIFIED,
        },
        createBreadcrumb('Contact', `${SITE_URL}/contact`),
      ],
    },
  },
  notFound: {
    key: 'notFound',
    path: '/404',
    outputFile: '404.html',
    title: 'Page Not Found — Suryansh Gupta (suryanshsec07)',
    description: "The requested page does not exist on Suryansh Gupta's portfolio.",
    canonicalUrl: null,
    robots: 'noindex, nofollow',
    ogType: 'website',
    jsonLd: null,
  },
};
