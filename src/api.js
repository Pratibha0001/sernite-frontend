// Browser-only demo storage. Preserve existing keys; never overwrite unreadable data.
export const storageKeys = ['users','user','contacts','quotes','applications','posts','projects','testimonials','jobs']
export function read(key, fallback = []) {
  const raw = localStorage.getItem(key)
  if (raw === null) return fallback
  const value = JSON.parse(raw)
  if (!Array.isArray(value) || value.some(item => !item || typeof item !== 'object' || Array.isArray(item))) {
    throw new Error('Invalid stored records')
  }
  return value
}

export function list(key) {
  try { return read(key) } catch { return [] }
}

export function get(key, seed) {
  try { return read(key, seed) } catch { return seed }
}

export function save(key, value) {
  try {
    read(key) // Prevent silently overwriting corrupted/unreadable records.
    if (!Array.isArray(value)) throw new Error('Expected an array')
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    if (typeof window !== 'undefined') window.dispatchEvent(new Event('sernite-storage-error'))
    throw error
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('sernite-storage-change'))
}

export async function add(key, item) {
  const records = read(key)
  const id = Math.max(Date.now(), ...records.map(r => Number(r.id) || 0).map(id => id + 1))
  save(key, [...records, { ...item, id, date: new Date().toLocaleDateString(), status: 'New' }])
}

export function storageProblem() {
  try {
    for (const key of storageKeys) read(key)
    return false
  } catch { return true }
}
