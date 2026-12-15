/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DogActions from "@/components/DogActions";
import DogCard, { FavButton } from "@/components/DogCard";
import { Arrow, Chevron, Paw } from "@/components/icons";
import { Reveal, Stagger } from "@/components/motion";
import { Cta } from "@/components/Shared";
import { DOGS } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => DOGS.map((d) => ({ slug: d.slug }));
// Every profile is prerendered and the whole page depends on the slug, so a blocking navigation is fine.
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dog = DOGS.find((d) => d.slug === slug);
  return dog ? { title: `Meet ${dog.name}`, description: `${dog.note}. Adopt, sponsor or visit ${dog.name} at the BARC sanctuary in Bali.` } : {};
}

const CHECKS = ["Vaccinated", "Sterilised", "Vet-checked & treated", "Loved by our team"];

export default async function DogPage({ params }: Props) {
  const { slug } = await params;
  const i = DOGS.findIndex((d) => d.slug === slug);
  if (i < 0) notFound();
  const N = DOGS.length;
  const dog = DOGS[i];
  const prev = DOGS[(i - 1 + N) % N];
  const next = DOGS[(i + 1) % N];
  const more = [1, 2, 3, 4].map((k) => DOGS[(i + k) % N]);

  return (
    <main>
      <section className="section profile-section">
        <Link href="/dogs" className="back"><Chevron dir="left" size={16} /> All dogs</Link>
        <div className="profile">
          <div className="profile-media">
            <Reveal className="hero-blob" initial={{ opacity: 0, scale: 0.6, rotate: -20 }} whileInView={{ opacity: 1, scale: 1, rotate: 6 }} />
            <Reveal className="profile-photo" initial={{ opacity: 0, scale: 0.88 }} whileInView={{ opacity: 1, scale: 1 }} delay={0.1}>
              <img src={dog.img} alt={dog.name} className="cover" />
            </Reveal>
            <FavButton dog={dog} className="fav big" />
            <div className="paw a" aria-hidden><Paw /></div>
            <div className="paw b" aria-hidden><Paw size={26} /></div>
          </div>

          <Reveal className="profile-copy" delay={0.15}>
            <span className="tag">Up for adoption</span>
            <h1>{dog.name}</h1>
            <p className="quote">&ldquo;{dog.note}&rdquo;</p>
            {dog.facts && <div className="facts">{dog.facts.map((f) => <span key={f}>{f}</span>)}</div>}
            <p className="lead">
              {dog.name} was rescued and is cared for at the BARC sanctuary in Ubud. Every BARC dog receives full veterinary care before going home.
            </p>
            <ul className="checks">{CHECKS.map((c) => <li key={c}>{c}</li>)}</ul>
            <DogActions name={dog.name} />
          </Reveal>
        </div>

        <nav className="prevnext" aria-label="More dogs">
          {([["Previous", prev], ["Next", next]] as const).map(([label, d]) => (
            <Link key={label} href={`/dogs/${d.slug}`} className={`pn ${label === "Next" ? "next" : ""}`}>
              <img src={d.img} alt="" />
              <span><small>{label}</small><b>{d.name}</b></span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="section">
        <Reveal className="head"><h2 className="h2">More pups to <span className="red">meet</span></h2></Reveal>
        <Stagger className="dogs-grid dogs-more">
          {more.map((d, k) => <DogCard key={d.slug} dog={d} i={k} />)}
        </Stagger>
        <Reveal className="view-more">
          <span><b>{N} pups</b> are waiting for a home</span>
          <Link href="/dogs" className="btn btn-red">See all dogs <Arrow /></Link>
        </Reveal>
      </section>

      <Cta />
    </main>
  );
}
