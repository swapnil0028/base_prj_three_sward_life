import { memo, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SWORDS } from '../data/swords';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Page, SwordIllustration } from './Page';

gsap.registerPlugin(ScrollTrigger);

export const BookStory = memo(function BookStory({ activeChapter, onChapterChange }) {
  const sectionRef = useRef(null);
  const pointerStartX = useRef(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  // step: -1 (closed), 0..5 (chapters 1..6), 6 (closed at end)
  const [step, setStep] = useState(0);

  const total = SWORDS.length;

  const goToStep = useCallback(
    (next) => {
      const clamped = Math.max(-1, Math.min(total, next));
      setStep(clamped);
      if (clamped >= 0 && clamped < total) {
        onChapterChange?.(clamped);
      }
    },
    [onChapterChange, total]
  );

  // Sync external chapter selection (from ChapterGuide or Gallery)
  useEffect(() => {
    if (typeof activeChapter === 'number' && activeChapter >= 0 && activeChapter < total) {
      setStep(activeChapter);
    }
  }, [activeChapter, total]);

  // GSAP ScrollTrigger pinning & scroll-scrubbed page flips on desktop
  useEffect(() => {
    if (isMobile || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${total * 520}`,
        pin: true,
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.06) {
            setStep(-1);
          } else if (p > 0.94) {
            setStep(total);
          } else {
            const mapped = Math.min(total - 1, Math.floor(((p - 0.06) / 0.88) * total));
            setStep(mapped);
            onChapterChange?.(mapped);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile, total, onChapterChange]);

  // Arrow key navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goToStep(step + 1);
      if (e.key === 'ArrowLeft') goToStep(step - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, goToStep]);

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 45) {
      goToStep(dx < 0 ? step + 1 : step - 1);
    }
  };

  const currentIdx = Math.max(0, Math.min(total - 1, step));
  const currentSword = SWORDS[currentIdx];
  const isOpen = step >= 0 && step < total;
  const isEnding = step >= total;

  return (
    <section id="chronicle" ref={sectionRef} className="book-section">
      <div className="container">
        <div className="book-section__header">
          <h2 className="section-heading">The Living Tome</h2>
          <p className="section-sub">
            Scroll, click, drag, or use arrow keys to turn the gilded leaves.
          </p>
        </div>

        {isMobile ? (
          <div
            className="book-mobile-card"
            data-book-page="true"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div className="book-mobile-card__art">
              <SwordIllustration id={currentSword.id} accent={currentSword.accent} size={170} />
            </div>
            <div className="page-meta">
              <span>Chapter {String(currentIdx + 1).padStart(2, '0')}</span>
              <span>{currentSword.type} • {currentSword.element}</span>
            </div>
            <h3 className="page-title" style={{ color: currentSword.accent }}>
              {currentSword.name}
            </h3>
            <p className="page-hero">
              {currentSword.hero.name} — <em>{currentSword.hero.role}</em>
            </p>
            <p className="page-legend">{currentSword.legend}</p>
            <div className="page-stats">
              {Object.entries(currentSword.stats).map(([key, val]) => (
                <div key={key} className="stat-row">
                  <span>{key}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-bar__fill"
                      style={{ '--stat-ratio': val / 10, background: currentSword.accent }}
                    />
                  </div>
                  <span>{val}/10</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="book-stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            <div className={`book-3d ${step < 0 ? 'is-closed' : ''} ${isEnding ? 'is-ending' : ''}`}>
              <div className="book-spine" />

              {/* Front Cover */}
              <div className={`book-cover ${isOpen || isEnding ? 'is-open' : ''}`}>
                <div className="book-cover__face">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 2L15 14H9L12 2Z" fill="var(--cover-trim)" />
                    <rect x="6" y="14" width="12" height="2.2" rx="1" fill="var(--cover-trim)" />
                    <rect x="11" y="16" width="2" height="6" rx="1" fill="#f6e7cb" />
                  </svg>
                  <div className="book-cover__emblem">BLADELORE</div>
                  <p style={{ opacity: 0.78, marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    Six Legends Tempered in Myth
                  </p>
                </div>

                {/* Inside cover shows Chapter 1 illustration */}
                <div className="book-cover__face book-cover__face--back">
                  <div className="page-meta" style={{ width: '100%' }}>
                    <span>Forged Relic</span>
                    <span>{SWORDS[0].element}</span>
                  </div>
                  <div className="page-art">
                    <div className="page-art__glow" style={{ background: SWORDS[0].accent }} />
                    <SwordIllustration id={SWORDS[0].id} accent={SWORDS[0].accent} size={230} />
                  </div>
                  <div className="page-meta" style={{ width: '100%' }}>
                    <span>{SWORDS[0].hero.name}</span>
                    <span>{SWORDS[0].name}</span>
                  </div>
                </div>
              </div>

              {/* 6 Spread Leaves */}
              {SWORDS.map((sword, idx) => (
                <Page
                  key={sword.id}
                  sword={sword}
                  nextSword={SWORDS[idx + 1] || null}
                  index={idx}
                  total={total}
                  isFlipped={idx < step}
                  isActive={idx === currentIdx && isOpen}
                  onFlip={() => goToStep(idx < step ? idx : idx + 1)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="book-controls">
          <button
            type="button"
            className="book-btn"
            onClick={() => goToStep(currentIdx - 1)}
            disabled={currentIdx === 0 && step <= 0}
          >
            Prev Page
          </button>
          <span className="book-counter">
            {String(currentIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="book-btn"
            onClick={() => goToStep(currentIdx + 1)}
            disabled={currentIdx === total - 1}
          >
            Next Page
          </button>
        </div>
      </div>
    </section>
  );
});
