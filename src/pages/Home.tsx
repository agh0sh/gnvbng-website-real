import { Link } from "react-router";
import { ArrowRight, Download, Facebook, FileText } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";
import EventSpotlight from "@/components/EventSpotlight";
import EventCard from "@/components/EventCard";
import AlpanaDivider from "@/components/AlpanaDivider";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import {
  bylawsUrl,
  durgaPujoVideoId,
  facebookUrl,
  missionCards,
} from "@/data/site";
import { events, upcomingEvents } from "@/data/events";

const stats = [
  { num: "2010", label: "Community Founded" },
  { num: "501(c)(3)", label: "Registered Nonprofit" },
  { num: "6+", label: "Celebrations a Year" },
  { num: "100+", label: "Bengali Students at UF" },
];

export default function Home() {
  usePageMeta(
    "Gainesville Bengali Association — Celebrating Culture • Community • Tradition",
    "The Gainesville Bengali Association (GNVBNG) celebrates Bengali culture, community, and tradition in Gainesville, Florida — Durga Puja, Saraswati Puja, Holi, Poila Boishakh, and more.",
  );

  return (
    <>
      <HeroSlideshow />

      {/* Mission */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">What We Do</span>
              <h2 className="section-title">Our Mission</h2>
              <p className="section-sub">
                GNVBNG is a volunteer-run nonprofit devoted to celebrating,
                teaching, and sharing Bengali culture with the Gainesville
                community.
              </p>
            </div>
          </Reveal>
          <div className="grid grid--4">
            {missionCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="card card--hover mission-card">
                  <span className="mission-card__icon" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <h3 className="mission-card__title">{card.title}</h3>
                  <p className="mission-card__text">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <AlpanaDivider />
        </div>
      </section>

      {/* Stats */}
      <section
        className="section section--maroon"
        style={{ padding: "3.2rem 0" }}
      >
        <div className="container">
          <div className="stats">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div>
                  <div className="stat__num">{stat.num}</div>
                  <div className="stat__label">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Upcoming Event Spotlight</span>
              <h2 className="section-title">Mark Your Calendar</h2>
              <p className="section-sub">
                The celebrations that carry our year — from Saraswati Puja in
                February to Durga Puja in October.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <EventSpotlight events={upcomingEvents} />
          </Reveal>
        </div>
      </section>

      {/* All events */}
      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Celebrate With Us</span>
              <h2 className="section-title">Our Events</h2>
              <p className="section-sub">
                From Durga Puja to Poila Boishakh, our events bring the
                community together all year long.
              </p>
            </div>
          </Reveal>
          <div className="grid grid--3">
            {events.map((event, i) => (
              <Reveal key={event.id} delay={(i % 3) * 0.08}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Durga Pujo film */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Cultural Highlights</span>
              <h2 className="section-title">
                Relive Durga Pujo <span className="hl">2022</span>
              </h2>
              <p className="section-sub">
                A celebration of faith, culture, and community — our largest
                gathering of the year, on film.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="media-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${durgaPujoVideoId}`}
                title="Durga Pujo 2022 — Gainesville Bengali Association"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal>
            <div
              className="card card--hover bylaws-card"
              style={{ marginTop: "3rem" }}
            >
              <span className="bylaws-card__icon" aria-hidden="true">
                <FileText size={30} />
              </span>
              <div className="bylaws-card__text">
                <h3>GNVBNG Bylaws</h3>
                <p>
                  Review the governing document of the Gainesville Bengali
                  Association.
                </p>
              </div>
              <a
                href={bylawsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <Download size={17} aria-hidden="true" /> Download Bylaws
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Donate banner */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="banner">
              <div>
                <span className="kicker kicker--left">Support Us</span>
                <h2>Help Keep the Festivals Glowing</h2>
                <p>
                  As a nonprofit organization, we rely on the support of our
                  community to continue our mission. Every contribution keeps
                  the lamps lit.
                </p>
              </div>
              <div className="banner__actions">
                <Link to="/donate" className="btn btn--gold">
                  Donate <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost-light"
                >
                  <Facebook size={17} aria-hidden="true" /> Follow us on
                  Facebook
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
