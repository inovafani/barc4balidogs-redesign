"use client";

import { animate } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { TIERS } from "@/lib/data";
import { clearPendingFreq, FREQ_EVENT as EVENT, pendingFreq, type Freq } from "@/lib/freq";
import { Arrow } from "./icons";
import { item, Reveal, Stagger } from "./motion";

export default function Donate({ title }: { title?: ReactNode }) {
  const [freq, setFreq] = useState<Freq>(() => pendingFreq ?? "monthly");
  const [tier, setTier] = useState(1);
  const [donated, setDonated] = useState(false);
  const [shown, setShown] = useState(TIERS[1].amt);
  const shownRef = useRef(shown);
  const t = TIERS[tier];
  const per = freq === "monthly" ? " / month" : "";

  useEffect(() => {
    clearPendingFreq();
    const on = (e: Event) => { setFreq((e as CustomEvent<Freq>).detail); setDonated(false); clearPendingFreq(); };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  // anime.js: roll the button amount from the old tier to the new one
  useEffect(() => {
    const o = { v: shownRef.current };
    const a = animate(o, {
      v: t.amt,
      duration: 600,
      ease: "outQuart",
      onUpdate: () => { shownRef.current = Math.round(o.v); setShown(shownRef.current); },
    });
    return () => { a.pause(); };
  }, [t.amt]);

  const pickFreq = (f: Freq) => { setFreq(f); setDonated(false); };

  return (
    <section id="donate" className="section" data-screen-label="04 Donate">
      <Reveal className="donate">
        <div className="donate-top">
          <h2 className="h2">{title ?? <>See what your donation <span className="yellow">achieves</span></>}</h2>
          <div role="tablist" aria-label="Donation frequency" className="seg">
            {(["once", "monthly"] as const).map((f) => (
              <button key={f} role="tab" aria-selected={freq === f} onClick={() => pickFreq(f)}>
                {freq === f && <motion.i layoutId="freq-thumb" className="thumb" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span>{f === "once" ? "One-time" : "Monthly"}</span>
              </button>
            ))}
          </div>
        </div>

        <Stagger className="tiers">
          {TIERS.map((x, i) => (
            <motion.button
              key={x.amt}
              variants={item}
              className="tier"
              aria-pressed={i === tier}
              onClick={() => { setTier(i); setDonated(false); }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="ico"><img src={x.icon} alt="" /></div>
                <span className="radio">
                  <AnimatePresence>{i === tier && <motion.i initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} />}</AnimatePresence>
                </span>
              </div>
              <div className="amt">${x.amt}</div>
              <div className="t">{x.title}</div>
              <div className="d">{x.desc}</div>
            </motion.button>
          ))}
        </Stagger>

        <div className="donate-foot">
          <AnimatePresence mode="wait">
            <motion.p key={`${freq}-${tier}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
              {freq === "monthly" ? "Every month" : "One-time"}: {t.desc}
            </motion.p>
          </AnimatePresence>
          <motion.button className="btn btn-red" onClick={() => setDonated(true)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            Donate ${shown}{per} <Arrow />
          </motion.button>
        </div>
        <AnimatePresence>
          {donated && (
            <motion.div className="donate-note" role="status" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              Prototype: this opens the GiveWP checkout with ${t.amt}{per} pre-selected.
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  );
}
