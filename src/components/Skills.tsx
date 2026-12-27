import Section from './Section'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="grid gap-1 py-3 sm:grid-cols-[160px_1fr] sm:gap-8">
            <dt className="text-sm text-muted">{group}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
