"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/site";

const slides = [
  {
    eyebrow: "ENGINEERING / PROCUREMENT / FABRICATION",
    title: ["Integrated", "Engineering", "& Fabrication", "Solutions."],
    description:
      "Engineering, procurement and fabrication solutions for industrial equipment and process systems.",
    cta: "Explore Our Capabilities",
    href: "/services",
  },
  {
    eyebrow: "INDUSTRIAL EQUIPMENT / PROCESS SYSTEMS",
    title: ["Industrial", "Equipment", "& Process", "Systems."],
    description:
      "Explore skid mounted packages, process equipment, well testing units and power plant equipment.",
    cta: "Explore Our Products",
    href: "/products",
  },
  {
    eyebrow: "FABRICATION / MANUFACTURING / ASSEMBLY",
    title: ["Precision", "Fabrication", "& Package", "Assembly."],
    description:
      "Manufacturing and assembling industrial equipment, structures and packages around your project requirements.",
    cta: "Discuss Your Project",
    href: "/contact?service=Fabrication",
  },
];

export default function Hero() {
  const [active, setActive] = useState(1);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const section = useRef<HTMLElement>(null);
  const slide = slides[active];
  const [intro, setIntro] = useState(true);
  const [paused, setPaused] = useState(false);
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const finish = () => setIntro(false);
    if (
      window.location.hash ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      finish();
    const timeout = setTimeout(finish, 5200);
    const skip = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") finish();
    };
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("keydown", skip);
    };
  }, []);
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    if (intro || paused || !visible || !motionAllowed) video.pause();
    else
      video.play().catch(() => {
        if (video.paused) setPaused(true);
      });
  }, [intro, paused, visible, motionAllowed]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!media.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    updateMotion();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && !document.hidden),
      { threshold: 0.15 },
    );
    if (section.current) observer.observe(section.current);
    return () => {
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (intro || paused || focused || !visible || !motionAllowed) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % slides.length),
      8500,
    );
    return () => window.clearTimeout(timer);
  }, [intro, paused, active, focused, visible, motionAllowed]);

  function select(index: number) {
    setActive((index + slides.length) % slides.length);
  }

  return (
    <>
      {intro && (
        <div className="opening">
          <video
            autoPlay
            muted
            playsInline
            onEnded={() => setIntro(false)}
            onError={() => setIntro(false)}
            src="/KB-Opening.mp4"
            aria-label="KB Engineering — Excellence in Every Dimension"
          />
          <button onClick={() => setIntro(false)}>
            Skip intro <ArrowRight size={16} />
          </button>
        </div>
      )}
      <section
        className="hero"
        ref={section}
        aria-label="K B Engineering capabilities"
        aria-roledescription="carousel"
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            select(active + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        <div className="hero-photo">
          <video
            ref={film}
            muted
            playsInline
            loop
            poster="/images/film.jpg"
            src="/KB-Homepage-Clean.mp4"
            aria-hidden="true"
          />
        </div>
        <div className="hero-shade" />
        <div className="container hero-inner">
          <div
            className="hero-copy"
            aria-live={focused || !motionAllowed ? "polite" : "off"}
            aria-atomic="true"
          >
            <div
              key={active}
              className="hero-slide-copy"
              role="group"
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${slides.length}`}
            >
              <p className="eyebrow">{slide.eyebrow}</p>
              <h1>
                {slide.title.map((line, i) => (
                  <span className="hero-title-line" key={line}>
                    {i === 3 ? <em>{line}</em> : line}
                  </span>
                ))}
              </h1>
              <p className="hero-description">{slide.description}</p>
              <div className="hero-actions">
                <Button href={slide.href}>{slide.cta}</Button>
                <Link href="/contact" className="hero-secondary">
                  Request a Quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
          <div className="hero-caption">
            <small>AI-generated illustration</small>
            <div
              className="hero-controls"
              role="group"
              aria-label="Hero slide controls"
            >
              <button
                type="button"
                aria-label={
                  paused || !motionAllowed ? "Play video" : "Pause video"
                }
                onClick={() => {
                  setPaused(!paused && motionAllowed);
                  setMotionAllowed(true);
                }}
              >
                {paused || !motionAllowed ? (
                  <Play size={16} />
                ) : (
                  <Pause size={16} />
                )}
              </button>
              <strong className="hero-count">
                0{active + 1} / 0{slides.length}
              </strong>
              <div className="hero-dots">
                {slides.map((s, i) => (
                  <button
                    key={s.href}
                    type="button"
                    className={i === active ? "active" : ""}
                    aria-label={`Show slide ${i + 1}: ${s.title.join(" ")}`}
                    aria-pressed={i === active}
                    onClick={() => select(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => select(active - 1)}
              >
                <ChevronLeft size={21} />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => select(active + 1)}
              >
                <ChevronRight size={21} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
