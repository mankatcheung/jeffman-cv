import Section from './Section'
import { profile } from '../data/profile'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-4 text-base leading-7 text-fg2">{profile.about.map((p, i) => <p key={i}>{p}</p>)}</div>
    </Section>
  )
}
