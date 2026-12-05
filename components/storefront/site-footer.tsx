import { ArrowIcon } from "@/components/storefront/arrow-icon";
import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer page-shell">
    <div><span>Betta Freaks</span><p>Live bettas and aquarium supplies.</p></div>
    <nav aria-label="Store information">
      <Link href="/account">My account <ArrowIcon /></Link><Link href="/faq">FAQ <ArrowIcon /></Link><Link href="/shipping">Shipping <ArrowIcon /></Link>
      <Link href="/live-arrival-guarantee">Live arrival <ArrowIcon /></Link><Link href="/store-credit-policy">Store credit <ArrowIcon /></Link>
      <Link href="/accessories">Aquarium care <ArrowIcon /></Link><Link href="/live-foods">Live foods <ArrowIcon /></Link>
      <Link href="/auth/sign-in?next=/owner">Owner sign in <ArrowIcon /></Link>
    </nav>
    <small>© {new Date().getFullYear()} Betta Freaks</small>
  </footer>;
}
