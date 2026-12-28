import { useState } from 'react'
import type { Content } from '../content'

export default function Carousel({ slides, more }: { slides: Content['slides']; more: string }) {
  const [{ index, back }, setState] = useState({ index: 0, back: false })
  const n = slides.length
  const go = (step: number) => setState({ index: (index + step + n) % n, back: step < 0 })
  const cur = slides[index]
  const side = (i: number) => n > 2 && (
    <div className="side" aria-hidden="true"><p className="mono" style={{ margin: 0 }}>{slides[(i + n) % n].title}</p></div>
  )
  const arrow = (step: number) => (
    <button className="circle" onClick={() => go(step)} aria-label={step < 0 ? 'Previous highlight' : 'Next highlight'}>{step < 0 ? '←' : '→'}</button>
  )

  return (
    <section className="in" aria-roledescription="carousel" aria-label="Highlights">
      <div className="slider">
        {side(index - 1)}
        {arrow(-1)}
        <article key={index} className={back ? 'slide back' : 'slide'} aria-live="polite">
          <div style={{ background: cur.art, backgroundSize: cur.fit, backgroundPosition: 'center' }} />
          <div style={{ padding: 28 }}>
            <h2 className="mono" style={{ margin: '0 0 10px', fontSize: 20, lineHeight: 1.35 }}>{cur.title}</h2>
            <p style={{ margin: '0 0 16px', fontSize: 14 }}>{cur.text}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <a href={cur.url} className="pill solid">{more}</a>
              <a href={cur.url} className="circle solid" aria-label={more}>→</a>
            </div>
          </div>
        </article>
        {arrow(1)}
        {side(index + 1)}
      </div>
      <div className="dots">
        {arrow(-1)}
        <span role="img" aria-label={`${index + 1} / ${n}`} style={{ display: 'flex', gap: 12 }}>
          {slides.map((s, i) => <span key={s.title} style={{ width: 8, height: 8, borderRadius: '50%', border: '1px solid #ece8f4', background: i === index ? '#ece8f4' : 'transparent' }} />)}
        </span>
        {arrow(1)}
      </div>
    </section>
  )
}
