import { ArrowUpRight } from 'lucide-react'
import Section from './Section'
import { projects } from '../data/projects'

export default function Projects() {
  const [lead, ...rest] = projects
  return (
    <Section id="projects" title="Projects">
      <article className="rounded-2xl border border-line bg-card p-6">
        <h3 className="flex items-center gap-2 text-xl font-medium">
          {lead.name}
          {lead.demo && <a href={lead.demo} aria-label={`${lead.name} website`} className="text-muted transition-colors duration-150 hover:text-fg"><ArrowUpRight size={18} strokeWidth={1.5} /></a>}
        </h3>
        <p className="mt-3 max-w-2xl text-fg2">{lead.description}</p>
        <p className="mt-4 font-mono text-xs leading-5 text-muted">{lead.tech.join(' · ')}</p>
      </article>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {rest.map((p) => (
          <li key={p.name} className="grid gap-1 py-4 lg:grid-cols-[240px_1fr] lg:gap-8">
            <h3 className="font-medium">{p.name}</h3>
            <div>
              <p className="text-fg2">{p.description}</p>
              <p className="mt-2 font-mono text-xs text-muted">{p.tech.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
