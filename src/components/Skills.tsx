import { SKILL_GROUPS, type SkillIconName } from '../data/portfolio'
import { CpuIcon, LayersIcon, ServerIcon, TerminalIcon } from './Icons'

function SkillIcon({ name }: { name: SkillIconName }) {
  switch (name) {
    case 'hardware':
      return <CpuIcon width={20} height={20} />
    case 'os':
      return <LayersIcon width={20} height={20} />
    case 'infrastructure':
      return <ServerIcon width={20} height={20} />
    case 'backend':
      return <TerminalIcon width={20} height={20} />
  }
}

export function Skills() {
  return (
    <section id="expertise" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Technical Expertise</p>
          <h2 className="section-title">Categorized capabilities across hardware, systems, and backend</h2>
          <p className="section-lead">
            Grouped by practical domain rather than arbitrary percentage ratings. Primary focus
            is hardware repair, operating systems, and IT infrastructure, supported by backend
            development experience.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skill-card">
              <div className="skill-card-head">
                <div className="skill-card-title-group">
                  <div className="skill-icon-box">
                    <SkillIcon name={group.icon} />
                  </div>
                  <div>
                    <span className="skill-index tabular-nums">{group.index}</span>
                    <h3 className="skill-card-title">{group.title}</h3>
                  </div>
                </div>
                <span
                  className={`badge ${
                    group.focusLabel === 'Utama' ? 'badge-primary' : 'badge-secondary'
                  }`}
                >
                  {group.focusLabel}
                </span>
              </div>

              <p className="skill-card-desc">{group.description}</p>

              <ul className="skill-tags" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
