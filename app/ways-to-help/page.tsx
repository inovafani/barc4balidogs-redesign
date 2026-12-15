/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { FreqLink } from "@/components/bits";
import { Arrow, Paw } from "@/components/icons";
import { Item, Reveal, Stagger } from "@/components/motion";
import { NonProfit, StatPill, Tagline } from "@/components/Shared";
import ThemeIcon from "@/components/ThemeIcon";
import WaysPicker from "@/components/WaysPicker";
import { CONTACT, DONATION_TYPES, HELP_STATS, HERO, IMG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ways to help",
  description: "Volunteer, donate, foster, adopt or sponsor a dog virtually. Every way of helping BARC changes a Bali dog's life.",
};

export default function WaysToHelpPage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-card page-hero">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <Tagline>Ways to help</Tagline>
              <h1 className="page-title">Ways to help our <span className="hl">pooches</span></h1>
              <p>
                We are proud of the trust our supporters place in us, and remain dedicated to transparency, responsible use of funds and the
                highest standards of care for every animal we assist. Through regular updates and success stories, you&apos;ll see the
                difference your generosity makes.
              </p>
              <div className="help-actions">
                <Link href="/volunteer" className="help-action">
                  <span className="icon-blob"><ThemeIcon name="solidarity" size={30} color="#fff" /></span>
                  <span><b>Start Helping Team</b><small>Join as a volunteer</small></span>
                  <Arrow />
                </Link>
                <FreqLink freq="once" className="help-action red">
                  <span className="icon-blob"><ThemeIcon name="donationHand" size={30} color="#fff" /></span>
                  <span><b>Make Donations</b><small>Fund rescues &amp; care</small></span>
                  <Arrow />
                </FreqLink>
              </div>
              <div className="hero-ctas">
                <Link href="/dogs" className="btn btn-red explore"><span className="chev" aria-hidden>»</span>Explore more</Link>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="call">
                  <span className="ring"><ThemeIcon name="phone" size={22} /></span>
                  <span><small>Call any time</small><b>{CONTACT.phone}</b></span>
                </a>
              </div>
            </Reveal>

            <div className="duo">
              <Reveal className="hero-blob" initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 6 }} />
              <Reveal className="duo-main" delay={0.1} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
                <img src={IMG.heroDog} alt="A happy rescued dog at BARC" className="cover" />
              </Reveal>
              <Reveal className="duo-inset" delay={0.3} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: -5 }}>
                <img src={IMG.generalItems} alt="Donated supplies at the BARC sanctuary" className="cover" />
              </Reveal>
              <div className="paw b" aria-hidden><Paw size={26} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <Reveal className="head center">
          <Tagline>Find your fit</Tagline>
          <h2 className="h2">Which helper <span className="red">are you?</span></h2>
          <p className="lead">Tell us a little about you and we&apos;ll show you the best way to help.</p>
        </Reveal>
        <Reveal><WaysPicker /></Reveal>
      </section>

      <StatPill stats={HELP_STATS} />

      <section className="section">
        <Reveal className="head center">
          <Tagline>Help fund the rescue</Tagline>
          <h2 className="h2">What we <span className="red">need</span></h2>
          <p className="lead" style={{ maxWidth: 620 }}>
            Every donation, big or small, helps BARC keep providing vital care, medical treatment, food and safe shelter for rescued dogs across Bali.
          </p>
        </Reveal>
        <Stagger className="wishlist" gap={0.12}>
          {DONATION_TYPES.map((d) => (
            <Item key={d.title} className={`wish tone-${d.tone}`} whileHover={{ y: -6, rotate: -0.8 }}>
              <b>{d.title}</b>
              <div className="wish-tags">{d.items.map((x) => <span key={x}>{x}</span>)}</div>
            </Item>
          ))}
        </Stagger>
        <NonProfit />
      </section>

      <section className="section" style={{ paddingBottom: "clamp(64px,8vw,104px)" }}>
        <Reveal className="join">
          <div className="join-copy">
            <Tagline>Join us now</Tagline>
            <h2 className="h2">Support Bali dogs <span className="yellow">today</span></h2>
            <p>
              Together, we are not only changing the lives of individual dogs. We are helping build a healthier, more compassionate future
              for animals and communities across Bali.
            </p>
            <div className="hero-ctas">
              <FreqLink freq="once" className="btn btn-red">Donate now <Arrow /></FreqLink>
              <Link href="/volunteer" className="btn btn-ghost">Become a volunteer</Link>
            </div>
          </div>
          <div className="join-pics">
            <Reveal delay={0.2} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: -4 }} whileHover={{ rotate: 0, scale: 1.03 }}>
              <img src={HERO[1]} alt="A rescued dog being cared for" loading="lazy" />
            </Reveal>
            <Reveal delay={0.35} initial={{ opacity: 0, y: 60, rotate: 0 }} whileInView={{ opacity: 1, y: 24, rotate: 5 }} whileHover={{ rotate: 1, scale: 1.03 }}>
              <img src={IMG.guests} alt="Visitors meeting BARC dogs" loading="lazy" />
            </Reveal>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
