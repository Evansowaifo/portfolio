"use client";

import { useRef, useState } from "react";
import "./surveillance.css";

const shots = [
  ["290", "Re-identification embeddings with OSNet"],
  ["292", "Quality checks on each person crop"],
  ["291", "Identity gallery settings and logging"],
];
const now = [
  ["Track", "Follows several people at once, giving each one an ID."],
  ["Check", "Rejects poor views: too small, cut off, or overlapped by another person."],
  ["Re-identify", "Compares appearance with OSNet so a returning person can keep the same ID."],
];
const next = ["Restricted-area intrusion detection", "Abandoned-object detection", "Suspicious activity alerts"];

export default function Surveillance() {
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="sv" id="surveillance" aria-labelledby="sv-title">
      <div className="sv-inner">
        <span className="sv-status">In development</span>
        <h2 id="sv-title">Intelligent Video Surveillance</h2>
        <p>A system that watches video, keeps track of people and will raise alerts when something needs attention.</p>
        <h3>Built so far</h3>
        <ol>{now.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}</ol>
        <h3>Coming next</h3>
        <ul>{next.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>From the code</h3>
        <div className="sv-shots">
          {shots.map(([file, alt]) => (
            <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
              <img src={`/projects/surveillance/${file}.png`} alt="" /><span>{alt}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`/projects/surveillance/${shot[0]}.png`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
