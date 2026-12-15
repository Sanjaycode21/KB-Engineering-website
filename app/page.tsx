import Image from "next/image";
import Link from "next/link";
import { Layers, ArrowUpRight } from "lucide-react";
import { ProductGrid } from "@/components/site";
import { services } from "@/lib/data";

function SectionTitle({ label, title, accent }: { label: string; title: string; accent: string }) {
  return (
    <div className="division-title">
      <p><Layers aria-hidden />{label}</p>
      <h2>{title} <span>{accent}</span></h2>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main" className="kb-home">
      <section className="workshop">
        <Image src="/images/fabrication-service.png" alt="Welder at work in a fabrication workshop" fill priority sizes="100vw" />
        <div>
          <p>Welcome to K B Engineering</p>
          <h1>From engineering drawings<br /><span>to finished equipment</span></h1>
        </div>
      </section>
      <section>
        <SectionTitle label="About Us" title="Industrial fabrication in" accent="Ranipet, Tamil Nadu" />
        <div className="factory-view">
          <Image src="/images/client-heavy-structures.jpg" alt="Steel frame of an industrial building" fill sizes="100vw" />
          <div>
            <p><strong>K B Engineering Enterprises Private Limited</strong> provides engineering, procurement and fabrication services for industrial plants. Our work covers pressure vessels, heat exchangers, piping, duct systems and heavy steel structures.</p>
            <Link href="/about">More information <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section id="capabilities">
        <SectionTitle label="Our Services" title="Engineering, procurement" accent="and fabrication" />
        <div className="capability-grid">
          {services.map(service => (
            <Link href="/services" key={service.name}>
              <Image src={`/images/${service.image}`} alt={service.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
              <span>{service.name}<ArrowUpRight /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="catalogue">
        <SectionTitle label="Products" title="Industrial equipment" accent="and structures" />
        <ProductGrid />
        <Link className="all-products" href="/products">Explore all products <ArrowUpRight size={18} /></Link>
      </section>
    </main>
  );
}
