import { memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SWORDS } from '../data/swords';
import { SwordIllustration } from './Page';
gsap.registerPlugin(ScrollTrigger);

export const SwordGallery = memo(function SwordGallery({ activeChapter, onSelect }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => gsap.fromTo('.sword-card', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: ref.current, start: 'top 78%' } }), ref);
    return () => ctx.revert();
  }, []);
  return <section className="gallery" id="gallery" ref={ref}><div className="container"><p className="hero__eyebrow">The armory</p><h2 className="section-heading">Relics of the Old World</h2><p className="section-sub">Choose a blade and return to its chapter.</p><div className="gallery__grid">{SWORDS.map((s, i) => <button className={`sword-card ${activeChapter === i ? 'is-current' : ''}`} key={s.id} onClick={() => onSelect(i)} style={{ '--card-accent': s.accent }}><div className="sword-card__top"><span className="sword-card__badge">{s.type}</span><span>{String(i + 1).padStart(2, '0')}</span></div><div className="sword-card__art"><SwordIllustration id={s.id} accent={s.accent} size={115} /></div><h3 className="sword-card__title">{s.name}</h3><p className="sword-card__hero">{s.hero.name} · {s.element}</p><p className="sword-card__legend">{s.legend}</p><div className="sword-card__stats"><span>POW {s.stats.power}</span><span>SPD {s.stats.speed}</span><span>MYTH {s.stats.legend}</span></div></button>)}</div></div></section>;
});
