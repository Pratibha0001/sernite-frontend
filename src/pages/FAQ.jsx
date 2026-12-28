import { Link } from 'react-router-dom'

import {
  Plus,
  Minus,
  MessagesSquare,
  ArrowRight
} from 'lucide-react'

import { Page } from '../ui'
import '../styles/faq.css'

const faqs = [
  [
    'Which services do you offer?',
    'Web, software, mobile, cloud, AI/ML, design, e-commerce and CRM/ERP.'
  ],
  [
    'How does a project start?',
    'With a discovery discussion about your needs.'
  ],
  [
    'How long does it take?',
    'It depends on scope; we share a timeline with the quote.'
  ],
  [
    'Do you provide support?',
    'Yes, support is planned with each project.'
  ]
]

export default function FAQ() {

  return (

    <Page title="Frequently asked questions">

      <section
        className="faq-page-section"
        aria-labelledby="faq-page-heading"
      >

        {/* Section Heading */}

        <div className="faq-page-heading">

          <span className="faq-page-eyebrow">
            HAVE QUESTIONS?
          </span>

          <h2 id="faq-page-heading">
            How can we help you?
          </h2>

          <p>
            Find answers to common questions about
            our services and process.
          </p>

        </div>


        <div className="faq-page-layout">

          {/* FAQ Accordion */}

          <div className="faq-page-list">

            {faqs.map(([question, answer]) => (

              <details
                className="faq-page-item"
                key={question}
              >

                <summary className="faq-page-question">

                  <span>{question}</span>

                  <span
                    className="faq-toggle-icon"
                    aria-hidden="true"
                  >

                    <Plus
                      size={20}
                      className="faq-plus-icon"
                    />

                    <Minus
                      size={20}
                      className="faq-minus-icon"
                    />

                  </span>

                </summary>

                <div className="faq-page-answer">

                  <p>{answer}</p>

                </div>

              </details>

            ))}

          </div>


          {/* Contact Panel */}

          <aside
            className="faq-contact-panel"
            aria-labelledby="faq-contact-heading"
          >

            <div className="faq-contact-icon">

              <MessagesSquare
                size={32}
                aria-hidden="true"
              />

            </div>

            <span className="faq-page-eyebrow">
              WE ARE HERE TO HELP
            </span>

            <h2 id="faq-contact-heading">
              Still have questions?
            </h2>

            <p>
              Get in touch with our team to discuss
              your requirements.
            </p>

            <div className="faq-contact-actions">

              <Link
                to="/contact"
                className="faq-contact-primary"
              >

                Contact us

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/quote"
                className="faq-contact-secondary"
              >

                Request a quote

              </Link>

            </div>

          </aside>

        </div>

      </section>

    </Page>

  )
}