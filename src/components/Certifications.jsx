import "./Certifications.css";

const LANGS = [
  { lang: "English", level: "Fluent", color: "tag-indigo" },
  { lang: "Hindi", level: "Fluent", color: "tag-cyan" },
  { lang: "Telugu", level: "Fluent", color: "tag-amber" },
  { lang: "Urdu", level: "Native", color: "tag-emerald" }
];

const CERTS = [
  {
    name: "AI Tools Workshop",
    by: "Be10x",
    year: "May 2026",
    color: "tag-pink",
    link: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971333032",
    points: [
      "Creating presentations using AI in minutes",
      "Analyzing data using AI tools",
      "Debugging and improving code with AI assistance"
    ],
    takeaway: "Understanding how AI can dramatically improve productivity, creativity, and problem-solving across different domains. 🚀"
  },
  { name: "Excel & Advanced Excel Workshop", by: "Jatan Shah", year: "2021", color: "tag-indigo" },
  { name: "Java Training Program (4 months)", by: "360digrii, Hyderabad", year: "2022", color: "tag-cyan" },
  { name: "IoT Internship", by: "Path Creators Pvt. Ltd.", year: "2019", color: "tag-amber" },
];

function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <div className="section-label">Credentials</div>
        <h2 className="section-title">
          Languages &amp; <span className="grad-text">Certifications</span>
        </h2>

        <div className="cert-lang-grid">
          {/* Languages Block */}
          <div className="cert-card">
            <h3 className="cert-title">
              <span>🗣️</span> Languages
            </h3>
            <div className="cert-list">
              {LANGS.map((l) => (
                <div key={l.lang} className="cert-item">
                  <span style={{ fontWeight: 600, color: "#fff", fontSize: "0.9rem" }}>{l.lang}</span>
                  <span className={`tag ${l.color}`} style={{ padding: "0.2rem 0.6rem", fontSize: "0.72rem" }}>
                    {l.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Block */}
          <div className="cert-card">
            <h3 className="cert-title">
              <span>📜</span> Certifications &amp; Training
            </h3>
            <div className="cert-list">
              {CERTS.map((c) => (
                <div key={c.name} className="cert-item" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}>
                  <div className="cert-item-col">
                    <div style={{ fontWeight: 600, color: "#fff", fontSize: "0.85rem", lineHeight: "1.3" }}>
                      {c.name}
                    </div>
                    <div className="cert-item-meta">
                      <span>{c.by}</span>
                      <span className={`tag ${c.color}`} style={{ padding: "0.15rem 0.45rem", fontSize: "0.68rem" }}>
                        {c.year}
                      </span>
                    </div>
                  </div>
                  {/* Detailed points if available */}
                  {c.points && (
                    <ul style={{ listStyle: "none", paddingLeft: "0", fontSize: "0.75rem", color: "var(--text2)", margin: "0.5rem 0 0 0", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                      {c.points.map((pt, i) => (
                        <li key={i} style={{ display: "flex", gap: "0.4rem", alignItems: "flex-start" }}>
                          <span style={{ color: "var(--pink-light)" }}>✨</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {c.takeaway && (
                    <p style={{ fontStyle: "italic", fontSize: "0.72rem", color: "var(--text3)", margin: "0.4rem 0 0 0", lineHeight: "1.4" }}>
                      💡 {c.takeaway}
                    </p>
                  )}
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noopener noreferrer" className="project-link live-link" style={{ fontSize: "0.72rem", marginTop: "0.5rem", textDecoration: "none" }}>
                      View Certificate ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
