"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { VOLUNTEER_IMG } from "@/lib/data";
import { Arrow, Paw } from "./icons";
import { Reveal } from "./motion";

export default function Volunteer() {
  const [sent, setSent] = useState(false);

  return (
    <section id="volunteer" className="section" data-screen-label="11 Volunteer">
      <Reveal className="vol">
        <div className="vol-media">
          <motion.img src={VOLUNTEER_IMG} alt="Rainy, a BARC dog" className="cover" loading="lazy" initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.2, 0, 0, 1] }} />
          <motion.div className="vol-chip" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.6 }}>
            <i><Paw size={24} color="#163B33" /></i>
            <div>All help is helpful help. <b>500+ volunteers</b> from around the world have joined us.</div>
          </motion.div>
        </div>
        <div className="vol-body">
          <h2>Spend time with the dogs who need it most</h2>
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div key="ok" className="success" role="status" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <motion.div className="tick" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true">
                    <motion.path d="m5 12 5 5 9-10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.4 }} />
                  </svg>
                </motion.div>
                <b>Application sent. Thank you!</b>
                <p>Our coordinator will reply within a few days.</p>
                <button onClick={() => setSent(false)}>Send another</button>
              </motion.div>
            ) : (
              <motion.form key="form" className="vol-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                <label className="field">Full name<input required placeholder="Your name" autoComplete="name" /></label>
                <label className="field">Email<input required type="email" placeholder="you@email.com" autoComplete="email" /></label>
                <label className="field">How would you help?<select><option>On site in Bali</option><option>Remotely</option><option>Fostering</option></select></label>
                <label className="field">When can you start?<input type="month" /></label>
                <label className="field full">Anything we should know?<textarea rows={3} placeholder="Experience with dogs, availability…" /></label>
                <button type="submit" className="btn btn-red full">Send application <Arrow /></button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
