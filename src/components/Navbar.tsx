import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'

export const sections = ['about', 'experience', 'skills', 'projects', 'contact']
const icon = { size: 16, strokeWidth: 1.5 }

export default function Navbar() {
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'))
  const [open, setOpen] = useState(false)
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDark(next)
  }
  const link = 'capitalize text-fg2 transition-colors duration-150 hover:text-fg'
  const ghost = 'grid size-8 place-items-center rounded-lg text-fg2 transition-colors duration-150 hover:bg-raised hover:text-fg'
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a href="#top" className="text-base font-medium">{profile.name}</a>
        <div className="flex items-center gap-6 text-sm">
          {sections.slice(0, 4).map((l) => <a key={l} href={`#${l}`} className={`${link} hidden md:inline`}>{l}</a>)}
          <button onClick={toggle} aria-label="Toggle theme" className={ghost}>{dark ? <Sun {...icon} /> : <Moon {...icon} />}</button>
          <a href="#contact" className="hidden h-8 items-center rounded-lg bg-fg px-4 text-bg transition-opacity duration-150 hover:opacity-85 md:inline-flex">Contact</a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className={`${ghost} md:hidden`}>{open ? <X {...icon} /> : <Menu {...icon} />}</button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-line px-6 py-4 md:hidden">
          {sections.map((l) => <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className={`${link} block py-2`}>{l}</a>)}
        </div>
      )}
    </header>
  )
}
