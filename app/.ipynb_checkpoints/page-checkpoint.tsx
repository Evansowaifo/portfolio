"use client";

import { useMemo, useState } from "react";
import Lyrimod from "./lyrimod";
import FrostGuard from "./frostguard";

type Project = {
  name: string;
  category: string;
  status: "Completed" | "In progress";
  description: string;
  technologies: string[];
  accent: string;
  mediaType: "image" | "video";
  mediaFile?: string;
  github?: string;
  demo?: string;
  live?: string;
};

const projects: Project[] = [
  {
    name: "Lyrimod",
    category: "Machine Learning · NLP",
    status: "Completed",
    description: "A music-focused application that reads the emotion in song lyrics and rates each song on a five-level scale from negative to positive, on mobile and PC.",
    technologies: ["Python", "NLP", "Whisper"],
    accent: "violet",
    mediaType: "image",
    mediaFile: "/projects/lyrimod/pc-1.png",
    demo: "#lyrimod",
    live: "https://huggingface.co/spaces/evansowaifo/LRY-KIBA"
  },
  {
    name: "BDA",
    category: "Software Development",
    status: "Completed",
    description: "A school fee-tracking platform for monitoring student balances and sending reminders when fees are outstanding.",
    technologies: ["Python", "Application Development", "Notifications"],
    accent: "blue",
    mediaType: "image"
  },
  {
    name: "FrostGuard",
    category: "Computer Vision · Deep Learning",
    status: "Completed",
    description: "An image-content classifier that separates safe, suggestive and not-safe-for-work content to support content moderation.",
    technologies: ["Python", "EfficientNetV2-S", "Computer Vision"],
    accent: "cyan",
    mediaType: "image",
    mediaFile: "/projects/frostguard/poster.jpg",
    demo: "#frostguard",
    live: "https://huggingface.co/spaces/evansowaifo/sfw_kiba?not-for-all-audiences=true"
  },
  {
    name: "GlobalTech CBT",
    category: "Software Development",
    status: "Completed",
    description: "A computer-based testing platform built for an institute to support online examinations.",
    technologies: ["Python", "Web Application", "Assessment Systems"],
    accent: "orange",
    mediaType: "image"
  },
  {
    name: "Visual Record",
    category: "Computer Vision · Deep Learning",
    status: "Completed",
    description: "A face detection and recognition system developed for organizational identity and visual-record workflows.",
    technologies: ["Python", "Deep Learning", "Face Recognition", "OpenCV"],
    accent: "pink",
    mediaType: "image"
  },
  {
    name: "Fake News Detector",
    category: "Machine Learning · NLP",
    status: "Completed",
    description: "A machine learning model that predicts whether a news headline is likely to be fake, supported by application code to make the model usable in a working app.",
    technologies: ["Python", "Machine Learning", "NLP", "Model Deployment"],
    accent: "green",
    mediaType: "image"
  },
  {
    name: "Movie Recommendation",
    category: "Machine Learning",
    status: "Completed",
    description: "A movie recommendation project using association-rule learning to discover patterns and suggest relevant films.",
    technologies: ["Python", "Association Rules", "Recommender Systems"],
    accent: "yellow",
    mediaType: "image"
  },
  {
    name: "Ikorodu Traffic System",
    category: "AI · Smart Systems",
    status: "Completed",
    description: "A traffic-mapping concept that uses the TomTom API and other services to visualize road conditions and traffic in Ikorodu.",
    technologies: ["Python", "TomTom API", "Mapping", "API Integration"],
    accent: "teal",
    mediaType: "image"
  },
  {
    name: "Military Detection & Monitoring",
    category: "Computer Vision · Intelligent Systems",
    status: "In progress",
    description: "A developing real-time detection and monitoring system covering people, vehicles, weapons and suspicious objects, with multi-object tracking and restricted-area intrusion alerts.",
    technologies: ["Python", "Deep Learning", "Object Detection", "Multi-Object Tracking"],
    accent: "slate",
    mediaType: "video"
  },
  {
    name: "Intelligent Video Surveillance",
    category: "Computer Vision · Intelligent Surveillance",
    status: "In progress",
    description: "A real-time surveillance system focused on person detection, multi-object tracking, restricted-area intrusion, abandoned-object detection and suspicious-activity alerts.",
    technologies: ["Python", "YOLO", "Object Tracking", "Computer Vision"],
    accent: "indigo",
    mediaType: "video"
  }
];

const filters = ["All", "Computer Vision", "Machine Learning", "Software Development", "In progress"];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [study, setStudy] = useState<string | null>(null);

  const scrollToId = (id: string) => setTimeout(() => document.querySelector(id)?.scrollIntoView(), 50);
  const openStudy = (id: string) => { setStudy(id); scrollToId(id); };
  const closeStudy = () => { setStudy(null); scrollToId("#work"); };

  const visibleProjects = useMemo(() => projects.filter((project) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "In progress" && project.status === "In progress") ||
      (activeFilter !== "In progress" && project.category.toLowerCase().includes(activeFilter.toLowerCase()));
    const searchText = `${project.name} ${project.category} ${project.description} ${project.technologies.join(" ")}`.toLowerCase();
    return matchesFilter && searchText.includes(query.toLowerCase());
  }), [activeFilter, query]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Evans Ogbeide home"><span className="brand-mark">EO</span><span>Evans Ogbeide</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="top-cta" href="https://github.com/Evansowaifo" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
          <h1>Building intelligent<br /><span>things that matter.</span></h1>
          <p className="hero-description">I’m Evans Ogbeide — a machine learning and computer vision developer creating practical AI systems, from visual recognition to intelligent applications.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <ArrowIcon /></a>
            <a className="text-link" href="#contact">Let’s connect <span>↓</span></a>
          </div>
          <div className="hero-meta">
            <div><strong>10</strong><span>Selected projects</span></div>
            <i />
            <div><strong>02</strong><span>In development</span></div>
            <i />
            <div><strong>AI / CV</strong><span>Core focus</span></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration representing computer vision and machine learning">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-grid" />
          <div className="art-core"><span>AI</span><small>VISION<br />SYSTEMS</small></div>
          <div className="float-card card-top"><span className="mini-dot purple" /> LYRIMOD SCORE <b>4.81 / 5</b></div>
          <div className="float-card card-bottom"><span className="scan-icon">⌗</span><div><b>Computer vision</b><small>Detect · Track · Understand</small></div></div>
          <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
        </div>
        <div className="scroll-note"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="focus-strip" aria-label="Areas of focus">
        <span>FOCUSED ON</span><b>Machine Learning</b><i /> <b>Deep Learning</b><i /> <b>Computer Vision</b><i /> <b>Intelligent Systems</b>
      </section>

      {study && (
        <>
          {study === "#lyrimod" && <Lyrimod />}
          {study === "#frostguard" && <FrostGuard />}
          <div style={{ textAlign: "center", padding: 24 }}><button className="button button-dark" style={{ border: 0, cursor: "pointer" }} onClick={closeStudy}>Close case study</button></div>
        </>
      )}

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><div className="eyebrow">SELECTED WORK <span className="heading-line" /></div><h2>Projects in focus<span>.</span></h2></div>
          <p>A selection of systems and experiments I’ve built, from practical software to applied AI.</p>
        </div>
        <div className="project-tools">
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
          </div>
          <label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a project..." aria-label="Search projects" /></label>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={`project-card accent-${project.accent}`} key={project.name}>
              <div className="project-visual">
                {project.mediaFile ? (
                  project.mediaType === "video" ? <video src={project.mediaFile} controls muted playsInline /> : <img src={project.mediaFile} alt={`${project.name} project preview`} />
                ) : (
                  <div className="media-placeholder">
                    <div className="placeholder-window"><div className="window-bar"><span /><span /><span /></div><div className="placeholder-content"><div className="placeholder-symbol">{project.mediaType === "video" ? "▶" : "✳"}</div><div className="placeholder-lines"><i /><i /><i /></div></div></div>
                    <span className="media-label">{project.mediaType === "video" ? "DEMO VIDEO SLOT" : "PROJECT PREVIEW SLOT"}</span>
                  </div>
                )}
                <span className={`project-status ${project.status === "In progress" ? "working" : ""}`}>{project.status === "In progress" && <span className="pulse" />}{project.status}</span>
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div>
                {project.demo && <a className="project-more" href={project.demo} onClick={(event) => { event.preventDefault(); openStudy(project.demo!); }}>See the case study <span>↑</span></a>}
                {project.live && <a className="project-more" href={project.live} target="_blank" rel="noreferrer">{project.name === "Lyrimod" ? "Try the PC web app" : "Try the app"} on Hugging Face <ArrowIcon /></a>}
              </div>
            </article>
          ))}
          {visibleProjects.length === 0 && <div className="empty-state">No projects match that search. Try another keyword or filter.</div>}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-inner section-wrap">
          <div className="about-label"><div className="eyebrow">A LITTLE ABOUT ME</div><div className="about-monogram">EO<span>.</span></div></div>
          <div className="about-copy">
            <h2>Curiosity into<br />working solutions.</h2>
            <p>I work across Python, machine learning and computer vision, with an interest in turning models into useful applications. I enjoy building systems that can interpret data, recognize patterns and support better decisions.</p>
            <div className="skill-cloud"><span>Python</span><span>PyTorch</span><span>Computer Vision</span><span>Deep Learning</span><span>OpenCV</span><span>YOLO</span><span>Machine Learning</span><span>APIs</span></div>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="eyebrow">HAVE A PROJECT IN MIND? <span className="heading-line" /></div>
        <div className="contact-row"><h2>Let’s build something<br /><span>meaningful.</span></h2><div className="contact-actions"><a className="button button-dark" href="https://www.linkedin.com/in/evans-ogbeide-23495a265/" target="_blank" rel="noreferrer">Message me on LinkedIn <ArrowIcon /></a><p>Connect with me online</p><div className="social-links"><a href="https://github.com/Evansowaifo" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a><a href="https://www.linkedin.com/in/evans-ogbeide-23495a265/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a></div></div></div>
      </section>

      <footer><a className="brand" href="#home"><span className="brand-mark">EO</span><span>Evans Ogbeide</span></a><span>Designed & built with purpose.</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Evans Ogbeide</small></footer>
    </main>
  );
}