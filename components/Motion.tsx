"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page motion, all inside each element's own section:
 *  - hero headline words rise inside their line box on load
 *  - tiles fade and rise once as their section enters (transform/opacity only)
 *  - section headings lift word by word
 * Also keeps --footer-h equal to the real footer height so the last
 * section and the footer always share one screen.
 */
export default function Motion() {
  useEffect(() => {
    const footer = document.getElementById("footer");
    if (!footer) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.ceil(footer.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "power3.out";

      gsap.from("[data-hero-title] .wi", { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.1 });
      gsap.from("[data-hero-fade]", { opacity: 0, y: 18, duration: 0.9, ease, stagger: 0.12, delay: 0.45 });

      document.querySelectorAll<HTMLElement>("section:not(#home)").forEach((sec) => {
        const tiles = sec.querySelectorAll<HTMLElement>("[data-reveal]");
        const words = sec.querySelectorAll<HTMLElement>("[data-split] .wi");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: sec, start: "top 82%", once: true },
          defaults: { ease },
        });
        tl.from(tiles, { opacity: 0, y: 26, duration: 0.6, stagger: { each: 0.06, from: "start" }, clearProps: "transform,opacity" });
        if (words.length) tl.from(words, { yPercent: 110, duration: 0.6, stagger: 0.05, ease: "expo.out", clearProps: "transform" }, 0.1);
      });

      // Images settle back into their tiles as the section arrives.
      document.querySelectorAll<HTMLElement>("section:not(#home) .tile--img > img").forEach((img) => {
        gsap.from(img, { scale: 1.12, duration: 1.2, ease: "power2.out", clearProps: "transform", scrollTrigger: { trigger: img, start: "top 92%", once: true } });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });

  return null;
}
