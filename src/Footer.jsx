import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import "./styles/footer.css";
const cols = {
  Company: [
    ["/about", "About"],
    ["/team", "Team"],
    ["/careers", "Careers"],
    ["/testimonials", "Testimonials"],
    ["/contact", "Contact"],
  ],
  "Our work": [
    ["/services", "Services"],
    ["/industries", "Industries"],
    ["/portfolio", "Portfolio"],
    ["/projects", "Projects"],
    ["/case-studies", "Case studies"],
  ],
  Resources: [
    ["/blog", "Blog"],
    ["/faq", "FAQ"],
    ["/quote", "Request a quote"],
  ],
  Account: [
    ["/login", "Log in"],
    ["/register", "Register"],
    ["/forgot-password", "Forgot password?"],
    ["/dashboard", "My dashboard"],
    ["/admin", "Admin demo"],
    ["/admin/inquiries", "Inquiries"],
  ],
};

export default function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        <div className="footer-brand">

          <Link
            to="/"
            className="footer-logo"
            aria-label="Sernite home"
          >
            Sern<span>ite</span>
          </Link>

          <p>
            Web, mobile and cloud solutions
            for growing businesses.
          </p>

          <div className="footer-email">
            <Mail size={18} aria-hidden="true" />
            <span>hello@sernite.example (demo)</span>
          </div>

        </div>

        <nav
          className="footer-navigation"
          aria-label="Footer navigation"
        >

          {Object.entries(cols).map(([heading, links]) => (
            <div className="footer-column" key={heading}>

              <h2>{heading}</h2>

              <ul>
                {links.map(([to, text]) => (
                  <li key={to}>
                    <Link to={to}>
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </nav>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Sernite.
          Demo website.
        </p>

        <p className="footer-tagline">
          Technology. Innovation. Growth.
        </p>

      </div>

    </footer>
  );
}