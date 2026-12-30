"use client";

import { useMemo, useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPhone } from "react-icons/fa6";
import Lyrimod from "./lyrimod";
import InquiryBot from "./inquiry-bot";
import FrostGuard from "./frostguard";
import Bda from "./bda";
import VisualRecord from "./visual-record";
import FakeNews from "./fake-news";
import Cbt from "./cbt";
import Movies from "./movies";
import Military from "./military";
import Surveillance from "./surveillance";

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
    mediaType: "image",
    mediaFile: "/projects/bda/overview.jpg",
    demo: "#bda",
    live: "https://the-bda.onrender.com/"
  },
  {
    name: "FrostGuard",
    category: "Computer Vision · Deep Learning",
    status: "Completed",
    description: "An image-content classifier that separates safe, suggestive and not-safe-for-work content to support content moderation.",
    technologies: ["Python", "EfficientNetV2-S", "Computer Vision"],
    accent: "cyan",
    mediaType: "image",
    mediaFile: "/projects/frostguard/image-verdict.png",
    demo: "#frostguard",
    live: "https://huggingface.co/spaces/evansowaifo/sfw_kiba?not-for-all-audiences=true"
  },
  {
    name: "GlobalTech CBT",
    category: "Software Development",
    status: "Completed",
    description: "A computer-based testing platform built for an institute to support online examinations.",
    technologies: ["FastAPI", "MySQL", "JWT", "Assessment Systems"],
    accent: "orange",
    mediaType: "image",
    mediaFile: "/projects/cbt/03.jpg",
    demo: "#cbt",
    live: "https://eloquent-nature-production-402f.up.railway.app/"
  },
  {
    name: "Visual Record",
    category: "Computer Vision · Deep Learning",
    status: "Completed",
    description: "A face detection and recognition system developed for organizational identity and visual-record workflows.",
    technologies: ["Python", "Deep Learning", "Face Recognition", "OpenCV"],
    accent: "pink",
    mediaType: "image",
    mediaFile: "/projects/visual-record/recognised.jpg",
    demo: "#visual-record",
    live: "https://github.com/Evansowaifo/visual-record"
  },
  {
    name: "Fake News Detector",
    category: "Machine Learning · NLP",
    status: "Completed",
    description: "A machine learning model that predicts whether a news headline is likely to be fake, supported by application code to make the model usable in a working app.",
    technologies: ["Python", "TensorFlow", "NLP", "FastAPI"],
    accent: "green",
    mediaType: "image",
    mediaFile: "/projects/fake-news/193.png",
    demo: "#fake-news",
    live: "https://github.com/Evansowaifo/cybersecurity-fake-news-header/"
  },
  {
    name: "GlobalTech Inquiry Bot",
    category: "Machine Learning · NLP",
    status: "Completed",
    description: "A chat assistant that answers questions about GlobalTech’s courses, fees and services from its own knowledge base.",
    technologies: ["Python", "RAG", "FAISS", "Sentence Transformers", "Streamlit"],
    accent: "violet",
    mediaType: "image",
    mediaFile: "/projects/inquiry-bot/start.png",
    demo: "#inquiry-bot",
    live: "https://globaltech-inquiry-chatbot-by-evans.streamlit.app/"
  },
  {
    name: "Movie Recommendation",
    category: "Machine Learning",
    status: "Completed",
    description: "A movie recommendation project using association-rule learning to discover patterns and suggest relevant films.",
    technologies: ["Python", "Apriori", "Streamlit", "Recommender Systems"],
    accent: "yellow",
    mediaType: "image",
    mediaFile: "/projects/movies/picks.png",
    demo: "#movies",
    live: "https://github.com/Evansowaifo/recommendation"
  },
  {
    name: "Military Detection & Monitoring",
    category: "Computer Vision · Intelligent Systems",
    status: "In progress",
    description: "A detection and monitoring system in development. It already detects, names and tracks objects; intrusion and unauthorised-entry alerts are next.",
    technologies: ["Python", "Deep Learning", "YOLO", "CLIP", "ByteTrack"],
    accent: "slate",
    mediaType: "image",
    mediaFile: "/projects/military/leopard.jpg",
    demo: "#military"
  },
  {
    name: "Intelligent Video Surveillance",
    category: "Computer Vision · Intelligent Surveillance",
    status: "In progress",
    description: "A surveillance system in development. It tracks and re-identifies people; intrusion, abandoned-object and suspicious-activity alerts are next.",
    technologies: ["Python", "YOLO", "OSNet", "Object Tracking"],
    accent: "indigo",
    mediaType: "image",
    mediaFile: "/projects/surveillance/290.png",
    demo: "#surveillance"
  }
];

const filters = ["All", "Computer Vision", "Machine Learning", "Software Development", "In progress"];
const nav = [["About", "#about"], ["Projects", "#projects"], ["Contact", "#contact"]];
const tools = ["Python", "PyTorch", "YOLO", "OpenCV", "TensorFlow"];
const skills = [
  ["👁️", "Computer Vision", ["YOLO", "OpenCV", "Face Recognition", "OSNet", "ByteTrack", "CLIP"]],
  ["🧠", "Machine Learning", ["PyTorch", "TensorFlow", "EfficientNetV2-S", "FaceNet", "Apriori"]],
  ["💬", "Language and Audio", ["NLP", "NLTK", "Sentiment Analysis", "Whisper"]],
  ["⚙️", "Apps and Data", ["Python", "FastAPI", "Streamlit", "MySQL", "JWT", "Playwright"]],
] as const;
// Shown on the contact card.
const phone: string = "+234 905 143 4437";
const contacts = [
  { label: "Email", value: "evansowaifo@gmail.com", href: "mailto:evansowaifo@gmail.com", Icon: FaEnvelope },
  { label: "LinkedIn", value: "Evans Ogbeide", href: "https://www.linkedin.com/in/evans-ogbeide-23495a265/", Icon: FaLinkedinIn },
  { label: "GitHub", value: "Evansowaifo", href: "https://github.com/Evansowaifo", Icon: FaGithub },
  ...(phone ? [{ label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}`, Icon: FaPhone }] : []),
];
const studies: Record<string, () => JSX.Element> = {
  "#lyrimod": Lyrimod, "#frostguard": FrostGuard, "#bda": Bda, "#visual-record": VisualRecord, "#fake-news": FakeNews,
  "#cbt": Cbt, "#inquiry-bot": InquiryBot, "#movies": Movies, "#military": Military, "#surveillance": Surveillance,
};
export default function Home() {
  const [active, setActive] = useState("");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [study, setStudy] = useState<string | null>(null);
  const Study = study ? studies[study] : null;

  const scrollTo = (id: string) => setTimeout(() => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" }), 60);
  const open = (id?: string) => { if (id) { setStudy(id); scrollTo(id); } };
  const close = () => { setStudy(null); scrollTo("#projects"); };

  const visible = useMemo(() => projects.filter((p) =>
    (filter === "All" || (filter === "In progress" ? p.status === filter : p.category.includes(filter))) &&
    `${p.name} ${p.category} ${p.description} ${p.technologies.join(" ")}`.toLowerCase().includes(query.toLowerCase())
  ), [filter, query]);
  const card = (p: Project) => (
    <article className="card" key={p.name}>
      <div className="art">
        {p.name === "Intelligent Video Surveillance" ? (
          <div className="cam">
            <img src="/ui/camera.png" alt="" />
            <ul><li>Person tracking</li><li>Re-identification</li><li>Restricted zones (soon)</li><li>Alerts (soon)</li></ul>
          </div>
        ) : <img src={p.mediaFile} alt={`${p.name} preview`} />}
        <span className="badge">{p.category.split(" · ").pop()}</span>
      </div>
      <div className="body">
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <div className="tags">{p.technologies.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="actions">
          <button className="case" onClick={() => open(p.demo)}>See Case Study</button>
          {p.live && <a className="try" href={p.live} target="_blank" rel="noreferrer">{p.live.includes("github.com") ? "View Code" : "Try App"} ↗</a>}
        </div>
      </div>
    </article>
  );

  return (
    <main className="app">
      <header className="nav">
        <a className="brand" href="#home"><b>EO</b>Evans Ogbeide</a>
        <nav aria-label="Main">{nav.map(([label, id]) => <a key={id} href={id} className={active === id ? "on" : ""} onClick={() => setActive(id)}>{label}</a>)}</nav>
        <img src="/kiba_pic.jpg" alt="Kiba" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", marginLeft: "auto" }} />
      </header>

      <section className="hero" id="home">
        <div className="intro">
          <span className="pill"><i />ML Engineer • CV Engineer</span>
          <h1>Hi, I’m<em>Evans Ogbeide</em></h1>
          <p>I build intelligent solutions with Python, Computer Vision and Machine Learning.</p>
          <div className="cta"><a className="ghost" href="/resume.pdf" download>⤓ Download Resume</a></div>
          <div className="tools">{tools.map((t) => <span key={t}><img src={`/ui/${t.toLowerCase()}.png`} alt="" />{t}</span>)}</div>
        </div>
        <img className="me" src="/ui/evans.png" alt="Evans Ogbeide" />
        <ul className="facts">
          <li><span>💼</span><b>3+ Years</b>Teaching &amp; Building</li>
          <li><span>▦</span><b>5+ Projects</b>Completed</li>
          <li><span>🎓</span><b>B.Sc. Computer</b>Science</li>
          <li><span>📜</span><b>2 Certifications</b>ML/AI, Python &amp; Data Science · GlobalTech</li>
        </ul>
      </section>

      <div className="split">
        <section id="about">
          <span className="label">👤 ABOUT ME</span>
          <h2>Curiosity into<em>working solutions.</em></h2>
          <p>I work across Python, machine learning and computer vision, with an interest in turning models into useful applications. I enjoy building systems that can interpret data, recognize patterns and support better decisions.</p>
        </section>
        <section id="skills">
          <span className="label">⚡ SKILLS</span>
          <div className="bento">
            {skills.map(([icon, title, items]) => (
              <div className="tile" key={title}>
                <h3><i>{icon}</i>{title}</h3>
                <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="wrap" id="projects">
        <span className="label">▦ ALL PROJECTS</span>
        <div className="row">
          <div className="filters">{filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a project..." aria-label="Search projects" />
        </div>
        <div className="three">{visible.map(card)}</div>
        {visible.length === 0 && <p>No projects match that search.</p>}
      </section>

      {Study && (
        <div className="study">
          <Study />
          <button className="solid" onClick={close}>Close case study</button>
        </div>
      )}

      <section className="contact" id="contact">
        <h2>Let’s build something together.</h2>
        <p>Pick whichever way suits you.</p>
        <div className="reach">
          {contacts.map(({ label, value, href, Icon }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <i><Icon /></i><b>{label}</b><span>{value}</span>
            </a>
          ))}
        </div>
      </section>
      <footer>© {new Date().getFullYear()} Evans Ogbeide</footer>
    </main>
  );
}
