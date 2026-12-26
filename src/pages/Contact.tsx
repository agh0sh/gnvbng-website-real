import { Link } from "react-router";
import {
  ArrowRight,
  CalendarHeart,
  Facebook,
  HandHeart,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import AlpanaDivider from "@/components/AlpanaDivider";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { contactEmail, facebookUrl, poBox } from "@/data/site";

const waysIn = [
  {
    icon: HandHeart,
    title: "Volunteer",
    text: "Help set up, serve food, run the cultural program, or photograph the day — every celebration runs on volunteers.",
  },
  {
    icon: Users,
    title: "Become a Member",
    text: "Membership and puja subscriptions keep the association running. Ask in the Facebook group and we'll point you to the right person.",
  },
  {
    icon: CalendarHeart,
    title: "Share an Idea",
    text: "A performance, a workshop, a Bengali language class for kids — if it brings the community together, we want to hear it.",
  },
];

export default function Contact() {
  usePageMeta(
    "Contact Us — Gainesville Bengali Association",
    "Get involved and stay connected with the Gainesville Bengali Association — volunteer, ask questions, or join our community.",
  );

  return (
    <>
      <PageHero
        kicker="Get Involved"
        title="Contact Us"
        sub="Get involved and stay connected with our community."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Say Hello</span>
              <h2 className="section-title">The Fastest Way to Reach Us</h2>
              <p className="section-sub">
                Our community lives in our Facebook group — that's where event
                announcements, photos, volunteer calls, and introductions
                happen. New to Gainesville? Introduce yourself there and we'll
                take it from there.
              </p>
            </div>
          </Reveal>

          <div className="grid grid--3">
            <Reveal>
              <div
                className="card card--hover connect-card"
                style={{ height: "100%" }}
              >
                <span className="connect-card__icon" aria-hidden="true">
                  <Facebook size={24} />
                </span>
                <div>
                  <h3>Facebook Group</h3>
                  <p>Announcements, photos, and community updates.</p>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--maroon btn--sm"
                  >
                    <Facebook size={15} aria-hidden="true" /> Join us on
                    Facebook
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                className="card card--hover connect-card"
                style={{ height: "100%" }}
              >
                <span className="connect-card__icon" aria-hidden="true">
                  <MapPin size={24} />
                </span>
                <div>
                  <h3>Mailing Address</h3>
                  <p>{poBox}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div
                className="card card--hover connect-card"
                style={{ height: "100%" }}
              >
                <span className="connect-card__icon" aria-hidden="true">
                  <Mail size={24} />
                </span>
                <div>
                  <h3>Email</h3>
                  <p>
                    {contactEmail} — we're setting up an association inbox.
                    Until then, the Facebook group is the best way to reach us.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <AlpanaDivider />

          <Reveal>
            <div className="section-head" style={{ marginTop: "1.5rem" }}>
              <span className="kicker">Ways In</span>
              <h2 className="section-title">
                How Would You Like to Get Involved?
              </h2>
            </div>
          </Reveal>
          <div className="grid grid--3">
            {waysIn.map((way, i) => (
              <Reveal key={way.title} delay={i * 0.08}>
                <div
                  className="card card--hover mission-card"
                  style={{ height: "100%" }}
                >
                  <span className="mission-card__icon" aria-hidden="true">
                    <way.icon size={28} style={{ color: "var(--maroon)" }} />
                  </span>
                  <h3 className="mission-card__title">{way.title}</h3>
                  <p className="mission-card__text">{way.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="banner" style={{ marginTop: "3.5rem" }}>
              <div>
                <span className="kicker kicker--left">First Event?</span>
                <h2>Come Say Hello in Person</h2>
                <p>
                  The easiest introduction is a celebration. Pick an event,
                  bring your appetite, and find a board member — we'll make sure
                  you meet people.
                </p>
              </div>
              <div className="banner__actions">
                <Link to="/events" className="btn btn--gold">
                  See Upcoming Events{" "}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
