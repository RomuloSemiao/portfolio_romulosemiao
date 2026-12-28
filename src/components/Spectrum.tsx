import { useEffect, useRef, useState } from 'react'

// A linha do espectro desenha-se quando entra no ecrã.
export default function Spectrum() {
  const ref = useRef<SVGSVGElement>(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setDrawn(true)
        observer.disconnect()
      }
    }, { threshold: 0.6 })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <svg ref={ref} className={drawn ? 'spectrum drawn' : 'spectrum'} viewBox="0 0 400 110" preserveAspectRatio="none" role="img"
      aria-label="Illustrative exoplanet spectrum" style={{ gridColumn: '2 / 4', gridRow: 3, background: '#171221' }}>
      <path pathLength={1} d="M0 85C40 78 55 35 85 37S120 82 150 80S185 52 205 56S235 90 270 80S300 14 325 18S355 80 400 74" fill="none" stroke="#9c82f0" strokeWidth="3" />
    </svg>
  )
}
