"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Clock,
  ArrowUp,
  MessageCircle,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import Location from "./location";
import {
  company,
  industrialCategories,
  products,
  sectors,
  services,
  socialProfiles,
} from "@/lib/data";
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

const primary = industrialCategories.map((item) => ({
  name: item.name,
  href: item.href,
}));
const menus = [
  {
    name: "About",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Company overview", href: "/about#overview" },
      { name: "Our approach", href: "/about#approach" },
    ],
  },
  {
    name: "Operationals",
    links: [
      { name: "All services", href: "/services" },
      ...services.map((item) => ({
        name: item.name,
        href: "/services#" + item.name.toLowerCase(),
      })),
    ],
  },
  {
    name: "Sectors",
    links: sectors.map((item) => ({ name: item.name, href: "/#" + item.slug })),
  },
  { name: "Products", links: primary },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const path = usePathname();
  function close() {
    setActive("");
    setOpen(false);
  }
  useEffect(close, [path]);
  useEffect(() => {
    function outside(event: Event) {
      if (event.target instanceof Element && !event.target.closest(".header"))
        close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <>
      <div className="socials">
        {socialProfiles.map(({ name, url }) => {
          const icon =
            name === "LinkedIn" ? (
              <b>in</b>
            ) : (
              <Image
                width={16}
                height={16}
                alt={name}
                src={`/${name.toLowerCase()}.svg`}
              />
            );
          return url ? (
            <a
              href={url}
              key={name}
              aria-label={name}
              target="_blank"
              rel="noreferrer"
            >
              {icon}
            </a>
          ) : (
            <span
              key={name}
              title={name + " profile pending"}
              aria-disabled="true"
            >
              {icon}
            </span>
          );
        })}
      </div>
      <header
        className="header"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            const selector = active
              ? 'button[aria-expanded="true"].tab'
              : ".menu-toggle";
            event.currentTarget
              .querySelector<HTMLButtonElement>(selector)
              ?.focus();
            if (active) setActive("");
            else close();
          }
        }}
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest("a")) close();
        }}
      >
        <div className="container nav">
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

          <nav
            className={open ? "navigation open" : "navigation"}
            aria-label="Main navigation"
          >
            <Link href="/" aria-current={path === "/" ? "page" : undefined}>
              Home
            </Link>
            {menus.map(({ name, links }) => (
              <div key={name} className="menu-group">
                <button
                  className="tab"
                  aria-expanded={active === name}
                  onClick={() => setActive(active === name ? "" : name)}
                >
                  {name}
                  <ChevronDown size={14} />
                </button>
                {active === name && (
                  <div className={name === "Products" ? "panel wide" : "panel"}>
                    <div>
                      {name === "Sectors" && (
                        <small>Illustrative sectors</small>
                      )}
                      {links.map((link) => (
                        <Link key={link.name} href={link.href}>
                          {link.name}
                        </Link>
                      ))}
                    </div>
                    {name === "Products" && (
                      <div>
                        {products.map((item) => (
                          <Link key={item.slug} href={"/products/" + item.slug}>
                            {item.name}
                          </Link>
                        ))}
                        <Link href="/products">
                          <strong>View All Products →</strong>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact">Contact</Link>
          </nav>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => {
              setActive("");
              setOpen(!open);
            }}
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
    <footer className="work-footer">
      <div className="work-photo">
        <div className="container four">
          <div className="signature">
            <Image
              width={290}
              height={98}
              src="/images/logo-symbol.png"
              alt="KB"
            />
            <Image
              width={320}
              height={37}
              src="/images/logo-wordmark-full.png"
              alt="KB Engineering Enterprises Private Limited — Excellence in Every Dimension"
            />
          </div>
          <div>
            <h3>Quick Links</h3>
            {["Home", "About", "Services", "Products", "Contact"].map(
              (name) => (
                <Link
                  key={name}
                  href={name === "Home" ? "/" : "/" + name.toLowerCase()}
                >
                  <ArrowUpRight />
                  {name}
                </Link>
              ),
            )}
          </div>
          <div>
            <h3>Our Products</h3>
            {primary.map((item) => (
              <Link key={item.name} href={item.href}>
                <ArrowUpRight />
                {item.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Contact Us</h3>
            <a href={company.map}>
              <MapPin />
              {company.address}
            </a>
            <p>
              <Clock />
              9:00 AM – 6:00 PM
            </p>
            <a href={"mailto:" + company.email}>
              <Mail />
              {company.email}
            </a>
            <a href={"tel:" + company.phone.replaceAll(" ", "")}>
              <Phone />
              {company.phone}
            </a>
            <a href={company.whatsapp}>
              <MessageCircle />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <Location compact />
      <div className="container copyright">
        © {new Date().getFullYear()} {company.name}
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          <ArrowUp />
        </button>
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
