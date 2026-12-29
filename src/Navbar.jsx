import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { services } from "./data";
import { list, save } from "./api";
import { setSeo } from "./seo";
import "./styles/navbar.css";

const publicItems = [
  ["/", "Home"],
  [
    "/services",
    "Services",
    [
      ...services.map((s) => ["/services/" + s.slug, s.title]),
      ["/industries", "Industries"],
    ],
  ],
  [
    "/about",
    "About",
    [
      ["/about", "About us"],
      ["/team", "Our team"],
      ["/testimonials", "Testimonials"],
      ["/faq", "FAQ"],
    ],
  ],
  [
    "/portfolio",
    "Portfolio",
    [
      ["/portfolio", "Portfolio"],
      ["/projects", "Projects"],
      ["/case-studies", "Case studies"],
    ],
  ],
  ["/blog", "Blog"],
  ["/careers", "Careers"],
  [
    "/contact",
    "Contact",
    [
      ["/contact", "Contact us"],
      ["/quote", "Request a quote"],
    ],
  ],

];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState("");
  const { pathname } = useLocation();
  const navigate = useNavigate()
  const [session, setSession] = useState(() => list('user')[0])
  const items = [...publicItems, session
    ? ['/dashboard', 'My account', [['/dashboard','My dashboard'], ['/admin','Admin demo'], ['sign-out','Sign out']]]
    : ['/login','Log in', [['/login','Log in'], ['/register','Register'], ['/forgot-password','Forgot password?'], ['/admin','Admin demo']]]]
  useEffect(() => {
    const sync = () => setSession(list('user')[0])
    window.addEventListener('storage', sync)
    window.addEventListener('sernite-storage-change', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('sernite-storage-change', sync)
    }
  }, [])
  function signOut() {
    try {
      save('user', [])
      setOpen(false)
      setSub('')
      navigate('/login', { replace: true })
    } catch { /* StorageNotice reports the failure. */ }
  }

  const navRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRefs = useRef({});

  useEffect(() => {
    setSeo(pathname);
    setOpen(false);
    setSub("");
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setOpen(false);
        setSub("");
      }
    };

    document.addEventListener("pointerdown", handleOutside);

    return () => {
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, []);

  const handleEscape = (event) => {
    if (event.key !== "Escape") return;

    if (sub) {
      event.preventDefault();
      toggleRefs.current[sub]?.focus();
      setSub("");
    } else if (open) {
      event.preventDefault();
      setOpen(false);
      menuRef.current?.focus();
    }
  };

  const skipToContent = (event) => {
    const main = document.querySelector("main");

    if (main) {
      event.preventDefault();
      main.tabIndex = -1;
      main.focus();
      main.scrollIntoView({ block: "start" });
    }
  };

  return (
    <>
      <a
        className="site-skip-link"
        href="#content"
        onClick={skipToContent}
      >
        Skip to content
      </a>

      <nav
        className="site-navbar"
        aria-label="Main navigation"
        ref={navRef}
        onKeyDown={handleEscape}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setSub("");
            setOpen(false);
          }
        }}
      >
        <div className="navbar-container">

          <Link
            to="/"
            className="navbar-logo"
            aria-label="Sernite home"
          >
            <span
              className="navbar-logo-icon"
              aria-hidden="true"
            >
              S
            </span>

            <span>
              Sern<span className="navbar-logo-accent">ite</span>
            </span>
          </Link>

          <button
            type="button"
            ref={menuRef}
            className="navbar-burger"
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => {
              setOpen(!open);
              setSub("");
            }}
          >
            {open ? (
              <X size={25} aria-hidden="true" />
            ) : (
              <Menu size={25} aria-hidden="true" />
            )}
          </button>

          <div
            id="primary-navigation"
            className={`navbar-links ${open ? "is-open" : ""}`}
          >
            <ul className="navbar-list">

              {items.map(([to, title, children], index) => (
                <li className="navbar-item" key={to}>

                  <div className="navbar-item-row">

                    <NavLink
                      to={to}
                      end={to === "/"}
                      className={({ isActive }) =>
                        `navbar-link ${isActive ? "is-active" : ""}`
                      }
                    >
                      {title}
                    </NavLink>

                    {children && (
                      <button
                        type="button"
                        ref={(element) => {
                          toggleRefs.current[to] = element;
                        }}
                        className={`navbar-toggle ${
                          sub === to ? "is-expanded" : ""
                        }`}
                        aria-label={`${sub === to ? "Hide" : "Show"} ${title} pages`}
                        aria-expanded={sub === to}
                        aria-controls={`navbar-submenu-${index}`}
                        onClick={() => {
                          setSub(sub === to ? "" : to);
                        }}
                      >
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                        />
                      </button>
                    )}

                  </div>

                  {children && (
                    <div
                      id={`navbar-submenu-${index}`}
                      className={`navbar-submenu ${
  to === "/services" ? "navbar-mega-menu" : ""
}`}
                      hidden={sub !== to}
                    >
                      <ul>
                        {children.map(([url, text]) => (
                          <li key={url}>
                            {url === 'sign-out' ? <button className="navbar-signout" type="button" onClick={signOut}>{text}</button> : <Link to={url} onClick={() => { setOpen(false); setSub('') }}>{text}</Link>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </li>
              ))}

            </ul>

            <Link
              to="/quote"
              className="navbar-quote"
            >
              Get a quote
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

          </div>

        </div>
      </nav>
    </>
  );
}