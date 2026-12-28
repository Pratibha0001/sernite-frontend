import { Link } from 'react-router-dom'
import {
  Mail,
  MessageSquare,
  ArrowRight
} from 'lucide-react'
import { Page, Form } from '../ui'
import '../styles/contact.css'

export default function Contact() {
  return (
    <Page
      title="Contact us"
      intro="Let's discuss your ideas and business requirements."
    >

      <section
        className="contact-page-section"
        aria-labelledby="contact-page-heading"
      >

        <div className="contact-page-heading">

          <span className="contact-page-eyebrow">
            LET'S CONNECT
          </span>

          <h2 id="contact-page-heading">
            We'd love to hear from you
          </h2>

          <p>
            Tell us about your project, requirements or questions.
          </p>

        </div>

        <div className="contact-page-grid">

          {/* Contact Information */}

          <div className="contact-page-info">

            <h2>Get in touch</h2>

            <p>
              Have an idea or a business challenge?
              Share your requirements with us.
            </p>

            <div className="contact-page-details">

              <div className="contact-page-item">

                <div className="contact-page-icon">
                  <Mail size={24} aria-hidden="true" />
                </div>

                <div>
                  <h3>Email us</h3>

                  <p>hello@sernite.example</p>

                  <span className="contact-demo-note">
                    Demo email address
                  </span>
                </div>

              </div>

              <div className="contact-page-item">

                <div className="contact-page-icon">
                  <MessageSquare
                    size={24}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3>Project inquiries</h3>

                  <p>
                    Web, mobile and cloud solutions.
                  </p>
                </div>

              </div>

            </div>

            <div className="contact-page-cta">

              <h3>Have a project in mind?</h3>

              <p>
                Share your requirements to get started.
              </p>

              <Link
                to="/quote"
                className="contact-page-quote"
              >
                Request a quote

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

            </div>

          </div>


          {/* Contact Form */}

          <div className="contact-page-form">

            <h2>Send us a message</h2>

            <p>
              Complete the form below to share your inquiry.
            </p>

            <Form
              fields={[
                'name',
                'email',
                'phone',
                'subject',
                'message'
              ]}
              button="Send message"
              store="contacts"
            />

          </div>

        </div>

      </section>

    </Page>
  )
}