"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useId, useState } from "react";
import { CAMPAIGN_IMG, pct, TRUST, usd, VIDEO, type Campaign } from "@/lib/data";
import { Progress } from "./bits";
import { Arrow, Close, Heart } from "./icons";
import { Item, Overlay, Pop } from "./motion";
import ThemeIcon from "./ThemeIcon";

/** Photo inside the original's spinning "PLAY VIDEO" text ring; opens the campaign video. */
export function PlayRing() {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <motion.button className="playring" onClick={() => setOpen(true)} aria-label="Play video" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
        <img src={CAMPAIGN_IMG.blackstone} alt="" />
        <svg className="spin-text" viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id={id} d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" /></defs>
          <text><textPath href={`#${id}`} textLength="536" lengthAdjust="spacing">PLAY VIDEO · PLAY VIDEO · PLAY VIDEO · </textPath></text>
        </svg>
        <span className="dot"><svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg></span>
      </motion.button>
      <Overlay open={open} onClose={() => setOpen(false)} label="BARC video" className="video-modal">
        <Pop className="video-box">
          <button className="close" onClick={() => setOpen(false)} autoFocus><Close />Close</button>
          <div className="frame"><iframe src={VIDEO} title="BARC video" allow="autoplay; encrypted-media" allowFullScreen /></div>
        </Pop>
      </Overlay>
    </>
  );
}

/** "Why choose us" tabs from the original, as a sliding-pill switcher. */
export function TrustTabs() {
  const [k, setK] = useState(0);
  const t = TRUST[k];
  return (
    <div>
      <div role="tablist" aria-label="Why choose us" className="trust-tabs">
        {TRUST.map((x, i) => (
          <button key={x.tab} role="tab" aria-selected={i === k} onClick={() => setK(i)}>
            {i === k && <motion.i layoutId="trust-thumb" className="thumb" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span><span className="ico"><ThemeIcon name={x.icon} size={22} /></span>{x.tab}</span>
          </button>
        ))}
      </div>
      <div className="picker-panel" role="tabpanel" aria-label={t.title}>
        <AnimatePresence mode="wait">
          <motion.div
            key={t.tab}
            className="picker-card"
            initial={{ opacity: 0, y: 24, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -16, rotate: 1 }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          >
            <div className="picker-img">
              <motion.img src={t.img} alt="" className="cover" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 0.8 }} />
            </div>
            <div className="picker-copy">
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <ul className="checks one">{t.checks.map((c) => <li key={c}>{c}</li>)}</ul>
              <Link href="/about" className="btn btn-red">Explore more <Arrow /></Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}


/** Campaign card: photo with goal sticker, raised bar, donations, and a link to the campaign page. */
export function CampCard({ c }: { c: Campaign }) {
  const href = `/campaigns/${c.slug}`;
  return (
    <Item className="camp" whileHover={{ y: -6 }}>
      <Link href={href} className="camp-img" tabIndex={-1} aria-hidden>
        <img src={c.img} alt="" className="cover" />
        <span className="camp-goal">Goal {usd(c.goal)}</span>
      </Link>
      <div className="camp-body">
        <h3><Link href={href}>{c.title}</Link></h3>
        <Progress label={`Raised ${usd(c.raised)}`} value={pct(c.raised, c.goal)} />
        <div className="camp-foot">
          <span><Heart size={18} />{c.donations} donations</span>
          <Link href={`${href}#donate`} className="btn btn-red btn-sm">Donate now <Arrow /></Link>
        </div>
      </div>
    </Item>
  );
}
