import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { profile } from '../data/profile'

const links = ['about', 'experience', 'skills', 'projects', 'contact']

export default function Navbar() {
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    setDark(next)
  }
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-semibold">{profile.name}</a>
        <div className="flex items-center gap-5 text-sm">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="hidden capitalize hover:text-blue-600 sm:inline dark:hover:text-blue-400">{l}</a>
          ))}
          <button onClick={toggle} aria-label="Toggle dark mode" className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
