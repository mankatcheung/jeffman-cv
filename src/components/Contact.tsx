import Section from './Section'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-fg2">Email is the quickest way to reach me.</p>
      <a href={`mailto:${profile.email}`} className="mt-3 inline-block font-display text-3xl tracking-[-0.02em] underline decoration-line underline-offset-8 transition-colors duration-150 hover:decoration-accent sm:text-5xl">{profile.email}</a>
      <p className="mt-6 text-sm text-muted"><a href={profile.github} className="transition-colors duration-150 hover:text-fg">GitHub</a> · <a href={profile.linkedin} className="transition-colors duration-150 hover:text-fg">LinkedIn</a></p>
    </Section>
  )
}
