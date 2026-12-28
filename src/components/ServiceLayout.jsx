import { Link } from 'react-router-dom'
import {
  CheckCircle,
  PackageCheck,
  TrendingUp,
  Code2,
  FolderOpen,
  Smartphone,
  ArrowRight
} from 'lucide-react'

import { services } from '../data'
import { Page } from '../ui'
import '../styles/service-layout.css'

export default function ServiceLayout({ slug, extra }) {

  const s = services.find(x => x.slug === slug)

  const steps = extra[2]
    .split(',')
    .map(step => step.trim())

  return (
    <Page title={s.title} intro={s.problem}>

      <div className="service-detail">

        {/* Service Features */}

        <section
          className="service-detail-features"
          aria-labelledby="service-features-heading"
        >

          <div className="service-detail-heading">

            <span className="service-detail-eyebrow">
              SERVICE FEATURES
            </span>

            <h2 id="service-features-heading">
              What you get
            </h2>

          </div>

          <div className="service-feature-grid">

            {s.features.map((feature, index) => (

              <article
                className="service-feature-card"
                key={`${feature}-${index}`}
              >

                <div className="service-detail-icon">
                  <CheckCircle
                    size={27}
                    aria-hidden="true"
                  />
                </div>

                <h3>{feature}</h3>

                <p>
                  {feature} planned around your{' '}
                  {s.title.toLowerCase()} goals.
                </p>

              </article>

            ))}

          </div>

        </section>


        {/* Deliverables and Benefits */}

        <section
          className="service-detail-deliverables"
          aria-labelledby="service-deliverables-heading"
        >

          <h2 id="service-deliverables-heading">
            Deliverables and benefits
          </h2>

          <div className="service-benefit-grid">

            <article className="service-deliverable-card">

              <div className="service-detail-icon">
                <PackageCheck
                  size={28}
                  aria-hidden="true"
                />
              </div>

              <h3>You receive</h3>

              <p>{extra[0]}</p>

            </article>

            <article className="service-benefit-card">

              <div className="service-detail-icon">
                <TrendingUp
                  size={28}
                  aria-hidden="true"
                />
              </div>

              <h3>Business benefit</h3>

              <p>{extra[1]}</p>

            </article>

          </div>

        </section>


        {/* Technologies */}

        <section
          className="service-detail-technologies"
          aria-labelledby="service-technologies-heading"
        >

          <div className="service-detail-icon">
            <Code2
              size={28}
              aria-hidden="true"
            />
          </div>

          <div>

            <h2 id="service-technologies-heading">
              Technologies
            </h2>

            <p>{s.tech}</p>

          </div>

        </section>


        {/* Development Process */}

        <section
          className="service-detail-process"
          aria-labelledby="service-process-heading"
        >

          <span className="service-detail-eyebrow">
            OUR PROCESS
          </span>

          <h2 id="service-process-heading">
            How we work
          </h2>

          <ol className="service-process-steps">

            {steps.map((step, index) => (

              <li key={`${step}-${index}`}>

                <span
                  className="service-process-number"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="service-process-title">
                  {step}
                </span>

              </li>

            ))}

          </ol>

        </section>


        {/* Case Studies */}

        <section
          className="service-related-section"
          aria-labelledby="service-related-heading"
        >

          <h2 id="service-related-heading">
            Explore more
          </h2>

          <div className="service-related-grid">

            <Link
              to="/case-studies"
              className="service-related-link"
            >

              <FolderOpen
                size={25}
                aria-hidden="true"
              />

              <span>See case studies</span>

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </Link>


            {/* Mobile Service Links */}

            {s.slug === 'mobile' && (

              <>

                <Link
                  to="/services/android"
                  className="service-related-link"
                >

                  <Smartphone
                    size={25}
                    aria-hidden="true"
                  />

                  <span>Android apps</span>

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />

                </Link>

                <Link
                  to="/services/ios"
                  className="service-related-link"
                >

                  <Smartphone
                    size={25}
                    aria-hidden="true"
                  />

                  <span>iOS apps</span>

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />

                </Link>

              </>

            )}

          </div>

        </section>


        {/* Contact CTA */}

        <section
          className="service-detail-cta"
          aria-labelledby="service-detail-cta-heading"
        >

          <div>

            <span className="service-detail-eyebrow">
              LET'S WORK TOGETHER
            </span>

            <h2 id="service-detail-cta-heading">
              Ready to start your project?
            </h2>

            <p>
              Let's discuss your business requirements.
            </p>

          </div>

          <div className="service-detail-actions">

            <Link
              to="/quote"
              className="service-detail-primary"
            >
              Request a quote

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </Link>

            <Link
              to="/contact"
              className="service-detail-secondary"
            >
              Contact us
            </Link>

          </div>

        </section>

      </div>

    </Page>
  )
}