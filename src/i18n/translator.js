import { EN } from './en'

// Traduction FR ⇄ EN du site.
// Principe : en anglais, chaque texte français affiché dans la page est remplacé par sa traduction
// (dictionnaire dans en.js) ; en français, on remet les textes d'origine. Les textes ajoutés plus tard
// par React (ex. une fenêtre qui s'ouvre) sont traduits automatiquement grâce à un MutationObserver.

const TRANSLATED_ATTRIBUTES = ['placeholder', 'aria-label', 'title', 'alt']
const IGNORED_PARENTS = /^(SCRIPT|STYLE|TEXTAREA)$/

const PAGE_META = {
  fr: {
    title: 'Zohair Belamaddeb — Génie Informatique & Gouvernance Digitale',
    description: 'Portfolio de Zohair Belamaddeb, étudiant en Génie Informatique et Gouvernance Digitale à l’EST Kénitra, développeur web Full Stack.',
  },
  en: {
    title: 'Zohair Belamaddeb — Computer Engineering & Digital Governance',
    description: 'Portfolio of Zohair Belamaddeb, Computer Engineering and Digital Governance student at EST Kénitra, full-stack web developer.',
  },
}

const originalTexts = new WeakMap() // nœud texte → { original, translated }
const originalAttributes = new WeakMap() // élément → { attribut: valeur d'origine }
let currentLanguage = 'fr'

const normalize = (text) => text.replace(/\s+/g, ' ').trim()

function translateTextNode(node) {
  if (!node.parentNode || IGNORED_PARENTS.test(node.parentNode.nodeName)) return

  const known = originalTexts.get(node)
  if (known && node.nodeValue === known.translated) return // déjà traduit

  const original = node.nodeValue
  const translation = EN[normalize(original)]
  if (!translation) return

  // On garde les espaces avant/après du texte d'origine
  const leading = original.match(/^\s*/)[0]
  const trailing = original.match(/\s*$/)[0]
  const translated = leading + translation + trailing

  originalTexts.set(node, { original, translated })
  node.nodeValue = translated
}

function translateAttributes(element) {
  TRANSLATED_ATTRIBUTES.forEach((attribute) => {
    const value = element.getAttribute(attribute)
    const translation = value && EN[normalize(value)]
    if (!translation) return

    const saved = originalAttributes.get(element) ?? {}
    if (saved[attribute] !== undefined) return // déjà traduit
    originalAttributes.set(element, { ...saved, [attribute]: value })
    element.setAttribute(attribute, translation)
  })
}

function translateTree(root) {
  if (root.nodeType === Node.TEXT_NODE) return translateTextNode(root)
  if (root.nodeType !== Node.ELEMENT_NODE) return undefined

  translateAttributes(root)
  root.querySelectorAll('*').forEach(translateAttributes)

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) translateTextNode(walker.currentNode)
  return undefined
}

function restoreOriginals() {
  document.querySelectorAll('*').forEach((element) => {
    const saved = originalAttributes.get(element)
    if (!saved) return
    Object.entries(saved).forEach(([attribute, value]) => element.setAttribute(attribute, value))
    originalAttributes.delete(element)
  })

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    const known = originalTexts.get(node)
    if (known && node.nodeValue === known.translated) node.nodeValue = known.original
    originalTexts.delete(node)
  }
}

// À appeler une fois au démarrage : traduit automatiquement les nouveaux textes de la page.
export function startTranslationObserver() {
  const observer = new MutationObserver((mutations) => {
    if (currentLanguage !== 'en') return
    mutations.forEach((mutation) => {
      if (mutation.type === 'characterData') translateTextNode(mutation.target)
      else mutation.addedNodes.forEach(translateTree)
    })
  })
  observer.observe(document.body, { childList: true, subtree: true, characterData: true })
  return () => observer.disconnect()
}

export function setLanguage(language) {
  language = language === 'en' ? 'en' : 'fr'
  currentLanguage = language
  document.documentElement.lang = language
  document.title = PAGE_META[language].title
  document.querySelector('meta[name=description]')?.setAttribute('content', PAGE_META[language].description)

  if (language === 'en') translateTree(document.body)
  else restoreOriginals()
}
