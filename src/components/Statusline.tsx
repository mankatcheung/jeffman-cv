import { useEffect, useState } from 'react'
import { sections } from './Navbar'

const all = ['top', ...sections]

export default function Statusline() {
  const [current, setCurrent] = useState('top')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    all.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const label = current === 'top' ? 'home' : current
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 flex h-7 items-center border-t border-line bg-card font-mono text-xs text-muted" aria-hidden="true">
      <span className="flex h-full items-center bg-accent px-3 font-medium text-on-accent">NORMAL</span>
      <span className="px-3 text-fg2">{label}</span>
      <span className="ml-auto px-3 tabular-nums">{all.indexOf(current) + 1}/{all.length}</span>
    </div>
  )
}
