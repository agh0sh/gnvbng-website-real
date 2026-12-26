import { Link } from "react-router";
import { ArrowRight, Facebook, HeartHandshake } from "lucide-react";
import PageHero from "@/components/PageHero";
import AlpanaDivider from "@/components/AlpanaDivider";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { aboutImages, facebookUrl, valuesCards } from "@/data/site";

export default function About() {
  usePageMeta(
    "About GNVBNG — Gainesville Bengali Association",
    "About the Gainesville Bengali Association — preserving Bengali culture and building community in Gainesville since 2010.",
  );

  return (
    <>
      <PageHero
        kicker="About Our Community"
        title="About GNVBNG"
        sub="Preserving Bengali culture and building community in Gainesville since 2010."
      />

      {/* Our story */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <div>
              <span className="kicker kicker--left">Our Story</span>
              <h2 className="section-title">
                From a Small Gathering to a{" "}
                <span className="hl">Vibrant Community</span>
              </h2>
              <p>
                The Gainesville Bengali Association (GNVBNG) was established in
                2010 when Bengalis living in Gainesville came together to create
                a formal community organization. What began as a small gathering
                of families has grown into a vibrant cultural community
                dedicated to preserving Bengali traditions and sharing them with
                future generations.
              </p>
              <p>
                Through festivals, cultural programs, and social gatherings, we
                bring the community together while celebrating the heritage of
                Bengal here in Florida.
              </p>
              <Link
                to="/team"
                className="btn btn--outline"
                style={{ marginTop: "0.8rem" }}
              >
                Meet Our Team <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="split__media">
              <img
                src={aboutImages.gathering}
                alt="Bengali community gathered together for a celebration in Gainesville"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/images/hero-3.svg";
                }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Students */}
      <section className="section section--alt">
        <div className="container split">
          <Reveal>
            <div className="split__media">
              <img
                src={aboutImages.students}
                alt="Bengali students at the University of Florida"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/images/hero-2.svg";
                }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div>
              <span className="kicker kicker--left">Student Life</span>
              <h2 className="section-title">
                Bengali Students at the University of Florida
              </h2>
              <p>
                Every year, more than a hundred Bengali international students
                arrive at the University of Florida to pursue their education.
                Many come from the Indian state of West Bengal, while others
                come from Bangladesh and other regions where Bangla is spoken.
              </p>
              <p>
                For many students, Gainesville is far from home. GNVBNG provides
                a welcoming community where they can connect with others who
                share their language, culture, and traditions. Students play an
                active role in our celebrations and community events, especially
                our largest gathering — Durga Puja.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">What Drives Us</span>
              <h2 className="section-title">Our Community Values</h2>
            </div>
          </Reveal>
          <div className="grid grid--4">
            {valuesCards.map((card, i) => (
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

      {/* Join */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="banner">
              <div>
                <span className="kicker kicker--left">Join Our Community</span>
                <h2>Everyone Is Welcome</h2>
                <p>
                  Whether you are a student, professional, or long-time
                  resident, we welcome you to celebrate Bengali culture with us.
                </p>
              </div>
              <div className="banner__actions">
                <Link to="/contact" className="btn btn--gold">
                  <HeartHandshake size={17} aria-hidden="true" /> Connect With
                  Us
                </Link>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost-light"
                >
                  <Facebook size={17} aria-hidden="true" /> Join Our Facebook
                  Group
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
