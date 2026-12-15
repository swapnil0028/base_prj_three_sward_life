import { memo } from 'react';

const BLADE_PATHS = {
  katana: 'M122 24 C132 72, 134 140, 126 196 L114 196 C120 140, 118 74, 112 36 Z',
  claymore: 'M120 18 L134 52 L130 194 L110 194 L106 52 Z',
  rapier: 'M120 16 L124 194 L116 194 Z',
  scimitar: 'M138 24 C156 78, 148 148, 125 196 L113 196 C130 148, 134 86, 124 38 Z',
  gladius: 'M120 26 L136 62 L132 194 L108 194 L104 62 Z',
  falchion: 'M116 20 C144 44, 146 118, 128 196 L110 196 L110 42 Z',
};

const GUARD_PATHS = {
  katana: 'M102 196 H138 V204 H102 Z',
  claymore: 'M84 188 L120 198 L156 188 L152 200 L120 206 L88 200 Z',
  rapier: 'M92 194 C98 214, 142 214, 148 194 H136 C132 204, 108 204, 104 194 Z',
  scimitar: 'M94 194 Q120 212 146 194 L142 204 Q120 218 98 204 Z',
  gladius: 'M94 192 H146 V206 H94 Z',
  falchion: 'M96 194 L146 190 L144 204 L98 204 Z',
};

export const SwordIllustration = memo(function SwordIllustration({ id, accent, size = 220 }) {
  const blade = BLADE_PATHS[id] || BLADE_PATHS.katana;
  const guard = GUARD_PATHS[id] || GUARD_PATHS.katana;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 260"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="55%" stopColor={accent} stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1c1917" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="128" r="76" stroke={accent} strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 6" />
      <path d={blade} fill={`url(#grad-${id})`} stroke={accent} strokeWidth="1.5" />
      <path d={guard} fill={accent} />
      <rect x="115" y="204" width="10" height="32" rx="3" fill="#2c2420" stroke={accent} strokeWidth="1.2" />
      <circle cx="120" cy="242" r="7" fill={accent} />
    </svg>
  );
});

export const Page = memo(function Page({ sword, nextSword, index, total, isFlipped, isActive, onFlip }) {
  return (
    <article
      className={`book-sheet ${isFlipped ? 'is-flipped' : ''} ${isActive ? 'is-active' : ''}`}
      style={{ zIndex: isFlipped ? index + 1 : total - index }}
      data-book-page="true"
      onClick={onFlip}
      aria-label={`Chapter ${index + 1}: ${sword.name}`}
    >
      {/* Front of leaf (right page when active) */}
      <div className="book-page book-page--front">
        <div>
          <div className="page-meta">
            <span>Chapter {String(index + 1).padStart(2, '0')}</span>
            <span>{sword.type} • {sword.element}</span>
          </div>
          <h3 className="page-title" style={{ color: sword.accent }}>
            {sword.name}
          </h3>
          <p className="page-hero">
            {sword.hero.name} — <em>{sword.hero.role}</em>
          </p>
          <p className="page-legend">{sword.legend}</p>
        </div>

        <div className="page-stats">
          {Object.entries(sword.stats).map(([key, val]) => (
            <div key={key} className="stat-row">
              <span>{key}</span>
              <div className="stat-bar">
                <div
                  className="stat-bar__fill"
                  style={{
                    '--stat-ratio': val / 10,
                    background: sword.accent,
                  }}
                />
              </div>
              <span>{val}/10</span>
            </div>
          ))}
        </div>
      </div>

      {/* Back of leaf (left page for the next chapter) */}
      <div className="book-page book-page--back">
        {nextSword ? (
          <>
            <div className="page-meta">
              <span>Forged Relic</span>
              <span>{nextSword.element}</span>
            </div>
            <div className="page-art">
              <div className="page-art__glow" style={{ background: nextSword.accent }} />
              <SwordIllustration id={nextSword.id} accent={nextSword.accent} size={230} />
            </div>
            <div className="page-meta">
              <span>{nextSword.hero.name}</span>
              <span>{nextSword.name}</span>
            </div>
          </>
        ) : (
          <div className="page-art" style={{ textAlign: 'center' }}>
            <div>
              <p className="page-meta" style={{ justifyContent: 'center', marginBottom: '0.75rem' }}>
                Epilogue
              </p>
              <h4 className="page-title">The Forge Awaits</h4>
              <p className="page-legend">Six blades, six oaths, carved into eternity.</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
});
