import { ArrowIcon } from "@/components/storefront/arrow-icon";
import Image from "next/image";
import Link from "next/link";
import { ImmersiveHero } from "@/components/storefront/immersive-hero";

const worlds = [
  { name: "Bettas", note: "A little obsession. A lot of personality.", src: "/media/figma/butterfly-longfin.png", href: "/collection?category=Bettas", className: "world-bettas" },
  { name: "Aquariums", note: "Build their own little universe.", src: "/media/catalog/aquarium-1.png", href: "/collection?category=Aquariums", className: "world-aquariums" },
  { name: "Food", note: "Good things come in small bites.", src: "/media/catalog/food-1.png", href: "/collection?category=Food", className: "world-food" },
  { name: "Snails", note: "Meet the rest of the tank.", src: "/media/showcase-snail.png", href: "/contact", className: "world-snails" },
];

export default function Home() {
  return <div className="new-home">
    <ImmersiveHero />
    <div className="home-after-hero">
      <section className="home-worlds" id="collection">
        <div className="world-intro">
          <h2>Explore the collection</h2>
          <p>Find your next betta, then make its tank feel like home with aquariums, food, and more.</p>
        </div>
        <div className="world-grid">{worlds.map(world => <Link className={`world-card ${world.className}`} href={world.href} key={world.name}><div className="world-card-top"><b aria-hidden="true"><ArrowIcon /></b></div><div className="world-image"><Image src={world.src} alt={world.name === "Bettas" ? "Butterfly betta with long blue and orange fins" : world.name} fill sizes="(max-width: 700px) 92vw, 47vw" /></div><div className="world-caption"><h3>{world.name}</h3><p>{world.note}</p></div></Link>)}</div>
      </section>
      <section className="home-manifesto">
        <div className="manifesto-content"><h2>For the ones who<br />stop. Stare.<br /><em>And stare again.</em></h2><div><p>Impossible colors. Unrepeatable patterns. A whole lot of character in a very small package.</p><p>Welcome to Betta Freaks. Find a fish that feels like you, and explore everything for its little world.</p><Link className="line-link" href="/about">This is our world <span><ArrowIcon /></span></Link></div></div>
      </section>
      <section id="faq" className="home-faq"><h2>Curious?<br />Good.</h2><div>{[
        ["What can I find in the collection?", "Explore bettas, aquariums, and food. For snails, get in touch to ask about availability."],
        ["What does Preview mean?", "Preview listings show sample products and prices while the live catalog is being prepared."],
        ["Can I place an order online?", "You can add items to your bag and review them at checkout. For now, contact Betta Freaks about purchasing."],
        ["How do I ask about a particular fish?", "Use the Contact page to reach us. Include the listing name so we can identify the specimen."],
      ].map(([question, answer]) => <details key={question} name="home-faq"><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <section className="home-outro"><Link href="/collection">GET<br />HOOKED.<b><ArrowIcon /></b></Link><p>Your next obsession is in the collection.</p></section>
    </div>
  </div>;
}
