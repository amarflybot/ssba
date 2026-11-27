import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/deployment";
import Icon from "./icon";
import { Brand } from "./header";
import { academy, whatsappLink } from "@/lib/content";
export function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </p>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro container">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function TrialCTA() {
  return (
    <section className="trial-cta">
      <div className="container trial-cta-inner">
        <div>
          <SectionLabel light>THE FIRST RALLY IS ON US</SectionLabel>
          <h2>
            Your next chapter.
            <br />
            <em>On our court.</em>
          </h2>
          <p>Meet the coaches. Feel the game. Find your starting point.</p>
        </div>
        <div className="trial-cta-actions">
          <Link className="button button-yellow" href="/trial">
            Let’s get you on court <Icon />
          </Link>
          <span>No experience needed. Just a little curiosity.</span>
        </div>
        <span className="court-mark" aria-hidden="true" />
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Brand light />
          <p>
            Better badminton.
            <br />
            Stronger habits. More you.
          </p>
          <p className="footer-small">
            Sumit Sadamate Badminton Academy
            <br />
            Pune, Maharashtra
          </p>
        </div>
        <div>
          <h3>Explore SSBA</h3>
          <Link href="/about">Our academy</Link>
          <Link href="/programmes">Training programmes</Link>
          <Link href="/coaches">Our coaches</Link>
          <Link href="/centres">Find your centre</Link>
          <Link href="/fees">Fee guide</Link>
          <Link href="/gallery">Life at SSBA</Link>
        </div>
        <div>
          <h3>Be part of it</h3>
          <Link href="/trial">Request a free trial</Link>
          <Link href="/careers">Coach with us</Link>
          <Link href="/partnership">Partner with us</Link>
          <Link href="/contact">Contact the team</Link>
        </div>
        <div className="footer-contact">
          <h3>Say hello</h3>
          <a href={academy.phoneHref}>
            {academy.phone} <Icon name="arrow" size={16} />
          </a>
          <a href={`mailto:${academy.email}`}>{academy.email}</a>
          <div className="socials">
            <a
              href={academy.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="SSBA on Instagram"
            >
              <Icon name="instagram" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with SSBA on WhatsApp"
            >
              <Icon name="send" />
            </a>
            <a href={academy.phoneHref} aria-label="Call SSBA">
              <Icon name="phone" />
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SSBA. Built around the game.</span>
        <Link href="/privacy">Privacy & your information</Link>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 700px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image
        src={assetPath(src)}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
      />
    </div>
  );
}
