'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Download } from 'lucide-react';
import { PRODUCTS } from '../lib/products';
import SIZES from '../lib/sizes.json';
import s from '../app/home.module.css';

const FIRST = PRODUCTS.findIndex((p) => p.id === 'sentinel');
const icon = (p) => `/icons/${p.id}.webp`;
const tone = (p) => ({ '--bg': p.bg, '--fg': p.fg });

function Shot({ id, alt, eager }) {
  const [w, h] = SIZES[id];
  return <img src={`/shots/${id}.webp`} alt={alt} width={w} height={h} style={{ '--w': w, '--h': h }} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

// The first screen: every product is a coloured strip, one of them open.
function Wall() {
  const [open, setOpen] = useState(FIRST);
  const timer = useRef(null);
  const soon = (i) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(i), 90); };
  const move = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const i = (open + d + PRODUCTS.length) % PRODUCTS.length;
    setOpen(i);
    e.currentTarget.querySelectorAll('button')[i].focus();
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ul className={s.wall} onKeyDown={move} style={{ '--n': PRODUCTS.length }}>
      {PRODUCTS.map((p, i) => {
        const on = i === open;
        return (
          <li
            key={p.id}
            className={`${s.strip} ${on ? s.on : ''}`}
            style={tone(p)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && soon(i)}
            onPointerLeave={() => clearTimeout(timer.current)}
          >
            <button type="button" className={s.tab} aria-expanded={on} aria-controls={`w-${p.id}`} tabIndex={on ? 0 : -1} onClick={() => setOpen(i)}>
              <img src={icon(p)} alt="" width="44" height="44" />
              <span>{p.name}</span>
            </button>
            <div id={`w-${p.id}`} className={s.pane} inert={!on}>
              <div className={s.paneText}>
                <h2>{p.name}</h2>
                <p>{p.short}</p>
                <a href={`#${p.id}`} className={s.btn}>See {p.name}<ArrowDown size={18} aria-hidden="true" /></a>
              </div>
              <a href={`#${p.id}`} className={s.paneShot} tabIndex={-1} aria-hidden="true">
                <Shot id={p.shots[0][0]} alt="" eager={i === FIRST} />
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Product({ p, flip }) {
  const subjects = [...new Set(p.shots.map((x) => x[3]).filter(Boolean))];
  const [subject, setSubject] = useState(subjects[0]);
  const [at, setAt] = useState(0);
  const shots = subjects.length ? p.shots.filter((x) => x[3] === subject) : p.shots;
  const row = useRef(null);

  return (
    <section id={p.id} className={`${s.product} ${flip ? s.flip : ''} ${shots.length < 2 ? s.single : ''}`} style={tone(p)} aria-labelledby={`h-${p.id}`}>
      <div className={s.head}>
        <div>
          <img src={icon(p)} alt="" width="76" height="76" loading="lazy" />
          <h2 id={`h-${p.id}`}>{p.name}</h2>
        </div>
        <div className={s.about}>
          <p>{p.about}</p>
          <div className={s.links}>
            {p.links.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i ? s.plain : s.btn} aria-label={`${l.label}${l.label.includes(p.name) ? '' : `: ${p.name}`}`}>
                {l.label}
                {l.icon ? <Download size={18} aria-hidden="true" /> : <ArrowUpRight size={18} aria-hidden="true" />}
              </a>
            ))}
            <span>{p.kind}</span>
          </div>
        </div>
      </div>

      {subjects.length > 0 && (
        <div className={s.subjects} role="group" aria-label={`${p.name} subjects`}>
          {subjects.map((x) => (
            <button key={x} type="button" aria-pressed={x === subject} onClick={() => { setSubject(x); setAt(0); row.current?.scrollTo({ left: 0 }); }}>{x}</button>
          ))}
        </div>
      )}

      <div className={s.show}>
        {shots.length > 1 && (
          <ul className={s.list}>
            {shots.map(([id, t, d], i) => (
              <li key={id} className={i === at ? s.now : ''}>
                <button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{t}</button>
                <div><p>{d}</p></div>
              </li>
            ))}
          </ul>
        )}
        <div className={s.stage} ref={row} tabIndex={-1}>
          {shots.map(([id, t, d], i) => (
            <figure key={id} className={i === at ? s.now : ''}>
              <Shot id={id} alt={`${p.name}: ${t}`} />
              <figcaption><b>{t}</b> {d}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <ul className={s.facts}>
        {p.facts.map((f) => <li key={f}><Check size={20} strokeWidth={2.25} aria-hidden="true" />{f}</li>)}
      </ul>
    </section>
  );
}

// Appears once the first screen is out of view.
function Dock() {
  const [here, setHere] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setHere(e.target.id);
      else setHere((h) => (h === e.target.id ? null : h));
    }), { rootMargin: '-50% 0px -50% 0px' });
    PRODUCTS.forEach((p) => io.observe(document.getElementById(p.id)));
    return () => io.disconnect();
  }, []);
  return (
    <nav className={`${s.dock} ${here ? s.up : ''}`} aria-label="Products" inert={!here}>
      {PRODUCTS.map((p) => (
        <a key={p.id} href={`#${p.id}`} aria-label={p.name} title={p.name} aria-current={here === p.id ? 'true' : undefined}>
          <img src={icon(p)} alt="" width="36" height="36" />
        </a>
      ))}
    </nav>
  );
}

export default function Showcase() {
  return (
    <>
      <div className={s.first}>
        <header className={s.top}>
          <a href="/" className={s.logo}><img src="/devnetra-black.svg" alt="Devnetra Consultancy" width="220" height="76" /></a>
          <h1>Software for your browser, your desktop and your studies.</h1>
        </header>
        <Wall />
      </div>
      <main>
        {PRODUCTS.map((p, i) => <Product key={p.id} p={p} flip={i % 2 === 1} />)}
      </main>
      <Dock />
      <footer className={s.foot}>
        <img src="/devnetra-white.svg" alt="Devnetra Consultancy" width="360" height="124" loading="lazy" />
        <div>
          <a href="mailto:devnetraconsultancy@gmail.com">devnetraconsultancy@gmail.com</a>
          <a href="https://github.com/DevnetraConsultancy" target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={18} aria-hidden="true" /></a>
          <p>© 2026 Devnetra Consultancy</p>
        </div>
      </footer>
    </>
  );
}
