import planetStill from '../assets/planet-still.webp'
import planet from '../assets/planet.webp'
import type { Content } from '../content'
import Spectrum from './Spectrum'

type ProjectProps = { name: string; tags: string[]; text: React.ReactNode; href: string; label: string; icon: string; children: React.ReactNode }

function Project({ name, tags, text, href, label, icon, children }: ProjectProps) {
  return (
    <article className="project">
      <div className="collage">{children}</div>
      <div>
        <h3 style={{ margin: '0 0 12px', fontWeight: 400, fontSize: 24, color: '#ece8f4' }}>{name}</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>{tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
        <p>{text}</p>
        <a href={href} aria-label={label} style={{ display: 'inline-flex' }}>
          <span className="circle" style={{ fontSize: 13 }}>{icon}</span>
          <span className="circle solid" style={{ marginLeft: -12 }}>↗</span>
        </a>
      </div>
    </article>
  )
}

export default function Projects({ t }: { t: Content['t'] }) {
  return (
    <section id="projects" style={{ position: 'relative', paddingTop: 96 }}>
      <div className="ring" style={{ width: 620, height: 620, left: -260, top: 200 }} />
      <div className="in">
        <h2 className="mono" style={{ margin: 0, fontSize: 20 }}>…/{t.projects}…</h2>
        <Project name="Spectra" tags={['SWI-Prolog', 'Next.js 15', 'React 19', 'Docker']} href="https://github.com/RomuloSemiao/spectra" label="Spectra on GitHub" icon="git"
          text={<>{t.spe1}<em>{t.spe2}</em>{t.spe3}</>}>
          <div className="mono" style={{ gridColumn: 1, gridRow: 1, background: '#171221', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>H₂O</div>
          <picture style={{ gridColumn: '2 / 4', gridRow: '1 / 3', overflow: 'hidden' }}>
            <source media="(prefers-reduced-motion: reduce)" srcSet={planetStill} />
            <img loading="lazy" decoding="async" src={planet} alt="Artist's illustration of a hot Jupiter rotating" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', borderRadius: 28 }} />
          </picture>
          <div style={{ gridColumn: 1, gridRow: '2 / 4', background: 'repeating-linear-gradient(90deg,#9c82f0 0 3px,#171221 3px 17px,#d287b4 17px 19px,#171221 19px 29px)' }} />
          <Spectrum />
        </Project>
        <p style={{ margin: '8px 0 0' }}><a className="pill" href="https://github.com/RomuloSemiao?tab=repositories">{t.all}</a></p>
      </div>
    </section>
  )
}
