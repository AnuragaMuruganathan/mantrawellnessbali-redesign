"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Pic from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { LINKS, RETREATS } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Retreats() {
  const [i, setI] = useState(0);
  const r = RETREATS[i];

  return (
    <section id="retreats" className="sec" aria-labelledby="ret-h">
      <div className="grid ret">
        <div className="tile tile--text bg-sand ret__list" data-reveal>
          <h2 id="ret-h" data-split>
            <Split text="Retreats" />
          </h2>
          <p className="lede">Signature seven-day journeys, or a retreat shaped with our wellness concierge.</p>
          <div className="ret-items fill" role="group" aria-label="Choose a retreat">
            {RETREATS.map((x, n) => (
              <button key={x.name} className="ret-btn" aria-pressed={n === i} onClick={() => setI(n)} onMouseEnter={() => setI(n)} onFocus={() => setI(n)}>
                {n === i && <motion.span layoutId="ret-bg" className="ret-btn__bg" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                <span>{x.name}</span>
                <small>From {x.rate}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="tile tile--img ret__img" data-reveal>
          <AnimatePresence initial={false}>
            <motion.div key={r.k} className="fade" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease }}>
              <Pic k={r.k} alt={r.alt} sizes="400px" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="tile tile--text bg-teal ret__detail" data-reveal>
          <p className="sr-only" aria-live="polite">
            {r.name}, from {r.rate} a night
          </p>
          <div className="panel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={r.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
              <h3>{r.name}</h3>
              <p className="ret__rate">From {r.rate} a night</p>
              <p className="lede">{r.line}</p>
              <ul className="incl fill">
                {r.incl.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="ret__note">Rates based on a 6-night, 7-day stay. Shorter stays are adjusted.</p>
            </motion.div>
          </AnimatePresence>
          </div>
          <div className="btn-row push">
            <a className="btn btn--cream" href={LINKS.whatsappRetreat} target="_blank" rel="noopener noreferrer">
              Check availability <Arrow />
            </a>
            <a className="btn btn--ghost" href={LINKS.whatsappHost} target="_blank" rel="noopener noreferrer">
              Host a retreat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
