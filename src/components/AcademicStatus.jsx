const steps = [
  {
    period: 'Feb 2020',
    title: 'Secondary Education',
    institution: 'West Bengal Board of Secondary Education (WBBSE)',
    score: '60.4%',
  },
  {
    period: 'Feb 2022',
    title: 'Higher Secondary',
    institution: 'West Bengal Board of Higher Secondary Education (WBBHSE)',
    score: '80.6%',
  },
  {
    period: 'Aug 2022 – Aug 2025',
    title: 'B.Sc. (Hons.) Computer Science',
    institution: 'Maharaja Manindra Chandra College, University of Calcutta, Kolkata',
    score: '6.464 / 10 · First Class',
  },
  {
    period: 'Dec 2025 – June 2027',
    title: 'Master of Computer Applications',
    institution: 'Techno India University, Kolkata',
    score: '8.82 / 10',
    current: true,
  },
];

const styles = `
.chain {
  /* ── Theme tokens ─────────────────────────────── */
  --c-accent: #a855f7;
  --c-accent-bright: #c084fc;
  --c-accent-pale: #e9d5ff;
  --c-ink: #f7f4ff;
  --c-muted: rgba(213, 203, 243, 0.62);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  position: relative;
  isolation: isolate;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  background: radial-gradient(75% 130% at 50% 0%, rgba(168, 85, 247, 0.09), transparent 70%);
  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ── Timeline rail ─────────────────────────────── */
.chain::before {
  content: "";
  position: absolute;
  top: 7px;
  left: 12.5%;
  right: 12.5%;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(
    90deg,
    rgba(168, 85, 247, 0.35) 0%,
    rgba(192, 132, 252, 0.75) 22%,
    rgba(233, 213, 255, 0.9) 50%,
    rgba(192, 132, 252, 0.75) 78%,
    rgba(168, 85, 247, 0.35) 100%
  );
  box-shadow: 0 0 16px rgba(168, 85, 247, 0.4);
  transform-origin: 50% 50%;
  animation: railDraw 1.2s var(--ease-out) backwards;
}

/* Travelling light along the rail */
.chain::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 12.5%;
  right: 12.5%;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, rgba(233, 213, 255, 0.95), transparent);
  background-size: 26% 100%;
  background-repeat: no-repeat;
  filter: blur(3px);
  opacity: 0.85;
  pointer-events: none;
  animation: railSweep 6s ease-in-out infinite;
}

@keyframes railDraw {
  from { transform: scaleX(0); opacity: 0; }
  to   { transform: scaleX(1); opacity: 1; }
}

@keyframes railSweep {
  0%   { background-position: -35% 0; }
  100% { background-position: 135% 0; }
}

@keyframes railSweepY {
  0%   { background-position: 0 -35%; }
  100% { background-position: 0 135%; }
}

/* ── Step ──────────────────────────────────────── */
.chain-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 12px;
}

/* hairline connector from node down to card */
.chain-step::before {
  content: "";
  position: absolute;
  top: 16px;
  left: 50%;
  width: 1px;
  height: 26px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, rgba(192, 132, 252, 0.55), rgba(168, 85, 247, 0.04));
}

/* ── Node ──────────────────────────────────────── */
.chain-dot {
  position: relative;
  z-index: 2;
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
  margin-bottom: 26px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 28%, #33205c 0%, #0b0716 70%);
  box-shadow:
    0 0 0 3px rgba(9, 5, 18, 0.95),
    0 0 0 4px rgba(168, 85, 247, 0.3),
    0 0 20px rgba(168, 85, 247, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.16);
  transition: box-shadow 0.45s var(--ease-out), transform 0.45s var(--ease-out);
}

.chain-step:hover .chain-dot {
  box-shadow:
    0 0 0 3px rgba(9, 5, 18, 0.95),
    0 0 0 4px rgba(192, 132, 252, 0.55),
    0 0 28px rgba(192, 132, 252, 0.7),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
}

.chain-step.is-current .chain-dot {
  background: radial-gradient(circle at 50% 28%, #ffffff 0%, #e9d5ff 22%, #c084fc 55%, #7c3aed 100%);
  animation: dotPulse 2.4s ease-in-out infinite;
}

@keyframes dotPulse {
  0%, 100% {
    box-shadow:
      0 0 0 3px rgba(9, 5, 18, 0.95),
      0 0 0 4px rgba(192, 132, 252, 0.5),
      0 0 24px rgba(192, 132, 252, 0.6),
      inset 0 1px 2px rgba(255, 255, 255, 0.7);
  }
  50% {
    box-shadow:
      0 0 0 3px rgba(9, 5, 18, 0.95),
      0 0 0 10px rgba(192, 132, 252, 0),
      0 0 38px rgba(192, 132, 252, 0.9),
      inset 0 1px 2px rgba(255, 255, 255, 0.7);
  }
}

/* ── Card ──────────────────────────────────────── */
.chain-card {
  position: relative;
  width: 100%;
  padding: 22px 18px 24px;
  text-align: center;
  border-radius: 14px;
  overflow: hidden;
  background:
    radial-gradient(140% 100% at 50% -20%, rgba(168, 85, 247, 0.2), transparent 60%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0) 42%),
    linear-gradient(180deg, rgba(17, 11, 31, 0.72), rgba(8, 5, 16, 0.86));
  -webkit-backdrop-filter: blur(20px) saturate(170%);
  backdrop-filter: blur(20px) saturate(170%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.07) inset,
    0 -1px 0 rgba(0, 0, 0, 0.4) inset,
    0 20px 44px -26px rgba(0, 0, 0, 0.95),
    0 3px 8px -4px rgba(0, 0, 0, 0.7);
  transition:
    transform 0.5s var(--ease-out),
    box-shadow 0.5s var(--ease-out),
    background 0.5s var(--ease-out);
  animation: cardRise 0.75s var(--ease-out) backwards;
  animation-delay: calc(var(--i, 0) * 90ms + 140ms);
}

/* Gradient hairline border (mask trick) */
.chain-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    160deg,
    rgba(233, 213, 255, 0.55) 0%,
    rgba(168, 85, 247, 0.25) 22%,
    rgba(168, 85, 247, 0.06) 55%,
    rgba(168, 85, 247, 0.3) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0.85;
  transition: opacity 0.45s var(--ease-out);
  pointer-events: none;
}

/* Specular sweep on hover */
.chain-card::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    112deg,
    transparent 34%,
    rgba(255, 255, 255, 0.07) 45%,
    rgba(233, 213, 255, 0.18) 50%,
    rgba(255, 255, 255, 0.07) 55%,
    transparent 66%
  );
  transform: translateX(-130%);
  transition: transform 1.15s var(--ease-out);
  pointer-events: none;
}

.chain-card:hover {
  transform: translateY(-6px);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.1) inset,
    0 -1px 0 rgba(0, 0, 0, 0.4) inset,
    0 30px 60px -30px rgba(0, 0, 0, 1),
    0 3px 8px -4px rgba(0, 0, 0, 0.7),
    0 0 40px -6px rgba(168, 85, 247, 0.45);
}

.chain-card:hover::before { opacity: 1; }
.chain-card:hover::after  { transform: translateX(130%); }

.chain-step.is-current .chain-card {
  background:
    radial-gradient(140% 100% at 50% -20%, rgba(192, 132, 252, 0.28), transparent 62%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0) 42%),
    linear-gradient(180deg, rgba(24, 14, 44, 0.78), rgba(10, 6, 20, 0.88));
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.1) inset,
    0 -1px 0 rgba(0, 0, 0, 0.4) inset,
    0 22px 46px -26px rgba(0, 0, 0, 0.95),
    0 0 44px -10px rgba(168, 85, 247, 0.5);
}

.chain-step.is-current .chain-card::before { opacity: 1; }

@keyframes cardRise {
  from { opacity: 0; transform: translateY(18px) scale(0.985); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

/* ── Typography ────────────────────────────────── */
.chain-period {
  display: block;
  margin-bottom: 12px;
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  background: linear-gradient(100deg, #f3e8ff 0%, #c084fc 70%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.chain-title {
  margin: 0 0 8px;
  font-size: clamp(1rem, 1.15vw, 1.08rem);
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: -0.015em;
  color: var(--c-ink);
  text-wrap: balance;
}

.chain-inst {
  margin: 0 0 16px;
  font-size: 0.845rem;
  line-height: 1.55;
  letter-spacing: 0.005em;
  color: var(--c-muted);
  text-wrap: pretty;
}

.chain-score {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(168, 85, 247, 0.32);
  background: linear-gradient(180deg, rgba(168, 85, 247, 0.16), rgba(168, 85, 247, 0.06));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 0 18px -8px rgba(168, 85, 247, 0.8);
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--c-accent-pale);
}

.chain-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 12px;
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 0.65rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(216, 180, 254, 0.8);
}

.chain-note::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--c-accent-bright);
  box-shadow: 0 0 8px rgba(192, 132, 252, 0.9);
  animation: noteBlink 1.8s ease-in-out infinite;
}

@keyframes noteBlink {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.3; }
}

/* ── Mobile ────────────────────────────────────── */
@media (max-width: 900px) {
  .chain {
    grid-template-columns: 1fr;
  }

  .chain::before {
    top: 8px;
    bottom: 0;
    left: 7px;
    right: auto;
    width: 2px;
    height: auto;
    background: linear-gradient(
      180deg,
      rgba(168, 85, 247, 0.35) 0%,
      rgba(192, 132, 252, 0.75) 12%,
      rgba(233, 213, 255, 0.9) 50%,
      rgba(192, 132, 252, 0.75) 88%,
      rgba(168, 85, 247, 0.35) 100%
    );
  }

  .chain::after {
    top: 0;
    bottom: 0;
    left: 4px;
    right: auto;
    width: 8px;
    height: auto;
    background: linear-gradient(180deg, transparent, rgba(233, 213, 255, 0.95), transparent);
    background-size: 100% 26%;
    animation-name: railSweepY;
  }

  .chain-step {
    flex-direction: row;
    align-items: flex-start;
    padding: 0 0 28px 40px;
  }

  .chain-step:last-child {
    padding-bottom: 0;
  }

  .chain-dot {
    position: absolute;
    top: 0;
    left: 0;
    margin: 0;
  }

  .chain-step::before {
    top: 8px;
    left: 16px;
    width: 24px;
    height: 1px;
    transform: none;
    background: linear-gradient(90deg, rgba(192, 132, 252, 0.55), rgba(168, 85, 247, 0.04));
  }

  .chain-card {
    text-align: left;
  }

  .chain-note {
    justify-content: flex-start;
  }
}

/* ── Reduced motion ────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .chain *,
  .chain *::before,
  .chain *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

export default function AcademicStatus() {
  return (
    <>
      <style>{styles}</style>
      <ol className="chain">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`chain-step${step.current ? ' is-current' : ''}`}
            style={{ '--i': i }}
          >
            <span className="chain-dot" aria-hidden="true" />
            <div className="chain-card">
              <span className="chain-period">{step.period}</span>
              <h3 className="chain-title">{step.title}</h3>
              <p className="chain-inst">{step.institution}</p>
              <span className="chain-score">{step.score}</span>
              {step.current && <span className="chain-note">In progress</span>}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}