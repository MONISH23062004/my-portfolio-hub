import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  // Fix viewport height on mobile
  useEffect(() => {
    const setVH = () => {
      document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
    }
    setVH()
    window.addEventListener('resize', setVH)
    return () => window.removeEventListener('resize', setVH)
  }, [])

  return (
    <div className="min-h-screen selection:bg-brand-400/30 selection:text-white">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <footer className="py-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} Monish. All rights reserved.</footer>
      </main>
    </div>
  )
}
