import { memo } from 'react';

const THEMES = [
  { id: 'ember', label: 'Ember' },
  { id: 'frost', label: 'Frost' },
  { id: 'void', label: 'Void' },
];

export const ThemeToggle = memo(function ThemeToggle({ theme, onChange }) {
  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`theme-toggle__btn ${theme === t.id ? 'is-active' : ''}`}
          onClick={() => onChange(t.id)}
          aria-pressed={theme === t.id}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
});
