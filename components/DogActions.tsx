"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { MODES, type Mode } from "@/lib/data";

/** Adopt / Sponsor / Visit request card on a dog's profile. */
export default function DogActions({ name }: { name: string }) {
  const [mode, setMode] = useState<Mode>("Adopt");
  const [sent, setSent] = useState(false);
  const m = MODES[mode];

  return (
    <div className="actions-card">
      <div role="tablist" aria-label={`Ways to help ${name}`} className="modes">
        {(Object.keys(MODES) as Mode[]).map((k) => (
          <button key={k} role="tab" aria-selected={k === mode} onClick={() => { setMode(k); setSent(false); }}>
            {k === mode && <motion.i layoutId="mode-thumb" className="thumb" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span>{k} {k === "Visit" ? "" : name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="sent" className="sent" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <b>Request received</b>
            <p>{m.thanks}</p>
            <button className="link-btn" onClick={() => setSent(false)}>Send another</button>
          </motion.div>
        ) : (
          <motion.form
            key={mode}
            className="dog-form"
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            <p>{m.text}</p>
            <label className="field">Your name<input required placeholder="Full name" autoComplete="name" /></label>
            <label className="field">Email<input required type="email" placeholder="you@email.com" autoComplete="email" /></label>
            <button type="submit" className="btn btn-red">{m.cta}</button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
