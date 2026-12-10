import Pic from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { PILLARS } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="sec" aria-labelledby="about-h">
      <div className="grid about">
        <div className="tile tile--text bg-sand about__text" data-reveal>
          <h2 id="about-h" data-split>
            <Split text="Welcome home" />
          </h2>
          <p className="lede">
            A tranquil, bamboo-clad sanctuary in Uluwatu where movement, recovery and community blend into one balanced rhythm.
          </p>
          <ul className="pillars fill">
            {PILLARS.map((p) => (
              <li className="pillar" key={p.t}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/icons/${p.icon}.webp`} alt="" width={52} height={52} loading="lazy" />
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="btn-row push">
            <a className="btn btn--teal" href="#suites">
              View the suites <Arrow />
            </a>
            <a className="btn btn--ghost-dark" href="#retreats">
              Retreats
            </a>
          </div>
        </div>
        <div className="tile tile--img about__aerial" style={{ gridArea: "aerial" }} data-reveal>
          <Pic k="about-aerial" alt="Aerial view of Mantra Wellness Bali with the bamboo dome, pool and garden" sizes="(min-width: 1100px) 42vw, 100vw" position="100% 0%" />
        </div>
        <div className="tile tile--img" style={{ gridArea: "waves" }} data-reveal>
          <Pic k="about-waves" alt="The Mantra wave logo over pool water" sizes="(min-width: 1100px) 25vw, 50vw" />
        </div>
        <div className="tile tile--img" style={{ gridArea: "shala" }} data-reveal>
          <Pic k="about-shala" alt="Stretching session under the bamboo arches of the yoga shala" sizes="(min-width: 1100px) 42vw, 50vw" />
        </div>
        <div className="tile tile--img" style={{ gridArea: "inhale" }} data-reveal>
          <Pic k="about-inhale" alt="Inhale confidence, exhale doubt, Namaste sane" sizes="(min-width: 1100px) 25vw, 50vw" />
        </div>
      </div>
    </section>
  );
}
