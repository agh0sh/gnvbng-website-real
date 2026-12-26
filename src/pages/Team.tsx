import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { boardMembers, executiveCommittee, trustees } from "@/data/site";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Team() {
  usePageMeta(
    "Our Team — Gainesville Bengali Association",
    "Meet the GNVBNG leadership — the volunteers who guide our community.",
  );

  return (
    <>
      <PageHero
        kicker="2025–2026 Leadership"
        title="Our Team"
        sub="The volunteers who guide our community — neighbors, students, and families giving their time so the celebrations happen."
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Board Members</span>
              <h2 className="section-title">The Executive Board</h2>
            </div>
          </Reveal>
          <div className="team-grid">
            {boardMembers.map((member, i) => (
              <Reveal key={member.name} delay={(i % 4) * 0.07}>
                <div className="card card--hover team-card">
                  <span className="team-card__avatar" aria-hidden="true">
                    {initials(member.name)}
                  </span>
                  <h3 className="team-card__name">{member.name}</h3>
                  <span className="team-card__role">{member.role}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Trustees</span>
              <h2 className="section-title">Our Trustees</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="chip-list">
              {trustees.map((name) => (
                <span key={name} className="chip">
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <span className="kicker">Executive Committee (2025)</span>
              <h2 className="section-title">Committee Members</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="chip-list">
              {executiveCommittee.map((name) => (
                <span key={name} className="chip">
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
