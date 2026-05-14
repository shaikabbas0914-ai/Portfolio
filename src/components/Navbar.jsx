import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
  const scroll = (id) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <nav>
        <div className="nav-inner">
          <div className="nav-logo">SA</div>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l}>
                <a href="#" onClick={(e) => { e.preventDefault(); scroll(l); }}>{l}</a>
              </li>
            ))}
          </ul>
          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu open">
          <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
          {links.map((l) => (
            <a key={l} href="#" onClick={(e) => { e.preventDefault(); scroll(l); }}>{l}</a>
          ))}
        </div>
      )}
    </>
  );
}

export default Navbar;