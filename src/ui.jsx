import { useState, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { add } from './api'
import Header from './Header'

export const Page = ({ title, intro, children }) => (
  <>
    <Header title={title} intro={intro} />
    <main id="content" tabIndex={-1}>{children}</main>
  </>
)

export const Cards = ({ items, art }) => (
  <div className={art ? 'grid art' : 'grid'}>
    {items.map(([t, d, to], i) => (
      <article key={i}>
        <h3>{to ? <Link to={to}>{t}</Link> : t}</h3>
        <p>{d}</p>
      </article>
    ))}
  </div>
)

export const CTA = () => (
  <p>
    <Link className="btn" to="/quote">Request a quote</Link>{' '}
    <Link className="btn ghost" to="/contact">Contact us</Link>
  </p>
)

const fieldLabels = {
  name: 'Full name', email: 'Email address', phone: 'Phone number',
  password: 'Password', subject: 'Subject', message: 'Message',
  description: 'Project description', service: 'Service', role: 'Role', resume: 'Resume (PDF)'
}

export function Form({ fields, button, store, onDone, options = {}, passwordMode = 'new-password', confirmPassword = false, passwordHelp }) {
  const [state, set] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const locked = useRef(false)
  const prefix = useId()

  const submit = async e => {
    e.preventDefault()
    if (locked.current) return
    const f = e.currentTarget
    const data = Object.fromEntries(new FormData(f))
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'string' && !['password','confirmPassword'].includes(key)) {
        data[key] = value.trim()
        if (!data[key]) return set('Error: Please complete all required fields.')
      }
    }
    if (data.email) data.email = data.email.toLowerCase()
    if (confirmPassword && data.password !== data.confirmPassword) return set('Error: Passwords do not match.')
    if (data.phone) {
      const digits = data.phone.replace(/[^0-9]/g, '')
      if (digits.length < 10 || digits.length > 15) return set('Error: Enter a valid phone number with 10–15 digits.')
    }
    if (['message','description'].some(key => typeof data[key] === 'string' && data[key].length < 10)) {
      return set('Error: Enter at least 10 characters in your message or description.')
    }
    for (const [key, values] of Object.entries(options)) {
      const match = values.find(o => o.toLowerCase() === String(data[key] || '').toLowerCase())
      if (!match) return set('Error: Choose an available ' + key + ' from the list.')
      data[key] = match
    }

    locked.current = true
    setBusy(true)
    set('Saving…')
    try {
      const { password, confirmPassword: confirmation, ...safe } = data
      if (onDone) {
        const error = await onDone(data)
        if (error) return set('Error: ' + error)
      }
      if (store) await add(store, safe)
      set('Saved. Thank you.')
      f.reset()
      setShow(false)
    } catch {
      set('Error: Could not save. Check browser storage and try again.')
    } finally {
      locked.current = false
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      {fields.map(n => {
        const id = prefix + '-' + n
        const caption = fieldLabels[n] || n
        return (
          <div className="form-field" key={n}>
            <label htmlFor={id}>{caption}</label>
            {n === 'password' ? (
              <>
                <div className="password-wrapper">
                  <input id={id} name={n} required type={show ? 'text' : 'password'} minLength={8}
                    autoComplete={passwordMode} />
                  <button type="button" className="eye" aria-pressed={show}
                    aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(v => !v)}>
                    {show ? 'Hide' : 'Show'}
                  </button>
                </div>
                {passwordHelp}
                {confirmPassword && (
                  <div className="confirm-password">
                    <label htmlFor={prefix + '-confirm'}>Confirm password</label>
                    <input id={prefix + '-confirm'} name="confirmPassword" type={show ? 'text' : 'password'} minLength={8} autoComplete="new-password" required />
                  </div>
                )}
              </>
            ) : options[n] ? (
              <select id={id} name={n} required defaultValue="">
                <option value="" disabled>Select {n}</option>
                {options[n].map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : ['message', 'description'].includes(n) ? (
              <textarea id={id} name={n} required minLength={10} />
            ) : (
              <input id={id} name={n} required
                type={n === 'email' ? 'email' : n === 'phone' ? 'tel' : n === 'resume' ? 'file' : 'text'}
                autoComplete={['name', 'email'].includes(n) ? n : n === 'phone' ? 'tel' : undefined}
                pattern={n === 'phone' ? '[0-9+ ]{10,20}' : undefined}
                accept={n === 'resume' ? '.pdf,application/pdf' : undefined} />
            )}
          </div>
        )
      })}
      <button className="btn" disabled={busy}>{busy ? 'Saving…' : button}</button>
      <p role="status" aria-live="polite" className={state.startsWith('Error') ? 'msg bad' : 'msg'}>{state}</p>
    </form>
  )
}
