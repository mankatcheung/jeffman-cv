export type Job = {
  company: string
  role: string
  location: string
  period: string
  summary: string
  highlights: string[]
  tech: string[]
  url?: string
}

export const experience: Job[] = [
  {
    company: 'FetchAppTech Limited',
    role: 'Co-founder & Software Developer',
    location: 'Hong Kong',
    period: 'Oct 2018 — Present',
    summary:
      'Software vendor partnering with digital service agencies to identify and deliver software for their clients, with a focus on full-cycle product development and implementation.',
    highlights: [
      'Built booking systems for dance studios and boxing clubs.',
      'Delivered e-commerce platforms powering 100+ online stores.',
      'Created internal management systems for housing agents, warehouses and insurance agencies.',
      'Developed client and staff record management systems, plus staff bonus distribution workflows and admin tools.',
      'Worked across backend, frontend and infrastructure: architecture, implementation, deployment and ongoing maintenance.',
    ],
    tech: ['Node.js', 'Express.js', 'Koa.js', 'GraphQL', 'REST APIs', 'Microservices', 'MongoDB', 'PostgreSQL', 'Typesense', 'Nginx', 'React.js', 'Next.js', 'Tailwind CSS', 'Ant Design', 'Material Design', 'AWS', 'GCP', 'Vercel', 'Docker', 'CI/CD'],
  },
  {
    company: 'Scribo Limited',
    role: 'Co-founder & Software Developer',
    location: 'Hong Kong',
    period: 'Mar 2021 — Feb 2025',
    url: 'https://www.scribo.com.hk/en',
    summary:
      'Co-founded with pharmacist friends to build a clinical management system for private and beauty clinics in Hong Kong. Worked closely with pharmacists, nurses and doctors to turn real-world pain points into product requirements.',
    highlights: [
      'Accepted into the HKSTP Incubation Programme and secured over £100k in funding.',
      'Grew the platform to 10+ clinics and 100+ daily active users.',
      'Shipped patient records, out-patient workflows, appointment scheduling, drug stock and inventory, drug interaction and allergy warnings, invoicing and billing, custom letter templates, and financial reporting.',
      'Sold my shares and left to relocate to the UK; the product continues to serve clinics in Hong Kong.',
    ],
    tech: ['Node.js', 'Express.js', 'Koa.js', 'GraphQL', 'REST APIs', 'Microservices', 'MongoDB', 'PostgreSQL', 'Typesense', 'Nginx', 'React.js', 'Next.js', 'Tailwind CSS', 'Ant Design', 'Material Design', 'AWS', 'GCP', 'Vercel', 'Docker', 'CI/CD'],
  },
  {
    company: 'PremiumSoft CyberTech Limited / MaVie',
    role: 'Software Developer',
    location: 'Hong Kong / Shanghai, China',
    period: 'Apr 2014 — Aug 2017',
    summary:
      'PremiumSoft is the company behind Navicat, a widely used database development and administration tool. Worked across web, mobile and frontend development within PremiumSoft and its subsidiary MaVie.',
    highlights: [
      'Started on the Joomla-based company website (PHP), then joined a new innovation team launching digital products.',
      'Contributed to an Android app for downloading and managing media via the Instagram API, which generated over £200k in revenue.',
      'Relocated to Shanghai in 2016 for six months to build MaVie, a lifestyle social network for the Chinese market; mainly responsible for the iOS app in Swift.',
      'Contributed to the frontend of Navicat Monitor, a Vue.js web portal for monitoring database metrics and performance.',
    ],
    tech: ['PHP', 'Joomla CMS', 'Android', 'Java', 'iOS', 'Swift', 'Vue.js'],
  },
]
