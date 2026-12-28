import { useEffect, useState } from 'react'
import About from './components/About'
import Carousel from './components/Carousel'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import OffHours from './components/OffHours'
import Projects from './components/Projects'
import Work from './components/Work'
import { getContent, type Lang } from './content'
import { useScrollEffects } from './useScrollEffects'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const { t, slides, jobs } = getContent(lang)
  useScrollEffects()

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Os círculos do fundo acompanham o scroll devagar.
  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty('--scroll', String(window.scrollY))
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div id="top" className="page">
      <div className="ring" style={{ width: 220, height: 220, right: -60, top: -90 }} />
      <Header t={t} lang={lang} onLang={setLang} />
      <main>
        <Hero t={t} />
        <Carousel slides={slides} more={t.more} />
        <About t={t} />
        <Work t={t} jobs={jobs} />
        <Projects t={t} />
        <OffHours t={t} />
      </main>
      <Footer t={t} />
    </div>
  )
}
