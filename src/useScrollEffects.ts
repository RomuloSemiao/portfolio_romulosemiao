import Lenis from 'lenis'
import { useEffect, useLayoutEffect } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useScrollEffects() {
  // Scroll suave (roda do rato e links internos). No toque fica o scroll nativo.
  useEffect(() => {
    if (reducedMotion()) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
    const onClick = (event: MouseEvent) => {
      const hash = (event.target as Element).closest('a[href^="#"]')?.getAttribute('href')
      const target = hash && document.querySelector<HTMLElement>(hash)
      if (!target) return
      event.preventDefault() // sem o salto nativo, só o scroll suave
      lenis.scrollTo(target)
    }
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])

  // Cada secção abaixo da primeira dobra aparece quando entra no ecrã.
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add('visible')
        observer.unobserve(target)
      }
    }, { rootMargin: '0px 0px -12% 0px' })
    const blocks = document.querySelectorAll('main > section, .project, footer')
    blocks.forEach((block) => {
      if (block.getBoundingClientRect().top < window.innerHeight) return
      block.classList.add('reveal')
      observer.observe(block)
    })
    return () => {
      observer.disconnect()
      blocks.forEach((block) => block.classList.remove('reveal', 'visible'))
    }
  }, [])
}
