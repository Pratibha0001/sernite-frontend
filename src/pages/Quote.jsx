import { ShieldCheck } from 'lucide-react'
import { Page, Form } from '../ui'
import { services } from '../data'
import '../styles/quote.css'

const steps = [
  {
    number: '01',
    title: 'Share your requirements',
    text: 'Tell us what you want to build.'
  },
  {
    number: '02',
    title: 'Discuss your project',
    text: 'Explore your goals and requirements.'
  },
  {
    number: '03',
    title: 'Plan your solution',
    text: 'Identify the right approach for your business.'
  }
]

export default function Quote() {
  return (
    <Page
      title="Request a quote"
      intro="Let's find the right technology solution for your business."
    >

      <section
        className="quote-page-section"
        aria-labelledby="quote-page-heading"
      >

        <div className="quote-page-heading">

          <span className="quote-page-eyebrow">
            LET'S BUILD SOMETHING
          </span>

          <h2 id="quote-page-heading">
            Tell us about your project
          </h2>

          <p>
            Share your requirements and take the first
            step towards your digital solution.
          </p>

        </div>

        <div className="quote-page-grid">

          {/* Project Information */}

          <div className="quote-page-info">

            <h2>Turn your ideas into reality.</h2>

            <p>
              Let's find the right technology solution
              for your business.
            </p>

            <div className="quote-page-process">

              <h3>What happens next?</h3>

              <ol className="quote-page-steps">

                {steps.map(step => (

                  <li key={step.number}>

                    <span
                      className="quote-step-number"
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>

                    <div>

                      <h4>{step.title}</h4>

                      <p>{step.text}</p>

                    </div>

                  </li>

                ))}

              </ol>

            </div>

            <div className="quote-page-privacy">

              <ShieldCheck
                size={26}
                aria-hidden="true"
              />

              <p>
                Your details are used for your project
                inquiry. This demo stores submissions
                in your browser.
              </p>

            </div>

          </div>


          {/* Quote Form */}

          <div className="quote-page-form">

            <h2>Request a quote</h2>

            <p>
              Complete the details below to share
              your project requirements.
            </p>

            <Form
              fields={[
                'name',
                'email',
                'phone',
                'service',
                'description'
              ]}
              button="Request quote"
              store="quotes"
              options={{
                service: services.map(s => s.title)
              }}
            />

          </div>

        </div>

      </section>

    </Page>
  )
}