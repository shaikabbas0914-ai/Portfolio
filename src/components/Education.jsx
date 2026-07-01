import { useState } from "react";
import "./Education.css";

const ACADEMIC_PROJECTS = {
  mtech: [
    {
      emoji: "🌾",
      title: '"AgroBuddy" — Integrated ML & DL Framework',
      subtitle: "Crop & Fertilizer Recommendations with Plant Disease Prediction",
      year: "2024 – 2025 · Malla Reddy University",
      points: [
        "Crop Recommendation Module — suggested optimal crops based on soil parameters (pH, nitrogen, etc.).",
        "Fertilizer Suggestion Module — provided nutrient-specific fertilizer recommendations to improve soil fertility.",
        "Plant Disease Prediction Module — deep learning models for image-based disease detection and prevention.",
        "Aimed at improving farm productivity, reducing economic losses, and promoting sustainable agriculture.",
      ],
      tech: ["Python", "TensorFlow", "Keras", "Deep Learning", "Image Processing", "ML"],
      tagColor: "tag-indigo",
      link: "https://agro-buddy-pro.base44.app",
      img: "https://res.cloudinary.com/dcxtfyagi/image/upload/v1778671355/AgroBuddy_Integrated_ML_DL_Framework_ytshdp.png",
    },
  ],
  btech: [
    {
      emoji: "🚗",
      title: "Vehicle Number Plate Detection for Indian Vehicles",
      subtitle: "Using Deep Learning — 95% SVM Accuracy",
      year: "2021 · B.Tech",
      points: [
        "Developed a technique to recognise Vehicle Number Plate characters using SVM, achieving 95% accuracy.",
        "Implemented data pre-processing and augmentation techniques to improve model performance.",
      ],
      tech: ["Python", "Tesseract", "SVM", "OpenCV"],
      tagColor: "tag-cyan",
      link: "https://github.com/shaikabbas0914-ai/Real-Time-Webcam-Vehicle-Number-Plate-Detection.git",
      img: "https://res.cloudinary.com/dcxtfyagi/image/upload/v1778671355/Vehicle_Number_Plate_Detection_for_Indian_Vehicles_fvwnwq.png",
    },
    {
      emoji: "₿",
      title: "Bitcoin Price Prediction via Time Series Analysis",
      subtitle: "Machine Learning · LSTM Forecasting",
      year: "2022 · B.Tech",
      points: [
        "Developed a Bitcoin Price Prediction solution integrating LSTM and Machine Learning for predictive analytics.",
        "Analysed potential applications in Online Purchases, Investment & Savings, and Gaming & Entertainment.",
        "Collaborated with a team to design and implement a secure, efficient price prediction system.",
      ],
      tech: ["Python", "HTML", "CSS", "LSTM", "Machine Learning"],
      tagColor: "tag-amber",
      img: "https://res.cloudinary.com/dcxtfyagi/image/upload/v1778671355/Bitcoin_price_prediction_dashboard_overview_qrlq59.png",
    },
  ],
};

const LANGS = [
  { lang: "English", level: "Fluent", color: "tag-indigo" },
  { lang: "Hindi", level: "Fluent", color: "tag-cyan" },
  { lang: "Telugu", level: "Fluent", color: "tag-amber" },
  { lang: "Urdu", level: "Native", color: "tag-emerald" }
];

const CERTS = [
  { name: "Excel & Advanced Excel Workshop", by: "Jatan Shah", year: "2021", color: "tag-pink" },
  { name: "Java Training Program (4 months)", by: "360digrii, Hyderabad", year: "2022", color: "tag-indigo" },
  { name: "IoT Internship", by: "Path Creators Pvt. Ltd.", year: "2019", color: "tag-cyan" },
];

function AcadProject({ proj, kind }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`acad-proj ${kind}`}>
      <div className="acad-proj-header">
        <span className="acad-proj-emoji">{proj.emoji}</span>
        <div>
          <div className="acad-proj-title">{proj.title}</div>
          <div style={{ fontSize: "0.8rem", color: "var(--text2)", marginBottom: "2px" }}>{proj.subtitle}</div>
          <div className="acad-proj-year">{proj.year}</div>
        </div>
      </div>
      {open && (
        <div style={{ display: "flex", gap: "1.5rem", marginTop: "0.5rem", flexWrap: "wrap-reverse", alignItems: "center" }}>
          <div style={{ flex: "1 1 60%" }}>
            <ul className="acad-proj-points">
              {proj.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
            <div className="tags-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {proj.tech.map((t) => <span key={t} className={`tag ${proj.tagColor}`}>{t}</span>)}
              </div>
              {proj.link && (
                <a href={proj.link} target="_blank" rel="noopener noreferrer" className="acad-proj-link">
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
          {proj.img && (
            <div style={{ flex: "1 1 30%", display: "flex", justifyContent: "flex-end" }}>
              <img
                src={proj.img}
                alt={proj.title}
                className="acad-proj-img-anim"
                style={{ width: "100%", maxWidth: "250px", height: "auto", objectFit: "contain", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.15)" }}
              />
            </div>
          )}
        </div>
      )}
      <button className="proj-toggle" onClick={() => setOpen((o) => !o)}>
        {open ? "▲ Hide details" : "▼ View details"}
      </button>
    </div>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <div className="section-label">Background</div>
        <h2 className="section-title">Education & <span className="grad-text">Credentials</span></h2>

        <div className="edu-degree-block mtech" style={{ marginTop: "2.5rem" }}>
          <div className="edu-meta">
            <div>
              <div className="edu-year" style={{ marginBottom: "0.3rem" }}>Oct 2023 – Aug 2025</div>
              <div className="edu-degree" style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: "1.05rem" }}>M.Tech in Machine Learning &amp; Deep Learning</div>
              <div className="edu-school" style={{ color: "var(--text2)", fontSize: "0.875rem", marginTop: "2px" }}>Malla Reddy University, Hyderabad</div>
            </div>
            <span className="edu-badge mtech">M.Tech</span>
          </div>
          <div style={{ marginTop: "1.25rem" }}>
            <div style={{ fontSize: "0.72rem", color: "var(--text3)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Academic Project</div>
            {ACADEMIC_PROJECTS.mtech.map((p, i) => <AcadProject key={i} proj={p} kind="mtech" />)}
          </div>
        </div>

        <div className="edu-degree-block btech">
          <div className="edu-meta">
            <div>
              <div className="edu-year" style={{ marginBottom: "0.3rem" }}>2018 – 2022</div>
              <div className="edu-degree" style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: "1.05rem" }}>B.Tech in Computer Science &amp; Engineering</div>
              <div className="edu-school" style={{ color: "var(--text2)", fontSize: "0.875rem", marginTop: "2px" }}>St. Peter's Engineering College, Hyderabad</div>
            </div>
            <span className="edu-badge btech">B.Tech</span>
          </div>
          <div style={{ marginTop: "1.25rem" }}>
            <div style={{ fontSize: "0.72rem", color: "var(--text3)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Academic Projects</div>
            {ACADEMIC_PROJECTS.btech.map((p, i) => <AcadProject key={i} proj={p} kind="btech" />)}
          </div>
        </div>

        <div className="edu-degree-block inter">
          <div className="edu-meta">
            <div>
              <div className="edu-year" style={{ marginBottom: "0.3rem" }}>2015 – 2017</div>
              <div className="edu-degree" style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: "1.05rem" }}>Intermediate / Higher Secondary Education</div>
              <div className="edu-school" style={{ color: "var(--text2)", fontSize: "0.875rem", marginTop: "2px" }}>Bhavan's Sri Aurobindo Junior College, Hyderabad</div>
            </div>
            <span className="edu-badge inter">Intermediate</span>
          </div>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <div className="section-label">Languages</div>
          <div className="tags-wrap" style={{ marginTop: "1rem" }}>
            {LANGS.map((l) => (
              <span key={l.lang} className={`tag ${l.color}`} style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}>
                {l.lang} — {l.level}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <div className="section-label">Certifications &amp; Training</div>
          <div className="tags-wrap" style={{ marginTop: "1rem" }}>
            {CERTS.map((c) => (
              <span key={c.name} className={`tag ${c.color}`} style={{ padding: "0.5rem 1.25rem", fontSize: "0.8rem" }}>
                {c.name} · {c.by} · {c.year}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;