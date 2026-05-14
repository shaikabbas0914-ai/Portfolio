import { useState, useEffect, useRef } from "react";
import "./Skills.css";

const SKILLS_DATA = [
  {
    title: "Frontend Technologies",
    skills: [
      { name: "React.js", pct: 88, color: "linear-gradient(90deg,#6366f1,#818cf8)" },
      { name: "JavaScript", pct: 85, color: "linear-gradient(90deg,#f59e0b,#fbbf24)" },
      { name: "HTML5 / CSS3", pct: 92, color: "linear-gradient(90deg,#ec4899,#f472b6)" },
    ],
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Context API", "React Router", "REST APIs", "JWT"],
    tagColor: "tag-indigo",
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js / Express", pct: 70, color: "linear-gradient(90deg,#06b6d4,#22d3ee)" },
      { name: "MySQL", pct: 72, color: "linear-gradient(90deg,#6366f1,#06b6d4)" },
      { name: "Python", pct: 80, color: "linear-gradient(90deg,#10b981,#06b6d4)" },
    ],
    tags: ["Node.js", "Express", "MySQL", "Python", "Fetch API", "Local Storage"],
    tagColor: "tag-cyan",
  },
  {
    title: "AI / ML & Automation",
    skills: [
      { name: "Machine Learning", pct: 78, color: "linear-gradient(90deg,#ec4899,#6366f1)" },
      { name: "Deep Learning", pct: 72, color: "linear-gradient(90deg,#f59e0b,#ec4899)" },
      { name: "n8n Automation", pct: 85, color: "linear-gradient(90deg,#f59e0b,#fbbf24)" },
    ],
    tags: ["TensorFlow", "Keras", "GenAI", "OpenCV", "LSTM", "SVM"],
    tagColor: "tag-amber",
  },
  {
    title: "n8n Workflow Automation",
    skills: [
      { name: "AI Agent Workflows", pct: 85, color: "linear-gradient(90deg,#f59e0b,#ec4899)" },
      { name: "API Integrations", pct: 80, color: "linear-gradient(90deg,#6366f1,#06b6d4)" },
      { name: "Social Media Automation", pct: 78, color: "linear-gradient(90deg,#06b6d4,#818cf8)" },
    ],
    tags: ["n8n", "AI Agents", "OpenAI API", "HTTP Request", "Webhooks", "Cron Jobs", "JSON", "LinkedIn Bots"],
    tagColor: "tag-pink",
  },
];

function Skills() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-label">Expertise</div>
        <h2 className="section-title">Skills & <span className="grad-text">Tech Stack</span></h2>
        <div className="skills-grid">
          {SKILLS_DATA.map((cat) => (
            <div className="skill-card" key={cat.title}>
              <div className="skill-card-title">{cat.title}</div>
              {cat.skills.map((sk) => (
                <div className="skill-bar-wrap" key={sk.name}>
                  <div className="skill-bar-label">
                    <span>{sk.name}</span>
                    <span style={{ color: "var(--text3)" }}>{sk.pct}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" style={{ background: sk.color, width: visible ? sk.pct + "%" : "0%" }} />
                  </div>
                </div>
              ))}
              <div className="tags-wrap">
                {cat.tags.map((t) => <span key={t} className={`tag ${cat.tagColor}`}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;