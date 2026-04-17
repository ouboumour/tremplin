'use client'

import { useState } from 'react'
import styles from './ContactForm.module.css'

// ── Types ────────────────────────────────────────────────────────────────────

type Civility = 'Mme' | 'M' | ''
type Subject = 'visite' | 'rappel' | 'photos' | ''

interface Availability {
  id: number
  day: string
  hour: string
  min: string
  label: string
}

export interface ContactFormValues {
  civility: Civility
  nom: string
  prenom: string
  email: string
  telephone: string
  subject: Subject
  message: string
  availabilities: Availability[]
}

interface ContactFormProps {
  backgroundImage?: string
  onSubmit?: (values: ContactFormValues) => void
}

// ── Constants ─────────────────────────────────────────────────────────────────

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
const HOURS = Array.from({ length: 16 }, (_, i) => `${i + 7}h`)
const MINUTES = ['0m', '15m', '30m', '45m']

// ── Component ─────────────────────────────────────────────────────────────────

export default function ContactForm({ backgroundImage, onSubmit }: ContactFormProps) {
  const [civility, setCivility] = useState<Civility>('')
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [subject, setSubject] = useState<Subject>('')
  const [message, setMessage] = useState('')

  const [day, setDay] = useState(DAYS[0])
  const [hour, setHour] = useState(HOURS[0])
  const [min, setMin] = useState(MINUTES[0])
  const [availabilities, setAvailabilities] = useState<Availability[]>([])

  const handleAddAvailability = () => {
    const minSuffix = parseInt(min) ? min : ''
    const label = `${day} à ${hour}${minSuffix}`
    setAvailabilities(prev => [...prev, { id: Date.now(), day, hour, min, label }])
  }

  const handleRemoveAvailability = (id: number) => {
    setAvailabilities(prev => prev.filter(a => a.id !== id))
  }

  const handleSubmit = () => {
    const values: ContactFormValues = {
      civility,
      nom,
      prenom,
      email,
      telephone,
      subject,
      message,
      availabilities,
    }
    onSubmit?.(values)
  }

  const rootStyle = backgroundImage
    ? { backgroundImage: `url('${backgroundImage}')` }
    : {}

  return (
    <div className={styles.root} style={rootStyle}>
      <div className={styles.overlay} />
      <div className={styles.inner}>

        <h2 className={styles.title}>CONTACTEZ L'AGENCE</h2>

        <div className={styles.columns}>

          {/* ── Left column: coordonnées ── */}
          <div className={styles.col}>
            <p className={styles.sectionLabel}>VOS COORDONNÉES</p>

            <div className={styles.radioGroup}>
              {(['Mme', 'M'] as Civility[]).map(v => (
                <label key={v} className={styles.radio}>
                  <input
                    type="radio"
                    name="civility"
                    value={v}
                    checked={civility === v}
                    onChange={() => setCivility(v)}
                  />
                  <span className={styles.radioDot} />
                  {v}
                </label>
              ))}
            </div>

            <div className={styles.row2}>
              <input
                className={styles.input}
                type="text"
                placeholder="Nom"
                value={nom}
                onChange={e => setNom(e.target.value)}
              />
              <input
                className={styles.input}
                type="text"
                placeholder="Prénom"
                value={prenom}
                onChange={e => setPrenom(e.target.value)}
              />
            </div>
            <input
              className={styles.input}
              type="email"
              placeholder="Adresse mail"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <input
              className={styles.input}
              type="tel"
              placeholder="Téléphone"
              value={telephone}
              onChange={e => setTelephone(e.target.value)}
            />
          </div>

          {/* ── Right column: message ── */}
          <div className={styles.col}>
            <p className={styles.sectionLabel}>VOTRE MESSAGE</p>

            <div className={styles.radioGroup}>
              {([
                { value: 'visite', label: 'Demande de visite' },
                { value: 'rappel', label: 'Être rappelé.e' },
                { value: 'photos', label: 'Plus de photos' },
              ] as { value: Subject; label: string }[]).map(opt => (
                <label key={opt.value} className={styles.radio}>
                  <input
                    type="radio"
                    name="subject"
                    value={opt.value}
                    checked={subject === opt.value}
                    onChange={() => setSubject(opt.value)}
                  />
                  <span className={styles.radioDot} />
                  {opt.label}
                </label>
              ))}
            </div>

            <textarea
              className={styles.textarea}
              placeholder="Votre message"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

        </div>

        {/* ── Availabilities ── */}
        <div className={styles.availSection}>
          <p className={styles.sectionLabel}>DISPONIBILITÉS POUR UNE VISITE</p>

          <div className={styles.availControls}>
            <select className={styles.select} value={day} onChange={e => setDay(e.target.value)}>
              {DAYS.map(d => <option key={d}>{d}</option>)}
            </select>
            <select className={styles.select} value={hour} onChange={e => setHour(e.target.value)}>
              {HOURS.map(h => <option key={h}>{h}</option>)}
            </select>
            <select className={styles.select} value={min} onChange={e => setMin(e.target.value)}>
              {MINUTES.map(m => <option key={m}>{m}</option>)}
            </select>

            <button className={styles.btnAdd} type="button" onClick={handleAddAvailability}>
              AJOUTER DISPO
            </button>
            <button className={styles.btnSubmit} type="button" onClick={handleSubmit}>
              ENVOYER
            </button>
          </div>

          {availabilities.length > 0 && (
            <div className={styles.tags}>
              {availabilities.map(a => (
                <div key={a.id} className={styles.tag}>
                  {a.label}
                  <button
                    className={styles.tagRemove}
                    type="button"
                    onClick={() => handleRemoveAvailability(a.id)}
                    aria-label={`Supprimer ${a.label}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
