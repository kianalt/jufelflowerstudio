// BouquetVideo.jsx — vertical (9:16) time-lapse of a florist building a lush
// arrangement in a textured vase on a fluted pedestal, in a bright boutique.
// Self-contained React component (uses injected React). Loops seamlessly.

const { useState, useEffect } = React;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);
const p = (t, a, b, e = easeOutCubic) => { if (b <= a) return t >= b ? 1 : 0; return e(clamp((t - a) / (b - a), 0, 1)); };
const qp = (p0, p1, p2, t) => [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];

function petalPath(L, W) {
  return `M0 0 C ${-W} ${-L * 0.45}, ${-W * 0.55} ${-L}, 0 ${-L} C ${W * 0.55} ${-L}, ${W} ${-L * 0.45}, 0 0 Z`;
}

const SPECS = {
  peony: { rings: [{ n: 12, L: 31, W: 18, fill: 'url(#gPeony)' }, { n: 9, L: 23, W: 14, fill: 'url(#gPeony)' }, { n: 7, L: 14, W: 10, fill: 'url(#gPeonyIn)' }], core: '#e58fad', coreR: 5 },
  dahlia: { rings: [{ n: 14, L: 31, W: 9, fill: 'url(#gDahlia)' }, { n: 11, L: 23, W: 8, fill: 'url(#gDahlia)' }, { n: 8, L: 14, W: 7, fill: 'url(#gDahliaIn)' }], core: '#e9cf6a', coreR: 4 },
};

function Bloom({ type }) {
  const s = SPECS[type];
  const els = [];
  s.rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.n; i++) {
      const a = (360 / ring.n) * i + ri * 14;
      els.push(<path key={ri + '-' + i} d={petalPath(ring.L, ring.W)} fill={ring.fill} transform={`rotate(${a})`} stroke="rgba(150,90,80,0.06)" strokeWidth="0.5" />);
    }
  });
  els.push(<circle key="core" r={s.coreR} fill={s.core} />);
  return <g>{els}</g>;
}

function Hydrangea({ R, seed }) {
  let s = seed; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const count = Math.round(R / 8) + 7;
  const florets = [];
  for (let i = 0; i < count; i++) {
    const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * R;
    florets.push([Math.cos(a) * rr, Math.sin(a) * rr * 0.92, 0.82 + rnd() * 0.5]);
  }
  return (
    <g>
      {florets.map((f, i) => (
        <g key={i} transform={`translate(${f[0]} ${f[1]}) scale(${f[2]})`}>
          {[0, 90, 180, 270].map((d) => <ellipse key={d} cx="0" cy="-5.4" rx="4.2" ry="5.4" fill="url(#gHydra)" transform={`rotate(${d})`} />)}
          <circle r="1.7" fill="#efdca6" />
        </g>
      ))}
    </g>
  );
}

function Eucalyptus({ len, leaves }) {
  const n = leaves || 8;
  const els = [<path key="s" d={`M0 0 Q ${len * 0.05} ${-len * 0.5} 0 ${-len}`} stroke="#7a9050" strokeWidth="2.4" fill="none" />];
  for (let i = 1; i <= n; i++) {
    const y = -len * (i / (n + 0.6));
    const lr = Math.max(8, 17 - i * 0.7);
    els.push(<ellipse key={'l' + i} cx={-8} cy={y} rx={7.5} ry={lr} fill="url(#gLeaf)" transform={`rotate(-40 0 ${y})`} />);
    els.push(<ellipse key={'r' + i} cx={8} cy={y} rx={7.5} ry={lr} fill="url(#gLeaf)" transform={`rotate(40 0 ${y})`} />);
  }
  return <g>{els}</g>;
}

const Bv = { x: 540, y: 662 };

const EUCS = [
  { angle: -30, len: 220, leaves: 9, delay: 2.4 },
  { angle: 30, len: 220, leaves: 9, delay: 2.55 },
  { angle: -12, len: 250, leaves: 10, delay: 2.7 },
  { angle: 12, len: 250, leaves: 10, delay: 2.85 },
  { angle: -48, len: 180, leaves: 7, delay: 3.0 },
  { angle: 48, len: 180, leaves: 7, delay: 3.15 },
];

const BLOOMS = [
  { x: 452, y: 600, type: 'hydrangea', size: 1.08, delay: 3.0, seed: 7, r: 52 },
  { x: 628, y: 600, type: 'hydrangea', size: 1.08, delay: 3.2, seed: 13, r: 52 },
  { x: 540, y: 634, type: 'hydrangea', size: 1.12, delay: 3.4, seed: 21, r: 56 },
  { x: 388, y: 636, type: 'hydrangea', size: 0.94, delay: 3.6, seed: 33, r: 48 },
  { x: 692, y: 636, type: 'hydrangea', size: 0.94, delay: 3.8, seed: 41, r: 48 },
  { x: 474, y: 498, type: 'peony', size: 1.12, delay: 4.6, spin: -18 },
  { x: 610, y: 498, type: 'peony', size: 1.12, delay: 4.9, spin: 18 },
  { x: 540, y: 542, type: 'peony', size: 1.04, delay: 5.2, spin: 0 },
  { x: 426, y: 548, type: 'peony', size: 0.9, delay: 5.4, spin: -24 },
  { x: 656, y: 548, type: 'peony', size: 0.9, delay: 5.6, spin: 24 },
  { x: 540, y: 334, type: 'dahlia', size: 1.05, delay: 6.0, spin: -10 },
  { x: 440, y: 410, type: 'dahlia', size: 0.96, delay: 6.3, spin: -16 },
  { x: 644, y: 410, type: 'dahlia', size: 0.96, delay: 6.6, spin: 16 },
  { x: 518, y: 446, type: 'dahlia', size: 0.84, delay: 6.9, spin: 8 },
];

const FORS = [
  { p1: [360, 560], p2: [292, 458], delay: 7.6 },
  { p1: [720, 560], p2: [788, 458], delay: 7.8 },
  { p1: [648, 472], p2: [712, 360], delay: 8.0 },
  { p1: [432, 472], p2: [368, 360], delay: 8.2 },
];

const ALLIUMS = [
  { d: 'M540 660 C 560 430 700 372 662 206', end: [662, 206], delay: 8.8 },
  { d: 'M540 660 C 516 440 360 388 432 214', end: [432, 214], delay: 9.1 },
  { d: 'M540 660 C 548 410 592 300 562 156', end: [562, 156], delay: 9.4 },
];

function Pendant() {
  return (
    <g opacity="0.95">
      <line x1="800" y1="0" x2="812" y2="150" stroke="#cabfa9" strokeWidth="2" />
      <line x1="900" y1="0" x2="884" y2="150" stroke="#cabfa9" strokeWidth="2" />
      <path d="M770 150 L900 130 L880 250 L760 240 Z" fill="#e7ddca" />
      <path d="M860 175 L985 200 L940 300 L840 270 Z" fill="#ded3bd" />
      <path d="M800 250 L915 285 L865 360 L788 320 Z" fill="#e9dfcc" />
    </g>
  );
}

function BouquetVideo() {
  const D = 13.5;
  const t = useLoopTime(D);
  const fade = p(t, 0, 0.5, easeOutQuad) * (1 - p(t, 13.0, 13.5, easeOutQuad));
  const zoom = 1 + 0.05 * easeInOutSine(clamp(t / D, 0, 1));
  const sway = t > 10.5 ? Math.sin((t - 10.5) * 1.0) * 0.7 : 0;
  const setUp = p(t, 0.4, 1.8, easeOutCubic); // room + vase entrance
  const tp = p(t, 11.0, 12.0, easeOutQuad);

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#ece3d4', display: 'flex', justifyContent: 'center' }} data-screen-label={`t=${Math.floor(t)}s`}>
      <svg viewBox="0 0 1080 1920" height="100%" style={{ display: 'block', opacity: fade }} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3ece0" /><stop offset="62%" stopColor="#ece2d2" /><stop offset="100%" stopColor="#e3d8c5" />
          </linearGradient>
          <linearGradient id="gPedestal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e7ddca" /><stop offset="22%" stopColor="#f4efe4" /><stop offset="55%" stopColor="#f1ebdf" /><stop offset="100%" stopColor="#e0d5c0" />
          </linearGradient>
          <linearGradient id="gVase" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ddd0b9" /><stop offset="30%" stopColor="#f0e8d8" /><stop offset="62%" stopColor="#e9dfca" /><stop offset="100%" stopColor="#d6c8ae" />
          </linearGradient>
          <radialGradient id="gPeony" cx="50%" cy="36%" r="66%">
            <stop offset="0%" stopColor="#fcdfe8" /><stop offset="55%" stopColor="#f2acc2" /><stop offset="100%" stopColor="#e283a0" />
          </radialGradient>
          <radialGradient id="gPeonyIn" cx="50%" cy="40%" r="66%">
            <stop offset="0%" stopColor="#f8cdda" /><stop offset="100%" stopColor="#dd7c9a" />
          </radialGradient>
          <radialGradient id="gDahlia" cx="50%" cy="36%" r="66%">
            <stop offset="0%" stopColor="#fffaec" /><stop offset="55%" stopColor="#f4ead0" /><stop offset="100%" stopColor="#e9d79b" />
          </radialGradient>
          <radialGradient id="gDahliaIn" cx="50%" cy="40%" r="66%">
            <stop offset="0%" stopColor="#fdf3cf" /><stop offset="100%" stopColor="#e6cf86" />
          </radialGradient>
          <radialGradient id="gHydra" cx="50%" cy="38%" r="66%">
            <stop offset="0%" stopColor="#fad7e2" /><stop offset="100%" stopColor="#ec9fba" />
          </radialGradient>
          <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#aec283" /><stop offset="100%" stopColor="#728c4c" />
          </linearGradient>
          <linearGradient id="gAllium" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ec069" /><stop offset="100%" stopColor="#7e9c4f" />
          </linearGradient>
          <radialGradient id="vig" cx="50%" cy="40%" r="75%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" /><stop offset="76%" stopColor="rgba(255,255,255,0)" /><stop offset="100%" stopColor="rgba(80,72,52,0.16)" />
          </radialGradient>
        </defs>

        {/* room */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#gWall)" />
        {/* track light rail */}
        <line x1="120" y1="196" x2="980" y2="186" stroke="#d6cbb6" strokeWidth="3" opacity="0.7" />
        {[260, 430, 620, 820].map((x, i) => <circle key={i} cx={x} cy={192 - i * 2.4} r="5" fill="#cabfa8" opacity="0.7" />)}
        {/* arch door */}
        <path d="M92 880 L92 478 Q92 286 214 286 Q336 286 336 478 L336 880 Z" fill="#e7ddc9" stroke="#d2c6b0" strokeWidth="2" />
        <path d="M118 880 L118 486 Q118 312 214 312 Q310 312 310 486 L310 880" fill="none" stroke="#d8ccb6" strokeWidth="1.4" opacity="0.7" />
        {/* pendant */}
        <Pendant />
        {/* counter */}
        <path d="M0 812 L1080 800 L1080 1010 L0 1010 Z" fill="#f1ebdd" />
        <rect x="0" y="800" width="1080" height="5" fill="#f6f1e6" opacity="0.8" />

        {/* vignette */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#vig)" />

        {/* pedestal + vase + arrangement, scaled in on setup, push-in zoom */}
        <g transform={`translate(540 760) scale(${zoom}) translate(-540 -760)`}>
          <g transform={`translate(540 1000) scale(${0.96 + 0.04 * setUp}) translate(-540 -1000)`} opacity={setUp}>
            {/* pedestal */}
            <rect x="382" y="918" width="316" height="1002" fill="url(#gPedestal)" />
            {Array.from({ length: 13 }).map((_, i) => (
              <line key={i} x1={398 + i * 23} y1="930" x2={398 + i * 23} y2="1920" stroke="rgba(150,138,116,0.16)" strokeWidth="2" />
            ))}
            <ellipse cx="540" cy="918" rx="158" ry="30" fill="#f6f1e7" />
            <ellipse cx="540" cy="918" rx="158" ry="30" fill="none" stroke="rgba(150,138,116,0.25)" strokeWidth="1.5" />
          </g>

          {/* sway group: vase + flowers */}
          <g transform={`rotate(${sway} ${Bv.x} ${Bv.y})`}>
            {/* vase (drawn first; flowers overlap rim) */}
            <g opacity={setUp} transform={`translate(540 905) scale(${0.96 + 0.04 * setUp}) translate(-540 -905)`}>
              <path d="M468 640 C 408 706, 420 856, 494 902 L 586 902 C 660 856, 672 706, 612 640 Z" fill="url(#gVase)" stroke="rgba(150,134,108,0.2)" strokeWidth="1.5" />
              {/* speckle */}
              {[[490, 720], [560, 700], [600, 780], [470, 800], [540, 840], [590, 850], [510, 770], [620, 730]].map((d, i) => (
                <circle key={i} cx={d[0]} cy={d[1]} r="2.1" fill="rgba(150,132,104,0.22)" />
              ))}
              <ellipse cx="540" cy="640" rx="73" ry="14" fill="#e4d9c4" />
              <ellipse cx="540" cy="642" rx="60" ry="10" fill="#cdbe9f" />
            </g>

            {/* greenery (behind) */}
            {EUCS.map((e, i) => {
              const g = p(t, e.delay, e.delay + 0.8, easeOutCubic);
              if (g <= 0) return null;
              return (
                <g key={'e' + i} transform={`translate(${Bv.x} ${Bv.y}) rotate(${e.angle})`} opacity={clamp(g * 1.4, 0, 1)}>
                  <g transform={`scale(1 ${0.35 + 0.65 * g})`}><Eucalyptus len={e.len} leaves={e.leaves} /></g>
                </g>
              );
            })}

            {/* stems for blooms */}
            {BLOOMS.map((b, i) => {
              const g = p(t, b.delay - 0.6, b.delay - 0.02, easeOutCubic);
              if (g <= 0) return null;
              const baseY = b.y + (b.type === 'hydrangea' ? b.r * 0.5 : 16) * b.size;
              const ex = Bv.x + (b.x - Bv.x) * g, ey = Bv.y + (baseY - Bv.y) * g;
              const mx = (Bv.x + b.x) / 2 + (b.x - Bv.x) * 0.04, my = (Bv.y + ey) / 2;
              return <path key={'s' + i} d={`M${Bv.x} ${Bv.y} Q ${mx} ${my} ${ex} ${ey}`} stroke="#7e945a" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.9" />;
            })}

            {/* forsythia accents */}
            {FORS.map((f, i) => {
              const g = p(t, f.delay, f.delay + 1.0, easeOutCubic);
              if (g <= 0) return null;
              const ts = [0.42, 0.6, 0.76, 0.9, 1.0];
              return (
                <g key={'f' + i}>
                  <path d={`M${Bv.x} ${Bv.y} Q ${f.p1[0]} ${f.p1[1]} ${f.p2[0]} ${f.p2[1]}`} stroke="#8aa258" strokeWidth="2.6" fill="none" pathLength="100" strokeDasharray="100" strokeDashoffset={100 * (1 - g)} />
                  {ts.map((tt, k) => {
                    const fg = clamp((g - tt * 0.85) * 6, 0, 1);
                    if (fg <= 0) return null;
                    const pt = qp([Bv.x, Bv.y], f.p1, f.p2, tt);
                    return (
                      <g key={k} transform={`translate(${pt[0]} ${pt[1]}) scale(${fg * (0.8 + (1 - tt) * 0.5)})`}>
                        {[0, 72, 144, 216, 288].map((d) => <circle key={d} cx="0" cy="-5" r="3.4" fill="#f5da5c" transform={`rotate(${d})`} />)}
                        <circle r="2.4" fill="#e3b53c" />
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* blooms */}
            {BLOOMS.map((b, i) => {
              const bp = p(t, b.delay, b.delay + 0.95, easeOutBack);
              if (bp <= 0.001) return null;
              const breathe = t > b.delay + 0.95 ? 1 + 0.014 * Math.sin((t - b.delay) * 1.6 + i) : 1;
              const sc = b.size * (0.08 + 0.92 * clamp(bp, 0, 1.1)) * breathe;
              const op = clamp(bp * 1.6, 0, 1);
              const rot = (1 - clamp(bp, 0, 1)) * (b.spin || 0);
              return (
                <g key={'b' + i} transform={`translate(${b.x} ${b.y}) scale(${sc}) rotate(${rot})`} opacity={op} style={{ filter: 'drop-shadow(0 6px 9px rgba(96,70,60,0.18))' }}>
                  {b.type === 'hydrangea' ? <Hydrangea R={b.r} seed={b.seed} /> : <Bloom type={b.type} />}
                </g>
              );
            })}

            {/* tall looping allium stems (front) */}
            {ALLIUMS.map((a, i) => {
              const g = p(t, a.delay, a.delay + 1.1, easeOutCubic);
              if (g <= 0) return null;
              const podG = clamp((g - 0.84) / 0.16, 0, 1);
              return (
                <g key={'a' + i}>
                  <path d={a.d} stroke="url(#gAllium)" strokeWidth="5.5" fill="none" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={100 * (1 - g)} />
                  {podG > 0 && (
                    <g transform={`translate(${a.end[0]} ${a.end[1]}) scale(${podG})`}>
                      <ellipse cx="0" cy="0" rx="9" ry="15" fill="#9ec069" />
                      <ellipse cx="0" cy="-5" rx="5" ry="8" fill="#aecd7a" />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        </g>

        {/* brand caption */}
        {tp > 0 && (
          <g opacity={tp} transform={`translate(0 ${(1 - tp) * 14})`}>
            <text x="540" y="1788" textAnchor="middle" fontFamily="'Pinyon Script', cursive" fontSize="92" fill="#5c6342">Bloom &amp; Blossom</text>
            <text x="540" y="1838" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontSize="24" letterSpacing="10" fill="#8a8666">FLOWER BOUTIQUE</text>
          </g>
        )}
      </svg>
    </div>
  );
}

function useLoopTime(duration) {
  const [t, setT] = useState(0);
  useEffect(() => {
    let raf, start = null;
    const loop = (ts) => { if (start == null) start = ts; setT(((ts - start) / 1000) % duration); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [duration]);
  return t;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { BouquetVideo };
window.BouquetVideo = BouquetVideo;
