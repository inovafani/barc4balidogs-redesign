"use client";

import { animate, stagger } from "animejs";
import { AnimatePresence, motion, useInView } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { presetFreq, type Freq } from "@/lib/freq";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Link to the donate section that also presets one-time / monthly, from any page. */
export function FreqLink({ freq, className, children, onClick }: { freq: Freq; className?: string; children: ReactNode; onClick?: () => void }) {
  const onHome = usePathname() === "/";
  return <Link href={onHome ? "#donate" : "/#donate"} className={className} onClick={() => { presetFreq(freq); onClick?.(); }}>{children}</Link>;
}

/** CTA's yellow sun: anime.js breathing loop. */
export function Sun() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const a = animate(ref.current!, { scale: [1, 1.12], rotate: [0, 18], duration: 3200, loop: true, alternate: true, ease: "inOutSine" });
    return () => { a.revert(); };
  }, []);
  return <div ref={ref} className="sun" aria-hidden />;
}

/** anime.js count-up that starts when the number scrolls into view. */
export function CountUp({ value, suffix = "+" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const fmt = (n: number) => Math.round(n).toLocaleString("en-US") + suffix;

  useEffect(() => {
    if (!reduced()) ref.current!.textContent = fmt(0);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!inView || reduced()) return;
    const o = { v: 0 };
    const a = animate(o, { v: value, duration: 1800, ease: "outQuart", onUpdate: () => (ref.current!.textContent = fmt(o.v)) });
    const el = ref.current!;
    return () => { a.pause(); el.textContent = fmt(value); };
  }, [inView, value]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{fmt(value)}</span>;
}

/** "BARC" spelled out: letter tiles pop in one by one (anime.js). */
export function Acronym({ words }: { words: [string, string][] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const tiles = ref.current!.querySelectorAll<HTMLElement>(".tile-l");
    if (reduced()) { tiles.forEach((t) => (t.style.opacity = "1")); return; }
    const a = animate(tiles, {
      opacity: [0, 1],
      scale: [0.3, 1],
      rotate: [-90, 0], // resting tilt comes from the CSS `rotate` property
      delay: stagger(130, { start: 200 }),
      duration: 900,
      ease: "outElastic(1, .6)",
    });
    return () => { a.revert(); };
  }, []);
  return (
    <h1 ref={ref} className="acronym" aria-label={words.map(([l, w]) => l + w).join(" ")}>
      {words.map(([l, rest], i) => (
        <span key={l + rest} aria-hidden="true"><b className={`tile-l t${i}`}>{l}</b>{rest}</span>
      ))}
    </h1>
  );
}

/** Labelled progress bar that fills when scrolled into view. */
export function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div className="progress">
      <div className="progress-top"><span>{label}</span><b><CountUp value={value} suffix="%" /></b></div>
      <div className="progress-track" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <motion.i initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.2, 0, 0, 1] }} />
      </div>
    </div>
  );
}

/** Crossfading Ken Burns photo slideshow, children float on top (like the original page headers). */
export function Slideshow({ images, className, children }: { images: string[]; className: string; children?: ReactNode }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => (x + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div className={className}>
      <AnimatePresence initial={false}>
        <motion.img
          key={n}
          src={images[n]}
          alt=""
          className="slide"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.12 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.8 }, scale: { duration: 6, ease: "linear" } }}
        />
      </AnimatePresence>
      {children}
    </div>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <form className="news" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input type="email" required placeholder="Email address" aria-label="Email address" autoComplete="email" />
      <button type="submit">{done ? "Subscribed" : "Subscribe"}</button>
    </form>
  );
}
