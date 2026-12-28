"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

/** College photographs that change with a slow cross-fade. Visitors can pause them or choose one. */
export function HeroPhotos({ photos }: { photos: { name: string; photo: ReactNode }[] }) {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setNow((n) => (n + 1) % photos.length), 6500);
    return () => clearTimeout(timer);
  }, [playing, now, photos.length]);
  return (
    <>
      <div className="hero-photos">{photos.map((p, i) => <div key={p.name} data-now={i === now || undefined} aria-hidden={i !== now}>{p.photo}</div>)}</div>
      <div className="hero-control">
        {photos.map((p, i) => <button key={p.name} type="button" aria-label={`Show photo: ${p.name}`} aria-pressed={i === now} onClick={() => { setNow(i); setPlaying(false); }}><i /></button>)}
        <button type="button" className="hero-pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={16} /></button>
      </div>
    </>
  );
}
