"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { company, industrialCategories } from "@/lib/data";
export function Button({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <Link className={`button ${outline ? "outline" : ""}`} href={href}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [term, setTerm] = useState("");
  const matches = [
    ...industrialCategories,
    ...["About", "Services", "Products", "Contact"].map(name => ({ name, href: "/" + name.toLowerCase() })),
  ].filter(item => item.name.toLowerCase().includes(term.trim().toLowerCase()));
  const productsMenu = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  useEffect(() => {
    function dismiss(event: Event) {
      const menu = productsMenu.current;
      if (menu && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <div className="brand-row">
        <Link href="/" aria-label="K B Engineering home" className="logo">
          <Image
            className="logo-symbol"
            src="/images/logo-symbol.png"
            alt=""
            width={2108}
            height={710}
            priority
          />
          <Image
            className="logo-wordmark"
            src="/images/logo-wordmark-full.png"
            alt="K B Engineering"
            width={2145}
            height={248}
            priority
          />
        </Link>
        <div className="brand-actions">
          <a href={company.whatsapp} aria-label="WhatsApp"><Phone /></a>
          <a href={`mailto:${company.email}`} aria-label="Email"><Mail /></a>
          <a href={company.map} aria-label="Directions"><MapPin /></a>
          <Link href="/contact">Enquire</Link>
        </div>
      </div>
      <header className="header">
      <div className="container nav">
        <nav
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              setOpen(false);
              if (productsMenu.current) productsMenu.current.open = false;
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && productsMenu.current?.open) {
              productsMenu.current.open = false;
              productsMenu.current.querySelector("summary")?.focus();
            }
          }}
          aria-label="Main navigation"
          className={open ? "navigation open" : "navigation"}
        >
          {["Home", "About", "Services", "Products", "Contact"].map((x) => x === "Products" ? (
            <details key={x} ref={productsMenu} className="kb-menu">
              <summary>Products</summary>
              <div>
                <Link href="/products">All products</Link>
                {industrialCategories.map((product) => (
                  <Link key={product.slug} href={product.href}>{product.name}</Link>
                ))}
              </div>
            </details>
          ) : (
            <Link
              aria-current={
                path === (x === "Home" ? "/" : `/${x.toLowerCase()}`)
                  ? "page"
                  : undefined
              }
              key={x}
              href={x === "Home" ? "/" : `/${x.toLowerCase()}`}
            >
              {x}
            </Link>
          ))}

        </nav>
        <button className="site-search" aria-label="Search website" aria-expanded={searching}
          onClick={() => { setSearching(!searching); setOpen(false); }}>
          {searching ? <X /> : <Search />}
        </button>
        {searching && (
          <div className="search-panel" onKeyDown={event => {
            if (event.key === "Escape") setSearching(false);
          }}>
            <input autoFocus value={term} placeholder="Search products and pages" aria-label="Search products and pages"
              onChange={event => setTerm(event.target.value)} />
            {matches.map(item => (
              <Link key={item.name} href={item.href} onClick={() => setSearching(false)}>{item.name}</Link>
            ))}
            {!matches.length && <p>No results found.</p>}
          </div>
        )}
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => { setOpen(!open); setSearching(false); }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Link href="/" className="kb-footer-logo">
            <Image src="/images/logo-symbol.png" width={145} height={49} alt="K B Engineering home" />
          </Link>
          <p>
            Engineering, procurement and fabrication.
            <br />
            Built around your industrial requirements.
          </p>
        </div>
        <div>
          <h3>Quick links</h3>
          {["About", "Services", "Products", "Contact"].map((x) => (
            <Link key={x} href={`/${x.toLowerCase()}`}>
              {x}
            </Link>
          ))}
        </div>
        <div>
          <h3>Our products</h3>
          {industrialCategories.map((x) => (
            <Link key={x.slug} href={x.href}>
              {x.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href={`mailto:${company.email}`}>
            <Mail size={15} />
            {company.email}
          </a>
          <a href="tel:+917339517139">
            <Phone size={15} />
            {company.phone}
          </a>
          <a href={company.map} target="_blank" rel="noreferrer">
            <MapPin size={18} />
            {company.address}
          </a>
          <a href={company.map} target="_blank" rel="noreferrer">
            Get directions <ArrowUpRight size={15} />
          </a>
          <p>Working hours: 9:00 AM – 6:00 PM</p>
          <a href={company.whatsapp}>
            WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <span>Industrial imagery includes client-supplied, stock and generated images.</span>
      </div>
    </footer>
  );
}
export function ProductGrid() {
  return (
    <div className="product-grid">
      {industrialCategories.map((p, i) => (
        <Link
          className={`product-card product-${i}`}
          href={p.href}
          key={p.slug}
        >
          <Image
            src={`/images/${p.image}.jpg`}
            alt={p.imageAlt}
            style={{
              objectPosition: "center",
              // Keep the supplied piping image's caption strip below the card.
              scale: p.slug === "piping" ? 1.25 : 1,
              transformOrigin: "center top",
            }}
            fill
            sizes="(max-width:600px) 90vw, (max-width:800px) 45vw, 33vw"
          />
          <div>
            <h3>{p.name}</h3>
            <span>
              <ArrowUpRight size={19} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: React.ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="intro-lines" aria-hidden="true" />
    </section>
  );
}
export function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="container">
        <div>
          <p className="eyebrow">YOUR NEXT PROJECT STARTS HERE</p>
          <h2>
            Let’s discuss our
            <br />
            next project.
          </h2>
          <p>
            Connect with K B Engineering to discuss your engineering,
            <br className="desktop-break" /> procurement and fabrication
            requirements.
          </p>
        </div>
        <div className="cta-actions">
          <Button href="/contact">Request a Quote</Button>
          <a className="text-link" href={company.whatsapp}>
            Contact on WhatsApp <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
