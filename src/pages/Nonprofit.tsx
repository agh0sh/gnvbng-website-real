import { useState } from "react";
import { BadgeCheck, FileText } from "lucide-react";
import { Link } from "react-router";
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
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">Nonprofit Certification</span>
          <h1 className="page-hero__title">Nonprofit Certification</h1>
          <p className="page-hero__sub">
            Recognized as an IRS 501(c)(3) tax-exempt organization.
          </p>
        </div>
      </section>

      {/* IRS 501(c)(3) Certified */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="nb-card" style={{ padding: "clamp(1.5rem,3.5vw,2.5rem)" }}>
            <div style={{ display: "flex", gap: "1.2rem", alignItems: "flex-start", flexWrap: "wrap" }}>
              <span
                style={{
                  width: 64,
                  height: 64,
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 16,
                  background: "rgba(27,122,91,0.1)",
                  border: "1px solid rgba(27,122,91,0.22)",
                  color: "var(--nb-green)",
                }}
                aria-hidden="true"
              >
                <BadgeCheck size={34} />
              </span>
              <div style={{ flex: 1, minWidth: 260 }}>
                <h2 className="section-title" style={{ fontSize: "clamp(1.5rem,3.4vw,2.1rem)", marginTop: 0 }}>
                  IRS 501(c)(3) Certified
                </h2>
                <p className="section-sub">
                  Gainesville Bengali Association (GNVBNG) was established in 2016 as a
                  non-profit, tax-exempt 501(c)(3) organization to serve the Bengali
                  community in Gainesville and surrounding areas. The association
                  provides a cultural and social platform for Bengalis while promoting
                  Bengali traditions through events such as Durga Puja, Saraswati Puja,
                  Freshers' Welcome, and community gatherings.
                </p>
                <p className="section-sub" style={{ marginTop: "1rem" }}>
                  We welcome anyone who wishes to participate and celebrate Bengali
                  culture with us.
                </p>

                <div style={{ marginTop: "1.4rem", display: "flex", flexDirection: "column", gap: "0.9rem", alignItems: "flex-start" }}>
                  <button
                    type="button"
                    className="nb-btn nb-btn--green"
                    onClick={() => setShowCert((s) => !s)}
                    aria-expanded={showCert}
                  >
                    <FileText size={17} />
                    {showCert ? "Hide Certification" : "View Certification"}
                  </button>
                  {showCert && (
                    <div className="coming-soon" role="status">
                      The official 501(c)(3) certification PDF will be uploaded soon here.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What This Means */}
      <section className="nb-section nb-section--alt" style={{ borderBottom: "none" }}>
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--red">What This Means</span>
            <h2 className="section-title">Benefits of Our 501(c)(3) Status</h2>
          </div>
          <div className="nb-grid nb-grid--3">
            {nonprofitCards.map((card) => (
              <div key={card.title} className="nb-card nb-card--hover nb-card--tilt mission-card">
                <span className="mission-card__emoji" aria-hidden="true">
                  {card.emoji}
                </span>
                <h3 className="mission-card__title">{card.title}</h3>
                <p className="mission-card__text">{card.text}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "2.2rem", textAlign: "center" }}>
            <Link to="/donate" className="nb-btn">
              Support Our Mission <BadgeCheck size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
