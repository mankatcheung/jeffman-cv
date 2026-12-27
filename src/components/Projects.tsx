import { ExternalLink, Github } from 'lucide-react'
import Section from './Section'
import Tag from './Tag'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.name} className="flex flex-col rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="mt-2 flex-1 text-sm">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-4 flex gap-4 text-sm">
              {p.repo && <a href={p.repo} className="inline-flex items-center gap-1 hover:underline"><Github size={14} /> Code</a>}
              {p.demo && <a href={p.demo} className="inline-flex items-center gap-1 hover:underline"><ExternalLink size={14} /> Live</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
