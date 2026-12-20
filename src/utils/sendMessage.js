// Envoie le message du formulaire de contact vers la boîte mail du propriétaire du site,
// grâce au service gratuit FormSubmit (https://formsubmit.co).
// La toute première fois, FormSubmit envoie un mail d'activation à cette adresse : il faut cliquer sur le lien.

const ENDPOINT = 'https://formsubmit.co/ajax/'

export async function sendMessage(recipient, { name, email, subject, message }) {
  const response = await fetch(ENDPOINT + recipient, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name,
      email,
      message,
      _replyto: email,
      _subject: `Portfolio — ${subject}`,
      _template: 'table',
    }),
  })
  const result = await response.json()
  if (!response.ok || result.success === 'false') throw new Error('Envoi impossible')
}

// Plan B : ouvre la messagerie de l'utilisateur avec le message déjà rédigé.
export function openMailClient(recipient, { name, email, subject, message }) {
  const body = `${message}\n\n${name} — ${email}`
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
