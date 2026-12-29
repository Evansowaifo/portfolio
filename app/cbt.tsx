"use client";

import { useRef, useState } from "react";
import "./cbt.css";

const shots = [
  ["01", "Student login"],
  ["02", "Choosing subjects"],
  ["03", "The timed exam"],
  ["05", "Result and grade"],
  ["06", "Admin dashboard"],
  ["11", "Results and exports"],
];

const steps = [
  ["Sign in", "Students and admins get role-based access, with bcrypt password hashing and signed tokens."],
  ["Choose", "Students pick three subjects. English is added automatically."],
  ["Sit the exam", "Random questions, a two-hour limit and every answer saved as it is chosen. Correct answers stay on the server."],
  ["Get results", "Scores and grades per subject, with a PDF result slip."],
  ["Manage", "Admins import students and questions, review activity and export results to Excel or PDF."],
];

export default function Cbt() {
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="cbt" id="cbt" aria-labelledby="cbt-title">
      <div className="cbt-inner">
        <h2 id="cbt-title">GlobalTech CBT</h2>
        <p>A computer-based testing platform for running timed practice exams, built with FastAPI and MySQL.</p>
        <a className="cbt-open" href="https://eloquent-nature-production-402f.up.railway.app/" target="_blank" rel="noreferrer">Open the app</a>
        <ol>
          {steps.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
        </ol>
        <div className="cbt-shots">
          {shots.map(([file, alt]) => (
            <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
              <img src={`/projects/cbt/${file}.jpg`} alt="" /><span>{alt}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`/projects/cbt/${shot[0]}.jpg`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
