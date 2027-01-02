// api/leetcode.js
export default async function handler(req, res) {
  const { username } = req.query;
  if (!username) return res.status(400).json({ error: 'Username required' });

  const query = `
    query userProfileCalendar($username: String!, $year: Int) {
      matchedUser(username: $username) {
        userCalendar(year: $year) {
          streak
          submissionCalendar
        }
      }
    }
  `;

  const thisYear = new Date().getFullYear();
  const years = [thisYear - 1, thisYear];

  try {
    const responses = await Promise.all(
      years.map((year) =>
        fetch('https://leetcode.com/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Referer: 'https://leetcode.com',
          },
          body: JSON.stringify({ query, variables: { username, year } }),
        }).then((r) => {
          if (!r.ok) throw new Error(`LeetCode API error (${r.status})`);
          return r.json();
        })
      )
    );

    // Merge each year's { timestamp: count } map into one object
    const merged = {};
    for (const r of responses) {
      const cal = r?.data?.matchedUser?.userCalendar?.submissionCalendar;
      if (cal) Object.assign(merged, JSON.parse(cal));
    }

    res.status(200).json({
      data: {
        matchedUser: {
          userCalendar: {
            streak: responses[responses.length - 1]?.data?.matchedUser?.userCalendar?.streak ?? 0,
            submissionCalendar: JSON.stringify(merged),
          },
        },
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch LeetCode data' });
  }
}
