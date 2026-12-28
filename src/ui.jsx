import { useState } from 'react'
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

export function Form({ fields, button, store, onDone, options = {} }) {
  const [state, set] = useState('')
  const [show, setShow] = useState(false)

  const submit = async e => {
    e.preventDefault()

    const f = e.target
    const data = Object.fromEntries(new FormData(f))

    for (const [k, v] of Object.entries(options)) {
      const m = v.find(
        o => o.toLowerCase() === data[k].trim().toLowerCase()
      )

      if (!m) {
        return set(
          `Error: "${data[k]}" is not available. Choose one from the ${k} list.`
        )
      }

      data[k] = m
    }

    set('Saving…')

    try {
      const { password, ...safe } = data

      if (store) await add(store, safe)

      const error = await onDone?.(data)

      if (error) return set('Error: ' + error)

      set('Saved. Thank you.')
      f.reset()
    } catch {
      set('Error: could not save. Please try again.')
    }
  }

  return (
    <form onSubmit={submit}>
      {fields.map(n => (
        <label key={n}>
          {n}

          {n === 'password' ? (
            <div className="password-wrapper">
              <input
                name={n}
                required
                type={show ? 'text' : 'password'}
                minLength={8}
              />

              <button
                type="button"
                className="eye"
                aria-label={show ? 'Hide password' : 'Show password'}
                aria-pressed={show}
                onClick={() => setShow(!show)}
              >
                {show ? 'Hide' : 'Show'}
              </button>
            </div>
          ) : ['message', 'description'].includes(n) ? (
            <textarea
              name={n}
              required
              minLength="10"
            />
          ) : (
            <input
              name={n}
              required
              list={options[n] ? 'opt-' + n : undefined}
              type={
                n === 'email' ? 'email' :
                n === 'phone' ? 'tel' :
                n === 'resume' ? 'file' : 'text'
              }
              pattern={
                n === 'phone' ? '[0-9+ ]{10,15}' : undefined
              }
            />
          )}

          {options[n] && (
            <datalist id={'opt-' + n}>
              {options[n].map(o => (
                <option key={o} value={o} />
              ))}
            </datalist>
          )}
        </label>
      ))}

      <button className="btn">{button}</button>

      <p
        role="status"
        className={
          state.startsWith('Error') ? 'msg bad' : state && 'msg'
        }
      >
        {state}
      </p>
    </form>
  )
}