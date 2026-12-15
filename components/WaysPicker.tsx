"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { HELP_PATHS } from "@/lib/data";
import { FreqLink } from "./bits";
import { Arrow } from "./icons";

/** "Which helper are you?" — pick a situation, get the matching way to help. */
export default function WaysPicker() {
  const [k, setK] = useState(0);
  const p = HELP_PATHS[k];

  return (
    <div className="picker">
      <div role="tablist" aria-label="Which helper are you?" className="picker-asks">
        {HELP_PATHS.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === k} onClick={() => setK(i)}>
            {i === k && <motion.i layoutId="ask-thumb" className="thumb" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span><small>0{i + 1}</small>{x.ask}</span>
          </button>
        ))}
      </div>

      <div className="picker-panel" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.key}
            className="picker-card"
            initial={{ opacity: 0, y: 24, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -16, rotate: 1 }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          >
            <div className="picker-img">
              <motion.img src={p.img} alt="" className="cover" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }} />
            </div>
            <div className="picker-copy">
              <span className="pill-tag">Perfect for you</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.cta.sponsor ? (
                <FreqLink freq="monthly" className="btn btn-red">{p.cta.label} <Arrow /></FreqLink>
              ) : p.cta.href!.startsWith("/") ? (
                <Link href={p.cta.href!} className="btn btn-red">{p.cta.label} <Arrow /></Link>
              ) : (
                <a href={p.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-red">{p.cta.label} <Arrow /></a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
