import Section from './Section'
import Tag from './Tag'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="mb-2 font-semibold">{group}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}
