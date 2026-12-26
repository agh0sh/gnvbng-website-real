import { Link } from "react-router";
import { Facebook, MapPin } from "lucide-react";
import {
  brandName,
  copyrightLine,
  disclaimerLine,
  endorsementLine,
  facebookUrl,
  poBox,
  registrationLine,
  tagline,
} from "@/data/site";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About GNVBNG", to: "/about" },
  { label: "Our Team", to: "/team" },
  { label: "Certification", to: "/nonprofit" },
  { label: "Yearly Events", to: "/events" },
  { label: "Events Archive", to: "/events/archive" },
  { label: "Annual Magazine", to: "/magazine" },
  { label: "Contact Us", to: "/contact" },
  { label: "Donate", to: "/donate" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="brand" aria-label={`${brandName} — home`}>
              <span className="brand__logo">
                <img src="/logo.svg" alt="" width={52} height={52} />
              </span>
              <span>
                <span className="brand__name">{brandName}</span>
                <span className="brand__tagline">{tagline}</span>
              </span>
            </Link>
            <p>
              A volunteer-run nonprofit preserving Bengali culture, language,
              and traditions in Gainesville, Florida — since 2010.
            </p>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost-light btn--sm"
            >
              <Facebook size={15} aria-hidden="true" /> Join our Facebook Group
            </a>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h4>Contact</h4>
            <p>
              <MapPin
                size={15}
                aria-hidden="true"
                style={{ verticalAlign: -2, marginRight: 6 }}
              />
              {poBox}
            </p>
            <p style={{ marginTop: "0.9rem" }}>
              The fastest way to reach us is through our Facebook group — event
              announcements, photos, and community updates live there.
            </p>
            <Link
              to="/donate"
              className="btn btn--gold btn--sm"
              style={{ marginTop: "1.1rem" }}
            >
              Support Us
            </Link>
          </div>
        </div>

        <div className="footer__legal">
          <p className="footer__reg">{registrationLine}</p>
          <p className="footer__disclaimer">
            {disclaimerLine} {endorsementLine}
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>{copyrightLine}</span>
          <div className="footer__links">
            <Link to="/about">About</Link>
            <Link to="/events">Events</Link>
            <Link to="/magazine">Magazine</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/donate">Donate</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
