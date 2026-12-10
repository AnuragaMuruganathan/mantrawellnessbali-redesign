/* eslint-disable @next/next/no-img-element */
import { LINKS, NAV } from "@/lib/content";
import { Instagram, LinkedIn, TikTok, YouTube } from "./Icons";

export default function Footer() {
  return (
    <footer className="ftr" id="footer">
      <div className="ftr__row">
        <a className="ftr__logo" href="#home" aria-label="Mantra Wellness Bali, back to top">
          <img src="/logo-landscape.webp" alt="Mantra Wellness Bali" width={400} height={109} loading="lazy" />
        </a>
        <nav className="ftr__nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ftr__social">
          <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href={LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
            <TikTok />
          </a>
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <YouTube />
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedIn />
          </a>
        </div>
      </div>
      <div className="ftr__base">
        <span>© 2026 Mantra Wellness Bali</span>
        <span>Pecatu, Uluwatu, Bali</span>
      </div>
    </footer>
  );
}
