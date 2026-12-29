import { Link } from "react-router-dom";
import {
  Globe,
  Code2,
  Smartphone,
  TabletSmartphone,
  Apple,
  Cloud,
  Brain,
  Palette,
  ShoppingCart,
  Database,
  ArrowUpRight,
} from "lucide-react";
import { Page } from "../ui";
import { services } from "../data";
import "../styles/services.css";

const icons = {
  web: Globe,
  software: Code2,
  mobile: Smartphone,
  android: TabletSmartphone,
  ios: Apple,
  cloud: Cloud,
  "ai-ml": Brain,
  "ui-ux": Palette,
  ecommerce: ShoppingCart,
  "crm-erp": Database,
};
const solutions = {
  web: "Build fast, responsive websites and web applications that support your business goals.",
  software:
    "Connect your workflows with reliable software built around the way your team works.",
  mobile:
    "Reach customers with intuitive applications designed for their mobile devices.",
  android:
    "Create useful native Android experiences across a range of devices.",
  ios: "Deliver polished experiences for iPhone and iPad.",
  cloud: "Modernize hosting, prepare for growth and simplify cloud operations.",
  "ai-ml": "Explore data-driven solutions and automation for repetitive tasks.",
  "ui-ux":
    "Design clear, intuitive experiences through research, prototyping and testing.",
  ecommerce:
    "Build online stores that make shopping and order management straightforward.",
  "crm-erp":
    "Bring customer information and business operations into one connected system.",
};

export default function Services() {
  return (
    <Page
      title="Our services"
      intro="Technology solutions for startups, enterprises and growing businesses."
    >
      <section
        className="service-directory"
        aria-labelledby="services-page-heading"
      >
        <div className="service-directory-intro">
          <div>
            <h2 id="services-page-heading">
              From strategy to scalable solutions.
            </h2>
            <p>
              Explore the right expertise for your project, with clear
              deliverables and technologies for every service.
            </p>
          </div>
          <Link to="/quote" className="directory-link">
            Discuss your requirements{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="directory-grid">
          {services.map((s, i) => {
            const Icon = icons[s.slug] || Code2;
            return (
              <article
                key={s.slug}
               className="directory-card directory-feature"
              >
                <div className="directory-icon">
                  <Icon size={29} aria-hidden="true" strokeWidth={1.7} />
                </div>
                <h3>
                  <Link to={"/services/" + s.slug}>{s.title}</Link>
                </h3>
                <p>{solutions[s.slug] || s.problem}</p>
                <ul className="directory-tags">
                  {s.features.slice(0, i < 2 ? 3 : 2).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link
                  className="directory-link"
                  to={"/services/" + s.slug}
                  aria-label={"Learn more about " + s.title}
                >
                  Learn more <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <section
        className="directory-cta"
        aria-labelledby="directory-cta-heading"
      >
        <div>
          <h2 id="directory-cta-heading">Not sure which service you need?</h2>
          <p>
            Tell us about your business requirements and explore the right
            technology solution.
          </p>
        </div>
        <div>
          <Link to="/quote" className="btn">
            Request a quote <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="btn ghost">
            Contact us
          </Link>
        </div>
      </section>
    </Page>
  );
}
