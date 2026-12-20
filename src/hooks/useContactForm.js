import { useState } from 'react'
import { profile } from '../data/profile'
import { openMailClient, sendMessage } from '../utils/sendMessage'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

// Règle de validation de chaque champ : [fonction de test, message d'erreur]
const RULES = {
  name: [(value) => value.trim().length >= 2, 'Merci d’indiquer ton nom.'],
  email: [(value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), 'Merci d’entrer un e-mail valide.'],
  subject: [(value) => value.trim().length >= 3, 'Merci d’indiquer un objet.'],
  message: [(value) => value.trim().length >= 10, 'Le message doit contenir au moins 10 caractères.'],
}

function validate(values) {
  const errors = {}
  Object.entries(RULES).forEach(([field, [isValid, message]]) => {
    if (!isValid(values[field])) errors[field] = message
  })
  return errors
}

// Gère les valeurs, les erreurs et l'envoi du formulaire de contact.
export function useContactForm() {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' }) // idle | sending | success | fallback

  const setField = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const submit = async (event) => {
    event.preventDefault()
    if (status.type === 'sending') return
    const foundErrors = validate(values)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    setStatus({ type: 'sending', message: '' })
    try {
      await sendMessage(profile.email, values)
      setStatus({ type: 'success', message: '✅ Message envoyé ! Merci, je vous répondrai bientôt.' })
      setValues(EMPTY_FORM)
    } catch {
      setStatus({
        type: 'fallback',
        message: 'L’envoi direct n’est pas disponible ici : ta messagerie va s’ouvrir avec le message pré-rempli.',
      })
      openMailClient(profile.email, values)
    }
  }

  return { values, errors, status, setField, submit }
}
