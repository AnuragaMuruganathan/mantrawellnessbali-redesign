import Pic, { type PicKey } from "./Pic";
import Split from "./Split";
import { Arrow } from "./Icons";
import { LINKS } from "@/lib/content";

const TILES: { k: PicKey; area: string; alt: string; pos?: string }[] = [
  { k: "cafe-lobby", area: "lobby", alt: "Lobby cafe bar with stools and the Mantra wave mural", pos: "40% 50%" },
  { k: "cafe-acai", area: "acai", alt: "Island acai bowl topped with fruit and granola" },
  { k: "cafe-matcha", area: "matcha", alt: "Matcha latte with leaf art" },
  { k: "shop-tees", area: "tees", alt: "Mantra apparel on hangers in the shop" },
  { k: "cafe-roll", area: "roll", alt: "Cinnamon roll on a green plate" },
  { k: "cafe-fruit", area: "fruit", alt: "Fresh tropical fruit platter" },
  { k: "shop-skincare", area: "skin", alt: "Djamu Djamu skincare on a wooden shelf" },
];

const SHOP = ["Sunscreen and skincare", "Local apparel", "Books and journals", "Yoga mats", "Seasonal gifts"];

export default function Cafe() {
  return (
    <section id="cafe" className="sec" aria-labelledby="cafe-h">
      <div className="grid cafe">
        <div className="tile tile--text bg-stone cafe__text" data-reveal>
          <h2 id="cafe-h" data-split>
            <Split text="Cafe and shop" />
          </h2>
          <p className="lede">Acai bowls, matcha and nourishing bites in a calm lobby cafe, plus a curated shop for the beach and beyond.</p>
          <ul className="chips">
            {SHOP.map((s) => (
              <li className="chip chip--dark" key={s}>
                {s}
              </li>
            ))}
          </ul>
          <div className="btn-row push">
            <a className="btn btn--teal" href={`${LINKS.whatsapp}?text=Hi%20Mantra%20Cafe%2C%20I%27d%20like%20to%20order`} target="_blank" rel="noopener noreferrer">
              Order on WhatsApp <Arrow />
            </a>
          </div>
        </div>
        {TILES.map((t) => (
          <div key={t.k} className={`tile tile--img${t.area === "lobby" ? " cafe__lobby" : ""}`} style={{ gridArea: t.area }} data-reveal>
            <Pic k={t.k} alt={t.alt} sizes={t.area === "lobby" ? "(min-width: 1100px) 28vw, 100vw" : "(min-width: 1100px) 19vw, 50vw"} position={t.pos} />
          </div>
        ))}
      </div>
    </section>
  );
}
