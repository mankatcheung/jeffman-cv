import Section from './Section'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="divide-y divide-line border-y border-line">
        {experience.map((j) => (
          <li key={j.company} className="grid gap-4 py-8 lg:grid-cols-[160px_1fr] lg:gap-8">
            <div className="font-mono text-xs leading-5 text-muted">
              <p>{j.period}</p>
              <p>{j.location}</p>
            </div>
            <div>
              <h3 className="text-base font-medium">
                {j.role}, {j.url ? <a href={j.url} className="underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-fg">{j.company}</a> : j.company}
              </h3>
              <p className="mt-2 text-fg2">{j.summary}</p>
              <ul className="mt-4 space-y-2 text-fg2">
                {j.highlights.map((h) => <li key={h} className="flex gap-3"><span className="text-muted">–</span><span>{h}</span></li>)}
              </ul>
              <p className="mt-4 font-mono text-xs leading-5 text-muted">{j.tech.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
