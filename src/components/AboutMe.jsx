import { useRef, useEffect, useState } from "react";
import "./AboutMe.css";
import developerPhoto from "../assets/shaik_abbas_photo.png";

const WHAT_I_DO = [
  { icon: "🖥️", text: "Build Full Stack Web Applications" },
  { icon: "🎨", text: "Create Responsive Frontend Interfaces" },
  { icon: "🔧", text: "Develop Backend APIs & Database Systems" },
  { icon: "🧠", text: "Explore AI-Powered Applications" },
  { icon: "⚙️", text: "Automate Workflows using n8n" },
];

const TECH_TAGS = [
  { label: "React.js ⚛️",      color: "tag-indigo" },
  { label: "Node.js 🚀",        color: "tag-cyan"   },
  { label: "MongoDB 🍃",        color: "tag-cyan"   },
  { label: "Python 🐍",         color: "tag-amber"  },
  { label: "Generative AI 🧠",  color: "tag-pink"   },
  { label: "AI Agents 🤖",      color: "tag-pink"   },
  { label: "RAG Apps 📚",       color: "tag-indigo" },
  { label: "n8n ⚙️",            color: "tag-amber"  },
];

/* Utility: wrap keyword with a gradient <span> */
function GK({ children }) {
  return <span className="kw-grad">{children}</span>;
}
/* Utility: bold+bright keyword */
function KB({ children }) {
  return <strong className="kw-bold">{children}</strong>;
}

function AboutMe() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      className={`section about-section${visible ? " about-visible" : ""}`}
      id="about-me"
      ref={sectionRef}
    >
      {/* decorative blobs */}
      <div className="about-blob about-blob1" />
      <div className="about-blob about-blob2" />

      <div className="container">
        {/* ── Section header ── */}
        <div className="section-label">About</div>
        <h2 className="section-title">
          About <span className="grad-text">Me</span>
        </h2>

        {/* ═══════════════════════════════════
            TOP ROW: Photo  |  Intro text
        ════════════════════════════════════ */}
        <div className="about-top-row">
          {/* Photo column */}
          <div className="about-photo-col about-fade-left">
            <div className="about-photo-frame">
              <img
                src={developerPhoto}
                alt="Shaik Abbas – Full Stack & AI Developer"
                className="about-photo"
              />
              <div className="about-photo-ring" />
              <div className="about-photo-glow" />
              {/* floating badge */}
              <div className="about-photo-badge">
                <span className="about-badge-dot" />
                Available for opportunities
              </div>
            </div>

            {/* mini stat chips below photo */}
            <div className="about-mini-stats">
              {[
                { icon: "🚀", val: "6+",  lbl: "Projects" },
                { icon: "🧠", val: "10+", lbl: "Skills"   },
                { icon: "⚙️", val: "n8n", lbl: "Automation" },
              ].map((s) => (
                <div className="about-mini-stat" key={s.lbl}>
                  <span className="about-mini-icon">{s.icon}</span>
                  <div>
                    <div className="about-mini-val">{s.val}</div>
                    <div className="about-mini-lbl">{s.lbl}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Intro text column */}
          <div className="about-intro-col about-fade-right">
            <h3 className="about-name">Hi, I'm <GK>Shaik Abbas</GK> 👋</h3>
            <p className="about-role-pill">
              <GK>Full Stack Developer</GK> 💻 &amp; <GK>AI Enthusiast</GK> 🤖
            </p>

            <p className="about-bio">
              A passionate developer with a strong interest in building{" "}
              <KB>scalable web applications</KB> and{" "}
              <KB>intelligent automation solutions</KB>.
            </p>

            <p className="about-bio">
              I work with modern technologies like{" "}
              <GK>React.js ⚛️</GK>, <GK>Node.js 🚀</GK>,{" "}
              <GK>MongoDB 🍃</GK>, and <GK>Python 🐍</GK> to create{" "}
              <KB>responsive</KB> and <KB>user-friendly applications</KB>.
              Alongside web development, I actively explore{" "}
              <GK>Generative AI 🧠</GK>, <GK>AI Agents 🤖</GK>,{" "}
              <GK>RAG applications 📚</GK>, and workflow automation using{" "}
              <GK>n8n ⚙️</GK>.
            </p>

            <p className="about-bio">
              I enjoy solving <KB>real-world problems</KB> through technology
              and continuously learning emerging tools in{" "}
              <GK>Web Development 🌐</GK> + <GK>AI 🤖</GK> +{" "}
              <GK>Automation ⚙️</GK>.
            </p>

            {/* tech tags */}
            <div className="tags-wrap about-tags">
              {TECH_TAGS.map((t) => (
                <span key={t.label} className={`tag ${t.color}`}>
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════
            BOTTOM ROW: What I Do  |  My Goal
        ════════════════════════════════════ */}
        <div className="about-bottom-row">
          {/* What I Do */}
          <div className="about-card about-fade-up" style={{ "--delay": "0.05s" }}>
            <div className="about-card-header">
              <span className="about-card-icon">🚀</span>
              <h4 className="about-card-title">What I Do</h4>
            </div>
            <ul className="about-do-list">
              {WHAT_I_DO.map((item, i) => (
                <li
                  key={item.text}
                  className="about-do-item"
                  style={{ "--td": `${0.08 * i + 0.3}s` }}
                >
                  <span className="about-do-icon">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* My Goal */}
          <div className="about-card about-goal-card about-fade-up" style={{ "--delay": "0.2s" }}>
            <div className="about-card-header">
              <span className="about-card-icon">🌟</span>
              <h4 className="about-card-title">My Goal</h4>
            </div>
            <p className="about-goal-text">
              To grow as a <GK>Full Stack &amp; AI Automation Developer</GK> by
              building <KB>impactful digital solutions</KB> that combine{" "}
              <KB>modern software development</KB> with{" "}
              <GK>artificial intelligence</GK>.
            </p>
            <div className="about-motto">
              ✨ Always <GK>learning</GK>, <GK>building</GK>, and{" "}
              <GK>improving</GK>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
