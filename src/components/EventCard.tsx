import { Link } from "react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import type { CommunityEvent } from "@/data/events";

/** Event photo with a graceful illustrated fallback if the photo fails. */
export function EventImage({
  event,
  eager = false,
}: {
  event: Pick<CommunityEvent, "name" | "image" | "fallbackImage">;
  eager?: boolean;
}) {
  return (
    <img
      src={event.image ?? event.fallbackImage}
      alt={event.name}
      loading={eager ? "eager" : "lazy"}
      onError={(e) => {
        const img = e.currentTarget;
        if (!img.src.endsWith(event.fallbackImage))
          img.src = event.fallbackImage;
      }}
    />
  );
}

export default function EventCard({
  event,
  link = true,
}: {
  event: CommunityEvent;
  link?: boolean;
}) {
  return (
    <article className="card card--hover event-card">
      <div className="event-card__media">
        <EventImage event={event} />
        <span className="event-card__date-badge">
          <CalendarDays size={14} aria-hidden="true" /> {event.date}
        </span>
      </div>
      <div className="event-card__body">
        <h3 className="event-card__title">{event.name}</h3>
        <div className="event-card__meta">
          <span>
            <MapPin size={14} aria-hidden="true" /> {event.location}
          </span>
        </div>
        <p className="event-card__desc">{event.description}</p>
        {link && (
          <Link
            to="/events"
            className="btn btn--outline btn--sm event-card__link"
          >
            Learn More <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
