"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Pic from "./Pic";
import Waves from "./Waves";
import Split from "./Split";
import { Arrow, Star } from "./Icons";
import { HERO_SLIDES, LINKS } from "@/lib/content";
import meta from "@/lib/images.json";

/** Warm the next slide (the same file the browser will pick) so the crossfade never shows a blank frame. */
function warm(k: (typeof HERO_SLIDES)[number]["k"]) {
  const m = meta[k] as { widths: number[]; portrait?: { widths: number[] } };
  const portrait = m.portrait && window.matchMedia("(orientation: portrait)").matches;
  const img = new Image();
  img.sizes = portrait ? "max(100vw, 75svh)" : "max(100vw, 178svh)";
  img.srcset = portrait
    ? m.portrait!.widths.map((w) => `/img/${k}-p${w}.webp ${w}w`).join(", ")
    : m.widths.map((w) => `/img/${k}-${w}.webp ${w}w`).join(", ");
}

export default function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    // Wait until the first slide has painted, then fetch the next one in the background.
    const t = window.setTimeout(() => warm(HERO_SLIDES[(i + 1) % HERO_SLIDES.length].k), i === 0 ? 2500 : 0);
    return () => window.clearTimeout(t);
  }, [i, reduce]);

  const s = HERO_SLIDES[i];

  return (
    <section id="home" className="sec hero" aria-label="Welcome">
      <div className="hero__media">
        <AnimatePresence initial={false}>
          <motion.div
            key={s.k}
            className="hero__slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              style={{ width: "100%", height: "100%" }}
              initial={{ scale: reduce ? 1 : 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: "linear" }}
            >
              <Pic k={s.k} alt={s.alt} sizes="max(100vw, 178svh)" priority={i === 0} position={s.pos} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero__shade" />
      <div className="hero__inner">
        <div className="hero__copy">
          <h1 data-hero-title>
            <Split text="Make wellness your mantra" />
          </h1>
          <p className="hero__line" data-hero-fade>
            A wellness sanctuary in Pecatu, Uluwatu, for holistic health and a balanced, radiant life.
          </p>
          <div className="btn-row" data-hero-fade>
            <a className="btn btn--cream" href={LINKS.bookRooms} target="_blank" rel="noopener noreferrer">
              Book your stay <Arrow />
            </a>
            <a className="btn btn--ghost" href="#suites">
              Explore suites
            </a>
          </div>
        </div>
        <div className="hero__card" data-hero-fade>
          <div className="hero__stat">
            <strong>IDR 1,632K</strong>
            <span>Suites from, per night</span>
          </div>
          <div className="hero__stat">
            <strong>
              4.5
              <span className="stars" aria-hidden="true">
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </span>
            </strong>
            <span>103 Google reviews</span>
          </div>
        </div>
      </div>
      <Waves />
    </section>
  );
}
