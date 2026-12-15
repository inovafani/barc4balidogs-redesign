"use client";

import { animate, stagger } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HERO, STATS, VIDEO } from "@/lib/data";
import { Arrow, Close, Paw } from "./icons";
import { Overlay, Pop } from "./motion";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US") + "+";
const W = ({ children }: { children: React.ReactNode }) => <span className="w">{children}</span>;

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [video, setVideo] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO.length), 5000);
    return () => clearInterval(t);
  }, []);

  // anime.js: word-by-word headline, counting stats
  useEffect(() => {
    const words = titleRef.current!.querySelectorAll<HTMLElement>(".w");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    const nums = statsRef.current!.querySelectorAll("b");
    const anims = [
      animate(words, {
        opacity: 1,
        y: ["0.55em", "0em"],
        rotate: [4, 0],
        duration: 1000,
        delay: stagger(75, { start: 150 }),
        ease: "outExpo",
      }),
      ...STATS.map((s, i) => {
        const o = { v: 0 };
        return animate(o, {
          v: s.value,
          duration: 2000,
          delay: 700 + i * 140,
          ease: "outQuart",
          onUpdate: () => (nums[i].textContent = fmt(o.v)),
        });
      }),
    ];
    return () => anims.forEach((a) => a.revert()); // revert, not pause: StrictMode re-runs this effect
  }, []);

  return (
    <section className="hero" data-screen-label="01 Hero">
      <div className="hero-card">
        <svg className="hero-trail" viewBox="0 0 1340 700" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M-20 560 C 140 470, 260 700, 420 620 S 700 520, 820 640 S 1100 700, 1360 470" stroke="#163B33" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" opacity=".55" />
        </svg>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 ref={titleRef} className="hero-title">
              <W>Give</W>{" "}
              <span className="red"><W>Bali&apos;s</W> <W>street</W> <W>dogs</W></span>{" "}
              <W>a</W> <W><span className="hl">second</span></W> <W>chance</W>
            </h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>
              BARC rescues, rehabilitates and protects abandoned and injured dogs across Bali, giving them a second chance at life, love and safety.
            </motion.p>
            <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.6 }}>
              <a href="#donate" className="btn btn-red">Donate now <Arrow /></a>
              <a href="#dogs" className="btn btn-outline">Meet the dogs</a>
            </motion.div>
          </div>

          <div className="hero-media">
            <motion.div className="hero-blob" initial={{ scale: 0.6, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 6, opacity: 1 }} transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.2 }} />
            <motion.div className="hero-photo" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 110, damping: 18, delay: 0.35 }}>
              <AnimatePresence initial={false}>
                <motion.img
                  key={slide}
                  src={HERO[slide]}
                  alt="BARC rescue dog"
                  className="cover"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ opacity: { duration: 0.9, ease: [0.2, 0, 0, 1] }, scale: { duration: 6, ease: "linear" } }}
                />
              </AnimatePresence>
            </motion.div>

            <motion.button className="watch" onClick={() => setVideo(true)} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <span><svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg></span>Watch our story
            </motion.button>
            <div className="paw a" aria-hidden><Paw /></div>
            <div className="paw b" aria-hidden><Paw size={26} /></div>

            <motion.div ref={statsRef} className="stats" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              {STATS.map((s) => <div key={s.label}><b>{fmt(s.value)}</b><span>{s.label}</span></div>)}
            </motion.div>
          </div>
        </div>
      </div>

      <Overlay open={video} onClose={() => setVideo(false)} label="BARC video" className="video-modal">
        <Pop className="video-box">
          <button className="close" onClick={() => setVideo(false)} autoFocus><Close />Close</button>
          <div className="frame"><iframe src={VIDEO} title="BARC video" allow="autoplay; encrypted-media" allowFullScreen /></div>
        </Pop>
      </Overlay>
    </section>
  );
}
