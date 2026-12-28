import type { Content } from '../content'

export default function Work({ t, jobs }: { t: Content['t']; jobs: Content['jobs'] }) {
  return (
    <section aria-label="Work" style={{ paddingTop: 88 }}>
      <div className="in"><h2 className="mono big" style={{ textAlign: 'right' }}>{t.work}</h2></div>
      <div style={{ borderBottom: '1px solid #1f1a29' }}>
        {jobs.map((j) => (
          <div key={j.company} className={j.current ? 'job hl' : 'job'}>
            <div>{j.dates}<small>{j.length}</small></div>
            <div><span style={{ display: 'block' }}>{j.company}</span><small style={{ fontSize: 13 }}>{j.note}</small></div>
            <div style={{ fontFamily: "'Fira Code',monospace", fontSize: 14 }}>{j.role} | {j.tech}</div>
          </div>
        ))}
      </div>
      <div className="in" style={{ textAlign: 'right', paddingTop: 24 }}>{t.total}<br /><em>{t.totalValue}</em></div>
    </section>
  )
}
