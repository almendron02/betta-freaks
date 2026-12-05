import { ArrowIcon } from "@/components/storefront/arrow-icon";
import Image from "next/image";
import Link from "next/link";
export default function About(){return <section className="chapter"><h1>People with<br/>a thing for bettas.</h1><p>Betta Freaks is a U.S. betta shop and specialist breeder. A ripple of blue across a pale tail, a flash of orange between speckles — those are the details that make us stop and look.</p><div className="feature"><Image src="/media/figma/about-betta.png" alt="Close view of a betta" width={540} height={420}/><div><h2>Look closer.</h2><p>Our collection brings individual fish together with the aquariums and food that go with them.</p><Link className="pill" href="/collection">Browse collection <ArrowIcon /></Link></div></div></section>}
