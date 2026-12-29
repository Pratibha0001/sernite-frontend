import { useEffect, useState } from 'react'
import { storageProblem } from '../api'

export default function StorageNotice() {
  const [error, setError] = useState(storageProblem)
  useEffect(() => {
    const check = () => setError(storageProblem())
    const failed = () => setError(true)
    window.addEventListener('storage', check)
    window.addEventListener('sernite-storage-change', check)
    window.addEventListener('sernite-storage-error', failed)
    return () => {
      window.removeEventListener('storage', check)
      window.removeEventListener('sernite-storage-change', check)
      window.removeEventListener('sernite-storage-error', failed)
    }
  }, [])
  return error ? <div className="storage-notice" role="alert">Browser storage could not be read or saved. Existing records have not been reset. Check your browser storage settings or available space before trying again.</div> : null
}
