import { Github, Mail, FileText } from 'lucide-react'
import { profile } from '../data/profile'

export default function Hero() {
  const btn = 'inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
  return (
    <section id="top" className="mx-auto max-w-4xl px-6 py-24">
      <p className="mb-2 text-blue-600 dark:text-blue-400">Hi, I'm</p>
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
      <p className="mt-2 text-2xl text-slate-500 dark:text-slate-400">{profile.title}</p>
      <p className="mt-6 max-w-xl text-lg">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className={btn} href={profile.github}><Github size={16} /> GitHub</a>
        
        <a className={btn} href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>
        {profile.resume && <a className={btn} href={profile.resume}><FileText size={16} /> Resume</a>}
      </div>
    </section>
  )
}
