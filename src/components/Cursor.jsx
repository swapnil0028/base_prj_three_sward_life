import { memo, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

export const Cursor = memo(function Cursor() {
  const isTouch = useMediaQuery('(pointer: coarse)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const canvasRef = useRef(null);
  const tipRef = useRef(null);
  const [hoverMode, setHoverMode] = useState('default'); // default | action | book

  useEffect(() => {
    if (isTouch || reducedMotion) return;

    document.body.classList.add('has-magic-cursor');
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const points = [];
    const sparks = [];
    let mx = -100;
    let my = -100;
    let angle = -0.78;
    let scale = 1;
    let visible = false;
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const onMove = (e) => {
      const dx = e.clientX - mx;
      const dy = e.clientY - my;
      if (Math.hypot(dx, dy) > 1.5) {
        angle = Math.atan2(dy, dx);
      }
      mx = e.clientX;
      my = e.clientY;
      visible = true;
      if (Math.hypot(dx, dy) > 2) {
        points.push({ x: mx, y: my, life: 1 });
        if (points.length > 20) points.shift();
      }

      const target = document.elementFromPoint(mx, my);
      if (target?.closest?.('[data-book-page="true"]')) {
        setHoverMode('book');
        scale = 1.25;
      } else if (target?.closest?.('a, button, input')) {
        setHoverMode('action');
        scale = 1.45;
      } else {
        setHoverMode('default');
        scale = 1;
      }
    };

    const onDown = (e) => {
      mx = e.clientX;
      my = e.clientY;
      visible = true;
      points.push({ x: mx, y: my, life: 1 });
      const count = 8;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 2.2 + Math.random() * 3.4;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 1,
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Slash trail
      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        p0.life -= 0.075;
        if (p0.life <= 0) continue;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(255, 138, 76, ${Math.max(0, p0.life * 0.75)})`;
        ctx.lineWidth = Math.max(0.8, p0.life * 3.5);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      while (points.length && points[0].life <= 0) points.shift();

      // Spark burst
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.06;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2 * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 130, ${s.life})`;
        ctx.fill();
      }

      if (tipRef.current) {
        tipRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) rotate(${angle}rad) scale(${scale})`;
        tipRef.current.style.opacity = visible ? '1' : '0';
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-magic-cursor');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      cancelAnimationFrame(rafId);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch || reducedMotion) return null;

  return (
    <>
      <canvas ref={canvasRef} className="magic-cursor-canvas" aria-hidden="true" />
      <div ref={tipRef} className="magic-cursor-tip" aria-hidden="true">
        <svg width="30" height="30" viewBox="0 0 24 24" style={{ transform: 'translate(-12px, -12px)' }}>
          <path d="M2 12L21 8L15 12L21 16L2 12Z" fill="var(--accent)" stroke="#fff" strokeWidth="1" />
        </svg>
        {hoverMode === 'book' && <span className="magic-cursor-label">FLIP</span>}
      </div>
    </>
  );
});
