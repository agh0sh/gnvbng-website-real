import { useState } from "react";
import { BadgeCheck, FileText, HeartHandshake } from "lucide-react";
import { Link } from "react-router";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { nonprofitCards } from "@/data/site";

export default function Nonprofit() {
  usePageMeta(
    "Nonprofit Certification — Gainesville Bengali Association",
    "GNVBNG is recognized as an IRS 501(c)(3) tax-exempt organization serving the Bengali community in Gainesville.",
  );

  const [showCert, setShowCert] = useState(false);

  return (
    <>
      <PageHero
        kicker="Nonprofit Certification"
        title="Nonprofit Certification"
        sub="Recognized as an IRS 501(c)(3) tax-exempt organization."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="card" style={{ padding: "clamp(1.8rem,4vw,3rem)" }}>
              <div
                style={{
                  display: "flex",
                  gap: "1.4rem",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 68,
                    height: 68,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 999,
                    background:
                      "radial-gradient(circle, var(--gold-pale), var(--cream-deep))",
                    border: "1px solid var(--line)",
                    color: "var(--green)",
                  }}
                >
                  <BadgeCheck size={36} />
                </span>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <h2
                    className="section-title"
                    style={{ fontSize: "clamp(1.6rem,3.4vw,2.2rem)" }}
                  >
                    IRS 501(c)(3) Certified
                  </h2>
                  <p className="section-sub">
                    Gainesville Bengali Association (GNVBNG) was established in
                    2016 as a non-profit, tax-exempt 501(c)(3) organization to
                    serve the Bengali community in Gainesville and surrounding
                    areas. The association provides a cultural and social
                    platform for Bengalis while promoting Bengali traditions
                    through events such as Durga Puja, Saraswati Puja, Freshers'
                    Welcome, and community gatherings.
                  </p>
                  <p className="section-sub" style={{ marginTop: "1rem" }}>
                    We welcome anyone who wishes to participate and celebrate
                    Bengali culture with us.
                  </p>
                  <div style={{ marginTop: "1.5rem" }}>
                    <button
                      type="button"
                      className="btn btn--maroon"
                      onClick={() => setShowCert((s) => !s)}
                      aria-expanded={showCert}
                    >
                      <FileText size={17} aria-hidden="true" />
                      {showCert ? "Hide Certification" : "View Certification"}
                    </button>
                    {showCert && (
                      <div className="coming-soon" role="status">
                        The official 501(c)(3) certification PDF will be
                        uploaded here soon.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">What This Means</span>
              <h2 className="section-title">
                Benefits of Our 501(c)(3) Status
              </h2>
            </div>
          </Reveal>
          <div className="grid grid--3">
            {nonprofitCards.map((card, i) => (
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
          <div style={{ marginTop: "2.6rem", textAlign: "center" }}>
            <Link to="/donate" className="btn btn--gold">
              <HeartHandshake size={17} aria-hidden="true" /> Support Our
              Mission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
