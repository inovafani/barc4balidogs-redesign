"use client";

import { AnimatePresence, motion, type HTMLMotionProps, type Variants } from "motion/react";
import { useEffect, type ReactNode } from "react";

export { MotionConfig } from "motion/react";

const ease = [0.2, 0, 0, 1] as const;

export const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Fades + lifts its children in once when scrolled into view. */
export function Reveal({ delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease, delay }}
      {...props}
    />
  );
}

/** Grid wrapper: children using the `item` variants animate in one after another. */
export function Stagger({ gap = 0.08, ...props }: HTMLMotionProps<"div"> & { gap?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...props}
    />
  );
}

export const Item = (props: HTMLMotionProps<"div">) => <motion.div variants={item} {...props} />;

/** Full-screen dialog layer: fades in, locks page scroll, closes on Escape or backdrop click. */
export function Overlay({
  open, onClose, label, className, children,
}: { open: boolean; onClose: () => void; label: string; className: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.classList.add("locked");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className={`overlay ${className}`}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Pop-in panel used inside an Overlay. */
export const Pop = (props: HTMLMotionProps<"div">) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.94, y: 24 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96, y: 12 }}
    transition={{ type: "spring", stiffness: 320, damping: 30 }}
    {...props}
  />
);
