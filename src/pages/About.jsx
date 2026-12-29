import "../styles/pages.css";
import { Link } from "react-router-dom";
import { Page } from '../ui'
import '../styles/about.css'
import {
  CheckCircle,
  Target,
  Eye,
  HeartHandshake,
  Monitor,
  Smartphone,
  Cloud,
  Palette,
  ArrowRight
} from 'lucide-react'

export default function About() {
  return (
    <Page
      title="About Sernite"
      intro="A technology services company for startups, enterprises and growing businesses."
    >
      <section
  className="about-intro"
  aria-labelledby="about-intro-heading"
>
  <div className="about-intro-content">

    <span className="about-eyebrow">
      ABOUT OUR COMPANY
    </span>

    <h2 id="about-intro-heading">
      Who we are
    </h2>

    <p>
      Sernite helps businesses turn ideas and
      everyday problems into working software.
    </p>

    <p>
      We cover planning, design, development,
      deployment and support.
    </p>

    <ul className="about-intro-points">

      <li>
        <CheckCircle size={20} aria-hidden="true" />
        Practical technology solutions
      </li>

      <li>
        <CheckCircle size={20} aria-hidden="true" />
        End-to-end development
      </li>

    </ul>

  </div>

  <div className="about-intro-image">
    <img
      src={import.meta.env.BASE_URL + 'about-team.webp'}
      alt="Software development team collaborating in an office"
      loading="lazy"
    />
  </div>

</section>
      <section
  className="about-values"
  aria-labelledby="about-values-heading"
>
  <div className="about-values-heading">

    <span className="about-eyebrow">
      WHAT DRIVES US
    </span>

    <h2 id="about-values-heading">
      Mission, vision and values
    </h2>

  </div>

 <div className="about-values-grid">
  {[
    {
      title: "Mission",
      image: "mission.png",
      text: "Solve real business problems with practical technology."
    },
    {
      title: "Vision",
      image: "vision.png",
      text: "Be a long-term technology partner for growing businesses."
    },
    {
      title: "Values",
      image: "values.png",
      text: "Honesty, quality, ownership and clear communication."
    }
  ].map(item => (
    <article className="about-value-card" key={item.title}>

      <img
        className="about-value-image"
        src={import.meta.env.BASE_URL + item.image}
        alt=""
        loading="lazy"
        width="640"
        height="400"
      />

      <div className="about-value-content">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>

    </article>
  ))}
</div>
</section>
     <section
  className="about-expertise"
  aria-labelledby="about-expertise-heading"
>
  <div className="about-section-heading">

    <span className="about-eyebrow">
      OUR EXPERTISE
    </span>

    <h2 id="about-expertise-heading">
      What we can do
    </h2>

  </div>

  <div className="about-expertise-grid">

    {[
      {
        icon: Monitor,
        title: "Web and software",
        description: "Websites, portals and business systems.",
        path: "/services/web"
      },
      {
        icon: Smartphone,
        title: "Mobile apps",
        description: "Android, iOS and cross-platform apps.",
        path: "/services/mobile"
      },
      {
        icon: Cloud,
        title: "Cloud and AI",
        description: "Migration, hosting, automation and chatbots.",
        path: "/services/cloud"
      },
      {
        icon: Palette,
        title: "Design and commerce",
        description: "UI/UX design and online stores.",
        path: "/services/ui-ux"
      }
    ].map(({ icon: Icon, title, description, path }) => (

      <article
        className="about-expertise-card"
        key={path}
      >

        <div className="about-expertise-icon">
          <Icon size={28} aria-hidden="true" />
        </div>

        <h3>{title}</h3>

        <p>{description}</p>

        <Link
          to={path}
          className="about-expertise-link"
          aria-label={`Learn more about ${title}`}
        >
          Learn more
          <ArrowRight size={17} aria-hidden="true" />
        </Link>

      </article>

    ))}

  </div>
</section>
      <section className="about-roadmap">
  <div className="roadmap-heading">
    <span>OUR PROCESS</span>
    <h2>How we solve problems</h2>
    <p>From understanding your business to delivering the right solution.</p>
  </div>

  <div className="roadmap-track">
    {[
      {
        title: "Discovery",
        text: "Understand your business and requirements."
      },
      {
        title: "Strategy",
        text: "Plan the right technology and solution."
      },
      {
        title: "Development",
        text: "Design and build reliable software."
      },
      {
        title: "Testing",
        text: "Validate functionality and user experience."
      },
      {
        title: "Launch & Support",
        text: "Deploy, maintain and improve."
      }
    ].map((step, index) => (
      <div className="roadmap-step" key={step.title}>
        <div className="roadmap-number">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="roadmap-card">
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
      </div>
    ))}
  </div>
</section>
      <section
  className="about-approach"
  aria-labelledby="about-approach-heading"
>
  <div className="about-section-heading">

    <span className="about-eyebrow">
      OUR WORKING APPROACH
    </span>

    <h2 id="about-approach-heading">
      How we work
    </h2>

  </div>

  <ul className="about-approach-grid">

    {[
      "We agree on the scope before building.",
      "We share progress regularly.",
      "We write code that others can maintain.",
      "We treat your data with care."
    ].map((point) => (

      <li className="about-approach-card" key={point}>

        <div className="about-approach-icon">
          <CheckCircle size={24} aria-hidden="true" />
        </div>

        <p>{point}</p>

      </li>

    ))}

  </ul>
</section>
     <section
  className="about-contact"
  aria-labelledby="about-contact-heading"
>
  <div className="about-contact-content">

    <span className="about-eyebrow">
      LET'S WORK TOGETHER
    </span>

    <h2 id="about-contact-heading">
      Let us talk
    </h2>

    <p>
      See <Link to="/portfolio">our portfolio</Link> or
      tell us what you need.
    </p>

    <div className="about-contact-actions">

      <Link
        to="/quote"
        className="about-contact-primary"
      >
        Request a quote
        <ArrowRight size={18} aria-hidden="true" />
      </Link>

      <Link
        to="/contact"
        className="about-contact-secondary"
      >
        Contact us
      </Link>

    </div>

  </div>
</section>
    </Page>
  );
}
