import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  to: string;
  label: string;
  match: (pathname: string) => { isActive: boolean; isExactCurrent: boolean };
}

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return cleaned === '' ? '/' : cleaned;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: '/',
    label: 'Home',
    match: (path) => {
      const active =
        path === '/' ||
        path === '/index.html' ||
        path === '/index' ||
        path === '/home' ||
        path === '/home.html';
      return { isActive: active, isExactCurrent: active };
    },
  },
  {
    to: '/work',
    label: 'Work',
    match: (path) => {
      const isWorkPage = path === '/work' || path === '/work.html';
      const isCaseStudy =
        path === '/casestudy1' ||
        path === '/casestudy1.html' ||
        path === '/casestudy2' ||
        path === '/casestudy2.html' ||
        path === '/casestudy3' ||
        path === '/casestudy3.html';
      return { isActive: isWorkPage || isCaseStudy, isExactCurrent: isWorkPage };
    },
  },
  {
    to: '/about',
    label: 'About',
    match: (path) => {
      const active = path === '/about' || path === '/about.html';
      return { isActive: active, isExactCurrent: active };
    },
  },
  {
    to: '/contact',
    label: 'Contact',
    match: (path) => {
      const active = path === '/contact' || path === '/contact.html';
      return { isActive: active, isExactCurrent: active };
    },
  },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const togglerRef = useRef<HTMLButtonElement | null>(null);
  const currentPath = normalizePath(pathname);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        togglerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const desktopMediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(min-width: 768px)')
        : null;

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    desktopMediaQuery?.addEventListener('change', handleBreakpointChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      desktopMediaQuery?.removeEventListener('change', handleBreakpointChange);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="site-header">
      <nav
        className="navbar navbar-expand-md navbar-light site-navbar"
        aria-label="Primary Navigation"
      >
        <div className="container header-inner">
          <Link
            className="navbar-brand brand-link"
            to="/"
            aria-label="Micah Samter — Home"
          >
            <img
              className="brand-logo"
              src="/images/logo1.svg"
              alt=""
              aria-hidden="true"
              width={147}
              height={100}
              decoding="async"
            />
          </Link>

          <button
            ref={togglerRef}
            className="navbar-toggler"
            type="button"
            aria-controls="primaryNavbar"
            aria-expanded={menuOpen}
            aria-label="Toggle primary navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon" aria-hidden="true" />
          </button>

          <div
            className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`}
            id="primaryNavbar"
          >
            <ul className="navbar-nav ml-auto nav-links">
              {NAV_ITEMS.map((item) => {
                const { isActive, isExactCurrent } = item.match(currentPath);
                return (
                  <li
                    key={item.to}
                    className={`nav-item${isActive ? ' active' : ''}`}
                  >
                    <Link
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                      to={item.to}
                      aria-current={isExactCurrent ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
