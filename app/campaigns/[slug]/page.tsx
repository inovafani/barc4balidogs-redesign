/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Progress, Slideshow } from "@/components/bits";
import { CampCard } from "@/components/Campaigns";
import Donate from "@/components/Donate";
import { Arrow, Chevron, Paw } from "@/components/icons";
import { Item, Reveal, Stagger } from "@/components/motion";
import { Cta, Tagline } from "@/components/Shared";
import { CAMPAIGNS, pct, usd } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => CAMPAIGNS.map((c) => ({ slug: c.slug }));
// Both campaigns are prerendered and the whole page depends on the slug, so a blocking navigation is fine.
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = CAMPAIGNS.find((x) => x.slug === slug);
  return c ? { title: c.heading, description: c.intro ?? c.about[0].toString() } : {};
}

const EMPTY = [
  { tone: "butter", label: "Top donations", title: "Every campaign starts with one donation.", text: "Be the one to make it happen!", cta: "Be the first" },
  { tone: "mint", label: "Recent donors", title: "No recent donors listed yet.", text: "Be one of the first to make an impact!", cta: "Be the first donor" },
];

export default async function CampaignPage({ params }: Props) {
  const { slug } = await params;
  const c = CAMPAIGNS.find((x) => x.slug === slug);
  if (!c) notFound();
  const others = CAMPAIGNS.filter((x) => x !== c);

  return (
    <main>
      <section className="section" style={{ paddingTop: "clamp(20px,3vw,36px)" }}>
        <Link href="/campaigns" className="back"><Chevron dir="left" size={16} /> All campaigns</Link>
        <Reveal>
          <Slideshow images={c.slides} className="contact-hero">
            <div className="contact-hero-copy camp-hero-copy">
              {c.tagline && <Tagline>{c.tagline}</Tagline>}
              <h1 className="h2">{c.heading}</h1>
              {c.intro && <p>{c.intro}</p>}
            </div>
          </Slideshow>
        </Reveal>
        <Reveal className="meter" delay={0.15}>
          <div className="meter-nums">
            <span>Raised<b>{usd(c.raised)}</b></span>
            <span>Goal<b>{usd(c.goal)}</b></span>
            <span>Donations<b>{c.donations}</b></span>
          </div>
          <Progress label="Progress to goal" value={pct(c.raised, c.goal)} />
          <a href="#donate" className="btn btn-red">Donate now <Arrow /></a>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="cstory">
          <span className="cstory-paw" aria-hidden><Paw size={30} /></span>
          <h2 className="h2">About the <span className="red">campaign</span></h2>
          {c.about.map((b, i) =>
            typeof b === "string" ? <p key={i}>{b}</p> : <ul key={i} className="checks">{b.map((x) => <li key={x}>{x}</li>)}</ul>,
          )}
          {c.signoff && <div className="signoff"><b>{c.signoff[0]}</b><span>{c.signoff[1]}</span></div>}
        </Reveal>
      </section>

      <section className="section">
        <div className="hero-grid">
          <div className="duo">
            <Reveal className="hero-blob" initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 6 }} />
            <Reveal className="duo-main" delay={0.1} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
              <img src={c.side[0]} alt="" className="cover" loading="lazy" />
            </Reveal>
            {c.side[1] && (
              <Reveal className="duo-inset" delay={0.3} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: -5 }}>
                <img src={c.side[1]} alt="" className="cover" loading="lazy" />
              </Reveal>
            )}
            <div className="paw b" aria-hidden><Paw size={26} /></div>
          </div>
          <Reveal className="hero-copy">
            <Tagline>Ready to go</Tagline>
            <h2 className="h2">Donation <span className="green">details</span></h2>
            <div className="imgbox">
              <img src={c.details.img} alt="" loading="lazy" />
              <div>{c.details.text.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
            <ul className="checks one">{c.details.checks.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <Donate title={c.giveTitle} />

      <section className="section">
        <Reveal className="head center">
          <Tagline>Statistics</Tagline>
          <h2 className="h2">Campaign <span className="red">statistics</span></h2>
        </Reveal>
        <Stagger className="empties" gap={0.12}>
          {EMPTY.map((e) => (
            <Item key={e.label} className={`nodon tone-${e.tone}`} whileHover={{ y: -6, rotate: -0.6 }}>
              <span className="nodon-ico" aria-hidden><Paw size={28} /></span>
              <span className="pill-tag">{e.label}</span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              <a href="#donate" className="btn btn-red btn-sm">{e.cta} <Arrow /></a>
            </Item>
          ))}
        </Stagger>
      </section>

      {c.faq && (
        <section className="section">
          <div className="hero-grid">
            <div className="duo">
              <Reveal className="hero-blob green-blob" initial={{ opacity: 0, scale: 0.6, rotate: 20 }} whileInView={{ opacity: 1, scale: 1, rotate: -8 }} />
              <Reveal className="duo-main" delay={0.1} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
                <img src={c.faq.imgs[0]} alt="" className="cover" loading="lazy" />
              </Reveal>
              <Reveal className="duo-inset" delay={0.3} initial={{ opacity: 0, y: 40, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: 5 }}>
                <img src={c.faq.imgs[1]} alt="" className="cover" loading="lazy" />
              </Reveal>
            </div>
            <Reveal className="hero-copy">
              <Tagline>Frequently asked questions</Tagline>
              <h2 className="h2 faq-title">{c.faq.title}</h2>
              <div className="faq">
                {c.faq.items.map((f, i) => (
                  <details key={f.q} name="faq" open={i === 0}>
                    <summary>{f.q}<span className="pm" aria-hidden /></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {c.gallery && (
        <section className="section">
          <Stagger className="camp-gallery" gap={0.12}>
            {c.gallery.map((g, i) => (
              <Item key={g} className="camp-shot" style={{ rotate: i % 2 ? 2 : -2 }} whileHover={{ rotate: 0, scale: 1.02 }}>
                <img src={g} alt="Sanctuary renovation work" className="cover" loading="lazy" />
              </Item>
            ))}
          </Stagger>
        </section>
      )}

      <section className="section">
        <Reveal className="head center">
          <Tagline>Help the pups</Tagline>
          <h2 className="h2">Other <span className="green">campaigns</span></h2>
        </Reveal>
        <Stagger className="camp-cards solo" gap={0.12}>
          {others.map((o) => <CampCard key={o.id} c={o} />)}
        </Stagger>
      </section>

      <Cta />
    </main>
  );
}
