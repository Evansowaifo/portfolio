"use client";

import { useRef, useState } from "react";
import "./military.css";

// [file, category, is the model name correct?]
const shots: [string, string, boolean][] = [
  ["leopard", "Tank", true],
  ["soldier", "Person", true],
  ["helicopters", "Aircraft", false],
  ["tank1", "Tank", false],
  ["sherman", "Tank", false],
  ["vehicle1", "Vehicle", false],
  ["vehicle2", "Vehicle", false],
];

const now = [
  ["Detect", "A custom YOLO model finds aircraft, drones, people, ships, tanks and vehicles."],
  ["Name", "CLIP compares each detected object with a list of military types."],
  ["Track", "ByteTrack follows objects across video frames."],
];
const next = ["Weapon and suspicious-object detection", "Restricted-area intrusion alerts", "Alerts for unknown or unauthorised soldiers and aircraft", "More accurate model naming"];

export default function Military() {
  const [shot, setShot] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="ml" id="military" aria-labelledby="ml-title">
      <div className="ml-inner">
        <span className="ml-status">In progress</span>
        <h2 id="ml-title">Military Detection &amp; Monitoring</h2>
        <p>A computer vision system being built to spot and follow objects of interest in images and video.</p>
        <h3>Working now</h3>
        <ol>{now.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}</ol>
        <h3>In development</h3>
        <ul>{next.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>Current results</h3>
        <p>Finding the object works well on these samples. Naming the exact model is the part still being improved.</p>
        <div className="ml-shots">
          {shots.map(([file, category, named]) => (
            <button key={file} onClick={() => { setShot(file); dialog.current?.showModal(); }}>
              <img src={`/projects/military/${file}.jpg`} alt={`${category} detection`} />
              <span className={named ? "ok" : "miss"}>{category} found, model name {named ? "correct" : "wrong"}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label="Detection result">
        {shot && <img src={`/projects/military/${shot}.jpg`} alt="Detection result" />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
