import { Link } from "react-router-dom";
import { services, posts, projects } from "../data";
import { get } from "../api";
import { projectImage, blogImage } from "../media";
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
  ArrowUpRight,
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
  Check,
  Layers,
} from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDocker,
  SiKotlin,
  SiSwift,
  SiPython,
  SiFigma,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import "../styles/home.css";

const icons = [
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
];
const stack = [
  [SiReact, "React"],
  [SiNodedotjs, "Node.js"],
  [SiExpress, "Express"],
  [SiMongodb, "MongoDB"],
  [FaAws, "AWS"],
  [SiDocker, "Docker"],
  [SiKotlin, "Kotlin"],
  [SiSwift, "Swift"],
  [SiPython, "Python"],
  [SiFigma, "Figma"],
];
const values = [
  [
    Users,
    "One team for everything",
    "Planning, design, development and support in one place.",
  ],
  [
    Target,
    "Built around your business",
    "We start with your problem, then choose the technology.",
  ],
  [
    MessagesSquare,
    "Clear communication",
    "Regular updates so you know what is done and what is next.",
  ],
  [
    TrendingUp,
    "Ready to grow",
    "Reusable, maintainable code that is easier to extend.",
  ],
];
const industries = [
  [HeartPulse, "Healthcare", "Booking and patient records."],
  [ShoppingBag, "Retail", "Online stores and stock control."],
  [GraduationCap, "Education", "Learning portals and fee tracking."],
  [Landmark, "Finance", "Dashboards and reporting."],
  [Truck, "Logistics", "Shipment tracking."],
];
const sample = [
  {
    title: "Sample client, Retail",
    text: "The team explained every step and kept us updated.",
  },
  {
    title: "Sample client, Healthcare",
    text: "Our booking process became much simpler to manage.",
  },
  {
    title: "Sample client, Education",
    text: "The portal is easy for our staff to use.",
  },
];

function SectionHeading({ id, label, title, intro, to, action }) {
  return (
    <div className="studio-heading">
      <div>
        {label && <span className="studio-kicker">{label}</span>}
        <h2 id={id}>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {to && (
        <Link className="studio-text-link" to={to}>
          {action}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function Media({ image, alt = "" }) {
  return image ? (
    <img
      src={import.meta.env.BASE_URL + image}
      alt={alt}
      loading="lazy"
      decoding="async"
      width="640"
      height="400"
    />
  ) : (
    <div className="studio-media-fallback" aria-hidden="true">
      <Layers size={48} />
    </div>
  );
}

export default function Home() {
  const work = get("projects", projects);
  const blog = get("posts", posts);
  const says = get("testimonials", sample);
  return (
    <main id="content" className="studio-home" tabIndex={-1}>
      <section className="studio-hero" aria-labelledby="hero-title">
        <div className="studio-hero-inner">
          <div className="studio-hero-copy">
            <p className="studio-kicker hero-kicker">
              Technology services &amp; digital solutions
            </p>
            <h1 id="hero-title">
              Build better.
              <br /> <span>Grow smarter.</span>
            </h1>
            <p className="studio-hero-description">
              Sernite builds web, mobile and cloud solutions that fit the way
              your business works — from a first idea to a scalable digital
              product.
            </p>
            <div className="studio-actions">
              <Link className="studio-button primary" to="/quote">
                Discuss your project{" "}
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link className="studio-button secondary" to="/services">
                Explore services <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="studio-hero-art">
            <img
              src={import.meta.env.BASE_URL + "hero.webp"}
              alt="Business analytics dashboard on laptop and mobile"
              fetchpriority="high"
              width="600"
              height="450"
            />
          </div>
        </div>
        <div className="studio-capability-strip" aria-label="Core capabilities">
          {[
            [Monitor, "Web development", "/services/web"],
            [Smartphone, "Mobile apps", "/services/mobile"],
            [Cloud, "Cloud computing", "/services/cloud"],
            [Palette, "UI/UX design", "/services/ui-ux"],
          ].map(([Icon, label, to]) => (
            <Link to={to} key={to}>
              <Icon size={24} aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <div className="studio-wrap">
        <section className="studio-section" aria-labelledby="services-heading">
          <SectionHeading
            id="services-heading"
            label="Our services"
            title="Technology built around your business."
            intro="From customer-facing products to the systems that keep your operations running."
            to="/services"
            action="All services"
          />
          <div className="studio-services">
            {services.map((s, i) => {
              const Icon = icons[i] || Monitor;
              return (
                <article
                  key={s.slug}
                  className="studio-service studio-service-featured"
                >
                  <div className="studio-icon">
                    <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3>
                    <Link to={"/services/" + s.slug}>{s.title}</Link>
                  </h3>
                  <p>{s.problem}</p>
                  {i < 2 && (
                    <ul className="studio-tags">
                      {s.features.slice(0, 3).map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  <Link
                    className="studio-text-link"
                    to={"/services/" + s.slug}
                    aria-label={"Explore " + s.title}
                  >
                    Explore service{" "}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
        <section
          className="studio-about studio-section"
          aria-labelledby="about-heading"
        >
          <div className="studio-about-photo">
            <img
              src={import.meta.env.BASE_URL + "about-team.webp"}
              alt="Illustration of a software team collaborating in an office"
              loading="lazy"
              width="640"
              height="440"
            />
          </div>
          <div className="studio-about-copy">
            <SectionHeading
              id="about-heading"
              label="About Sernite"
              title="A partner from idea to launch."
              intro="We help businesses plan, build and support digital products — from a first website to custom business systems."
            />
            <ul className="studio-checklist">
              {[
                "Business-focused solutions",
                "Modern technology",
                "User-centered design",
                "Scalable development",
              ].map((t) => (
                <li key={t}>
                  <Check size={18} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <Link className="studio-button primary" to="/about">
              More about us <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section
          className="studio-section studio-work"
          aria-labelledby="projects-heading"
        >
          <SectionHeading
            id="projects-heading"
            label="Featured work"
            title="Digital solutions in practice."
            intro="Illustrative projects showing our technology capabilities."
            to="/portfolio"
            action="View portfolio"
          />
          <div className="studio-projects">
            {work.slice(0, 3).map((p) => (
              <article className="studio-project" key={p.slug}>
                <Media
                  image={projectImage(p)}
                  alt={"Illustrative preview of " + p.title}
                />
                <div className="studio-project-body">
                  <span className="studio-category">{p.cat}</span>
                  <h3>
                    <Link to={"/projects/" + p.slug}>{p.title}</Link>
                  </h3>
                  <p>{p.text}</p>
                  <p className="studio-project-tech">{p.tech}</p>
                  <Link
                    className="studio-text-link"
                    to={"/projects/" + p.slug}
                    aria-label={"View project: " + p.title}
                  >
                    View project <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="studio-work-footer">
            <Link className="studio-text-link" to="/projects">
              Explore all projects <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section
          className="studio-values studio-section"
          aria-labelledby="why-heading"
        >
          <SectionHeading
            id="why-heading"
            label="Why Sernite"
            title="Your technology partner for growth."
            intro="Focused on your business, from planning to delivery."
          />
          <div className="studio-value-grid">
            {values.map(([Icon, title, text]) => (
              <article key={title}>
                <Icon size={29} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="studio-section studio-stack"
          aria-labelledby="tech-heading"
        >
          <SectionHeading
            id="tech-heading"
            label="Technology stack"
            title="Modern tools. Practical solutions."
            intro="Technologies we work with to build reliable and scalable products."
          />
          <ul className="studio-stack-grid">
            {stack.map(([Icon, name]) => (
              <li key={name}>
                <Icon size={32} aria-hidden="true" focusable="false" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </section>
        <section
          className="studio-section"
          aria-labelledby="industries-heading"
        >
          <SectionHeading
            id="industries-heading"
            title="Industries we serve"
            intro="Digital solutions tailored to different business needs."
            to="/industries"
            action="Explore industries"
          />
          <div className="studio-industry-grid">
            {industries.map(([Icon, name, text]) => (
              <article key={name}>
                <Icon size={28} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="studio-section"
          aria-labelledby="testimonials-heading"
        >
          <SectionHeading
            id="testimonials-heading"
            title="Client feedback"
            intro="Sample testimonials for demonstration; replace with approved client feedback."
            to="/testimonials"
            action="All testimonials"
          />
          <div className="studio-testimonials">
            {says.slice(0, 3).map((t, i) => (
              <figure key={t.title + i}>
                <Quote size={28} aria-hidden="true" />
                <blockquote>“{t.text}”</blockquote>
                <figcaption>{t.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="studio-section" aria-labelledby="blog-heading">
          <SectionHeading
            id="blog-heading"
            title="Latest insights"
            intro="Practical ideas on technology, design and development."
            to="/blog"
            action="All articles"
          />
          <div className="studio-blog-grid">
            {blog.slice(-3).map((p) => (
              <article className="studio-blog" key={p.slug}>
                <Media image={blogImage(p)} />
                <div>
                  <span className="studio-category">{p.cat}</span>
                  <h3>
                    <Link to={"/blog/" + p.slug}>{p.title}</Link>
                  </h3>
                  <p>
                    {p.text.length > 100 ? p.text.slice(0, 100) + "…" : p.text}
                  </p>
                  <Link
                    className="studio-text-link"
                    to={"/blog/" + p.slug}
                    aria-label={"Read article: " + p.title}
                  >
                    Read article <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          className="studio-contact studio-section"
          aria-labelledby="contact-heading"
        >
          <div>
            <h2 id="contact-heading">Ready to build something better?</h2>
            <p>
              Tell us about your requirements and explore the right solution for
              your business.
            </p>
          </div>
          <div className="studio-actions">
            <Link className="studio-button primary" to="/quote">
              Request a quote <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="studio-button secondary" to="/contact">
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
