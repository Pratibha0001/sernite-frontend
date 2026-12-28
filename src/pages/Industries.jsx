import '../styles/pages.css'
import '../styles/industries.css'

import { Link } from 'react-router-dom'
import { Page } from '../ui'

import {
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Landmark,
  Truck,
  Factory,
  ArrowRight,
  CheckCircle,
  Layers
} from 'lucide-react'

const list = [
  [
    'Healthcare',
    'Appointments and records are hard to track.',
    'Booking systems and patient portals',
    'crm-erp'
  ],
  [
    'Retail',
    'Stock and sales do not match.',
    'Online stores and inventory tools',
    'ecommerce'
  ],
  [
    'Education',
    'Fees and attendance are managed by hand.',
    'Learning portals and fee tracking',
    'web'
  ],
  [
    'Finance',
    'Reports take too long to prepare.',
    'Secure dashboards and reporting',
    'software'
  ],
  [
    'Logistics',
    'Customers cannot see shipment status.',
    'Tracking apps and route planning',
    'mobile'
  ],
  [
    'Manufacturing',
    'Production data sits in separate sheets.',
    'ERP modules and analytics',
    'crm-erp'
  ]
]

const industryIcons = {
  Healthcare: HeartPulse,
  Retail: ShoppingBag,
  Education: GraduationCap,
  Finance: Landmark,
  Logistics: Truck,
  Manufacturing: Factory
}

export default function Industries() {
  return (
    <Page
      title="Industries we serve"
      intro="Common challenges and how we can help."
    >

      <section
        className="industries-page-section"
        aria-labelledby="industries-page-heading"
      >

        <div className="industries-page-heading">

          <span className="industries-page-eyebrow">
            INDUSTRY EXPERTISE
          </span>

          <h2 id="industries-page-heading">
            Digital solutions across industries
          </h2>

          <p>
            Explore how technology can solve
            industry-specific challenges.
          </p>

        </div>

        <div className="industries-page-grid">

          {list.map(([name, problem, solution, slug]) => {

            const Icon = industryIcons[name] || Layers

            return (

              <article
                className="industries-page-card"
                key={name}
              >

                <div className="industries-page-icon">

                  <Icon
                    size={28}
                    aria-hidden="true"
                  />

                </div>

                <h3>{name}</h3>


                {/* Challenge */}

                <div className="industries-challenge">

                  <h4>Challenge</h4>

                  <p>{problem}</p>

                </div>


                {/* Solution */}

                <div className="industries-solution">

                  <h4>

                    <CheckCircle
                      size={17}
                      aria-hidden="true"
                    />

                    Solution

                  </h4>

                  <p>{solution}</p>

                </div>


                {/* Card Actions */}

                <div className="industries-card-actions">

                  <Link
                    to={'/services/' + slug}
                    className="industries-service-link"
                    aria-label={`Related service for ${name}`}
                  >

                    Related service

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                    />

                  </Link>

                  <Link
                    to="/quote"
                    className="industries-enquire"
                    aria-label={`Enquire about ${name} solutions`}
                  >

                    Enquire

                  </Link>

                </div>

              </article>

            )
          })}

        </div>

      </section>


      {/* Contact CTA */}

      <section
        className="industries-page-cta"
        aria-labelledby="industries-cta-heading"
      >

        <span className="industries-page-eyebrow">
          LET'S WORK TOGETHER
        </span>

        <h2 id="industries-cta-heading">
          Looking for a solution for your industry?
        </h2>

        <p>
          Share your business challenges and explore
          the right digital solution.
        </p>

        <div className="industries-cta-actions">

          <Link
            to="/quote"
            className="industries-cta-primary"
          >

            Request a quote

            <ArrowRight
              size={18}
              aria-hidden="true"
            />

          </Link>

          <Link
            to="/contact"
            className="industries-cta-secondary"
          >

            Contact us

          </Link>

        </div>

      </section>

    </Page>
  )
}