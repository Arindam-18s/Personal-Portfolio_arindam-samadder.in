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
    institution: 'University of Calcutta, Kolkata',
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
  /* Local theme tokens — tweak these to re-skin the whole chain */
  --c-accent: #a855f7;
  --c-accent-bright: #c084fc;
  --c-accent-soft: rgba(168, 85, 247, 0.25);
  --c-text: #f4f1ff;
  --c-muted: rgba(226, 217, 255, 0.64);
  --c-surface: rgba(12, 8, 24, 0.5);

  position: relative;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Timeline rail */
.chain::before {
  content: "";
  position: absolute;
  top: 8px;
  left: 12.5%;
  right: 12.5%;
  height: 2px;
  background: linear-gradient(
    90deg,
    rgba(168, 85, 247, 0.12),
    rgba(168, 85, 247, 0.85) 18%,
    rgba(192, 132, 252, 0.95) 82%,
    rgba(168, 85, 247, 0.12)
  );
  box-shadow: 0 0 14px rgba(168, 85, 247, 0.35);
}

.chain-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 12px;
}

/* Frosted node */
.chain-dot {
  position: relative;
  z-index: 1;
  width: 18px;
  height: 18px;
  margin-bottom: 24px;
  border-radius: 50%;
  background: rgba(10, 6, 20, 0.85);
  border: 1.5px solid rgba(168, 85, 247, 0.85);
  box-shadow:
    0 0 12px rgba(168, 85, 247, 0.45),
    inset 0 0 6px rgba(168, 85, 247, 0.25);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}

.chain-step.is-current .chain-dot {
  background: var(--c-accent-bright);
  border-color: #e9d5ff;
  animation: chainPulse 2s ease-in-out infinite;
}

@keyframes chainPulse {
  0%, 100% {
    box-shadow:
      0 0 0 0 rgba(168, 85, 247, 0.55),
      0 0 12px rgba(168, 85, 247, 0.5),
      inset 0 0 6px rgba(255, 255, 255, 0.25);
  }
  50% {
    box-shadow:
      0 0 0 10px rgba(168, 85, 247, 0),
      0 0 18px rgba(168, 85, 247, 0.65),
      inset 0 0 6px rgba(255, 255, 255, 0.25);
  }
}

/* Glass card — sharp 4px corners, crisp 1px edge, top highlight */
.chain-card {
  position: relative;
  width: 100%;
  padding: 20px 18px 22px;
  text-align: center;
  border-radius: 4px;
  border: 1px solid rgba(168, 85, 247, 0.22);
  background:
    linear-gradient(180deg, rgba(168, 85, 247, 0.10), rgba(10, 6, 20, 0.35) 45%),
    var(--c-surface);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  backdrop-filter: blur(16px) saturate(140%);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.07) inset,
    0 0 0 1px rgba(0, 0, 0, 0.35),
    0 12px 30px -18px rgba(0, 0, 0, 0.9);
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    background 0.25s ease;
}

.chain-card::before {
  content: "";
  position: absolute;
  inset: 0 14px auto 14px;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(216, 180, 254, 0.55),
    transparent
  );
  opacity: 0.8;
  pointer-events: none;
}

.chain-card:hover {
  transform: translateY(-4px);
  border-color: rgba(192, 132, 252, 0.55);
  background:
    linear-gradient(180deg, rgba(168, 85, 247, 0.16), rgba(10, 6, 20, 0.35) 50%),
    rgba(14, 9, 28, 0.55);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.09) inset,
    0 0 0 1px rgba(0, 0, 0, 0.35),
    0 18px 40px -20px rgba(0, 0, 0, 0.95),
    0 0 26px rgba(168, 85, 247, 0.2);
}

.chain-step.is-current .chain-card {
  border-color: rgba(192, 132, 252, 0.5);
  background:
    linear-gradient(180deg, rgba(168, 85, 247, 0.18), rgba(12, 8, 24, 0.4) 55%),
    rgba(14, 9, 28, 0.55);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.1) inset,
    0 0 0 1px rgba(0, 0, 0, 0.35),
    0 14px 34px -18px rgba(0, 0, 0, 0.95),
    0 0 28px rgba(168, 85, 247, 0.22);
}

.chain-period {
  display: block;
  margin-bottom: 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-accent-bright);
}

.chain-title {
  margin-bottom: 6px;
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--c-text);
  letter-spacing: -0.01em;
}

.chain-inst {
  margin-bottom: 14px;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--c-muted);
}

.chain-score {
  display: inline-block;
  padding: 5px 12px;
  border: 1px solid rgba(168, 85, 247, 0.38);
  border-radius: 999px;
  background: rgba(168, 85, 247, 0.09);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.02em;
  color: var(--c-accent-bright);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.chain-note {
  display: block;
  margin-top: 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.7rem;
  color: rgba(216, 180, 254, 0.75);
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

@media (max-width: 900px) {
  .chain {
    grid-template-columns: 1fr;
  }
  .chain::before {
    top: 9px;
    bottom: 0;
    left: 8px;
    right: auto;
    width: 2px;
    height: auto;
    background: linear-gradient(
      180deg,
      rgba(168, 85, 247, 0.12),
      rgba(168, 85, 247, 0.85) 12%,
      rgba(192, 132, 252, 0.95) 88%,
      rgba(168, 85, 247, 0.12)
    );
  }
  .chain-step {
    flex-direction: row;
    align-items: flex-start;
    padding: 0 0 28px 40px;
  }
  .chain-dot {
    position: absolute;
    top: 0;
    left: 0;
    margin: 0;
  }
  .chain-card {
    text-align: left;
  }
}
`;

export default function AcademicStatus() {
  return (
    <>
      <style>{styles}</style>
      <ol className="chain">
        {steps.map((step) => (
          <li key={step.title} className={`chain-step${step.current ? ' is-current' : ''}`}>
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