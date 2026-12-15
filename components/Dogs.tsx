import Link from "next/link";
import { DOGS } from "@/lib/data";
import DogCard from "./DogCard";
import { Arrow } from "./icons";
import { Reveal, Stagger } from "./motion";

/** Home preview: CSS caps the grid at two rows for any column count; the rest live on /dogs. */
export default function Dogs() {
  return (
    <section id="dogs" className="section" data-screen-label="05 Dogs">
      <Reveal className="head">
        <h2 className="h2">Our BARC&apos;ing <span className="red">babies</span></h2>
        <p className="lead">Tap a pup to meet them, then adopt, sponsor or book a visit. Tap the heart to save your favourites.</p>
      </Reveal>

      <Stagger className="dogs-grid dogs-home">
        {DOGS.slice(0, 10).map((d, i) => <DogCard key={d.slug} dog={d} i={i} />)}
      </Stagger>

      <Reveal className="view-more">
        <span><b>{DOGS.length} pups</b> are waiting for a home</span>
        <Link href="/dogs" className="btn btn-red">View more dogs <Arrow /></Link>
      </Reveal>
    </section>
  );
}
