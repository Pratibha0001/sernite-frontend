import {
  Link,
  Navigate,
  useNavigate
} from 'react-router-dom'

import {
  UserRound,
  FolderOpen,
  Mail,
  FileText,
  LogOut,
  Plus,
  ArrowRight,
  Inbox
} from 'lucide-react'

import { Page } from '../ui'
import RecoverySettings from '../components/RecoverySettings'
import { normalizeEmail } from '../auth'
import { list, save } from '../api'
import '../styles/dashboard.css'


export default function Dashboard() {

  const nav = useNavigate()

  const u = list('user')[0]


  // Existing login protection

  if (!u) {
    return <Navigate to="/login" replace />
  }


  // User's contact messages

  const contacts = list('contacts')
    .filter(x => normalizeEmail(x.email) === normalizeEmail(u.email))


  // User's quote requests

  const quotes = list('quotes')
    .filter(x => normalizeEmail(x.email) === normalizeEmail(u.email))


  // Combine existing enquiries

  const mine = [
    ...contacts.map(item => ({
      ...item,
      enquiryType: 'Contact message'
    })),

    ...quotes.map(item => ({
      ...item,
      enquiryType: 'Quote request'
    }))
  ]


  // Dashboard statistics

  const stats = [
    {
      title: 'Total enquiries',
      count: mine.length,
      icon: FolderOpen
    },
    {
      title: 'Contact messages',
      count: contacts.length,
      icon: Mail
    },
    {
      title: 'Quote requests',
      count: quotes.length,
      icon: FileText
    }
  ]


  // Existing sign-out functionality

  const handleSignOut = () => {

    try {
      save('user', [])
      nav('/login')
    } catch {
      // The shared storage notice explains the browser storage error.
    }

  }


  return (

    <Page
      title="Your dashboard"
      intro={u.email}
    >

      <div className="user-dashboard">


        {/* Welcome Section */}

        <section
          className="dashboard-welcome"
          aria-labelledby="dashboard-welcome-heading"
        >

          <div className="dashboard-user-info">

            <div className="dashboard-user-avatar">

              <UserRound
                size={32}
                aria-hidden="true"
              />

            </div>

            <div>

              <h2 id="dashboard-welcome-heading">
                Welcome to your dashboard
              </h2>

              <p className="dashboard-user-email">
                {u.email}
              </p>

              <p>
                Manage and track your enquiries.
              </p>

            </div>

          </div>

          <button
            type="button"
            className="dashboard-logout"
            onClick={handleSignOut}
          >

            <LogOut
              size={19}
              aria-hidden="true"
            />

            Sign out

          </button>

        </section>


        {/* Dashboard Statistics */}

        <section
          className="dashboard-overview"
          aria-labelledby="dashboard-overview-heading"
        >

          <h2 id="dashboard-overview-heading">
            Account overview
          </h2>

          <div className="dashboard-stats-grid">

            {stats.map(stat => {

              const Icon = stat.icon

              return (

                <article
                  className="dashboard-stat-card"
                  key={stat.title}
                >

                  <div className="dashboard-stat-icon">

                    <Icon
                      size={26}
                      aria-hidden="true"
                    />

                  </div>

                  <h3>{stat.title}</h3>

                  <p className="dashboard-stat-count">
                    {stat.count}
                  </p>

                </article>

              )
            })}

          </div>

        </section>


        {/* User Enquiries */}

        <section
          className="dashboard-enquiries"
          aria-labelledby="dashboard-enquiries-heading"
        >

          <div className="dashboard-enquiries-header">

            <div>

              <h2 id="dashboard-enquiries-heading">
                Your enquiries
              </h2>

              <p>
                View your submitted messages
                and quote requests.
              </p>

            </div>

            <Link
              to="/quote"
              className="dashboard-primary-link"
            >

              <Plus
                size={19}
                aria-hidden="true"
              />

              New enquiry

            </Link>

          </div>


          {mine.length > 0 ? (

            <div
              className="dashboard-table-wrapper"
              role="region"
              aria-label="Your enquiries table"
              tabIndex={0}
            >

              <table className="dashboard-table">

                <caption>
                  Your contact messages and quote requests
                </caption>

                <thead>

                  <tr>
                    <th scope="col">Enquiry</th>
                    <th scope="col">Type</th>
                    <th scope="col">Date</th>
                    <th scope="col">Status</th>
                  </tr>

                </thead>

                <tbody>

                  {mine.map((m, index) => (

                    <tr
                      key={`${m.enquiryType}-${m.id}-${index}`}
                    >

                      <th scope="row">

                        {m.subject ||
                          m.service ||
                          'Enquiry ' + (m.id ?? index + 1)}

                      </th>

                      <td>{m.enquiryType}</td>

                      <td>{m.date || 'Not available'}</td>

                      <td>

                        <span className="dashboard-status">

                          {m.status || 'Not specified'}

                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          ) : (

            /* Empty State */

            <div className="dashboard-empty">

              <div className="dashboard-empty-icon">

                <Inbox
                  size={40}
                  aria-hidden="true"
                />

              </div>

              <h3>No enquiries yet</h3>

              <p>
                Your contact messages and quote requests
                will appear here.
              </p>

              <Link
                to="/quote"
                className="dashboard-primary-link"
              >

                Request a quote

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

            </div>

          )}

        </section>


        <RecoverySettings email={u.email} />

        {/* Help Section */}

        <section
          className="dashboard-help"
          aria-labelledby="dashboard-help-heading"
        >

          <span className="dashboard-eyebrow">
            WE ARE HERE TO HELP
          </span>

          <h2 id="dashboard-help-heading">
            Need help with your next project?
          </h2>

          <p>
            Get in touch with our team or request
            a new project quote.
          </p>

          <div className="dashboard-help-actions">

            <Link
              to="/quote"
              className="dashboard-help-primary"
            >

              Request a quote

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </Link>

            <Link
              to="/contact"
              className="dashboard-help-secondary"
            >

              Contact us

            </Link>

          </div>

        </section>

      </div>

    </Page>

  )
}