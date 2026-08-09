import { usePageMeta } from "@/hooks/usePageMeta";
import { boardMembers, executiveCommittee, trustees } from "@/data/site";

const avatarColors = ["#b03a2e", "#2f5da8", "#1b7a5b", "#7a4ea3", "#c9771e"];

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
    "Meet the 2025-2026 GNVBNG leadership — the volunteers who guide our community.",
  );

  return (
    <>
      <section className="page-hero">
        <div className="nb-container page-hero__inner">
          <span className="kicker">2025–2026 Leadership</span>
          <h1 className="page-hero__title">Our Team</h1>
          <p className="page-hero__sub">
            The volunteers who guide our community.
          </p>
        </div>
      </section>

      {/* Board Members */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker">Board Members</span>
            <h2 className="section-title">The Executive Board</h2>
          </div>
          <div className="team-grid">
            {boardMembers.map((member, i) => (
              <div key={member.name} className="nb-card nb-card--hover nb-card--tilt team-card">
                <span
                  className="team-card__avatar"
                  style={{ background: avatarColors[i % avatarColors.length] }}
                  aria-hidden="true"
                >
                  {initials(member.name)}
                </span>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trustees */}
      <section className="nb-section nb-section--alt">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--green">Trustees</span>
            <h2 className="section-title">Our Trustees</h2>
          </div>
          <div className="chip-list">
            {trustees.map((name) => (
              <span key={name} className="chip">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Committee */}
      <section className="nb-section">
        <div className="nb-container">
          <div className="section-head">
            <span className="kicker kicker--blue">Executive Committee (2025)</span>
            <h2 className="section-title">Committee Members</h2>
          </div>
          <div className="chip-list">
            {executiveCommittee.map((name) => (
              <span key={name} className="chip">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
