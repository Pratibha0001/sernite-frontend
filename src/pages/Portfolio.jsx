import { useState } from "react"
import { projectImage } from "../media"
import { Link } from 'react-router-dom'
import { ArrowRight, Layers } from 'lucide-react'
import { Page } from '../ui'
import { P } from '../shared'
import '../styles/portfolio.css'

export default function Portfolio() {

  const projects = P()
  const [category, setCategory] = useState("")
  const categories = [...new Set(projects.map(p => p.cat).filter(Boolean))]
  const filtered = projects.filter(p => !category || p.cat === category)

  return (
    <Page
      title="Our portfolio"
      intro="Explore our work across web, mobile and business solutions."
    >

      <section
        className="portfolio-section"
        aria-labelledby="portfolio-heading"
      >

        <div className="portfolio-heading">

          <span className="portfolio-eyebrow">
            OUR WORK
          </span>

          <h2 id="portfolio-heading">
            Explore our projects
          </h2>

        </div>

        <div className="portfolio-filter" aria-label="Filter projects">
          <button type="button" aria-pressed={!category} onClick={() => setCategory('')}>All projects</button>
          {categories.map(cat => <button key={cat} type="button" aria-pressed={category === cat} onClick={() => setCategory(cat)}>{cat}</button>)}
        </div>
        <p className="portfolio-count" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>

        {filtered.length === 0 ? (

          <p className="portfolio-empty">
            No projects available at the moment.
          </p>

        ) : (

          <div className="portfolio-grid">

            {filtered.map((project) => {

              const image =
                projectImage(project)

              return (

                <article
                  className="portfolio-card"
                  key={project.slug}
                >

                  <div className="portfolio-image">

                    {image ? (

                      <img
                        src={import.meta.env.BASE_URL + image}
                        alt=""
                        loading="lazy"
                        width="600"
                        height="375"
                      />

                    ) : (

                      <div
                        className="portfolio-placeholder"
                        aria-hidden="true"
                      >
                        <Layers size={55} />
                      </div>

                    )}

                  </div>

                  <div className="portfolio-card-content">

                    <span className="portfolio-category">
                      {project.cat}
                    </span>

                    <h3>{project.title}</h3>

                    <p>{project.text}</p>

                    <div className="portfolio-technologies">

                      {String(project.tech || '')
                        .split(',')
                        .map(tech => tech.trim())
                        .filter(Boolean)
                        .map((tech, index) => (

                          <span key={`${tech}-${index}`}>
                            {tech}
                          </span>

                        ))}

                    </div>

                    <Link
                      to={'/projects/' + project.slug}
                      className="portfolio-project-link"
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

        )}

      </section>

    </Page>
  )
}