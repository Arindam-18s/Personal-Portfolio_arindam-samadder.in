import { useEffect, useState } from 'react';
import './LeetCodeStreak.css';

const DAY_MS = 86400000;

// Colour level for a day's submission count
const levelFor = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4);

// Whole-day index in UTC for a local calendar date.
// LeetCode keys are UTC midnight timestamps, so this lines up exactly.
const dayIndexOf = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS);

export default function LeetCodeStreak({ username = 'arindamsamadder18' }) {
  const [submissions, setSubmissions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    fetch(`/api/leetcode?username=${username}`)
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!type.includes('application/json')) {
          throw new Error("Local Vite doesn't support serverless functions. Deploy to Vercel to see this.");
        }
        return res.json();
      })
      .then((data) => {
        const calendar = data?.data?.matchedUser?.userCalendar?.submissionCalendar;
        if (!calendar) throw new Error('Could not fetch data. Check username.');
        setSubmissions(JSON.parse(calendar));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) return <p className="lc-msg">Loading LeetCode stats…</p>;
  if (error) return <p className="lc-msg lc-msg-error">[ {error} ]</p>;

  // Map each UTC day index to its submission count
  const countByDay = new Map();
  Object.entries(submissions).forEach(([ts, n]) => {
    countByDay.set(Math.floor(Number(ts) / 86400), n);
  });

  // The past 6 months, ending today (inclusive)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(today);
  start.setMonth(start.getMonth() - 6);
  start.setDate(start.getDate() + 1);

  const days = [];
  {
    const cur = new Date(start);
    while (cur <= today) {
      days.push({ date: new Date(cur), count: countByDay.get(dayIndexOf(cur)) ?? 0 });
      cur.setDate(cur.getDate() + 1);
    }
  }

  // Stats computed from the same data
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const activeDays = days.filter((d) => d.count > 0).length;
  let maxStreak = 0;
  let run = 0;
  days.forEach((d) => {
    run = d.count > 0 ? run + 1 : 0;
    maxStreak = Math.max(maxStreak, run);
  });

  // Build week columns (Sunday to Saturday), padding the first and last weeks
  const cells = [...Array(start.getDay()).fill(null), ...days];
  const columns = [];
  for (let i = 0; i < cells.length; i += 7) {
    const col = cells.slice(i, i + 7);
    while (col.length < 7) col.push(null);
    columns.push(col);
  }

  // Group week columns by month. A column belongs to the month of its Wednesday.
  const monthGroups = [];
  columns.forEach((col) => {
    const ref = col[3] ?? col.find(Boolean);
    const key = `${ref.date.getFullYear()}-${ref.date.getMonth()}`;
    const current = monthGroups[monthGroups.length - 1];
    if (current && current.key === key) {
      current.columns.push(col);
    } else {
      monthGroups.push({
        key,
        label: ref.date.toLocaleString('en-US', { month: 'short' }),
        columns: [col],
      });
    }
  });

  return (
    <div className="lc">
      <div className="lc-stats">
        <p>
          <strong>{total.toLocaleString()}</strong> submissions in the past 6 months
        </p>
        <p>
          Active days: <strong>{activeDays}</strong>
        </p>
        <p>
          Max streak: <strong>{maxStreak}</strong>
        </p>
      </div>

      <div className="lc-scroll">
        <div className="lc-months">
          {monthGroups.map((group) => (
            <div className="lc-month" key={group.key}>
              <div className="lc-weeks">
                {group.columns.map((col, ci) => (
                  <div className="lc-week" key={ci}>
                    {col.map((day, di) => {
                      if (!day) {
                        return <span key={di} className="lc-cell lc-blank" aria-hidden="true" />;
                      }

                      const dateKey = day.date.toISOString().slice(0, 10);
                      const isSelected = selectedDate === dateKey;

                      return (
                        <button
                          type="button"
                          key={di}
                          className={`lc-cell lvl-${levelFor(day.count)}${isSelected ? ' is-selected' : ''}`}
                          title={`${day.count} submission${day.count === 1 ? '' : 's'} on ${day.date.toDateString()}`}
                          aria-label={`${day.count} submissions on ${day.date.toDateString()}`}
                          onClick={() =>
                            setSelectedDate((prev) => (prev === dateKey ? null : dateKey))
                          }
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <span className="lc-month-label">{group.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="lc-legend" aria-label="Colour legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span key={level} className={`lc-cell lvl-${level}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}