import "./Contact.css";

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-label">Say Hello</div>
        <h2 className="section-title">Get In <span className="grad-text">Touch</span></h2>
        <p style={{ color: "var(--text2)", maxWidth: "500px", marginBottom: "0" }}>
          Open to frontend developer roles and collaborations. Let's build something great together.
        </p>
        <div className="contact-inner">
          <div className="contact-cards">
            {[
              { icon: "✉️", label: "Email", val: "shaikabbas0914@gmail.com", color: "rgba(99,102,241,0.15)", link: "mailto:shaikabbas0914@gmail.com" },
              { icon: "📞", label: "Phone", val: "+91 8639257784", color: "rgba(236,72,153,0.15)", link: "tel:+918639257784" },
              { icon: "📍", label: "Location", val: "Hyderabad, Telangana, India", color: "rgba(6,182,212,0.15)", link: null },
              { icon: "💼", label: "LinkedIn", val: "Connect on LinkedIn", color: "rgba(245,158,11,0.15)", link: "https://www.linkedin.com/in/shaik-abbas-1a314b254/" },
              { icon: <img src="https://res.cloudinary.com/dcxtfyagi/image/upload/v1778646515/d86885d6-789e-4274-ae1c-2cd9b03aa7a3_lzzzvr.png" alt="GitHub" className="contact-gh-icon" />, label: "GitHub", val: "shaikabbas0914-ai", color: "rgba(139,92,246,0.15)", link: "https://github.com/shaikabbas0914-ai" },
            ].map((c) => (
              <a
                href={c.link || "#"}
                key={c.label}
                className="contact-card"
                target={c.link?.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <div className="contact-icon" style={{ background: c.color }}>{c.icon}</div>
                <div>
                  <div className="contact-label">{c.label}</div>
                  <div className="contact-val">{c.val}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="avatar-wrap">
            <div className="avatar-ring">
              <div className="avatar-inner">SA</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.2rem" }}>Shaik Abbas</div>
              <div style={{ color: "var(--text2)", fontSize: "0.875rem", marginTop: "0.25rem" }}>Frontend Developer · AI Educator</div>
            </div>
            <div className="contact-social">
              {[
                { icon: <img src="https://res.cloudinary.com/dcxtfyagi/image/upload/v1778646515/d86885d6-789e-4274-ae1c-2cd9b03aa7a3_lzzzvr.png" alt="GitHub" className="social-gh-icon" />, link: "https://github.com/shaikabbas0914-ai", label: "GitHub" },
                { icon: "💼", link: "https://www.linkedin.com/in/shaik-abbas-1a314b254/", label: "LinkedIn" },
                { icon: "📧", link: "mailto:shaikabbas0914@gmail.com", label: "Email" },
              ].map((s) => (
                <a href={s.link} key={s.label} className="social-btn" target="_blank" rel="noopener noreferrer" title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;