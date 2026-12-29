import { useState } from 'react'
import { KeyRound } from 'lucide-react'
import { createRecoveryCode } from '../auth'

export default function RecoverySettings({ email }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const password = new FormData(form).get('password')
    setBusy(true)
    setError('')
    try {
      setCode(await createRecoveryCode(email, password))
      form.reset()
    } catch (err) {
      setError(err.message || 'Could not generate code.')
    } finally { setBusy(false) }
  }
  return (
    <section className="recovery-settings" aria-labelledby="recovery-settings-heading">
      <KeyRound size={28} aria-hidden="true" />
      <h2 id="recovery-settings-heading">Account recovery</h2>
      <p>Generate a recovery code before forgetting your password. Keep it somewhere private. Generating a new code replaces any previous code.</p>
      <form onSubmit={submit}>
        <label>Current password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="btn" disabled={busy}>{busy ? 'Generating…' : 'Generate recovery code'}</button>
        <p className="msg bad" role="status">{error}</p>
      </form>
      {code && <div className="recovery-code" role="status"><strong>Save this one-time recovery code privately</strong><code>{code}</code><button type="button" onClick={() => setCode('')}>Hide recovery code</button></div>}
    </section>
  )
}
