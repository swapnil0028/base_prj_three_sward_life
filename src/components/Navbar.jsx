import { memo, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  { href: '#chronicle', label: 'Chronicle' },
  { href: '#armory-3d', label: '3D Forge' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#oath', label: 'Oath' },
];

export const Navbar = memo(function Navbar({ theme, onThemeChange, onNavigate }) {
  const [open, setOpen] = useState(false);

  const handleLink = (e, href) => {
    e.preventDefault();
    setOpen(false);
    onNavigate?.(href);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" onClick={(e) => handleLink(e, '#top')}>
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M23.5 3.5 19 20l-3 3L13 20 23.5 3.5Z" fill="var(--accent)" stroke="var(--accent-2)" strokeWidth="1" strokeLinejoin="round" />
            <path d="m13 20 3 3-2.5 2.5-3-3L13 20Z" fill="var(--accent-2)" />
            <path d="m9 22 5 5M11.5 19.5l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="m12 27-1.5 1.5" stroke="var(--accent-2)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <span>BLADELORE</span>
        </a>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__link"
              onClick={(e) => handleLink(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <button
            type="button"
            className="navbar__burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6L18 18M6 18L18 6" />
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
});
