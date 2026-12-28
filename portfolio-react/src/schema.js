// JSON-LD for the home page, built from the same data as the visible content.
import { FEATURED, SIDE, AGENCY, SERVICES, FAQ, SOCIALS } from './data.js';

const SITE = 'https://mohamedsinan.tech';
const ME = { '@id': `${SITE}/#person` };

const PERSON = {
  '@type': 'Person', '@id': `${SITE}/#person`, name: 'Mohamed Sinan Tharammal', alternateName: ['Mohamed Sinan', 'Mohamed Sinan T', 'Mohamed Sinan.T'], givenName: 'Mohamed Sinan', familyName: 'Tharammal', url: `${SITE}/`, mainEntityOfPage: `${SITE}/about/`, image: `${SITE}/og/mohamed-sinan-portrait.jpg`,
  jobTitle: ['Full Stack Web Developer', 'Python Developer', 'Software Developer'], email: 'mohamedsinan9400@gmail.com',
  description: 'Freelance web and software developer in Kerala, India, building business websites, online stores, web apps and AI features.',
  disambiguatingDescription: 'Web developer from Malappuram, Kerala, India. Not the athlete or the footballers with a similar name.',
  address: { '@type': 'PostalAddress', addressLocality: 'Malappuram', addressRegion: 'Kerala', addressCountry: 'IN' },
  worksFor: { '@type': 'Organization', name: 'CreativHeads Agency' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Indira Gandhi National Open University' },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'Prompt Engineering for Everyone', recognizedBy: { '@type': 'Organization', name: 'IBM Developer Skills Network' } },
    { '@type': 'EducationalOccupationalCredential', name: 'Generative AI Mastermind', recognizedBy: { '@type': 'Organization', name: 'Outskill' } },
  ],
  knowsAbout: ['Web development', 'Software development', 'Python', 'Django', 'Django REST Framework', 'FastAPI', 'React', 'PostgreSQL', 'LangGraph', 'LangChain', 'AI agents', 'Retrieval-augmented generation', 'Docker', 'AWS', 'WordPress', 'Elementor', 'WooCommerce', 'Shopify'],
  sameAs: SOCIALS,
};

// Adds the official profiles wherever a page's own JSON-LD names him, so every page points to the same person.
export const withProfiles = node => {
  if (Array.isArray(node)) return node.map(withProfiles);
  if (!node || typeof node !== 'object') return node;
  const out = Object.fromEntries(Object.entries(node).map(([k, v]) => [k, withProfiles(v)]));
  return out['@type'] === 'Person' && out['@id'] === ME['@id'] ? { ...out, alternateName: PERSON.name, sameAs: SOCIALS } : out;
};

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Mohamed Sinan', alternateName: ['Mohamed Sinan Tharammal', 'mohamedsinan.tech'], inLanguage: 'en', publisher: ME },
    { '@type': 'WebPage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: 'Mohamed Sinan, freelance web and software developer', isPartOf: { '@id': `${SITE}/#website` }, about: ME, primaryImageOfPage: `${SITE}/og/mohamed-sinan-portrait.jpg` },
    PERSON,
    ...SERVICES.map(s => ({ '@type': 'Service', '@id': `${SITE}${s.href}#service`, name: s.name, description: s.desc, url: SITE + s.href, provider: ME, areaServed: ['Malappuram', 'Kerala', 'India', 'Worldwide'] })),
    {
      '@type': 'ItemList', name: 'Projects by Mohamed Sinan',
      itemListElement: [...FEATURED, ...SIDE].map((p, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'CreativeWork', name: p.name, description: p.desc, url: p.live || p.code, image: SITE + p.img, creator: ME, keywords: (p.tags || p.stack).join(', ') },
      })),
    },
    { '@type': 'FAQPage', '@id': `${SITE}/#faq`, mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

// JSON-LD for /work/. Agency projects are listed without a creator, the credit stays with the agency.
export const workSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    PERSON,
    {
      '@type': 'CollectionPage', '@id': `${SITE}/work/#page`, url: `${SITE}/work/`, name: 'All projects by Mohamed Sinan', isPartOf: { '@id': `${SITE}/#website` }, about: ME,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [...FEATURED, ...AGENCY.flatMap(g => g.items), ...SIDE].map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.live || p.code })),
      },
    },
    { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Work', '/work/']].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) },
  ],
};

// JSON-LD for /about/, the page that says who he is.
export const aboutSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'ProfilePage', '@id': `${SITE}/about/#page`, url: `${SITE}/about/`, name: 'About Mohamed Sinan Tharammal', isPartOf: { '@id': `${SITE}/#website` }, mainEntity: ME },
    PERSON,
    { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['About', '/about/']].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) },
  ],
};
