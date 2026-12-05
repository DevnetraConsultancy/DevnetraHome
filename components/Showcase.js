'use client';
import { memo, useEffect, useRef, useState } from 'react';
import s from '../app/home.module.css';

const DELAY = 5000; // ms per slide
const pad = (n) => String(n).padStart(2, '0');

const Chevron = ({ left }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d={left ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5'} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Fine-line mandala (Devnetra = "divine eye"): rings, petals and spokes, drawn once.
const ring = (n, f) => Array.from({ length: n }, (_, i) => f((i * 360) / n, i));
// memo: ~200 static SVG nodes, no need to rebuild them on every slide change.
const Mandala = memo(({ className }) => (
  <svg className={className} viewBox="-300 -300 600 600" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="0.8">
    {[34, 62, 112, 168, 226, 288].map((r) => <circle key={r} r={r} />)}
    {ring(12, (a) => <path key={'p' + a} transform={`rotate(${a})`} d="M0-34C14-52 14-90 0-112C-14-90-14-52 0-34Z" />)}
    {ring(24, (a) => <path key={'q' + a} transform={`rotate(${a + 7.5})`} d="M0-112C10-128 10-152 0-168C-10-152-10-128 0-112Z" />)}
    {ring(48, (a) => <line key={'l' + a} transform={`rotate(${a})`} y1="-168" y2="-226" />)}
    {ring(36, (a) => <path key={'r' + a} transform={`rotate(${a})`} d="M-14-226Q0-262 14-226" />)}
    {ring(72, (a) => <circle key={'d' + a} transform={`rotate(${a})`} cy="-258" r="1.6" fill="currentColor" stroke="none" />)}
    <circle r="12" />
    <circle r="4" fill="currentColor" stroke="none" />
  </svg>
));
Mandala.displayName = 'Mandala';

export default function Showcase({ groups }) {
  const all = groups.flatMap((g) => g.apps);
  const [sel, setSel] = useState(0);
  const [slide, setSlide] = useState(0);
  const [still, setStill] = useState(false); // prefers-reduced-motion: no autoplay
  const hoverT = useRef(null);
  const previewRef = useRef(null);

  const p = all[sel];
  const slides = [
    { type: 'overview', src: p.hero, t: 'Overview' },
    ...p.features.map((f) => ({ type: 'feature', ...f })),
  ];
  const n = slides.length;

  const choose = (i) => {
    if (i === sel) return;
    setSel(i);
    setSlide(0);
  };
  const step = (d) => setSlide((v) => (v + d + n) % n);

  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const f = () => setStill(m.matches);
    f();
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);

  // Autoplay: next slide, and after the last slide the next product.
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => {
      if (slide < n - 1) setSlide(slide + 1);
      else { setSel((sel + 1) % all.length); setSlide(0); }
    }, DELAY);
    return () => clearTimeout(t);
  }, [slide, sel, still, n, all.length]);

  // Warm the cache one step ahead only: the next slide, and when idle the next product's hero.
  // (Loading every screenshot up front made the first visit slow.)
  useEffect(() => {
    const load = (src) => { if (src) { const im = new Image(); im.decoding = 'async'; im.src = src; } };
    const ahead = () => {
      load(slides[(slide + 1) % n].src);
      if (slide === n - 1 || n === 1) load(all[(sel + 1) % all.length].hero);
    };
    const id = window.requestIdleCallback ? requestIdleCallback(ahead) : setTimeout(ahead, 800);
    return () => (window.cancelIdleCallback ? cancelIdleCallback(id) : clearTimeout(id));
  }, [sel, slide]); // eslint-disable-line react-hooks/exhaustive-deps

  // Slides are stacked and hidden with visibility, which does not stop the browser from
  // fetching their images, so only the current, previous and next slides get a src.
  const near = (k) => k === slide || k === (slide + 1) % n || k === (slide - 1 + n) % n;

  useEffect(() => {
    const h = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const i = (sel + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length;
        choose(i);
        document.getElementById('dp-' + all[i].id)?.focus();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  // Selection changes on click only: switching on hover made it impossible to move the
  // mouse across the list (e.g. to the Open button) without changing the product.
  const click = (i) => {
    choose(i);
    if (window.matchMedia('(max-width: 979px)').matches) previewRef.current?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  };

  let idx = -1;
  return (
    <div className={s.body} style={{ '--ac': p.theme.ac, '--b1': p.theme.b1 }}>
      <nav className={s.side} aria-label="Products">
        <header className={s.brand}>
          <span className={s.mark} aria-hidden="true"><Mandala /></span>
          <h1><b>Devnetra</b><span>Flagship Products</span></h1>
        </header>
        {groups.map((g) => (
          <div key={g.title} className={s.group}>
            <div className={s.gl}>
              <span>{g.title}</span>
              <span>{g.apps.length}</span>
            </div>
            <ul>
              {g.apps.map((a) => {
                const i = ++idx;
                return (
                  <li key={a.id} className={s.row}>
                    <button
                      id={'dp-' + a.id}
                      type="button"
                      className={`${s.item} ${i === sel ? s.on : ''}`}
                      style={{ '--rac': a.theme.ac, '--rb': a.theme.b1 }}
                      aria-pressed={i === sel}
                      onClick={() => click(i)}
                    >
                      <img src={a.icon} alt="" width="36" height="36" />
                      <span>
                        <b>{a.name}</b>
                        <span>{a.desc}</span>
                      </span>
                    </button>
                    <a className={s.ext} href={a.href} target="_blank" rel="noopener noreferrer" aria-label={`${a.open} ${a.name}`} tabIndex={-1}>↗</a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <footer className={s.sideFoot}>
          <a className={s.gh} href="https://github.com/DevnetraConsultancy" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
            DevnetraConsultancy
          </a>
          <p>© 2026 Devnetra Consultancy</p>
        </footer>
      </nav>

      <section ref={previewRef} className={s.preview} style={{ '--b1': p.theme.b1, '--b2': p.theme.b2, '--g1': p.theme.g1, '--g2': p.theme.g2, '--ac': p.theme.ac }} aria-label={`${p.name} preview`}>
        <div className={s.bg} aria-hidden="true" />
        <Mandala className={s.mandala} />

        <header className={s.pHead} key={'h' + sel}>
          <img src={p.icon} alt="" width="48" height="48" />
          <div>
            <h2>{p.name}</h2>
            <p>{p.kind}</p>
          </div>
          <a className={s.open} href={p.href} target="_blank" rel="noopener noreferrer">
            {p.open}
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 16 16 8M9 8h7v7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </header>

        <div className={s.stage}>
          {slides.map((sl, k) => (
            <div key={sel + '-' + k} className={`${s.slide} ${k === slide ? s.cur : ''}`} aria-hidden={k !== slide}>
              <div className={s.copyCol}>
                {sl.type === 'overview' ? (
                  <>
                    <p className={s.lead}>{p.tip}</p>
                    <ul className={s.facts}>
                      {p.facts.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </>
                ) : (
                  <>
                    <span className={s.idx}>{pad(k + 1)} / {pad(n)}</span>
                    <h3>{sl.t}</h3>
                    <p>{sl.d}</p>
                  </>
                )}
              </div>
              <div className={s.shotCol}>
                <div className={s.float}>
                  <figure className={s.frame}>
                    {near(k) && <img src={sl.src} alt={`${p.name}: ${sl.t}`} decoding="async" fetchPriority={k === slide ? 'high' : 'low'} />}
                  </figure>
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className={s.pFoot}>
          <span className={s.count}>{pad(slide + 1)} <em>/ {pad(n)}</em></span>
          <div className={s.dots} role="tablist" aria-label="Slides">
            {slides.map((sl, k) => (
              <button key={k} type="button" role="tab" aria-selected={k === slide} aria-label={sl.t} className={k === slide ? s.dotOn : ''} onClick={() => setSlide(k)}>
                {k === slide && !still && <i key={sel + '-' + slide} style={{ animationDuration: DELAY + 'ms' }} />}
              </button>
            ))}
          </div>
          <div className={s.arrows}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous slide" disabled={n < 2}><Chevron left /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next slide" disabled={n < 2}><Chevron /></button>
          </div>
        </footer>
      </section>
    </div>
  );
}
