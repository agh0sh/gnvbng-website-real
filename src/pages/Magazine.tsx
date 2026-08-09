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
  

[FILE_TOO_LARGE]: The combined read_files output exceeded the 100,000 character hard limit. This file was truncated after 1,525 characters. Read it separately or use code_search for the relevant section.