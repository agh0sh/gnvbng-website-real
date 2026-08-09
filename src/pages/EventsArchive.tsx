import { useEffect, useState } from "react";
import { Camera, X } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { archiveEntries, type ArchiveEntry } from "@/data/events";

export default function EventsArchive() {
  usePageMeta(
    "Event Archives — Gainesville Bengali Association",
    "Moments from our community over the years — Durga Puja, Holi Festival, and Freshers' Welcome.",
  );

  const [selected, setSelected] = useState<ArchiveEntry | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">Moments From Our Community</span>
          <h1 className="page-hero__title">Event Archives</h1>
          <p className="page-hero__sub">Moments from our community over the years.</p>
        </div>
      </section>

      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--blue">Past Celebrations</span>
            <h2 className="section-title">Memories From Previous Years</h2>
            <p className="section-sub">
              Click any event to open its photo gallery.
            </p>
          </div>

          <div className="nb-grid nb-grid--3">
            {archiveEntries.map((entry) => (
              <button
                key={`${entry.name}-${entry.year}`}
                type="button"
                className="nb-card nb-card--hover event-card"
                style={{ textAlign: "left", padding: 0, border: "1px solid var(--border)", background: "var(--nb-card)", cursor: "pointer", width: "100%" }}
                onClick={() => setSelected(entry)}
                aria-label={`Open ${entry.name} ${entry.year} gallery`}
              >
                <div className="event-card__media">
                  <img src={entry.image} alt={`${entry.name} ${entry.year}`} loading="lazy" />
                </div>
                <div className="event-card__body">
                  <h3 className="event-card__title">{entry.name}</h3>
                  <div className="event-card__meta">
                    <span>📅 {entry.year}</span>
                  </div>
                  <p className="event-card__desc">{entry.description}</p>
                  <span
                    className="nb-btn nb-btn--outline nb-btn--sm"
                    style={{ alignSelf: "flex-start", pointerEvents: "none" }}
                  >
                    <Camera size={15} /> View Gallery
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} ${selected.year} gallery`}
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(30, 24, 20, 0.82)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.2rem",
          }}
        >
          <div
            className="nb-card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 760, width: "100%", overflow: "hidden", padding: 0, position: "relative" }}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery"
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                zIndex: 2,
                width: 40,
                height: 40,
                borderRadius: 999,
                border: "1px solid var(--border)",
                background: "rgba(255,255,255,0.92)",
                color: "var(--nb-ink)",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 4px 12px rgba(38,34,31,0.2)",
              }}
            >
              <X size={18} />
            </button>
            <img
              src={selected.image}
              alt={`${selected.name} ${selected.year}`}
              style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover" }}
            />
            <div style={{ padding: "1.6rem" }}>
              <h3 style={{ margin: "0 0 0.3rem", fontSize: "1.4rem" }}>
                {selected.name} ({selected.year})
              </h3>
              <p className="section-sub" style={{ margin: 0 }}>
                {selected.description}
              </p>
              <div className="coming-soon" style={{ marginTop: "1.2rem" }}>
                <Camera size={18} />
                Full photo gallery coming soon.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
