import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Layers,
  FolderOpen
} from 'lucide-react'

import { Page } from '../ui'
import { P } from '../shared'
import '../styles/projects.css'

const projectImages = {
  'retail online store': 'project-retail.webp',
  'clinic booking app': 'project-clinic.webp',
  'sales crm': 'project-crm.webp'
}

export default function Projects() {

  const projects = P()

  return (
    <Page
      title="Our projects"
      intro="Explore our work across different industries and technologies."
    >

      <section
        className="projects-page-section"
        aria-labelledby="projects-page-heading"
      >

        <div className="projects-page-heading">

          <span className="projects-page-eyebrow">
            OUR WORK
          </span>

          <h2 id="projects-page-heading">
            Explore our projects
          </h2>

          <p>
            Explore digital solutions built around
            business requirements.
          </p>

        </div>

        <div className="projects-page-list">

          {projects.map(project => {

            const image =
              projectImages[project.title.toLowerCase().trim()]

            const technologies = String(project.tech || '')
              .split(',')
              .map(tech => tech.trim())
              .filter(Boolean)

            return (

              <article
                className="projects-page-card"
                key={project.slug}
              >

                {/* Project Image */}

                <div className="projects-page-image">

                  {image ? (

                    <img
                      src={import.meta.env.BASE_URL + image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="420"
                    />

                  ) : (

                    <div
                      className="projects-image-placeholder"
                      aria-hidden="true"
                    >

                      <Layers size={65} />

                    </div>

                  )}

                </div>


                {/* Project Information */}

                <div className="projects-page-content">

                  <span className="projects-page-category">
                    {project.cat}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.text}</p>


                  {/* Technologies */}

                  {technologies.length > 0 && (

                    <div className="projects-technologies">

                      <h4>Technologies used</h4>

                      <ul className="projects-tech-list">

                        {technologies.map((tech, index) => (

                          <li key={`${tech}-${index}`}>
                            {tech}
                          </li>

                        ))}

                      </ul>

                    </div>

                  )}


                  {/* View Project */}

                  <Link
                    to={`/projects/${project.slug}`}
                    className="projects-view-link"
                    aria-label={`View project: ${project.title}`}
                  >

                    View project

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                    />

                  </Link>

                </div>

              </article>

            )
          })}

        </div>

        {projects.length === 0 && (

          <p className="projects-empty">
            No projects are available at the moment.
          </p>

        )}

      </section>


      {/* Case Studies CTA */}

      <section
        className="projects-page-cta"
        aria-labelledby="projects-cta-heading"
      >

        <div className="projects-cta-icon">

          <FolderOpen
            size={32}
            aria-hidden="true"
          />

        </div>

        <div className="projects-cta-content">

          <span className="projects-page-eyebrow">
            EXPLORE OUR APPROACH
          </span>

          <h2 id="projects-cta-heading">
            Discover our case studies
          </h2>

          <p>
            Explore project challenges, solutions
            and outcomes.
          </p>

        </div>

        <Link
          to="/case-studies"
          className="projects-cta-link"
        >

          View case studies

          <ArrowRight
            size={18}
            aria-hidden="true"
          />

        </Link>

      </section>

    </Page>
  )
}