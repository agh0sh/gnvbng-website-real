import { useEffect, useRef, useState } from "react";
import { CalendarDays, Camera, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { archiveEntries, type ArchiveEntry } from "@/data/events";

const FALLBACKS: Record<string, string> = {
  "Durga Puja": "/images/event-durga-puja.svg",
  "Holi Festival": "/images/event-holi.svg",
  "Freshers' Welcome": "/images/event-freshers.svg",
};

function ArchiveImage({ entry }: { entry: ArchiveEntry }) {
  const fallback = FALLBACKS[entry.name] ?? "/images/hero-1.svg";
  return (
    <img
      src={entry.image ?? fallback}
      alt={`${entry.name} ${entry.year}`}
      loading="lazy"
      onError={(e) => {
        const img = e.currentTarget;
        if (!img.src.endsWith(fallback)) img.src = fallback;
      }}
    />
  );
}

export default function EventsArchive() {
  usePageMeta(
    "Event Archives — Gainesville Bengali Association",
    "Moments from our community over the years — Durga Puja, Holi Festival, and Freshers' Welcome.",
  );

  const [selected, setSelected] = useState<ArchiveEntry | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    closeRef.current?.focus();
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
      <PageHero
        kicker="Moments From Our Community"
        title="Event Archives"
        sub="Moments from our community over the years."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Past Celebrations</span>
              <h2 className="section-title">Memories From Previous Years</h2>
              <p className="section-sub">
                Select any event to take a closer look.
              </p>
            </div>
          </Reveal>

          <div className="grid grid--3">
            {archiveEntries.map((entry, i) => (
              <Reveal
                key={`${entry.name}-${entry.year}`}
                delay={(i % 3) * 0.08}
              >
                <button
                  type="button"
                  className="card card--hover event-card"
                  onClick={() => setSelected(entry)}
                  aria-label={`Open ${entry.name} ${entry.year} details`}
                >
                  <span
                    className="event-card__media"
                    style={{ display: "block" }}
                  >
                    <ArchiveImage entry={entry} />
                    <span className="event-card__date-badge">
                      <CalendarDays size={14} aria-hidden="true" /> {entry.year}
                    </span>
                  </span>
                  <span className="event-card__body">
                    <span className="event-card__title">{entry.name}</span>
                    <span className="event-card__desc">
                      {entry.description}
                    </span>
                    <span
                      className="btn btn--outline btn--sm event-card__link"
                      aria-hidden="true"
                    >
                      <Camera size={15} /> View Gallery
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} ${selected.year} gallery`}
          onClick={() => setSelected(null)}
        >
          <div
            className="card lightbox__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="lightbox__close"
              onClick={() => setSelected(null)}
              aria-label="Close gallery"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <ArchiveImage entry={selected} />
            <div className="lightbox__body">
              <h3>
                {selected.name} ({selected.year})
              </h3>
              <p>{selected.description}</p>
              <div className="coming-soon">
                <Camera size={18} aria-hidden="true" />
                Full photo gallery coming soon — more photos live in our
                Facebook group.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
