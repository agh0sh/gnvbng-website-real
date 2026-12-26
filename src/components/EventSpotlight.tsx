import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { CommunityEvent } from "@/data/events";
import { EventImage } from "@/components/EventCard";

const SPOTLIGHT_MS = 8000;

/** Rotating feature card for the year's celebrations, in calendar order. */
export default function EventSpotlight({
  events,
}: {
  events: CommunityEvent[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const goTo = useCallback(
    (next: number) =>
      setIndex(((next % events.length) + events.length) % events.length),
    [events.length],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % events.length),
      SPOTLIGHT_MS,
    );
    return () => window.clearInterval(timer);
  }, [events.length, paused, reduce]);

  const current = events[index];
  if (!current) return null;

  return (
    <article
      className="card spotlight"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="spotlight__media">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <EventImage event={current} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="spotlight__body" aria-live="polite">
        <span className="spotlight__date">
          <CalendarDays size={15} aria-hidden="true" /> {current.date}
        </span>
        <h3 className="spotlight__title">{current.name}</h3>
        <p className="spotlight__desc">{current.description}</p>
        <div className="spotlight__meta">
          <MapPin size={16} aria-hidden="true" /> {current.location}
        </div>
        <div className="spotlight__foot">
          <Link to="/events" className="btn btn--maroon btn--sm">
            See All Events <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <div className="dots">
            {events.map((event, i) => (
              <button
                key={event.id}
                type="button"
                className={`dot dot--dark${i === index ? " is-active" : ""}`}
                aria-label={`Show ${event.name}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
