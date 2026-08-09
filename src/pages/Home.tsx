import { Link } from "react-router";
import { ArrowRight, Download, Facebook, FileText } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";
import EventSpotlight from "@/components/EventSpotlight";
import { usePageMeta } from "@/hooks/usePageMeta";
import { bylawsUrl, durgaPujoVideoId, facebookUrl, missionCards } from "@/data/site";
import { events, upcomingEvents } from "@/data/events";

export default function Home() {
  usePageMeta(
    "Gainesville Bengali Association — Celebrating Culture • Community • Tradition",
    "The Gainesville Bengali Association (GNVBNG) celebrates Bengali culture, community, and tradition in Gainesville, Florida.",
  );

  return (
    <>
      <HeroSlideshow />

      {/* Our Mission */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker">What We Do</span>
            <h2 className="section-title">Our Mission</h2>
            <p className="section-sub">
              GNVBNG is a volunteer-run nonprofit devoted to celebrating, teaching, and
              sharing Bengali culture with the Gainesville community.
            </p>
          </div>
          <div className="nb-grid nb-grid--4">
            {missionCards.map((card) => (
              <div key={card.title} className="nb-card nb-card--hover nb-card--tilt mission-card">
                <span className="mission-card__emoji" aria-hidden="true">
                  {card.emoji}
                </span>
                <h3 className="mission-card__title">{card.title}</h3>
                <p className="mission-card__text">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Highlights */}
      <section className="nb-section nb-section--alt">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--red">Cultural Highlights</span>
            <h2 className="section-title">
              Relive Durga Pujo <span className="hl hl--red">2022</span>
            </h2>
            <p className="section-sub">
              Check out this great video of Durga Pujo 2022 — a celebration of faith,
              culture, and community.
            </p>
          </div>
          <div className="media-frame">
            <iframe
              src={`https://www.youtube.com/embed/${durgaPujoVideoId}`}
              title="Durga Pujo 2022 — Gainesville Bengali Association"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Upcoming Event Spotlight */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--green">Upcoming Event Spotlight</span>
            <h2 className="section-title">Mark Your Calendar</h2>
            <p className="section-sub">
              One event at a time — the next celebration on the GNVBNG calendar, in
              order of when it happens.
            </p>
          </div>
          <EventSpotlight events={upcomingEvents} />
        </div>
      </section>

      {/* Our Events */}
      <section className="nb-section nb-section--alt">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker">Celebrate With Us</span>
            <h2 className="section-title">Our Events</h2>
            <p className="section-sub">
              From Durga Puja to Poila Boishakh, our events bring the community
              together all year long.
            </p>
          </div>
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
                  <Link
                    to="/events"
                    className="nb-btn nb-btn--outline nb-btn--sm"
                    style={{ alignSelf: "flex-start" }}
                  >
                    Learn More <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bylaws */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="nb-card nb-card--hover bylaws-card">
            <span className="bylaws-card__icon" aria-hidden="true">
              <FileText size={32} />
            </span>
            <div className="bylaws-card__text">
              <h3>GNVBNG Bylaws</h3>
              <p>
                Review the governing document of the Gainesville Bengali Association.
              </p>
            </div>
            <a href={bylawsUrl} target="_blank" rel="noopener noreferrer" className="nb-btn">
              <Download size={17} /> Download Bylaws
            </a>
          </div>
        </div>
      </section>

      {/* Donate banner */}
      <section className="nb-section" style={{ paddingTop: 0 }}>
        <div className="nb-container">
          <div className="donate-banner">
            <div>
              <span className="kicker">Support Us</span>
              <h2 className="section-title">Support Gainesville Bengali Association</h2>
              <p className="section-sub">
                As a nonprofit organization, we rely on the support of our community
                to continue our mission.
              </p>
            </div>
            <div className="donate-banner__actions">
              <Link to="/donate" className="nb-btn nb-btn--gold">
                Donate <ArrowRight size={17} />
              </Link>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn--outline"
                style={{ background: "rgba(255,255,255,0.14)", borderColor: "rgba(255,255,255,0.55)", color: "#fff" }}
              >
                <Facebook size={17} /> Follow us on Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
