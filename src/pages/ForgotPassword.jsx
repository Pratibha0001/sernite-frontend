import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound, ArrowLeft, CheckCircle } from 'lucide-react'
import { Page } from '../ui'
import { resetPassword } from '../auth'
import '../styles/auth.css'

export default function ForgotPassword() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    setStatus('')
    try {
      await resetPassword(data)
      setSuccess(true)
    } catch (error) {
      setStatus(error.message || 'Could not reset password. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Page title="Reset password" intro="Recover your account in this browser using your saved recovery code.">
      <section className="recovery-layout" aria-labelledby="reset-heading">
        <div className="recovery-aside">
          <KeyRound size={44} aria-hidden="true" />
          <h2>Recover access to your account</h2>
          <p>Use the recovery code you generated in My dashboard. The code can only be used once.</p>
          <p className="recovery-note">This is a browser-only demo. Email-based password recovery will require backend integration. Do not use a real password or personal information.</p>
        </div>
        <div className="recovery-panel">
          {success ? (
            <div role="status">
              <CheckCircle size={42} aria-hidden="true" />
              <h2 id="reset-heading">Password updated</h2>
              <p>Your recovery code has been used. Sign in with your new password and generate another recovery code in your dashboard.</p>
              <Link className="btn" to="/login">Go to login</Link>
            </div>
          ) : (
            <>
              <h2 id="reset-heading">Set a new password</h2>
              <form onSubmit={submit}>
                <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
                <label>Recovery code<input name="code" autoComplete="off" spellCheck={false} required /></label>
                <label>New password<input name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
                <label>Confirm password<input name="confirm" type="password" autoComplete="new-password" minLength={8} required /></label>
                <button className="btn" disabled={busy}>{busy ? 'Updating…' : 'Reset password'}</button>
                <p role="status" className="msg bad">{status}</p>
              </form>
              <p><Link to="/login"><ArrowLeft size={16} aria-hidden="true" /> Back to login</Link></p>
              <p>No recovery code? You must generate one while signed in. Contact the project administrator for the production recovery process.</p>
            </>
          )}
        </div>
      </section>
    </Page>
  )
}
