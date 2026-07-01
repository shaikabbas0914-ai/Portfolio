import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  const links = ["About", "Skills", "Experience", "Projects", "Education", "Certifications", "Contact"];

  const scroll = (id) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 220;
      for (const link of links) {
        const id = link.toLowerCase();
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={isScrolled ? "nav-scrolled" : ""}>
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => scroll("about")}>
            Shaik <span className="grad-text">Abbas</span>
          </div>
          <ul className="nav-links">
            {links.map((l) => {
              const id = l.toLowerCase();
              return (
                <li key={l}>
                  <a 
                    href="#" 
                    className={activeSection === id ? "active" : ""}
                    onClick={(e) => { e.preventDefault(); scroll(l); }}
                  >
                    {l}
                  </a>
                </li>
              );
            })}
          </ul>
          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu open">
          <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
          {links.map((l) => {
            const id = l.toLowerCase();
            return (
              <a 
                key={l} 
                href="#" 
                className={activeSection === id ? "active" : ""}
                onClick={(e) => { e.preventDefault(); scroll(l); }}
              >
                {l}
              </a>
            );
          })}
        </div>
      )}
    </>
  );
}

export default Navbar;