"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Pic from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { AMENITIES, LINKS, REASONS, SUITES } from "@/lib/content";

function Amenities({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="rail__track" aria-hidden={hidden || undefined}>
      {AMENITIES.map(([icon, label]) => (
        <li className="amenity" key={icon}>
          <img src={`/icons/${icon}.webp`} alt="" width={40} height={40} loading="lazy" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export default function Suites() {
  const [i, setI] = useState(0);
  const s = SUITES[i];

  return (
    <section id="suites" className="sec" aria-labelledby="suites-h">
      <div className="grid suites">
        <div className="tile tile--img suites__img" data-reveal>
          <AnimatePresence initial={false}>
            <motion.div
              key={s.k}
              className="fade"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Pic k={s.k} alt={s.alt} sizes="(min-width: 1100px) 60vw, 100vw" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="tile tile--text bg-teal suites__panel" data-reveal>
          <h2 id="suites-h" data-split>
            <Split text="Suites" />
          </h2>
          <p className="lede">Twelve boutique rooms for adults, with free buggy rides to Padang Padang beach.</p>
          <div className="suite-list fill" role="group" aria-label="Choose a suite">
            {SUITES.map((x, n) => (
              <button
                key={x.name}
                className="suite-btn"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                onMouseEnter={() => setI(n)}
                onFocus={() => setI(n)}
              >
                {n === i && <motion.span layoutId="suite-bg" className="suite-btn__bg" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                <strong>{x.name}</strong>
                <small>{x.specs}</small>
                <em>{x.price}</em>
              </button>
            ))}
          </div>
          <ul className="chips" aria-label="Why stay at Mantra">
            {REASONS.map((r) => (
              <li className="chip" key={r}>
                {r}
              </li>
            ))}
          </ul>
          <div className="btn-row push">
            <a className="btn btn--cream" href={LINKS.bookRooms} target="_blank" rel="noopener noreferrer">
              Book this suite <Arrow />
            </a>
          </div>
        </div>

        <div className="tile bg-stone rail" role="region" aria-label="Amenities and facilities">
          <Amenities />
          <Amenities hidden />
        </div>
      </div>
    </section>
  );
}
