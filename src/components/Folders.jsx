import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FOLDERS, icon } from '../data/site'

const FI = {
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  mon: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  srv: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
  db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  term: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  dia: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14"/>',
  sh: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="m9 12 2 2 4-4"/>',
}

function Folder({ i, open, onClick }) {
  const [name, k, items] = FOLDERS[i]
  return (
    <button type="button" className={`fd${open ? ' on' : ''}`} aria-expanded={open} aria-label={name} onClick={onClick}>
      <div className="fd-box">
        <div className="fd-back" />
        <div className="fd-papers">
          {items.slice(0, 3).map((x) => <i key={x}><svg viewBox="0 0 48 48" dangerouslySetInnerHTML={{ __html: icon(x) }} /></i>)}
        </div>
        <div className="fd-front">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: FI[k] }} />
        </div>
      </div>
      <span className={`mt-3 block text-sm font-semibold ${open ? 'text-accent' : ''}`}>{name}</span>
    </button>
  )
}

// Chaque dossier reste à sa place. Au clic : il s’ouvre, ses technologies s’affichent par-dessus la grille
// et les dossiers qu’elles recouvrent sont floutés.
export default function Folders() {
  const [cur, setCur] = useState(-1)
  const [desk, setDesk] = useState(() => matchMedia('(min-width:768px)').matches)
  const [blurred, setBlurred] = useState([])
  const [pad, setPad] = useState(0)
  const box = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    const mq = matchMedia('(min-width:768px)')
    const f = () => setDesk(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])

  useLayoutEffect(() => {
    if (cur < 0 || !desk) { setBlurred([]); setPad(0); return }
    const id = requestAnimationFrame(() => {
      if (!panel.current || !box.current) return
      const pr = panel.current.getBoundingClientRect()
      const br = box.current.getBoundingClientRect()
      const hit = []
      ;[...box.current.children].forEach((c, i) => {
        if (i === cur) return
        const r = c.getBoundingClientRect()
        if (r.bottom > pr.top && r.top < pr.bottom && r.right > pr.left && r.left < pr.right) hit.push(i)
      })
      setBlurred(hit)
      const need = pr.bottom - (br.bottom - pad)
      setPad(need > 0 ? Math.ceil(need + 24) : 0)
    })
    return () => cancelAnimationFrame(id)
  }, [cur, desk]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div id="skillz" ref={box} className="mx-auto mt-14 max-w-5xl" style={{ paddingBottom: pad }}>
      {FOLDERS.map((f, i) => {
        const on = i === cur
        return (
          <div key={f[0]} className={`gp${on ? ' gp-on' : ''}${blurred.includes(i) ? ' bl' : ''}`} style={{ '--c': (i % 3) + 1, '--r': Math.floor(i / 3) + 1 }}>
            <Folder i={i} open={on} onClick={() => setCur(on ? -1 : i)} />
            {on && (
              <div ref={panel} className={`tp pnl ${desk ? 'absolute inset-x-0 top-[calc(100%+.75rem)]' : 'relative mt-5'}`}>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-3">
                  {f[2].map((x, j) => (
                    <div key={x} className="tile flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700/70 dark:bg-[#121c38]" style={{ '--d': `${j * 0.07}s` }}>
                      <div className="size-11 text-slate-700 dark:text-slate-200"><svg viewBox="0 0 48 48" className="size-full" dangerouslySetInnerHTML={{ __html: icon(x) }} /></div>
                      <span className="text-center text-xs font-semibold">{x}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
