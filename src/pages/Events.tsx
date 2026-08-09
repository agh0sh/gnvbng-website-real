import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { events } from "@/data/events";

export default function Events() {
  usePageMeta(
    "2026 Events — Gainesville Bengali Association",
    "Celebrate with us throughout the year — Durga Puja, Saraswati Puja, Holi, Poila Boishakh, Freshers' Welcome, and cultural performances.",
  );

  return (
    <>
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">2026 Events</span>
          <h1 className="page-hero__title">Yearly Events</h1>
          <p className="page-hero__sub">Celebrate with us throughout the year.</p>
        </div>
      </section>

      <section className="nb-section">
        <div className="nb-container">
          <div className="nb-grid nb-grid--3">
            {events.map((event) => (
              <article key={event.id} className="nb-card nb-card--hover event-card">
                <div className="event-card__media">
                  <img src={event.image} alt={event.name} loading="lazy" />
                </div>
                <div className="event-card__body">
                  <h3 className="event-card__title">{event.name}</h3>
                  <div className="event-card__meta">
                    <span>📅 {event.date}</span>
                    <span>📍 {event.location}</span>
                  </div>
                  <p className="event-card__desc">{event.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div
            className="nb-card"
            style={{
              marginTop: "2rem",
              padding: "1.2rem 1.5rem",
              display: "flex",
              gap: "0.8rem",
              alignItems: "flex-start",
              background: "var(--nb-muted)",
            }}
          >
            <span style={{ fontSize: "1.4rem" }} aria-hidden="true">
              📅
            </span>
            <p className="section-sub" style={{ margin: 0 }}>
              Dates and locations are subject to change. Follow our Facebook page for
              announcements, and reach out if you'd like to volunteer or get involved.
            </p>
          </div>

          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <Link to="/events/archive" className="nb-btn nb-btn--outline">
              View Event Archive <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
