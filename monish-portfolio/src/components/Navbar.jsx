import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur border-b border-slate-800/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="text-lg font-bold grad-text">Monish</a>

        <nav className="hidden gap-6 md:flex">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-slate-300 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(s => !s)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-800/50 bg-slate-950/90">
          <nav className="mx-auto grid max-w-6xl gap-2 px-4 py-3 sm:px-6">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 hover:bg-slate-800/60">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
