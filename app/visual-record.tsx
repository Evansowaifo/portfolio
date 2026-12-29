"use client";

import { useState } from "react";
import "./visual-record.css";

const features = [
  ["Detection", "A YOLOv8 model fine-tuned on a face dataset finds the faces in each frame."],
  ["Embeddings", "FaceNet turns every face into a numeric signature."],
  ["Matching", "Cosine similarity compares it with enrolled faces. Weak matches stay “Unknown”."],
  ["Multi-face", "Several people are identified in the same frame, with face tracking."],
  ["Liveness", "An anti-spoofing check guards against faked faces."],
  ["Attendance", "Each recognised staff member is logged with the day, date and time."],
];

export default function VisualRecord() {
  const [view, setView] = useState<"recognised" | "input">("recognised");

  return (
    <section className="vr" id="visual-record" aria-labelledby="vr-title">
      <div className="vr-inner">
        <h2 id="vr-title">Visual Record</h2>
        <p>Advanced face recognition and identity verification, built for staff attendance.</p>
        <div className="vr-switch" role="group" aria-label="Choose image">
          <button aria-pressed={view === "input"} onClick={() => setView("input")}>Camera image</button>
          <button aria-pressed={view === "recognised"} onClick={() => setView("recognised")}>Recognised</button>
        </div>
        <img src={`/projects/visual-record/${view}.jpg`} alt={view === "input" ? "Four people standing together" : "The same four people with face boxes: three named with match scores, one marked Unknown"} />
        <ul>
          {features.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
        </ul>
        <a className="vr-code" href="https://github.com/Evansowaifo/visual-record" target="_blank" rel="noreferrer">View on GitHub</a>
      </div>
    </section>
  );
}
