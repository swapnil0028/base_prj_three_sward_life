import { memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SwordIllustration } from './Page';

const TITLE = 'BLADELORE';

export const Hero = memo(function Hero({ onOpenBook }) {
  const titleRef = useRef(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const letters = titleRef.current.querySelectorAll('.hero__letter');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        letters,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.045,
          ease: 'power3.out',
        }
      );
    }, titleRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero__bg-glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div>
          <p className="hero__eyebrow">Interactive Mythic Tome</p>
          <h1 ref={titleRef} className="hero__title" aria-label={TITLE}>
            {TITLE.split('').map((ch, idx) => (
              <span key={idx} className="hero__letter" aria-hidden="true">
                {ch}
              </span>
            ))}
          </h1>
          <p className="hero__desc">
            Six legendary blades forged in starlight, tempest, and volcanic ash. Turn the gilded
            pages to awaken their tales and wielders.
          </p>
          <button type="button" className="btn-primary" onClick={onOpenBook}>
            <span>Open the Book</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="hero__visual">
          <div className="hero__sword-wrap">
            <SwordIllustration id="katana" accent="var(--accent)" size={300} />
          </div>
        </div>
      </div>
    </section>
  );
});
