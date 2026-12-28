import type { Content } from '../content'
import { socials } from '../links'

export default function Footer({ t }: { t: Content['t'] }) {
  const links = [['#top', 'Main'], ['#about', t.about], ['#projects', t.projects], ['#off', t.off]]
  return (
    <footer id="contacts" style={{ position: 'relative', padding: '120px 0 56px' }}>
      <div className="ring" style={{ width: 700, height: 700, right: -200, top: 40 }} />
      <div className="in">
        <h2 className="mono" style={{ margin: '0 0 16px', fontSize: 20 }}>…/{t.contacts}…</h2>
        <nav aria-label="Footer" className="social" style={{ justifyContent: 'flex-start', marginBottom: 24, fontSize: 14, color: '#ece8f4' }}>
          {links.map(([href, label]) => <a key={href} href={href} style={{ padding: '8px 0' }}>{label}</a>)}
        </nav>
        <div className="split">
          <div className="card" style={{ maxWidth: 280 }}><h3>Site</h3><p>Built by me, in Porto /<br />Layout inspired by Taisia</p></div>
          <div>
            <p className="mono name">Rômulo</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 14 }}>Full-stack<br />developer</span><p className="mono name">Semião</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 24 }}>
              {socials.map(([label, href]) => <a key={label} className="pill" href={href}>{label}</a>)}
              <a className="pill solid" href="#top">{t.top}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
