import { useLayoutEffect, useRef, useState } from 'react'
import { SKILL_FOLDERS } from '../../data/skillFolders'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import Icon from '../ui/Icon'
import TechIcon from '../ui/TechIcon'

const COLUMNS = 3
const DESKTOP_QUERY = '(min-width: 768px)'

// Un dossier cliquable : les premiers logos dépassent, l'icône du dossier est sur la face avant.
function Folder({ folder, open, onClick }) {
  return (
    <button
      type="button"
      className={`folder ${open ? 'folder--open' : ''}`}
      aria-expanded={open}
      aria-label={folder.name}
      onClick={onClick}
    >
      <div className="folder-box">
        <div className="folder-back" />
        <div className="folder-papers">
          {folder.techs.slice(0, 3).map((tech) => (
            <i key={tech}><TechIcon name={tech} className="size-full" /></i>
          ))}
        </div>
        <div className="folder-front">
          <Icon name={folder.icon} size={34} strokeWidth={1.7} />
        </div>
      </div>
      <span className={`mt-3 block text-sm font-semibold ${open ? 'text-accent' : ''}`}>{folder.name}</span>
    </button>
  )
}

// Les technologies du dossier ouvert (affichées par-dessus la grille)
function TechPanel({ folder, floating, panelRef }) {
  const position = floating ? 'absolute inset-x-0 top-[calc(100%+.75rem)]' : 'relative mt-5'

  return (
    <div ref={panelRef} className={`tile-panel ${position}`}>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-3">
        {folder.techs.map((tech, index) => (
          <div
            key={tech}
            className="tech-tile flex flex-col items-center gap-2 rounded-xl border border-edge bg-card p-3 shadow-lg"
            style={{ '--delay': `${index * 0.07}s` }}
          >
            <TechIcon name={tech} className="size-11 text-slate-700 dark:text-slate-200" />
            <span className="text-center text-xs font-semibold">{tech}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Tous les dossiers restent à leur place. Au clic, un dossier s'ouvre, ses technologies s'affichent
// par-dessus la grille et les dossiers qu'elles recouvrent sont floutés (sans rien déplacer).
export default function Folders() {
  const [openIndex, setOpenIndex] = useState(-1)
  const [blurred, setBlurred] = useState([])
  const [extraSpace, setExtraSpace] = useState(0)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const gridRef = useRef(null)
  const panelRef = useRef(null)

  // Après l'ouverture : repérer les dossiers recouverts par le panneau et réserver la place manquante en bas
  useLayoutEffect(() => {
    if (openIndex < 0 || !isDesktop) {
      setBlurred([])
      setExtraSpace(0)
      return undefined
    }

    const frame = requestAnimationFrame(() => {
      if (!panelRef.current || !gridRef.current) return
      const panel = panelRef.current.getBoundingClientRect()
      const grid = gridRef.current.getBoundingClientRect()

      const covered = [...gridRef.current.children]
        .map((cell, index) => ({ index, rect: cell.getBoundingClientRect() }))
        .filter(({ index, rect }) => index !== openIndex && overlaps(rect, panel))
        .map(({ index }) => index)
      setBlurred(covered)

      const missing = panel.bottom - (grid.bottom - extraSpace)
      setExtraSpace(missing > 0 ? Math.ceil(missing + 24) : 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [openIndex, isDesktop]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={gridRef} className="skill-grid mx-auto mt-14 max-w-5xl" style={{ paddingBottom: extraSpace }}>
      {SKILL_FOLDERS.map((folder, index) => {
        const open = index === openIndex
        const classes = ['folder-cell', open && 'folder-cell--open', blurred.includes(index) && 'folder-cell--blurred']
        return (
          <div
            key={folder.name}
            className={classes.filter(Boolean).join(' ')}
            style={{ '--col': (index % COLUMNS) + 1, '--row': Math.floor(index / COLUMNS) + 1 }}
          >
            <Folder folder={folder} open={open} onClick={() => setOpenIndex(open ? -1 : index)} />
            {open && <TechPanel folder={folder} floating={isDesktop} panelRef={panelRef} />}
          </div>
        )
      })}
    </div>
  )
}

function overlaps(a, b) {
  return a.bottom > b.top && a.top < b.bottom && a.right > b.left && a.left < b.right
}
