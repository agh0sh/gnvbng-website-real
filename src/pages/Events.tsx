import { Link } from "react-router";
import { ArrowRight, CalendarDays, Facebook } from "lucide-react";
import PageHero from "@/components/PageHero";
import EventCard from "@/components/EventCard";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { facebookUrl } from "@/data/site";
import { events } from "@/data/events";

export default function Events() {
  usePageMeta(
    "2027 Events — Gainesville Bengali Association",
    "Celebrate with us throughout 2027 — Saraswati Puja, Holi, Poila Boishakh, Freshers' Welcome, Durga Puja, and cultural performances.",
  );

  return (
    <>
      <PageHero
        kicker="2027 Events"
        title="Yearly Events"
        sub="Celebrate with us throughout the year — a calendar of pujas, festivals, and gatherings."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {events.map((event, i) => (
              <Reveal key={event.id} delay={(i % 3) * 0.08}>
                <EventCard event={event} link={false} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="note-card">
              <CalendarDays
                size={26}
                aria-hidden="true"
                style={{ flexShrink: 0, color: "var(--gold)" }}
              />
              <p>
                <strong>Dates and locations are subject to change.</strong>{" "}
                Exact dates, venues, and volunteer sign-ups are announced in our{" "}
                <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
                  Facebook group
                </a>{" "}
                — follow along there, and reach out if you'd like to help make
                an event happen.
              </p>
            </div>
          </Reveal>

          <div
            style={{
              marginTop: "2.4rem",
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/events/archive" className="btn btn--outline">
              View Event Archive <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--maroon"
            >
              <Facebook size={17} aria-hidden="true" /> Event Announcements
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
