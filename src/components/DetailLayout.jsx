import { Link, useParams } from 'react-router-dom'

import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Layers,
  BookOpen,
  User,
  CalendarDays
} from 'lucide-react'

import { Page } from '../ui'
import { proj, blog } from '../shared'
import NotFound from '../pages/NotFound'
import '../styles/detail-layout.css'


const projectImages = {
  'retail online store': 'project-retail.webp',
  'clinic booking app': 'project-clinic.webp',
  'sales crm': 'project-crm.webp'
}

const blogImages = {
  'why teams pick the mern stack': 'blog-mern.webp'
}

export default function DetailLayout({ items, back }) {

  const { slug } = useParams()

  const p = items().find(x => x.slug === slug)

  if (!p) return <NotFound />

  const isBlog = back === '/blog'

  const imageMap = isBlog ? blogImages : projectImages

  const image = imageMap[p.title.toLowerCase().trim()]

  const PlaceholderIcon = isBlog ? BookOpen : Layers

  const related = (isBlog ? blog() : proj())
    .filter(x => x[0] !== p.title)

  const technologies = String(p.tech || '')
    .split(',')
    .map(tech => tech.trim())
    .filter(Boolean)

  return (

    <Page
      title={p.title}
      intro={
        p.cat + (
          p.tech
            ? ', ' + p.tech
            : ', Sernite team, December 2026'
        )
      }
    >

      <div
        className={`detail-page ${
          isBlog ? 'detail-blog' : 'detail-project'
        }`}
      >

        {/* Back Link */}

        <Link
          to={back}
          className="detail-back-link"
        >

          <ArrowLeft
            size={18}
            aria-hidden="true"
          />

          {isBlog ? 'Back to blog' : 'Back to projects'}

        </Link>


        {/* Main Content */}

        <article className="detail-main-card">

          {/* Cover Image */}

          <div className="detail-cover">

            {image ? (

              <img
                src={import.meta.env.BASE_URL + image}
                alt=""
                decoding="async"
                width="1200"
                height="600"
              />

            ) : (

              <div
                className="detail-cover-placeholder"
                aria-hidden="true"
              >

                <PlaceholderIcon size={75} />

              </div>

            )}

          </div>


          {/* Details */}

          <div className="detail-main-content">

            <span className="detail-category">
              {p.cat}
            </span>


            {/* Blog Metadata */}

            {isBlog && (

              <div className="detail-blog-meta">

                <span>

                  <User
                    size={17}
                    aria-hidden="true"
                  />

                  Sernite team

                </span>

                <span>

                  <CalendarDays
                    size={17}
                    aria-hidden="true"
                  />

                  <time dateTime="2026-12">
                    December 2026
                  </time>

                </span>

              </div>

            )}


            <h2>

              {isBlog
                ? 'Article overview'
                : 'Project overview'}

            </h2>

            <p className="detail-description">
              {p.text}
            </p>


            {/* Project Technologies */}

            {!isBlog && technologies.length > 0 && (

              <section
                className="detail-technologies"
                aria-labelledby="detail-tech-heading"
              >

                <h3 id="detail-tech-heading">

                  <Code2
                    size={23}
                    aria-hidden="true"
                  />

                  Technologies used

                </h3>

                <ul className="detail-tech-list">

                  {technologies.map((tech, index) => (

                    <li key={`${tech}-${index}`}>
                      {tech}
                    </li>

                  ))}

                </ul>

              </section>

            )}

          </div>

        </article>


        {/* Project CTA */}

        {!isBlog && (

          <section
            className="detail-project-cta"
            aria-labelledby="detail-cta-heading"
          >

            <div>

              <span className="detail-eyebrow">
                LET'S WORK TOGETHER
              </span>

              <h2 id="detail-cta-heading">
                Have a similar project in mind?
              </h2>

              <p>
                Let's discuss your business requirements.
              </p>

            </div>

            <div className="detail-cta-actions">

              <Link
                to="/quote"
                className="detail-primary-btn"
              >

                Request a quote

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/contact"
                className="detail-secondary-btn"
              >

                Contact us

              </Link>

            </div>

          </section>

        )}


        {/* Related Content */}

        {related.length > 0 && (

          <section
            className="detail-related-section"
            aria-labelledby="detail-related-heading"
          >

            <div className="detail-related-heading">

              <span className="detail-eyebrow">
                EXPLORE MORE
              </span>

              <h2 id="detail-related-heading">

                {isBlog
                  ? 'Related articles'
                  : 'Related projects'}

              </h2>

            </div>

            <div className="detail-related-grid">

              {related.map(([title, description, path]) => (

                <article
                  className="detail-related-card"
                  key={path}
                >

                  <div className="detail-related-icon">

                    <PlaceholderIcon
                      size={25}
                      aria-hidden="true"
                    />

                  </div>

                  <h3>{title}</h3>

                  <p>{description}</p>

                  <Link
                    to={path}
                    className="detail-related-link"
                    aria-label={
                      `${isBlog ? 'Read article' : 'View project'}: ${title}`
                    }
                  >

                    {isBlog ? 'Read article' : 'View project'}

                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                    />

                  </Link>

                </article>

              ))}

            </div>

          </section>

        )}

      </div>

    </Page>

  )
}