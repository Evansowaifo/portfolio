"use client";

import { useRef, useState } from "react";
import "./frostguard.css";

const base = "/projects/frostguard";

const shots = [
  ["image-verdict", "Image result with confidence for each class"],
  ["video-verdict", "Video result, counted frame by frame"],
  ["timeline", "Timeline of flagged moments"],
  ["batch", "Batch scan of several videos"],
];

// Real probabilities from three scans in the app.
const scans = [
  { name: "Scan A", sfw: 96.8, suggestive: 0.9, nsfw: 2.3 },
  { name: "Scan B", sfw: 48, suggestive: 44.3, nsfw: 7.7 },
  { name: "Scan C", sfw: 11.6, suggestive: 9.5, nsfw: 78.9 },
];
type Scan = (typeof scans)[number];

// Same order of checks as decide() in the app.
function decide(s: Scan, threshold: number) {
  if (s.nsfw >= threshold) return ["NSFW", "#ff6b81"];
  if (s.suggestive >= threshold) return ["Suggestive", "#ffc46b"];
  if (s.sfw >= s.suggestive && s.sfw >= s.nsfw) return ["Safe", "#5eead4"];
  return ["Needs review", "#59b8ff"];
}

export default function FrostGuard() {
  const [threshold, setThreshold] = useState(80);
  const [scan, setScan] = useState(scans[2]);
  const [shot, setShot] = useState<string[] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [verdict, tone] = decide(scan, threshold);

  return (
    <section className="frost" id="frostguard" aria-labelledby="frost-title">
      <div className="frost-inner">
        <h2 id="frost-title">FrostGuard</h2>
        <p className="frost-lead">Content moderation for images and video. FrostGuard sorts each upload into safe, suggestive or NSFW, and shows where in a video the problem is.</p>

        <video src={`${base}/demo.mp4`} poster={`${base}/poster.jpg`} controls muted playsInline preload="metadata" aria-label="Batch scan demo, no sound, previews hidden" />
        <small>A batch scan in progress. Previews of people are hidden to protect their privacy.</small>

        <div className="frost-lab">
          <div>
            <h3>Try the decision rule</h3>
            <p>Move the threshold and watch the same model scores lead to a different decision.</p>
            <div className="frost-scans" role="group" aria-label="Choose a scan">
              {scans.map((s) => <button key={s.name} aria-pressed={scan === s} onClick={() => setScan(s)}>{s.name}</button>)}
            </div>
            <label>Flag threshold: <b>{threshold}%</b>
              <input type="range" min={50} max={99} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
            </label>
          </div>
          <div>
            <p className="frost-verdict" style={{ color: tone }} aria-live="polite">{verdict}</p>
            {([["Safe", scan.sfw, "#5eead4"], ["Suggestive", scan.suggestive, "#ffc46b"], ["NSFW", scan.nsfw, "#ff6b81"]] as const).map(([label, value, color]) => (
              <div className="frost-bar" key={label}>
                <span>{label}</span><span>{value}%</span>
                <i><b style={{ width: `${value}%`, background: color }} /></i>
              </div>
            ))}
          </div>
        </div>

        <h3>How it works</h3>
        <ol className="frost-steps">
          <li><b>Upload</b>Up to 40 images or videos in one scan, with the option to skip a file or stop.</li>
          <li><b>Sample</b>Videos are cut into frames every 0.25 to 2 seconds, up to 240 per video.</li>
          <li><b>Classify</b>Each image or frame is resized, centre-cropped and scored by an EfficientNetV2-S network.</li>
          <li><b>Decide</b>NSFW or suggestive scores at or above the threshold are flagged. Unclear cases go to review.</li>
          <li><b>Report</b>Results come with a clickable timeline, flagged moments and a CSV download.</li>
        </ol>

        <div className="frost-shots">
          {shots.map(([file, alt]) => (
            <button key={file} onClick={() => { setShot([file, alt]); dialog.current?.showModal(); }}>
              <img src={`${base}/${file}.png`} alt="" loading="lazy" /><span>{alt}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="frost-dialog" onClick={() => dialog.current?.close()} aria-label={shot?.[1]}>
        {shot && <img src={`${base}/${shot[0]}.png`} alt={shot[1]} />}
        <button>Close</button>
      </dialog>
    </section>
  );
}
