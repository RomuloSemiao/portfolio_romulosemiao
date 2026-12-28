import type { Content } from '../content'

export default function OffHours({ t }: { t: Content['t'] }) {
  const cards = [
    [t.h1, t.d1, `${t.exo} / JWST / Kepler / SBI`],
    [t.h2, t.d2, `Pizza / ${t.cook} / ${t.friends}`],
    [t.h3, t.d3, 'Nerd / PC'],
    ['Metal', t.d4, 'Metallica / Korn / Iron Maiden / Alice in Chains'],
  ]
  return (
    <section id="off" style={{ paddingTop: 96 }}>
      <div className="in"><h2 className="mono" style={{ textAlign: 'right', margin: '0 0 20px', fontSize: 48 }}>{t.off}</h2></div>
      <div style={{ borderTop: '1px solid #1f1a29', paddingTop: 24 }}>
        <div className="in">
          <div className="hob">
            {cards.map(([title, text, list]) => (
              <article key={title} className="hcard">
                <div className="hbody"><h3 className="mono">{title}</h3><p>{text}</p><p className="list">{list}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
