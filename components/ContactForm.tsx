"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Arrow } from "./icons";

/** "Get in touch" form from the original contact page (Name, Email, Mobile, Message). */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <div className="apply-form">
      <h2>Get in <span className="red">touch</span></h2>
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="ok" className="success" role="status" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="tick" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true">
                <motion.path d="m5 12 5 5 9-10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.4 }} />
              </svg>
            </motion.div>
            <b>Message sent. Thank you!</b>
            <p>We&apos;ll get back to you as soon as we can.</p>
            <button onClick={() => setSent(false)}>Send another</button>
          </motion.div>
        ) : (
          <motion.form key="form" className="vol-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
            <label className="field full">Name<input placeholder="Name" autoComplete="name" /></label>
            <label className="field">Email<input required type="email" placeholder="Email" autoComplete="email" /></label>
            <label className="field">Mobile<input required type="tel" placeholder="Mobile" autoComplete="tel" pattern="[0-9()#&+*\-=. ]+" title="Only numbers and phone characters (#, -, *, etc) are accepted." /></label>
            <label className="field full">Message<textarea rows={5} placeholder="Message" /></label>
            <button type="submit" className="btn btn-red full">Send <Arrow /></button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
