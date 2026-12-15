"use client";
/* eslint-disable @next/next/no-img-element -- remote WordPress images, served as-is */

import { AnimatePresence, motion, type HTMLMotionProps } from "motion/react";
import Link from "next/link";
import type { Dog } from "@/lib/data";
import { toggleFav, useFavs } from "@/lib/favs";
import { Arrow } from "./icons";
import { item } from "./motion";

const TONES = ["pink", "mint", "butter", "sand"];

export function FavButton({ dog, className = "fav" }: { dog: Dog; className?: string }) {
  const on = useFavs().includes(dog.slug);
  return (
    <motion.button
      type="button"
      className={className}
      aria-pressed={on}
      aria-label={on ? `Remove ${dog.name} from favourites` : `Save ${dog.name} to favourites`}
      onClick={() => toggleFav(dog.slug)}
      whileTap={{ scale: 0.8 }}
    >
      <motion.svg
        key={String(on)}
        width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"
        fill={on ? "#E30613" : "none"} stroke={on ? "#E30613" : "currentColor"} strokeWidth="2"
        initial={{ scale: on ? 0.3 : 1 }} animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 14 }}
      >
        <path d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.3 3.3 4.5 7 4.5c2 0 3.6 1.1 5 2.8 1.4-1.7 3-2.8 5-2.8 3.7 0 5.9 3.8 4.5 7.2C19.5 16.4 12 21 12 21z" />
      </motion.svg>
      <AnimatePresence>
        {on && (
          <motion.i className="burst" initial={{ scale: 0.4, opacity: 0.9 }} animate={{ scale: 2.2, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} />
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/** A dog tile: the whole card links to the dog's profile; the heart saves it. */
export default function DogCard({ dog, i, ...motionProps }: { dog: Dog; i: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      variants={item}
      className="dog"
      whileHover={{ y: -6, rotate: i % 2 ? 0.8 : -0.8, boxShadow: "0 22px 40px rgba(22,59,51,.14)" }}
      {...motionProps}
    >
      <Link href={`/dogs/${dog.slug}`} className="dog-link" aria-label={`Meet ${dog.name}`}>
        <div className={`frame tone-${TONES[i % TONES.length]}`}>
          <img src={dog.img} alt={dog.name} className="cover" loading="lazy" />
          <span className="badge">Up for adoption</span>
        </div>
        <div className="meta">
          <div><div className="name">{dog.name}</div><div className="note">{dog.note}</div></div>
          <span className="meet">Meet <Arrow size={14} /></span>
        </div>
      </Link>
      <FavButton dog={dog} />
    </motion.div>
  );
}
