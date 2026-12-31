import { researchProject as defaultProject } from '../data/projects';

const styles = `
.ip {
  max-width: 1040px;
  color: #e2e8f0;
  font-size: 0.95rem;
  line-height: 1.55;
}

/* Card: two columns, translucent panel that sits on the starfield */
.ip-card {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 1.5rem;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}
.ip-main,
.ip-aside {
  min-width: 0;
}
.ip-aside {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-self: stretch;
}

/* Header */
.ip-kicker {
  margin: 0 0 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #4ade80;
}
.ip-title {
  margin: 0 0 0.5rem;
  font-size: 1.3rem;
  line-height: 1.3;
  color: #ffffff;
}
.ip-summary {
  margin: 0 0 1rem;
  color: rgba(226, 232, 240, 0.88);
}

/* Stats */
.ip-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.6rem;
  margin: 0 0 1rem;
  padding: 0;
  list-style: none;
}
.ip-stats li {
  padding: 0.6rem 0.75rem;
  border-left: 2px solid #4ade80;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0 6px 6px 0;
}
.ip-stats strong {
  display: block;
  font-size: 1.1rem;
  color: #4ade80;
}
.ip-stats span {
  font-size: 0.8rem;
  color: rgba(226, 232, 240, 0.8);
}

/* Tags */
.ip-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0 0 1rem;
  padding: 0;
  list-style: none;
  font-size: 0.75rem;
  color: #e2e8f0;
}
.ip-tags li {
  padding: 0.15rem 0.55rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
}

/* Table */
.ip-table-caption {
  margin: 0 0 0.4rem;
  font-size: 0.82rem;
  color: rgba(226, 232, 240, 0.75);
}
.ip-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.87rem;
  margin: 0 0 1rem;
  color: #e2e8f0;
}
.ip-table th,
.ip-table td {
  padding: 0.45rem 0.6rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  text-align: left;
}
.ip-table .num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.ip-table .is-best th,
.ip-table .is-best td {
  color: #4ade80;
  font-weight: 600;
}

/* Buttons */
.ip-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.ip-btn {
  padding: 0.4rem 0.9rem;
  border: 1px solid #4ade80;
  border-radius: 999px;
  font-size: 0.85rem;
  color: #4ade80;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}
.ip-btn:hover,
.ip-btn:focus-visible {
  background: #4ade80;
  color: #0f172a;
}

/* Figure */
.ip-figure {
  margin: 0;
}
.ip-figure-frame {
  padding: 0.5rem;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
}
.ip-figure img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 4px;
}
.ip-figure figcaption {
  margin-top: 0.6rem;
  font-size: 0.8rem;
  line-height: 1.5;
  color: rgba(226, 232, 240, 0.75);
}

/* Expandable details */
.ip-more {
  margin-top: 1rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.ip-more > summary {
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 600;
  color: #4ade80;
  list-style: none;
}
.ip-more > summary::-webkit-details-marker {
  display: none;
}
.ip-more > summary::after {
  content: ' +';
}
.ip-more[open] > summary::after {
  content: ' −';
}
.ip-more-body {
  display: grid;
  gap: 0.9rem;
  margin-top: 0.9rem;
}
.ip-more-body h5 {
  margin: 0 0 0.2rem;
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(226, 232, 240, 0.6);
}
.ip-more-body p,
.ip-more-body ul {
  margin: 0;
  color: rgba(226, 232, 240, 0.88);
}
.ip-more-body ul {
  padding-left: 1.1rem;
}
.ip-role {
  padding: 0.6rem 0.8rem;
  border-left: 2px solid #4ade80;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0 6px 6px 0;
}

/* Stack on narrow screens */
@media (max-width: 760px) {
  .ip-card {
    grid-template-columns: 1fr;
    padding: 1.1rem;
  }
}
`;

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

export default function InternshipProject({ project = defaultProject }) {
  const p = project;
  const d = p.details;

  return (
    <>
      <style>{styles}</style>
      <article className="ip">
        <div className="ip-card">
          <div className="ip-main">
            <p className="ip-kicker">{p.kicker}</p>
            <h3 className="ip-title">{p.title}</h3>
            <p className="ip-summary">{p.summary}</p>

            <ul className="ip-stats">
              {p.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>

            <ul className="ip-tags" aria-label="Tools and methods">
              {p.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <figure>
              <p className="ip-table-caption">{p.table.caption}</p>
              <table className="ip-table">
                <thead>
                  <tr>
                    {p.table.headers.map((h, i) => (
                      <th key={h} scope="col" className={i ? 'num' : undefined}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.table.rows.map((row) => (
                    <tr key={row.label} className={row.highlight ? 'is-best' : undefined}>
                      <th scope="row">{row.label}</th>
                      {row.cells.map((cell, i) => (
                        <td key={i} className="num">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>

            <div className="ip-links">
              {p.links.map((link) => (
                <a key={link.label} className="ip-btn" href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <ExternalIcon />
                </a>
              ))}
            </div>

            <details className="ip-more">
              <summary>Read more about the project</summary>
              <div className="ip-more-body">
                <div>
                  <h5>The problem</h5>
                  <p>{d.problem}</p>
                </div>
                <div>
                  <h5>Approach</h5>
                  <p>{d.approach}</p>
                </div>
                <div>
                  <h5>What we found</h5>
                  <ul>
                    {d.findings.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5>Limitations</h5>
                  <p>{d.limitations}</p>
                </div>
                <div>
                  <h5>Team</h5>
                  <p>{d.team}</p>
                  <p className="ip-role">
                    <strong>My part:</strong> {d.myRole}
                  </p>
                </div>
              </div>
            </details>
          </div>

          {p.figure && (
            <aside className="ip-aside">
              <figure className="ip-figure">
                <div className="ip-figure-frame">
                  <img src={p.figure.src} alt={p.figure.alt} loading="lazy" />
                </div>
                <figcaption>{p.figure.caption}</figcaption>
              </figure>
            </aside>
          )}
        </div>
      </article>
    </>
  );
}