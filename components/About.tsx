"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ABOUT } from "@/lib/data";
import { Heart } from "./icons";
import { Reveal } from "./motion";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const insetY = useTransform(scrollYProgress, [0, 1], [70, -50]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [40, -70]);

  return (
    <section id="about" className="section" data-screen-label="06 About">
      <div className="about">
        <div ref={ref} className="about-pics">
          <motion.div className="main" style={{ y: mainY }}><img src={ABOUT.main} alt="BARC volunteers with sanctuary dogs" className="cover" loading="lazy" /></motion.div>
          <motion.div className="inset" style={{ y: insetY }}><img src={ABOUT.inset} alt="BARC team member with a rescued dog" className="cover" loading="lazy" /></motion.div>
          <motion.div className="yrs" style={{ y: badgeY }} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 }}>
            <b>20+ yrs</b><span>on Bali&apos;s frontline</span>
          </motion.div>
        </div>
        <Reveal className="about-copy">
          <h2 className="h2">Two decades of saving lives <span className="green">in Bali</span></h2>
          <p>BARC, the Bali Dog Adoption and Rehabilitation Centre, has been on the frontlines of animal rescue in Bali for over 20 years. Our sanctuary provides permanent refuge for dogs who have nowhere else to go.</p>
          <p>From emergency street rescues to community sterilisation drives, we work to reduce suffering and create a safer Bali for dogs and people alike.</p>
          <div className="fund">
            <i><Heart size={20} color="#fff" /></i>
            <div><b>100% donation-funded,</b> run by local and international volunteers who share one belief: every dog deserves compassion.</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
