"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { motion } from "motion/react";
import { useState } from "react";
import { TRANSFORMS } from "@/lib/data";
import Lightbox from "./Lightbox";
import { item, Reveal, Stagger } from "./motion";

export default function Gallery() {
  const [i, setI] = useState<number | null>(null);

  return (
    <section id="gallery" className="section" data-screen-label="07 Transformations">
      <Reveal className="head" style={{ marginBottom: 32 }}>
        <h2 className="h2">Transformations</h2>
        <p className="lead" style={{ maxWidth: 420 }}>Fifteen dogs, fifteen fresh starts. Tap any card to see it full size.</p>
      </Reveal>

      <Stagger className="gallery" gap={0.04}>
        {TRANSFORMS.map((t, k) => (
          <motion.button key={t.name} variants={item} className="gal" aria-label={`Open ${t.name}`} onClick={() => setI(k)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <img src={t.src} alt={`${t.name} before and after`} className="cover" loading="lazy" />
            <span>{t.name}</span>
          </motion.button>
        ))}
      </Stagger>

      <Lightbox items={TRANSFORMS} index={i} onChange={setI} label="Transformation viewer" />
    </section>
  );
}
