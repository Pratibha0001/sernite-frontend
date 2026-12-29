import { read, save } from './api.js'

// Compatible with existing DEMO password hashes. Production needs server-side password hashing.
export async function hashSecret(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
}

export const normalizeEmail = value => String(value || '').trim().toLowerCase()

function newCode() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('').match(/.{4}/g).join('-')
}
const normalizeCode = code => String(code || '').replace(/[-\s]/g, '').toLowerCase()

export async function createRecoveryCode(email, password) {
  const users = read('users')
  const account = users.find(u => normalizeEmail(u.email) === normalizeEmail(email))
  if (!account || account.pass !== await hashSecret(password)) throw new Error('Current password is incorrect.')
  const code = newCode()
  const recoveryHash = await hashSecret(normalizeCode(code))
  save('users', users.map(u => u === account ? {...u, recoveryHash} : u))
  return code
}

export async function resetPassword({ email, code, password, confirm }) {
  if (password.length < 8) throw new Error('Use at least 8 characters.')
  if (password !== confirm) throw new Error('Passwords do not match.')
  const users = read('users')
  const account = users.find(u => normalizeEmail(u.email) === normalizeEmail(email))
  if (!account?.recoveryHash || account.recoveryHash !== await hashSecret(normalizeCode(code))) {
    throw new Error('Email or recovery code is incorrect. A recovery code must have been generated in your dashboard.')
  }
  const session = read('user')
  const pass = await hashSecret(password)
  save('users', users.map(u => {
    if (u !== account) return u
    const { recoveryHash, ...rest } = u
    return {...rest, pass}
  }))
  if (session.some(u => normalizeEmail(u.email) === normalizeEmail(email))) save('user', [])
}
