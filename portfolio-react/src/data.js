// All portfolio content that repeats lives here. Edit this file to update the site.
export const FEATURED = [
  {
    c: '#ff4d73', name: 'Resiko', kind: 'AI resume optimization agent', cat: 'AI · Full stack', img: '/assets/resiko.webp',
    desc: 'Scores a resume against a job description, then improves it in a loop. ATS scoring, cover letters, missing-skills analysis and a builder with 9 templates, streamed live over SSE.',
    tags: ['React', 'FastAPI', 'LangGraph', 'Groq', 'PostgreSQL'],
    live: 'https://resiko.app/', code: 'https://github.com/agenitic-lab/Resume-Agent',
  },
  {
    c: '#3f63ff', name: 'Aivent', kind: 'Universal event operating system', cat: 'Microservices', img: '/assets/aivent.webp',
    desc: 'Event planning, vendor coordination and live operations in one place. AI planning on a Hybrid RAG engine, WebSocket chat, payments, and dashboards for admins, vendors and customers.',
    tags: ['Django', 'DRF', 'React', 'Docker', 'Kubernetes', 'LangChain'],
    code: 'https://github.com/sinan-prvt/Aivent_frontend',
  },
  {
    c: '#ffc94a', name: 'Hopyfy Cart', kind: 'Scalable multi-vendor store', cat: 'E-commerce', img: '/assets/hopyfycart.webp',
    desc: 'An e-commerce platform with multi-vendor support, integrated payments and a streamlined shopping experience.',
    tags: ['React', 'DRF', 'Razorpay'],
    code: 'https://github.com/sinan-prvt/Hopyfy_Cart',
  },
];

export const SIDE = [
  { name: 'Chilavu', kind: 'Expense tracker', img: '/assets/chilavu.webp', stack: ['Django', 'DRF', 'PostgreSQL'], desc: 'Installable expense tracker with budgets, savings goals, loans, recurring entries and CSV export.', live: 'https://chilavu.vercel.app/', code: 'https://github.com/sinan-prvt/Chilavu' },
  { name: 'Amal & Samrin', kind: 'Wedding invitation', img: '/assets/amal.webp', stack: ['React 19', 'Vite', 'Framer Motion'], desc: 'Wedding invitation that opens from a wax-sealed envelope, with music, countdown and guest love taps.', live: 'https://amal-samrin-wedding.vercel.app/', code: 'https://github.com/sinan-prvt/Amal-Samrin-Wedding' },
  { name: 'Raeza & Ashwin', kind: 'Wedding invitation', img: '/assets/raeza.webp', stack: ['React 19', 'Vite', 'CSS'], desc: 'Dark and gold wedding reception invitation with a countdown, photo gallery and venue map.', live: 'https://raeza-ashwin-wedding.vercel.app/', code: 'https://github.com/sinan-prvt/Raeza-Ashwin-Wedding' },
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
  { name: 'Backend & APIs', desc: 'Secure, documented REST APIs in Django, DRF and FastAPI.', items: ['Django / DRF', 'FastAPI', 'PostgreSQL', 'JWT & OAuth', 'Swagger docs'], img: '/assets/aivent.webp', c: '#ff5a2e' },
  { name: 'Full-stack web apps', desc: 'React interfaces wired to the backend I build for them.', items: ['React', 'Redux', 'Tailwind CSS', 'Dashboards', 'Payments'], img: '/assets/taskio.webp', c: '#ffc94a' },
  { name: 'AI agents', desc: 'LLM features that plan, act and check their own work.', items: ['LangGraph', 'LangChain', 'RAG', 'Groq', 'Live streaming'], img: '/assets/resiko.webp', c: '#3ddc97' },
  { name: 'E-commerce & WordPress', desc: 'Custom stores and themes that are easy to run day to day.', items: ['WordPress', 'WooCommerce', 'Shopify', 'Razorpay', 'Theme work'], img: '/assets/smfootware.webp', c: '#6c8cff' },
];

export const STEPS = [
  { name: 'Brief', when: 'First', desc: 'We talk through goals, users and constraints, and agree on what done looks like.' },
  { name: 'Plan', when: 'Next', desc: 'Data models, API contracts and screens, mapped out before the heavy coding starts.' },
  { name: 'Build', when: 'Then', desc: 'Backend and frontend built together, with progress you can open and test.' },
  { name: 'Ship', when: 'Last', desc: 'Deployed, documented and handed over so your team can run it.' },
];

// Newest posts from /blog. min = reading time in minutes.
export const NOTES = [
  { date: 'Oct 2026', tag: 'AI agents', min: 8, title: 'Building an AI agent with LangGraph, FastAPI and SSE', desc: 'Score, rewrite, re-score, and stream every step to React.', img: '/assets/resiko.webp', href: '/blog/langgraph-fastapi-ai-agent-sse/' },
  { date: 'Oct 2026', tag: 'Django', min: 7, title: 'Django REST Framework performance: a practical checklist', desc: 'The order I work in when an API needs to be faster.', img: '/assets/taskio.webp', href: '/blog/django-rest-api-performance-checklist/' },
  { date: 'Oct 2026', tag: 'Freelancing', min: 7, title: 'Hiring a freelance Django developer: a practical guide', desc: 'The brief, fixed price vs hourly, questions to ask and red flags.', img: '/assets/aivent.webp', href: '/blog/hire-freelance-django-developer/' },
];

// group: b = backend & AI, f = frontend, d = devops & tools
export const TOOLS = [
  ['Python', 'b'], ['Django', 'b'], ['FastAPI', 'b'], ['DRF', 'b'], ['PostgreSQL', 'b'], ['LangGraph', 'b'], ['LangChain', 'b'], ['Agentic AI', 'b'], ['Groq', 'b'], ['SQLAlchemy', 'b'], ['Pydantic', 'b'], ['Celery', 'b'], ['Pytest', 'b'],
  ['React', 'f'], ['Redux', 'f'], ['JavaScript', 'f'], ['HTML', 'f'], ['CSS', 'f'], ['Tailwind CSS', 'f'], ['Axios', 'f'], ['Jinja', 'f'], ['Vitest', 'f'],
  ['Docker', 'd'], ['Kubernetes', 'd'], ['AWS', 'd'], ['Nginx', 'd'], ['Redis', 'd'], ['RabbitMQ', 'd'], ['Git', 'd'], ['GitHub', 'd'], ['Swagger', 'd'], ['Postman', 'd'], ['Jira', 'd'], ['Boto3', 'd'], ['Vercel', 'd'], ['Netlify', 'd'], ['Render', 'd'], ['PythonAnywhere', 'd'],
];
