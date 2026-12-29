"use client";

import { useRef, useState } from "react";
import "./movies.css";

const screens = [["home", "Start screen"], ["search", "Search for a movie"], ["picks", "Your recommendations"]];
const insights = [["how", "From ratings to picks"], ["pairs", "Strongest movie pairs"], ["network", "Movie connections"], ["example", "Example: Star Wars"]];

const steps = [
  ["Learn", "Apriori finds movies that are often liked together in 4 and 5 star ratings."],
  ["Choose", "You search for a movie you enjoyed."],
  ["Match", "The app finds the rules containing that movie and sorts them by lift."],
  ["Recommend", "You get up to four movies to watch next."],
];

export default function Movies() {
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const grid = (items: string[][], className: string) => (
    <div className={className}>
      {items.map(([file, alt]) => (
        <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
          <img src={`/projects/movies/${file}.png`} alt="" /><span>{alt}</span>
        </button>
      ))}
    </div>
  );

  return (
    <section className="mv" id="movies" aria-labelledby="mv-title">
      <div className="mv-inner">
        <h2 id="mv-title">CineMatch</h2>
        <p>A movie recommender: tell it one film you enjoyed and it suggests what to watch next.</p>
        <a className="mv-code" href="https://github.com/Evansowaifo/recommendation" target="_blank" rel="noreferrer">View on GitHub</a>
        <ol>
          {steps.map(([title, text]) => <li key={title}><b>{title}</b>{text}</li>)}
        </ol>
        {grid(screens, "mv-screens")}
        {grid(insights, "mv-insights")}
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`/projects/movies/${shot[0]}.png`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
