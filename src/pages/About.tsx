import { Link } from "react-router";
import { ArrowRight, Facebook, Mail } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { aboutImages, facebookUrl, valuesCards } from "@/data/site";

export default function About() {
  usePageMeta(
    "About GNVBNG — Gainesville Bengali Association",
    "About the Gainesville Bengali Association — preserving Bengali culture and building community in Gainesville since 2010.",
  );

  return (
    <>
      {/* Page hero */}
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">About Our Community</span>
          <h1 className="page-hero__title">About GNVBNG</h1>
          <p className="page-hero__sub">
            Preserving Bengali culture and building community in Gainesville since
            2010.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker">Our Story</span>
            <h2 className="section-title">
              From a Small Gathering to a Vibrant Community
            </h2>
          </div>
          <div className="nb-grid nb-grid--2" style={{ alignItems: "stretch" }}>
            <div className="nb-card" style={{ padding: "clamp(1.4rem,3vw,2.1rem)" }}>
              <p className="section-sub">
                The Gainesville Bengali Association (GNVBNG) was established in 2010
                when Bengalis living in Gainesville came together to create a formal
                community organization. What began as a small gathering of families has
                grown into a vibrant cultural community dedicated to preserving Bengali
                traditions and sharing them with future generations.
              </p>
              <p className="section-sub" style={{ marginTop: "1rem" }}>
                Through festivals, cultural programs, and social gatherings, we bring
                the community together while celebrating the heritage of Bengal here in
                Florida.
              </p>
            </div>
            <div className="nb-card" style={{ overflow: "hidden" }}>
              <img
                src={aboutImages.gathering}
                alt="Bengali community gathered together for a celebration in Gainesville"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Community Gathering + UF Bengali Students */}
      <section className="nb-section nb-section--alt">
        <div className="nb-container">
          <div className="nb-grid nb-grid--2" style={{ alignItems: "stretch" }}>
            <div className="nb-card" style={{ overflow: "hidden" }}>
              <img
                src={aboutImages.students}
                alt="Bengali students at the University of Florida"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
            </div>
            <div className="nb-card" style={{ padding: "clamp(1.4rem,3vw,2.1rem)" }}>
              <span className="kicker kicker--blue">Student Life</span>
              <h2 className="section-title" style={{ fontSize: "clamp(1.6rem,3.6vw,2.2rem)" }}>
                Bengali Students at the University of Florida
              </h2>
              <p className="section-sub">
                Every year, more than a hundred Bengali international students arrive
                at the University of Florida to pursue their education. Many come from
                the Indian state of West Bengal, while others come from Bangladesh and
                other regions where Bangla is spoken.
              </p>
              <p className="section-sub" style={{ marginTop: "1rem" }}>
                For many students, Gainesville is far from home. GNVBNG provides a
                welcoming community where they can connect with others who share their
                language, culture, and traditions. Students play an active role in our
                celebrations and community events, especially our largest gathering —
                Durga Puja.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--green">What Drives Us</span>
            <h2 className="section-title">Our Community Values</h2>
          </div>
          <div className="nb-grid nb-grid--4">
            {valuesCards.map((card) => (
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

      {/* Join our community */}
      <section className="nb-section" style={{ paddingTop: 0 }}>
        <div className="nb-container">
          <div className="donate-banner">
            <div>
              <span className="kicker">Join Our Community</span>
              <h2 className="section-title">Everyone Is Welcome</h2>
              <p className="section-sub">
                Whether you are a student, professional, or long-time resident, we
                welcome you to celebrate Bengali culture with us.
              </p>
            </div>
            <div className="donate-banner__actions">
              <Link to="/contact" className="nb-btn nb-btn--gold">
                Connect With Us <ArrowRight size={17} />
              </Link>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn--outline"
                style={{ background: "rgba(255,255,255,0.14)", borderColor: "rgba(255,255,255,0.55)", color: "#fff" }}
              >
                <Facebook size={17} /> Join Our Facebook Group
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Connect with us detail */}
      <section className="nb-section nb-section--alt" style={{ borderBottom: "none" }}>
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker">Connect With Us</span>
            <h2 className="section-title">Stay In Touch</h2>
          </div>
          <div className="nb-grid nb-grid--2">
            <div className="nb-card nb-card--hover connect-card">
              <span className="connect-card__icon" aria-hidden="true">
                <Mail size={22} />
              </span>
              <div>
                <h3>Get Involved</h3>
                <p>
                  Volunteering, membership, or questions — send us a message through
                  the contact form.
                </p>
                <Link
                  to="/contact"
                  className="nb-btn nb-btn--sm nb-btn--outline"
                  style={{ marginTop: "0.9rem" }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="nb-card nb-card--hover connect-card">
              <span className="connect-card__icon" aria-hidden="true" style={{ background: "rgba(47,93,168,0.09)", color: "var(--nb-blue)" }}>
                <Facebook size={22} />
              </span>
              <div>
                <h3>Follow Us</h3>
                <p>
                  Event photos, announcements, and community updates live on our
                  Facebook group.
                </p>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-btn nb-btn--sm nb-btn--blue"
                  style={{ marginTop: "0.9rem" }}
                >
                  <Facebook size={15} /> Join Us on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
