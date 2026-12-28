import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowRight, BookOpen } from 'lucide-react'
import { Page } from '../ui'
import { B } from '../shared'
import '../styles/blog.css'

const blogImages = {
  'planning a cloud migration': 'blog-cloud.webp',
  'designing forms people finish': 'blog-forms.webp',
  'how to choose between a web app and a mobile app':
    'blog-web-mobile.webp'
}

export default function Blog() {
  const [q, set] = useState('')

  const posts = B()

  const filteredPosts = posts.filter(post =>
    `${post.title} ${post.cat} Sernite team ${post.text}`
      .toLowerCase()
      .includes(q.trim().toLowerCase())
  )

  return (
    <Page
      title="Blog"
      intro="Explore technology, development and digital solutions."
    >
      <section
        className="blog-section"
        aria-labelledby="blog-heading"
      >

        <div className="blog-heading">

          <span className="blog-eyebrow">
            INSIGHTS & KNOWLEDGE
          </span>

          <h2 id="blog-heading">
            Latest articles
          </h2>

        </div>

        <div className="blog-search">

          <label htmlFor="blog-search-input">
            Search articles
          </label>

          <div className="blog-search-field">

            <Search size={20} aria-hidden="true" />

            <input
              id="blog-search-input"
              type="search"
              placeholder="Search by title, category or keyword..."
              value={q}
              onChange={e => set(e.target.value)}
            />

          </div>

        </div>

        <p className="blog-results" role="status">
          {filteredPosts.length}
          {' '}
          {filteredPosts.length === 1 ? 'article' : 'articles'}
          {' '}found
        </p>

        {filteredPosts.length === 0 ? (

          <div className="blog-empty">
            <BookOpen size={40} aria-hidden="true" />
            <h3>No articles found</h3>
            <p>Try searching with a different keyword.</p>
          </div>

        ) : (

          <div className="blog-grid">

            {filteredPosts.map(post => {

              const image =
                blogImages[post.title.trim().toLowerCase()]

              return (

                <article
                  className="blog-card"
                  key={post.slug}
                >

                  <div className="blog-card-image">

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
                        className="blog-placeholder"
                        aria-hidden="true"
                      >
                        <BookOpen size={55} />
                      </div>

                    )}

                  </div>

                  <div className="blog-card-content">

                    <span className="blog-category">
                      {post.cat}
                    </span>

                    <h3>{post.title}</h3>

                    <span className="blog-author">
                      By Sernite team
                    </span>

                    <p>
                      {post.text.length > 120
                        ? post.text.slice(0, 120) + '…'
                        : post.text}
                    </p>

                    <Link
                      to={'/blog/' + post.slug}
                      className="blog-read-link"
                      aria-label={`Read article: ${post.title}`}
                    >
                      Read article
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