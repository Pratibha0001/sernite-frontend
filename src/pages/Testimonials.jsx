import { Link } from 'react-router-dom'

import {
  Quote,
  UserRound,
  MessagesSquare,
  Handshake,
  ShieldCheck,
  ArrowRight
} from 'lucide-react'

import { Page } from '../ui'
import { quotes } from '../shared'
import '../styles/testimonials.css'

const commitments = [
  {
    title: 'Clear communication',
    icon: MessagesSquare
  },
  {
    title: 'Collaborative approach',
    icon: Handshake
  },
  {
    title: 'Quality-focused work',
    icon: ShieldCheck
  }
]

export default function Testimonials() {

  const testimonials = quotes()

  return (

    <Page title="Testimonials">

      {/* Testimonials Section */}

      <section
        className="testimonials-page-section"
        aria-labelledby="testimonials-page-heading"
      >

        <div className="testimonials-page-heading">

          <span className="testimonials-page-eyebrow">
            CLIENT FEEDBACK
          </span>

          <h2 id="testimonials-page-heading">
            What our clients say
          </h2>

          <p>
            Feedback and experiences shared by our clients.
          </p>

        </div>

        <div className="testimonials-page-grid">

          {testimonials.map(([name, feedback], index) => {

            const isSample =
              /^sample client/i.test(name) ||
              /placeholder testimonial/i.test(feedback)

            return (

              <figure
                className="testimonials-page-card"
                key={`${name}-${index}`}
              >

                {/* Quote Icon */}

                <div className="testimonials-quote-icon">

                  <Quote
                    size={28}
                    aria-hidden="true"
                  />

                </div>


                {/* Client Feedback */}

                <blockquote
                  className="testimonials-feedback"
                >

                  <p>{feedback}</p>

                </blockquote>


                {/* Client Information */}

                <figcaption
                  className="testimonials-client"
                >

                  <div className="testimonials-avatar">

                    <UserRound
                      size={25}
                      aria-hidden="true"
                    />

                  </div>

                  <div className="testimonials-client-info">

                    <p className="testimonials-client-name">
                      {name}
                    </p>

                    {isSample && (

                      <span className="testimonials-client-label">
                        Sample testimonial
                      </span>

                    )}

                  </div>

                </figcaption>

              </figure>

            )
          })}

        </div>

        {testimonials.length === 0 && (

          <p className="testimonials-empty">
            No testimonials are available at the moment.
          </p>

        )}

      </section>


      {/* Client Commitments */}

      <section
        className="testimonials-commitments"
        aria-labelledby="testimonials-commitments-heading"
      >

        <div className="testimonials-page-heading">

          <span className="testimonials-page-eyebrow">
            OUR APPROACH
          </span>

          <h2 id="testimonials-commitments-heading">
            Our commitment to every client
          </h2>

        </div>

        <div className="testimonials-commitments-grid">

          {commitments.map(commitment => {

            const Icon = commitment.icon

            return (

              <div
                className="testimonials-commitment-card"
                key={commitment.title}
              >

                <div className="testimonials-commitment-icon">

                  <Icon
                    size={30}
                    aria-hidden="true"
                  />

                </div>

                <h3>{commitment.title}</h3>

              </div>

            )
          })}

        </div>

      </section>


      {/* Contact CTA */}

      <section
        className="testimonials-page-cta"
        aria-labelledby="testimonials-cta-heading"
      >

        <span className="testimonials-page-eyebrow">
          LET'S WORK TOGETHER
        </span>

        <h2 id="testimonials-cta-heading">
          Ready to discuss your next project?
        </h2>

        <p>
          Tell us about your requirements and explore
          how we can help.
        </p>

        <div className="testimonials-cta-actions">

          <Link
            to="/quote"
            className="testimonials-cta-primary"
          >

            Request a quote

            <ArrowRight
              size={18}
              aria-hidden="true"
            />

          </Link>

          <Link
            to="/contact"
            className="testimonials-cta-secondary"
          >

            Contact us

          </Link>

        </div>

      </section>

    </Page>

  )
}