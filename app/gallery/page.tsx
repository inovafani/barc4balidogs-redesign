import type { Metadata } from "next";
import Link from "next/link";
import { FreqLink } from "@/components/bits";
import GalleryWall, { InspireVideo } from "@/components/GalleryWall";
import { Arrow } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Cta, Tagline } from "@/components/Shared";
import ThemeIcon from "@/components/ThemeIcon";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Meet some of BARC's fur family: rescued dogs, sanctuary life and before-and-after transformations from Bali.",
};

export default function GalleryPage() {
  return (
    <main>
      <section id="album" className="section" style={{ scrollMarginTop: 110, paddingTop: "clamp(28px,4vw,48px)" }}>
        <Reveal className="head center">
          <h1 className="h2">Our <span className="red">gallery</span></h1>
          <p className="lead">Meet some of our fur family.</p>
        </Reveal>
        <GalleryWall />
      </section>

      <section className="section">
        <div className="inspire">
          <Reveal><InspireVideo /></Reveal>
          <Reveal className="inspire-copy" delay={0.1}>
            <Tagline>Get inspired</Tagline>
            <h2 className="h2">Give a helping hand for a <span className="red">doggy in need</span></h2>
            <p>
              Every helping hand makes a difference to a non-profit dog shelter. You can volunteer your time: walking dogs, helping with
              cleaning, assisting at events or simply giving the animals care and attention. Donations of money or everyday essentials like
              dog food, bedding, towels, toys, collars and cleaning supplies are greatly appreciated too. No matter how big or small, every
              contribution gives these dogs a better chance at a happy, healthy life.
            </p>
            <div className="help-actions">
              <Link href="/volunteer" className="help-action">
                <span className="icon-blob"><ThemeIcon name="solidarity" size={30} color="#fff" /></span>
                <span><b>Helping our team</b><small>Every helping hand makes it easier</small></span>
                <Arrow />
              </Link>
              <FreqLink freq="once" className="help-action red">
                <span className="icon-blob"><ThemeIcon name="donationHand" size={30} color="#fff" /></span>
                <span><b>Make donations</b><small>Every contribution goes a long way</small></span>
                <Arrow />
              </FreqLink>
            </div>
            <div className="hero-ctas">
              <Link href="/ways-to-help" className="btn btn-red explore"><span className="chev" aria-hidden>»</span>Explore more</Link>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="call">
                <span className="ring"><ThemeIcon name="phone" size={22} /></span>
                <span><small>Call any time</small><b>WhatsApp {CONTACT.phone}</b></span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Cta />
    </main>
  );
}
