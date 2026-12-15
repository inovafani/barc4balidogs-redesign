/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { FreqLink, Progress, Slideshow } from "@/components/bits";
import { CampCard, PlayRing, TrustTabs } from "@/components/Campaigns";
import { Arrow, Paw } from "@/components/icons";
import { Reveal, Stagger } from "@/components/motion";
import { Cta, StatPill, Tagline } from "@/components/Shared";
import ThemeIcon from "@/components/ThemeIcon";
import { CAMPAIGN_IMG, CAMPAIGN_SLIDES, CAMPAIGN_TOTAL, CAMPAIGNS, CONTACT, HELP_STATS, pct, usd } from "@/lib/data";

export const metadata: Metadata = {
  title: "Campaigns",
  description: "Help us give Bali's dogs a second chance: fund sanctuary renovations and a sterilisation drive that ends the cycle of suffering.",
};


export default function CampaignsPage() {
  return (
    <main>
      <section className="section" style={{ paddingTop: "clamp(20px,3vw,36px)" }}>
        <Reveal>
          <Slideshow images={CAMPAIGN_SLIDES} className="contact-hero">
            <div className="contact-hero-copy">
              <h1 className="h2">Our <span className="yellow">campaigns</span></h1>
              <p>Help us give Bali&apos;s dogs a second chance.</p>
            </div>
          </Slideshow>
        </Reveal>
        <Stagger className="camp-cards lifted" gap={0.12}>
          {CAMPAIGNS.map((c) => <CampCard key={c.id} c={c} />)}
        </Stagger>
      </section>

      <section className="section">
        <div className="hero-card">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <Tagline>Join us now</Tagline>
              <h2 className="h2">Every dog deserves <span className="red">safety, compassion</span>, and the opportunity to live a life free from suffering.</h2>
              <p>
                At BARC4BaliDogs, we work tirelessly to rescue, rehabilitate, sterilise, and care for vulnerable dogs across Bali. From
                abandoned puppies and injured street dogs to neglected animals requiring urgent medical treatment, our team is committed to
                providing hope where it is needed most.
              </p>
              <div className="totals">
                <Progress label={`Raised ${usd(CAMPAIGN_TOTAL.raised)}`} value={pct(CAMPAIGN_TOTAL.raised, CAMPAIGN_TOTAL.goal)} />
                <div className="totals-foot">
                  <span>Goal <b>{usd(CAMPAIGN_TOTAL.goal)}</b></span>
                  <FreqLink freq="once" className="btn btn-red btn-sm">Donate now <Arrow /></FreqLink>
                </div>
              </div>
            </Reveal>
            <div className="duo">
              <Reveal className="hero-blob" initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 6 }} />
              <Reveal className="duo-main" delay={0.1} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
                <img src={CAMPAIGN_IMG.cassie} alt="Cassie, a BARC dog" className="cover" loading="lazy" />
              </Reveal>
              <Reveal className="duo-inset" delay={0.3} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: -5 }}>
                <img src={CAMPAIGN_IMG.bequest} alt="Rescued dogs at the BARC refuge" className="cover" loading="lazy" />
              </Reveal>
              <div className="paw b" aria-hidden><Paw size={26} /></div>
            </div>
          </div>
        </div>
      </section>

      <StatPill stats={HELP_STATS} />

      <section className="section">
        <div className="hero-grid">
          <div className="duo">
            <Reveal className="hero-blob green-blob" initial={{ opacity: 0, scale: 0.6, rotate: 20 }} whileInView={{ opacity: 1, scale: 1, rotate: -8 }} />
            <Reveal className="duo-main" delay={0.1} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
              <img src={CAMPAIGN_IMG.reno2} alt="Renovation work at the sanctuary" className="cover" loading="lazy" />
            </Reveal>
            <Reveal className="duo-inset" delay={0.3} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: 5 }}>
              <img src={CAMPAIGN_IMG.reno1} alt="Sanctuary restoration in progress" className="cover" loading="lazy" />
            </Reveal>
          </div>
          <Reveal className="hero-copy">
            <Tagline>Ready to go</Tagline>
            <h2 className="h2">Helping us <span className="green">help them</span></h2>
            <div className="imgbox">
              <img src={CAMPAIGN_IMG.volunteers} alt="BARC volunteers with the dogs" loading="lazy" />
              <p>
                Our work extends beyond the refuge gates and into local communities, where we collaborate with residents, veterinarians,
                volunteers, and supporters to provide humane solutions that improve animal welfare. From emergency rescues and life-saving
                medical care to sterilisation programs that help prevent future suffering, every project is designed to deliver meaningful and
                measurable outcomes.
              </p>
            </div>
            <div className="hero-ctas">
              <Link href="/ways-to-help" className="btn btn-red explore"><span className="chev" aria-hidden>»</span>Explore more</Link>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="call">
                <span className="ring"><ThemeIcon name="phone" size={22} /></span>
                <span><small>Call any time</small><b>{CONTACT.phone}</b></span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal className="cause">
          <div className="join-copy">
            <Tagline>Join the cause</Tagline>
            <h2 className="h2">Helping each other can make the world <span className="yellow">better</span></h2>
            <div className="hero-ctas">
              <Link href="/ways-to-help" className="btn btn-ghost">Explore more</Link>
              <FreqLink freq="once" className="btn btn-red">Donate now <Arrow /></FreqLink>
            </div>
          </div>
          <PlayRing />
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="head center">
          <Tagline>Why choose us</Tagline>
          <h2 className="h2">Reasons to trust our <span className="red">commitment and impact</span></h2>
        </Reveal>
        <Reveal><TrustTabs /></Reveal>
      </section>

      <Cta />
    </main>
  );
}
