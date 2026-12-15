/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { FreqLink } from "@/components/bits";
import DogBrowser from "@/components/DogBrowser";
import { Arrow, Paw } from "@/components/icons";
import { Item, Reveal, Stagger } from "@/components/motion";
import { Cta } from "@/components/Shared";
import { DOGS, HELP } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our dogs",
  description: `Meet the ${DOGS.length} rescued dogs at the BARC sanctuary in Ubud, Bali. Adopt, sponsor or book a visit.`,
};

const FAN = [DOGS[0], DOGS[13], DOGS[2]];

export default function DogsPage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-card page-hero">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <h1 className="page-title">Meet our <span className="hl">BARC&apos;ing</span> <span className="red">babies</span></h1>
              <p>Every one of these pups was rescued from Bali&apos;s streets. Tap a dog to read their story, then adopt, sponsor or come say hello at the sanctuary.</p>
              <div className="hero-ctas">
                <a href="#all-dogs" className="btn btn-red">Browse all dogs <Arrow /></a>
                <FreqLink freq="monthly" className="btn btn-outline">Sponsor a dog</FreqLink>
              </div>
            </Reveal>
            <div className="fan" aria-hidden="true">
              {FAN.map((d, i) => (
                <Reveal
                  key={d.slug}
                  className={`polaroid p${i}`}
                  delay={0.15 + i * 0.12}
                  initial={{ opacity: 0, y: 60, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: [-9, 3, 11][i] }}
                  whileHover={{ rotate: 0, scale: 1.05, zIndex: 5 }}
                >
                  <img src={d.img} alt="" />
                  <span>{d.name}</span>
                </Reveal>
              ))}
              <div className="sticker"><b>{DOGS.length}</b><span>pups waiting</span></div>
              <div className="paw a"><Paw /></div>
            </div>
          </div>
        </div>
      </section>

      <section id="all-dogs" className="section">
        <DogBrowser />
      </section>

      <section className="section">
        <Reveal className="head center">
          <h2 className="h2">Can&apos;t adopt <span className="red">right now?</span></h2>
          <p className="lead">You can still change a dog&apos;s life from anywhere in the world.</p>
        </Reveal>
        <Stagger className="help">
          <Item className="hcard" whileHover={{ y: -6 }}>
            <div className="icon-tile" style={{ background: "var(--butter)" }}><img src={HELP.sponsor} alt="" /></div>
            <h3>Sponsor a dog</h3>
            <p>Cover a sanctuary dog&apos;s food and care monthly and get regular photo updates.</p>
            <FreqLink freq="monthly" className="btn btn-sm btn-green">Sponsor monthly</FreqLink>
          </Item>
          <Item className="hcard" whileHover={{ y: -6 }}>
            <div className="icon-tile" style={{ background: "var(--pink)" }}><img src={HELP.volunteer} alt="" /></div>
            <h3>Volunteer</h3>
            <p>Walk, feed and socialise dogs on site, or help remotely with campaigns.</p>
            <Link href="/volunteer" className="btn btn-sm btn-green">Apply to volunteer</Link>
          </Item>
          <Item className="hcard redbg" whileHover={{ y: -6 }}>
            <div className="icon-tile"><img src={HELP.donate} alt="" /></div>
            <h3>Donate</h3>
            <p>Fund rescues, food and medical care for every dog on this page.</p>
            <FreqLink freq="once" className="btn btn-sm btn-white">Donate now</FreqLink>
          </Item>
        </Stagger>
      </section>

      <Cta />
    </main>
  );
}
