/* SunoOS: this file is split into ordered, byte-exact sections in Suno-73/sections; edit those. */
(async () => {
  /* ?v: GitHub Pages serves max-age=600, and fetch() rides the HTTP cache — without a bust the sections
     come up stale for up to ten minutes after a deploy, so fixes look like they never shipped. */
  const base = 'Suno-73/sections/', n = 14, parts = [], v = Date.now();
  for (let i = 1; i <= n; i++)
    parts.push(fetch(base + 's' + String(i).padStart(3, '0') + '.js?v=' + v).then(r => r.text()));
  (0, eval)((await Promise.all(parts)).join(''));
})();
