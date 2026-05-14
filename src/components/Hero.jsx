import "./Hero.css";

function Hero() {
  return (
    <section className="hero section" id="about">
      <div className="hero-bg-blob blob1" />
      <div className="hero-bg-blob blob2" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for opportunities
            </div>
            <h1 className="hero-name">
              <span className="shimmer-text">Shaik<br />Abbas</span>
            </h1>
            <p className="hero-role">
              Frontend Developer & <span>AI Educator</span>
            </p>
            <p className="hero-desc">
              Detail-oriented CS graduate specialising in React.js, JavaScript, and modern UI practices.
              Building responsive, performant web experiences with a passion for clean design.
            </p>
            <div className="hero-btns">
              <button
                className="btn-primary"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Projects ↗
              </button>
              <button
                className="btn-outline"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get In Touch
              </button>
            </div>
          </div>

          <div className="stats-card">
            {[
              { icon: "🚀", num: "6+", label: "Projects Built", color: "rgba(99,102,241,0.15)" },
              { icon: "⚡", num: "10+", label: "Skills Mastered", color: "rgba(236,72,153,0.15)" },
              { icon: "🎓", num: "90+", label: "Students Taught", color: "rgba(6,182,212,0.15)" },
              { icon: "📍", num: "2y+", label: "Experience", color: "rgba(245,158,11,0.15)" },
            ].map((s) => (
              <div className="stat-item" key={s.label}>
                <div className="stat-icon" style={{ background: s.color }}>{s.icon}</div>
                <div>
                  <div className="stat-num grad-text">{s.num}</div>
                  <div className="stat-lbl">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;