import { Link, useLocation } from "react-router";
import { Facebook } from "lucide-react";
import {
  brandName,
  contactEmail,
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
  const { pathname } = useLocation();
  const showEndorsement = pathname === "/" || pathname === "/nonprofit";

  return (
    <footer className="site-footer">
      <div className="nb-container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="brand" aria-label={`${brandName} — home`}>
              <span className="brand__logo">
                <img src="/logo.svg" alt="" width={50} height={50} />
              </span>
              <span className="brand__text">
                <span className="brand__name">{brandName}</span>
                <span className="brand__tagline">— {tagline}</span>
              </span>
            </Link>
            <p>
              A volunteer-run nonprofit preserving Bengali culture, language, and
              traditions in Gainesville, Florida.
            </p>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn nb-btn--sm nb-btn--outline"
              style={{ marginTop: "1rem", background: "rgba(255,255,255,0.06)", borderColor: "rgba(243,236,225,0.25)", color: "#f3ece1" }}
            >
              <Facebook size={15} /> Join our Facebook Group
            </a>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4>Contact</h4>
            <p>
              Gainesville Bengali Association
              <br />
              P.O. Box 357473
              <br />
              Gainesville, Florida 32635-0000
            </p>
            <p style={{ marginTop: "0.9rem" }}>
              Email: {contactEmail}
            </p>
            <Link
              to="/donate"
              className="nb-btn nb-btn--gold nb-btn--sm"
              style={{ marginTop: "1rem" }}
            >
              Support Us
            </Link>
          </div>
        </div>

        {/* Registration */}
        <div style={{ paddingBottom: "1.8rem" }}>
          <p className="footer__reg">
            {registrationLine.split("—")[0].trim()} — <em>REGISTRATION #CH49671</em>
          </p>
          <p className="footer__disclaimer">
            {disclaimerLine}
            {showEndorsement && <> {endorsementLine}</>}
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="nb-container" style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem 1.4rem", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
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
