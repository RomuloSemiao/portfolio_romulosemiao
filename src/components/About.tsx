import porto from '../assets/porto.webp'
import type { Content } from '../content'

const Card = ({ title, list, className = '', style }: { title: string; list: string; className?: string; style?: React.CSSProperties }) => (
  <div className={`card ${className}`} style={style}><h3>{title}</h3><p>{list}</p></div>
)

export default function About({ t }: { t: Content['t'] }) {
  return (
    <section id="about" style={{ position: 'relative', paddingTop: 120 }}>
      <div className="ring" style={{ width: 560, height: 560, right: -120, top: 70 }} />
      <div className="in">
        <div className="split" style={{ marginBottom: 56 }}>
          <h2 className="mono" style={{ margin: 0, fontSize: 15 }}>…/{t.aboutMe}…</h2>
          <div>
            <p style={{ margin: 0 }}>{t.hello1}<em>Full-stack developer</em>{t.hello2}<em>{t.years}</em>{t.hello3}</p>
            <p style={{ margin: '16px 0 0' }}>{t.me1}<em>{t.me2}</em>{t.me3}</p>
            <p style={{ margin: '16px 0 0' }}>{t.way}</p>
          </div>
        </div>
        <div className="split">
          <div className="bento">
            <Card className="fill" title="Front-end" list="Next.js / React / TypeScript / JavaScript / TailwindCSS / Shadcn / TanStack Query / Zustand / Vite / Angular / VTEX" />
            <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
              <Card title="Styles" list="Tailwind / Sass / Bootstrap / CSS" style={{ flex: '0 1 300px' }} />
              <a href="https://github.com/RomuloSemiao" aria-label="GitHub" style={{ display: 'flex' }}>
                <span className="circle" style={{ fontFamily: "'Fira Code',monospace", fontSize: 13 }}>git</span>
                <span className="circle solid" style={{ marginLeft: -12 }}>↗</span>
              </a>
            </div>
            <Card title="Back-end" list="Node.js / Fastify / Express / PostgreSQL / REST APIs / Firebase / SWI-Prolog / Drools" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              <Card title="DevOps" list="Docker / AWS / CI/CD / Agile" style={{ flex: '1 1 160px' }} />
              <Card title={t.ai} list="SBI / Machine learning / Kepler / JWST" style={{ flex: '1 1 160px' }} />
            </div>
            <p style={{ margin: 0, fontSize: 13, maxWidth: '30ch' }}>{t.toolsNote}<br />{t.langNote}</p>
          </div>
          <img loading="lazy" decoding="async" className="photo" src={porto} alt="Rômulo smiling above the Douro, with the Dom Luís I bridge and Porto behind him" />
        </div>
      </div>
    </section>
  )
}
