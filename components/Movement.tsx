"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Pic from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { LINKS, MOVEMENT } from "@/lib/content";

type Key = keyof typeof MOVEMENT;
const KEYS = Object.keys(MOVEMENT) as Key[];
const ease = [0.22, 1, 0.36, 1] as const;

function Fade({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={id}
        className="fade"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default function Movement() {
  const [k, setK] = useState<Key>("pilates");
  const m = MOVEMENT[k];

  return (
    <section id="movement" className="sec" aria-labelledby="move-h">
      <div className="grid move">
        <div className="tile tile--text bg-white move__text" data-reveal>
          <h2 id="move-h" data-split>
            <Split text="Move with Mantra" />
          </h2>
          <p className="lede">Pilates, yoga, mobility, breathwork and dance with expert teachers and thoughtful schedules.</p>
          <div className="tabs" role="tablist" aria-label="Practice">
            {KEYS.map((key) => (
              <button
                key={key}
                id={`tab-${key}`}
                role="tab"
                className="tab"
                aria-selected={k === key}
                aria-controls="move-panel"
                tabIndex={k === key ? 0 : -1}
                onClick={() => setK(key)}
                onKeyDown={(e) => {
                  const at = KEYS.indexOf(k);
                  const to: Record<string, number> = { ArrowRight: at + 1, ArrowLeft: at - 1 + KEYS.length, Home: 0, End: KEYS.length - 1 };
                  if (!(e.key in to)) return;
                  e.preventDefault();
                  const next = KEYS[to[e.key] % KEYS.length];
                  setK(next);
                  document.getElementById(`tab-${next}`)?.focus();
                }}
              >
                {k === key && <motion.span layoutId="tab-pill" className="tab__pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span>{MOVEMENT[key].label}</span>
              </button>
            ))}
          </div>
          <div id="move-panel" className="panel" role="tabpanel" aria-labelledby={`tab-${k}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease }}>
                <p className="mantra">Mantra: {m.mantra}</p>
                <p className="lede">{m.line}</p>
                <ul className="price-list fill">
                  {m.classes.map(([n, p]) => (
                    <li key={n}>
                      <span>{n}</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="btn-row push">
            <a className="btn btn--teal" href={LINKS.whatsappClass} target="_blank" rel="noopener noreferrer">
              Book a class <Arrow />
            </a>
          </div>
        </div>

        <div className="tile tile--img move__main" data-reveal>
          <Fade id={m.main.k}>
            <Pic k={m.main.k} alt={m.main.alt} sizes="(min-width: 1100px) 42vw, 100vw" />
          </Fade>
        </div>
        <div className="tile tile--img move__side" data-reveal>
          <Fade id={m.side.k}>
            <Pic k={m.side.k} alt={m.side.alt} sizes="(min-width: 1100px) 42vw, 50vw" position="50% 35%" />
          </Fade>
        </div>
        <div className="tile move__teacher" data-reveal>
          <div className="portrait">
            <Fade id={m.teacher.k}>
              <Pic k={m.teacher.k} alt={`${m.teacher.name}, ${m.teacher.role}`} sizes="(min-width: 1100px) 24vw, 50vw" position="50% 25%" />
            </Fade>
          </div>
          <div className="who">
            <h3>{m.teacher.name}</h3>
            <small>{m.teacher.role}</small>
            <p>{m.teacher.line}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
