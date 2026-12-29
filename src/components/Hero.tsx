import { EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolio'
import { ArrowDownIcon, MailIcon, PhoneIcon } from './Icons'

const STACK_LAYERS = [
  {
    id: 'L1',
    scope: 'Primary',
    title: 'Hardware & Field Support',
    items: 'Laptops · PCs · LCD / Battery / Hinges · RAM & Storage · Data Recovery · CCTV',
    primary: true,
  },
  {
    id: 'L2',
    scope: 'Primary',
    title: 'OS & IT Infrastructure',
    items: 'Windows · Linux Administration · Basic Networking · Server Admin · Docker',
    primary: true,
  },
  {
    id: 'L3',
    scope: 'Additional',
    title: 'Backend Development',
    items: 'Node.js · TypeScript · REST API · WebSocket · SQL & NoSQL',
    primary: false,
  },
] as const

export function Hero() {
  const currentRole = EXPERIENCE[0]

  return (
    <section id="top" className="hero-section" tabIndex={-1}>
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">{PROFILE.primaryTitle}</p>

          <h1 className="hero-title">{PROFILE.fullName}</h1>

          <div className="hero-role-stack">
            <span>IT Technician &amp; IT Infrastructure</span>
            <span className="hero-role-secondary">
              + {PROFILE.additionalExpertise}
            </span>
          </div>

          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              <MailIcon width={16} height={16} />
              Contact Me
            </a>
            <a className="btn btn-secondary" href="#projects">
              View Projects
              <ArrowDownIcon width={16} height={16} />
            </a>
          </div>

          <div className="hero-direct-links">
            <a className="hero-direct-link" href={`mailto:${PROFILE.email}`}>
              <MailIcon width={15} height={15} />
              <span>{PROFILE.email}</span>
            </a>
            <a className="hero-direct-link tabular-nums" href={`tel:${PROFILE.phoneHref}`}>
              <PhoneIcon width={15} height={15} />
              <span>{PROFILE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <aside className="schematic-panel" aria-label="Technical capability overview">
          <div className="schematic-topbar">
            <span>CAPABILITY MAP</span>
            <span className="schematic-tag">3-LAYER PROFILE</span>
          </div>

          <div className="schematic-layers">
            {STACK_LAYERS.map((layer, index) => (
              <div key={layer.id}>
                <div
                  className={`schematic-node${layer.primary ? ' schematic-node--primary' : ''}`}
                >
                  <div className="schematic-node-head">
                    <span className="schematic-node-id">{layer.id}</span>
                    <span className="schematic-node-scope">{layer.scope}</span>
                  </div>
                  <div className="schematic-node-title">{layer.title}</div>
                  <div className="schematic-node-items">{layer.items}</div>
                </div>
                {index < STACK_LAYERS.length - 1 && (
                  <div className="schematic-connector" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="schematic-meta">
            <div className="schematic-meta-item">
              <span className="schematic-meta-label">Current Role</span>
              <span className="schematic-meta-value">{currentRole.company}</span>
              <span className="schematic-meta-period tabular-nums">
                {currentRole.period}
              </span>
            </div>
            <div className="schematic-meta-item">
              <span className="schematic-meta-label">Education</span>
              <span className="schematic-meta-value">{EDUCATION.institution}</span>
              <span className="schematic-meta-period tabular-nums">
                {EDUCATION.period}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
