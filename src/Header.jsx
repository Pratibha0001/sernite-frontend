import { Link } from 'react-router-dom'
import { Home, ChevronRight } from 'lucide-react'
import './styles/header.css'

export default function Header({ title, intro }) {
  return (
    <header className="inner-page-header">

      <div className="inner-header-container">

        <nav
          className="inner-breadcrumb"
          aria-label="Breadcrumb"
        >
          <ol>
            <li>
              <Link to="/">
                <Home size={15} aria-hidden="true" />
                Home
              </Link>
            </li>

            <li>
              <ChevronRight
                size={15}
                aria-hidden="true"
              />

              <span aria-current="page">
                {title}
              </span>
            </li>
          </ol>
        </nav>

        <h1>{title}</h1>

        {intro && (
          <p className="inner-header-intro">
            {intro}
          </p>
        )}

        <div
          className="inner-header-accent"
          aria-hidden="true"
        />

      </div>

    </header>
  )
}