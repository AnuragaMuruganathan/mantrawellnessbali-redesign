"use client";

import { useState } from "react";
import Pic from "./Pic";
import Split from "./Split";
import { Arrow, Chat, Mail, Phone, Pin, Plus } from "./Icons";
import { FAQ, LINKS } from "@/lib/content";

export default function Contact() {
  const [open, setOpen] = useState(0);

  return (
    <section id="contact" className="sec sec--last" aria-labelledby="contact-h">
      <div className="grid contact">
        <div className="tile tile--text bg-sand contact__info" data-reveal>
          <h2 id="contact-h" data-split>
            <Split text="Visit us" />
          </h2>
          <ul className="cards fill">
            <li className="wide">
              <Pin />
              <span className="lbl">Address</span>
              <span className="val">
                <a href={LINKS.maps} target="_blank" rel="noopener noreferrer">
                  Jl. Umpang Sari Padang Padang, Pecatu, South Kuta, Badung, Bali 80361
                </a>
              </span>
            </li>
            <li>
              <Chat />
              <span className="lbl">WhatsApp</span>
              <span className="val">
                <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">+62 817 1777 7361</a>
              </span>
            </li>
            <li>
              <Phone />
              <span className="lbl">Phone</span>
              <span className="val">
                <a href={LINKS.phoneOffice}>+62 361 620 9771</a>
              </span>
            </li>
            <li className="wide">
              <Mail />
              <span className="lbl">Email</span>
              <span className="val">
                <a href={LINKS.email}>hello@mantrawellnessbali.com</a>
              </span>
            </li>
          </ul>
          <div className="btn-row push">
            <a className="btn btn--teal" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp <Arrow />
            </a>
            <a className="btn btn--ghost-dark" href={LINKS.maps} target="_blank" rel="noopener noreferrer">
              Directions
            </a>
          </div>
        </div>

        <div className="tile tile--img contact__img" data-reveal>
          <Pic k="contact-lounge" alt="Daybed on a suite terrace among tropical plants" sizes="(min-width: 1100px) 26vw, 100vw" />
        </div>

        <div className="tile tile--text bg-teal" data-reveal>
          <h2 data-split>
            <Split text="Good to know" />
          </h2>
          <div className="faq fill">
            {FAQ.map((f, n) => {
              const isOpen = open === n;
              return (
                <div className="faq__item" key={f.q}>
                  <button className="faq__q" aria-expanded={isOpen} aria-controls={`faq-${n}`} id={`faq-q-${n}`} onClick={() => setOpen(isOpen ? -1 : n)}>
                    {f.q}
                    <Plus />
                  </button>
                  <div className="faq__a" id={`faq-${n}`} role="region" aria-labelledby={`faq-q-${n}`} data-open={isOpen} inert={!isOpen}>
                    <div>
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
