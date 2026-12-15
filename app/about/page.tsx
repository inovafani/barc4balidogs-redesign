/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { Acronym, Progress } from "@/components/bits";
import { Heart, Paw } from "@/components/icons";
import { Item, Reveal, Stagger } from "@/components/motion";
import { Cta, StatPill, Tagline } from "@/components/Shared";
import ThemeIcon from "@/components/ThemeIcon";
import { ABOUT_STATS, CONTACT, HELP, REALITY, TEAM } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description: "BARC is a no-kill shelter in Ubud, Bali, founded by Linda Buller to rescue, rehabilitate and protect Bali's vulnerable street dogs.",
};

// Copy adapted from barc4balidogs.org/about
const JOURNEY = [
  { n: "01", title: "Urgent care", icon: REALITY[1].icon, tone: "pink", text: "Injured, abandoned and suffering dogs get urgent medical care and begin their journey toward recovery." },
  { n: "02", title: "Lifelong sanctuary", icon: HELP.sponsor, tone: "butter", text: "For dogs who can't be rehomed, BARC is a lifelong sanctuary filled with safety, dignity and love." },
  { n: "03", title: "Forever families", icon: HELP.donate, tone: "mint", text: "Dogs ready for adoption are matched with caring families, giving them the future they deserve." },
];

export default function AboutPage() {
  const [linda, ...crew] = TEAM;
  return (
    <main>
      <section className="hero">
        <div className="hero-card page-hero">
          <div className="hero-grid">
            <div className="linda">
              <Reveal className="linda-photo" delay={0.1} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}>
                <img src={linda.src} alt="Linda Buller, founder of BARC, with a rescued dog" className="cover" />
              </Reveal>
              <Reveal className="founder" delay={0.4} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}>
                <span className="founder-heart"><Heart size={18} color="#fff" /></span>
                <span><b>Linda Buller</b><small>Founder &amp; rescue leader</small></span>
              </Reveal>
              <div className="paw a" aria-hidden><Paw /></div>
            </div>

            <Reveal className="hero-copy" delay={0.1}>
              <Tagline>Our story</Tagline>
              <Acronym words={[["B", "ali Dog"], ["A", "doption"], ["R", "ehabilitation"], ["C", "entre"]]} />
              <p>
                Founded by Linda Buller, the Bali Dog Adoption Rehabilitation Centre (BARC) is a compassionate, no-kill shelter dedicated to
                rescuing, rehabilitating and protecting Bali&apos;s vulnerable street dogs. At BARC, every life matters. We provide essential
                medical care including vaccinations, sterilisation and ongoing treatment to rescued animals, ensuring they are given a second
                chance at life.
              </p>
              <div className="helpers">
                <div className="helper">
                  <div className="helper-head"><span className="icon-blob"><ThemeIcon name="solidarity" size={30} color="#fff" /></span><b>Start Helping Team</b></div>
                  <Progress label="Active Helpers" value={48} />
                </div>
                <div className="helper">
                  <div className="helper-head"><span className="icon-blob"><ThemeIcon name="donationHand" size={30} color="#fff" /></span><b>Make Donations</b></div>
                  <Progress label="Contributions" value={80} />
                </div>
              </div>
              <div className="hero-ctas">
                <Link href="/dogs" className="btn btn-red explore"><span className="chev" aria-hidden>»</span>Explore more</Link>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="call">
                  <span className="ring"><ThemeIcon name="phone" size={22} /></span>
                  <span><small>Call any time</small><b>WhatsApp {CONTACT.phone}</b></span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <StatPill stats={ABOUT_STATS} />

      <section className="section">
        <Reveal className="head center">
          <h2 className="h2">A no-kill sanctuary for <span className="red">Bali&apos;s forgotten dogs</span></h2>
          <p className="lead" style={{ maxWidth: 640 }}>
            From our facility in Ubud, we give injured, abandoned and suffering animals a safe place to recover. Here&apos;s the journey every dog takes with us.
          </p>
        </Reveal>
        <Stagger className="journey-grid" gap={0.15}>
          {JOURNEY.map((j) => (
            <Item key={j.n} className={`step tone-${j.tone}`} whileHover={{ y: -6, rotate: -0.6 }}>
              <div className="step-top"><div className="icon-tile"><img src={j.icon} alt="" /></div><span className="step-n">{j.n}</span></div>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section crew-section">
        <img src={HELP.adopt} alt="" className="crew-deco dog" />
        <img src={HELP.sponsor} alt="" className="crew-deco house" />
        <Reveal className="head center">
          <Tagline>Our experts team</Tagline>
          <h2 className="h2">Meet the team behind our <span className="green">ongoing journey</span></h2>
        </Reveal>
        <Stagger className="crew" gap={0.08}>
          {crew.map((m, i) => (
            <Item key={m.name} className={`mate ${i % 2 ? "yellow" : "red"}`} whileHover={{ y: -8, rotate: i % 2 ? 2 : -2 }}>
              <div className="mate-photo"><img src={m.src} alt={`Photo of ${m.name}`} className="cover" loading="lazy" /></div>
              <b>{m.name}</b>
              <span>{m.role}</span>
              <i className="mate-pill"><Paw size={14} color="currentColor" /> BARC crew</i>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section">
        <Reveal className="contact-card">
          <div className="contact-copy">
            <h2 className="h2">Come say <span className="yellow">hello</span></h2>
            <p>Questions about adopting, volunteering or visiting? Our team is a message away.</p>
          </div>
          <Stagger className="contact-tiles">
            <Item><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="tile"><small>Call or WhatsApp</small><b>{CONTACT.phone}</b></a></Item>
            <Item><a href={`mailto:${CONTACT.email}`} className="tile"><small>Email</small><b>{CONTACT.email}</b></a></Item>
            <Item><a href={CONTACT.map} target="_blank" rel="noopener noreferrer" className="tile"><small>Visit the sanctuary</small><b>{CONTACT.address}</b></a></Item>
          </Stagger>
        </Reveal>
      </section>

      <Cta />
    </main>
  );
}
