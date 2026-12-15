import type { Metadata } from "next";
import { Slideshow } from "@/components/bits";
import ContactForm from "@/components/ContactForm";
import { Item, Reveal, Stagger } from "@/components/motion";
import ThemeIcon, { type ThemeIconName } from "@/components/ThemeIcon";
import { CONTACT, CONTACT_SLIDES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact BARC in Ubud, Bali: visit the sanctuary, email us or message us on WhatsApp.",
};

// Same three cards as the original contact page (links corrected to the real email and WhatsApp).
const CARDS: { icon: ThemeIconName; tone: string; title: string; text: string; href: string; external?: boolean }[] = [
  { icon: "pin", tone: "red", title: "Our address", text: CONTACT.address, href: "https://goo.gl/maps/gRJ5fj5A2jFLoR4i6", external: true },
  { icon: "email", tone: "yellow", title: CONTACT.email, text: "Email us anytime for any enquiries", href: `mailto:${CONTACT.email}` },
  { icon: "phoneCall", tone: "green", title: `WhatsApp ${CONTACT.phone}`, text: "Call us", href: CONTACT.whatsapp, external: true },
];

export default function ContactPage() {
  return (
    <main>
      <section className="section" style={{ paddingTop: "clamp(20px,3vw,36px)" }}>
        <Reveal>
          <Slideshow images={CONTACT_SLIDES} className="contact-hero">
            <div className="contact-hero-copy">
              <h1 className="h2">Contact <span className="yellow">us</span></h1>
              <p>Get in touch and let us know how you&apos;d like to donate for the dogs, or contact us if you need any more information.</p>
            </div>
          </Slideshow>
        </Reveal>
        <Stagger className="contact-cards lifted" gap={0.1}>
          {CARDS.map((c, i) => (
            <Item key={c.title} whileHover={{ y: -8, rotate: i === 1 ? 0 : i ? 1 : -1 }}>
              <a href={c.href} className={`ccard ${c.tone}`} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ccard-icon"><ThemeIcon name={c.icon} size={34} color="#fff" /></span>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </a>
            </Item>
          ))}
        </Stagger>
      </section>

      <section className="section" style={{ paddingBottom: "clamp(64px,8vw,104px)" }}>
        <div className="apply">
          <Reveal className="map-card">
            <iframe
              loading="lazy"
              src="https://maps.google.com/maps?q=jalan%20sandat%20no.24%20ubud%20bali&t=m&z=15&output=embed&iwloc=near"
              title="Map: Jalan Sandat No. 24, Ubud, Bali"
            />
          </Reveal>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
