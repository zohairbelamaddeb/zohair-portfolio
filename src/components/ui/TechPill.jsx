import TechIcon from './TechIcon'

// Petite étiquette « logo + nom » pour une technologie.
export default function TechPill({ name }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-edge bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium dark:bg-slate-800/60">
      <TechIcon name={name} className="size-4 text-slate-700 dark:text-slate-200" />
      {name}
    </span>
  )
}
