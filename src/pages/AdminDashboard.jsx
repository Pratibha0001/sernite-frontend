import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Users,
  MessagesSquare,
  BriefcaseBusiness,
  ArrowRight,
  ShieldAlert,
  UserRound,
  Inbox
} from 'lucide-react'

import { posts, projects } from '../data'
import { Page } from '../ui'
import { list, save } from '../api'
import { T, J } from '../shared'
import Manage from '../Manage'

import '../styles/admin-dashboard.css'


export default function AdminDashboard() {

  const [, refresh] = useState(0)
  const [updateError, setUpdateError] = useState('')

  const users = list('users')

  const inquiries = ['contacts', 'quotes'].flatMap(k =>
    list(k).map(r => ({
      ...r,
      k
    }))
  )

  const applications = list('applications')

  const update = (r, status) => {
    try {
      setUpdateError('')

    save(
      r.k,
      list(r.k).map(x =>
        x.id === r.id
          ? { ...x, status }
          : x
      )
    )

    refresh(v => v + 1)
    } catch { setUpdateError('Could not update inquiry. Existing data was retained.') }
  }

  const boxes = [
    {
      title: 'Registered users',
      count: users.length,
      id: 'users',
      icon: Users
    },
    {
      title: 'Inquiries',
      count: inquiries.length,
      id: 'inquiries',
      icon: MessagesSquare
    },
    {
      title: 'Applications',
      count: applications.length,
      id: 'applications',
      icon: BriefcaseBusiness
    }
  ]


  return (

    <Page
      title="Admin dashboard"
      intro="Demo view. Secure admin login and roles need the backend."
    >

      <div className="admin-dashboard-page">
        {updateError && <p role="alert" className="msg bad">{updateError}</p>}


        {/* Demo Security Notice */}

        <div className="admin-demo-notice">

          <ShieldAlert
            size={26}
            aria-hidden="true"
          />

          <div>

            <strong>Demo administration panel</strong>

            <p>
              Data is stored in this browser.
              Secure admin authentication and role-based
              access require a backend.
            </p>

          </div>

        </div>


        {/* Dashboard Overview */}

        <section
          className="admin-overview"
          aria-labelledby="admin-overview-heading"
        >

          <h2 id="admin-overview-heading">
            Dashboard overview
          </h2>

          <p className="admin-section-description">
            View and manage your website activity.
          </p>

          <div className="admin-stats-grid">

            {boxes.map(box => {

              const Icon = box.icon

              return (

                <article
                  className="admin-stat-card"
                  key={box.id}
                >

                  <div className="admin-stat-icon">

                    <Icon
                      size={27}
                      aria-hidden="true"
                    />

                  </div>

                  <h3>{box.title}</h3>

                  <p className="admin-stat-count">
                    {box.count}
                  </p>

                  <a
                    href={`#${box.id}`}
                    className="admin-stat-link"
                    aria-label={`View ${box.title.toLowerCase()}`}
                  >

                    View details

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                    />

                  </a>

                </article>

              )
            })}

          </div>

        </section>


        {/* Registered Users */}

        <section
          id="users"
          className="admin-content-section"
          aria-labelledby="admin-users-heading"
          tabIndex={-1}
        >

          <div className="admin-section-header">

            <div>

              <h2 id="admin-users-heading">
                Registered users
              </h2>

              <p>
                View accounts registered in this browser.
              </p>

            </div>

            <span className="admin-record-count">
              {users.length} users
            </span>

          </div>


          {users.length > 0 ? (

            <div
              className="admin-table-wrapper"
              role="region"
              aria-label="Registered users table"
              tabIndex={0}
            >

              <table className="admin-users-table">

                <caption>
                  Registered user accounts
                </caption>

                <thead>

                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Registered on</th>
                  </tr>

                </thead>

                <tbody>

                  {users.map(u => (

                    <tr key={u.email}>

                      <th scope="row">{u.name}</th>

                      <td>{u.email}</td>

                      <td>{u.date}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          ) : (

            <div className="admin-empty-state">

              <Users
                size={38}
                aria-hidden="true"
              />

              <h3>No registered users</h3>

              <p>No one has registered yet.</p>

            </div>

          )}

        </section>


        {/* Inquiries */}

        <section
          id="inquiries"
          className="admin-content-section"
          aria-labelledby="admin-inquiries-heading"
          tabIndex={-1}
        >

          <div className="admin-section-header">

            <div>

              <h2 id="admin-inquiries-heading">
                Inquiries
              </h2>

              <p>
                Review contact messages and quote requests.
              </p>

            </div>

            <Link
              to="/admin/inquiries"
              className="admin-primary-link"
            >

              View all inquiries

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </Link>

          </div>


          {inquiries.length > 0 ? (

            <div className="admin-inquiries-list">

              {inquiries.map((r, index) => (

                <article
                  className="admin-inquiry-card"
                  key={`${r.k}-${r.id}-${index}`}
                >

                  {/* Inquiry Header */}

                  <div className="admin-inquiry-header">

                    <div className="admin-inquiry-person">

                      <div className="admin-inquiry-avatar">

                        <UserRound
                          size={25}
                          aria-hidden="true"
                        />

                      </div>

                      <div>

                        <h3>{r.name}</h3>

                        <span className="admin-inquiry-type">

                          {r.k === 'contacts'
                            ? 'Contact message'
                            : 'Quote request'}

                        </span>

                      </div>

                    </div>

                    <span className="admin-inquiry-date">
                      {r.date}
                    </span>

                  </div>


                  {/* Contact Details */}

                  <dl className="admin-inquiry-details">

                    <div>

                      <dt>Email</dt>

                      <dd>{r.email}</dd>

                    </div>

                    <div>

                      <dt>Phone</dt>

                      <dd>{r.phone}</dd>

                    </div>

                    {(r.subject || r.service) && (

                      <div>

                        <dt>
                          {r.k === 'contacts'
                            ? 'Subject'
                            : 'Service'}
                        </dt>

                        <dd>
                          {r.subject || r.service}
                        </dd>

                      </div>

                    )}

                  </dl>


                  {/* Inquiry Message */}

                  <div className="admin-inquiry-message">

                    <h4>Message</h4>

                    <p>
                      {r.message || r.description}
                    </p>

                  </div>


                  {/* Status Management */}

                  <div className="admin-inquiry-footer">

                    <label
                      htmlFor={`inquiry-status-${index}`}
                    >
                      Inquiry status
                    </label>

                    <select
                      id={`inquiry-status-${index}`}
                      aria-label={`Status for ${r.name}, inquiry ${index + 1}`}
                      value={r.status ?? ''}
                      onChange={e =>
                        update(r, e.target.value)
                      }
                    >

                      <option value="" disabled>
                        Select status
                      </option>

                      <option value="New">
                        New
                      </option>

                      <option value="In progress">
                        In progress
                      </option>

                      <option value="Closed">
                        Closed
                      </option>

                    </select>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            <div className="admin-empty-state">

              <Inbox
                size={38}
                aria-hidden="true"
              />

              <h3>No inquiries yet</h3>

              <p>
                Contact messages and quote requests
                will appear here.
              </p>

            </div>

          )}

        </section>


        {/* Existing Management Component */}

        <section
          id="applications"
          className="admin-content-section admin-management-section"
          aria-labelledby="admin-management-heading"
          tabIndex={-1}
        >

          <div className="admin-section-header">

            <div>

              <h2 id="admin-management-heading">
                Content and application management
              </h2>

              <p>
                Manage website content and existing
                application records.
              </p>

            </div>

          </div>

          <Manage
            seeds={{
              posts,
              projects,
              testimonials: T,
              jobs: J
            }}
          />

        </section>

      </div>

    </Page>

  )
}