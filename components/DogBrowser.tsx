"use client";

import { animate } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { DOGS } from "@/lib/data";
import { useFavs } from "@/lib/favs";
import DogCard from "./DogCard";

export default function DogBrowser() {
  const [q, setQ] = useState("");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const favs = useFavs();
  const router = useRouter();
  const dice = useRef<SVGSVGElement>(null);

  const needle = q.trim().toLowerCase();
  const list = DOGS.filter(
    (d) => (!onlyFavs || favs.includes(d.slug)) && (!needle || `${d.name} ${d.note}`.toLowerCase().includes(needle)),
  );

  // anime.js: roll the dice, then open a random pup
  const surprise = () => {
    const pick = DOGS[Math.floor(Math.random() * DOGS.length)];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return router.push(`/dogs/${pick.slug}`);
    animate(dice.current!, { rotate: [0, 720], scale: [1, 1.3, 1], duration: 700, ease: "outBack", onComplete: () => router.push(`/dogs/${pick.slug}`) });
  };

  return (
    <>
      <div className="browser-bar">
        <label className="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name…" aria-label="Search dogs by name" />
        </label>
        <div role="tablist" aria-label="Filter dogs" className="chips">
          {[["All dogs", false, DOGS.length], ["♥ Favourites", true, favs.length]].map(([label, val, n]) => (
            <button key={String(label)} role="tab" aria-selected={onlyFavs === val} onClick={() => setOnlyFavs(val as boolean)}>
              {onlyFavs === val && <motion.i layoutId="chip-thumb" className="thumb" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span>{label} <small>{n}</small></span>
            </button>
          ))}
        </div>
        <button className="btn btn-red surprise" onClick={surprise} aria-label="Surprise me">
          <svg ref={dice} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" /><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" /><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></svg>
          <span className="lbl">Surprise me</span>
        </button>
      </div>

      <motion.div layout className="dogs-grid">
        <AnimatePresence mode="popLayout">
          {list.map((d, i) => (
            <DogCard
              key={d.slug}
              dog={d}
              i={i}
              layout
              variants={undefined}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, delay: Math.min(i, 12) * 0.03 } }}
              exit={{ opacity: 0, scale: 0.9 }}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {list.length === 0 && (
          <motion.div className="empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <b>{onlyFavs && !needle ? "No favourites yet" : "No pups found"}</b>
            <p>{onlyFavs && !needle ? "Tap the heart on any dog to save them here." : "Try another name, or let us pick one for you."}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
