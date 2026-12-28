import { useRef, useState } from 'react'
import type { Content, Lang } from '../content'
import { socials } from '../links'

type Props = { t: Content['t']; lang: Lang; onLang: (lang: Lang) => void }

export default function Header({ t, lang, onLang }: Props) {
  // <dialog> nativo: prende o foco e fecha com Esc.
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const links = [['#about', t.about], ['#projects', t.projects], ['#off', t.off], ['#contacts', t.contacts]]
  const show = () => { dialog.current?.showModal(); setOpen(true) }
  const close = () => dialog.current?.close()
  const brand = <>romulo<wbr />.semiao</>
  const langs = (className: string) =>
    (['en', 'pt'] as const).map((id) => (
      <button key={id} className={className} onClick={() => onLang(id)} aria-pressed={lang === id}>{id === 'en' ? 'En' : 'Pt'}</button>
    ))

  return (
    <>
      <header className="in nav">
        <a href="#top" className="mono brand" aria-label="Rômulo Semião">{brand}</a>
        <nav className="links" aria-label="Main">{links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <div className="lang-col">{langs('lang')}</div>
        <button className="burger" onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-label="Menu"><span /><span /><span /></button>
      </header>
      <dialog ref={dialog} className="menu" data-lenis-prevent aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="menu-rings" aria-hidden="true">
          <div className="ring" style={{ width: 220, height: 220, right: -60, top: -90 }} />
          <div className="ring" style={{ width: 560, height: 560, left: -300, bottom: -200 }} />
        </div>
        <div className="menu-top">
          <span className="mono brand">{brand}</span>
          <button className="burger close" onClick={close} aria-label={lang === 'pt' ? 'Fechar menu' : 'Close menu'}><span /><span /></button>
        </div>
        <nav className="menu-links">
          {links.map(([href, label]) => <a key={href} href={href} className="mono" onClick={close}>{label}</a>)}
        </nav>
        <div className="menu-bottom">
          <div style={{ display: 'flex', gap: 10 }}>{langs('pill lang')}</div>
          <div className="menu-social">{socials.map(([label, href]) => <a key={label} className="pill" href={href}>{label}</a>)}</div>
        </div>
      </dialog>
    </>
  )
}
