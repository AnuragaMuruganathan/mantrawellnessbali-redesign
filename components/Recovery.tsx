/* eslint-disable @next/next/no-img-element */
import Pic from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { LINKS, PASSES } from "@/lib/content";

const FACTS = [
  ["dry_sauna", "Dry sauna for up to 12"],
  ["cold_plunge", "Cold plunge contrast therapy"],
  ["spa_massage", "Therapy and massage room"],
  ["coworking_space", "Calm co-working, fast Wi-Fi"],
];

export default function Recovery() {
  return (
    <section id="recovery" className="sec" aria-labelledby="rec-h">
      <div className="grid rec">
        <div className="tile tile--text bg-sand rec__text" data-reveal>
          <h2 id="rec-h" data-split>
            <Split text="Recovery redefined" />
          </h2>
          <p className="lede">Ancient healing wisdom meets modern science to ease inflammation, boost circulation and restore balance.</p>
          <ul className="rec__facts fill">
            {FACTS.map(([icon, label]) => (
              <li className="fact" key={icon}>
                <img src={`/icons/${icon}.webp`} alt="" width={44} height={44} loading="lazy" />
                <p>{label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="tile tile--text bg-teal rec__passes" data-reveal>
          <h3>Recovery passes</h3>
          <ul className="price-list fill">
            {PASSES.map(([n, p]) => (
              <li key={n}>
                <span>{n}</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="btn-row push">
            <a className="btn btn--olive btn--sm" href={LINKS.whatsappRecovery} target="_blank" rel="noopener noreferrer">
              Book a session <Arrow />
            </a>
          </div>
        </div>

        <div className="tile tile--img" style={{ gridArea: "plunge" }} data-reveal>
          <Pic k="rec-plunge" alt="Sauna and cold plunge house in the garden" sizes="(min-width: 1100px) 24vw, 50vw" position="62% 50%" />
        </div>
        <div className="tile tile--img" style={{ gridArea: "pool" }} data-reveal>
          <Pic k="rec-pool" alt="Sun loungers beside the lotus pool" sizes="(min-width: 1100px) 24vw, 50vw" position="50% 60%" />
        </div>
        <div className="tile tile--img" style={{ gridArea: "cowork" }} data-reveal>
          <Pic k="rec-cowork" alt="Co-working space under a bamboo roof" sizes="(min-width: 1100px) 26vw, 50vw" position="50% 70%" />
        </div>
        <div className="tile tile--img" style={{ gridArea: "therapy" }} data-reveal>
          <Pic k="rec-shower" alt="Outdoor shower beside the Mantra Wellness logo wall" sizes="(min-width: 1100px) 24vw, 50vw" position="100% 50%" />
        </div>
      </div>
    </section>
  );
}
