"use client";

import { ArrowIcon } from "@/components/storefront/arrow-icon";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { BrandMark } from "./brand-mark";

const groups = [
  { name: "Collection", title: "Find your kind of extraordinary.", image: "/media/figma/butterfly-longfin.png", links: [["All collections", "/collection"], ["Bettas", "/collection?category=Bettas"], ["Aquariums", "/collection?category=Aquariums"], ["Food", "/collection?category=Food"], ["Ask about snails", "/contact"]] },
  { name: "Our world", title: "A shared obsession.", image: "/media/figma/about-betta.png", links: [["About Betta Freaks", "/about"], ["Get in touch", "/contact"]] },
  { name: "Care & questions", title: "A good start for every fish.", image: "/media/catalog/aquarium-1.png", links: [["Frequently asked questions", "/#faq"], ["Ask about care & delivery", "/contact"], ["Explore tank essentials", "/collection?category=Aquariums"]] },
];

const mobileQuery = "(max-width: 700px)";
const isMobile = () => matchMedia(mobileQuery).matches;
const subscribeToMobile = (onChange: () => void) => {
  const query = matchMedia(mobileQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function MorphNavigation() {
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const returnToGroup = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const mobile = useSyncExternalStore(subscribeToMobile, isMobile, () => false);
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, hydrated } = useCart();
  const duration = reduced ? 0 : .65;
  const pendingClose = useRef<{ href?: string } | null>(null);
  const sheetOffset = mobile ? { x: 0, y: "100%", opacity: 1, scale: 1 } : { x: 60, y: 0, opacity: 0, scale: .94 };

  const closeMain = (href?: string) => {
    setOpen(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      dialog.current?.close();
      setActive(null);
      trigger.current?.focus({ preventScroll: true });
      if (href) router.push(href);
    }, duration * 1000);
  };

  const close = (href?: string) => {
    if (pendingClose.current) return;
    if (mobile && dialog.current?.querySelector(".nav-detail-panel")) {
      pendingClose.current = { href };
      returnToGroup.current = null;
      setActive(null);
      return;
    }
    closeMain(href);
  };

  const finishDetailExit = () => {
    if (pendingClose.current) {
      const { href } = pendingClose.current;
      pendingClose.current = null;
      closeMain(href);
    } else if (open && returnToGroup.current !== null) {
      const index = returnToGroup.current;
      returnToGroup.current = null;
      requestAnimationFrame(() => dialog.current?.querySelectorAll<HTMLButtonElement>(".morph-links button")[index]?.focus());
    }
  };

  const show = () => {
    clearTimeout(closeTimer.current);
    dialog.current?.showModal();
    setOpen(true);
  };

  useEffect(() => () => clearTimeout(closeTimer.current), []);
  useEffect(() => {
    const update = () => { if (header.current) header.current.dataset.scrolled = String(scrollY > 60); };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (active !== null && mobile) {
      dialog.current?.querySelector<HTMLButtonElement>(".nav-back")?.focus();
    }
  }, [active, mobile]);
  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = previous; };
  }, [open]);

  return <>
    <header className="morph-header" ref={header}>
      <Link href="/" className="morph-brand" aria-label="Betta Freaks home"><BrandMark /></Link>
      <span className="header-wordmark" aria-hidden="true">BETTA FREAKS</span>
      <div className="header-controls"><Link className="header-bag" href="/checkout">Bag <span>{hydrated ? itemCount : 0}</span></Link><button className="morph-trigger" ref={trigger} onClick={show} aria-label="Menu" aria-haspopup="dialog" aria-expanded={open} aria-controls="site-navigation"><span className="menu-label">Menu</span><i className="menu-dots" aria-hidden="true"><b /><b /></i></button></div>
    </header>
    <dialog ref={dialog} id="site-navigation" className="morph-dialog" aria-label="Main navigation" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <motion.div className="nav-main-panel" inert={mobile && active !== null} initial={false} animate={{ clipPath: open ? "inset(0% 0% 0% 0% round 24px)" : "inset(0% 0% calc(100% - 60px) calc(100% - 60px) round 40px)" }} transition={{ duration, ease: [.76, 0, .24, 1] }}>
        <div className="nav-panel-top"><button autoFocus className="nav-close" onClick={() => close()} aria-label="Close navigation"><span /><span /></button></div>
        <nav className="morph-links" aria-label="Main">
          {groups.map((group, index) => <button key={group.name} onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index} aria-controls="navigation-detail"><span>{group.name}</span><span className="nav-symbol">{active === index ? "−" : "+"}</span>{active === index && <motion.i className="nav-selection" layoutId="nav-selection" transition={{ type: "spring", stiffness: 350, damping: 34 }} />}</button>)}
          <Link href="/contact" onClick={() => close()} aria-current={pathname === "/contact" ? "page" : undefined}>Contact <span><ArrowIcon /></span></Link>
          <Link href="/checkout" onClick={() => close()}>Your bag <span>({hydrated ? itemCount : 0})</span></Link>
        </nav>
        <div className="nav-footnote"><Link href="/" onClick={() => close()}>Back to the surface <ArrowIcon /></Link><a href="https://www.youtube.com/@bettafreaks">YouTube <ArrowIcon /></a></div>
        <Link href="/collection" className="nav-feature" onClick={() => close()}><span>Browse bettas</span><Image src="/media/figma/butterfly-longfin.png" alt="Blue and orange butterfly betta" width={500} height={350} /><b><ArrowIcon /></b></Link>
      </motion.div>
      <AnimatePresence onExitComplete={finishDetailExit}>
      {open && active !== null && <motion.div
        id="navigation-detail"
        key="detail"
        className="nav-detail-panel"
        initial={sheetOffset}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        exit={sheetOffset}
        transition={{ duration: reduced ? 0 : .45, ease: [.22, 1, .36, 1] }}
      >
        <div className="nav-detail-top"><button className="nav-back" onClick={() => { returnToGroup.current = active; setActive(null); }}><ArrowIcon direction="left" /> Back to menu</button><button className="nav-detail-close" onClick={() => close()} aria-label="Close navigation">×</button></div>
        <AnimatePresence mode="wait"><motion.div className="nav-detail-content" key={active} initial={mobile ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={mobile ? undefined : { opacity: 0, y: -12 }} transition={{ duration: reduced ? 0 : .2 }}>
          <div className="nav-detail-photo"><Image src={groups[active].image} alt="" fill sizes="(max-width: 700px) 90vw, 48vw" /><span>{groups[active].name}</span></div>
          <div className="nav-detail-links"><h2>{groups[active].title}</h2>{groups[active].links.map(([label, href]) => <Link key={href} href={href} onNavigate={event => {
            if (mobile) {
              event.preventDefault();
              close(href);
            } else {
              close();
            }
          }}>{label}<span><ArrowIcon /></span></Link>)}</div>
        </motion.div></AnimatePresence>
      </motion.div>}</AnimatePresence>
    </dialog>
  </>;
}
