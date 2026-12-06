/* EduVerse — mock paper and its mark scheme, side by side.
   Any list row that has a data-pair="paper.pdf|markscheme.pdf" button opens this viewer.
   Wide screens: paper on the left, mark scheme on the right. Phones and narrow windows: one at a time with a switch. */
(function () {
  'use strict';
  var root = null, S = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function url(p) { return (window.EV && EV.pdfView) ? EV.pdfView(p) : p; }
  var CSS = '#pvRoot{position:fixed;inset:0;z-index:9999;background:#0b0f16;display:flex;flex-direction:column;color:#f3efe3;font-family:inherit}' +
    '#pvRoot[hidden]{display:none}' +
    '.pvBar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.12);background:#101827}' +
    '.pvBar b{flex:1;min-width:140px;font-size:.95rem;line-height:1.2}' +
    '.pvBar button,.pvBar a{font:inherit;font-size:.82rem;padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:transparent;color:inherit;cursor:pointer;text-decoration:none}' +
    '.pvBar button.on{background:#f0b429;color:#10151f;border-color:#f0b429;font-weight:700}' +
    '.pvBody{flex:1;display:flex;min-height:0}' +
    '.pvPane{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}' +
    '.pvPane+.pvPane{border-left:2px solid #f0b429}' +
    '.pvPane h4{margin:0;padding:5px 10px;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;background:#17233a;color:#f0b429}' +
    '.pvPane iframe{flex:1;border:0;width:100%;background:#2a2d33}' +
    '#pvRoot[data-mode="paper"] .pvPane.ms,#pvRoot[data-mode="ms"] .pvPane.qp{display:none}' +
    '#pvRoot[data-mode="stack"] .pvBody{flex-direction:column}#pvRoot[data-mode="stack"] .pvPane+.pvPane{border-left:0;border-top:2px solid #f0b429}';
  function build() {
    if (root) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    root = document.createElement('div'); root.id = 'pvRoot'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Paper and mark scheme');
    root.innerHTML = '<div class="pvBar"><b id="pvTitle"></b>' +
      '<button type="button" data-m="side">Side by side</button><button type="button" data-m="stack">Stacked</button><button type="button" data-m="paper">Paper</button><button type="button" data-m="ms">Mark scheme</button>' +
      '<a id="pvA" target="_blank" rel="noopener">Open paper</a><a id="pvB" target="_blank" rel="noopener">Open mark scheme</a><button type="button" id="pvX">Close</button></div>' +
      '<div class="pvBody"><div class="pvPane qp"><h4>Question paper</h4><div style="display:flex;flex:1;min-height:0" id="pvQ"></div></div><div class="pvPane ms"><h4>Mark scheme</h4><div style="display:flex;flex:1;min-height:0" id="pvM"></div></div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) {
      var m = e.target.closest('[data-m]'); if (m) setMode(m.dataset.m);
      if (e.target.id === 'pvX') close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root && !root.hidden) close(); });
  }
  function setMode(m) {
    root.dataset.mode = m;
    [].forEach.call(root.querySelectorAll('.pvBar [data-m]'), function (b) { b.classList.toggle('on', b.dataset.m === m); });
  }
  function frame(host, src, title) { host.innerHTML = '<iframe title="' + esc(title) + '" src="' + esc(src) + '#view=FitH&navpanes=0" style="flex:1;border:0;width:100%;background:#2a2d33"></iframe>'; }
  function open(paper, ms, title) {
    build(); S = { paper: paper, ms: ms };
    root.querySelector('#pvTitle').textContent = title || 'Mock paper';
    var a = root.querySelector('#pvA'), b = root.querySelector('#pvB'); a.href = url(paper); b.href = url(ms);
    frame(root.querySelector('#pvQ'), url(paper), 'Question paper'); frame(root.querySelector('#pvM'), url(ms), 'Mark scheme');
    var narrow = window.matchMedia('(max-width:900px)').matches;
    setMode(narrow ? 'paper' : 'side');
    root.hidden = false; document.body.style.overflow = 'hidden';
  }
  function close() { if (!root) return; root.hidden = true; document.body.style.overflow = ''; root.querySelector('#pvQ').innerHTML = ''; root.querySelector('#pvM').innerHTML = ''; }
  window.EV = window.EV || {}; EV.openPair = open; EV.closePair = close;
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-pair]'); if (!t) return; e.preventDefault();
    var p = t.dataset.pair.split('|'); open(p[0], p[1], t.dataset.pt);
  });
})();
