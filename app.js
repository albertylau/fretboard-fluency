(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var STRINGS = 6, STRING_GAP = 56, ROW_H = 80, PAD_X = 36, PAD_Y = 18, RADIUS = 19;
  var STORAGE_KEY = 'fretboard-fluency.modes.v1';
  var ALL_KEY = 'fretboard-fluency.allInstances.v1';
  var MARKED_KEY = 'fretboard-fluency.marked.v1';
  var ORIENT_KEY = 'fretboard-fluency.orientation.v1';
  var COLLAPSED_KEY = 'fretboard-fluency.collapsed.v1';

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    mode: $('mode'), degree: $('degree'), board: $('board'), feedback: $('feedback'),
    next: $('next'), modes: $('modes'), sound: $('sound'),
    sCorrect: $('s-correct'), sTotal: $('s-total'), sStreak: $('s-streak'),
    sBest: $('s-best'), sAcc: $('s-acc'), sTime: $('s-time'), reset: $('reset'),
    all: $('all'), none: $('none'), allInst: $('all-instances'), marked: $('marked'), orient: $('orient'), review: $('review'), prev: $('prev'),
  };

  // ---------- data helpers ----------
  function modeKey(f, m) { return f.id + ':' + m.id; }

  var allModes = [];
  window.FAMILIES.forEach(function (f) {
    f.modes.forEach(function (m) { allModes.push({ key: modeKey(f, m), family: f, mode: m }); });
  });

  function loadSelected() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) {
        var valid = saved.filter(function (k) { return allModes.some(function (a) { return a.key === k; }); });
        if (valid.length) return new Set(valid);
      }
    } catch (e) { /* storage unavailable */ }
    // Default: Ionian only.
    return new Set(allModes.filter(function (a) { return a.mode.id === 'ionian'; }).map(function (a) { return a.key; }));
  }
  function saveSelected() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(selected))); } catch (e) { /* ignore */ }
  }

  var selected = loadSelected();

  function buildDots(family, pattern, mode) {
    var n = family.size, dots = [];
    pattern.rows.forEach(function (row, r) {
      for (var s = 0; s < row.length; s++) {
        var ch = row[s];
        if (ch === '.' || ch === ' ') continue;
        var p = parseInt(ch, 10) - 1;
        var idx = (((p - mode.rotation) % n) + n) % n;
        dots.push({
          row: r, string: s, idx: idx, label: mode.degrees[idx],
          midi: window.TUNING[s] + pattern.startFret + r,
        });
      }
    });
    return dots;
  }

  function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ---------- question generation ----------
  var q = null, lastSig = '';

  function newQuestion() {
    var pool = allModes.filter(function (a) { return selected.has(a.key); });
    if (!pool.length) return null;
    for (var tries = 0; tries < 50; tries++) {
      var pick = rand(pool);
      var pattern = rand(pick.family.patterns);
      var dots = buildDots(pick.family, pattern, pick.mode);
      // Which degree is marked in blue: the chosen one (tonic if the mode is too short), or random.
      var present = Array.from(new Set(dots.map(function (d) { return d.idx; })));
      var refIdx = el.marked.value === 'random' ? rand(present) : parseInt(el.marked.value, 10);
      if (refIdx >= pick.family.size) refIdx = 0;
      var markeds = dots.filter(function (d) { return d.idx === refIdx; });
      var targets = present.filter(function (i) { return i !== refIdx; });
      if (!markeds.length || !targets.length) continue;
      var target = rand(targets);
      var marked = rand(markeds);
      var sig = pick.key + '|' + pattern.id + '|' + target + '|' + marked.row + ',' + marked.string;
      if (sig === lastSig && tries < 49) continue;
      lastSig = sig;
      var needed = dots.filter(function (d) { return d.idx === target; }).length;
      return {
        all: el.allInst.checked, needed: needed, found: new Set(),
        family: pick.family, mode: pick.mode, pattern: pattern, dots: dots,
        marked: marked, target: target, targetLabel: pick.mode.degrees[target],
        answered: false, start: performance.now(), nodes: [],
      };
    }
    return null;
  }

  // ---------- review mode: step through every pattern of the selected modes ----------
  function reviewStep(dir) {
    var items = [];
    allModes.forEach(function (a) {
      if (selected.has(a.key)) a.family.patterns.forEach(function (p) { items.push({ pick: a, pattern: p }); });
    });
    if (!items.length) return null;
    var cur = -1;
    if (q) items.forEach(function (it, i) {
      if (it.pick.family === q.family && it.pick.mode === q.mode && it.pattern === q.pattern) cur = i;
    });
    var i = cur < 0 ? 0 : (cur + dir + items.length) % items.length;
    var it = items[i], dots = buildDots(it.pick.family, it.pattern, it.pick.mode);
    return {
      review: true, family: it.pick.family, mode: it.pick.mode, pattern: it.pattern, dots: dots,
      marked: dots.filter(function (d) { return d.idx === 0; })[0] || dots[0], target: -1,
      targetLabel: '', answered: true, found: new Set(), needed: 0, nodes: [],
      all: false, start: performance.now(),
    };
  }

  // ---------- rendering ----------
  function svg(tag, attrs, parent) {
    var n = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function renderBoard() {
    var rows = q.pattern.rows.length;
    // Horizontal: frets run left to right (lowest fret at the left), strings run
    // horizontally with the lowest string at the bottom. Vertical: the board as in the
    // sketches, strings running down, lowest string at the left, lowest fret at the top.
    var horiz = el.orient.value !== 'vertical';
    var fretLen = ROW_H * rows, strLen = STRING_GAP * (STRINGS - 1);
    var w = horiz ? PAD_Y * 2 + fretLen : PAD_X * 2 + strLen;
    var h = horiz ? PAD_X * 2 + strLen : PAD_Y * 2 + fretLen;
    // Position along the fret axis (u) and the string axis (v) -> x, y.
    function at(u, v) {
      return horiz ? { x: PAD_Y + u, y: PAD_X + strLen - v } : { x: PAD_X + v, y: PAD_Y + u };
    }
    el.board.setAttribute('class', horiz ? '' : 'vertical');
    el.board.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    el.board.innerHTML = '';

    var grid = svg('g', { 'class': 'grid' }, el.board);
    for (var s = 0; s < STRINGS; s++) {
      var a1 = at(0, s * STRING_GAP), a2 = at(fretLen, s * STRING_GAP);
      svg('line', { x1: a1.x, y1: a1.y, x2: a2.x, y2: a2.y }, grid);
    }
    for (var r = 0; r <= rows; r++) {
      var b1 = at(r * ROW_H, 0), b2 = at(r * ROW_H, strLen);
      svg('line', { x1: b1.x, y1: b1.y, x2: b2.x, y2: b2.y }, grid);
    }

    q.nodes = q.dots.map(function (d) {
      var c = at(d.row * ROW_H + ROW_H / 2, d.string * STRING_GAP);
      var cx = c.x, cy = c.y;
      var isMarked = q.review ? d.idx === 0 : d === q.marked;
      var g = svg('g', {
        'class': 'dot' + (isMarked ? ' marked' : '') + (isMarked && !q.review && q.marked.idx !== 0 ? ' show' : ''),
        tabindex: '0', role: 'button',
        'aria-label': isMarked ? (d.idx === 0 ? 'Tonic' : 'Marked ' + d.label) + ', string ' + (d.string + 1) + ', row ' + (d.row + 1)
                             : 'String ' + (d.string + 1) + ', row ' + (d.row + 1),
      }, el.board);
      svg('circle', { cx: cx, cy: cy, r: RADIUS }, g);
      var t = svg('text', { x: cx, y: cy, 'class': 'lbl' + (d.label.length > 2 ? ' long' : '') }, g);
      t.textContent = d.label;
      g.addEventListener('click', function () { answer(d); });
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); e.stopPropagation(); answer(d);
        }
      });
      return g;
    });
  }

  function renderQuestion() {
    el.prev.hidden = !q.review;
    el.mode.textContent = q.mode.name;
    if (q.review) {
      el.degree.textContent = 'Pattern ' + q.pattern.id;
      el.feedback.textContent = 'Review: the blue dots are the tonic. Click a dot to hear it.';
      el.feedback.className = 'feedback';
      el.next.disabled = false;
      renderBoard();
      q.nodes.forEach(function (n) { n.classList.add('revealed'); });
      return;
    }
    el.degree.textContent = q.targetLabel;
    var what = q.all && q.needed > 1 ? 'every ' + q.targetLabel + ' (' + q.needed + ')' : 'the ' + q.targetLabel;
    el.feedback.textContent = 'Click ' + what + ' — the blue dot is the ' +
      (q.marked.idx === 0 ? 'tonic (1)' : q.marked.label) + '.';
    el.feedback.className = 'feedback';
    el.next.disabled = true;
    renderBoard();
  }

  // ---------- answering ----------
  var advanceTimer = null;
  var stats = { correct: 0, total: 0, streak: 0, best: 0, timeSum: 0 };

  function answer(d) {
    if (q && q.review) { play(d.midi); return; }
    if (!q || q.answered || q.found.has(d)) return;
    var ok = d.idx === q.target;
    play(d.midi);
    if (ok && q.all && q.needed > 1) {
      q.found.add(d);
      q.nodes[q.dots.indexOf(d)].classList.add('revealed', 'correct');
      if (q.found.size < q.needed) {
        el.feedback.textContent = 'Found ' + q.found.size + ' of ' + q.needed + ' — keep going.';
        el.feedback.className = 'feedback';
        return;
      }
    }
    q.answered = true;
    var elapsed = (performance.now() - q.start) / 1000;

    stats.total++;
    if (ok) {
      stats.correct++; stats.streak++; stats.timeSum += elapsed;
      stats.best = Math.max(stats.best, stats.streak);
    } else {
      stats.streak = 0;
    }

    q.nodes.forEach(function (n, i) {
      n.classList.add('revealed');
      if (q.dots[i].idx === q.target) n.classList.add('correct');
    });
    if (!ok) { q.wrong = d; q.nodes[q.dots.indexOf(d)].classList.add('wrong'); }

    if (ok) {
      el.feedback.textContent = 'Correct! (' + elapsed.toFixed(1) + 's)';
      el.feedback.className = 'feedback good';
    } else {
      el.feedback.textContent = 'That was ' + d.label + '. The ' + q.targetLabel + ' is shown in green.';
      el.feedback.className = 'feedback bad';
    }
    el.next.disabled = false;
    updateStats();
    if (ok) {
      clearTimeout(advanceTimer);
      advanceTimer = setTimeout(next, 1100);
    } else {
      el.next.focus();
    }
  }

  function next() {
    clearTimeout(advanceTimer);
    q = el.review.checked ? reviewStep(1) : newQuestion();
    if (q) renderQuestion(); else showEmpty();
  }

  function prev() {
    if (!q || !q.review) return;
    q = reviewStep(-1);
    if (q) renderQuestion(); else showEmpty();
  }

  function showEmpty() {
    q = null;
    el.mode.textContent = 'No modes selected';
    el.degree.textContent = '';
    el.prev.hidden = true;
    el.board.innerHTML = '';
    el.feedback.textContent = 'Select at least one mode to play.';
    el.feedback.className = 'feedback';
    el.next.disabled = true;
  }

  function updateStats() {
    el.sCorrect.textContent = stats.correct;
    el.sTotal.textContent = stats.total;
    el.sStreak.textContent = stats.streak;
    el.sBest.textContent = stats.best;
    el.sAcc.textContent = stats.total ? Math.round(100 * stats.correct / stats.total) + '%' : '–';
    el.sTime.textContent = stats.correct ? (stats.timeSum / stats.correct).toFixed(1) + 's' : '–';
  }

  // ---------- sound (simple plucked tone) ----------
  var audio = null;
  function play(midi) {
    if (!el.sound.checked) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var t = audio.currentTime;
      var osc = audio.createOscillator(), gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(gain); gain.connect(audio.destination);
      osc.start(t); osc.stop(t + 1);
    } catch (e) { /* audio unavailable */ }
  }

  // ---------- mode selection UI ----------
  function renderModeList() {
    el.modes.innerHTML = '';
    var collapsed = {};
    try { collapsed = JSON.parse(localStorage.getItem(COLLAPSED_KEY)) || {}; } catch (e) { /* ignore */ }
    var fieldsets = {};
    window.FAMILIES.forEach(function (f) {
      var heading = f.group || f.name;
      var fs = fieldsets[heading];
      if (!fs) {
        fs = fieldsets[heading] = document.createElement('details');
        fs.open = !collapsed[heading];
        var lg = document.createElement('summary');
        lg.textContent = heading;
        fs.appendChild(lg);
        fs.addEventListener('toggle', function () {
          if (fs.open) delete collapsed[heading]; else collapsed[heading] = 1;
          try { localStorage.setItem(COLLAPSED_KEY, JSON.stringify(collapsed)); } catch (e) { /* ignore */ }
        });
        el.modes.appendChild(fs);
      }
      f.modes.forEach(function (m) {
        var key = modeKey(f, m);
        var label = document.createElement('label');
        var cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = selected.has(key); cb.dataset.key = key;
        cb.addEventListener('change', onModeToggle);
        label.appendChild(cb);
        label.appendChild(document.createTextNode(' ' + m.name));
        var sub = document.createElement('span');
        sub.className = 'sub';
        sub.textContent = m.degrees.join(' ');
        label.appendChild(sub);
        fs.appendChild(label);
      });
    });
  }

  function onModeToggle(e) {
    var key = e.target.dataset.key;
    if (e.target.checked) selected.add(key); else selected.delete(key);
    saveSelected();
    refreshQuestion();
  }

  // Start a new question if the current one is gone or its mode was deselected.
  function refreshQuestion() {
    if (!q || !selected.has(modeKey(q.family, q.mode))) next();
  }

  function setAll(on) {
    selected = on ? new Set(allModes.map(function (a) { return a.key; })) : new Set();
    saveSelected(); renderModeList();
    refreshQuestion();
  }

  try { var sa = localStorage.getItem(ALL_KEY); el.allInst.checked = sa === null ? true : sa === '1'; } catch (e) { /* ignore */ }
  el.allInst.addEventListener('change', function () {
    try { localStorage.setItem(ALL_KEY, el.allInst.checked ? '1' : '0'); } catch (e) { /* ignore */ }
    next();
  });
  try { var sm = localStorage.getItem(MARKED_KEY); if (sm) el.marked.value = sm; } catch (e) { /* ignore */ }
  if (!el.marked.value) el.marked.value = '0';
  el.marked.addEventListener('change', function () {
    try { localStorage.setItem(MARKED_KEY, el.marked.value); } catch (e) { /* ignore */ }
    next();
  });
  // Redraw the current board (e.g. after an orientation change), keeping its progress.
  function redraw() {
    if (!q) return;
    renderBoard();
    q.nodes.forEach(function (n, i) {
      var d = q.dots[i];
      if (q.answered) {
        n.classList.add('revealed');
        if (d.idx === q.target) n.classList.add('correct');
      } else if (q.found.has(d)) {
        n.classList.add('revealed', 'correct');
      }
    });
    if (q.wrong) q.nodes[q.dots.indexOf(q.wrong)].classList.add('wrong');
  }
  try { var so = localStorage.getItem(ORIENT_KEY); if (so === 'vertical') el.orient.value = so; } catch (e) { /* ignore */ }
  el.orient.addEventListener('change', function () {
    try { localStorage.setItem(ORIENT_KEY, el.orient.value); } catch (e) { /* ignore */ }
    redraw();
  });
  el.all.addEventListener('click', function () { setAll(true); });
  el.none.addEventListener('click', function () { setAll(false); });
  el.next.addEventListener('click', next);
  el.prev.addEventListener('click', prev);
  el.review.addEventListener('change', function () {
    if (q && el.review.checked) { var keep = q; q = reviewStep(0); if (!q) q = keep; }
    else if (q) q = null;
    clearTimeout(advanceTimer);
    if (q && el.review.checked) renderQuestion(); else next();
  });
  el.reset.addEventListener('click', function () {
    stats = { correct: 0, total: 0, streak: 0, best: 0, timeSum: 0 };
    updateStats();
  });
  document.addEventListener('keydown', function (e) {
    if (q && q.review && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      var t = e.target && e.target.tagName;
      if (t !== 'SELECT' && t !== 'INPUT') { e.preventDefault(); if (e.key === 'ArrowLeft') prev(); else next(); }
    }
    if ((e.key === 'Enter' || e.key === ' ') && q && q.answered) {
      var tag = e.target && e.target.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT') return;
      e.preventDefault(); next();
    }
  });

  // ---------- go ----------
  renderModeList();
  updateStats();
  next();
})();
