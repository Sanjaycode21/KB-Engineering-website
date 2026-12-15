import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/hero";
import { Button, ProductGrid } from "@/components/site";

const destinations = [
  { title: "About Us", href: "/about", image: "client-heavy-structures" },
  { title: "Our Services", href: "/services", image: "welding" },
  { title: "Products", href: "/products", image: "client-heat-exchangers" },
  { title: "Contact Us", href: "/contact", image: "engineering" },
];

export default function Home() {
  return (
    <main id="main" className="kb-home">
      <Hero />
      <nav className="kb-links" aria-label="Explore K B Engineering">
        {destinations.map(({ title, href, image }) => (
          <Link key={href} href={href}>
            <Image src={`/images/${image}.jpg`} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" />
            <span>{title}<ArrowUpRight aria-hidden size={24} /></span>
          </Link>
        ))}
      </nav>
      <section className="container kb-products" aria-labelledby="products-title">
        <div className="kb-heading">
          <div>
            <p className="eyebrow">K B Engineering · Ranipet, Tamil Nadu</p>
            <h2 id="products-title">Industrial equipment &amp; structures</h2>
          </div>
          <Button href="/products">All products</Button>
        </div>
        <ProductGrid />
      </section>
    </main>
  );
}
