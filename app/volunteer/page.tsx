/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Paw } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Cta, NonProfit, Tagline } from "@/components/Shared";
import VolunteerSignup from "@/components/VolunteerSignup";
import { HERO, IMG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Become a volunteer",
  description: "Volunteer with BARC in Bali or remotely: on site with the dogs, as a vet, on the grounds and farm, or from anywhere in the world.",
};

const STRIP = [HERO[1], IMG.guests, IMG.volunteerTall, IMG.endi, IMG.heroDog, HERO[0], IMG.volunteer];

export default function VolunteerPage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-card page-hero">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <Tagline>Become a volunteer</Tagline>
              <h1 className="page-title">All help is <span className="hl">helpful</span> <span className="red">help</span></h1>
              <p>
                There are many ways you can help support Bali&apos;s rescue dogs and make a lasting difference in their lives. Walk, feed and
                socialise dogs at the sanctuary, lend your vet skills, help on the grounds, or support our campaigns from anywhere in the world.
              </p>
              <div className="hero-ctas">
                <a href="#apply" className="btn btn-red">Apply now <Arrow /></a>
                <Link href="/ways-to-help" className="btn btn-outline">Other ways to help</Link>
              </div>
            </Reveal>

            <div className="duo">
              <Reveal className="hero-blob" initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 6 }} />
              <Reveal className="duo-main" delay={0.1} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
                <img src={IMG.volunteerTall} alt="BARC volunteers with sanctuary dogs" className="cover" />
              </Reveal>
              <Reveal className="duo-inset" delay={0.3} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: -5 }}>
                <img src={IMG.volunteer} alt="A BARC team member with a rescued dog" className="cover" />
              </Reveal>
              <div className="paw b" aria-hidden><Paw size={26} /></div>
            </div>
          </div>
        </div>
      </section>

      <VolunteerSignup />

      <section className="section">
        <Reveal className="head center">
          <h2 className="h2">Every paw <span className="red">helps</span></h2>
          <p className="lead">Life at the sanctuary, thanks to people like you.</p>
        </Reveal>
      </section>
      <div className="strip" aria-hidden="true">
        <div className="strip-track">
          {[...STRIP, ...STRIP].map((src, i) => <img key={i} src={src} alt="" loading="lazy" className={i % 2 ? "tilt-r" : "tilt-l"} />)}
        </div>
      </div>

      <section className="section"><NonProfit /></section>

      <Cta />
    </main>
  );
}
