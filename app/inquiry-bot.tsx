"use client";

import { useRef, useState } from "react";
import "./inquiry-bot.css";

const shots = [["start", "Asking about offers"], ["courses", "Listing course categories"], ["follow-up", "Follow-up questions"]];
const steps = [
  ["Ask", "A visitor types a question about courses, fees or services, or picks a suggested one."],
  ["Search", "all-MiniLM-L6-v2 and FAISS find the most relevant parts of GlobalTech’s knowledge base."],
  ["Answer", "GLM-4.7-Flash, running on Cloudflare, writes a reply from that information and streams it live."],
  ["Stay on track", "It is instructed not to guess details, to decline unrelated topics and to offer a phone contact."],
];

export default function InquiryBot() {
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="gt" id="inquiry-bot" aria-labelledby="gt-title">
      <div className="gt-inner">
        <h2 id="gt-title">GlobalTech Inquiry Bot</h2>
        <p>KIBA is a chat assistant that answers questions about GlobalTech’s courses and services, using retrieval-augmented generation (RAG).</p>
        <ol>{steps.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}</ol>
        <p>It also remembers recent messages for follow-ups, retries failed requests and limits how fast questions can be sent.</p>
        <div className="gt-shots">
          {shots.map(([file, alt]) => (
            <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
              <img src={`/projects/inquiry-bot/${file}.png`} alt="" /><span>{alt}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`/projects/inquiry-bot/${shot[0]}.png`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
