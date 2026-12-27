import type { ReactNode } from 'react'

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-16 px-6 py-16">
      <h2 className="mb-8 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  )
}
