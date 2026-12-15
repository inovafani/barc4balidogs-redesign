/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import Link from "next/link";
import About from "@/components/About";
import { FreqLink } from "@/components/bits";
import Dogs from "@/components/Dogs";
import Donate from "@/components/Donate";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import { Quote } from "@/components/icons";
import { Item, Reveal, Stagger } from "@/components/motion";
import { Cta, Team } from "@/components/Shared";
import Volunteer from "@/components/Volunteer";
import { HELP, REALITY, STORY, VOICES } from "@/lib/data";

const HOVER_LIFT = { y: -6 };

export default function Home() {
  return (
    <>

      <main id="top">
        <Hero />

        <section className="section" data-screen-label="02 Reality">
          <Reveal className="head">
            <h2 className="h2">Thousands suffer <span className="red">in silence</span></h2>
            <p className="lead">Abandoned, injured and sick dogs live on Bali&apos;s streets every day. Here&apos;s how BARC answers, around the clock.</p>
          </Reveal>
          <Stagger className="grid-cards">
            {REALITY.map((r) => (
              <Item key={r.title} className={`rcard tone-${r.tone}`} whileHover={{ y: -4 }}>
                <div className="icon-tile"><img src={r.icon} alt="" /></div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Item>
            ))}
          </Stagger>
        </section>

        <section className="section" data-screen-label="03 Kanga story">
          <div className="story">
            <div className="story-pics">
              <Reveal initial={{ opacity: 0, x: -40, rotate: -3 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }}>
                <figure>
                  <div className="frame">
                    <img src={STORY.before} alt="Kanga before rescue" className="cover" style={{ filter: "saturate(.75)" }} loading="lazy" />
                    <span className="badge" style={{ top: 14, left: 14, background: "var(--green)", color: "#fff" }}>Before</span>
                  </div>
                  <figcaption>Found on the roadside</figcaption>
                </figure>
              </Reveal>
              <Reveal delay={0.2} initial={{ opacity: 0, x: 40, rotate: 3 }} whileInView={{ opacity: 1, x: 0, rotate: 0 }}>
                <figure>
                  <div className="frame">
                    <img src={STORY.after} alt="Kanga after rescue" className="cover" loading="lazy" />
                    <span className="badge" style={{ top: 14, left: 14, background: "var(--red)", color: "#fff" }}>After</span>
                  </div>
                  <figcaption>Healthy and safe at the sanctuary</figcaption>
                </figure>
              </Reveal>
            </div>
            <Reveal className="story-copy" delay={0.1}>
              <h2 className="h2">Every dog has <span className="red">a story</span></h2>
              <p className="lead">Meet Kanga, found injured and alone on a busy Bali road. Today, she&apos;s healthy, happy and loved.</p>
              <blockquote>
                &ldquo;Kanga was barely alive when we found her, starving, dehydrated and with a broken leg. After months of care, she transformed into the most joyful, affectionate dog. She now lives safely in our sanctuary.&rdquo;
                <footer>BARC rescue team</footer>
              </blockquote>
            </Reveal>
          </div>
        </section>

        <Donate />
        <Dogs />
        <About />
        <Gallery />

        <section className="section" data-screen-label="08 Voices">
          <Reveal className="head center"><h2 className="h2">Voices of <span className="red">hope</span></h2></Reveal>
          <Stagger className="voices" gap={0.12}>
            {VOICES.map((v) => (
              <Item key={v.name} whileHover={HOVER_LIFT}>
                <figure className={`voice ${v.tone === "yellow" ? "yellow-bg" : ""}`} style={{ height: "100%" }}>
                  <Quote color={v.tone === "yellow" ? "#163B33" : "#E30613"} />
                  <blockquote>{v.quote}</blockquote>
                  <figcaption>
                    <span className={`avatar ${v.avatar}`}>{v.initials}</span>
                    <span><b>{v.name}</b><small>{v.role}</small></span>
                  </figcaption>
                </figure>
              </Item>
            ))}
          </Stagger>
        </section>

        <section id="help" className="section" data-screen-label="09 Ways to help">
          <Reveal className="head center">
            <h2 className="h2">Ways you can <span className="red">help</span></h2>
            <p className="lead" style={{ maxWidth: 560 }}>There are many ways to make a difference in the lives of Bali&apos;s street dogs. Pick the one that fits you.</p>
          </Reveal>
          <Stagger className="help">
            <Item className="hcard redbg" whileHover={HOVER_LIFT}>
              <div className="icon-tile"><img src={HELP.donate} alt="" /></div>
              <h3>Donate</h3>
              <p>Make a one-time or monthly donation to fund rescues, food and medical care.</p>
              <FreqLink freq="once" className="btn btn-sm btn-white">Donate now</FreqLink>
            </Item>
            <Item className="hcard" whileHover={HOVER_LIFT}>
              <div className="icon-tile" style={{ background: "var(--mint)" }}><img src={HELP.adopt} alt="" /></div>
              <h3>Adopt a dog</h3>
              <p>Give a rescued, vet-checked dog a forever home in Bali or abroad.</p>
              <Link href="/dogs" className="btn btn-sm btn-green">Meet the dogs</Link>
            </Item>
            <Item className="hcard" whileHover={HOVER_LIFT}>
              <div className="icon-tile" style={{ background: "var(--butter)" }}><img src={HELP.sponsor} alt="" /></div>
              <h3>Sponsor a dog</h3>
              <p>Cover a sanctuary dog&apos;s food and care monthly and get regular updates.</p>
              <FreqLink freq="monthly" className="btn btn-sm btn-green">Sponsor monthly</FreqLink>
            </Item>
            <Item className="hcard" whileHover={HOVER_LIFT}>
              <div className="icon-tile" style={{ background: "var(--pink)" }}><img src={HELP.volunteer} alt="" /></div>
              <h3>Volunteer</h3>
              <p>Walk, feed and socialise dogs on site, or help remotely with campaigns.</p>
              <a href="#volunteer" className="btn btn-sm btn-green">Apply to volunteer</a>
            </Item>
          </Stagger>
          <Reveal className="ways">
            <div><b>Money donations</b>PayPal · Bank transfer</div>
            <div><b>Item donations</b>Dry food · Toys · Shelter · Medicine</div>
            <div><b>Virtual adoption</b>Adopt from anywhere in the world</div>
          </Reveal>
        </section>

        <Team />

        <Volunteer />

        <Cta />
      </main>

    </>
  );
}
