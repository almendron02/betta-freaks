import { ArrowIcon } from "@/components/storefront/arrow-icon";
import type { ReactNode } from "react";
import Link from "next/link";
import { CartProvider } from "@/components/cart/cart-provider";
import localFont from "next/font/local";
import { MorphNavigation } from "@/components/storefront/morph-navigation";
import { BrandMark } from "@/components/storefront/brand-mark";
import "./globals.css";
import "@/components/storefront/immersive-home.css";

const display = localFont({ src: "./fonts/archivo-black.ttf", variable: "--font-display", display: "swap" });

export const metadata = { title: "Betta Freaks", description: "Discover bettas, explore their colors, and find the essentials for their tanks." };
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="en" className={display.variable}><body><CartProvider>
    <MorphNavigation />
    <main>{children}</main>
    <footer className="site-end"><div className="end-links"><Link href="/" className="footer-brand" aria-label="Betta Freaks home"><BrandMark /></Link>
      <div><strong>Collection</strong><Link href="/collection?category=Bettas">Bettas</Link><Link href="/collection?category=Aquariums">Aquariums</Link><Link href="/collection?category=Food">Food</Link></div>
      <div><strong>Resources</strong><Link href="/#faq">Frequently asked questions</Link><Link href="/checkout">Checkout</Link></div>
      <div><strong>Company</strong><Link href="/about">About us</Link><Link href="/contact">Contact</Link></div></div>
      <div className="end-base"><span>© {new Date().getFullYear()} Betta Freaks</span><a href="https://www.youtube.com/@bettafreaks">YouTube <ArrowIcon /></a></div>
    </footer>
  </CartProvider></body></html>;
}
