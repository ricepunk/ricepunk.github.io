import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/portfolio'
import { CloseIcon, MenuIcon } from './Icons'

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const [activeId, setActiveId] = useState<string>('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Measure whether the inline navigation row fits; collapse to native popover only when needed.
  useEffect(() => {
    const header = headerRef.current
    const inner = innerRef.current
    const menu = menuRef.current
    if (!header || !inner || !menu) return

    let lastHeaderWidth = header.clientWidth
    let rafId = 0

    const syncLayout = (forceMeasure: boolean) => {
      const currentWidth = header.clientWidth
      const isCurrentlyWide = header.classList.contains('is-wide')

      if (!forceMeasure && !isCurrentlyWide && currentWidth <= lastHeaderWidth) {
        return
      }
      lastHeaderWidth = currentWidth

      const wasOpen = menu.matches(':popover-open')
      if (wasOpen && typeof menu.hidePopover === 'function') {
        menu.hidePopover()
      }

      header.classList.add('is-measuring')
      header.classList.add('is-wide')
      menu.removeAttribute('popover')

      const fits = inner.scrollWidth <= inner.clientWidth + 1

      if (!fits) {
        header.classList.remove('is-wide')
        menu.setAttribute('popover', 'auto')
        if (wasOpen && typeof menu.showPopover === 'function') {
          menu.showPopover()
        }
      } else {
        setIsMenuOpen(false)
      }

      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring')
      })
    }

    syncLayout(true)

    const resizeObserver = new ResizeObserver(() => {
      syncLayout(false)
    })
    resizeObserver.observe(header)
    resizeObserver.observe(menu)
    if (ctaRef.current) {
      resizeObserver.observe(ctaRef.current)
    }

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
    }
  }, [])

  // Sync aria-expanded with the native popover toggle lifecycle.
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent
      setIsMenuOpen(toggleEvent.newState === 'open')
    }

    menu.addEventListener('toggle', handleToggle)
    return () => menu.removeEventListener('toggle', handleToggle)
  }, [])

  // Single-source-of-truth scrollspy: guarantees at most one active link and clears it on the Hero.
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (sections.length === 0) return

    let rafId = 0

    const updateActiveSection = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 68
      const probeLine = headerHeight + Math.min(window.innerHeight * 0.28, 220)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40

      if (nearBottom) {
        setActiveId(sections[sections.length - 1].id)
        return
      }

      let current = ''
      for (const section of sections) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= probeLine) {
          current = section.id
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleNavLinkClick = (id: string) => {
    setActiveId(id)
    const header = headerRef.current
    const menu = menuRef.current
    if (header && !header.classList.contains('is-wide') && menu) {
      if (menu.matches(':popover-open') && typeof menu.hidePopover === 'function') {
        menu.hidePopover()
      }
    }
  }

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="container header-inner">
        <a
          className="site-brand"
          href="#top"
          aria-label={`${PROFILE.fullName} — Home`}
          onClick={() => setActiveId('')}
        >
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className="brand-name">{PROFILE.shortName}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <CloseIcon width={18} height={18} />
            ) : (
              <MenuIcon width={18} height={18} />
            )}
            <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            {...({ popover: 'auto' } as Record<string, string>)}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleNavLinkClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            ref={ctaRef}
            className="btn btn-primary btn-sm nav-cta"
            href="#contact"
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  )
}
