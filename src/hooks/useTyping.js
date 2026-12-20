import { useEffect, useState } from 'react'

const TYPE_DELAY = 75
const DELETE_DELAY = 35
const HOLD_DELAY = 1600
const NEXT_WORD_DELAY = 350

// Effet « machine à écrire » : écrit un mot, le garde un instant, l'efface, puis passe au suivant.
// Si l'utilisateur a demandé moins d'animations, on affiche simplement le premier mot.
export function useTyping(words) {
  const [state, setState] = useState(() => ({
    wordIndex: 0,
    length: words[0]?.length ?? 0,
    deleting: false,
  }))
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const { wordIndex, length, deleting } = state

  useEffect(() => {
    if (reduceMotion) return undefined

    const word = words[wordIndex % words.length]
    let delay = deleting ? DELETE_DELAY : TYPE_DELAY
    let next

    if (!deleting && length >= word.length) {
      delay = HOLD_DELAY
      next = { wordIndex, length, deleting: true }
    } else if (deleting && length === 0) {
      delay = NEXT_WORD_DELAY
      next = { wordIndex: (wordIndex + 1) % words.length, length: 0, deleting: false }
    } else {
      next = { wordIndex, length: length + (deleting ? -1 : 1), deleting }
    }

    const timer = setTimeout(() => setState(next), delay)
    return () => clearTimeout(timer)
  }, [wordIndex, length, deleting, words, reduceMotion])

  if (reduceMotion) return words[0]
  return words[wordIndex % words.length].slice(0, length)
}
