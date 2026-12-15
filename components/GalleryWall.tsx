"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { motion } from "motion/react";
import { useState } from "react";
import { GALLERY, GALLERY_INSPIRE } from "@/lib/data";
import { Close } from "./icons";
import Lightbox from "./Lightbox";
import { item, Overlay, Pop, Stagger } from "./motion";

/** The original 3-column gallery; every photo opens in the lightbox. */
export default function GalleryWall() {
  const [i, setI] = useState<number | null>(null);
  return (
    <>
      <Stagger className="wall" gap={0.06}>
        {GALLERY.map((p, k) => (
          <motion.button
            key={p.src}
            variants={item}
            className="snap"
            aria-label={`Open photo ${k + 1}`}
            onClick={() => setI(k)}
            whileHover={{ y: -6, rotate: k % 2 ? 1 : -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <img src={p.src} alt="A BARC dog" className="cover" loading="lazy" />
          </motion.button>
        ))}
      </Stagger>
      <Lightbox items={GALLERY} index={i} onChange={setI} label="Photo viewer" />
    </>
  );
}

/** Photo pair with a play button that opens the original "Get inspired" video. */
export function InspireVideo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="inspire-media">
      <div className="inspire-main"><img src={GALLERY_INSPIRE.main} alt="Visitors with BARC dogs" className="cover" loading="lazy" /></div>
      <motion.div className="inspire-inset" initial={{ rotate: 0, y: 30, opacity: 0 }} whileInView={{ rotate: -5, y: 0, opacity: 1 }} viewport={{ once: true }}>
        <img src={GALLERY_INSPIRE.inset} alt="A BARC team member with a rescued dog" className="cover" loading="lazy" />
      </motion.div>
      <motion.button className="play" onClick={() => setOpen(true)} aria-label="Play video" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
      </motion.button>
      <Overlay open={open} onClose={() => setOpen(false)} label="BARC video" className="video-modal">
        <Pop className="video-box">
          <button className="close" onClick={() => setOpen(false)} autoFocus><Close />Close</button>
          <div className="frame"><iframe src={GALLERY_INSPIRE.video} title="BARC video" allow="autoplay; encrypted-media" allowFullScreen /></div>
        </Pop>
      </Overlay>
    </div>
  );
}
