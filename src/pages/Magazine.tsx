import { BookOpen, Download, Eye, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { magazineEditions } from "@/data/events";

export default function Magazine() {
  usePageMeta(
    "Annual Magazine — Kumirdanga — Gainesville Bengali Association",
    "Kumirdanga, the annual magazine of the Gainesville Bengali Association — voices of our community.",
  );

  return (
    <>
      <PageHero
        kicker="Annual Publication"
        title={
          <>
            <em>“Kumirdanga”</em> — Voices of Our Community
          </>
        }
        sub="Our annual magazine, published by GNVBNG each year."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">About Kumirdanga</span>
              <h2 className="section-title">
                A Publication By &amp; For Our Community
              </h2>
              <p className="section-sub">
                GNVBNG proudly presents Kumirdanga, our annual magazine
                featuring creative contributions from our community — including
                articles, artwork, poetry, and personal stories. We thank all
                contributors, editors, and supporters who make this publication
                possible each year.
              </p>
            </div>
          </Reveal>

          <div className="grid grid--2">
            {magazineEditions.map((edition, i) => (
              <Reveal key={edition.year} delay={(i % 2) * 0.08}>
                <article className="card card--hover magazine-card">
                  <div className="magazine-card__cover" aria-hidden="true">
                    Kumirdanga
                    <span>{edition.year}</span>
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h3>
                      Kumirdanga {edition.year}
                      {edition.latest && (
                        <span className="badge-latest">
                          <Sparkles size={11} aria-hidden="true" /> Latest
                          Edition
                        </span>
                      )}
                    </h3>
                    <p>
                      {edition.latest
                        ? "Read or download the newest edition of our community magazine."
                        : `Revisit the ${edition.year} edition of our community magazine.`}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.7rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <a
                        href={edition.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--maroon btn--sm"
                      >
                        <Eye size={15} aria-hidden="true" /> View / Download
                      </a>
                      <a
                        href={edition.file}
                        download
                        className="btn btn--outline btn--sm"
                      >
                        <Download size={15} aria-hidden="true" /> Download PDF
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p
            className="section-sub"
            style={{ marginTop: "2rem", textAlign: "center" }}
          >
            All editions are available as free PDF downloads for our community.
          </p>
        </div>
      </section>
    </>
  );
}
