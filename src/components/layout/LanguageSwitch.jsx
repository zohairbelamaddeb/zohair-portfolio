const LANGUAGES = ['fr', 'en']

// Sélecteur FR | EN
export default function LanguageSwitch({ lang, onChange }) {
  return (
    <div role="group" aria-label="Langue / Language" className="flex rounded-full border border-slate-300 p-0.5 text-xs font-bold dark:border-slate-600">
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => onChange(code)}
          className={`rounded-full px-2.5 py-1 transition ${lang === code ? 'bg-accent text-white' : 'text-slate-500 hover:text-accent'}`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
