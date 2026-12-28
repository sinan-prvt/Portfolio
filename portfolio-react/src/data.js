// All portfolio content that repeats lives here. Edit this file to update the site.
export const FEATURED = [
  {
    c: '#f5b301', name: 'Chirago', kind: 'Website builder for local businesses', cat: 'SaaS · Full stack', img: '/assets/chirago.webp',
    short: 'Pick a template, add your details and publish a business website with its own QR code.',
    desc: 'Local businesses pick a template, edit it with a live preview and publish a website with its own QR code. It also handles GST invoices, customer follow-ups, loyalty cards and AI-written marketing copy.',
    tags: ['React', 'TypeScript', 'Django', 'DRF', 'Razorpay'],
    live: 'https://chiragoo.vercel.app/', // repo is private, so no code link
  },
  {
    c: '#ff4d73', name: 'Resiko', kind: 'AI resume optimization agent', cat: 'AI · Full stack', img: '/assets/resiko.webp',
    short: 'Scores a resume against a job description, then improves it in a loop.',
    desc: 'Scores a resume against a job description, then improves it in a loop. ATS scoring, cover letters, missing-skills analysis and a builder with 9 templates, streamed live over SSE.',
    tags: ['React', 'FastAPI', 'LangGraph', 'Groq', 'PostgreSQL'],
    live: 'https://resiko.app/', code: 'https://github.com/agenitic-lab/Resume-Agent',
  },
  {
    c: '#2fa36b', name: 'Orion Resto Cafe', kind: 'Restaurant website, Tirur', cat: 'WordPress · Restaurant', img: '/assets/orion.webp',
    short: 'Restaurant site with the full menu, directions and table booking on WhatsApp.',
    desc: 'A restaurant in Tirur, Kerala. Visitors can browse the menu by category, see the opening hours, get directions and book a table on WhatsApp.',
    tags: ['WordPress', 'Elementor', 'WhatsApp booking'],
    live: 'https://orionrestocafe.com/',
  },
  {
    c: '#a8cf3a', name: 'Eranad Traders', kind: 'Ayurvedic raw materials supplier', cat: 'WordPress · Business', img: '/assets/eranad.webp',
    short: 'Supplier website with product categories and bulk quote requests.',
    desc: 'A Kerala supplier of herbs, spices and Ayurvedic raw materials. Buyers can look through the product categories and ask for a bulk quote by form, phone or WhatsApp.',
    tags: ['WordPress', 'Elementor', 'WhatsApp'],
    live: 'https://eranadtraders.com/',
  },
];

export const SIDE = [
  { name: 'Ryvost', kind: 'Creative studio website', img: '/assets/ryvost.webp', stack: ['WordPress', 'Elementor'], desc: 'Studio site with a full-screen landscape hero, project pages, services and a blog.', live: 'https://ryvost.com/' },
  { name: 'SKSSF Puthupparamba', kind: 'Community website', img: '/assets/skssf.webp', stack: ['Django', 'PostgreSQL', 'Docker'], desc: 'Website for a student federation unit, with programs, gallery, donations and a dashboard for its admins.', live: 'https://www.skssfputhupparamba.in/' },
  { name: 'Chilavu', kind: 'Expense tracker', img: '/assets/chilavu.webp', stack: ['Django', 'DRF', 'PostgreSQL'], desc: 'Installable expense tracker with budgets, savings goals, loans, recurring entries and CSV export.', live: 'https://chilavu.vercel.app/', code: 'https://github.com/sinan-prvt/Chilavu' },
  // Concept sites: the brands are made up. Only Ottrah has a public repo.
  { name: 'Garavo', kind: '3D car showroom concept', img: '/assets/garavo.webp', stack: ['Next.js', 'Three.js', 'GSAP'], desc: 'Walk around seven cars, change the paint, race them and watch the air move in a wind tunnel.', live: 'https://garavo.vercel.app/' },
  { name: 'Backwater Wedding', kind: '3D wedding invitation concept', img: '/assets/backwater.webp', stack: ['Three.js', 'Vite', 'Lenis'], desc: 'An invitation you walk through: twelve chapters on the Kerala backwaters, from sunrise to fireworks.', live: 'https://backwater-wedding-psi.vercel.app/' },
  { name: 'Resto', kind: '3D burger restaurant concept', img: '/assets/resto.webp', stack: ['Three.js', 'Cannon-es', 'Vite'], desc: 'Swipe a combo, stack a burger, pull a slice of pizza and watch the order being packed.', live: 'https://resto-burger.vercel.app/' },
  { name: 'Nuruk', kind: '3D potato chip brand concept', img: '/assets/nuruk.webp', stack: ['Three.js', 'Vite', 'Lenis'], desc: 'Seven Kerala-leaning flavours in 3D packs, with a build-your-own box of three.', live: 'https://nuruk-chips.vercel.app/' },
  { name: 'Ottrah Parfums', kind: '3D perfume house concept', img: '/assets/ottrah.webp', stack: ['Three.js', 'GSAP', 'Vite'], desc: 'Ten scents and one 3D bottle that travels through the whole page as you scroll.', live: 'https://sinan-prvt.github.io/ottrah/', code: 'https://github.com/sinan-prvt/ottrah' },
  { name: 'Amal & Samrin', kind: 'Wedding invitation', img: '/assets/amal.webp', stack: ['React 19', 'Vite', 'Framer Motion'], desc: 'Wedding invitation that opens from a wax-sealed envelope, with music, countdown and guest love taps.', live: 'https://amal-samrin-wedding.vercel.app/', code: 'https://github.com/sinan-prvt/Amal-Samrin-Wedding' },
  { name: 'Raeza & Ashwin', kind: 'Wedding invitation', img: '/assets/raeza.webp', stack: ['React 19', 'Vite', 'CSS'], desc: 'Dark and gold wedding reception invitation with a countdown, photo gallery and venue map.', live: 'https://raeza-ashwin-wedding.vercel.app/', code: 'https://github.com/sinan-prvt/Raeza-Ashwin-Wedding' },
  { name: 'Aivent', kind: 'Event planning platform', img: '/assets/aivent.webp', stack: ['Django', 'React', 'Kubernetes'], desc: 'Event planning, vendor coordination and live operations, with AI planning, chat and payments.', code: 'https://github.com/sinan-prvt/Aivent_frontend' },
  { name: 'Hopyfy Cart', kind: 'Multi-vendor online store', img: '/assets/hopyfycart.webp', stack: ['React', 'DRF', 'Razorpay'], desc: 'E-commerce platform with multi-vendor support, payments and a simple shopping flow.', code: 'https://github.com/sinan-prvt/Hopyfy_Cart' },
  { name: 'SM Footwear', kind: 'Premium digital catalog', img: '/assets/smfootware.webp', stack: ['React', 'Django', 'Supabase'], desc: 'Mobile-first storefront and inventory with live search and WhatsApp deep-linking.', live: 'https://sm-footware-store.vercel.app/', code: 'https://github.com/sinan-prvt/SmFootware' },
  { name: 'SpeakWell', kind: 'English academy website', img: '/assets/speakwell.webp', stack: ['React 19', 'Vite', 'CSS'], desc: 'Promo site with a 3D tilt card, animated counters and WhatsApp enrollment.', live: 'https://speakwellenglish.vercel.app/', code: 'https://github.com/sinan-prvt/SpeakWell' },
  { name: 'Taskio', kind: 'Full-stack task manager', img: '/assets/taskio.webp', stack: ['React', 'Django', 'JWT'], desc: 'Task dashboard with optimistic updates, filtering, sorting and CSV export.', live: 'https://taskio-ecru.vercel.app/', code: 'https://github.com/sinan-prvt/task-management-system' },
  { name: 'Skilloria', kind: 'Mini LMS', img: '/assets/student.webp', stack: ['Django', 'PostgreSQL', 'Render'], desc: 'Courses, lessons, enrollment and progress dashboards for students and admins.', code: 'https://github.com/sinan-prvt/Student_Management' },
  { name: 'Medi Sync', kind: 'Hospital management', img: '/assets/medisync.webp', stack: ['Django', 'SQLite', 'Bootstrap'], desc: 'Browse departments and doctors, book appointments online, with an admin panel for staff.', code: 'https://github.com/sinan-prvt/MediSync' },
];

// Work done at CreativHeads Agency. Keep the credit to the agency.
export const AGENCY = [
  { title: 'Client websites', items: [
    { name: 'Dentcom', kind: 'Dental clinic, Kottakkal', img: '/assets/dentcom.webp', desc: 'Presents every treatment clearly and makes booking an appointment simple.', live: 'https://dentcom.in/' },
    { name: 'Haircom', kind: 'Hair transplant clinic, Kottakkal', img: '/assets/haircom.webp', desc: 'Explains hair restoration treatments and leads patients to a consultation.', live: 'https://haircom.in/' },
    { name: 'Fashionic', kind: 'Beauty lounge, Kozhikode', img: '/assets/fashionic.webp', desc: 'Salon site with filterable services, a menu page and WhatsApp booking.', live: 'https://fashionicbeauty.com/' },
  ] },
  { title: 'In-house products', items: [
    { name: 'Pulse', kind: 'Ad reporting', img: '/assets/pulse.webp', desc: 'Live ad reports, AI reviews, budget pacing and client-ready PDFs.', live: 'https://pulse.creativheads.com/' },
    { name: 'Relay', kind: 'Shared inbox', img: '/assets/relay.webp', desc: 'WhatsApp, Instagram, Messenger, email and web chat in one AI-assisted inbox.', live: 'https://relay.creativheads.com/' },
    { name: 'Climb', kind: 'SEO studio', img: '/assets/climb.webp', desc: 'Audits, AI fixes, content and client reports, with approval at every step.', live: 'https://climb.creativheads.com/' },
    { name: 'BrandRoom', kind: 'Brand knowledge', img: '/assets/brandroom.webp', desc: 'Every client\u2019s voice, facts and files in one place, shared through an API.', live: 'https://brandroom.creativheads.com/' },
  ] },
];

export const SERVICES = [
  { href: '/services/ecommerce-wordpress-developer/', name: 'Websites & online stores', desc: 'Business websites and stores that are easy to run day to day.', items: ['WordPress', 'WooCommerce', 'Shopify', 'Razorpay', 'Theme work'], img: '/assets/svc-stores.webp', c: '#6c8cff' },
  { href: '/services/react-full-stack-developer/', name: 'Full-stack web apps', desc: 'React interfaces wired to the backend I build for them.', items: ['React', 'Redux', 'Tailwind CSS', 'Dashboards', 'Payments'], img: '/assets/svc-apps.webp', c: '#ffc94a' },
  { href: '/services/django-fastapi-developer/', name: 'Backend & APIs', desc: 'Secure, documented REST APIs in Django, DRF and FastAPI.', items: ['Django / DRF', 'FastAPI', 'PostgreSQL', 'JWT & OAuth', 'Swagger docs'], img: '/assets/svc-backend.webp', c: '#ff5a2e' },
  { href: '/services/ai-agent-developer/', name: 'AI agents', desc: 'LLM features that plan, act and check their own work.', items: ['LangGraph', 'LangChain', 'RAG', 'Groq', 'Live streaming'], img: '/assets/svc-agents.webp', c: '#3ddc97' },
];

export const STEPS = [
  { name: 'Brief', when: 'First', desc: 'We talk through goals, users and constraints, and agree on what done looks like.' },
  { name: 'Plan', when: 'Next', desc: 'Data models, API contracts and screens, mapped out before the heavy coding starts.' },
  { name: 'Build', when: 'Then', desc: 'Backend and frontend built together, with progress you can open and test.' },
  { name: 'Ship', when: 'Last', desc: 'Deployed, documented and handed over so your team can run it.' },
];

// Newest posts from /blog. min = reading time in minutes.
export const NOTES = [
  { date: 'Dec 2026', tag: 'Hiring', min: 3, title: 'How to find the best web developer in Kerala', desc: 'Seven checks to make before you pay anyone, me included.', img: '/assets/post-kerala.webp', href: '/blog/best-web-developer-kerala/' },
  { date: 'Oct 2026', tag: 'AI agents', min: 8, title: 'Building an AI agent with LangGraph, FastAPI and SSE', desc: 'Score, rewrite, re-score, and stream every step to React.', img: '/assets/post-agent.webp', href: '/blog/langgraph-fastapi-ai-agent-sse/' },
  { date: 'Oct 2026', tag: 'Django', min: 7, title: 'Django REST Framework performance: a practical checklist', desc: 'The order I work in when an API needs to be faster.', img: '/assets/post-django.webp', href: '/blog/django-rest-api-performance-checklist/' },
  { date: 'Oct 2026', tag: 'Freelancing', min: 7, title: 'Hiring a freelance Django developer: a practical guide', desc: 'The brief, fixed price vs hourly, questions to ask and red flags.', img: '/assets/post-hire.webp', href: '/blog/hire-freelance-django-developer/' },
];

// Facts on /about/, also used in the structured data. Keep every line true.
export const PROFILE = {
  facts: [
    ['Full name', 'Mohamed Sinan Tharammal'],
    ['Also written', 'Mohamed Sinan, Mohamed Sinan T, Mohamed Sinan.T'],
    ['Work', 'Freelance web developer, full stack developer'],
    ['Based in', 'Malappuram, Kerala, India'],
    ['Works at', 'CreativHeads Agency'],
    ['Main tools', 'Python, Django, FastAPI, React, WordPress, Shopify, LangGraph'],
    ['Projects shipped', '21'],
  ],
  jobs: [['CreativHeads Agency', 'Web Developer', 'July 2026 to now'], ['Bridgeon', 'Software Developer Intern', 'May 2025 to July 2026']],
  study: [['Indira Gandhi National Open University (IGNOU)', 'Bachelor of Computer Applications', 'July 2025 to now'], ['PKMMHSS Edarikode', 'Higher Secondary Education', '2023 to 2025']],
};

// Questions people (and AI assistants) ask. Shown on the page and used in the structured data, so keep every answer true.
// Official profiles. The build adds these to the structured data on every page.
export const SOCIALS = ['https://www.linkedin.com/in/mohamedsinann', 'https://github.com/sinan-prvt', 'https://www.instagram.com/your.sinan/'];

export const FAQ = [
  ['Who is Mohamed Sinan?', 'Mohamed Sinan Tharammal, also written Mohamed Sinan T, is a freelance web developer in Malappuram, Kerala. He builds business websites, online stores and web apps, using Django, FastAPI and React, and AI agents with LangGraph. He works as a web developer at CreativHeads Agency and has shipped 21 projects, including Chirago, a website builder for local businesses, and Resiko, an AI resume optimization agent.'],
  ['Is he a web developer or a software developer?', 'Both. He is a full stack web and software developer based in Malappuram, Kerala. He builds websites and online stores, and the software behind them: APIs, databases, dashboards and AI features.'],
  ['Is he available for freelance work?', 'Yes. He takes on freelance website, online store and web app projects, working remotely from Kerala (UTC+5:30) with clients anywhere. The working day overlaps with the Gulf and Europe, and a morning or evening call works for the US.'],
  ['What can he build?', 'REST APIs and backends in Django, Django REST Framework and FastAPI, full-stack web apps with React, AI agents and RAG features with LangGraph and LangChain, and online stores with WooCommerce, Shopify or a custom Django backend.'],
  ['How much does a project cost?', 'It depends on the scope, so the price comes after the brief. A clear, stable scope suits a fixed price split into milestones. Open-ended work or fixes to an existing codebase suit an hourly rate.'],
  ['Can he fix or speed up an existing Django app?', 'Yes. He measures the slow endpoints first, then works through N+1 queries, indexes, pagination, caching and background jobs. At Bridgeon, query and PostgreSQL tuning improved API response time by 20%.'],
  ['Which online profiles belong to Mohamed Sinan?', 'His official website is mohamedsinan.tech. His official profiles are LinkedIn (mohamedsinann), GitHub (sinan-prvt) and Instagram (your.sinan).'],
  ['How do I start a project with him?', 'Send a short brief on WhatsApp, through the contact form or by email: the goal, the must-have features, what already exists, and your deadline and budget range. After that come a plan, a build you can open and test, and a documented handover.'],
];

// group: b = backend & AI, f = frontend, d = devops & tools
export const TOOLS = [
  ['Python', 'b'], ['Django', 'b'], ['FastAPI', 'b'], ['DRF', 'b'], ['PostgreSQL', 'b'], ['LangGraph', 'b'], ['LangChain', 'b'], ['Agentic AI', 'b'], ['Groq', 'b'], ['SQLAlchemy', 'b'], ['Pydantic', 'b'], ['Celery', 'b'], ['Pytest', 'b'],
  ['React', 'f'], ['Redux', 'f'], ['JavaScript', 'f'], ['HTML', 'f'], ['CSS', 'f'], ['Tailwind CSS', 'f'], ['Axios', 'f'], ['Jinja', 'f'], ['Vitest', 'f'],
  ['Docker', 'd'], ['Kubernetes', 'd'], ['AWS', 'd'], ['Nginx', 'd'], ['Redis', 'd'], ['RabbitMQ', 'd'], ['Git', 'd'], ['GitHub', 'd'], ['Swagger', 'd'], ['Postman', 'd'], ['Jira', 'd'], ['Boto3', 'd'], ['Vercel', 'd'], ['Netlify', 'd'], ['Render', 'd'], ['PythonAnywhere', 'd'],
];
