/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import Link from "next/link";
import { CONTACT, CTA_IMGS, IMG, LOGO, TEAM } from "@/lib/data";
import { CountUp, FreqLink, Newsletter, Sun } from "./bits";
import { Heart } from "./icons";
import ThemeIcon, { type ThemeIconName } from "./ThemeIcon";
import { Item, Reveal, Stagger } from "./motion";

export const Tagline = ({ children }: { children: React.ReactNode }) => (
  <span className="tagline"><Heart size={14} />{children}<Heart size={14} /></span>
);

/** Red pill of counters with the original theme icons. */
export function StatPill({ stats }: { stats: readonly { value: number; label: string; icon: ThemeIconName }[] }) {
  return (
    <section className="section">
      <Reveal className="stat-pill">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <ThemeIcon name={s.icon} size={60} color="#fff" />
            <div><b><CountUp value={s.value} /></b><span>{s.label}</span></div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/** Registered non-profit promise, with Petey (from the original volunteer page). */
export function NonProfit() {
  return (
    <Reveal className="nonprofit">
      <img src={IMG.petey} alt="Petey, a rescued BARC dog, before and after" />
      <p><b>100% of proceeds go to the animals.</b> BARC is an Australian and Indonesian registered non-profit organisation.</p>
      <a href="#contact" className="btn btn-green">Contact us</a>
    </Reveal>
  );
}

export function Team({ title = <>Our loving <span className="green">team</span></> }: { title?: React.ReactNode }) {
  return (
    <section className="section" data-screen-label="Team">
      <Reveal className="head" style={{ marginBottom: 32 }}><h2 className="h2">{title}</h2></Reveal>
      <Stagger className="team" gap={0.06}>
        {TEAM.map((m) => (
          <Item key={m.name} className="member" whileHover={{ y: -6 }}>
            <div className="frame"><img src={m.src} alt={`Photo of ${m.name}`} className="cover" loading="lazy" /></div>
            <div><b>{m.name}</b><span>{m.role}</span></div>
          </Item>
        ))}
      </Stagger>
    </section>
  );
}

export function Cta() {
  return (
    <section className="section" data-screen-label="CTA" style={{ paddingBottom: "clamp(64px,8vw,104px)" }}>
      <Reveal className="cta">
        <Sun />
        <div className="cta-copy">
          <h2>Help save a life today</h2>
          <p>Every donation, big or small, keeps rescues running, bowls full and vets on call.</p>
          <div className="hero-ctas">
            <Link href="/#donate" className="btn btn-white">Donate now</Link>
            <Link href="/dogs" className="btn btn-ghost">Adopt a dog</Link>
          </div>
        </div>
        <div className="cta-pics">
          <Reveal delay={0.25} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: -4 }} whileHover={{ rotate: -1, scale: 1.03 }}>
            <img src={CTA_IMGS[0].img} alt={CTA_IMGS[0].name} loading="lazy" />
          </Reveal>
          <Reveal delay={0.4} initial={{ opacity: 0, y: 64, rotate: 0 }} whileInView={{ opacity: 1, y: 24, rotate: 5 }} whileHover={{ rotate: 2, scale: 1.03 }}>
            <img src={CTA_IMGS[1].img} alt={CTA_IMGS[1].name} loading="lazy" />
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-grid">
        <div className="footer-col footer-brand">
          <div className="footer-logo"><img src={LOGO} alt="BARC" /></div>
          <p>Bali Dog Adoption and Rehabilitation Centre. Rescue, rehabilitation and sanctuary for Bali&apos;s street dogs.</p>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.map} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a>
        </div>
        <div className="footer-col">
          <b>Get involved</b>
          <Link href="/volunteer">Become a volunteer</Link>
          <FreqLink freq="monthly">Sponsor a dog</FreqLink>
          <Link href="/dogs">Adopt a dog</Link>
          <FreqLink freq="once">Make a donation</FreqLink>
        </div>
        <div className="footer-col">
          <b>Explore</b>
          <Link href="/about">About BARC</Link>
          <Link href="/dogs">Our dogs</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/ways-to-help">Ways to help</Link>
        </div>
        <div className="footer-col">
          <b>Stay in the loop</b>
          <p>Rescue stories and adoption news, once a month.</p>
          <Newsletter />
        </div>
      </div>
      <div className="footer-base">
        <span>© 2026 BARC, Bali Dog Adoption and Rehabilitation Centre</span>
        <span>Registered non-profit · Australia &amp; Indonesia</span>
      </div>
    </footer>
  );
}
