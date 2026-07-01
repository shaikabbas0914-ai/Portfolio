import { useState } from "react";
import "./Projects.css";

const PROJECTS = [
  { emoji: "🌾", title: "AgroBuddy — M.Tech Project", desc: "ML & DL framework for crop recommendations, fertiliser suggestions, and plant disease prediction using image processing.", tech: ["Python", "TensorFlow", "Keras", "Deep Learning", "Image Processing"], color: "tag-cyan", live: "https://agro-buddy-pro.base44.app" },
  { emoji: "🛍️", title: "E-commerce Application", desc: "Full-stack e-commerce UI with product listing, cart management, checkout flow, and JWT-based authentication.", tech: ["React.js", "Context API", "Node.js", "Express", "JWT"], color: "tag-indigo", link: "https://github.com/shaikabbas0914-ai/React-E-commerce.git" },
  { emoji: "🎬", title: "Movie Search App", desc: "Movie discovery app with search, detailed view, and favourites. Integrated TMDB API for real-time data.", tech: ["React.js", "React Router", "TMDB API"], color: "tag-pink", link: "https://github.com/shaikabbas0914-ai/React-Movie-App.git" },
  { emoji: "🌤️", title: "Weather Application", desc: "Responsive weather app fetching real-time data by city, with loading states and error handling for great UX.", tech: ["React.js", "Fetch API", "OpenWeather API"], color: "tag-cyan", link: "https://github.com/shaikabbas0914-ai/React-Weather-app.git" },
  { emoji: "📝", title: "Notes Application", desc: "CRUD-based notes app with create, edit, and delete functionality. Persistent storage via localStorage.", tech: ["React.js", "Hooks", "Local Storage"], color: "tag-amber", link: "https://github.com/shaikabbas0914-ai/React-Note-App.git" },
  { emoji: "✅", title: "Todo Application", desc: "Task management app with filtering (All, Completed, Pending). Controlled components and form handling.", tech: ["React.js", "Hooks"], color: "tag-indigo", link: "https://github.com/shaikabbas0914-ai/React-ToDoList.git" },

];

const N8N_PROJECTS = [
  { emoji: "📰", title: "AI News Summarizer", desc: "Automated pipeline that fetches the latest news, summarises articles using OpenAI, and delivers clean digests — hands-free.", tags: ["n8n", "OpenAI", "RSS Feed", "HTTP Request", "AI Summary"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/Build-Your-Own-AI-News-Summarizer", link: "https://github.com/shaikabbas0914-ai/Build-Your-Own-AI-News-Summarizer.git" },
  { emoji: "💼", title: "Automated LinkedIn Job Tracker", desc: "Tracks LinkedIn job postings automatically, filters by role/location, and logs results to a spreadsheet — zero manual effort.", tags: ["n8n", "LinkedIn API", "Google Sheets", "Webhooks", "Cron"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/Automated-LinkedIn-Job-Tracker-with-N8N", link: "https://github.com/shaikabbas0914-ai/Automated-LinkedIn-Job-Tracker-with-N8N" },
  { emoji: "🤖", title: "AI Workflow Learning Journey Showcase", desc: "A curated showcase of progressive n8n AI workflow projects demonstrating automation skills from beginner to advanced level.", tags: ["n8n", "AI Agents", "Workflow Design", "OpenAI", "Webhooks"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/AI-Workflow-Learning-Journey-Showcase", link: "https://github.com/shaikabbas0914-ai/AI-Workflow-Learning-Journey-Showcase" },
  { emoji: "📱", title: "AI Social Media Content Generator", desc: "Automated social content workflow that generates on-brand posts for multiple platforms using AI — schedule once, post everywhere.", tags: ["n8n", "OpenAI", "Social Media", "Content AI", "Scheduling"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/AI-Workflow-Automated-Social-Media-Content-Generation-with-n8n", link: "https://github.com/shaikabbas0914-ai/AI-Workflow-Automated-Social-Media-Content-Generation-with-n8n" },
  { emoji: "🚀", title: "Auto AI Internship Applier", desc: "Intelligent n8n workflow that searches internship listings, tailors applications using AI, and submits them automatically.", tags: ["n8n", "AI Agents", "OpenAI", "HTTP Request", "Automation"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/AI-Workflow-Auto-AI-Internship-Applier-with-n8n", link: "https://github.com/shaikabbas0914-ai/AI-Workflow-Auto-AI-Internship-Applier-with-n8n" },
  { emoji: "🎵", title: "Materning AI Audio Generation", desc: "AI-powered audio generation workflow built with n8n — automates the creation of audio content using advanced AI models end-to-end.", tags: ["n8n", "AI Audio", "OpenAI", "Audio Generation", "Automation"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/Materning-Ai-Audio-Generation", link: "https://github.com/shaikabbas0914-ai/Materning-Ai-Audio-Generation.git" },
  { emoji: "🎙️", title: "AI Audio Summarization & Speech Generation", desc: "End-to-end n8n workflow that transcribes audio, summarises the content with AI, and regenerates it as natural speech output.", tags: ["n8n", "Speech-to-Text", "OpenAI", "Audio", "Summarization"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/AI-Audio-Summarization-and-Speech-Generation", link: "https://github.com/shaikabbas0914-ai/AI-Audio-Summarization-and-Speech-Generation.git" },
  { emoji: "🎶", title: "AI Workflow — Automated Song Generation", desc: "Creative AI workflow that composes original songs automatically — from lyrics generation to full audio synthesis — all inside n8n.", tags: ["n8n", "Music AI", "OpenAI", "Song Generation", "Creative AI"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/AI-Workflow-Automated-Song-Generation", link: "https://github.com/shaikabbas0914-ai/AI-Workflow-Automated-Song-Generation.git" },
  { emoji: "🧭", title: "Building a Learning Path Generator", desc: "Intelligent n8n workflow that generates personalised, step-by-step learning paths for any topic using AI — adaptive and dynamic.", tags: ["n8n", "AI Agents", "OpenAI", "Learning", "Personalisation"], img: "https://opengraph.githubassets.com/1/shaikabbas0914-ai/Building-a-Learning-Path-Generator", link: "https://github.com/shaikabbas0914-ai/Building-a-Learning-Path-Generator.git" },
];

function N8nCard({ proj }) {
  const [imgError, setImgError] = useState(false);
  const githubLink = proj.github || (proj.link && proj.link.includes("github.com") ? proj.link : null);
  const liveLink = proj.live || (proj.link && !proj.link.includes("github.com") && proj.link !== "#" ? proj.link : null);

  return (
    <div className="n8n-card">
      {!imgError ? (
        <img src={proj.img} alt={proj.title} className="n8n-card-img" onError={() => setImgError(true)} loading="lazy" />
      ) : (
        <div className="n8n-card-img-placeholder">{proj.emoji}</div>
      )}
      <div className="n8n-card-body">
        <div className="n8n-card-title">{proj.emoji} {proj.title}</div>
        <div className="n8n-card-desc">{proj.desc}</div>
        <div className="tags-wrap">{proj.tags.map((t) => <span key={t} className="tag tag-amber">{t}</span>)}</div>
        <div className="n8n-card-footer">
          <span className="n8n-badge">⚙️ n8n Workflow</span>
          <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
            {githubLink && <a href={githubLink} target="_blank" rel="noopener noreferrer" className="n8n-link">GitHub ↗</a>}
            {liveLink && <a href={liveLink} target="_blank" rel="noopener noreferrer" className="n8n-link live-link">View Live 🌐</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [tab, setTab] = useState("react");
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">Work</div>
        <h2 className="section-title">Featured <span className="grad-text">Projects</span></h2>
        <div className="proj-tabs">
          <button className={`proj-tab ${tab === "react" ? "active" : ""}`} onClick={() => setTab("react")}>⚛️ React Projects</button>
          <button className={`proj-tab ${tab === "n8n" ? "active-amber" : ""}`} onClick={() => setTab("n8n")}>⚙️ n8n Automation</button>
        </div>

        {tab === "react" && (
          <div className="projects-grid">
            {PROJECTS.map((p, i) => {
              const githubLink = p.github || (p.link && p.link.includes("github.com") ? p.link : null);
              const liveLink = p.live || (p.link && !p.link.includes("github.com") && p.link !== "#" ? p.link : null);
              return (
                <div className="project-card" key={i}>
                  <div className="project-emoji">{p.emoji}</div>
                  <div className="project-title">{p.title}</div>
                  <div className="project-desc">{p.desc}</div>
                  <div className="tags-wrap">{p.tech.map((t) => <span key={t} className={`tag ${p.color}`}>{t}</span>)}</div>
                  <div className="project-footer">
                    <div />
                    <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
                      {githubLink && <a href={githubLink} target="_blank" rel="noopener noreferrer" className="project-link">GitHub ↗</a>}
                      {liveLink && <a href={liveLink} target="_blank" rel="noopener noreferrer" className="project-link live-link">View Live 🌐</a>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "n8n" && (
          <>
            <div className="n8n-banner">
              <span className="n8n-banner-icon">⚙️</span>
              <div>
                <div className="n8n-banner-title">n8n Automation Workflows</div>
                <div className="n8n-banner-desc">Built and taught as part of NxtWave's AI &amp; Automation curriculum — 9 real-world AI workflow projects.</div>
              </div>
            </div>
            <div className="n8n-grid">{N8N_PROJECTS.map((p, i) => <N8nCard key={i} proj={p} />)}</div>
          </>
        )}
      </div>
    </section>
  );
}

export default Projects;