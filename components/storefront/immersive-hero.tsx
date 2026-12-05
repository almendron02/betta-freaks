"use client";

import { ArrowIcon } from "@/components/storefront/arrow-icon";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./brand-mark";

const logoRevealDuration = 1900;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smoothstep = (n: number) => n * n * (3 - 2 * n);

export function ImmersiveHero() {
  const root = useRef<HTMLElement>(null);
  const [showLogo, setShowLogo] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 700px)");
    const element = root.current;
    const home = element?.parentElement;
    const stage = element?.firstElementChild;
    if (!element || !home || !stage) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const deadzone = 50;
      const scroll = -element.getBoundingClientRect().top;
      const runway = Math.max(0, element.offsetHeight - stage.clientHeight);
      const p = reduced.matches ? 0 : clamp((scroll - deadzone) / Math.max(1, runway - deadzone));
      const join = clamp(p / .42);
      const grow = mobile.matches ? smoothstep(p) : clamp((p - .18) / .82);
      const reveal = mobile.matches
        ? smoothstep(clamp((grow - .65) / .3))
        : clamp((p - .72) / .22);
      home.style.setProperty("--join", String(join));
      home.style.setProperty("--grow", String(grow));
      home.style.setProperty("--lift", `${p * -105}svh`);
      home.style.setProperty("--reveal", String(reveal));
      home.style.setProperty("--hero-travel", `${Math.min(runway, Math.max(0, scroll))}px`);
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(draw); };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    reduced.addEventListener("change", update);
    mobile.addEventListener("change", update);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      reduced.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    const marks = ["/media/betta-mark-original.webp", "/media/betta-mark-texture.webp"].map(src => {
      const image = new window.Image();
      image.src = src;
      return image.decode().catch(() => {});
    });
    const heroImage = root.current?.querySelector("img");
    const heroAssets = Promise.all([document.fonts.ready, heroImage?.decode().catch(() => {})]);

    async function reveal() {
      if (!reduced) {
        await Promise.race([Promise.all(marks), wait(900)]);
        if (cancelled) return;
        setShowLogo(true);
        await wait(logoRevealDuration + 200);
      }
      await Promise.race([heroAssets, wait(1200)]);
      if (cancelled) return;
      setReady(true);
      document.documentElement.style.overflow = oldOverflow;
    }
    void reveal();
    return () => { cancelled = true; document.documentElement.style.overflow = oldOverflow; };
  }, []);

  return <>
    <noscript><style>{`.arrival-loader{display:none}.immersive-hero{height:100svh}@media(max-width:700px){.new-home .immersive-hero,.new-home .hero-sticky{height:var(--hero-compact-height);margin-bottom:0}.new-home .home-after-hero{padding-top:0}}`}</style></noscript>
    <div className={`arrival-loader ${ready ? "is-ready" : ""}`} aria-hidden="true">
      <div
        className={showLogo ? "loader-mark is-revealing" : "loader-mark"}
        style={{ animationDuration: `${logoRevealDuration}ms` }}
      ><BrandMark /></div>
    </div>
    <section className={`immersive-hero ${ready ? "hero-ready" : ""}`} ref={root} aria-label="Betta Freaks — extraordinary fish">
      <div className="hero-sticky">
        <div className="hero-eyebrows">
          <span>EST. 2026</span>
          <Link href="/collection">Explore our collection <ArrowIcon /></Link>
        </div>
        <h1 className="hero-type" aria-label="Premium fish">
          <span className="hero-premium">PREMIUM</span>
          <span className="hero-fish"><span>FI</span><span className="hero-gap" /><span>SH</span></span>
        </h1>
        <Link href="/collection?category=Bettas" className="hero-media" aria-label="Explore the betta collection" aria-describedby="hero-collection-title">
          <div className="hero-image">
            <Image src="/media/figma/butterfly-longfin.png" alt="Butterfly Longfin Halfmoon Male betta" fill sizes="100vw" preload />
          </div>
          <div className="hero-media-caption">
            <h2 id="hero-collection-title">Explore a collection of bettas, from marbled koi to flowing longfins.</h2>
            <span className="hero-shop">Explore bettas <b aria-hidden="true"><ArrowIcon /></b></span>
          </div>
        </Link>
        <a href="#collection" className="hero-scroll" aria-label="Scroll to the collection"><ArrowIcon direction="down" /></a>
      </div>
    </section>
  </>;
}
