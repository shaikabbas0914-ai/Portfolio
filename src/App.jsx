import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

// ── Particle Canvas ──
function ParticleCanvas() {
  useEffect(() => {
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const COLORS = ["rgba(99,102,241,", "rgba(236,72,153,", "rgba(6,182,212,"];
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "0.7)";
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return null;
}

// ── Cursor ──
function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    let rx = 0, ry = 0, mx = 0, my = 0;
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + "px";
      cursor.style.top = my + "px";
    };
    const lerp = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(lerp);
    };
    document.addEventListener("mousemove", move);
    lerp();
    const hoverEls = document.querySelectorAll(
      "a,button,.project-card,.skill-card,.contact-card,.timeline-card"
    );
    hoverEls.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.style.width = "20px"; cursor.style.height = "20px";
        cursor.style.background = "var(--pink)";
        ring.style.width = "50px"; ring.style.height = "50px";
        ring.style.borderColor = "var(--pink-light)";
      });
      el.addEventListener("mouseleave", () => {
        cursor.style.width = "12px"; cursor.style.height = "12px";
        cursor.style.background = "var(--indigo)";
        ring.style.width = "36px"; ring.style.height = "36px";
        ring.style.borderColor = "var(--indigo-light)";
      });
    });
    return () => document.removeEventListener("mousemove", move);
  }, []);
  return null;
}

// ── Loader ──
function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(() => {
      document.getElementById("loader").classList.add("fade");
      setTimeout(onDone, 700);
    }, 2200);
    return () => clearTimeout(t);
  }, []);
  return null;
}

// ── App ──
function App() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <ParticleCanvas />
      <Cursor />
      {loaded && (
        <>
          <Navbar />
          <main>
            <Hero />
            <AboutMe />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <footer>
            Built with <span>♥</span> by Shaik Abbas · {new Date().getFullYear()}
          </footer>
        </>
      )}
    </>
  );
}

export default App;