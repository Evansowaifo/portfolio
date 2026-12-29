"use client";

import { useRef, useState } from "react";
import "./lyrimod.css";

const base = "/projects/lyrimod";
const versions = {
  mobile: {
    label: "Mobile app",
    note: "Play a song, open its emotional spectrum, and scan a batch of tracks.",
    shots: ["Scores across analysed songs", "Emotions in one lyric segment", "Batch scanner in progress", "Songs grouped by sentiment", "Music library"],
    ext: "jpg",
  },
  pc: {
    label: "PC web app",
    note: "Analyse a track in the browser and step through it segment by segment. Hosted on Hugging Face.",
    shots: ["Analysis dashboard", "Seven-emotion breakdown", "Music library"],
    ext: "png",
  },
};
type Version = keyof typeof versions;

const songs = [
  { title: "lovely", score: 1.47, level: "Negative" },
  { title: "Meet Me in the Hallway", score: 2.23, level: "Neu-Negative" },
  { title: "80’s Films", score: 3.14, level: "Neutral" },
  { title: "Different Breeds", score: 4.81, level: "Positive" },
];
const levels = [["Negative", 30], ["Neu-Negative", 20], ["Neutral", 20], ["Pos-Neutral", 20], ["Positive", 10]] as const;

export default function Lyrimod() {
  const [version, setVersion] = useState<Version>("mobile");
  const [song, setSong] = useState(songs[3]);
  const [shot, setShot] = useState<{ src: string; alt: string } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const v = versions[version];

  return (
    <section className="lm" id="lyrimod" aria-labelledby="lm-title">
      <div className="lm-inner">
        <div className="lm-head">
          <h2 id="lm-title">Lyrimod</h2>
          <div className="lm-intro">
            <p>I created this intelligent music player because people often listen to songs without knowing the words or understanding the emotions and messages behind the lyrics. What we repeatedly listen to can influence how we think, feel, and see the world. Yet, messages of sadness, anger, depression, and rage can easily go unnoticed when wrapped in sweet beats and vocals.</p>
            <p>The app analyzes the emotions behind songs and organizes music around those emotions, helping listeners become more aware of what they consume.</p>
          </div>
        </div>

        <div className="lm-switch" role="group" aria-label="Choose a version">
          {(Object.keys(versions) as Version[]).map((key) => (
            <button key={key} aria-pressed={version === key} onClick={() => setVersion(key)}>{versions[key].label}</button>
          ))}
        </div>

        <div className={`lm-stage ${version}`}>
          <video key={version} src={`${base}/${version}.mp4`} poster={`${base}/${version}-poster.jpg`} controls muted playsInline preload="metadata" aria-label={`${v.label} demo, no sound`} />
          <div className="lm-side">
            <p>{v.note}</p>
            <a className="lm-live" href="https://huggingface.co/spaces/evansowaifo/LRY-KIBA" target="_blank" rel="noreferrer">Try the PC web app on Hugging Face</a>
            <div className="lm-shots">
              {v.shots.map((alt, i) => {
                const src = `${base}/${version}-${i + 1}.${v.ext}`;
                return (
                  <button key={src} onClick={() => { setShot({ src, alt }); dialog.current?.showModal(); }}>
                    <img src={src} alt="" loading="lazy" /><span>{alt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lm-scale">
          <h3>One song, one place on the scale</h3>
          <div className="lm-songs" role="group" aria-label="Example songs">
            {songs.map((s) => <button key={s.title} aria-pressed={song === s} onClick={() => setSong(s)}>{s.title}</button>)}
          </div>
          <p className="lm-reading" aria-live="polite"><strong>{song.score.toFixed(2)}</strong> out of 5, {song.level}</p>
          <div className="lm-bar">
            {levels.map(([name, width]) => <i key={name} style={{ width: `${width}%` }} title={name} />)}
            <b style={{ left: `${song.score * 20}%` }} />
          </div>
          <div className="lm-ends"><span>Negative</span><span>Neutral</span><span>Positive</span></div>
          <small>Example scores from the app recordings. The five bands follow the PC app’s scoring rule.</small>
        </div>

        <dl className="lm-how">
          <div><dt>Find the words</dt><dd>The PC app looks for embedded or online lyrics, and uses Whisper to transcribe the audio if there are none.</dd></div>
          <div><dt>Read the emotion</dt><dd>A model rates up to eight segments for anger, disgust, fear, joy, neutral, sadness and surprise.</dd></div>
          <div><dt>Score the song</dt><dd>A custom, confidence-weighted rule turns each segment’s leading emotion into one of five sentiment levels.</dd></div>
        </dl>
      </div>

      <dialog ref={dialog} className="lm-dialog" onClick={() => dialog.current?.close()} aria-label={shot?.alt}>
        {shot && <img src={shot.src} alt={shot.alt} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
