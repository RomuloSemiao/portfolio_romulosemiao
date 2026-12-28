import type { Content } from '../content'
import { socials } from '../links'

export default function Hero({ t }: { t: Content['t'] }) {
  return (
    <section className="in" style={{ paddingTop: 56 }}>
      <div className="hero">
        <div className="row1">
          <h1 className="mono big">Full-stack</h1>
          <div className="cta">
            <a href="#projects" className="pill solid" style={{ flex: 1 }}>{t.projects}</a>
            <a href="#projects" className="circle solid" aria-label={t.projects}>→</a>
          </div>
        </div>
        <div className="row2">
          <p style={{ margin: 0, maxWidth: '34ch' }}>{t.goal1}<em>{t.goal2}</em>{t.goal3}</p>
          <p className="mono big dev" style={{ textAlign: 'right' }}>Developer</p>
        </div>
      </div>
      <div className="social" style={{ padding: '32px 0' }}>
        {socials.map(([label, href]) => <a key={label} className="pill" href={href}>{label}</a>)}
      </div>
    </section>
  )
}
