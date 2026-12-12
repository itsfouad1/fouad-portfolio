import { safeUrl } from "./ProjectDetail";
export function Experience({ items }) {
  return (
    <section className="career-section" id="experience" tabIndex={-1}>
      <div className="section-intro">
        <p className="eyebrow">01 / EXPERIENCE & COLLABORATION</p>
        <h2>
          Work, teams
          <br />& responsibilities.
        </h2>
        <p>
          Building practical products, understanding user needs and
          collaborating with others to move ideas forward.
        </p>
      </div>
      <div className="career-timeline">
        {items.map((e, i) => (
          <article className="career-card" key={i}>
            <div className="career-top">
              <span className="career-period">{e.period}</span>
              <small>ROLE / {String(i + 1).padStart(2, "0")}</small>
            </div>
            <h3>{e.role}</h3>
            <p className="career-org">
              {e.organization}
              {e.location && ` · ${e.location}`}
            </p>
            <p className="career-summary">{e.description}</p>
            {e.responsibilities && (
              <ul>
                {e.responsibilities
                  .split("\n")
                  .filter(Boolean)
                  .map((line, j) => (
                    <li key={j}>{line}</li>
                  ))}
              </ul>
            )}
            {e.stack && (
              <div className="stack-chips">
                {e.stack
                  .split("·")
                  .filter(Boolean)
                  .map((t, j) => (
                    <span key={j}>{t.trim()}</span>
                  ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
export function CaseStudies({ projects, onProject }) {
  return (
    <section className="case-section" id="case-studies" tabIndex={-1}>
      <div className="section-intro">
        <p className="eyebrow">02 / SELECTED CASE STUDIES</p>
        <h2>
          Real needs.
          <br />
          Considered solutions.
        </h2>
        <p>
          The problem, the approach and my contribution — with each project's
          current stage made clear.
        </p>
      </div>
      {projects.map((p, i) => (
        <article className="case-card" key={i}>
          <div className="case-heading">
            <div>
              <p className="eyebrow">
                CASE / {String(i + 1).padStart(2, "0")} · {p.status}
              </p>
              <h3>{p.name}</h3>
              <p className="case-type">{p.type}</p>
            </div>
            {safeUrl(p.image) && (
              <img
                src={safeUrl(p.image)}
                alt={`${p.name} overview`}
                loading="lazy"
              />
            )}
          </div>
          <p className="case-lead">{p.detail}</p>
          <div className="case-grid">
            {[
              ["The challenge", p.challenge],
              ["The approach", p.solution],
              ["My contribution", p.role],
              ["Technical decisions", p.decisions],
              ["Outcome / current stage", p.result],
            ]
              .filter((x) => x[1])
              .map(([label, value]) => (
                <div key={label}>
                  <h4>{label}</h4>
                  <p>{value}</p>
                </div>
              ))}
          </div>
          {p.flow && (
            <div className="data-flow">
              <small>HOW THE PARTS CONNECT</small>
              <p>{p.flow}</p>
            </div>
          )}
          <div className="case-bottom">
            <div className="stack-chips">
              {(p.stack || "").split("·").map((t, j) => (
                <span key={j}>{t.trim()}</span>
              ))}
            </div>
            <button onClick={() => onProject(i)} className="button">
              Explore full case ↗
            </button>
          </div>
          <div className="case-links">
            {[
              ["Live project", p.liveUrl],
              ["Source code", p.sourceUrl],
              ["Screen recording", p.videoUrl],
            ].map(([label, url]) =>
              safeUrl(url) ? (
                <a
                  key={label}
                  target="_blank"
                  rel="noreferrer"
                  href={safeUrl(url)}
                >
                  {label} ↗
                </a>
              ) : null,
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
