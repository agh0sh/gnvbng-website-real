import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import AlpanaDivider from "@/components/AlpanaDivider";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta(
    "Page Not Found — Gainesville Bengali Association",
    "The page you are looking for could not be found.",
  );

  return (
    <section className="container">
      <div className="notfound">
        <AlpanaDivider />
        <div className="notfound__num" aria-hidden="true">
          404
        </div>
        <h1>Page Not Found</h1>
        <p>
          The page you're looking for doesn't exist or has moved — but the
          community is right where you left it.
        </p>
        <Link to="/" className="btn btn--maroon">
          <ArrowLeft size={17} aria-hidden="true" /> Back to Home
        </Link>
      </div>
    </section>
  );
}
