import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BookStory } from './components/BookStory';
import { Marquee } from './components/Marquee';
import { SwordGallery } from './components/SwordGallery';
import { Footer } from './components/Footer';
import { Cursor } from './components/Cursor';
import { ChapterGuide } from './components/ChapterGuide';
import { SWORDS } from './data/swords';

const SwordViewer3D = lazy(() => import('./components/SwordViewer3D'));
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('bladelore-theme') || 'ember'; } catch { return 'ember'; }
  });
  const activeSword = useMemo(() => SWORDS[activeChapter] || SWORDS[0], [activeChapter]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('bladelore-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      lerp: reducedMotion ? 1 : 0.12,
      smoothWheel: !reducedMotion,
      syncTouch: false,
      wheelMultiplier: 0.9,
    });
    window.__bladeloreLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    ScrollTrigger.refresh();
    return () => { gsap.ticker.remove(ticker); lenis.destroy(); delete window.__bladeloreLenis; };
  }, []);

  const navigate = useCallback((href) => {
    const target = document.querySelector(href);
    if (target) {
      if (window.__bladeloreLenis) window.__bladeloreLenis.scrollTo(target, { offset: -8, duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);
  const selectChapter = useCallback((index) => {
    setActiveChapter(index);
    navigate('#chronicle');
  }, [navigate]);

  return <>
    <Navbar theme={theme} onThemeChange={setTheme} onNavigate={navigate} />
    <ChapterGuide activeChapter={activeChapter} onSelectChapter={selectChapter} />
    <main>
      <Hero onOpenBook={() => navigate('#chronicle')} />
      <Marquee />
      <BookStory activeChapter={activeChapter} onChapterChange={setActiveChapter} />
      <Suspense fallback={<section className="viewer-section"><div className="container viewer-fallback">Summoning the armory…</div></section>}>
        <SwordViewer3D sword={activeSword} onSelect={setActiveChapter} activeChapter={activeChapter} />
      </Suspense>
      <SwordGallery activeChapter={activeChapter} onSelect={selectChapter} />
      <section className="forge" id="forge-oath">
        <div className="forge__pattern" aria-hidden="true" />
        <div className="forge__content">
          <p className="hero__eyebrow">The smith's vow</p>
          <blockquote className="forge__quote">“A blade remembers every hand that raised it—and every mercy that stayed its edge.”</blockquote>
          <cite className="forge__cite">— Inscription beneath the First Anvil</cite>
        </div>
      </section>
    </main>
    <Footer />
    <Cursor />
  </>;
}
