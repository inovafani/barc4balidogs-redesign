"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { CONTACT, IMG, VOLUNTEER_ROLES } from "@/lib/data";
import { Arrow } from "./icons";
import { item, Reveal, Stagger } from "./motion";

/** Role cards that preselect the application form below them. */
export default function VolunteerSignup() {
  const [role, setRole] = useState("");
  const [who, setWho] = useState<"Individual" | "Business">("Individual");
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const pick = (r: string) => {
    setRole(r);
    setSent(false);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="section">
        <Reveal className="head center">
          <h2 className="h2">Pick your <span className="red">superpower</span></h2>
          <p className="lead">Tap a role to start your application. Every kind of help counts.</p>
        </Reveal>
        <Stagger className="roles" gap={0.07}>
          {VOLUNTEER_ROLES.map((r, i) => (
            <motion.button
              key={r.role}
              variants={item}
              className={`role tone-${["pink", "mint", "butter", "sand", "pink"][i]}`}
              aria-pressed={role === r.role}
              onClick={() => pick(r.role)}
              whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="icon-tile"><img src={r.icon} alt="" /></span>
              <b>{r.role}</b>
              <span>{r.blurb}</span>
              <i className="role-go">Choose <Arrow size={14} /></i>
            </motion.button>
          ))}
        </Stagger>
      </section>

      <section id="apply" className="section" style={{ scrollMarginTop: 110 }}>
        <div ref={formRef} className="apply" style={{ scrollMarginTop: 110 }}>
          <Reveal className="apply-side">
            <img src={IMG.endi} alt="Endi, a rescued BARC dog" className="cover" loading="lazy" />
            <div className="apply-contact">
              <b>Prefer to chat first?</b>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.phone}</a>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <span>{CONTACT.address}</span>
            </div>
          </Reveal>

          <Reveal className="apply-form" delay={0.1}>
            <h2>Become a <span className="red">volunteer</span></h2>
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div key="ok" className="success" role="status" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="tick" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true">
                      <motion.path d="m5 12 5 5 9-10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.4 }} />
                    </svg>
                  </motion.div>
                  <b>Woof! Application sent.</b>
                  <p>Our coordinator will reply within a few days.</p>
                  <button onClick={() => setSent(false)}>Send another</button>
                </motion.div>
              ) : (
                <motion.form key="form" className="vol-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }}>
                  <label className="field">Full name<input required placeholder="Your full name" autoComplete="name" /></label>
                  <label className="field">Email address<input required type="email" placeholder="you@email.com" autoComplete="email" /></label>
                  <div className="field full">
                    Who are you?
                    <div role="radiogroup" aria-label="Who are you?" className="chips who">
                      {(["Individual", "Business"] as const).map((w) => (
                        <button key={w} type="button" role="radio" aria-checked={who === w} onClick={() => setWho(w)}>
                          {who === w && <motion.i layoutId="who-thumb" className="thumb" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                          <span>{w}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="field full">
                    How would you like to help?
                    <select required value={role} onChange={(e) => setRole(e.target.value)}>
                      <option value="" disabled>Select from list</option>
                      {VOLUNTEER_ROLES.map((r) => <option key={r.role}>{r.role}</option>)}
                    </select>
                  </label>
                  <label className="field full">Message<textarea rows={4} placeholder="Experience with dogs, availability, anything we should know…" /></label>
                  <button type="submit" className="btn btn-red full">Send application <Arrow /></button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>
    </>
  );
}
