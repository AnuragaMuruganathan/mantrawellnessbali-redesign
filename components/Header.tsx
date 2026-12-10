"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { LINKS, NAV } from "@/lib/content";
import { Arrow } from "./Icons";

function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Highlight the section in view.
  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lock page scroll while the phone menu is open; close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      // Let the menu unmount and the body scroll unlock before scrolling.
      requestAnimationFrame(() => requestAnimationFrame(() => goTo(id)));
    } else goTo(id);
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="hdr">
        <a className="hdr__logo" href="#home" onClick={(e) => onNav(e, "home")} aria-label="Mantra Wellness Bali, home">
          <img src="/logo-landscape.webp" alt="Mantra Wellness Bali" width={400} height={109} />
        </a>
        <nav className="hdr__nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="hdr__link" aria-current={active === n.id ? "location" : undefined} onClick={(e) => onNav(e, n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--teal hdr__book" href={LINKS.bookRooms} target="_blank" rel="noopener noreferrer">
          Book now <Arrow />
        </a>
        <button className="hdr__burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </header>
      {open && (
        <nav id="mnav" className="mnav" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => onNav(e, n.id)}>
              {n.label}
            </a>
          ))}
          <a className="btn btn--teal" href={LINKS.bookRooms} target="_blank" rel="noopener noreferrer">
            Book now <Arrow />
          </a>
        </nav>
      )}
    </>
  );
}
