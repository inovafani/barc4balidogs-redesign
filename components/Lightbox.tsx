"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Chevron, Close } from "./icons";
import { Overlay } from "./motion";

type Shot = { name: string; src: string; full?: string };

/** Full-screen photo viewer: arrows, keyboard, swipe and a thumbnail strip. */
export default function Lightbox({ items, index, onChange, label }: { items: Shot[]; index: number | null; onChange: (i: number | null) => void; label: string }) {
  const N = items.length;
  const [dir, setDir] = useState(1);
  const open = index !== null;
  const go = (to: number, d: number) => { setDir(d); onChange(((to % N) + N) % N); };

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      setDir(d);
      onChange((((index + d) % N) + N) % N);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, N, onChange]);

  const i = index ?? 0;
  const g = items[i] ?? items[0];

  return (
    <Overlay open={open} onClose={() => onChange(null)} label={label} className="lightbox">
      <div className="lb-top">
        <div><span className="count">{i + 1} / {N}</span><span className="nm">{g.name}</span></div>
        <button className="close" onClick={() => onChange(null)} autoFocus><Close />Close</button>
      </div>
      <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
        <button className="arrow" aria-label="Previous" onClick={() => go(i - 1, -1)}><Chevron size={22} dir="left" /></button>
        <div className="lb-frame">
          <AnimatePresence initial={false} custom={dir}>
            <motion.img
              key={i}
              src={g.full ?? g.src}
              alt={g.name}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 60, scale: 0.96 }),
                center: { opacity: 1, x: 0, scale: 1 },
                exit: (d: number) => ({ opacity: 0, x: d * -60, scale: 0.96 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(i + 1, 1);
                else if (info.offset.x > 60) go(i - 1, -1);
              }}
            />
          </AnimatePresence>
        </div>
        <button className="arrow" aria-label="Next" onClick={() => go(i + 1, 1)}><Chevron size={22} dir="right" /></button>
      </div>
      <div className="thumbs">
        {items.map((t, k) => (
          <button key={t.src} aria-label={t.name} aria-current={k === index} onClick={() => go(k, k >= i ? 1 : -1)}>
            <img src={t.src} alt="" className="cover" />
          </button>
        ))}
      </div>
    </Overlay>
  );
}
