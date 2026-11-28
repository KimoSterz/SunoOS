/* SunoOS: this file is split into ordered, byte-exact sections in desktop/shell/sections; edit those. */
(async () => {
  /* ?v: Pages serves max-age=600 and fetch() rides the HTTP cache — bust it so deploys are always visible. */
  const base = 'desktop/shell/sections/', n = 2, parts = [], v = Date.now();
  for (let i = 1; i <= n; i++)
    parts.push(fetch(base + 's' + String(i).padStart(3, '0') + '.js?v=' + v).then(r => r.text()));
  (0, eval)((await Promise.all(parts)).join(''));
})();
