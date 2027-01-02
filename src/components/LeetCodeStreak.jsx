import { useEffect, useState } from 'react';

const CELL = 14;        // box size (px)
const STEP = 16;        // box + 2px gap
const MONTH_GAP = 18;   // extra space between months: about 1 cell + 0.25
const DAY = 86400;      // seconds per day

export default function LeetCodeStreak() {
  const [streakData, setStreakData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/leetcode?username=arindamsamadder18')
      .then(res => {
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Local Vite doesn't support serverless functions. Deploy to Vercel to see this.");
        }
        return res.json();
      })
      .then(data => {
        if (data.data && data.data.matchedUser) {
          const calendar = JSON.parse(data.data.matchedUser.userCalendar.submissionCalendar);
          setStreakData(calendar);
        } else {
          setError('Could not fetch data. Check username.');
        }
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ color: 'var(--slate)' }}>Loading LeetCode stats...</p>;
  if (error) return <p style={{ color: 'var(--slate)', fontFamily: 'monospace' }}>[ {error} ]</p>;

  // --- Stats (past year) ---
  const today = new Date();
  const oneYearAgo = Math.floor(today.getTime() / 1000) - 365 * DAY;

  const yearEntries = Object.entries(streakData)
    .filter(([ts]) => Number(ts) >= oneYearAgo)
    .map(([ts, c]) => ({ day: Math.floor(Number(ts) / DAY), count: Number(c) }))
    .sort((a, b) => a.day - b.day);

  const totalSubmissions = yearEntries.reduce((sum, e) => sum + e.count, 0);
  const activeDays = yearEntries.filter(e => e.count > 0).length;

  let maxStreak = 0;
  let run = 0;
  let prevDay = null;
  yearEntries.forEach(({ day, count }) => {
    if (count <= 0) {
      run = 0;
      prevDay = null;
      return;
    }
    run = prevDay !== null && day === prevDay + 1 ? run + 1 : 1;
    prevDay = day;
    maxStreak = Math.max(maxStreak, run);
  });

  // Lookup: UTC day index -> submission count
  const countByDay = new Map(
    Object.entries(streakData).map(([ts, c]) => [Math.floor(Number(ts) / DAY), Number(c)])
  );
  const dayIndexOf = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / (DAY * 1000));

  // --- Date Math for the Grid (past 12 months) ---
  const startDate = new Date(today);
  startDate.setFullYear(startDate.getFullYear() - 1);
  startDate.setDate(startDate.getDate() + 1);
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const days = [];
  let currentDate = new Date(startDate);

  while (currentDate <= today) {
    days.push({
      date: new Date(currentDate),
      count: countByDay.get(dayIndexOf(currentDate)) ?? 0,
      dayOfWeek: currentDate.getDay()
    });
    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Group into weeks (columns)
  const weeks = [];
  let currentWeek = [];
  days.forEach((day, index) => {
    if (index !== 0 && day.dayOfWeek === 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  // Label each column by the month of its 1st-of-month day
  const monthRef = (week) => (week.find((d) => d.date.getDate() === 1) || week[0]).date;

  const months = [];
  let lastKey = null;
  weeks.forEach((week, wIndex) => {
    const ref = monthRef(week);
    const key = `${ref.getFullYear()}-${ref.getMonth()}`;
    if (key !== lastKey) {
      months.push({ label: ref.toLocaleString('default', { month: 'short' }), wIndex });
      lastKey = key;
    }
  });

  // Extra gaps added before week `wIndex` (one per month boundary, not counting the first month)
  const gapsBefore = (wIndex) =>
    months.filter(m => m.wIndex > 0 && m.wIndex <= wIndex).length;
  const isMonthStart = (wIndex) => months.some(m => m.wIndex === wIndex);

  return (
    <div style={{ marginTop: '30px', overflowX: 'auto', paddingBottom: '20px' }}>

      {/* Stats */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        gap: '6px 24px',
        marginLeft: '30px',
        marginBottom: '18px',
        fontFamily: 'monospace',
        color: 'var(--slate)'
      }}>
        <span style={{ fontSize: '1rem', color: 'var(--navy)' }}>
          <strong>{totalSubmissions.toLocaleString()}</strong> submissions in the past year
        </span>
        <span style={{ fontSize: '0.8rem' }}>
          Active days: <strong style={{ color: 'var(--navy)' }}>{activeDays}</strong>
        </span>
        <span style={{ fontSize: '0.8rem' }}>
          Max streak: <strong style={{ color: 'var(--navy)' }}>{maxStreak}</strong> days
        </span>
      </div>

      {/* Month Labels */}
      <div style={{ display: 'flex', marginLeft: '30px', marginBottom: '8px', position: 'relative', height: '20px' }}>
        {months.map((m, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: `${m.wIndex * STEP + gapsBefore(m.wIndex) * MONTH_GAP}px`,
              fontSize: '0.75rem',
              color: 'var(--slate)',
              fontFamily: 'monospace'
            }}
          >
            {m.label}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex' }}>
        {/* Day Labels (Left) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginRight: '8px', paddingTop: '2px' }}>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace' }}></span>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace', lineHeight: '14px' }}>Mon</span>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace' }}></span>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace', lineHeight: '14px' }}>Wed</span>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace' }}></span>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace', lineHeight: '14px' }}>Fri</span>
          <span style={{ height: '14px', fontSize: '0.7rem', color: 'var(--slate)', fontFamily: 'monospace' }}></span>
        </div>

        {/* The Grid */}
        <div style={{ display: 'flex', gap: '2px' }}>
          {weeks.map((week, wIndex) => (
            <div key={wIndex} style={{ display: 'flex', gap: '2px' }}>
              {/* Spacer between months: 16px + the 2px gaps on each side = MONTH_GAP extra */}
              {wIndex > 0 && isMonthStart(wIndex) && (
                <div style={{ width: `${MONTH_GAP - 2}px`, flexShrink: 0 }} />
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {Array.from({ length: 7 }).map((_, dIndex) => {
                  const day = week[dIndex];
                  if (!day) return <div key={dIndex} style={{ width: `${CELL}px`, height: `${CELL}px` }} />; // Empty filler

                  // Color logic: 0 = empty, 1-2 = light, 3-5 = medium, 6+ = dark
                  let bgColor = 'rgba(255, 255, 255, 0.05)';
                  if (day.count > 0 && day.count <= 2) bgColor = 'rgba(100, 255, 218, 0.3)';
                  else if (day.count > 2 && day.count <= 5) bgColor = 'rgba(100, 255, 218, 0.6)';
                  else if (day.count > 5) bgColor = 'var(--accent)';

                  return (
                    <div
                      key={dIndex}
                      title={`${day.date.toDateString()}: ${day.count} submissions`}
                      style={{
                        width: `${CELL}px`,
                        height: `${CELL}px`,
                        borderRadius: '3px',
                        backgroundColor: bgColor,
                        border: '1px solid rgba(255,255,255,0.02)',
                        transition: 'transform 0.1s, background-color 0.2s',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.3)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend / Footer */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '5px', marginTop: '15px', fontSize: '0.75rem', color: 'var(--slate)', fontFamily: 'monospace' }}>
        <span>Less</span>
        <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: 'rgba(255, 255, 255, 0.05)' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: 'rgba(100, 255, 218, 0.3)' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: 'rgba(100, 255, 218, 0.6)' }} />
        <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: 'var(--accent)' }} />
        <span>More</span>
      </div>
    </div>
  );
}
