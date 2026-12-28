import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  Inbox,
  Mail,
  Clock,
  CheckCircle,
  Search,
  UserRound,
  ShieldAlert
} from 'lucide-react'

import { Page } from '../ui'
import { list, save } from '../api'

import '../styles/inquiries.css'

const statuses = ['New', 'In progress', 'Closed']

export default function Inquiries() {

  const [, refresh] = useState(0)

  const [search, setSearch] = useState('')

  const [filter, setFilter] = useState('All')

  const [message, setMessage] = useState('')

  const [isError, setIsError] = useState(false)


  // Existing LocalStorage records

  const rows = ['contacts', 'quotes'].flatMap(k =>
    list(k).map(r => ({
      ...r,
      k
    }))
  )


  // Existing status update functionality

  const update = (r, status) => {

    try {

      save(
        r.k,
        list(r.k).map(x =>
          x.id === r.id
            ? { ...x, status }
            : x
        )
      )

      refresh(v => v + 1)

      setIsError(false)

      setMessage(
        `Status updated to ${status} for ${r.name}.`
      )

    } catch {

      setIsError(true)

      setMessage(
        'Could not update status. Please try again.'
      )

    }

  }


  // Dynamic statistics

  const stats = [
    {
      title: 'Total inquiries',
      count: rows.length,
      icon: Inbox
    },
    {
      title: 'New',
      count: rows.filter(r => r.status === 'New').length,
      icon: Mail
    },
    {
      title: 'In progress',
      count: rows.filter(r => r.status === 'In progress').length,
      icon: Clock
    },
    {
      title: 'Closed',
      count: rows.filter(r => r.status === 'Closed').length,
      icon: CheckCircle
    }
  ]


  // Search and filter functionality

  const filteredRows = rows.filter(r => {

    const matchesStatus =
      filter === 'All' || r.status === filter

    const searchableText = [
      r.name,
      r.email,
      r.phone,
      r.subject,
      r.service,
      r.message,
      r.description,
      r.k === 'contacts'
        ? 'Contact message'
        : 'Quote request'
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesSearch = searchableText.includes(
      search.trim().toLowerCase()
    )

    return matchesStatus && matchesSearch

  })


  return (

    <Page title="Manage inquiries">

      <div className="inquiries-page">


        {/* Back to Admin Dashboard */}

        <Link
          to="/admin"
          className="inquiries-back-link"
        >

          <ArrowLeft
            size={19}
            aria-hidden="true"
          />

          Back to admin dashboard

        </Link>


        {/* Demo Notice */}

        <div className="inquiries-demo-notice">

          <ShieldAlert
            size={22}
            aria-hidden="true"
          />

          <p>
            Demo administration view. Inquiries are stored
            in this browser only. Secure admin access
            requires a backend.
          </p>

        </div>


        {/* Statistics */}

        <section
          className="inquiries-overview"
          aria-labelledby="inquiries-overview-heading"
        >

          <h2 id="inquiries-overview-heading">
            Inquiry overview
          </h2>

          <div className="inquiries-stats-grid">

            {stats.map(stat => {

              const Icon = stat.icon

              return (

                <article
                  className="inquiries-stat-card"
                  key={stat.title}
                >

                  <div className="inquiries-stat-icon">

                    <Icon
                      size={26}
                      aria-hidden="true"
                    />

                  </div>

                  <h3>{stat.title}</h3>

                  <p className="inquiries-stat-count">
                    {stat.count}
                  </p>

                </article>

              )

            })}

          </div>

        </section>


        {/* Inquiry Management */}

        <section
          className="inquiries-content"
          aria-labelledby="inquiries-content-heading"
        >

          <div className="inquiries-section-heading">

            <h2 id="inquiries-content-heading">
              All inquiries
            </h2>

            <p>
              Review contact messages, quote requests
              and update their status.
            </p>

          </div>


          {/* Search and Filter */}

          <div className="inquiries-toolbar">

            <div className="inquiries-search-field">

              <label htmlFor="inquiries-search">
                Search inquiries
              </label>

              <div className="inquiries-search-wrapper">

                <Search
                  size={19}
                  aria-hidden="true"
                />

                <input
                  id="inquiries-search"
                  type="search"
                  placeholder="Search by name, email or subject"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />

              </div>

            </div>


            <div className="inquiries-filter-field">

              <label htmlFor="inquiries-filter">
                Filter by status
              </label>

              <select
                id="inquiries-filter"
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >

                <option value="All">
                  All statuses
                </option>

                {statuses.map(status => (

                  <option
                    key={status}
                    value={status}
                  >
                    {status}
                  </option>

                ))}

              </select>

            </div>

          </div>


          {/* Result Count */}

          <p
            className="inquiries-result-count"
            role="status"
          >

            Showing {filteredRows.length} of {rows.length} inquiries

          </p>


          {/* Status Update Feedback */}

          <p
            role="status"
            className={
              message
                ? `inquiries-feedback ${isError ? 'error' : 'success'}`
                : 'inquiries-feedback'
            }
          >

            {message}

          </p>


          {/* Inquiry Records */}

          {filteredRows.length > 0 ? (

            <div className="inquiries-list">

              {filteredRows.map(r => (

                <article
                  className="inquiries-card"
                  key={`${r.k}-${r.id}`}
                >

                  {/* Client Information */}

                  <div className="inquiries-card-header">

                    <div className="inquiries-client">

                      <div className="inquiries-avatar">

                        <UserRound
                          size={26}
                          aria-hidden="true"
                        />

                      </div>

                      <div>

                        <h3>{r.name}</h3>

                        <span className="inquiries-type">

                          {r.k === 'contacts'
                            ? 'Contact message'
                            : 'Quote request'}

                        </span>

                      </div>

                    </div>

                    <span className="inquiries-date">

                      {r.date || 'Date not available'}

                    </span>

                  </div>


                  {/* Contact Details */}

                  <dl className="inquiries-details">

                    <div>

                      <dt>Email</dt>

                      <dd>{r.email}</dd>

                    </div>

                    <div>

                      <dt>Phone</dt>

                      <dd>{r.phone}</dd>

                    </div>

                    {(r.subject || r.service) && (

                      <div className="inquiries-subject">

                        <dt>

                          {r.k === 'contacts'
                            ? 'Subject'
                            : 'Requested service'}

                        </dt>

                        <dd>
                          {r.subject || r.service}
                        </dd>

                      </div>

                    )}

                  </dl>


                  {/* View Message */}

                  <details className="inquiries-message">

                    <summary>

                      <span className="inquiries-view-text">
                        View message
                      </span>

                      <span className="inquiries-hide-text">
                        Hide message
                      </span>

                    </summary>

                    <div className="inquiries-message-content">

                      <p>
                        {r.message || r.description}
                      </p>

                    </div>

                  </details>


                  {/* Status Management */}

                  <div className="inquiries-card-footer">

                    <label
                      htmlFor={`status-${r.k}-${r.id}`}
                    >
                      Inquiry status
                    </label>

                    <select
                      id={`status-${r.k}-${r.id}`}
                      aria-label={`Inquiry status for ${r.name}, ${r.k === 'contacts' ? 'contact message' : 'quote request'}, reference ${r.id}`}
                      value={r.status ?? ''}
                      onChange={e =>
                        update(r, e.target.value)
                      }
                    >

                      <option value="" disabled>
                        Select status
                      </option>

                      {statuses.map(status => (

                        <option
                          key={status}
                          value={status}
                        >

                          {status}

                        </option>

                      ))}

                    </select>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* Empty State */

            <div className="inquiries-empty">

              <div className="inquiries-empty-icon">

                {rows.length ? (

                  <Search
                    size={38}
                    aria-hidden="true"
                  />

                ) : (

                  <Inbox
                    size={38}
                    aria-hidden="true"
                  />

                )}

              </div>

              <h3>

                {rows.length
                  ? 'No matching inquiries'
                  : 'No inquiries yet'}

              </h3>

              <p>

                {rows.length
                  ? 'Try a different search or status filter.'
                  : 'Submitted contact messages and quote requests will appear here.'}

              </p>

              {rows.length > 0 && (

                <button
                  type="button"
                  className="inquiries-reset-button"
                  onClick={() => {

                    setSearch('')

                    setFilter('All')

                  }}
                >

                  Clear filters

                </button>

              )}

            </div>

          )}

        </section>

      </div>

    </Page>

  )

}