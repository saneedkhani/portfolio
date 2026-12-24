/**
 * GitHub stats. The profile repository rebuilds stats.json every day.
 * If it cannot be loaded, the snapshot in stats-snapshot.js is shown.
 */
const STATS_URL = 'https://raw.githubusercontent.com/saneedkhani/saneedkhani/main/assets/stats.json';
const niceDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });
const safe = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function renderStats(s) {
  const put = (name, html) => {
    const el = document.querySelector(`[data-stat="${name}"]`);
    if (el) el.innerHTML = html;
  };
  put('tiles', [
    [s.repos, 'public repositories'],
    [s.contributions, 'contributions in the last year'],
    [s.active_days, 'active days in the last year'],
    [s.languages.length, 'languages used'],
  ].map(([n, label]) => `<div class="stat-tile"><strong>${safe(n)}</strong><span>${label}</span></div>`).join(''));

  const top = s.languages[0][1];
  put('languages', s.languages.map(([name, share]) => `
    <div class="bar-row"><span>${safe(name)}</span>
      <span class="bar-track"><i style="width:${(100 * share) / top}%"></i></span><span>${safe(share)}%</span></div>`).join(''));

  // calendar: one column per week, one row per weekday (the data starts on a Sunday)
  const first = Date.parse(s.days[0][0]);
  let lastMonth = '';
  let lastCol = -9;
  const months = [];
  const cells = s.days.map(([day, count, level]) => {
    const n = Math.round((Date.parse(day) - first) / 864e5);
    const col = Math.floor(n / 7) + 1;
    const month = niceDate(day, { month: 'short' });
    if (month !== lastMonth) {
      if (col - lastCol > 2) { months.push(`<span style="grid-column:${col}">${month}</span>`); lastCol = col; }
      lastMonth = month;
    }
    return `<i class="day l${Number(level)}" style="grid-column:${col};grid-row:${(n % 7) + 2}" data-tip="${count} contribution${count === 1 ? '' : 's'}, ${niceDate(day)}"></i>`;
  });
  put('calendar', months.join('') + cells.join(''));

  const byMonth = {};
  s.days.forEach(([day, count]) => { byMonth[day.slice(0, 7)] = (byMonth[day.slice(0, 7)] || 0) + count; });
  put('months', Object.entries(byMonth).map(([m, n]) =>
    `<tr><td>${niceDate(`${m}-01`, { month: 'long', year: 'numeric' })}</td><td>${n}</td></tr>`).join(''));

  put('recent', s.recent.map((r) => `<tr><td><a href="${safe(r.url)}">${safe(r.name)}</a></td>
    <td>${safe(r.language || 'Not detected')}</td><td>${niceDate(r.pushed)}</td></tr>`).join(''));
  put('updated', `Updated ${niceDate(s.updated)}`);
}

document.addEventListener('DOMContentLoaded', () => {
  renderStats(STATS_SNAPSHOT);
  fetch(STATS_URL).then((r) => (r.ok ? r.json() : null)).then((s) => s && renderStats(s)).catch(() => {});

  const calendar = document.querySelector('[data-stat="calendar"]');
  if (!calendar) return;
  const tip = document.querySelector('.calendar-tip');
  const idle = tip.textContent;
  calendar.addEventListener('pointerover', (e) => { tip.textContent = e.target.dataset.tip || idle; });
  calendar.addEventListener('pointerleave', () => { tip.textContent = idle; });
});
