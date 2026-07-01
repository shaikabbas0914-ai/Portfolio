import { useRef, useState } from "react";
import "./Skills.css";

// ── SVG Icons ──
const MonitorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
);

const ServerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/>
    <line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

const DatabaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
  </svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>
);

const ToolsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const GraduationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
  </svg>
);

// ── Skills Data ──
const SKILLS_CATEGORIES = [
  {
    id: 1,
    title: "Frontend",
    icon: <MonitorIcon />,
    description: "Building responsive and interactive user interfaces.",
    accentClass: "accent-purple-cyan",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux", "Context API", "React Router", "Fetch API"]
  },
  {
    id: 2,
    title: "Backend",
    icon: <ServerIcon />,
    description: "Developing scalable REST APIs and backend services.",
    accentClass: "accent-blue",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "MVC Architecture", "Authentication", "Middleware", "File Uploads"]
  },
  {
    id: 3,
    title: "Database",
    icon: <DatabaseIcon />,
    description: "Managing structured and document-based databases.",
    accentClass: "accent-green",
    skills: ["MongoDB", "MySQL", "Mongoose", "SQL", "CRUD Operations"]
  },
  {
    id: 4,
    title: "Programming",
    icon: <CodeIcon />,
    description: "Languages used for problem solving and application development.",
    accentClass: "accent-purple",
    skills: ["JavaScript", "Python"]
  },
  {
    id: 5,
    title: "Tools",
    icon: <ToolsIcon />,
    description: "Development tools that improve productivity.",
    accentClass: "accent-orange",
    skills: ["Git", "GitHub", "VS Code", "Postman", "npm", "Vercel", "Netlify"]
  },
  {
    id: 6,
    title: "Currently Learning",
    icon: <GraduationIcon />,
    description: "Continuously learning new technologies.",
    accentClass: "accent-violet",
    skills: ["TypeScript", "Docker", "AWS", "MongoDB Aggregation", "CI/CD"]
  }
];

// ── Focus Data ──
const FOCUS_ITEMS = [
  { icon: "⚡", title: "Performance", desc: "Building optimized, fast-loading applications." },
  { icon: "🛡️", title: "Clean Code", desc: "Writing maintainable and scalable code." },
  { icon: "📱", title: "Responsive Design", desc: "Creating mobile-first user experiences." },
  { icon: "💡", title: "Problem Solving", desc: "Developing practical solutions to real-world challenges." }
];

// ── Skill Icons Map (skillicons.dev shortcodes) ──
const SKILL_ICONS_CONFIG = {
  "React.js": "react",
  "JavaScript": "js",
  "HTML5": "html",
  "CSS3": "css",
  "Tailwind CSS": "tailwind",
  "Bootstrap": "bootstrap",
  "Redux": "redux",
  "Context API": "react",
  "React Router": "react",
  "Fetch API": "js",
  "Node.js": "nodejs",
  "Express.js": "express",
  "REST APIs": "postman",
  "JWT Authentication": "jwt",
  "MVC Architecture": "nodejs",
  "Authentication": "nodejs",
  "Middleware": "express",
  "File Uploads": "nodejs",
  "MongoDB": "mongodb",
  "MySQL": "mysql",
  "Mongoose": "mongodb",
  "SQL": "mysql",
  "CRUD Operations": "mysql",
  "Python": "py",
  "Git": "git",
  "GitHub": "github",
  "VS Code": "vscode",
  "Postman": "postman",
  "npm": "npm",
  "Vercel": "vercel",
  "Netlify": "netlify",
  "TypeScript": "ts",
  "Docker": "docker",
  "AWS": "aws",
  "MongoDB Aggregation": "mongodb",
  "CI/CD": "githubactions"
};

// ── Interactive Card Sub-component ──
function SkillCard({ cat }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div 
      className={`skill-card-modern ${cat.accentClass}`} 
      ref={cardRef}
      onMouseMove={handleMouseMove}
    >
      <div className="skill-card-header">
        <div className="skill-icon-box">{cat.icon}</div>
        <div className="skill-card-info">
          <div className="skill-card-title-modern">{cat.title}</div>
          <div className="skill-card-desc-modern">{cat.description}</div>
        </div>
      </div>
      <hr className="skill-card-divider" />
      <div className="skill-tags-wrap">
        {cat.skills.map((s) => {
          const shortcode = SKILL_ICONS_CONFIG[s];
          return (
            <div className="skill-tag-modern" key={s}>
              {shortcode ? (
                <img 
                  src={`https://skillicons.dev/icons?i=${shortcode}`} 
                  alt={s} 
                  style={{ width: "16px", height: "16px", borderRadius: "3px", display: "block" }} 
                  loading="lazy"
                />
              ) : (
                <span className="skill-tag-dot" />
              )}
              <span>{s}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-label">Expertise</div>
        <h2 className="section-title">My <span className="grad-text">Skills</span></h2>
        <p style={{ color: "var(--text2)", maxWidth: "600px", marginTop: "-0.5rem", marginBottom: "3rem", fontSize: "0.95rem" }}>
          Technologies and tools I use to build scalable, modern, and high-performance applications.
        </p>

        <div className="skills-container">
          {/* 6 Grid Cards */}
          <div className="skills-grid">
            {SKILLS_CATEGORIES.map((cat) => (
              <SkillCard key={cat.id} cat={cat} />
            ))}
          </div>

          {/* Bottom Section */}
          <div className="focus-container">
            <h3 className="focus-title">What I Focus On</h3>
            <div className="focus-grid">
              {FOCUS_ITEMS.map((item) => (
                <div className="focus-card" key={item.title}>
                  <div className="focus-icon">{item.icon}</div>
                  <div className="focus-info">
                    <div className="focus-card-title">{item.title}</div>
                    <div className="focus-card-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;