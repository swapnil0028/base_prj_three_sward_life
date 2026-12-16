import { memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SWORDS } from '../data/swords';
gsap.registerPlugin(ScrollTrigger);

export const Marquee = memo(function Marquee() {
  const track = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tween = gsap.to(track.current, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: self => tween.timeScale(self.direction < 0 ? -1 : 1),
    });
    return () => { trigger.kill(); tween.kill(); };
  }, []);
  const items = [...SWORDS, ...SWORDS];
  return <div className="marquee" aria-label="Six legendary swords"><div className="marquee__track" ref={track}>{[0, 1].map(group => <div className="marquee__group" key={group} aria-hidden={group === 1}>{items.map((s, i) => <span className="marquee__item" key={`${group}-${s.id}-${i}`}><span className="marquee__dot" />{s.name}</span>)}</div>)}</div></div>;
});
