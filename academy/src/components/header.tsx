"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./icon";
export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      className={`brand ${light ? "brand-light" : ""}`}
      href="/"
      aria-label="SSBA - home"
    >
      <span className="brand-symbol">
        <svg viewBox="0 0 40 46" aria-hidden="true">
          <path d="m9 7 5-3 12 1 5 5-7 21-9-1Z" />
          <path d="m11 9 6 21m2-24 1 24m8-20-5 21M14 20l13 1M15 28l9 1" />
          <path d="M15 32c-5 11 11 15 12 2l-3-3Z" />
        </svg>
      </span>
      <span className="brand-word">
        SSBA<span>THE ACADEMY</span>
      </span>
    </Link>
  );
}
const nav = [
  ["/about", "Our academy"],
  ["/programmes", "Programmes"],
  ["/coaches", "Our coaches"],
  ["/centres", "Our centres"],
  ["/gallery", "Gallery"],
  ["/fees", "Fees"],
];
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === "Tab") {
        const elements = [
          button.current,
          ...Array.from(
            panel.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = elements[0],
          last = elements[elements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="topbar">
        <div className="container">
          <span>PUNE, MAHARASHTRA</span>
          <span>
            Good habits. Great rallies.{" "}
            <span className="topbar-extra">A game for life.</span>
          </span>
          <Link href="/contact">
            Let’s talk badminton <Icon name="arrow" size={13} />
          </Link>
        </div>
      </div>
      <header className="header">
        <div className="container nav-wrap">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={pathname.startsWith(href) ? "active" : ""}
                aria-current={pathname.startsWith(href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/trial" className="button button-small header-cta">
            Try a free session <Icon />
          </Link>
          <button
            ref={button}
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={25} />
          </button>
        </div>
        {open && (
          <div ref={panel} className="mobile-nav" id="mobile-nav">
            <nav aria-label="Mobile navigation">
              {nav.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname.startsWith(href) ? "page" : undefined}
                >
                  {label}
                  <Icon />
                </Link>
              ))}
              <Link href="/contact" onClick={() => setOpen(false)}>
                Contact us
                <Icon />
              </Link>
              <Link
                className="button"
                href="/trial"
                onClick={() => setOpen(false)}
              >
                Try a free session
                <Icon />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
