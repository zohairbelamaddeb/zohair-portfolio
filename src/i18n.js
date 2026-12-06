import { EN } from './data/en'

// Traduction FR ⇄ EN : remplace les textes (et quelques attributs) du DOM selon le dictionnaire src/data/en.js
const ATTR = ['placeholder', 'aria-label', 'title', 'alt']
const META = {
  fr: ['Zohair Belamaddeb — Génie Informatique & Gouvernance Digitale', 'Portfolio de Zohair Belamaddeb, étudiant en Génie Informatique et Gouvernance Digitale à l’EST Kénitra, développeur web Full Stack.'],
  en: ['Zohair Belamaddeb — Computer Engineering & Digital Governance', 'Portfolio of Zohair Belamaddeb, Computer Engineering and Digital Governance student at EST Kénitra, full-stack web developer.'],
}
const norm = (x) => x.replace(/\s+/g, ' ').trim()
let L = 'fr'

function tn(n) {
  if (!n.parentNode || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) return
  if (n.__fr !== undefined) {
    if (n.nodeValue === n.__en) return // déjà traduit
    n.__fr = undefined // texte modifié par React : on retraduit
  }
  const raw = n.nodeValue, k = norm(raw)
  if (!k) return
  const v = EN[k]
  if (v === undefined) return
  n.__fr = raw
  n.__en = raw.match(/^\s*/)[0] + v + raw.match(/\s*$/)[0]
  n.nodeValue = n.__en
}
function te(el) {
  ATTR.forEach((a) => {
    const v = el.getAttribute(a)
    if (!v) return
    const k = '__fr_' + a
    if (el[k] !== undefined) return
    const e = EN[norm(v)]
    if (e === undefined) return
    el[k] = v
    el.setAttribute(a, e)
  })
}
function apply(root) {
  if (root.nodeType === 3) return tn(root)
  if (root.nodeType !== 1) return
  ;[root, ...root.querySelectorAll('*')].forEach(te)
  const w = document.createTreeWalker(root, 4)
  let n
  while ((n = w.nextNode())) tn(n)
}
function restore() {
  document.querySelectorAll('*').forEach((el) => ATTR.forEach((a) => {
    const k = '__fr_' + a
    if (el[k] !== undefined) { el.setAttribute(a, el[k]); el[k] = undefined }
  }))
  const w = document.createTreeWalker(document.body, 4)
  let n
  while ((n = w.nextNode())) if (n.__fr !== undefined) { n.nodeValue = n.__fr; n.__fr = undefined }
}

export function startI18n() {
  const mo = new MutationObserver((ms) => {
    if (L !== 'en') return
    ms.forEach((m) => (m.type === 'characterData' ? tn(m.target) : m.addedNodes.forEach(apply)))
  })
  mo.observe(document.body, { childList: true, subtree: true, characterData: true })
  return () => mo.disconnect()
}

export function setLanguage(l) {
  L = l
  document.documentElement.lang = l
  document.title = META[l][0]
  const d = document.querySelector('meta[name=description]')
  if (d) d.content = META[l][1]
  if (l === 'en') apply(document.body)
  else restore()
}
