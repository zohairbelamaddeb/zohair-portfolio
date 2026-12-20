// Menu « Liens ⌄ » : Voir en réel + GitHub (désactivés tant que le lien n'existe pas).
function MenuItem({ href, label }) {
  if (!href) {
    return (
      <span className="rounded-lg px-3 py-2 text-sm text-slate-400" title="Lien à ajouter">
        {`${label} · bientôt`}
      </span>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent/10">
      {`${label} ↗`}
    </a>
  )
}

export default function LinkMenu({ links }) {
  return (
    <details className="relative">
      <summary className="cursor-pointer list-none rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium dark:border-slate-700">
        Liens ⌄
      </summary>
      <div className="absolute bottom-full right-0 z-10 mb-2 flex w-48 flex-col gap-1 rounded-xl border border-edge bg-card p-2 shadow-xl">
        <MenuItem href={links.demo} label="Voir en réel" />
        <MenuItem href={links.github} label="GitHub" />
      </div>
    </details>
  )
}
