import { profile } from '../data/profile'
import { useContactForm } from '../hooks/useContactForm'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import SocialLinks from '../components/ui/SocialLinks'
import { cardClass } from '../components/ui/styles'

const INFO = [
  { label: 'E-mail', icon: 'mail', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Téléphone', icon: 'phone', value: profile.phone, href: `tel:${profile.phone}` },
  { label: 'Localisation', icon: 'pin', value: profile.location },
]

const inputClass = 'w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-accent dark:border-slate-700'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

function ContactForm() {
  const { values, errors, status, setField, submit } = useContactForm()
  const sending = status.type === 'sending'

  return (
    <form onSubmit={submit} noValidate className={`${cardClass} space-y-5 p-6`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Votre nom" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required value={values.name} onChange={setField('name')} placeholder="Prénom Nom" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputClass} />
        </Field>
        <Field id="email" label="Votre e-mail" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={setField('email')} placeholder="nom@exemple.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputClass} />
        </Field>
      </div>
      <Field id="subject" label="Objet" error={errors.subject}>
        <input id="subject" name="subject" required value={values.subject} onChange={setField('subject')} placeholder="Comment puis-je vous aider ?" aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'subject-error' : undefined} className={inputClass} />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea id="message" name="message" rows="5" required value={values.message} onChange={setField('message')} placeholder="Votre message ici…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={inputClass} />
      </Field>

      <button disabled={sending} className="glow w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60">
        {sending ? 'Envoi en cours…' : 'Envoyer le message'}
      </button>
      {status.message && (
        <p role="status" className={`text-sm ${status.type === 'success' ? 'text-emerald-600' : 'text-amber-600'}`}>{status.message}</p>
      )}
    </form>
  )
}

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Me contacter"
      subtitle="Une question ou l’envie de collaborer ? N’hésitez pas à m’écrire, j’aimerais beaucoup avoir de vos nouvelles !"
    >
      <div className="grid gap-10 md:grid-cols-[1fr_1.7fr]">
        <Reveal>
          <h3 className="text-lg font-semibold">Informations de contact</h3>
          <p className="mt-3 text-slate-500">Remplissez le formulaire et je vous répondrai dès que possible.</p>

          <ul className="mt-6 space-y-5">
            {INFO.map(({ label, icon, value, href }) => (
              <li key={label} className="flex gap-4">
                <Icon name={icon} className="mt-0.5 text-accent" />
                <div>
                  <p className="font-medium">{label}</p>
                  {href
                    ? <a href={href} className="text-sm text-slate-500 hover:text-accent">{value}</a>
                    : <p className="text-sm text-slate-500">{value}</p>}
                </div>
              </li>
            ))}
          </ul>

          <h3 className="mt-10 text-lg font-semibold">Retrouvez-moi</h3>
          <div className="mt-4 flex gap-4"><SocialLinks variant="circle" /></div>
        </Reveal>

        <Reveal delay={0.1}><ContactForm /></Reveal>
      </div>
    </Section>
  )
}
