import { Link } from 'react-router-dom'
import {
  Globe,
  Code2,
  Smartphone,
  TabletSmartphone,
  Cloud,
  Brain,
  Palette,
  ShoppingCart,
  Database,
  Layers,
  ArrowRight
} from 'lucide-react'

import { Page } from '../ui'
import { svc } from '../shared'
import '../styles/services.css'

const serviceIcons = {
  '/services/web': Globe,
  '/services/software': Code2,
  '/services/mobile': Smartphone,
  '/services/android': Smartphone,
  '/services/ios': TabletSmartphone,
  '/services/cloud': Cloud,
  '/services/ai-ml': Brain,
  '/services/ui-ux': Palette,
  '/services/ecommerce': ShoppingCart,
  '/services/crm-erp': Database
}

export default function Services() {
  return (
    <Page
      title="Our services"
      intro="Technology solutions for startups, enterprises and growing businesses."
    >

      <section
        className="services-page-section"
        aria-labelledby="services-page-heading"
      >

        <div className="services-page-heading">

          <span className="services-page-eyebrow">
            OUR EXPERTISE
          </span>

          <h2 id="services-page-heading">
            Technology solutions for your business
          </h2>

          <p>
            Explore our range of digital services
            designed to meet your business requirements.
          </p>

        </div>

        <div className="services-page-grid">

          {svc.map(([title, description, path]) => {

            const Icon = serviceIcons[path] || Layers

            return (

              <article
                className="services-page-card"
                key={path}
              >

                <div className="services-page-icon">

                  <Icon
                    size={28}
                    aria-hidden="true"
                  />

                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <Link
                  to={path}
                  className="services-page-link"
                  aria-label={`Learn more about ${title}`}
                >
                  Learn more

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />

                </Link>

              </article>

            )
          })}

        </div>

      </section>


      {/* Contact CTA */}

      <section
        className="services-page-cta"
        aria-labelledby="services-cta-heading"
      >

        <span className="services-page-eyebrow">
          LET'S WORK TOGETHER
        </span>

        <h2 id="services-cta-heading">
          Not sure which service you need?
        </h2>

        <p>
          Tell us about your business requirements
          and explore the right technology solution.
        </p>

        <div className="services-cta-actions">

          <Link
            to="/quote"
            className="services-cta-primary"
          >
            Request a quote

            <ArrowRight
              size={18}
              aria-hidden="true"
            />

          </Link>

          <Link
            to="/contact"
            className="services-cta-secondary"
          >
            Contact us
          </Link>

        </div>

      </section>

    </Page>
  )
}