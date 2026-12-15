import { memo, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const LINKS = [
  { href: '#chronicle', label: 'Chronicle' },
  { href: '#armory-3d', label: '3D Forge' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#forge-oath', label: 'Oath' },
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
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2L14.5 14H9.5L12 2Z" fill="var(--accent)" />
            <rect x="7" y="14" width="10" height="2" rx="1" fill="var(--accent-2)" />
            <rect x="11" y="16" width="2" height="6" rx="1" fill="currentColor" />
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
