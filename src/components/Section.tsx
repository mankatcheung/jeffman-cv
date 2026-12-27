import type { ReactNode } from 'react'

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto grid max-w-6xl scroll-mt-12 gap-8 px-6 py-24 sm:px-8 md:grid-cols-[200px_1fr] md:gap-12">
      <h2 className="text-xl font-medium">{title}</h2>
      <div>{children}</div>
    </section>
  )
}
