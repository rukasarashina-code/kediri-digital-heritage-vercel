'use client';
import { useEffect, useRef } from 'react';

export default function Hero({ photo, alt, caption, children }) {
  const ref = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (ev) => {
      const r = hero.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      hero.style.setProperty('--mx', x * 100 + '%');
      hero.style.setProperty('--my', y * 100 + '%');
      hero.style.setProperty('--px', (x - 0.5).toFixed(3));
      hero.style.setProperty('--py', (y - 0.5).toFixed(3));
    };
    const onScroll = () => {
      if (window.scrollY < window.innerHeight) hero.style.setProperty('--sy', window.scrollY * 0.18 + 'px');
    };
    hero.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Debu emas
    const canvas = cv.current;
    const cx = canvas.getContext('2d');
    let W = 0, H = 0, raf = 0;
    const size = () => { W = canvas.width = hero.clientWidth; H = canvas.height = hero.clientHeight; };
    size();
    window.addEventListener('resize', size);
    const P = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.6, s: Math.random() * 0.0004 + 0.0001, a: Math.random() * 6 }));
    const tick = () => {
      cx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.y -= p.s; p.a += 0.02;
        if (p.y < 0) { p.y = 1; p.x = Math.random(); }
        cx.beginPath();
        cx.fillStyle = 'rgba(249,187,50,' + (0.25 + 0.35 * Math.sin(p.a)) + ')';
        cx.arc(p.x * W + Math.sin(p.a) * 8, p.y * H, p.r, 0, 6.3);
        cx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      hero.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" ref={ref} aria-labelledby="h1">
      <div className="hero-photo"><img src={photo} alt={alt} fetchPriority="high" decoding="async" /></div>
      <canvas id="dust" ref={cv} aria-hidden="true"></canvas>
      <div className="wrap">{children}</div>
      <span className="hero-cap">{caption}</span>
      <span className="scroll-cue" aria-hidden="true"></span>
      <span className="hero-glow" aria-hidden="true"></span>
    </section>
  );
}
