import { memo } from 'react';
import { SWORDS } from '../data/swords';
import { useScrollProgress } from '../hooks/useScrollProgress';

export const ChapterGuide = memo(function ChapterGuide({ activeChapter, onSelectChapter }) {
  const progress = useScrollProgress();
  const trackHeight = (SWORDS.length - 1) * 26;
  const swordY = progress * trackHeight;

  return (
    <>
      {/* Thin sword-blade progress line at the top */}
      <div className="blade-progress" aria-hidden="true">
        <div
          className="blade-progress__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Fixed vertical bookmark ribbon on the right */}
      <aside className="chapter-guide" aria-label="Chapter bookmark guide">
        <div className="chapter-guide__track">
          <div
            className="chapter-guide__sword"
            style={{ transform: `translate(-50%, ${swordY}px)` }}
            aria-hidden="true"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15 14H9L12 2Z" />
              <rect x="7" y="14" width="10" height="2" rx="1" />
            </svg>
          </div>

          {SWORDS.map((sword, idx) => (
            <button
              key={sword.id}
              type="button"
              className={`chapter-guide__dot ${activeChapter === idx ? 'is-active' : ''}`}
              onClick={() => onSelectChapter(idx)}
              aria-label={`Jump to ${sword.name}`}
            >
              <span className="chapter-guide__label">{sword.name}</span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
});
