/* Suno take seventy-three: every app, the desktop view and the phone view (loaded by Suno-next-73.html). */
(async () => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem('luma69-' + k); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('luma67-' + k, v); } catch (e) {} } };
  const body = document.body, desk = $('#desk');
  const PH = '../social-suno/photos/', WP = '../wallpapers/', A = '../icons/Suno-v4-', FAV = 'assets/Suno-favicon.svg';

  const ICONS = [/* Discord */ 'messages-square', 'megaphone', 'hash', 'smile-plus', 'headphone-off', 'circle-plus', 'compass', 'audio-lines', 'mic-off', 'phone-off', 'monitor-up', 'video-off', 'user-plus', 'bell-dot', 'list-tree', 'paperclip', 'image', 'log-out', 'check-check', 'copy', 'download', 'chevron-right', 'chevron-left', 'chevron-down', 'smile', 'calendar-days', 'headphones', 'x', 'search', 'pin', 'settings', 'link',
    'house', 'clapperboard', 'list-video', 'history', 'clock', 'thumbs-up', 'thumbs-down', 'arrow-down-to-line', 'list-plus', 'badge-check', 'ellipsis', 'cast', 'bookmark', 'message-circle', 'send', 'rotate-ccw', 'rotate-cw', 'volume-x', 'captions', 'picture-in-picture-2', 'minimize-2', 'menu', 'bell-ring', 'bell-off', 'user-minus', 'pin', 'shuffle', 'scissors', 'circle-x', 'flag', 'activity', 'app-window', 'arrow-down', 'arrow-right', 'arrow-up', 'badge-check', 'bell', 'bell-ring', 'blocks', 'book-open', 'bookmark', 'bot', 'calendar', 'camera', 'chart-line', 'check', 'check-check', 'chevron-down', 'chevron-left', 'chevron-right', 'chevron-up', 'chevrons-up-down', 'circle-alert', 'circle-check', 'circle-dot', 'circle-play', 'clock', 'cloud', 'code', 'compass', 'copy', 'cpu', 'database', 'dollar-sign', 'download', 'droplet', 'ellipsis', 'eye', 'file', 'file-text', 'fingerprint', 'flag', 'folder', 'folder-open', 'gamepad-2', 'gauge', 'gift', 'git-branch', 'git-merge', 'globe', 'hand', 'hard-drive', 'hash', 'history', 'hourglass', 'house', 'image', 'info', 'key-round', 'laptop', 'layers', 'layout-grid', 'leaf', 'link', 'list', 'list-checks', 'lock', 'log-in', 'mail', 'map-pin', 'maximize-2', 'menu', 'message-circle', 'message-square', 'mic', 'minimize-2', 'minus', 'monitor', 'mouse-pointer-2', 'mouse-pointer-click', 'notebook-pen', 'package', 'palette', 'panel-right', 'paperclip', 'pause', 'pen-line', 'pencil', 'play', 'plus', 'power', 'qr-code', 'radio', 'receipt', 'refresh-ccw', 'rotate-ccw', 'route', 'scan-eye', 'search', 'send', 'server', 'settings-2', 'shield', 'shield-check', 'sliders-horizontal', 'smartphone', 'sparkles', 'square', 'square-arrow-out-up-right', 'star', 'sun', 'tag', 'terminal', 'timer', 'trash-2', 'triangle-alert', 'undo-2', 'user', 'user-plus', 'users', 'wallet', 'wand-sparkles', 'wifi', 'wifi-off', 'x', 'zap',
    'volume-x', 'bring-to-front', 'circle-x', 'scaling', 'message-square-plus', 'heading', 'calendar-range', 'droplet', 'calendar-days', 'refresh-ccw', 'eraser', 'octagon-x', 'corner-down-left', 'square-function', 'calculator', 'mail-check', 'wallpaper', 'bell', 'bell-off', 'square-pen', 'send', 'pin', 'list-ordered', 'bold', 'italic', 'strikethrough', 'download', 'asterisk', 'hash', 'delete', 'grid-3x3', 'history', 'users', 'voicemail', 'phone', 'video', 'message-square', 'list-filter', 'user-plus', 'user', 'scan', 'camera', 'star', 'list-plus', 'merge', 'shield', 'message-square', 'mail', 'link', 'radio-tower', 'file-archive', 'app-window', 'pencil', 'arrow-up', 'arrow-down', 'folder-input', 'folder-plus', 'circle-check', 'check', 'disc-3', 'mic-vocal', 'volume-1', 'list-music', 'text-cursor-input', 'circle-dot', 'paintbrush', 'pilcrow', 'replace', 'scan-eye', 'text-quote', 'between-horizontal-end', 'between-vertical-end', 'captions', 'highlighter', 'list-checks', 'align-left', 'align-center', 'align-right', 'align-justify', 'indent-increase', 'indent-decrease', 'panel-left', 'panel-right', 'reply', 'share', 'ellipsis', 'image', 'trash-2', 'file-text', 'chevron-left', 'chevron-right', 'chevron-down', 'chevron-up', 'search', 'layout-grid', 'list', 'folder', 'upload', 'x', 'minus', 'maximize-2', 'clock', 'house', 'file-text', 'download', 'image', 'hard-drive',
    'heart', 'users', 'map-pin', 'star', 'grid-2x2', 'trash-2', 'play', 'pause', 'wifi', 'battery-medium', 'bell', 'plus', 'rotate-cw', 'shield-check', 'volume-2', 'skip-back', 'skip-forward', 'repeat', 'music-2',
    'headphones', 'monitor', 'layers', 'bold', 'italic', 'underline', 'strikethrough', 'link', 'list-ordered', 'undo', 'redo', 'message-square', 'eye', 'table', 'check', 'tag', 'pencil', 'chevrons-up-down', 'ellipsis', 'panel-left', 'lock', 'phone', 'video', 'reply', 'forward', 'mic', 'arrow-up', 'check-check', 'pin', 'map-pin', 'copy', 'message-square', 'users', 'bell', 'type', 'strikethrough', 'list-ordered', 'bold', 'italic', 'link', 'folder', 'download', 'file-text', 'folder-plus', 'layers', 'mail', 'camera', 'shield', 'star', 'list', 'image', 'terminal', 'calendar', 'map-pin', 'headphones', 'music-2', 'wifi', 'folder', 'users', 'star', 'layout-grid', 'download', 'shield-check', 'arrow-up', 'arrow-down', 'sun', 'paperclip', 'square-pen', 'reply-all', 'archive', 'send-horizontal', 'inbox', 'printer', 'cpu', 'book-open', 'bookmark', 'library-big', 'minimize-2', 'mouse-pointer-2', 'square', 'circle', 'arrow-up-right', 'droplets', 'eye-off', 'zoom-in', 'zoom-out', 'pipette', 'crop', 'rotate-ccw', 'arrow-left-right', 'wand-sparkles', 'circle-help', 'columns-2', 'notebook-pen', 'sunrise', 'receipt', 'waves', 'smartphone', 'triangle-alert', 'globe', 'flag', 'scissors', 'skip-forward', 'music', 'user', 'repeat', 'check-check', 'database', 'gauge', 'settings-2', 'arrow-left-right', 'check-check', 'timer', 'grid-2x2', 'smartphone', 'camera', 'video', 'sun', 'arrow-up', 'arrow-down', 'phone', 'star', 'upload', 'volume-2', 'minus', 'map-pin', 'phone', 'video', 'headphones', 'grid-2x2', 'message-square', 'users', 'lock', 'triangle-alert', 'play', 'pause', 'x', 'film', 'table', 'folder-plus', 'clock', 'house', 'monitor', 'music', 'database', 'list', 'cpu', 'mail', 'moon', 'paperclip', 'arrow-up', 'square-pen', 'message-circle', 'house', 'copy', 'download', 'ellipsis', 'mouse-pointer-2', 'square', 'circle', 'minus', 'type', 'layers', 'panel-left', 'eye', 'eye-off', 'upload', 'plus', 'ellipsis', 'message-circle', 'image', 'chevron-right', 'calendar', 'tag', 'percent', 'bold', 'italic', 'table', 'bookmark', 'x', 'notebook-pen', 'play', 'chevron-left', 'eye', 'arrow-up', 'mic', 'play', 'pause', 'star', 'user', 'rotate-ccw', 'download', 'calendar', 'bookmark', 'pencil', 'upload', 'columns-3', 'zoom-in', 'zoom-out', 'scissors', 'film', 'aperture', 'app-window', 'audio-lines', 'bandage', 'bar-chart-3', 'bike', 'blend', 'book', 'building', 'car', 'chart-column', 'cloud', 'coffee', 'cog', 'compass', 'component', 'corner-up-left', 'corner-up-right', 'delete', 'disc', 'dollar-sign', 'drum', 'eject', 'gallery-vertical', 'guitar', 'hand', 'hash', 'highlighter', 'history', 'info', 'key', 'key-round', 'layout-template', 'library', 'lock-open', 'magnet', 'memory-stick', 'menu', 'metronome', 'mic-off', 'monitor-up', 'navigation', 'package', 'palette', 'pen-tool', 'phone-incoming', 'phone-missed', 'phone-off', 'phone-outgoing', 'piano', 'power', 'rectangle-horizontal', 'refresh-cw', 'scan-text', 'shield-off', 'shuffle', 'sigma', 'signature', 'sliders-vertical', 'sparkles', 'split', 'square-check', 'square-dashed', 'step-back', 'step-forward', 'text-align-center', 'text-align-end', 'text-align-start', 'undo-2', 'usb', 'user-plus', 'utensils', 'video-off', 'voicemail', 'wallet', 'wrench', 'zap', 'zap-off', 'tree-pine', 'at-sign', 'badge-check', 'bell-off', 'briefcase', 'cake', 'git-branch', 'hourglass', 'list-checks', 'pen-line', 'rows-2', 'scan', 'send', 'smile', 'sparkle', 'activity', 'align-center', 'align-center-horizontal', 'align-center-vertical', 'align-end-horizontal', 'align-end-vertical', 'align-left', 'align-right', 'align-start-horizontal', 'align-start-vertical', 'code', 'footprints', 'frame', 'train-front', 'bluetooth', 'grip-vertical', 'server', 'square-stack', 'keyboard', 'ethernet-port', 'share-2', 'accessibility', 'panel-bottom', 'mouse', 'languages', 'wifi-high', 'wifi-low', 'fingerprint', 'sun-moon', 'settings', 'layout-dashboard', 'radar', 'link-2', 'folder-input', 'file-archive', 'qr-code', 'folder-down', 'sticky-note', 'clipboard', 'leaf', 'wind', 'chart-pie', 'credit-card', 'watch', 'log-out', 'flip-horizontal-2', 'sliders-horizontal', 'map', 'satellite', 'quote', 'share', 'book-open-text', 'grid-3x3', 'speaker', 'folder-open', 'copy-plus', 'clapperboard', 'gamepad-2', 'vibrate', 'alarm-clock', 'sunset', 'umbrella', 'square-arrow-out-up-right', 'list-filter', 'arrow-up-down'];
  const SVG = {};
  /* every icon in one request (icons/_bundle.json, from icon-bundle.py); anything not in it is fetched on its own */
  let IB = {}; try { IB = await (await fetch('../icons/_bundle.json', { cache: 'force-cache' })).json(); } catch (e) {} window.__iconBundle = IB;
  await Promise.all(ICONS.map(async n => { try { SVG[n] = (IB[n] || await (await fetch('../icons/' + n + '.svg')).text()).replace(/<!--[\s\S]*?-->/g, '')
    .replace(/stroke-width="[\d.]+"/, 'stroke-width="1.6"').replace(/ width="24"/, '').replace(/ height="24"/, '').replace('<svg', '<svg class="i" aria-hidden="true"'); } catch (e) { SVG[n] = ''; } }));
  const mk = p => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ic = n => SVG[n] || '';
  $$('[data-icon]').forEach(el => el.innerHTML = ic(el.dataset.icon));

  /* ── Shared pieces ─────────────────────────────────────────────────────── */
  const meta = parts => parts.filter(Boolean).map((p, i) => (i ? '<i class="d"></i>' : '') + `<span>${p}</span>`).join('');
  const WCTL = `<div class="wctl"><button type="button" data-w="min" aria-label="Minimize">${ic('minus')}</button><button type="button" data-w="max" aria-label="Zoom">${ic('maximize-2')}</button><button type="button" data-w="close" aria-label="Close">${ic('x')}</button></div>`;
  $$('.win').forEach(w => w.insertAdjacentHTML('beforeend', WCTL));
  const NAVBTN = `<button class="ib navbtn" type="button" data-navtoggle aria-label="Places">${SVG.menu}</button>`;
  const seg = (items, cur, attr, label, cls = '') => `<div class="seg ${cls}" role="group" aria-label="${label}"><i class="ind"></i>${items.map(([k, n, t]) => `<button type="button" class="${cur === k ? 'on' : ''}" ${attr}="${k}"${t ? ` aria-label="${t}" title="${t}"` : ''}>${n}</button>`).join('')}</div>`;
  function placeInd(s) { const on = s.querySelector('button.on'), ind = s.querySelector('.ind'); if (!on || !ind) return; ind.style.left = on.offsetLeft + 'px'; ind.style.width = on.offsetWidth + 'px'; }
  const segs = () => $$('.seg').forEach(placeInd);
  const ri = (key, attr, label, icon, on, extra = '') => `<button class="ri${on ? ' on' : ''}" type="button" ${attr}="${key}" title="${esc(label)}"><span class="ico">${ic(icon)}</span><span class="lab">${esc(label)}</span>${extra}</button>`;
  const setBar = (el, html) => { const sig = html.length + html.slice(0, 80); el.innerHTML = html; if (el.dataset.sig && el.dataset.sig !== sig) { el.classList.remove('morph'); void el.offsetWidth; el.classList.add('morph'); } el.dataset.sig = sig; requestAnimationFrame(segs); };
  const hueCache = {};
  function sampleHue(src, cb) {
    if (hueCache[src] != null) return cb(hueCache[src]);
    const im = new Image(); im.src = src; im.onload = () => { try {
      const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 32, 32);
      const d = x.getImageData(0, 0, 32, 32).data; let sx = 0, sy = 0, ws = 0;
      for (let i = 0; i < d.length; i += 4) { const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx === mn) continue;
        const dl = mx - mn, l = (mx + mn) / 2, s2 = dl / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / dl) % 6 : mx === g ? (b - r) / dl + 2 : (r - g) / dl + 4; h = (h * 60 + 360) % 360;
        const w = s2 * s2 * (1 - Math.abs(l - .5)); sx += Math.cos(h * Math.PI / 180) * w; sy += Math.sin(h * Math.PI / 180) * w; ws += w; }
      if (ws) { hueCache[src] = Math.round(((Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360 + 20) % 360); cb(hueCache[src]); }
    } catch (e) {} };
  }

  /* ══ Filer ═════════════════════════════════════════════════════════════ */
  const FOLDER = `<svg class="folder" viewBox="0 0 80 64" aria-hidden="true"><path d="M4 6a4 4 0 0 1 4-4h20l6 6h38a4 4 0 0 1 4 4v44a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="var(--folder-2)"/>
    <rect x="2" y="15" width="76" height="47" rx="6" fill="var(--folder)"/><rect x="2" y="15" width="76" height="47" rx="6" fill="url(#fgr)"/><path d="M8 16.5h64" stroke="rgba(255,255,255,.45)" stroke-width="1" stroke-linecap="round"/></svg>`;
  body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="fgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.22)"/><stop offset="1" stop-color="rgba(0,0,0,.1)"/></linearGradient></defs></svg>`);
  const KIND = { folder: 'Folder', md: 'Markdown', pdf: 'PDF document', img: 'Image', deck: 'Stage presentation', sheet: 'Grid spreadsheet', video: 'Video', audio: 'Voice memo', iso: 'Disk image', pkg: 'App to install' };
  const APPOF = { deck: 'presentations', sheet: 'spreadsheets', md: 'notes', audio: 'memo' };
  const FILES = [
    { n: 'Press kit', k: 'folder', size: '12 items', mod: 'Today, 9:40 AM' }, { n: 'Screens', k: 'folder', size: '48 items', mod: 'Yesterday' }, { n: 'Website', k: 'folder', size: '31 items', mod: 'Sep 19' }, { n: 'Fonts', k: 'folder', size: '6 items', mod: 'Sep 2' },
    { n: 'hero-writing.webp', k: 'img', src: PH + 'life-hero-writing.webp', size: '412 KB', mod: 'Today, 10:04 AM', dim: '2000 × 1125', tags: ['design'] },
    { n: 'field-desk.webp', k: 'img', src: PH + 'life-footer.webp', size: '388 KB', mod: 'Today, 10:02 AM', dim: '1672 × 941' },
    { n: 'ari-demo.mov', k: 'video', src: PH + 'life-work-suite.webp', len: '2:14', size: '1.2 GB', mod: 'Sep 16', dim: '3840 × 2160' },
    { n: 'launch-deck.stage', k: 'deck', ext: 'STAGE', size: '18.4 MB', mod: 'Sep 20', tags: ['launch'] }, { n: 'budget-q4.grid', k: 'sheet', ext: 'GRID', size: '96 KB', mod: 'Sep 18', tags: ['personal'] },
    { n: 'launch-plan.md', k: 'md', ext: 'MD', size: '14 KB', mod: 'Today, 9:12 AM', tags: ['launch'] },
    { n: 'why-letter.pdf', k: 'pdf', ext: 'PDF', size: '2.1 MB', mod: 'Yesterday' }, { n: 'terrace.webp', k: 'img', src: PH + 'life-sync-terrace.webp', size: '356 KB', mod: 'Yesterday', dim: '1800 × 1013', tags: ['design'] },
    { n: 'standup.ogg', k: 'audio', ext: 'OGG', size: '3.4 MB', mod: 'Sep 15' }];
  const TAGS = { launch: ['Launch', 45], design: ['Design', 255], personal: ['Personal', 150] };
  const PLACES = [['recent', 'Recent', 'clock'], ['home', 'Home', 'house'], ['documents', 'Documents', 'file-text'], ['downloads', 'Downloads', 'download'], ['pictures', 'Pictures', 'image'], ['projects', 'Projects', 'folder']];
  const F = { sort: { k: 'name', dir: 1 }, root: 'Home', path: ['Projects', 'Launch'], view: 'grid', sel: null, q: '', scope: 'here', info: false };
  // The column view walks this: Home, then a folder, then its contents, then the thing you picked
  const FTREE = { Home: [['Desktop', 'folder'], ['Documents', 'folder'], ['Downloads', 'folder'], ['Music', 'folder'], ['Pictures', 'folder'], ['Projects', 'folder']],
    Projects: [['Archive 2025', 'folder'], ['Launch', 'folder'], ['Personal site', 'folder'], ['Taxes 2026', 'folder']], Documents: [['Letters', 'folder'], ['Lease 2026.pdf', 'pdf'], ['Reading list.md', 'md']],
    Pictures: [['Screenshots', 'folder'], ['Terrace.webp', 'img'], ['Studio morning.webp', 'img']], Downloads: [['SunoOS-0.1-eclipse.iso', 'iso'], ['kiln-2.4.1.flatpakref', 'pkg'], ['Invoice 0923.pdf', 'pdf']],
    Desktop: [['Screenshot 21.40.png', 'img']], Music: [['Pet Sounds', 'folder'], ['Demos', 'folder']], 'Personal site': [['index.html', 'md'], ['styles.css', 'md']], 'Archive 2025': [['Old deck.stage', 'deck']], 'Taxes 2026': [['Return.pdf', 'pdf'], ['Receipts.grid', 'sheet']],
    'Press kit': [['logo.svg', 'img'], ['press-photo-1.webp', 'img'], ['boilerplate.md', 'md']], Screens: [['filer.webp', 'img'], ['photos.webp', 'img']], Website: [['hero.webp', 'img'], ['copy.md', 'md']], Fonts: [['Figtree.ttf', 'md'], ['Instrument Serif.otf', 'md']] };
  FTREE['Fable SSD'] = [['Home', 'folder'], ['Suno', 'folder']]; FTREE.Suno = [['Apps', 'folder'], ['Wallpapers', 'folder']]; FTREE.Archive = [['Archive 2025', 'folder'], ['Photo backups', 'folder']];
  /* Where you are: a root (Home, Recent or a drive) and the folders below it. Every folder's contents come from fDir, so the title, its count,
     the search field and the columns all name the same place (audit #5, #6) */
  const FROOT = { recent: 'Recent', ssd: 'Fable SSD', hd: 'Archive' }, FPLACE = { documents: 'Documents', downloads: 'Downloads', pictures: 'Pictures', projects: 'Projects' };
  const FDIRS = { Launch: FILES }, FSZ = { md: '14 KB', pdf: '1.8 MB', img: '2.4 MB', deck: '12.1 MB', sheet: '64 KB', iso: '3.2 GB', pkg: '2 KB', doc: '40 KB' }, FPICS = ['life-hero-studio', 'life-footer', 'life-sync-terrace', 'life-work-suite'];
  function fDir(n) { if (FDIRS[n]) return FDIRS[n]; if (n === 'Recent') return FDIRS[n] = FILES.filter(x => x.k !== 'folder' && /Today|Yesterday/.test(x.mod));
    return FDIRS[n] = (FTREE[n] || []).map(([m, k], i) => ({ n: m, k, ext: k === 'pkg' ? 'PKG' : m.includes('.') ? m.split('.').pop().toUpperCase().slice(0, 4) : '', ...(k === 'img' && !/\.svg$/.test(m) ? { src: PH + FPICS[i % 4] + '.webp' } : {}),
      size: k === 'folder' ? `${(m === 'Launch' ? FILES : FTREE[m] || []).length} items` : FSZ[k] || '24 KB', mod: ['Sep 21', 'Sep 18', 'Sep 12', 'Aug 30', 'Aug 14', 'Jul 2'][i % 6] })); }
  const fCur = () => F.path.at(-1) || F.root, fHere = () => fDir(fCur()), fSelFile = () => F.sel ? fHere().find(x => x.n === F.sel) : null, fKind = k => k === 'pkg' ? 'app' : k;
  /* Back and Forward are history, as in any file manager: every move to another folder is remembered; Back with no history goes up a level */
  const fLoc = () => ({ root: F.root, path: F.path.slice() });
  const fGo = (root, path, sel = null, hist) => { if (!hist && (F.root !== root || String(F.path) !== String(path))) { (F.back = F.back || []).push(fLoc()); F.fwd = []; }
    F.root = root; F.path = path; F.sel = sel; F.q = ''; F.scope = 'here'; };
  function fHist(dir) { const from = dir < 0 ? F.back : F.fwd, to = dir < 0 ? 'fwd' : 'back'; if (!from?.length) { if (dir < 0 && F.path.length) fGo(F.root, F.path.slice(0, -1)); return; }
    (F[to] = F[to] || []).push(fLoc()); const l = from.pop(); fGo(l.root, l.path, null, true); }
  document.addEventListener('keydown', e => { if (front()?.id !== 'w-filer' || !e.altKey || e.target.closest?.('input, textarea, [contenteditable="true"]') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return; e.preventDefault(); fHist(e.key === 'ArrowLeft' ? -1 : 1); renderFiler(); });
  const art = f => f.src ? `<span class="shot"><img src="${f.src}" alt="" loading="lazy" draggable="false">${f.k === 'video' ? `<span class="play">${ic('play')}</span><span class="len">${f.len}</span>` : ''}</span>`
    : f.k === 'folder' ? FOLDER : `<span class="paper-ic">${APPOF[f.k] ? `<img src="${A}${APPOF[f.k]}.svg" alt="">` : '<span class="lines"><i></i><i></i><i></i><i></i></span>'}<span class="ext">${f.ext}</span></span>`;
  const mini = f => f.src ? `<img src="${f.src}" alt="">` : f.k === 'folder' ? FOLDER : APPOF[f.k] ? `<img src="${A}${APPOF[f.k]}.svg" alt="">` : ic('file-text');
  const fRows = () => fHere().filter(f => !F.q || f.n.toLowerCase().includes(F.q.toLowerCase()));
  /* Search gives results, not a filtered folder: where each one lives, the match highlighted, a line of text when the words are inside */
  const FSNIP = { 'launch-plan.md': 'Freeze strings on the 10th. Launch day is October 14: film at 9, download at 10, press all day.', 'why-letter.pdf': 'Why we built Suno: a computer that feels calm again.', 'boilerplate.md': 'Suno is a desktop operating system. It launches October 14.', 'copy.md': 'Your computer, calm again. Launch film and download on the 14th.' };
  function fIndex() { const out = [], walk = (dir, path) => fDir(dir).forEach(x => { out.push({ ...x, p: path, where: ['Home', ...path].join(' › ') }); if (x.k === 'folder') walk(x.n, [...path, x.n]); }); walk('Home', []); return out; }
  function fSearch() { const q = F.q.trim().toLowerCase(), m = x => x.n.toLowerCase().includes(q) || (FSNIP[x.n] || '').toLowerCase().includes(q), all = fIndex().filter(m), home = F.root === 'Home';
    all.forEach(x => { x.here = home ? F.path.every((d, i) => x.p[i] === d) : fHere().some(y => y.n === x.n); x.direct = x.here && (!home || x.p.length === F.path.length); });
    return { q, here: all.filter(x => x.here), away: all.filter(x => !x.here) }; }
  function filerResults() { const { q, here, away } = fSearch();
    const hl = t => { const i = t.toLowerCase().indexOf(q); return i < 0 ? esc(t) : `${esc(t.slice(0, i))}<mark>${esc(t.slice(i, i + q.length))}</mark>${esc(t.slice(i + q.length))}`; };
    const snip = x => { const t = FSNIP[x.n]; if (!t || !t.toLowerCase().includes(q)) return ''; const i = t.toLowerCase().indexOf(q), a = Math.max(0, i - 30); return `<em>${a ? '…' : ''}${hl(t.slice(a))}</em>`; };
    const icon = mini, cur = esc(fCur());
    const row = x => `<button type="button" class="fres${x.direct && x.n === F.sel ? ' on' : ''}" ${x.direct ? `data-file="${esc(x.n)}"` : `data-fgo="${esc(x.p.join('/'))}" data-fname="${esc(x.n)}"`}><span class="mini">${icon(x)}</span><span class="frt"><b>${hl(x.n)}</b>${snip(x)}<small>${esc(x.where)}</small></span><span class="dim">${KIND[x.k] || ''}</span><span class="dim">${x.mod || ''}</span></button>`;
    const grp = (h, l) => l.length ? `<section class="fresg"><h6>${h}${lCount(l.length)}</h6>${l.map(row).join('')}</section>` : '';
    if (!here.length && !(F.scope === 'all' && away.length)) return `<div class="fnone"><b>No results for “${esc(F.q)}”${F.scope === 'here' ? ` in ${cur}` : ''}</b>${F.scope === 'here' && away.length ? `<button type="button" data-fscope="all">${away.length} elsewhere in Home</button>` : ''}</div>`;
    return `<div class="fresults">${grp(`In ${cur}`, here)}${F.scope === 'all' ? grp('Elsewhere in Home', away) : away.length ? `<button class="fmore" type="button" data-fscope="all">${away.length} more elsewhere in Home${ic('chevron-right')}</button>` : ''}</div>`; }
  /* List view sorts by the SunoUI table header: folders first, then the chosen column */
  const fBytes = z => { const m = String(z).match(/([\d.]+)\s*(KB|MB|GB|items)/); return m ? +m[1] * ({ KB: 1, MB: 1e3, GB: 1e6, items: 0 }[m[2]]) : 0; };
  const fSorted = rows => { const { k, dir } = F.sort; return [...rows].sort((a, b) => (a.k === 'folder') !== (b.k === 'folder') ? (a.k === 'folder' ? -1 : 1)
    : dir * (k === 'size' ? fBytes(a.size) - fBytes(b.size) : k === 'kind' ? KIND[a.k].localeCompare(KIND[b.k]) : k === 'mod' ? fHere().indexOf(a) - fHere().indexOf(b) : a.n.localeCompare(b.n))); };
  function filerBody() { if (fNarrow() && F.view === 'cols') F.view = 'grid';
    if (F.q.trim()) { $('#f-body').innerHTML = filerResults(); return; }
    const rows = fRows();
    if (F.view === 'cols') { $('#f-body').innerHTML = filerCols(); requestAnimationFrame(filerSnap); setTimeout(filerSnap, 360); return; }
    if (!rows.length) { $('#f-body').innerHTML = `<div class="fnone"><b>${esc(fCur())} is empty</b></div>`; return; }
    $('#f-body').innerHTML = F.view === 'grid'
      ? `<div class="fgrid">${rows.map(f => `<button class="tile${f.n === F.sel ? ' on' : ''}" type="button" data-file="${esc(f.n)}"><span class="art">${art(f)}</span><span class="tname">${esc(f.n)}</span><span class="tmeta">${f.size}</span></button>`).join('')}</div>`
      : `<table class="flist">${lTHead([['name', 'Name'], ['kind', 'Kind'], ['size', 'Size'], ['mod', 'Modified']], F.sort, 'data-fsort')}<tbody>${fSorted(rows).map(f => `<tr class="${f.n === F.sel ? 'on' : ''}" data-file="${esc(f.n)}"><td class="n"><span><span class="mini">${mini(f)}</span>${esc(f.n)}</span></td><td class="dim">${KIND[f.k]}</td><td class="dim num">${f.size}</td><td class="dim">${f.mod}</td></tr>`).join('')}</tbody></table>`;
  }
  // Columns land on a column edge, so none is ever half shown
  function filerSnap() { const c = $('#f-body .fcols'); if (!c) return; const W = c.clientWidth, n = c.children.length, vis = Math.min(n, Math.max(1, Math.floor(W / 208))), w = c.closest('.phone') ? W : Math.min(280, Math.floor(W / vis));
    [...c.children].forEach(x => { x.style.flex = `0 0 ${w}px`; }); c.style.paddingRight = n > vis ? (W - vis * w) + 'px' : '0px'; c.scrollLeft = c.scrollWidth; }
  /* One column per level of the path: a folder opens the next column, a file is selected in its column (its details are in Information).
     Columns keep a comfortable width, so a wide window shows more of the path; a deep path slides its first columns away to the left
     (the path in the title walks back), and a phone shows one column at a time. The path trail is quiet; the active choice is the chip (#3, #4). */
  function filerCols() { const lv = [F.root, ...F.path], sel = fSelFile();
    const row = (x, i, st) => `<button type="button" class="fcrow${st ? ' ' + st : ''}" data-fcol="${i}" data-fname="${esc(x.n)}"${st === 'on' ? ' aria-current="true"' : ''}><span class="mini">${mini(x)}</span><span class="lab">${esc(x.n)}</span>${x.k === 'folder' ? ic('chevron-right') : ''}</button>`;
    return `<div class="fcols">${lv.map((d, i) => `<div class="fcol">${fDir(d).map(x => row(x, i, x.n === F.path[i] ? (i === F.path.length - 1 && !sel ? 'on' : 'trail') : i === lv.length - 1 && sel && x.n === sel.n ? 'on' : '')).join('') || '<p class="fcnone">Empty folder</p>'}</div>`).join('')}</div>`; }
  const fNarrow = () => { const m = $('#f-main'); return !!m?.clientWidth && m.clientWidth < 560; };
  /* A tablet (desktop/phone.js formOf) keeps the phone's bars and title islands with its wider panes; the desktop's bars are for a mouse. */
  const phTab = () => document.documentElement.dataset.form === 'tablet';
  const phWide = () => ['tablet', 'fold'].includes(document.documentElement.dataset.form);   /* the fold too: its desktop heads are hidden on .phone, so the island names the page */
  /* Filer on a phone. The bar is search and ⋯. ⋯ grows the bar upward into the view (grid or list; columns don't fit
     a phone), the sort, and New folder. With something selected, the bar is that thing's actions, nothing else:
     you can see what you picked, so the bar doesn't name it again, and a folder opens with a tap. */
  const FSORT = [['name', 'Name'], ['mod', 'Date'], ['size', 'Size'], ['kind', 'Kind']];
  function filerBarPhone(f, cur) { const bar = $('#f-bar');
    /* Moving: the file is held in a second row of the bar while you walk to where it goes. The row says what you're
       holding; ✕ lets it go. The bar's own row becomes the one thing to do next: Move here. */
    if (F.moving) { const m = F.moving, here = [F.root, ...F.path].join('/'), same = here === m.from.join('/');
      bar.classList.add('phgrow');
      setBar(bar, `<div class="fhold"><span class="fhth${m.x.src ? ' img' : ''}">${mini(m.x)}</span><span class="fhtx"><small>Moving</small><b>${esc(m.x.n)}</b></span><button class="ib" type="button" data-fmovex aria-label="Stop moving" title="Stop moving">${ic('x')}</button></div>
        <div class="fhrow">${same ? `<span class="fhwhere">Where are we moving this?</span>` : `<span class="fhwhere"><small>Move to</small><b>${ic('folder')}${esc(fCur())}</b></span><button class="bt pri fhere" type="button" data-fmovehere>Move here</button>`}</div>`); return; }
    /* Selected: the bar is the item's actions. Details and ⋯ grow the bar upward instead of opening a drawer. ✕ lets
       go of the selection (a tick would mean "done something"; this is "never mind"). */
    if (f) { const pan = F.selExp;
      const facts = [['Kind', KIND[f.k]], ['Size', f.size], ['Modified', f.mod], ['Where', [F.root, ...F.path].join(' › ')], ...(f.dim ? [['Dimensions', f.dim]] : []), ...(f.len ? [['Length', f.len]] : [])].filter(r => r[1]);
      const panel = pan === 'info' ? `<div class="fexp finfo2"><div class="fih"><span class="fhth${f.src ? ' img' : ''}">${mini(f)}</span><span><b>${esc(f.n)}</b><small>${KIND[f.k] || ''}${f.size ? ' · ' + f.size : ''}</small></span></div><dl>${facts.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>`
        : pan === 'share' ? `<div class="fexp fshare2"><div class="fexh">Send to</div><div class="fshp">${['PR', 'NF', 'SK', 'TH', 'MO'].map(k => `<button type="button" data-fsendto="${k}">${av(k, 48)}<span>${esc(ppl(k).n.split(' ')[0])}</span></button>`).join('')}</div>
          <div class="fsha">${[['message-square', 'Messages'], ['mail', 'Email'], ['link', 'Copy link'], ['radio-tower', 'Nearby']].map(([i, n]) => `<button type="button" class="fvt" data-fsendvia="${n}">${ic(i)}<span>${n}</span></button>`).join('')}</div></div>`
        : pan === 'openin' ? (() => { const kind = fKind(f.k), apps = LOPEN[kind] || ['filer'], def = LDEF[kind] || apps[0];
            return `<div class="fexp fmore2"><button class="fexr2 fback" type="button" data-fsexp="more">${ic('chevron-left')}<span>Open in</span></button>${apps.map(a => `<button class="fexr2" type="button" data-lui-open="${a}" data-lui-name="${esc(f.n)}" data-fpanelclose><img class="lappi" src="${cfIco(a)}" alt=""><span>${esc(cfName(a))}</span>${a === def ? '<small class="fdef">Default</small>' : ''}</button>`).join('')}<button class="fexr2" type="button" data-lui-open="other" data-lui-name="${esc(f.n)}" data-fpanelclose>${ic('app-window')}<span>Other app…</span></button></div>`; })()
        : pan === 'more' ? `<div class="fexp fmore2">${f.k !== 'folder' ? `<button class="fexr2" type="button" data-fopenin>${ic('app-window')}<span>Open in…</span>${ic('chevron-right')}</button>` : ''}<button class="fexr2" type="button" data-fdo="rename">${ic('pencil')}<span>Rename</span></button><button class="fexr2" type="button" data-fdo="dup">${ic('copy')}<span>Duplicate</span></button><button class="fexr2" type="button" data-fdo="zip">${ic('file-archive')}<span>Compress</span></button><button class="fexr2 red" type="button" data-fdo="trash">${ic('trash-2')}<span>Move to Trash</span></button></div>` : '';
      bar.classList.toggle('phgrow', !!panel);
      setBar(bar, `${panel}<button class="ib" type="button" data-fcopy aria-label="Copy" title="Copy">${ic('copy')}</button><button class="ib${pan === 'share' ? ' on' : ''}" type="button" data-fsexp="share" aria-label="Share" title="Share" aria-expanded="${pan === 'share'}">${ic('share-2')}</button><button class="ib" type="button" data-fmovestart aria-label="Move" title="Move">${ic('folder-input')}</button><button class="ib${pan === 'info' ? ' on' : ''}" type="button" data-fsexp="info" aria-label="Details" title="Details" aria-expanded="${pan === 'info'}">${SVG.info}</button><button class="ib${pan === 'more' || pan === 'openin' ? ' on' : ''}" type="button" data-fsexp="${pan === 'openin' ? 'openin' : 'more'}" aria-label="More" title="More" aria-expanded="${pan === 'more'}">${ic('ellipsis')}</button><button class="ib" type="button" data-fdesel aria-label="Clear selection" title="Clear selection">${ic('x')}</button>`); return; }
    /* ⋯ grows the bar into a small control room: how this folder looks, how it's ordered, and the two things you do
       to a folder itself. Tiles, not a settings list: each choice is something you can see before you tap it. */
    const dir = F.sort.dir < 0, sortBtn = ([k, n]) => `<button type="button" class="fsch${F.sort.k === k ? ' on' : ''}" data-fsortby="${k}">${n}${F.sort.k === k ? ic(dir ? 'arrow-down' : 'arrow-up') : ''}</button>`;
    const exp = F.exp ? `<div class="fexp">
      <div class="fexh">View</div>
      <div class="fexv">${[['grid', 'layout-grid', 'Grid'], ['list', 'list', 'List']].map(([k, i, n]) => `<button type="button" class="fvt${(F.view === 'cols' ? 'grid' : F.view) === k ? ' on' : ''}" data-fview="${k}">${ic(i)}<span>${n}</span></button>`).join('')}</div>
      <div class="fexh">Sort by</div>
      <div class="fexs">${FSORT.map(sortBtn).join('')}</div></div>` : '';
    /* while searching: this folder by default, everywhere one tap away, above the field */
    const scope = !F.exp && F.q.trim() ? `<div class="fscope2">${[['here', ic('folder'), esc(fCur())], ['all', ic('hard-drive'), 'Everywhere']].map(([k, i, n]) => `<button type="button" class="fsch${F.scope === k ? ' on' : ''}" data-fscope="${k}">${i}${n}</button>`).join('')}</div>` : '';
    bar.classList.toggle('phgrow', !!F.exp || !!scope);
    setBar(bar, `${exp}${scope}<label class="srch keep">${ic('search')}<input id="f-q" placeholder="Search" value="${esc(F.q)}" aria-label="Search ${cur}"><button class="fqx" type="button" data-fqx aria-label="Clear search">${ic('x')}</button></label><button class="ib" type="button" data-fnewtodo aria-label="New folder" title="New folder">${ic('folder-plus')}</button><button class="ib${F.exp ? ' on' : ''}" type="button" data-fexp aria-label="${F.exp ? 'Close' : 'View and sort'}" aria-expanded="${!!F.exp}">${ic(F.exp ? 'x' : 'ellipsis')}</button>`); requestAnimationFrame(segs); }
  function filerBar() {
    const f = fSelFile(), cur = esc(fCur());
    if (fNarrow() || phWide()) { filerBarPhone(f, cur); const q = $('#f-q'); if (q) { q.oninput = () => { const had = !!F.q.trim(); F.q = q.value; filerBody(); filerTitle(); if (had !== !!F.q.trim()) { filerBar(); const n = $('#f-q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }; } return; }
    /* The chip is the file card at bar size: the file's own face, its name cut in the middle, its size. Open wears the default app's icon (#7, #13) */
    setBar($('#f-bar'), f
      ? `<span class="who"><span class="th${f.src ? ' img' : ''}">${mini(f)}</span><b class="lmid" title="${esc(f.n)}">${lMid(f.n)}</b><span class="wide">${f.size}</span><button class="whox" type="button" data-fdesel aria-label="Clear selection" title="Clear selection">${ic('x')}</button></span><span class="vr"></span>
         ${f.k === 'folder' ? `<button class="bt" type="button" data-fopen title="Open ${esc(f.n)}">${ic('folder-open')}<span class="wide">Open</span></button>` : lOpenBtn(fKind(f.k), `data-lui-open="${LDEF[fKind(f.k)] || 'filer'}" data-lui-name="${esc(f.n)}"`, '<span class="wide">Open</span>', 'bt')}<button class="bt" type="button" data-fcopy>${ic('copy')}<span class="wide">Copy</span></button><button class="bt" type="button" data-share>${ic('share-2')}<span class="wide">Share</span></button>
         <button class="ib${F.info ? ' on' : ''}" type="button" data-finfo aria-label="Information" title="Information">${SVG.info}</button><button class="ib" type="button" data-lmenu data-fmore aria-label="More" title="More">${ic('ellipsis')}</button>`
      : `<button class="ib" type="button" data-fup aria-label="Back" title="Back · Alt Left"${F.back?.length || F.path.length ? '' : ' disabled'}>${ic('chevron-left')}</button><button class="ib wide" type="button" data-ffwd aria-label="Forward" title="Forward · Alt Right"${F.fwd?.length ? '' : ' disabled'}>${ic('chevron-right')}</button><span class="vr"></span>
         <label class="srch">${ic('search')}<input id="f-q" placeholder="Search ${cur}" value="${esc(F.q)}" aria-label="Search ${cur}"><button class="fqx" type="button" data-fqx aria-label="Clear search">${ic('x')}</button></label><span class="vr"></span>
         ${seg([['grid', ic('layout-grid'), 'Grid'], ['list', ic('list'), 'List'], ['cols', ic('columns-3'), 'Columns']], F.view, 'data-fview', 'View', 'ico')}<button class="ib${F.info ? ' on' : ''}" type="button" data-finfo aria-label="Information" title="Information">${SVG.info}</button><span class="vr"></span><button class="bt pri" type="button">${ic('plus')}<span class="wide">New folder</span></button>`);
    const q = $('#f-q'); if (q) { q.oninput = () => { F.q = q.value; filerBody(); filerTitle(); }; q.onkeydown = e => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); q.value = ''; F.q = ''; filerBody(); filerTitle(); } }; }
  }
  function filerTitle() { const cur = fCur(), rows = fRows(), up = [F.root, ...F.path.slice(0, -1)];
    const lead = fNarrow() && F.path.length ? `<button class="ib navback" type="button" data-fparent aria-label="Back to ${esc(up[up.length - 1])}">${ic('chevron-left')}</button>` : NAVBTN;
    if (fNarrow() && !F.q.trim()) { const par = F.path.length ? up[up.length - 1] : '';   /* phone: the title island, as Charlie and Ari */
      $('#f-ttl').innerHTML = `<div class="fisl">${F.path.length ? `<button class="fislb" type="button" data-fparent aria-label="Back to ${esc(par)}">${ic('chevron-left')}</button>` : `<button class="fislb" type="button" data-navtoggle aria-label="Places">${SVG.menu}</button>`}<button class="fisli" type="button" data-navtoggle aria-label="${esc(cur)}. Places"><b>${esc(cur)}</b><small>${par ? esc(par) + ' · ' : ''}${rows.length} ${rows.length === 1 ? 'item' : 'items'}</small></button></div>`; return; }
    $('#f-ttl').innerHTML = `${lead}<div><h1>${esc(cur)}</h1><div class="meta">${F.path.length ? up.map((c, i) => `${i ? '<span>›</span>' : ''}<button type="button" data-fcrumb="${i}">${esc(c)}</button>`).join('') + '<i class="d"></i>' : ''}${meta([`${rows.length} ${rows.length === 1 ? 'item' : 'items'}`])}</div></div>${phWide() ? `<div class="fviews">${seg([['grid', ic('layout-grid'), 'Grid'], ['list', ic('list'), 'List']], F.view === 'cols' ? 'grid' : F.view, 'data-fview', 'View', 'ico')}</div>` : ''}`;   /* tablet: views in the title row, the bar holds actions */ if (phWide()) requestAnimationFrame(segs);
    if (F.q.trim()) { const r = fSearch(), n = r.here.length + (F.scope === 'all' ? r.away.length : 0); $('#f-ttl').innerHTML = `${NAVBTN}<div><h1>${n ? n + (n === 1 ? ' result' : ' results') : 'No results'}</h1><div class="meta"><span>for \u201c${esc(F.q.trim())}\u201d</span></div>${seg([['here', esc(cur)], ['all', 'Everywhere']], F.scope, 'data-fscope', 'Search in', 'fscope')}</div>`; segs(); } }
  function filerInfo() { const d = $('#f-dock'), w = $('#w-filer'); w.classList.toggle('finfo', F.info); if (F.view === 'cols') setTimeout(filerSnap, 360); if (!lDPShow(d, { open: F.info, subject: true })) { d.innerHTML = ''; return; } const f = fSelFile(), rows = fHere(), cur = fCur(), launch = cur === 'Launch';
    const facts = f ? [['Kind', KIND[f.k]], ['Size', f.size], ['Modified', f.mod], ['Where', [F.root, ...F.path].join(' › ')], ...(f.dim ? [['Dimensions', f.dim]] : []), ...(f.len ? [['Length', f.len]] : [])]
      : [['Kind', FROOT.ssd === cur || FROOT.hd === cur ? 'Drive' : 'Folder'], ['Contains', `${rows.length} ${rows.length === 1 ? 'item' : 'items'}`], ...(launch ? [['Size on disk', '1.24 GB']] : []), ['Modified', launch ? 'Today, 10:04 AM' : 'Sep 21'], ...(F.path.length ? [['Where', [F.root, ...F.path.slice(0, -1)].join(' › ')]] : []), ...(launch ? [['Shared with', 'Priya, Nora']] : [])];
    d.innerHTML = lDP({ title: 'Information', close: 'data-finfo', body: `<div class="pv">${f ? (f.src ? `<img src="${f.src}" alt="">` : art(f)) : FOLDER}</div><h3>${esc(f ? f.n : cur)}</h3>
      ${lDP.kv(facts.map(([k, v]) => [k, esc(v)]))}
      ${f?.tags ? `${lDP.lab('Tags')}<div class="chips">${f.tags.map(t => `<span class="chip"><i style="--c:oklch(0.72 0.13 ${TAGS[t][1]})"></i>${TAGS[t][0]}</span>`).join('')}</div>` : ''}` }); }
  function renderFiler() {
    const place = F.root !== 'Home' ? Object.keys(FROOT).find(k => FROOT[k] === F.root) : F.path.length ? Object.keys(FPLACE).find(k => FPLACE[k] === F.path[0]) : 'home';
    $('#f-rail').innerHTML = `${PLACES.map(([k, n, i]) => ri(k, 'data-fplace', n, i, place === k)).join('')}<span class="rsep"></span>
      ${ri('ssd', 'data-fplace', 'Fable SSD', 'hard-drive', place === 'ssd', '<span class="cap"><i style="width:58%"></i></span>')}${ri('hd', 'data-fplace', 'Archive', 'hard-drive', place === 'hd', '<span class="cap"><i style="width:84%"></i></span>')}`;
    filerTitle(); filerBody(); filerBar(); filerInfo();
    $('#f-body').ondblclick = e => { const t = e.target.closest('[data-file]'), x = t && fHere().find(y => y.n === t.dataset.file); if (!x) return;
      if (x.k === 'folder') { fGo(F.root, [...F.path, x.n]); renderFiler(); } else lToast($('#w-filer'), `Opening ${esc(x.n)} in ${cfName(LDEF[fKind(x.k)] || 'filer')}`, { icon: 'square-arrow-out-up-right' }); };
  }

  /* ══ Photos ════════════════════════════════════════════════════════════ */
  const PHOTOS = [['life-hero-writing', 'Writing at home', 'Oakland', 'Today', '10:42 AM', 1], ['life-suite-bg-write', 'Laptop on the boardwalk', 'Venice', 'Today', '10:18 AM', 0],
    ['life-sync-terrace', 'Terrace, morning', 'Lisbon', 'Today', '8:05 AM', 1], ['life-work-suite', 'At the desk', 'Brooklyn', 'Today', '7:51 AM', 0], ['life-ari-street', 'On the way in', 'Brooklyn', 'Today', '7:30 AM', 0],
    ['life-suite-bg-canvas', 'Posters on the floor', 'Los Angeles', 'Saturday', '4:12 PM', 0], ['life-suite-bg-sessions', 'Band practice', 'Nashville', 'Saturday', '2:40 PM', 1], ['life-suite-bg-reel', 'Skate shoot', 'Los Angeles', 'Saturday', '11:05 AM', 0],
    ['life-suite-bg-stage', 'Showing the deck', 'Austin', 'Saturday', '10:20 AM', 0], ['life-footer', 'A desk in a field', 'Sonoma', 'Saturday', '8:44 AM', 1], ['life-testimonial', 'Picnic', 'Sonoma', 'Saturday', '8:10 AM', 0],
    ['life-hero-home', 'Kitchen table', 'Portland', 'Sep 14', '6:30 PM', 0], ['life-professionals-loft', 'The loft', 'Chicago', 'Sep 14', '3:15 PM', 0], ['life-ledge-blog-1', 'Two at work', 'Chicago', 'Sep 14', '2:02 PM', 0],
    ['life-hero-studio', 'Studio floor', 'Oakland', 'Sep 14', '11:48 AM', 1], ['life-suite-bg-grid', 'Papers and a calculator', 'Venice', 'Sep 14', '10:31 AM', 0], ['life-suite-bg-darkroom', 'Shooting the coast', 'Big Sur', 'Sep 14', '7:12 AM', 1],
    ['take-back', 'Pink coat', 'Mexico City', 'Sep 14', '6:58 AM', 0], ['W:prism', 'Prism', 'Wallpaper', 'Aug 30', '9:00 PM', 0], ['W:meadow', 'Meadow', 'Wallpaper', 'Aug 30', '9:00 PM', 0], ['W:blue-fog', 'Blue fog', 'Wallpaper', 'Aug 30', '9:00 PM', 0], ['W:ember', 'Ember', 'Wallpaper', 'Aug 30', '9:00 PM', 0]
  ].map(([f, t, place, day, time, fav], i) => ({ i, src: f.startsWith('W:') ? WP + f.slice(2) + '.png' : PH + f + '.webp', t, place, day, time, fav: !!fav, wall: f.startsWith('W:') }));
  const DAYSUB = { Today: 'Tuesday, September 22', Saturday: 'September 19', 'Sep 14': 'Sunday, September 14', 'Aug 30': 'Sunday, August 30' };
  const PNAV = [['library', 'Library', 'image'], ['fav', 'Favorites', 'heart'], ['people', 'People', 'users'], ['places', 'Places', 'map-pin'], null, ['launch', 'Launch', 'star'], ['walls', 'Wallpapers', 'grid-2x2'], ['deleted', 'Deleted', 'trash-2']];
  const P = { view: 'library', zoom: 'days', q: '', px: '', clip: 5, drive: null, viewer: null, info: false, size: 168, edit: false, ed: {}, edits: {} };
  /* Edits are kept as numbers and drawn as CSS filters, so the original is never touched */
  const PPRE = { vivid: 'saturate(1.35) contrast(1.08)', warm: 'sepia(.22) saturate(1.18) brightness(1.02)', cool: 'hue-rotate(-12deg) saturate(1.06) brightness(1.02)', mono: 'grayscale(1) contrast(1.12)', fade: 'contrast(.86) brightness(1.08) saturate(.78)' };
  const pFilter = d => !d || !Object.keys(d).length ? '' : `${PPRE[d.pre] || ''} brightness(${(1 + (d.e || 0) / 200 + (d.sh || 0) / 700).toFixed(3)}) contrast(${(1 + (d.c || 0) / 160 - (d.sh || 0) / 900 + (d.hi || 0) / 900).toFixed(3)}) saturate(${(1 + (d.sat || 0) / 100).toFixed(3)}) sepia(${(Math.max(0, d.w || 0) / 260).toFixed(3)}) hue-rotate(${(Math.min(0, d.w || 0) / 6).toFixed(1)}deg)`;
  const pXform = d => d && (d.rot || d.flip) ? `rotate(${d.rot || 0}deg) scaleX(${d.flip ? -1 : 1})` : '';
  const pStyle = d => { const f = pFilter(d), t = pXform(d); return f || t ? ` style="${f ? `filter:${f};` : ''}${t ? `transform:${t};` : ''}"` : ''; };
  function pset() { let s = PHOTOS.filter(p => !p.del); if (P.view === 'fav') s = s.filter(p => p.fav); if (P.view === 'walls') s = s.filter(p => p.wall); if (P.view === 'launch') s = s.filter(p => !p.wall && p.day !== 'Sep 14'); if (P.view === 'deleted') s = PHOTOS.filter(p => p.del); if (P.view.startsWith('al_')) s = [];
    if (P.q) { const q = P.q.toLowerCase(); s = s.filter(p => (p.t + ' ' + p.place).toLowerCase().includes(q)); } return s; }
  const cell = p => `<figure class="pc" data-photo="${p.i}"><img src="${p.src}" alt="${esc(p.t)}" loading="lazy" draggable="false"${pStyle(P.edits[p.i])}>${p.fav ? `<span class="fav">${ic('heart')}</span>` : ''}</figure>`;
  function photosBody() {
    const set = pset(); let html = '';
    if (!set.length) html = `<p style="color:var(--ink-3);padding:30px 2px">${P.view === 'deleted' ? 'Nothing was deleted in the last 30 days.' : P.view.startsWith('al_') ? 'No photos in this album yet.' : 'No photos match.'}</p>`;
    else if (P.zoom === 'years') html = `<div class="years">${[['2026', PHOTOS[0], PHOTOS.length], ['2025', PHOTOS[17], 1840], ['2024', PHOTOS[9], 2346]].map(([y, p, c]) => `<button class="year" type="button" data-pzoom="months"><img src="${p.src}" alt="" loading="lazy"><b>${y}</b><span>${c.toLocaleString()} photos</span></button>`).join('')}</div>`;
    else if (P.zoom === 'months') html = [['September', set.filter(p => !p.wall)], ['August', set.filter(p => p.wall)]].filter(g => g[1].length).map(([m, g]) => `<div class="day"><b>${m}</b><span>${g.length} photos</span></div><div class="pgrid big">${g.map(cell).join('')}</div>`).join('');
    else if (P.zoom === 'all') html = `<div class="pgrid" style="margin-top:6px">${set.map(cell).join('')}</div>`;
    else html = [...new Set(set.map(p => p.day))].map(d => { const g = set.filter(p => p.day === d); return `<div class="day"><b>${d}</b><span>${DAYSUB[d]} · ${[...new Set(g.map(p => p.place))].slice(0, 2).join(' and ')}</span></div><div class="pgrid">${g.map(cell).join('')}</div>`; }).join('');
    /* Memories (phone, the library's top): a few days worth seeing again, made from where and when the photos were taken. Tap one
       and it plays: its photos one after another, full screen, with its title */
    if (pNarrow() && P.view === 'library' && !P.q && P.zoom !== 'years') { const byPlace = pl => PHOTOS.filter(x => !x.del && x.place === pl), MEM = [['Saturday in Sonoma', byPlace('Sonoma'), 'Two days ago'], ['Los Angeles', byPlace('Los Angeles'), 'This week'], ['Chicago, the loft', byPlace('Chicago'), 'Sep 14'], ['Brooklyn mornings', byPlace('Brooklyn'), 'Today']].filter(m => m[1].length);
      html = `<section class="pmem"><h2>Memories</h2><div class="pmemrow">${MEM.map(([t, l, when], i) => `<button type="button" class="pmemc" data-pmem="${i}"><img src="${l[0].src}" alt=""><span><b>${esc(t)}</b><small>${when} · ${l.length} photos</small></span></button>`).join('')}</div></section>` + html; P.mems = MEM; }
    $('#p-body').innerHTML = html; $('#w-photos').style.setProperty('--pcs', P.size + 'px'); pCorners();
    const it = PNAV.find(x => x && x[0] === P.view);
    $('#p-ttl').innerHTML = `${NAVBTN}<div><h1>${it[1]}</h1><div class="meta">${set.length ? meta([`${set.length} photos`, `${new Set(set.map(p => p.place)).size} places`, 'September 2026']) : meta(['Nothing here'])}</div></div>`;
  }
  /* A day's photos are one shape: every corner on its outside edge is round, every inner one square. Worked out from each tile's real
     neighbours (a corner is outside when neither side next to it has a tile), so it holds at any width and on a phone (#8) */
  function pCorners() { $$('#p-body .pgrid').forEach(g => { const t = [...g.children], n = t.length, c = Math.max(1, getComputedStyle(g).gridTemplateColumns.split(' ').length);
    t.forEach((x, i) => { const col = i % c, L = col > 0, R = col < c - 1 && i + 1 < n, U = i >= c, D = i + c < n;
      x.dataset.r = [!U && !L && 'tl', !U && !R && 'tr', !D && !R && 'br', !D && !L && 'bl'].filter(Boolean).join(' '); }); }); }
  new ResizeObserver(() => pCorners()).observe($('#p-body'));
  /* ── Photos on a phone ─────────────────────────────────────────────────────────────────────────────
     One bar, always. In the library it is where you move through your photos: which collection (the old sidebar),
     how far zoomed out (Years to All, the way you actually travel through a library), then Search and Add, both
     small because you rarely need them. Viewing a photo, the same bar becomes that photo's actions; you step
     between photos by swiping or on the filmstrip, so there is no pager. Every choice grows the bar, never a drawer. */
  const pNarrow = () => { const m = $('#p-main'); return !!m?.clientWidth && m.clientWidth < 560 && !phTab(); };   /* a tablet's library keeps its view island and sidebar, even upright */
  const PPLACES = () => [...new Set(PHOTOS.filter(p => !p.del).map(p => p.place))];
  function photosBarPhone() { const win = $('#w-photos'), bar = $('#p-bar'), X = P.px || '';
    win.classList.add('pnarrow'); bar.classList.add('phnofit', 'pphbar'); bar.hidden = !!P.edit; $('#p-view').hidden = true; $('#p-corner')?.setAttribute('hidden', '');
    $('#p-strip')?.remove(); $('#p-back')?.remove();
    if (P.viewer == null) {
      const count = v => v === 'library' ? PHOTOS.filter(p => !p.del).length : v === 'fav' ? PHOTOS.filter(p => p.fav && !p.del).length : v === 'walls' ? PHOTOS.filter(p => p.wall && !p.del).length : v === 'deleted' ? PHOTOS.filter(p => p.del).length : v === 'launch' ? PHOTOS.filter(p => !p.del && !p.wall && p.day !== 'Sep 14').length : '';
      const cover = v => (v === 'walls' ? PHOTOS.find(p => p.wall) : v === 'fav' ? PHOTOS.find(p => p.fav) : PHOTOS[3])?.src;
      const panel = X === 'places' ? `<div class="fexp ppx">
          <div class="fsha">${PNAV.slice(0, 4).map(([k, n, i]) => `<button type="button" class="fvt${P.view === k ? ' on' : ''}" data-pview="${k}">${ic(i)}<span>${n}</span></button>`).join('')}</div>
          <div class="fexh">Albums<button class="ppnew" type="button" data-pnewalbum>${ic('plus')}New album</button></div>
          ${PNAV.slice(5).map(([k, n, i]) => `<button class="fexr2${P.view === k ? ' on' : ''}" type="button" data-pview="${k}">${k === 'deleted' ? `<i class="ppth ic">${ic(i)}</i>` : `<img class="ppth" src="${cover(k)}" alt="">`}<span>${n}</span><small>${count(k)}</small></button>`).join('')}</div>`
        : X === 'album' ? `<div class="fexp ppx"><div class="fexh">New album</div><label class="cfield">${ic('folder-plus')}<input data-palname placeholder="Album name" aria-label="Album name"></label><button class="bt pri ppmk" type="button" data-palmk>Create album</button></div>`
        : X === 'search' ? `<div class="fexp ppx"><div class="fexh">${P.q ? `${pset().length} ${pset().length === 1 ? 'photo' : 'photos'}` : 'Places'}</div><div class="fexs">${PPLACES().slice(0, 8).map(pl => `<button type="button" class="fsch${P.q.toLowerCase() === pl.toLowerCase() ? ' on' : ''}" data-pqset="${esc(pl)}">${ic('map-pin')}${esc(pl)}</button>`).join('')}</div></div>`
        : X === 'add' ? `<div class="fexp fmore2 ppx"><div class="fexh">Add photos</div>
          <button class="fexr2" type="button" data-padd="files">${ic('folder-open')}<span>From Files</span>${ic('chevron-right')}</button>
          ${P.clip ? `<button class="fexr2" type="button" data-padd="clip"><img class="ppth" src="${PHOTOS[P.clip].src}" alt=""><span>Paste<small>The photo you copied</small></span></button>` : ''}
          ${P.drive ? `<button class="fexr2" type="button" data-padd="drive">${ic('hard-drive')}<span>${esc(P.drive.n)}<small>${P.drive.c} new photos</small></span>${ic('chevron-right')}</button>` : ''}</div>` : '';
      bar.classList.toggle('phgrow', !!panel || X === 'zoom');
      const ZM = [['years', 'Years', 'calendar-range'], ['months', 'Months', 'calendar-days'], ['days', 'Days', 'calendar'], ['all', 'All photos', 'layout-grid']], zc = ZM.find(z => z[0] === P.zoom);
      const zpanel = X === 'zoom' ? `<div class="fexp"><div class="fexh">Show by</div><div class="fsha">${ZM.map(([k, n, i]) => `<button type="button" class="fvt${P.zoom === k ? ' on' : ''}" data-pzoom="${k}">${ic(i)}<span>${n}</span></button>`).join('')}</div>${P.zoom === 'years' ? '' : `<div class="fexh">Photo size</div><div class="ppsize"><button class="ib" type="button" data-psz="-1" aria-label="Smaller">${ic('zoom-out')}</button><input type="range" min="96" max="340" step="4" value="${P.size}" data-psize aria-label="Photo size"><button class="ib" type="button" data-psz="1" aria-label="Larger">${ic('zoom-in')}</button></div>`}</div>` : '';
      const cur = PNAV.find(x => x && x[0] === P.view) || PNAV[0];
      setBar(bar, X === 'search'
        ? `${panel}<label class="srch keep">${ic('search')}<input id="p-q" placeholder="Search" value="${esc(P.q)}" aria-label="Search photos"></label><button class="ib" type="button" data-ppx="search" aria-label="Close search" title="Close search">${ic('x')}</button>`
        : `${panel}${zpanel}<button class="ppchip${X === 'places' ? ' on' : ''}" type="button" data-ppx="places" aria-expanded="${X === 'places'}">${ic(cur[2])}<b>${cur[1]}</b>${ic('chevron-down')}</button><button class="ppchip${X === 'zoom' ? ' on' : ''}" type="button" data-ppx="zoom" aria-expanded="${X === 'zoom'}"><b>${zc[1].replace(' photos', '')}</b>${ic('chevron-down')}</button><span class="sp"></span><button class="ib${P.q ? ' on' : ''}" type="button" data-ppx="search" aria-label="Search" title="Search">${ic('search')}</button><button class="ib${X === 'add' ? ' on' : ''}" type="button" data-ppx="add" aria-label="Add photos" title="Add photos" aria-expanded="${X === 'add'}">${ic('plus')}</button>`);
      const q = $('#p-q'); if (q) { q.oninput = () => { P.q = q.value; photosBody(); photosBar(); const n = $('#p-q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }; if (!q.value) q.focus(); }
      return; }
    /* Viewing: Back top left, the photo edge to edge, a filmstrip to scrub, and the photo's actions in the bar */
    const set = pset(), at = set.findIndex(p => p.i === P.viewer), p = PHOTOS[P.viewer], back = (PNAV.find(x => x && x[0] === P.view) || [0, 'Library'])[1];
    /* one island: ‹ | the photo's title, where and when (as Charlie and Notes) */
    $('#p-main').insertAdjacentHTML('beforeend', `<div class="flo pisl" id="p-back"><button class="pislb" type="button" data-pclose aria-label="Back to ${esc(back)}">${ic('chevron-left')}</button><span class="pisli"><b>${esc(p.t)}</b><small>${esc(p.place)} · ${esc(DAYSUB[p.day])}, ${esc(p.time)}</small></span></div>`);
    if (P.edit) return;
    $('#p-main').insertAdjacentHTML('beforeend', `<div class="pstrip" id="p-strip" aria-label="Photos">${set.map(x => `<button type="button" class="${x.i === P.viewer ? 'on' : ''}" data-pgo="${x.i}" aria-label="${esc(x.t)}"><img src="${x.src}" alt="" loading="lazy"${pStyle(P.edits[x.i])}></button>`).join('')}</div>`);
    requestAnimationFrame(() => requestAnimationFrame(() => { const st = $('#p-strip'), on = st?.querySelector('.on'); if (on) st.scrollLeft = on.offsetLeft - st.clientWidth / 2 + on.offsetWidth / 2; }));
    const facts = [['Taken', `${DAYSUB[p.day]}, ${p.time}`], ['Place', p.place], ['Camera', p.wall ? 'Made in Canvas' : 'Suno phone · 24 MP'], ['Stored', 'This phone'], ['Backup', 'Suno Connect'], ...(P.edits[p.i] ? [['Edits', 'Original kept']] : [])];
    const panel = X === 'info' ? `<div class="fexp finfo2"><div class="fih"><img class="ppth big" src="${p.src}" alt=""${pStyle(P.edits[p.i])}><span><b>${esc(p.t)}</b><small>${esc(p.place)} · ${at + 1} of ${set.length}</small></span></div><dl>${facts.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>`
      : X === 'share' ? `<div class="fexp fshare2"><div class="fexh">Send to</div><div class="fshp">${['PR', 'NF', 'SK', 'TH', 'MO'].map(k => `<button type="button" data-pdo="Sent to ${esc(ppl(k).n.split(' ')[0])}">${av(k, 48)}<span>${esc(ppl(k).n.split(' ')[0])}</span></button>`).join('')}</div>
        <div class="fsha">${[['message-square', 'Messages', 'Opening Messages'], ['mail', 'Email', 'Opening a new email'], ['copy', 'Copy', 'Photo copied'], ['radio-tower', 'Nearby', 'Looking for devices nearby']].map(([i, n, t]) => `<button type="button" class="fvt" data-pdo="${t}">${ic(i)}<span>${n}</span></button>`).join('')}</div></div>`
      : X === 'more' ? `<div class="fexp fmore2"><button class="fexr2" type="button" data-pdo="Added to Launch">${ic('folder-plus')}<span>Add to album</span></button><button class="fexr2" type="button" data-pdo="Set as your wallpaper">${ic('wallpaper')}<span>Use as wallpaper</span></button><button class="fexr2" type="button" data-pdo="Duplicated">${ic('copy')}<span>Duplicate</span></button><button class="fexr2" type="button" data-pdo="Saved to Files">${ic('download')}<span>Save to Files</span></button><button class="fexr2 red" type="button" data-ppx="del">${ic('trash-2')}<span>Delete photo</span></button></div>`
      : X === 'del' ? `<div class="fexp cconf"><b>Delete this photo?</b><p>It stays in Deleted for 30 days, then it’s gone from every device.</p><div class="cconfb"><button class="bt fill" type="button" data-ppx="more">Cancel</button><button class="bt danger" type="button" data-pdel>${ic('trash-2')}Delete</button></div></div>` : '';
    bar.classList.toggle('phgrow', !!panel);
    const fl = p.fav ? 'Remove from Favorites' : 'Add to Favorites';
    setBar(bar, `${panel}<button class="bt pri pped" type="button" data-pedit>${ic('sliders-horizontal')}<span>Edit</span></button><button class="ib${X === 'share' ? ' on' : ''}" type="button" data-ppx="share" aria-label="Share" title="Share" aria-expanded="${X === 'share'}">${ic('share-2')}</button><button class="ib${p.fav ? ' faved' : ''}" type="button" data-pfav aria-pressed="${!!p.fav}" aria-label="${fl}" title="${fl}">${ic('heart')}</button><button class="ib${X === 'info' ? ' on' : ''}" type="button" data-ppx="info" aria-label="Details" title="Details" aria-expanded="${X === 'info'}">${ic('info')}</button><button class="ib${X === 'more' || X === 'del' ? ' on' : ''}" type="button" data-ppx="more" aria-label="More" title="More" aria-expanded="${X === 'more'}">${ic('ellipsis')}</button>`);
  }
  function photosBar() {
    const win = $('#w-photos'); if ($('#p-view')) $('#p-view').hidden = P.viewer != null; $('#p-main .viewer')?.remove(); $('#p-main .panel')?.remove(); win.classList.toggle('viewing', P.viewer != null); if (P.viewer == null) { P.edit = false; $('#p-ed')?.remove(); $('#p-bar').hidden = false; } pDet(); pCorner();
    if (pNarrow()) { if (P.viewer != null) { const set = pset(), at = set.findIndex(p => p.i === P.viewer), p = PHOTOS[P.viewer];
        $('#p-main').insertAdjacentHTML('beforeend', `<div class="viewer${P.edit ? ' editing' : ''}"><div class="vt"><b>${esc(p.t)}</b><span>${esc(p.place)} · ${esc(DAYSUB[p.day])} · ${esc(p.time)}</span></div><img id="p-img" src="${p.src}" alt="${esc(p.t)}"${pStyle(P.edit ? P.ed : P.edits[p.i])} draggable="false"></div>`);
        if (P.edit) { P.px = ''; photosEditor(p); $('#p-bar').hidden = true; }
        else { const im = $('#p-main .viewer'); let x0 = null; im.onpointerdown = e => { x0 = e.clientX; }; im.onpointerup = e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null;
          if (Math.abs(dx) > 40) { const nx = set[at + (dx < 0 ? 1 : -1)]; if (nx) { P.viewer = nx.i; P.px = ''; photosBar(); } } else if (P.px) { P.px = ''; photosBar(); } else win.classList.toggle('pimm'); }; } }
      else win.classList.remove('pimm');
      return photosBarPhone(); }
    win.classList.remove('pnarrow'); $('#p-bar').classList.remove('phnofit', 'pphbar', 'phgrow'); $('#p-strip')?.remove(); $('#p-back')?.remove();
    if (P.viewer == null) {
      /* The bar holds what you do every time: search and import. How the library is laid out (years to all, photo
         size) is a view choice, set once and left: it floats top right, like every island app's view control. */
      $('#p-view').hidden = false; $('#p-view').innerHTML = `${seg([['years', 'Years'], ['months', 'Months'], ['days', 'Days'], ['all', 'All']], P.zoom, 'data-pzoom', 'Zoom')}${P.zoom === 'years' ? '' : `<span class="psize wide" title="Photo size">${ic('zoom-out')}<input type="range" min="96" max="300" step="4" value="${P.size}" data-psize aria-label="Photo size">${ic('zoom-in')}</span>`}`; requestAnimationFrame(segs);
      setBar($('#p-bar'), `<label class="srch">${ic('search')}<input id="p-q" placeholder="Search places, people" value="${esc(P.q)}" aria-label="Search photos"></label><span class="vr"></span><button class="bt pri" type="button" data-lmenu data-pimport>${ic('upload')}<span class="wide">Import</span></button>`);
      const q = $('#p-q'); q.oninput = () => { P.q = q.value; photosBody(); }; return;
    }
    const set = pset(), at = set.findIndex(p => p.i === P.viewer), p = PHOTOS[P.viewer];
    $('#p-main').insertAdjacentHTML('beforeend', `<div class="viewer${P.edit ? ' editing' : ''}"><div class="vt"><b>${esc(p.t)}</b><span>${esc(p.place)} · ${esc(DAYSUB[p.day])} · ${esc(p.time)}</span></div><img id="p-img" src="${p.src}" alt="${esc(p.t)}"${pStyle(P.edit ? P.ed : P.edits[p.i])} draggable="false"></div>`);
    pZoom(win);
    /* Edit grows the bar into the editor in place (SunoUI action center), never a side panel: the tool groups as a switch in its header,
       the chosen group's controls, then Revert, Cancel and Done. The photo sits above it. */
    photosEditor(p);
    const back = (PNAV.find(x => x && x[0] === P.view) || [0, 'Library'])[1];
    $('#p-bar').hidden = !!P.edit; if (P.edit) { pCorner(); return; }   /* the bar became the editor */
    /* The photo's own actions sit top right (Favorite, Share, Information, Edit, ···); the bar keeps what you do right now: back and step */
    setBar($('#p-bar'), `<button class="bt pback" type="button" data-pclose title="Back to ${esc(back)}">${ic('chevron-left')}${esc(back)}</button><button class="ib" type="button" data-pfit aria-label="Fit to window" title="Fit to window">${ic('minimize-2')}</button><button class="ib" type="button" data-p1to1 aria-label="Show at original size" title="Show at original size (100%)">${ic('percent')}</button>
      <span class="pager"><button class="ib" type="button" data-pstep="-1" ${at > 0 ? '' : 'disabled'} aria-label="Previous" title="Previous">${ic('chevron-left')}</button><span class="count">${at + 1} of ${set.length}</span><button class="ib" type="button" data-pstep="1" ${at < set.length - 1 ? '' : 'disabled'} aria-label="Next" title="Next">${ic('chevron-right')}</button></span>`);
  }
  /* Photos viewer zoom & pan: the photo is contained at scale 1 — always fully visible, margins on one axis.
     The wheel zooms toward the cursor (1…8×, back to 1 snaps to fit), the bar offers Fit and 1:1, and once
     zoomed the photo pans by press-and-hold drag. A fresh viewer (photo step, edit, close) starts at fit. */
  function pZoom(win) {
    const v = $('#p-main .viewer'), im = $('#p-img'); if (!v || !im || v.dataset.zoomBound) return; v.dataset.zoomBound = '1';
    const Z = { z: 1, x: 0, y: 0, max: 8 };
    const contain = () => { const ar = (im.naturalWidth || 1) / (im.naturalHeight || 1), w = v.clientWidth, h = v.clientHeight; return w / h > ar ? [h * ar, h] : [w, w / ar]; };
    const clampPan = () => { const [rw, rh] = contain(), ow = Math.max(0, Z.z * rw - v.clientWidth) / 2, oh = Math.max(0, Z.z * rh - v.clientHeight) / 2; Z.x = Math.max(-ow, Math.min(ow, Z.x)); Z.y = Math.max(-oh, Math.min(oh, Z.y)); };
    const draw = anim => { v.classList.toggle('pzoomed', Z.z > 1.001); if (anim) { im.classList.add('panim'); setTimeout(() => im.classList.remove('panim'), 260); } im.style.transform = `translate(${Z.x.toFixed(1)}px, ${Z.y.toFixed(1)}px) scale(${Z.z.toFixed(3)})`; };
    v.addEventListener('wheel', e => { e.preventDefault(); const r = v.getBoundingClientRect(), cx = e.clientX - r.left - r.width / 2, cy = e.clientY - r.top - r.height / 2, nz = Math.max(1, Math.min(Z.max, Z.z * (e.deltaY < 0 ? 1.18 : 1 / 1.18)));
      Z.x = cx - (cx - Z.x) * nz / Z.z; Z.y = cy - (cy - Z.y) * nz / Z.z; Z.z = nz; if (Z.z === 1) { Z.x = 0; Z.y = 0; } clampPan(); draw(false); }, { passive: false });
    v.addEventListener('pointerdown', e => { if (Z.z <= 1 || e.button !== 0) return; e.preventDefault(); v.setPointerCapture(e.pointerId); v.classList.add('ppan'); const sx = e.clientX - Z.x, sy = e.clientY - Z.y;
      const mv = ev => { Z.x = ev.clientX - sx; Z.y = ev.clientY - sy; clampPan(); draw(false); };
      const up = () => { v.classList.remove('ppan'); v.removeEventListener('pointermove', mv); v.removeEventListener('pointerup', up); v.removeEventListener('pointercancel', up); };
      v.addEventListener('pointermove', mv); v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up); });
    new ResizeObserver(() => { clampPan(); draw(false); }).observe(v);   /* a resize keeps the whole photo in view: fit rides on contain, a zoomed pan is re-clamped */
    win.pzoom = { fit: () => { Z.z = 1; Z.x = 0; Z.y = 0; clampPan(); draw(true); },
      one: () => { const [rw] = contain(); Z.z = Math.max(1, Math.min(Z.max, (im.naturalWidth || 1) / (rw || 1))); Z.x = 0; Z.y = 0; clampPan(); draw(true); } };
  }
  function photosEditor(p) {
    const pedsl = (k, n) => `<div class="pedsl"><span><b>${n}</b><em data-pedv="${k}">${(P.ed[k] || 0) > 0 ? '+' : ''}${P.ed[k] || 0}</em></span><input type="range" min="-100" max="100" step="1" value="${P.ed[k] || 0}" data-ped="${k}" aria-label="${n}"></div>`;
    $('#p-ed')?.remove();
    if (P.edit) { const t = P.edTab || 'light', grid = (...r) => `<div class="pedgrid">${r.join('')}</div>`;
      const body = t === 'looks' ? `<div class="ppre">${[['', 'Original'], ['vivid', 'Vivid'], ['warm', 'Warm'], ['cool', 'Cool'], ['mono', 'Mono'], ['fade', 'Fade']].map(([k, n]) => `<button type="button" class="${(P.ed.pre || '') === k ? 'on' : ''}" data-ppre="${k}"><img src="${p.src}" alt=""${k ? ` style="filter:${PPRE[k]}"` : ''}><span>${n}</span></button>`).join('')}</div>`
        : t === 'colour' ? grid(pedsl('w', 'Warmth'), pedsl('sat', 'Saturation'))
        : t === 'crop' ? `<div class="pcrop"><button class="bt fill" type="button" data-prot>${ic('rotate-ccw')}Rotate</button><button class="bt fill" type="button" data-pflip>${ic('flip-horizontal-2')}Flip</button><button class="bt fill" type="button" data-pcrop>${ic('crop')}Crop</button></div>`
        : grid(pedsl('e', 'Exposure'), pedsl('c', 'Contrast'), pedsl('hi', 'Highlights'), pedsl('sh', 'Shadows'));
      if (pNarrow()) { const tabs = [['looks', 'Looks', 'palette'], ['light', 'Light', 'sun'], ['colour', 'Color', 'droplet'], ['crop', 'Crop', 'crop']];
        $('#p-main').insertAdjacentHTML('beforeend', `<div class="lac ped phed" id="p-ed" role="group" aria-label="Edit"><div class="pedh2"><button class="bt" type="button" data-pedx>Cancel</button><b>Edit</b><button class="bt pri" type="button" data-peddone>Done</button></div>
          <div class="pedb">${body}</div>
          <div class="pedtabs2">${tabs.map(([k, n, i]) => `<button type="button" class="${t === k ? 'on' : ''}" data-pedtab="${k}">${ic(i)}<span>${n}</span></button>`).join('')}<i class="pedsep"></i><button type="button" data-pauto>${ic('wand-sparkles')}<span>Auto</span></button><button type="button" data-prevert${Object.keys(P.ed).length ? '' : ' disabled'}>${ic('rotate-ccw')}<span>Revert</span></button></div></div>`);
        lAC.bind($('#p-ed'), () => { P.edit = false; photosBar(); }); return; }
      $('#p-main').insertAdjacentHTML('beforeend', `<div class="lac ped" id="p-ed" role="group" aria-label="Edit"><div class="lach"><b class="lacmode">${ic('sliders-horizontal')}Edit</b>${seg([['looks', 'Looks'], ['light', 'Light'], ['colour', 'Color'], ['crop', 'Crop']], t, 'data-pedtab', 'Tools')}<i class="sp"></i><button class="bt sm" type="button" data-pauto title="Let Photos adjust it">${ic('wand-sparkles')}Auto</button></div>
        <div class="pedb">${body}</div><div class="lacft"><button class="bt" type="button" data-prevert${Object.keys(P.ed).length ? '' : ' disabled'}>Revert to original</button><span class="sp"></span><button class="bt" type="button" data-pedx>Cancel</button><button class="bt key" type="button" data-peddone>Done</button></div></div>`);
      lAC.bind($('#p-ed'), () => { P.edit = false; photosBar(); }); requestAnimationFrame(segs); }
  }
  function pCorner() { let c = $('#p-corner'); const p = PHOTOS[P.viewer]; if (!c) { $('#p-main').insertAdjacentHTML('beforeend', '<div class="flo lcorner" id="p-corner"></div>'); c = $('#p-corner'); }
    c.hidden = P.viewer == null || P.edit; if (c.hidden) return; const fl = p.fav ? 'Remove from Favorites' : 'Add to Favorites';
    c.innerHTML = `<button class="ib" type="button" data-share aria-label="Share" title="Share">${ic('share-2')}</button><button class="ib${p.fav ? ' faved on' : ''}" type="button" data-pfav aria-pressed="${p.fav}" aria-label="${fl}" title="${fl}">${ic('heart')}</button><button class="ib${P.info ? ' on' : ''}" type="button" data-pinfo aria-pressed="${!!P.info}" aria-label="Information" title="Information">${ic('info')}</button><button class="bt pri" type="button" data-pedit>${ic('pencil')}<span class="wide">Edit</span></button><button class="ib" type="button" data-pmore aria-label="More" title="More" aria-haspopup="menu">${ic('ellipsis')}</button>`;   /* the SunoUI order: Share, the on/off states, the action, then ··· */ }
  /* Information is the one SunoUI details pane: closed until you ask, gone when the photo closes (#17) */
  function pDet() { const d = $('#p-det'), p = PHOTOS[P.viewer]; if (!lDPShow(d, { open: P.info && !P.edit, subject: P.viewer != null })) { d.innerHTML = ''; return; }
    d.innerHTML = lDP({ title: 'Information', close: 'data-pinfo', body: `<p class="pdockt">${esc(p.t)}</p>${lDP.kv([['Taken', `${esc(DAYSUB[p.day])}, ${esc(p.time)}`], ['Place', esc(p.place)], ['Camera', p.wall ? 'Made in Canvas' : 'Suno phone · 24 MP'], ['Stored', 'This computer'], ['Backup', '<i class="pbk"></i>Suno Connect'], ...(P.edits[p.i] ? [['Edits', 'Yes · original kept']] : [])])}` }); }
  function renderPhotos() {
    const row = x => `<button class="si${P.view === x[0] ? ' on' : ''}" type="button" data-pview="${x[0]}">${ic(x[2])}<span class="lab">${x[1]}</span>${x[0] === 'library' ? lCount(PHOTOS.filter(p => !p.del).length) : ''}</button>`;
    $('#p-rail').innerHTML = `<div class="scr"><div class="sh">Library</div>${PNAV.slice(0, 4).map(row).join('')}<div class="sh">Albums<button class="ib" type="button" data-lmenu data-pnewalbum aria-label="New album" title="New album">${ic('plus')}</button></div>${PNAV.slice(5).map(row).join('')}</div>
      <button class="tstatus" type="button" title="Photos from this computer and your phone stay in step"><i class="stat"></i><span class="tx">Synced with Suno Connect</span></button>`;
    photosBody(); photosBar();
  }

  /* Filer and Photos build their title bars in the page; the button joins them once */
  ['w-filer', 'w-photos'].forEach(id => { const w = $('#' + id); w.classList.toggle('lsideoff', !lSideOn(w)); w.querySelector('.tbar').insertAdjacentHTML('beforeend', lSideBtn(w)); });