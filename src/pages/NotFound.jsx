import { Link } from 'react-router-dom'

import {
  FileSearch,
  House,
  ArrowRight
} from 'lucide-react'

import { Page } from '../ui'

import '../styles/not-found.css'


export default function NotFound() {

  return (

    <Page title="Page not found">

      <section
        className="not-found-section"
        aria-labelledby="not-found-heading"
      >

        <div className="not-found-card">

          <div className="not-found-icon">

            <FileSearch
              size={42}
              aria-hidden="true"
            />

          </div>


          {/* Error Code */}

          <p
            className="not-found-code"
            aria-label="Error 404"
          >

            4<span>0</span>4

          </p>


          <h2 id="not-found-heading">

            Oops! Page not found.

          </h2>


          <p className="not-found-description">

            The page you are looking for may have been
            moved, removed or does not exist.

            You can return to our homepage or explore
            our services.

          </p>


          {/* Navigation Links */}

          <div className="not-found-actions">

            <Link
              to="/"
              className="not-found-primary"
            >

              <House
                size={19}
                aria-hidden="true"
              />

              Go to home

            </Link>


            <Link
              to="/services"
              className="not-found-secondary"
            >

              Explore services

              <ArrowRight
                size={19}
                aria-hidden="true"
              />

            </Link>

          </div>


          {/* Help Section */}

          <div className="not-found-help">

            <p>

              Need assistance?{' '}

              <Link to="/contact">

                Contact us

              </Link>

            </p>

          </div>

        </div>

      </section>

    </Page>

  )

}