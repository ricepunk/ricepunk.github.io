import { useEffect, useRef, useState } from 'react'
import { PROFESSIONAL_LINKS, PROFILE } from '../data/portfolio'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  LinkIcon,
  MailIcon,
  PhoneIcon,
} from './Icons'

type CopiedTarget = 'email' | 'phone' | null

export function Contact() {
  const [copied, setCopied] = useState<CopiedTarget>(null)
  const [statusMessage, setStatusMessage] = useState('')
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const copyValue = async (target: 'email' | 'phone', value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(target)
      setStatusMessage(`${label} copied to clipboard.`)
    } catch {
      setCopied(null)
      setStatusMessage(`Could not copy automatically. Please copy manually: ${value}`)
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(null)
      setStatusMessage('')
    }, 3000)
  }

  return (
    <section id="contact" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Direct contact &amp; professional links</h2>
          <p className="section-lead">
            For IT Technician, IT Infrastructure, or technical collaboration inquiries, reach
            out directly by email or phone.
          </p>
        </div>

        <div className="contact-grid">
          <div>
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-card-info">
                  <div className="contact-icon-box">
                    <MailIcon width={20} height={20} />
                  </div>
                  <div>
                    <p className="contact-label">Email</p>
                    <a className="contact-value" href={`mailto:${PROFILE.email}`}>
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <div className="contact-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => copyValue('email', PROFILE.email, 'Email address')}
                    aria-label="Copy email address"
                  >
                    {copied === 'email' ? (
                      <>
                        <CheckIcon width={15} height={15} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon width={15} height={15} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a className="btn btn-primary btn-sm" href={`mailto:${PROFILE.email}`}>
                    Send Email
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-info">
                  <div className="contact-icon-box">
                    <PhoneIcon width={20} height={20} />
                  </div>
                  <div>
                    <p className="contact-label">Phone</p>
                    <a
                      className="contact-value tabular-nums"
                      href={`tel:${PROFILE.phoneHref}`}
                    >
                      {PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="contact-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => copyValue('phone', PROFILE.phoneDisplay, 'Phone number')}
                    aria-label="Copy phone number"
                  >
                    {copied === 'phone' ? (
                      <>
                        <CheckIcon width={15} height={15} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon width={15} height={15} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a className="btn btn-primary btn-sm" href={`tel:${PROFILE.phoneHref}`}>
                    Call
                  </a>
                </div>
              </div>
            </div>

            <p className="copy-feedback" role="status" aria-live="polite">
              {statusMessage}
            </p>
            <p className="privacy-note">
              For privacy, residential address details are intentionally omitted from this
              public portfolio.
            </p>
          </div>

          <aside className="links-panel" aria-label="Professional links">
            <div className="links-panel-head">Professional Links</div>
            <ul className="links-list">
              {PROFESSIONAL_LINKS.map((link) => (
                <li key={link.id} className="links-item">
                  <div className="links-item-meta">
                    <LinkIcon width={16} height={16} />
                    <div>
                      <div>{link.label}</div>
                      {!link.url && <div className="links-item-note">{link.note}</div>}
                    </div>
                  </div>
                  {link.url ? (
                    <a
                      className="links-item-anchor"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open
                      <ArrowUpRightIcon width={15} height={15} />
                    </a>
                  ) : (
                    <span className="badge badge-secondary">Pending</span>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
