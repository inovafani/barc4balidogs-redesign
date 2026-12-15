"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CAMPAIGNS, LOGO } from "@/lib/data";
import { Chevron, Heart } from "./icons";

const LINKS = [
  ["/about", "About"], ["/dogs", "Dogs"], ["/ways-to-help", "Ways to help"], ["/volunteer", "Volunteer"],
] as const;
const MORE = [["/gallery", "Gallery"], ["/contact", "Contact"]] as const;
const MotionLink = motion.create(Link);

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [camp, setCamp] = useState(false);
  const campRef = useRef<HTMLDivElement>(null);
  const close = () => { setMenu(false); setCamp(false); };
  const path = usePathname();
  const current = (href: string) => (href.length > 1 && !href.includes("#") && path.startsWith(href) ? "page" : undefined);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: MouseEvent) => !campRef.current?.contains(e.target as Node) && setCamp(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("mousedown", onDown); };
  }, []);

  return (
    <header className="header">
      <motion.div aria-hidden className="slant" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }} />
      <motion.div aria-hidden className="slant r" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.08, ease: [0.2, 0, 0, 1] }} />
      <nav className="nav" aria-label="Main">
        <MotionLink href="/" aria-label="BARC home" className="logo" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.5 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="BARC, Bali Dog Adoption and Rehabilitation Centre" />
        </MotionLink>

        <div className="nav-links">
          {LINKS.map(([href, label]) => <Link key={href} href={href} className="nav-link" aria-current={current(href)}>{label}</Link>)}
          <div ref={campRef} className="nav-split" style={{ position: "relative" }} onMouseEnter={() => setCamp(true)} onMouseLeave={() => setCamp(false)}>
            <Link href="/campaigns" className="nav-link" aria-current={current("/campaigns")}>Campaigns</Link>
            <button className="nav-link nav-caret" aria-label="Show campaigns" aria-expanded={camp} onClick={() => setCamp((c) => !c)}><Chevron /></button>
            <AnimatePresence>
              {camp && (
                <motion.div className="dropdown" initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={{ duration: 0.18 }} style={{ transformOrigin: "top left" }}>
                  {CAMPAIGNS.map((c) => {
                    const href = `/campaigns/${c.slug}`;
                    return <Link key={c.id} href={href} onClick={close} aria-current={path === href ? "page" : undefined}><b>{c.heading}</b></Link>;
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {MORE.map(([href, label]) => <Link key={href} href={href} className="nav-link" aria-current={current(href)}>{label}</Link>)}
        </div>
        <Link href="/#donate" className="btn btn-red nav-donate"><Heart />Donate</Link>

        <div className="nav-narrow">
          <Link href="/#donate" className="btn btn-red" onClick={close}>Donate</Link>
          <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#18181b" strokeWidth="1.8" aria-hidden="true">
              <motion.path animate={{ d: menu ? "M6 6l12 12" : "M4 7h16" }} />
              <motion.path animate={{ opacity: menu ? 0 : 1 }} d="M4 12h16" />
              <motion.path animate={{ d: menu ? "M6 18 18 6" : "M4 17h16" }} />
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div className="mobile-menu" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}>
            <div>
              {[...LINKS, ["/campaigns", "Campaigns"] as const, ...MORE].map(([href, label], i) => (
                <MotionLink key={href} href={href} onClick={close} aria-current={current(href)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>{label}</MotionLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
