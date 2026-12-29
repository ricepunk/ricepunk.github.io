import { NAV_ITEMS, PROFILE } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {CURRENT_YEAR} {PROFILE.fullName} &middot;{' '}
          <span className="mono">{PROFILE.primaryTitle}</span>
        </p>

        <nav className="footer-nav" aria-label="Footer">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} className="footer-link" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
          <a className="footer-link" href="#top">
            Back to top &uarr;
          </a>
        </nav>
      </div>
    </footer>
  )
}
