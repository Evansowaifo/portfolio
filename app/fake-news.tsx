"use client";

import { useRef, useState } from "react";
import "./fake-news.css";

// [file, caption], in the order a user sees them
const shots = [
  ["192", "Enter the websites to scan"],
  ["193", "Report across all sites"],
  ["194", "Headlines predicted as real"],
  ["195", "Headlines predicted as fake"],
];

const steps = [
  ["Collect", "Scrapes headlines with RSS feeds, HTTPX and a Playwright fallback."],
  ["Filter", "Keeps cybersecurity headlines and cleans the text with NLTK."],
  ["Classify", "A model built and trained from scratch in Keras labels each one Real or Fake."],
  ["Report", "A FastAPI REST service returns labels and scores to the web page."],
];

export default function FakeNews() {
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className="fn" id="fake-news" aria-labelledby="fn-title">
      <div className="fn-inner">
        <h2 id="fn-title">Fake News Detector</h2>
        <p>Checks cybersecurity headlines from the websites you choose and flags the ones that look fake.</p>
        <a className="fn-code" href="https://github.com/Evansowaifo/cybersecurity-fake-news-header/" target="_blank" rel="noreferrer">View on GitHub</a>
        <ol>
          {steps.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
        </ol>
        <div className="fn-shots">
          {shots.map(([file, alt]) => (
            <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
              <img src={`/projects/fake-news/${file}.png`} alt="" /><span>{alt}</span>
            </button>
          ))}
        </div>
        <small>Labels are model predictions, not fact-checks of the publishers shown.</small>
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`/projects/fake-news/${shot[0]}.png`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
