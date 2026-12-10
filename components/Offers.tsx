/* eslint-disable @next/next/no-img-element */
import Pic from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { LINKS, OFFERS } from "@/lib/content";

export default function Offers() {
  return (
    <section id="offers" className="sec" aria-labelledby="off-h">
      <div className="grid off">
        <div className="tile tile--text bg-olive off__head" data-reveal>
          <h2 id="off-h" data-split>
            <Split text="Exclusive offers" />
          </h2>
          <p className="lede" style={{ color: "var(--teal-d)" }}>
            Curated ways to relax, recharge and reconnect. Terms and conditions apply.
          </p>
        </div>

        <div className="tile bg-teal off__app" data-reveal>
          <div className="qr">
            <a href={LINKS.appIos} target="_blank" rel="noopener noreferrer" aria-label="Mantra Bali app for iPhone">
              <img src="/qr-ios.png" alt="" width={64} height={64} loading="lazy" />
            </a>
            <a href={LINKS.appAndroid} target="_blank" rel="noopener noreferrer" aria-label="Mantra Bali app for Android">
              <img src="/qr-android.png" alt="" width={64} height={64} loading="lazy" />
            </a>
          </div>
          <div>
            <h3>Get the Mantra Bali app</h3>
            <p>Use code MYMANTRA for a special movement price.</p>
            <div className="badges">
              <a href={LINKS.appIos} target="_blank" rel="noopener noreferrer">
                <img src="/badge-appstore.webp" alt="Download on the App Store" width={480} height={143} loading="lazy" />
              </a>
              <a href={LINKS.appAndroid} target="_blank" rel="noopener noreferrer">
                <img src="/badge-googleplay.webp" alt="Get it on Google Play" width={480} height={143} loading="lazy" />
              </a>
            </div>
          </div>
        </div>

        {OFFERS.map((o, n) => (
          <article className="tile offer" key={o.name} style={{ gridArea: `c${n + 1}` }} data-reveal>
            <div className="offer__img">
              <Pic k={o.k} alt={o.alt} sizes="(min-width: 1100px) 33vw, 100vw" position={o.k === "offer-endyear" ? "50% 0%" : "50% 50%"} />
            </div>
            <div className="offer__body">
              <div className="offer__top">
                <h3>{o.name}</h3>
                <a className="btn btn--teal btn--sm" href={o.href} target="_blank" rel="noopener noreferrer" aria-label={`Book ${o.name}`}>
                  Book <Arrow />
                </a>
              </div>
              <p className="offer__when">{o.when}</p>
              <p>{o.line}</p>
              <p className="offer__incl">{o.incl}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
