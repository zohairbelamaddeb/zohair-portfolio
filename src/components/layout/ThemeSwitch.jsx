import Icon from '../ui/Icon'

// Interrupteur clair / sombre : la pastille glisse et change d'icône (soleil ↔ lune).
export default function ThemeSwitch({ dark, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Changer de thème"
      onClick={onToggle}
      className="relative h-8 w-14 shrink-0 rounded-full bg-slate-200 transition-colors dark:bg-slate-700"
    >
      <span className="absolute left-1 top-1 flex size-6 items-center justify-center rounded-full bg-white text-amber-500 shadow transition-transform duration-300 dark:translate-x-6 dark:bg-slate-900 dark:text-blue-300">
        <Icon name="sun" size={16} className="dark:hidden" />
        <Icon name="moon" size={16} className="hidden dark:block" />
      </span>
    </button>
  )
}
