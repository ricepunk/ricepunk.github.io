import { ABOUT_PARAGRAPHS, PROFILE_FACTS, WORKING_APPROACH } from '../data/portfolio'

export function About() {
  return (
    <section id="about" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">About Me</p>
          <h2 className="section-title">
            Software engineering rigor applied to hands-on IT support and infrastructure
          </h2>
        </div>

        <div className="about-grid">
          <div>
            <div className="about-copy">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="approach-block">
              <h3 className="approach-title">Troubleshooting Workflow</h3>
              <ol className="approach-grid">
                {WORKING_APPROACH.map((item) => (
                  <li key={item.step} className="approach-item">
                    <div className="approach-head">
                      <span className="approach-num tabular-nums">{item.step}</span>
                      <span className="approach-label">{item.label}</span>
                    </div>
                    <p className="approach-detail">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="profile-card" aria-label="Profile summary">
            <div className="profile-card-head">
              <span>Profile Record</span>
              <span className="tabular-nums">2014 – Present</span>
            </div>
            <dl className="profile-dl">
              {PROFILE_FACTS.map((fact) => (
                <div key={fact.label} className="profile-row">
                  <dt className="profile-dt">{fact.label}</dt>
                  <dd className="profile-dd">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
