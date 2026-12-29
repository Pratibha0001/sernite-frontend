import {Link} from 'react-router-dom'
import {services,posts,projects} from '../data'
import {CTA} from '../ui'
import {get} from '../api'
import '../styles/home.css'
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDocker,
  SiKotlin,
  SiSwift,
  SiPython,
  SiFigma
} from 'react-icons/si'

import { FaAws, FaLinkedin, FaInstagram } from 'react-icons/fa'
import {
  Monitor,
  Code2,
  Smartphone,
  Bot,
  Apple,
  Cloud,
  BrainCircuit,
  Palette,
  ShoppingCart,
  Database,
  ArrowRight,
  Users,
Target,
MessagesSquare,
TrendingUp,
HeartPulse,
ShoppingBag,
GraduationCap,
Landmark,
Truck,
Quote,
UserRound,
Mail
} from 'lucide-react'
const serviceIcons = [
  Monitor,
  Code2,
  Smartphone,
  Bot,
  Apple,
  Cloud,
  BrainCircuit,
  Palette,
  ShoppingCart,
  Database
]
const S=({title,sub,to,more,children})=><section><h2>{title}</h2>{sub&&<p className="sub">{sub}</p>}{children}{to&&<p><Link className="more" to={to}>{more} →</Link></p>}</section>
const why=[['One team for everything','Planning, design, development and support in one place.'],['Built around your business','We start with your problem, then choose the technology.'],['Clear communication','Regular updates so you know what is done and what is next.'],['Ready to grow','Reusable, maintainable code that is easier to extend.']]
const sample=[{title:'Sample client, Retail',text:'The team explained every step and kept us updated.'},{title:'Sample client, Healthcare',text:'Our booking process became much simpler to manage.'},{title:'Sample client, Education',text:'The portal is easy for our staff to use.'}]
export default function Home(){
 const work=get('projects',projects),blog=get('posts',posts),says=get('testimonials',sample)
 return <>
<header className="band hero split sernite-hero">
  <div className="hero-content">

    <span className="hero-tag">
      Technology Services & Digital Solutions
    </span>

    <h1>
      Software that fits the way
      <span> your business works</span>
    </h1>

    <p>
      Sernite builds web, mobile and cloud solutions
      for startups, enterprises and growing businesses.
    </p>

    <CTA />

  </div>

  <div className="hero-visual">
  <img
    className="home-hero-image"
    src="/hero.webp"
    alt="Business analytics dashboard on laptop and mobile"
    fetchpriority="high"
    width="600"
    height="450"
  />
</div>
</header>
 <main>
<section className="home-about" aria-labelledby="about-heading">

  <div className="about-content">

    <span className="section-tag">WHO WE ARE</span>

    <h2 id="about-heading">
      About Sernite
    </h2>

    <p>
      Sernite is a technology services company that helps
      businesses plan, build and support digital products,
      from a first website to custom business systems.
    </p>

    <p>
      We focus on creating reliable, scalable and
      user-friendly digital solutions that meet
      real business needs.
    </p>

    <ul className="about-highlights">
      <li>Business-focused solutions</li>
      <li>Modern technology</li>
      <li>User-centered design</li>
      <li>Scalable development</li>
    </ul>

    <Link className="btn" to="/about">
      More about us
      <span aria-hidden="true"> →</span>
    </Link>

  </div>

  <div className="about-visual">
    <img
      src="/about-team.webp"
      alt="Software developers collaborating in a modern office"
      loading="lazy"
      decoding="async"
      width="640"
      height="440"
    />
  </div>

</section>
 <section
  className="home-services"
  aria-labelledby="services-heading"
>
  <div className="services-heading">

    <span className="section-tag">WHAT WE DO</span>

    <h2 id="services-heading">
      Technology solutions for your business
    </h2>

    <p>
      Explore our services designed to help your
      business grow, innovate and succeed.
    </p>

  </div>

  <div className="services-grid">

    {services.map((s, index) => {
      const ServiceIcon = serviceIcons[index] || Monitor

      return (
        <article className="service-card" key={s.slug}>

          <div className="service-icon" aria-hidden="true">
            <ServiceIcon size={28} strokeWidth={1.7} />
          </div>

          <h3>{s.title}</h3>

          <p>{s.problem}</p>

          <Link
            className="service-link"
            to={'/services/' + s.slug}
            aria-label={'Learn more about ' + s.title}
          >
            Learn more
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

        </article>
      )
    })}

  </div>

  <div className="services-bottom">
    <Link className="btn" to="/services">
      Explore all services
      <span aria-hidden="true"> →</span>
    </Link>
  </div>

</section>
 <section
  className="home-why"
  aria-labelledby="why-heading"
>
  <div className="why-heading">
    <span className="section-tag">WHY SERNITE</span>

    <h2 id="why-heading">
      Your technology partner for growth
    </h2>

    <p>
      Focused on your business, from planning to delivery.
    </p>
  </div>

  <div className="why-grid">
    {[
      {
        icon: Users,
        title: 'One team for everything',
        description: 'Planning, design, development and support in one place.'
      },
      {
        icon: Target,
        title: 'Built around your business',
        description: 'We start with your problem, then choose the technology.'
      },
      {
        icon: MessagesSquare,
        title: 'Clear communication',
        description: 'Regular updates so you know what is done and what is next.'
      },
      {
        icon: TrendingUp,
        title: 'Ready to grow',
        description: 'Reusable, maintainable code that is easier to extend.'
      }
    ].map(({ icon: Icon, title, description }) => (
      <article className="why-card" key={title}>

        <Icon
          size={32}
          strokeWidth={1.7}
          aria-hidden="true"
        />

        <h3>{title}</h3>
        <p>{description}</p>

      </article>
    ))}
  </div>
</section>
<section
  className="home-tech"
  aria-labelledby="tech-heading"
>
  <div className="tech-heading">
    <span className="section-tag">OUR TECH STACK</span>

    <h2 id="tech-heading">
      Technologies we work with
    </h2>

    <p>
      Modern tools and technologies for reliable
      and scalable digital solutions.
    </p>
  </div>

  <ul className="tech-grid">
    {[
      { name: 'React', icon: SiReact, color: '#087ea4' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', icon: SiExpress, color: '#222222' },
      { name: 'MongoDB', icon: SiMongodb, color: '#008744' },
      { name: 'AWS', icon: FaAws, color: '#232f3e' },
      { name: 'Docker', icon: SiDocker, color: '#2496ed' },
      { name: 'Kotlin', icon: SiKotlin, color: '#7f52ff' },
      { name: 'Swift', icon: SiSwift, color: '#f05138' },
      { name: 'Python', icon: SiPython, color: '#3776ab' },
      { name: 'Figma', icon: SiFigma, color: '#a259ff' }
    ].map(({ name, icon: Icon, color }) => (
      <li className="tech-card" key={name}>

        <Icon
          size={38}
          color={color}
          aria-hidden="true"
          focusable="false"
        />

        <span>{name}</span>

      </li>
    ))}
  </ul>
</section>
 <section
  className="home-projects"
  aria-labelledby="projects-heading"
>
  <div className="projects-heading">
    <span className="section-tag">OUR WORK</span>

    <h2 id="projects-heading">
      Featured projects
    </h2>

    <p>
      Explore our sample digital solutions and
      technology capabilities.
    </p>
  </div>

  <div className="projects-grid">
    {work.slice(0, 3).map((p, index) => (
      <article className="featured-project" key={p.slug}>

        <img
          src={[
            '/project-retail.webp',
            '/project-clinic.webp',
            '/project-crm.webp'
          ][index]}
          alt={`Illustrative preview of ${p.title}`}
          loading="lazy"
          decoding="async"
          width="640"
          height="400"
        />

        <div className="project-content">

          <span className="project-category">
            {p.cat}
          </span>

          <h3>{p.title}</h3>

          <p>{p.text}</p>

          <span className="project-tech">
            {p.tech}
          </span>

          <Link
            className="service-link"
            to={'/projects/' + p.slug}
            aria-label={'View project: ' + p.title}
          >
            View project
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

        </div>
      </article>
    ))}
  </div>

  <div className="projects-bottom">
    <Link className="btn" to="/projects">
      Explore all projects
      <span aria-hidden="true"> →</span>
    </Link>
  </div>
</section>
<section
  className="home-portfolio"
  aria-labelledby="portfolio-heading"
>
  <div className="portfolio-content">

    <span className="section-tag">
      EXPLORE OUR WORK
    </span>

    <h2 id="portfolio-heading">
      Ideas turned into digital solutions.
    </h2>

    <p>
      Explore our portfolio across different technologies
      and business requirements.
    </p>

    <ul className="portfolio-categories">
      {[...new Set(work.map(p => p.cat))].map(c => (
        <li key={c}>
          {c}
        </li>
      ))}
    </ul>

  </div>

  <div className="portfolio-action">
    <Link className="btn" to="/portfolio">
      View our portfolio
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  </div>

</section>
<section
  className="home-industries"
  aria-labelledby="industries-heading"
>
  <div className="industries-heading">

    <span className="section-tag">WHO WE SERVE</span>

    <h2 id="industries-heading">
      Industries we serve
    </h2>

    <p>
      Technology solutions for diverse business sectors.
    </p>

  </div>

  <div className="industries-grid">
    {[
      {
        icon: HeartPulse,
        title: 'Healthcare',
        text: 'Booking and patient records.'
      },
      {
        icon: ShoppingBag,
        title: 'Retail',
        text: 'Online stores and stock control.'
      },
      {
        icon: GraduationCap,
        title: 'Education',
        text: 'Learning portals and fee tracking.'
      },
      {
        icon: Landmark,
        title: 'Finance',
        text: 'Dashboards and reporting.'
      },
      {
        icon: Truck,
        title: 'Logistics',
        text: 'Shipment tracking.'
      }
    ].map(({ icon: Icon, title, text }) => (
      <article className="industry-card" key={title}>

        <div className="industry-icon">
          <Icon
            size={30}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        <h3>{title}</h3>

        <p>{text}</p>

      </article>
    ))}
  </div>

  <div className="industries-bottom">
    <Link className="btn" to="/industries">
      Explore industries
      <span aria-hidden="true"> →</span>
    </Link>
  </div>

</section>
 <section
  className="home-testimonials"
  aria-labelledby="testimonials-heading"
>
  <div className="testimonials-heading">

    <span className="section-tag">
      CLIENT FEEDBACK
    </span>

    <h2 id="testimonials-heading">
      What clients say
    </h2>

    <p>
      Sample testimonials for demonstration.
    </p>

  </div>

  <div className="testimonials-grid">

    {says.slice(0, 3).map(t => (
      <figure className="testimonial-card" key={t.title}>

        <Quote
          size={36}
          strokeWidth={1.5}
          className="quote-icon"
          aria-hidden="true"
        />

        <blockquote>
          <p>“{t.text}”</p>
        </blockquote>

        <figcaption className="testimonial-author">

          <span className="author-icon">
            <UserRound size={22} aria-hidden="true" />
          </span>

          <span>{t.title}</span>

        </figcaption>

      </figure>
    ))}

  </div>

  <div className="testimonials-bottom">
    <Link className="btn" to="/testimonials">
      All testimonials
      <span aria-hidden="true"> →</span>
    </Link>
  </div>

</section>
<section
  className="home-blog"
  aria-labelledby="blog-heading"
>
  <div className="blog-heading">

    <span className="section-tag">
      INSIGHTS & RESOURCES
    </span>

    <h2 id="blog-heading">
      Latest from the blog
    </h2>

    <p>
      Explore practical insights on technology,
      design and digital development.
    </p>

  </div>

  <div className="home-blog-grid">

    {blog.slice(-3).map((p, index) => (
      <article className="home-blog-card" key={p.slug}>

        <img
          src={import.meta.env.BASE_URL + [
            'blog-cloud.webp',
            'blog-forms.webp',
            'blog-web-mobile.webp'
          ][index]}
          alt=""
          loading="lazy"
          decoding="async"
          width="640"
          height="400"
        />

        <div className="home-blog-content">

          <span className="blog-category">
            Technology insights
          </span>

          <h3>{p.title}</h3>

          <p>
            {p.text.length > 100
              ? p.text.slice(0, 100) + '…'
              : p.text}
          </p>

          <Link
            className="service-link"
            to={'/blog/' + p.slug}
            aria-label={'Read article: ' + p.title}
          >
            Read article
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

        </div>

      </article>
    ))}

  </div>

  <div className="blog-bottom">
    <Link className="btn" to="/blog">
      All articles
      <span aria-hidden="true"> →</span>
    </Link>
  </div>

</section>
 <section
  className="home-contact"
  aria-labelledby="contact-heading"
>
  <div className="contact-content">

    <span className="section-tag">
      LET'S WORK TOGETHER
    </span>

    <h2 id="contact-heading">
      Let's build something great together.
    </h2>

    <p>
      Share your requirements and let us help you
      turn your ideas into digital solutions.
    </p>

    <div className="contact-actions">

      <Link className="btn contact-primary" to="/quote">
        Request a quote
        <ArrowRight size={18} aria-hidden="true" />
      </Link>

      <Link className="btn contact-secondary" to="/contact">
        Contact us
      </Link>

    </div>

  </div>

  <div className="contact-info">

    <h3>Get in touch</h3>

    <div className="contact-detail">

      <span className="contact-icon">
        <Mail size={23} aria-hidden="true" />
      </span>

      <div>
        <span className="contact-label">Email</span>

        <p>hello@sernite.example</p>
      </div>

    </div>

    <div className="contact-social">

      <p>Connect with us</p>

      <div className="social-links">

        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
         <FaLinkedin size={22} aria-hidden="true" />
        </a>

        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram (opens in a new tab)"
        >
          <FaInstagram size={22} aria-hidden="true" />
        </a>

      </div>

    </div>

  </div>

</section>
 </main></>}
