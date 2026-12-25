import { useRef, useState } from 'react'
import { ArrowUpRight, Mail, X } from 'lucide-react'
import { LinkedinIcon } from './Icons.jsx'
import { profile } from '../portfolio.js'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const hasContactForm = Boolean(serviceId && templateId && publicKey)
const emailLink = `mailto:${profile.email}`

export default function Contact() {
  const dialog = useRef(null)
  const [status, setStatus] = useState('idle')

  async function sendMessage(event) {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const values = new FormData(form)
    const name = values.get('name').trim()
    const subject = values.get('subject').trim()
    const message = values.get('message').trim()

    if (!name || !subject || message.length < 10) {
      setStatus('invalid')
      return
    }

    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(serviceId, templateId, {
        name,
        from_email: values.get('email').trim(),
        subject,
        message,
        time: new Date().toLocaleString('fr-FR'),
      }, publicKey)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-content">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">Échangeons.</h2>
          <p>Pour parler d’un stage, d’un projet ou d’une collaboration.</p>
        </div>
        <div className="contact-actions">
          {hasContactForm ? (
            <button className="button button-white" type="button" onClick={() => dialog.current.showModal()}>
              <Mail size={18} aria-hidden="true" /> M’écrire
            </button>
          ) : (
            <a className="button button-white" href={emailLink}>
              <Mail size={18} aria-hidden="true" /> M’écrire
            </a>
          )}
          <a className="button button-outline-white" href={profile.linkedin}>
            <LinkedinIcon className="social-icon" /> LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {hasContactForm && <a className="direct-email" href={emailLink}>{profile.email}</a>}
        </div>
      </div>
      {hasContactForm && (
        <dialog ref={dialog} className="contact-dialog" aria-labelledby="dialog-heading" onClose={() => setStatus(current => current === 'sending' ? current : 'idle')}>
          <div className="dialog-header">
            <h2 id="dialog-heading">M’écrire</h2>
            <button className="icon-button" type="button" aria-label="Fermer le formulaire" onClick={() => dialog.current.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={sendMessage}>
            <fieldset disabled={status === 'sending'}>
              <label>Nom <input name="name" autoComplete="name" required maxLength={120} /></label>
              <label>E-mail <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label>Sujet <input name="subject" required maxLength={160} /></label>
              <label>Message <textarea name="message" required minLength={10} maxLength={3000} rows={4} /></label>
              <button className="button button-primary" type="submit">
                {status === 'sending' ? 'Envoi en cours…' : 'Envoyer'}
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </fieldset>
            <p className="form-status" role="status">
              {status === 'invalid' && 'Indiquez un nom, un sujet et un message d’au moins 10 caractères.'}
              {status === 'sent' && 'Message envoyé.'}
              {status === 'error' && <>L’envoi a échoué. <a href={emailLink}>Écrire par e-mail</a>.</>}
            </p>
          </form>
        </dialog>
      )}
    </section>
  )
}
