"use client";

import { useRef, useState } from "react";
import "./bda.css";

const shots = [
  ["overview", "The whole school at a glance"],
  ["students", "Searchable student register"],
  ["remind-dialog", "Ready-to-send parent reminder"],
  ["balance-by-class", "Balances by class"],
  ["fees-by-month", "Collections month by month"],
  ["mobile", "Works on any phone"],
];

const steps = [
  ["Register", "Add students one by one or import them from a CSV file."],
  ["Record", "Log each payment with its next due date. Balances update at once."],
  ["Track", "See who is overdue, and what each class owes and has paid."],
  ["Remind", "Send parents a prepared message by WhatsApp or SMS, or set an SMS schedule."],
];

export default function Bda() {
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="bda" id="bda" aria-labelledby="bda-title">
      <div className="bda-inner">
        <h2 id="bda-title">School Manager System</h2>
        <p>Every naira, every child, in one place. BDA tracks school fees, shows who still owes and helps the school remind parents.</p>
        <a className="bda-open" href="https://the-bda.onrender.com/" target="_blank" rel="noreferrer">Open the app</a>
        <ol>
          {steps.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
        </ol>
        <div className="bda-shots">
          {shots.map(([file, alt]) => (
            <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
              <img src={`/projects/bda/${file}.jpg`} alt={alt} />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`/projects/bda/${shot[0]}.jpg`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
