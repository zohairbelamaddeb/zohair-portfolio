<<<<<<< HEAD
import { useEffect, useState } from 'react'
import { projects, ART } from '../data/site'
import { Section, Reveal, card, PillI } from '../components/ui'

const Art = ({ p }) => p.img
  ? <img src={p.img} alt={p.n} className="size-full object-cover" />
  : <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label={`Aperçu du projet ${p.n}`} dangerouslySetInnerHTML={{ __html: ART[p.art] }} />

const badge = (p) => (p.st === 'Réalisé' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400')
=======
import { projects } from '../data/site'
import { Section, Reveal, card, Pill } from '../components/ui'
>>>>>>> origin/main

const Btn = ({ href, children }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white">{children}</a>
  : <button disabled title="Disponible une fois le projet publié" className="cursor-not-allowed rounded-lg border border-dashed border-slate-300 px-4 py-2 text-xs text-slate-400 dark:border-slate-700">{children}</button>

<<<<<<< HEAD
const Lk = ({ href, t }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent/10">{`${t} ↗`}</a>
  : <span className="rounded-lg px-3 py-2 text-sm text-slate-400" title="Lien à ajouter">{`${t} · bientôt`}</span>

export default function Projects() {
  const [sel, setSel] = useState(null)
  useEffect(() => {
    if (sel === null) return
    const f = (e) => e.key === 'Escape' && setSel(null)
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [sel])
  const p = sel === null ? null : projects[sel]

  return (
    <Section id="projets" eyebrow="Projets" title="Projets" sub="Mes projets, de la conception au développement. Les liens « Voir en réel » et GitHub seront ajoutés dès leur publication.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((x, i) => (
          <Reveal key={x.n} delay={(i % 3) * 0.08} className={`lift flex flex-col overflow-hidden ${card} !p-0`}>
            <div className="relative h-44 overflow-hidden border-b border-slate-200 dark:border-slate-700/70">
              <Art p={x} />
              <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${badge(x)}`}>{x.st}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[.15em] text-accent">{x.cat}</p>
              <h3 className="mt-2 text-xl font-bold">{x.n}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{x.d}</p>
              <div className="mt-4 flex flex-wrap gap-2">{x.s.map((t) => <PillI key={t} x={t} />)}</div>
              <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                <button type="button" onClick={() => setSel(i)} className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent hover:text-white">Voir les détails ↗</button>
                <details className="relative">
                  <summary className="cursor-pointer list-none rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium dark:border-slate-700">Liens ⌄</summary>
                  <div className="absolute bottom-full right-0 z-10 mb-2 flex w-48 flex-col gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-[#121c38]">
                    <Lk href={x.demo} t="Voir en réel" /><Lk href={x.gh} t="GitHub" />
                  </div>
                </details>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {p && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="pmt" onClick={(e) => e.target === e.currentTarget && setSel(null)}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-700/70 dark:bg-[#121c38]">
            <div className="relative h-52 overflow-hidden"><Art p={p} /></div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge(p)}`}>{p.st}</span>
                  <h3 id="pmt" className="mt-3 text-2xl font-bold">{p.n}</h3>
                  <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[.15em] text-accent">{p.t}</p>
                </div>
                <button type="button" autoFocus aria-label="Fermer" onClick={() => setSel(null)} className="rounded-lg border border-slate-300 px-3 py-1 text-sm dark:border-slate-700">✕</button>
              </div>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{p.d}</p>
              <h4 className="mt-5 text-sm font-semibold">Points clés</h4>
              <ul className="ml-5 mt-2 list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">{p.f.map((f) => <li key={f}>{f}</li>)}</ul>
              <h4 className="mt-5 text-sm font-semibold">Technologies utilisées</h4>
              <div className="mt-2 flex flex-wrap gap-2">{p.s.map((t) => <PillI key={t} x={t} />)}</div>
              <div className="mt-6 flex gap-2"><Btn href={p.demo}>Voir en réel</Btn><Btn href={p.gh}>GitHub</Btn></div>
            </div>
          </div>
        </div>
      )}
=======
export default function Projects() {
  return (
    <Section id="projets" eyebrow="Projets" title="Projets" sub="Mon projet de stage, et les projets que je prévois de réaliser ensuite. Les liens GitHub et les démos seront ajoutés dès leur publication.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const stage = p.k === 'stage'
          return (
            <Reveal key={p.n} delay={(i % 2) * 0.08} className={`lift flex flex-col overflow-hidden ${card} !p-0`}>
              <div className="dots flex h-28 items-center justify-center border-b border-slate-200 bg-accent/5 px-5 text-center dark:border-slate-700/70">
                <span className="text-xl font-extrabold text-accent/80">{p.n}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${stage ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border border-accent/40 text-accent'}`}>{stage ? 'Projet de stage · réalisé' : 'Projet prévu'}</span>
                  {p.lvl && <Pill>{p.lvl}</Pill>}
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-accent">{p.t}</p>
                <ul className="ml-4 mt-3 list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">{p.f.map((x) => <li key={x}>{x}</li>)}</ul>
                {stage ? (
                  <p className="mt-auto pt-5 text-xs text-slate-400">Projet interne à l’entreprise : le code n’est pas public.</p>
                ) : (
                  <>
                    <details className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      <summary className="cursor-pointer font-medium text-accent">Feuille de route</summary>
                      <ol className="ml-5 mt-2 list-decimal">{p.r.map((x) => <li key={x}>{x}</li>)}</ol>
                    </details>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">{p.s.map((x) => <Pill key={x}>{x}</Pill>)}</div>
                    <div className="mt-4 flex gap-2"><Btn href={p.gh}>GitHub</Btn><Btn href={p.demo}>Démo en ligne</Btn></div>
                  </>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
>>>>>>> origin/main
    </Section>
  )
}
