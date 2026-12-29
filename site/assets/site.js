// Mobile navigation and the survey map. The page reads completely without this script.
// Mobile: legend starts folded so the map leads.
if (window.matchMedia('(max-width: 760px)').matches) { var lg = document.getElementById('legend'); if (lg) lg.open = false; }
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var host = document.getElementById('map');
  if (!host) return;

  // Commit counts as counted on 14 December 2026 (same figures as the statistics table).
  // x/y place each feature inside its month band on a 1000 x 600 sheet; they are layout, not data.
  var F = [
    { id: 'hegomonica', name: 'Hegomonica', c: 3274, x: 145, y: 280, px: 215, py: 140, kind: 'hill' },
    { id: 'dominion', name: 'Dominion of Hegemons', c: 153, x: 430, y: 185, px: 200, py: 410, kind: 'hill' },
    { id: 'closing-bell', name: 'Closing Bell', c: 94, x: 545, y: 375, px: 420, py: 560, kind: 'hill', paused: true },
    { id: 'kul-fermani', name: 'Kül Fermanı', c: 5, x: 400, y: 505, px: 490, py: 380, kind: 'hill', paused: true },
    { id: 'lon-bot', name: 'League of Nations Bot', c: 15, x: 640, y: 82, px: 85, py: 545, kind: 'lake' },
    { id: 'morningfall', name: 'Morningfall', c: 35, x: 725, y: 410, px: 380, py: 760, kind: 'hill' },
    { id: 'atlas', name: 'Turquastra Atlas', c: 13, x: 770, y: 205, px: 165, py: 720, kind: 'lake' },
    { id: 'world-data', name: 'Turquastra World Data', c: 12, x: 930, y: 330, px: 310, py: 930, kind: 'lake' },
    { id: 'indesign-mcp', name: 'InDesign MCP', c: 21, x: 895, y: 525, px: 520, py: 900, kind: 'lake' }
  ];
  var BANDS = [[0, 300, 'Oct 2026'], [300, 680, 'Nov 2026'], [680, 1000, 'Dec 2026']];
  var RIVER = [[318, 0], [292, 70], [322, 150], [296, 235], [262, 320], [298, 400], [318, 480], [286, 560], [292, 600]];
  var NS = 'http://www.w3.org/2000/svg';
  var COLS = 'ABCDEF';

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function fmt(n) { return n.toLocaleString('en-US'); }
  function ref(f) { return COLS[Math.min(5, Math.floor(f.x / (1000 / 6)))] + (Math.min(3, Math.floor(f.y / 150)) + 1); }
  // Smooth closed or open curve through points (Catmull-Rom as cubic Bezier).
  function curve(pts, closed) {
    var n = pts.length, d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (!closed) { if (i === 0) p0 = p1; if (i + 2 >= n) p3 = p2; }
      d += 'C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
        (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' +
        p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d + (closed ? 'Z' : '');
  }

  function draw() {
    var portrait = window.matchMedia('(max-width: 760px)').matches;
    var W = portrait ? 600 : 1000, H = portrait ? 1000 : 600;
    // Portrait swaps the axes so the sheet reads top to bottom on a phone.
    function P(x, y) { return portrait ? [y, x] : [x, y]; }

    host.textContent = '';
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': portrait ? 'portrait' : '' }, host);
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && !host.dataset.drawn) svg.classList.add('draw');
    host.dataset.drawn = '1';

    BANDS.forEach(function (b, i) {
      var a = P(b[0], 0), z = P(b[1], 600);
      el('rect', { x: Math.min(a[0], z[0]), y: Math.min(a[1], z[1]), width: Math.abs(z[0] - a[0]), height: Math.abs(z[1] - a[1]), 'class': 'm-band' + (i % 2 ? ' alt' : '') }, svg);
      var lab = portrait ? el('text', { x: 590, y: (b[0] + b[1]) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 590 ' + (b[0] + b[1]) / 2 + ')', 'class': 'm-month' }, svg)
        : el('text', { x: b[0] + 14, y: 586, 'class': 'm-month' }, svg);
      lab.textContent = b[2];
    });
    for (var c = 1; c < 6; c++) { var g1 = P(c * 1000 / 6, 0), g2 = P(c * 1000 / 6, 600); el('line', { x1: g1[0], y1: g1[1], x2: g2[0], y2: g2[1], 'class': 'm-grid' }, svg); }
    for (var r = 1; r < 4; r++) { var h1 = P(0, r * 150), h2 = P(1000, r * 150); el('line', { x1: h1[0], y1: h1[1], x2: h2[0], y2: h2[1], 'class': 'm-grid' }, svg); }
    for (c = 0; c < 6; c++) { var gl = el('text', portrait ? { x: 8, y: c * 1000 / 6 + 44 } : { x: c * 1000 / 6 + 10, y: 22 }, svg); gl.setAttribute('class', 'm-gridlabel'); gl.textContent = COLS[c]; }
    for (r = 0; r < 4; r++) { var rl = el('text', portrait ? { x: r * 150 + 14, y: 22 } : { x: 8, y: r * 150 + 46 }, svg); rl.setAttribute('class', 'm-gridlabel'); rl.textContent = String(r + 1); }

    var rpts = RIVER.map(function (p) { return P(p[0], p[1]); });
    var rd = curve(rpts, false);
    el('path', { d: rd, 'class': 'm-river-edge' }, svg);
    var river = el('path', { d: rd, 'class': 'm-river', id: 'river' }, svg);
    var len = river.getTotalLength();
    for (var k = 0; k < 6; k++) {
      var s = len * (0.36 + k * 0.1), p = river.getPointAtLength(s), q = river.getPointAtLength(s + 2);
      var dx = q.x - p.x, dy = q.y - p.y, m = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / m * 10, ny = dx / m * 10;
      el('line', { x1: p.x - nx, y1: p.y - ny, x2: p.x + nx, y2: p.y + ny, 'class': 'm-ford' }, svg);
    }
    var rt = el('text', { 'class': 'm-river-label', dy: -12 }, svg);
    var tp = el('textPath', { href: '#river', startOffset: portrait ? '30%' : '56%' }, rt);
    tp.textContent = 'Upstream · 6 selected pull requests';

    F.forEach(function (f, fi) {
      var rings = Math.max(2, Math.round(Math.log10(f.c) * 3.4));
      var lake = f.kind === 'lake';
      var a = document.createElementNS(NS, 'a');
      a.setAttribute('href', '#' + f.id);
      a.setAttribute('class', 'm-feature ' + (lake ? 'm-lake' : 'm-hill') + (f.paused ? ' dashed' : ''));
      a.setAttribute('aria-label', f.name + ', grid ' + ref(f) + ', ' + fmt(f.c) + ' commits' + (f.paused ? ', paused or on hold' : '') + '. Go to its section.');
      svg.appendChild(a);
      var ctr = portrait ? [f.px, f.py] : [f.x, f.y], seed = fi * 1.7, outer = 0;
      for (var i = rings; i >= 1; i--) {
        var rad = 9 + i * 10, pts = [];
        outer = Math.max(outer, rad);
        for (var t = 0; t < 18; t++) {
          var th = t / 18 * Math.PI * 2;
          var w = 1 + 0.07 * Math.sin(3 * th + seed) + 0.045 * Math.sin(5 * th + 2 * seed) * (i / rings);
          var rx = rad * w * (lake ? 1.35 : 1), ry = rad * w * (lake ? 0.78 : 0.9);
          var pt = [ctr[0] + Math.cos(th) * rx, ctr[1] + Math.sin(th) * ry];
          pts.push(pt);
        }
        var cls = 'm-ring' + (lake && i === rings ? ' shore' : '') + (!lake && i % 5 === 0 ? ' index' : '');
        var path = el('path', { d: curve(pts, true), 'class': cls }, a);
        path.style.transformBox = 'fill-box';
        path.style.transformOrigin = 'center';
        path.style.animationDelay = (fi * 90 + (rings - i) * 45) + 'ms';
      }
      el('circle', { cx: ctr[0], cy: ctr[1], r: outer + 6, 'class': 'hit' }, a);
      if (!lake) el('path', { d: 'M' + (ctr[0] - 7) + ',' + (ctr[1] + 6) + 'l7,-12l7,12z', 'class': 'm-tri' }, a);
      else el('circle', { cx: ctr[0], cy: ctr[1], r: 3.5, 'class': 'm-tri' }, a);
      var spot = el('text', { x: ctr[0] + 12, y: ctr[1] + 6, 'class': 'm-spot' }, a);
      spot.textContent = fmt(f.c);
      var top = ctr[1] - (lake ? outer * 0.78 : outer * 0.9) - 10;
      var label = el('text', { x: ctr[0], y: Math.max(top, 40), 'text-anchor': 'middle', 'class': 'm-label' }, a);
      label.textContent = f.name;
      // Keep every label inside the neatline.
      var wdt = label.getComputedTextLength(), cx = Math.min(Math.max(ctr[0], wdt / 2 + 34), W - wdt / 2 - 12);
      label.setAttribute('x', cx.toFixed(1));
    });
  }

  draw();
  var lastPortrait = window.matchMedia('(max-width: 760px)').matches, timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var now = window.matchMedia('(max-width: 760px)').matches;
      if (now !== lastPortrait) { lastPortrait = now; draw(); }
    }, 150);
  });
})();
