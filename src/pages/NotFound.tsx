import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta(
    "Page Not Found — Gainesville Bengali Association",
    "The page you are looking for could not be found.",
  );

  return (
    <section className="nb-container">
      <div className="notfound">
        <div className="notfound__num">404</div>
        <h1 className="section-title" style={{ marginTop: "1.6rem" }}>
          Page Not Found
        </h1>
        <p className="section-sub" style={{ marginBottom: "1.8rem", marginInline: "auto" }}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className="nb-btn">
          <ArrowLeft size={17} /> Back to Home
        </Link>
      </div>
    </section>
  );
}
