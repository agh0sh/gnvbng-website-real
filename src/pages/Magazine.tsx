import { Download, Eye, Sparkles } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { magazineEditions } from "@/data/events";

export default function Magazine() {
  usePageMeta(
    "Annual Magazine — Kumirdanga — Gainesville Bengali Association",
    "Kumirdanga, the annual magazine of the Gainesville Bengali Association — voices of our community.",
  );

  return (
    <>
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">Annual Publication</span>
          <h1 className="page-hero__title">
            <span className="hl hl--red">"Kumirdanga"</span> — Voices of Our Community
          </h1>
          <p className="page-hero__sub">
            Our annual magazine, published by GNVBNG each year.
          </p>
        </div>
      </section>

      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--red">About Kumirdanga</span>
            <h2 className="section-title">A Publication By &amp; For Our Community</h2>
            <p className="section-sub">
              GNVBNG proudly presents Kumirdanga, our annual magazine featuring
              creative contributions from our community — including articles, artwork,
              poetry, and personal stories. We thank all contributors, editors, and
              supporters who make this publication possible each year.
            </p>
          </div>

          <div className="nb-grid nb-grid--2">
            {magazineEditions.map((edition) => (
              <div key={edition.year} className="nb-card nb-card--hover magazine-card">
                <span className="magazine-card__cover" aria-hidden="true">
                  Kumirdanga
                  <span>{edition.year}</span>
                </span>
                <div className="magazine-card__body">
                  <h3>
                    Kumirdanga {edition.year}
                    {edition.latest && (
                      <span
                        style={{
                          display: "inline-block",
                          marginLeft: "0.6rem",
                          verticalAlign: "middle",
                          fontSize: "0.68rem",
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#b45309",
                          background: "rgba(217,119,6,0.12)",
                          border: "1px solid rgba(217,119,6,0.3)",
                          borderRadius: 999,
                          padding: "0.22rem 0.6rem",
                        }}
                      >
                        <Sparkles size={11} style={{ display: "inline", marginRight: 3, verticalAlign: -1 }} />
                        Latest Edition
                      </span>
                    )}
                  </h3>
                  <p>
                    Read or download this year's edition of our community magazine.
                  </p>
                  <div className="donate-card__actions" style={{ gap: "0.7rem" }}>
                    <a
                      href={edition.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn nb-btn--ink nb-btn--sm"
                    >
                      <Eye size={15} /> View / Download
                    </a>
                    <a href={edition.file} download className="nb-btn nb-btn--outline nb-btn--sm">
                      <Download size={15} /> Download
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="section-sub" style={{ marginTop: "1.8rem", textAlign: "center" }}>
            All editions are available as free PDF downloads for our community.
          </p>
        </div>
      </section>
    </>
  );
}
