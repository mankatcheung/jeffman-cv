import { profile } from '../data/profile'
import Preview from './Preview'

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 sm:px-8">
      <div className="grid min-h-[calc(100svh-56px-128px)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="rise font-mono text-xs text-muted">{profile.name} · {profile.title}</p>
          <h1 className="rise mt-6 font-display text-[40px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:tracking-[-0.03em]" style={{ '--i': 1 } as React.CSSProperties}>{profile.headline}</h1>
          <p className="rise mt-6 max-w-xl text-lg leading-7 text-fg2" style={{ '--i': 2 } as React.CSSProperties}>{profile.subhead}</p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--i': 3 } as React.CSSProperties}>
            <a href={`mailto:${profile.email}`} className="inline-flex h-11 items-center rounded-lg bg-accent px-5 font-medium text-on-accent transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]">Get in touch</a>
            <a href={profile.github} className="inline-flex h-11 items-center rounded-lg border border-line bg-raised px-5 transition-colors duration-150 hover:bg-card active:scale-[0.98]">GitHub</a>
          </div>
        </div>
        <div className="rise" style={{ '--i': 4 } as React.CSSProperties}><Preview /></div>
      </div>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line py-12 lg:grid-cols-4">
        {profile.figures.map((f) => (
          <div key={f.label}>
            <dd className="font-mono text-3xl font-medium leading-none tabular-nums">{f.value}</dd>
            <dt className="mt-3 text-sm text-fg2">{f.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
