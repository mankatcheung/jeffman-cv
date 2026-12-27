import Section from './Section'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p>Want to work together or just say hi? Email me at{' '}
        <a className="text-blue-600 underline dark:text-blue-400" href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
    </Section>
  )
}
