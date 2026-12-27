import Section from './Section'
import Tag from './Tag'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-10 border-l border-slate-300 pl-6 dark:border-slate-700">
        {experience.map((j) => (
          <li key={j.company + j.period}>
            <p className="text-sm text-slate-500">{j.period} · {j.location}</p>
            <h3 className="text-lg font-semibold">{j.role} · {j.url ? <a href={j.url} className="underline">{j.company}</a> : j.company}</h3>
            <p className="mt-2">{j.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">{j.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="mt-3 flex flex-wrap gap-2">{j.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
