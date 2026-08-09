import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { heroSlides } from "@/data/site";

const SLIDE_MS = 6000;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const timer = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex(((next % heroSlides.length) + heroSlides.length) % heroSlides.length);
  }, []);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, SLIDE_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  return (
    <section className="hero" aria-label="Highlights">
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

        <div className="hero__arrows">
          <button type="button" className="hero__arrow" onClick={prev} aria-label="Previous slide">
            <ArrowLeft size={20} />
          </button>
          <button type="button" className="hero__arrow" onClick={next} aria-label="Next slide">
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="hero__dots" role="tablist" aria-label="Slideshow dots">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              className={`dot${i === index ? " is-active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        <div className="hero__content">
          <div className="hero__card">
            <span className="kicker">Gainesville Bengali Association</span>
            <h1 className="hero__title">Celebrating Bengali Culture in Gainesville</h1>
            <p className="hero__sub">
              Festivals, music, language, and community — GNVBNG brings the heritage
              of Bengal to North Central Florida, and we'd love your help.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="nb-btn">
                Get Involved &amp; Volunteer
              </Link>
              <Link to="/events" className="nb-btn nb-btn--outline">
                Explore Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
