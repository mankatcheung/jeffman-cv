export type Project = { name: string; description: string; tech: string[]; repo?: string; demo?: string }

// Selected work drawn from my experience (no public repos listed yet).
export const projects: Project[] = [
  {
    name: 'Scribo Clinical Management System',
    description:
      'Clinic platform for private and beauty clinics in Hong Kong: patient records, appointments, drug inventory with interaction/allergy warnings, billing and reporting. 10+ clinics, 100+ daily users.',
    tech: ['React.js', 'Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'MongoDB', 'AWS'],
    demo: 'https://www.scribo.com.hk/en',
  },
  {
    name: 'E-commerce Platforms',
    description: 'Online store platforms delivered through agency partnerships, powering 100+ stores.',
    tech: ['Node.js', 'React.js', 'Next.js', 'MongoDB', 'Typesense'],
  },
  {
    name: 'Booking & Internal Management Systems',
    description:
      'Booking systems for dance studios and boxing clubs; management tools for housing agents, warehouses and insurance agencies, including staff bonus workflows.',
    tech: ['Node.js', 'Koa.js', 'React.js', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'Instagram Media Android App',
    description: 'Android app to download and manage media via the Instagram API; generated over £200k in revenue.',
    tech: ['Android', 'Java'],
  },
  {
    name: 'MaVie',
    description: 'Lifestyle social network for the Chinese market (fashion, travel, fine dining, luxury). Lead on the iOS app.',
    tech: ['iOS', 'Swift'],
  },
  {
    name: 'Navicat Monitor Portal',
    description: 'Frontend contribution to a web portal for monitoring database metrics and performance.',
    tech: ['Vue.js'],
  },
]
