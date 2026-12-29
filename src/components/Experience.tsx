import { EDUCATION, EXPERIENCE } from '../data/portfolio'
import { GraduationCapIcon } from './Icons'

export function Experience() {
  return (
    <section id="experience" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Work Experience</p>
          <h2 className="section-title">Career timeline &amp; formal education</h2>
          <p className="section-lead">
            Progression from backend system engineering to practical hardware diagnostics,
            device repair, and IT infrastructure support.
          </p>
        </div>

        <ol className="timeline">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className={`timeline-item${item.isCurrent ? ' timeline-item--current' : ''}`}
            >
              <div className="timeline-meta">
                <span className="timeline-period tabular-nums">{item.period}</span>
                {item.isCurrent && <span className="badge badge-primary">Current</span>}
                <span className="timeline-domain">{item.domain}</span>
              </div>

              <article className="timeline-card">
                <div className="timeline-card-head">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                  </div>
                </div>

                <ul className="timeline-list">
                  {item.responsibilities.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <div className="education-strip" role="group" aria-label="Education">
          <div className="education-icon">
            <GraduationCapIcon width={22} height={22} />
          </div>
          <div className="education-meta">
            <span className="education-label">Education</span>
            <h3 className="education-school">{EDUCATION.institution}</h3>
            <p className="education-program">{EDUCATION.program}</p>
          </div>
          <span className="education-period tabular-nums">{EDUCATION.period}</span>
        </div>
      </div>
    </section>
  )
}
