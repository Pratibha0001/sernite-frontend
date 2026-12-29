import { Page, Form } from '../ui'
import { list, save, get } from '../api'
import { J } from '../shared'
import {
  Code2,
  Server,
  Briefcase,
  ArrowRight,
  Users,
  CheckCircle,
  FileText
} from 'lucide-react'
import '../styles/careers.css'

const toDataUrl = file => new Promise((ok, fail) => {
  const r = new FileReader()
  r.onload = () => ok(r.result)
  r.onerror = fail
  r.readAsDataURL(file)
})

export default function Careers() {
  const jobs = get('jobs', J)

  const apply = async d => {
    const file = d.resume

    if (!file?.name || !file.name.toLowerCase().endsWith('.pdf'))
      return 'Please upload your resume as a PDF.'

    if (!file.size || file.size > 1024 * 1024)
      return 'Resume must be smaller than 1 MB.'

    const signature = await file.slice(0, 5).text()
    if (signature !== '%PDF-') return 'Please choose a valid PDF file.'
    const resumeData = await toDataUrl(file)

    save('applications', [
      ...list('applications'),
      {
        ...d,
        resume: file.name,
        resumeData
      }
    ])
  }

  const goToApplication = () => {
    document.getElementById('application-heading')?.focus()
  }

  return (
    <Page
      title="Careers"
      intro="Build useful software with us."
    >

      {/* Open Positions */}

      <section
        className="careers-positions"
        aria-labelledby="positions-heading"
      >

        <div className="careers-heading">
          <span className="careers-eyebrow">
            JOIN OUR TEAM
          </span>

          <h2 id="positions-heading">
            Explore open positions
          </h2>

          <p>
            Find a role that matches your skills and interests.
          </p>
        </div>

        <div className="careers-job-grid">

          {jobs.map((job, index) => {

            const title = job.title.toLowerCase()

            const Icon = title.includes('react')
              ? Code2
              : title.includes('node')
              ? Server
              : Briefcase

            return (
              <article
                className="careers-job-card"
                key={`${job.title}-${index}`}
              >

                <div className="careers-job-icon">
                  <Icon size={28} aria-hidden="true" />
                </div>

                <h3>{job.title}</h3>

                <p>{job.text}</p>

                <button
                  type="button"
                  className="careers-apply-link"
                  onClick={goToApplication}
                  aria-label={`Apply now for ${job.title}`}
                >
                  Apply now
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />
                </button>

              </article>
            )
          })}

        </div>

        {jobs.length === 0 && (
          <p className="careers-empty">
            No open positions at the moment.
          </p>
        )}

      </section>


      {/* Application Section */}

      <section
        className="careers-application"
        aria-labelledby="application-heading"
      >

        <div className="careers-application-info">

          <span className="careers-info-tag">
            BUILD YOUR CAREER
          </span>

          <h2>Join the Sernite team</h2>

          <p>
            Take the next step in your professional journey
            and share your skills with us.
          </p>

          <div className="careers-info-list">

            <div>
              <Code2 size={23} aria-hidden="true" />
              <span>Build useful software</span>
            </div>

            <div>
              <Users size={23} aria-hidden="true" />
              <span>Work together as a team</span>
            </div>

            <div>
              <CheckCircle size={23} aria-hidden="true" />
              <span>Develop practical skills</span>
            </div>

          </div>

          <div className="careers-resume-note">

            <FileText size={25} aria-hidden="true" />

            <div>
              <h3>Resume requirements</h3>
              <p>PDF format only. Maximum size: 1 MB.</p>
            </div>

          </div>

        </div>

        <div className="careers-form-panel">

          <h2
            id="application-heading"
            tabIndex={-1}
          >
            Apply for a position
          </h2>

          <p>Complete the form to submit your application.</p>

          <Form
            fields={[
              'name',
              'email',
              'phone',
              'role',
              'resume'
            ]}
            button="Send application"
            options={{
              role: jobs.map(j => j.title)
            }}
            onDone={apply}
          />

        </div>

      </section>

    </Page>
  )
}