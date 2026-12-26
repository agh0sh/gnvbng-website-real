import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/data/site";

const SLIDE_MS = 6500;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const goTo = useCallback(
    (next: number) =>
      setIndex(
        ((next % heroSlides.length) + heroSlides.length) % heroSlides.length,
      ),
    [],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  return (
    <section
      className="hero"
      aria-label="Gainesville Bengali Association highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero__slides">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.image}
            className={`hero__slide${i === index ? " is-active" : ""}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            role="img"
            aria-label={slide.alt}
            aria-hidden={i !== index}
          />
        ))}
        <div className="hero__scrim" aria-hidden="true" />

        <div className="container hero__content">
          <motion.div
            className="hero__card"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero__eyebrow">
              Gainesville Bengali Association · Est. 2010
            </span>
            <h1 className="hero__title">
              Celebrating <em>Bengali Culture</em> in Gainesville
            </h1>
            <p className="hero__sub">
              Festivals, music, language, and community — GNVBNG brings the
              heritage of Bengal to North Central Florida, and everyone is
              welcome at the table.
            </p>
            <div className="hero__actions">
              <Link to="/events" className="btn btn--gold">
                Explore Events <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--ghost-light">
                Get Involved &amp; Volunteer
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="hero__controls">
          <button
            type="button"
            className="hero__arrow"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
          >
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <div className="dots">
            {heroSlides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                className={`dot${i === index ? " is-active" : ""}`}
                aria-label={`Go to slide ${i + 1}: ${slide.alt}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero__arrow"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
          >
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>

        <svg
          className="hero__wave"
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 52 C 240 8, 480 8, 720 30 C 960 52, 1200 44, 1440 12 L1440 52 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
