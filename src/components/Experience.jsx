import { useState, useEffect, useRef } from "react";
import "./Experience.css";

const EXP_DATA = [
  {
    role: "Software Developer and Instructor",
    company: "NxtWave — Hyderabad",
    date: "May 2025 – Present",
    n8n: true,
    points: [
      "Promoted to Software Developer after completing intensive faculty training on software development fundamentals.",
      "Delivered structured training on HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, MongoDB, and modern web technologies to 300+ students, strengthening their full-stack development foundations.",
      "Conducted hands-on coding sessions to enhance problem-solving and debugging skills through real-world scenarios and practical exercises.",
      "Introduced Generative AI (GenAI) concepts and guided learners in implementing practical AI-driven solutions and use cases.",
      "Trained students on n8n workflow automation — built live AI pipelines for news summarisation, LinkedIn job tracking, social content generation, and automated internship applications.",
      "Designed and deployed 5+ real-world n8n workflows as teaching demonstrations, integrating OpenAI, HTTP nodes, webhooks, and cron scheduling for end-to-end automation.",
      "Applied web development skills (HTML, CSS, JS) and assisted in preparing training materials to support student learning."
    ],
  },
  {
    role: "Lab Programmer",
    company: "Malla Reddy University — Hyderabad",
    date: "Apr 2023 – Mar 2025",
    points: [
      "Assisted 90+ students in understanding and mastering programming concepts.",
      "Fostered an inclusive and supportive learning environment.",
      "Utilised effective communication skills to facilitate productive learning.",
    ],
  },
  {
    role: "IoT Intern",
    company: "Path Creators Pvt. Ltd. — Hyderabad",
    date: "Jun 2019 – Jul 2019",
    points: [
      "Developed IoT solutions using sensors, microcontrollers, and embedded systems.",
      "Programmed sensors in embedded C for data collection on Arduino and Raspberry Pi.",
      "Built a robotic arm with hardware-to-phone data transmission.",
    ],
  },
];

function Experience() {
  const itemRefs = useRef([]);
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = parseInt(e.target.dataset.idx);
            setVisibleItems((v) => [...new Set([...v, idx])]);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -50px 0px" }
    );
    itemRefs.current.forEach((el) => el && obs.observe(el));

    // Check initial visibility
    itemRefs.current.forEach((el, idx) => {
      if (el) {
        const rect = el.getBoundingClientRect();
        const rootBottom = window.innerHeight - 50; // accounting for rootMargin
        if (rect.top < rootBottom && rect.bottom > 0) {
          setVisibleItems((v) => [...new Set([...v, idx])]);
        }
      }
    });

    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-label">Career</div>
        <h2 className="section-title">Work <span className="grad-text">Experience</span></h2>
        <div className="timeline">
          {EXP_DATA.map((exp, i) => (
            <div
              key={i}
              className={`timeline-item ${visibleItems.includes(i) ? "visible" : ""}`}
              data-idx={i}
              ref={(el) => (itemRefs.current[i] = el)}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                  <div>
                    <div className="timeline-date">{exp.date}</div>
                    <div className="timeline-role">{exp.role}</div>
                    <div className="timeline-company">{exp.company}</div>
                  </div>
                  {exp.n8n && (
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: "0.4rem",
                      padding: "0.3rem 0.85rem", borderRadius: "100px", fontSize: "0.72rem", fontWeight: 600,
                      background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)",
                      color: "var(--amber-light)", letterSpacing: "0.05em", flexShrink: 0, marginTop: "4px",
                    }}>
                      ⚙️ n8n Automation Expert
                    </span>
                  )}
                </div>
                <ul className="timeline-points" style={{ marginTop: "1rem" }}>
                  {exp.points.map((pt, j) => <li key={j}>{pt}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;