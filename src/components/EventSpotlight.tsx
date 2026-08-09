import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import type { CommunityEvent } from "@/data/events";

const SPOTLIGHT_MS = 8000;

export default function EventSpotlight({ events }: { events: CommunityEvent[] }) {
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (next: number) => setIndex(((next % events.length) + events.length) % events.length),
    [events.length],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % events.length);
    }, SPOTLIGHT_MS);
    return () => window.clearInterval(timer);
  }, [events.length]);

  const current = events[index];

  if (!current) return null;

  return (
    <article className="spotlight" aria-live="polite">
      <div className="spotlight__media">
        <img src={current.image} alt={current.name} />
      </div>
      <div className="spotlight__body">
        <span className="spotlight__date">📅 {current.date}</span>
        <h3 className="spotlight__title">{current.name}</h3>
        <p className="spotlight__desc">{current.description}</p>
        <div className="spotlight__meta">
          <span>📍 {current.location}</span>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
          <Link to="/events" className="nb-btn nb-btn--ink nb-btn--sm">
            Learn More
          </Link>
          <div className="spotlight__dots" role="tablist" aria-label="Event spotlight dots">
            {events.map((event, i) => (
              <button
                key={event.id}
                type="button"
                className={`dot${i === index ? " is-active" : ""}`}
                aria-label={`Show ${event.name}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
