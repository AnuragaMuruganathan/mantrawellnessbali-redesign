"use client";

/* eslint-disable @next/next/no-img-element */
import { useLayoutEffect, useRef } from "react";
import meta from "@/lib/images.json";

export type PicKey = keyof typeof meta;

type Meta = { w: number; ratio: number; widths: number[]; portrait?: { ratio: number; widths: number[] } };

type Props = {
  k: PicKey;
  alt: string;
  /** Server-side fallback; replaced on mount by the width the tile really needs. */
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
  fit?: "cover" | "contain";
};

const need = (r: DOMRect, ratio: number, fit: "cover" | "contain") =>
  `${Math.ceil(fit === "cover" ? Math.max(r.width, r.height * ratio) : Math.min(r.width, r.height * ratio))}px`;

/**
 * Pre-sized WebP files with a real srcSet (no runtime image optimisation).
 * With object-fit: cover a tall tile needs a wider file than its own width,
 * so once laid out the image sets `sizes` to max(width, height × ratio).
 * Images with a portrait crop (the hero) serve it to portrait screens,
 * so phones download a 640–1080px file instead of a wide landscape one.
 */
export default function Pic({ k, alt, sizes, priority, className, position, fit = "cover" }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const src = useRef<HTMLSourceElement>(null);
  const m = meta[k] as Meta;
  const largest = m.widths[m.widths.length - 1];
  const srcSet = m.widths.map((w) => `/img/${k}-${w}.webp ${w}w`).join(", ");
  const p = m.portrait;

  useLayoutEffect(() => {
    const img = ref.current;
    const box = p ? img?.parentElement?.parentElement : img?.parentElement;
    if (!img || !box) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      // Read layout in a frame of its own so it never forces a synchronous reflow.
      frame = requestAnimationFrame(() => {
        const r = box.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const a = need(r, m.ratio, fit);
        if (img.getAttribute("sizes") !== a) img.setAttribute("sizes", a);
        if (p && src.current) {
          const b = need(r, p.ratio, fit);
          if (src.current.getAttribute("sizes") !== b) src.current.setAttribute("sizes", b);
        }
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [fit, m.ratio, p]);

  const image = (
    <img
      ref={ref}
      src={`/img/${k}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={largest}
      height={Math.round(largest / m.ratio)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      draggable={false}
      className={className}
      style={{ objectPosition: position, objectFit: fit }}
    />
  );

  if (!p) return image;
  return (
    <picture className="pic">
      <source
        ref={src}
        media="(orientation: portrait)"
        srcSet={p.widths.map((w) => `/img/${k}-p${w}.webp ${w}w`).join(", ")}
        sizes={`max(100vw, ${Math.round(p.ratio * 100)}svh)`}
      />
      {image}
    </picture>
  );
}
