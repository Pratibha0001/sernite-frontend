import { Link } from 'react-router-dom'

import {
  Target,
  Lightbulb,
  Code2,
  TrendingUp,
  ArrowRight,
  Info
} from 'lucide-react'

import { Page } from '../ui'
import { P } from '../shared'
import '../styles/case-studies.css'

export default function CaseStudies() {

  const projects = P()

  return (
    <Page
      title="Case studies"
      intro="Sample content until real project data is shared."
    >

      <section
        className="case-studies-section"
        aria-labelledby="case-studies-heading"
      >

        <div className="case-studies-heading">

          <span className="case-studies-eyebrow">
            OUR APPROACH IN ACTION
          </span>

          <h2 id="case-studies-heading">
            From challenges to solutions
          </h2>

          <p>
            Explore our approach to solving
            business challenges.
          </p>

        </div>


        {/* Sample Content Notice */}

        <div className="case-studies-notice">

          <Info size={22} aria-hidden="true" />

          <p>
            These are sample case studies.
            Project outcomes are yet to be confirmed.
          </p>

        </div>


        {/* Case Study Cards */}

        <div className="case-studies-list">

          {projects.map((project, index) => {

            const technologies = String(project.tech || '')
              .split(',')
              .map(tech => tech.trim())
              .filter(Boolean)

            return (

              <article
                className="case-study-card"
                key={project.slug}
              >

                {/* Card Header */}

                <div className="case-study-header">

                  <span className="case-study-number">

                    CASE STUDY{' '}
                    {String(index + 1).padStart(2, '0')}

                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.cat}</p>

                </div>


                {/* Case Study Content */}

                <div className="case-study-content">

                  <div className="case-study-grid">

                    {/* Challenge */}

                    <div className="case-study-block">

                      <div className="case-study-icon">

                        <Target
                          size={25}
                          aria-hidden="true"
                        />

                      </div>

                      <h4>The challenge</h4>

                      <p>Manual process.</p>

                    </div>


                    {/* Solution */}

                    <div className="case-study-block case-study-solution">

                      <div className="case-study-icon">

                        <Lightbulb
                          size={25}
                          aria-hidden="true"
                        />

                      </div>

                      <h4>Our solution</h4>

                      <p>{project.text}</p>

                    </div>


                    {/* Technologies */}

                    <div className="case-study-block">

                      <div className="case-study-icon">

                        <Code2
                          size={25}
                          aria-hidden="true"
                        />

                      </div>

                      <h4>Technologies</h4>

                      <ul className="case-study-tech-list">

                        {technologies.map((tech, i) => (

                          <li key={`${tech}-${i}`}>
                            {tech}
                          </li>

                        ))}

                      </ul>

                    </div>


                    {/* Outcome */}

                    <div className="case-study-block">

                      <div className="case-study-icon">

                        <TrendingUp
                          size={25}
                          aria-hidden="true"
                        />

                      </div>

                      <h4>Project outcome</h4>

                      <p>To be confirmed.</p>

                    </div>

                  </div>


                  {/* Card Actions */}

                  <div className="case-study-actions">

                    <Link
                      to={`/projects/${project.slug}`}
                      className="case-study-project-link"
                      aria-label={`View project: ${project.title}`}
                    >

                      View project

                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                      />

                    </Link>

                    <Link
                      to="/services"
                      className="case-study-service-link"
                      aria-label={`Explore services for ${project.title}`}
                    >

                      Explore services

                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                      />

                    </Link>

                  </div>

                </div>

              </article>

            )
          })}

        </div>

        {projects.length === 0 && (

          <p className="case-studies-empty">
            No case studies are available at the moment.
          </p>

        )}

      </section>


      {/* Contact CTA */}

      <section
        className="case-studies-cta"
        aria-labelledby="case-studies-cta-heading"
      >

        <span className="case-studies-eyebrow">
          YOUR PROJECT COULD BE NEXT
        </span>

        <h2 id="case-studies-cta-heading">
          Have a business challenge to solve?
        </h2>

        <p>
          Let's discuss the right technology
          solution for your business.
        </p>

        <div className="case-studies-cta-actions">

          <Link
            to="/quote"
            className="case-studies-cta-primary"
          >

            Request a quote

            <ArrowRight
              size={18}
              aria-hidden="true"
            />

          </Link>

          <Link
            to="/contact"
            className="case-studies-cta-secondary"
          >

            Contact us

          </Link>

        </div>

      </section>

    </Page>
  )
}