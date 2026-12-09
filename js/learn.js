/* ============================================================
   learn.js — the Learn tab's widgets for the plant topics: nothing here is only read.

   The generic ones — finder, table, photo — are the shared js/widgets.js. What this
   file adds is the plant's own:
     video        one of Dr Mompel's lesson videos, with its poster, played on demand
     germinate    four tubes of seeds: say what each lacks, then see what germinated
     equation     the word equation, and the balanced one behind it
     limitgraph   limiting factors: plot the curves, then work out which factor limits the rate
     watch        a film on YouTube, loaded only when pressed
     pondweed     the rate practical, judged on whether the data is any good
     starchtest   the starch test, step by step, with the reason for each step
     indicator    hydrogencarbonate indicator: what goes in the tube decides its colour
     potometer    the potometer practical: set the shoot's conditions, time it, read the bubble, record, graph
     sourcesink   the same plant in two seasons, every part labelled source or sink
     auxin        move the light and watch the auxin, then the shoot, move
     diagram      the lab's own labelled drawings, part by part (the half-flower)
     pollentube   pollination to fruit: the tube, fertilisation, seeds (with an IB layer)
     adapt        two plants built for hard places, feature by feature
     labelphoto   a real photograph, labelled the way a drawing is
     curio        "Did you know?": one strange true thing, beyond the syllabus
     stagephoto   a station photograph that stands in the plant's column
   Also exported for the questions: svgFor (the drawings), so a hotspot can use one.
   ============================================================ */
(function (global) {
  'use strict';
  var W = global.Widgets;
  var h = W.h, esc = W.esc, mk = W.mk, head = W.head;
  var markCap = W.cap;     /* a picture's caption: its key words marked afresh (Terms.caption, 9 Dec 2026) */

  /* ---------- video: a lesson clip, on demand ---------- */
  function video(spec) {
    var f = h('figure', 'media media--video');
    var v = document.createElement('video');
    v.className = 'media__el';
    v.src = 'assets/video/' + spec.src + '.mp4';
    v.poster = 'assets/video/' + spec.src + '.jpg';
    v.controls = true; v.playsInline = true; v.preload = 'none';
    var wh = (global.PHOTO_SIZE || {})['video/' + spec.src + '.jpg'];
    if (wh) { v.width = wh[0]; v.height = wh[1]; }
    v.setAttribute('aria-label', spec.kind || 'Video');
    f.appendChild(v);
    f.appendChild(h('figcaption', 'media__cap', '<span class="kindtag">' + esc(spec.kind || 'Video') + '</span> ' + markCap(spec.cap || '') +
      (spec.credit ? (spec.url ? ' <a class="media__credit" href="' + esc(spec.url) + '" target="_blank" rel="noopener">' + esc(spec.credit) + '</a>' : ' <span class="media__credit">' + esc(spec.credit) + '</span>') : '')));
    return f;
  }

  /* ---------- germinate: four tubes ---------- */
  var TUBES = [
    { name: 'Tube A', has: ['water', 'oxygen', 'warm'], lacks: null, result: 'Germinated', why: 'It had all three: moist cotton wool, air, and the bench at 20 °C.' },
    { name: 'Tube B', has: ['oxygen', 'warm'], lacks: 'water', result: 'Nothing', why: 'Dry cotton wool. Without water the seed coat stays hard and the enzymes inside cannot work.' },
    { name: 'Tube C', has: ['water', 'warm'], lacks: 'oxygen', result: 'Nothing', why: 'The seeds were under boiled water with oil on top: no oxygen, so no aerobic respiration to release the energy for growth.' },
    { name: 'Tube D', has: ['water', 'oxygen'], lacks: 'warm', result: 'Nothing', why: 'In a fridge at 4 °C the enzyme-controlled reactions of germination are far too slow.' }
  ];
  var ICON = { water: '💧 water', oxygen: '🫧 oxygen', warm: '🌡 warm' };
  /* the seeds in a tube: three broad beans on a pad of cotton wool, each with a seedling folded to nothing inside it —
     a cream radicle to grow down and a green hooked shoot with two seed leaves to grow up */
  function tubeSvg() {
    var seed = function (x, y, k) {
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="sprout" transform="scale(0)">' +
        '<path d="M0 1.6 C' + (-1.2 * k) + ' 4.5 ' + (-3 * k) + ' 6.5 ' + (-2.2 * k) + ' 10" fill="none" stroke="#EFE3C4" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M0 -1.6 C0 -7 ' + (-2.4 * k) + ' -11 ' + (1.2 * k) + ' -15.5" fill="none" stroke="#5DBF6E" stroke-width="1.7" stroke-linecap="round"/>' +
        '<ellipse cx="' + (-1.2 * k) + '" cy="-15.6" rx="2.6" ry="1.4" transform="rotate(' + (-32 * k) + ' ' + (-1.2 * k) + ' -15.6)" fill="#8FD48A" stroke="#3F9A55" stroke-width=".6"/>' +
        '<ellipse cx="' + (3.2 * k) + '" cy="-16.2" rx="2.6" ry="1.4" transform="rotate(' + (26 * k) + ' ' + (3.2 * k) + ' -16.2)" fill="#8FD48A" stroke="#3F9A55" stroke-width=".6"/></g>' +
        '<ellipse rx="3.6" ry="2.4" fill="#B7864B" stroke="#7E5227" stroke-width=".6"/><path d="M-1.8 -.6 Q0 .4 1.8 -.6" fill="none" stroke="#8A5A2A" stroke-width=".5" opacity=".8"/></g>';
    };
    return '<svg class="tube__svg" viewBox="0 0 30 60" aria-hidden="true"><ellipse cx="15" cy="55" rx="12.5" ry="4.5" fill="#F4F2EC" stroke="#E2DED2" stroke-width=".6"/>' + seed(8, 52, 1) + seed(15.5, 53.5, -1) + seed(22.5, 51.5, 1) + '</svg>';
  }
  /* the seedlings grow out over a second and a half, one a little after the other */
  function sprout(c) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, gs = c.querySelectorAll('.sprout');
    gs.forEach(function (g, i) {
      if (still) { g.setAttribute('transform', 'scale(1)'); return; }
      var t0 = null, delay = i * 260;
      requestAnimationFrame(function step(now) {
        if (t0 == null) t0 = now;
        var k = Math.max(0, Math.min(1, (now - t0 - delay) / 1300)), e = 1 - Math.pow(1 - k, 3);
        g.setAttribute('transform', 'scale(' + e.toFixed(3) + ')');
        if (k < 1 && c.isConnected) requestAnimationFrame(step);
      });
    });
  }
  function germinate(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'Which tubes germinate?', spec.ask, 'Press the tubes'));
    var row = h('div', 'tubes'), n = 0, done = null;
    TUBES.forEach(function (t) {
      var c = h('button', 'tube'); c.type = 'button';
      c.innerHTML = '<span class="tube__glass">' + tubeSvg() + '</span>' +
        '<b>' + esc(t.name) + '</b><span class="tube__has">' + ['water', 'oxygen', 'warm'].map(function (k) {
          return '<i class="' + (t.has.indexOf(k) >= 0 ? 'on' : 'off') + '">' + ICON[k] + '</i>';
        }).join('') + '</span><span class="tube__out"></span>';
      c.addEventListener('click', function () {
        if (c.classList.contains('is-open')) return;
        c.classList.add('is-open'); c.classList.add(t.lacks ? 'is-no' : 'is-yes');
        if (!t.lacks) sprout(c);
        c.querySelector('.tube__out').innerHTML = '<b>' + esc(t.result) + '</b>' + (t.lacks ? ' — no ' + esc(t.lacks === 'warm' ? 'suitable temperature' : t.lacks) : '') + '<small>' + esc(t.why) + '</small>';
        n++;
        if (n === TUBES.length && !done) { done = h('p', 'widget__done', 'Water, oxygen and a suitable temperature — take any one away and nothing happens. Light was never on the list.'); box.appendChild(done); }
      });
      row.appendChild(c);
    });
    box.appendChild(row);
    return box;
  }

  /* ---------- equation ---------- */
  function equation(spec) {
    var box = h('div', 'widget');
    box.appendChild(head('The equation', 'Click each word to see where it comes from or where it goes. Then turn over the balanced equation.', 'Click the words'));
    var NOTES = {
      'carbon dioxide': 'From the air. It <b>diffuses</b> in through the stomata, down a concentration gradient, along the air spaces and into the mesophyll cells. About 0.04 % of the air — which is why it is so often the limiting factor.',
      'water': 'From the soil. It enters the root hair cells by <b>osmosis</b>, then travels up the xylem in the <b>transpiration stream</b>, into the mesophyll cells.',
      'glucose': 'Made in the chloroplasts. Used in <b>respiration</b>, stored as <b>starch</b>, built into <b>cellulose</b>, converted to <b>sucrose</b> for <b>translocation</b> in the phloem, made into nectar.',
      'oxygen': 'The waste product. It <b>diffuses</b> out through the stomata, down a concentration gradient. In the light a leaf produces far more than it uses in respiration.',
      'light': 'The energy source. Absorbed by chlorophyll in the chloroplasts and transferred into energy in chemicals — the glucose.',
      'chlorophyll': 'The green pigment in the chloroplasts. Not used up: it captures the light, over and over.'
    };
    var eq = h('div', 'eq');
    function chip(t, cls) { var b = h('button', 'eq__w' + (cls ? ' ' + cls : ''), esc(t)); b.type = 'button'; b.addEventListener('click', function () { show(t, b); }); return b; }
    var note = h('p', 'eq__note'); note.hidden = true;
    function show(t, b) {
      eq.querySelectorAll('.eq__w').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      /* the notes carry <b> round the words a student must actually write, so they are not escaped */
      note.hidden = false; note.innerHTML = '<b>' + esc(t) + '</b> — ' + (NOTES[t] || '');
    }
    eq.appendChild(chip('carbon dioxide')); eq.appendChild(h('span', 'eq__op', '+')); eq.appendChild(chip('water'));
    /* light above the arrow, chlorophyll below it — the way every textbook and every mark scheme
       draws it. Both were stacked above it, which crowded one side and left the other empty. */
    var arrow = h('span', 'eq__arrow');
    var over = h('span', 'eq__over'); over.appendChild(chip('light', 'eq__w--cond'));
    var under = h('span', 'eq__under'); under.appendChild(chip('chlorophyll', 'eq__w--cond'));
    arrow.appendChild(over);
    arrow.appendChild(h('span', 'eq__line', '→'));
    arrow.appendChild(under);
    eq.appendChild(arrow);
    eq.appendChild(chip('glucose')); eq.appendChild(h('span', 'eq__op', '+')); eq.appendChild(chip('oxygen'));
    box.appendChild(eq); box.appendChild(note);
    var bal = h('div', 'eq__bal'); bal.hidden = true;
    bal.innerHTML = '<span class="sup tip" tabindex="0" data-tip="Supplement — Extended papers (2 and 4) only">S</span> <span class="eq__f">6CO<sub>2</sub> + 6H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub></span>' +
      '<small>Six of each on the left; one glucose and six oxygen on the right. Check it balances: 6 carbons, 12 hydrogens and 18 oxygens on each side.</small>';
    var bt = h('button', 'wbtn wbtn--quiet', 'Show the balanced equation'); bt.type = 'button';
    bt.addEventListener('click', function () { bal.hidden = !bal.hidden; bt.textContent = bal.hidden ? 'Show the balanced equation' : 'Hide the balanced equation'; });
    box.appendChild(bt); box.appendChild(bal);
    return box;
  }



  /* ---------- limitgraph: the student plots the curves, then works out what happened ----------
     The model is Blackman's, the one the sliders in this widget use: the rate is set by whichever
     factor is in shortest supply, rate = min(fLight, fCO2, fTemp). That is what gives the exam's
     shape: a smooth rise while the factor on the x-axis is the limiting one, then a flat plateau
     from the moment something else becomes the limit. Raise the fixed factor and the whole
     plateau lifts — which is the two-curve diagram 0610 asks candidates to explain.

     Temperature is the odd axis, and deliberately so: its own response rises to about 35 °C and
     then falls, because the reactions are enzyme-controlled and enzymes are denatured above their
     optimum. So a temperature curve can rise, plateau AND fall, and the fall happens however much
     light and carbon dioxide there is.

     Nothing is explained until it is asked for. Where the curve does something worth noticing, a
     small "?" is left on it; the reader is meant to work out why first, and press it to check. */
  function limitgraph(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'Plot the curves yourself',
      spec.ask || 'Choose what goes along the bottom, set the other two, and plot. Plot again with one of them changed, and compare the two curves. Where the curve does something worth noticing it is marked — try to explain it before you press.',
      'Plot and compare'));

    /* the three responses, 0–1 (Blackman: the rate is the smallest of the three). */
    function fL(x) { return 1 - Math.exp(-3.2 * x / 100); }
    function fC(x) { return 1 - Math.exp(-3.2 * x / 100); }
    function fT(t) { return t <= 35 ? Math.max(0, t / 35) : Math.max(0, 1 - (t - 35) / 10); }

    var AX = {
      light: { key: 'light', name: 'Light intensity', unit: '%', min: 0, max: 100, f: fL,
               others: ['co2', 'temp'] },
      co2:   { key: 'co2', name: 'Carbon dioxide concentration', unit: '%', min: 0, max: 100, f: fC,
               others: ['light', 'temp'] },
      temp:  { key: 'temp', name: 'Temperature', unit: ' °C', min: 0, max: 50, f: fT,
               others: ['light', 'co2'] }
    };
    var NAME = { light: 'light intensity', co2: 'carbon dioxide concentration', temp: 'temperature' };
    var COL = ['#1F6FB2', '#D9772B', '#6E43A8', '#2E8B57'];
    var COLW = ['blue', 'orange', 'purple', 'green'];

    var state = { axis: 'light', light: 30, co2: 80, temp: 25, curves: [] };

    /* rate at one point, as a percentage */
    function rateAt(v) {
      var a = state.axis;
      var L = a === 'light' ? v : state.light;
      var C = a === 'co2' ? v : state.co2;
      var T = a === 'temp' ? v : state.temp;
      return Math.min(fL(L), fC(C), fT(T)) * 100;
    }
    /* the same, for a SAVED curve (its own fixed values) */
    function rateFor(cv, v) {
      var L = cv.axis === 'light' ? v : cv.light;
      var C = cv.axis === 'co2' ? v : cv.co2;
      var T = cv.axis === 'temp' ? v : cv.temp;
      return Math.min(fL(L), fC(C), fT(T)) * 100;
    }

    /* ---- the controls ---- */
    var ctl = h('div', 'lg__ctl');
    var axisRow = h('div', 'lg__axis');
    axisRow.appendChild(h('span', 'lg__axlab', 'Along the bottom:'));
    var axBtns = {};
    ['light', 'co2', 'temp'].forEach(function (k) {
      var b = h('button', 'lg__ax', AX[k].name); b.type = 'button';
      b.addEventListener('click', function () { state.axis = k; paint(); });
      axBtns[k] = b; axisRow.appendChild(b);
    });
    ctl.appendChild(axisRow);

    var sliders = h('div', 'lg__sliders');
    var srow = {};
    ['light', 'co2', 'temp'].forEach(function (k) {
      var a = AX[k];
      var r = h('label', 'lg__row');
      r.innerHTML = '<span class="lg__lab">' + esc(a.name) + '<b></b></span>';
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = a.min; inp.max = a.max; inp.step = 1; inp.value = state[k];
      inp.setAttribute('aria-label', a.name);
      inp.addEventListener('input', function () { state[k] = +inp.value; paint(); });
      r.appendChild(inp);
      sliders.appendChild(r);
      srow[k] = { row: r, inp: inp, val: r.querySelector('b') };
    });
    ctl.appendChild(sliders);
    box.appendChild(ctl);

    /* ---- the plot ---- */
    var W = 560, H = 330, P = { l: 56, r: 16, t: 14, b: 46 };
    /* the plot and, standing on its top right corner, the button that plots the curve — beside
       the graph it acts on, not below the sliders where it was easy to miss */
    var stage = h('div', 'lg__stage');
    var plot = h('div', 'lg__plot');
    stage.appendChild(plot);
    box.appendChild(stage);

    var read = h('div', 'lg__read');
    box.appendChild(read);

    var note = h('div', 'lg__note'); note.hidden = true;
    box.appendChild(note);

    var btns = h('div', 'lg__btns');
    var bPlot = h('button', 'wbtn', 'Plot this curve'); bPlot.type = 'button';
    var bClear = h('button', 'wbtn wbtn--quiet', 'Clear the curves'); bClear.type = 'button';
    bPlot.addEventListener('click', function () {
      if (state.curves.length >= 4) { note.hidden = false; note.innerHTML = '<b>Four is enough to compare.</b> Clear them and start again.'; return; }
      state.curves.push({ axis: state.axis, light: state.light, co2: state.co2, temp: state.temp, i: state.curves.length });
      note.hidden = true; paint();
    });
    bClear.addEventListener('click', function () { state.curves = []; note.hidden = true; paint(); });
    btns.appendChild(bPlot); btns.appendChild(bClear);
    stage.appendChild(btns);

    var legend = h('div', 'lg__legend');
    box.appendChild(legend);

    function x2px(v, a) { return P.l + (v - a.min) / (a.max - a.min) * (W - P.l - P.r); }
    function y2px(r) { return H - P.b - (r / 100) * (H - P.t - P.b); }

    /* where a curve stops climbing: the first point at which the factor on the x-axis has
       stopped being the limiting one. Returns null when it never plateaus. */
    function elbowOf(cv) {
      var a = AX[cv.axis];
      if (cv.axis === 'temp') return null;             /* handled by peakOf */
      var ceil = Math.min(
        cv.axis === 'light' ? fC(cv.co2) : fL(cv.light),
        fT(cv.temp)) * 100;
      if (ceil >= 99.5) return null;                   /* nothing else is limiting: no elbow */
      for (var v = a.min; v <= a.max; v += 0.5) {
        if (rateFor(cv, v) >= ceil - 0.15) return { v: v, r: ceil, ceil: ceil };
      }
      return null;
    }
    /* the turn on a temperature curve: the rate falling while the temperature still rises */
    function peakOf(cv) {
      if (cv.axis !== 'temp') return null;
      var ceil = Math.min(fL(cv.light), fC(cv.co2)) * 100;
      var r35 = rateFor(cv, 35);
      if (r35 <= 0.5) return null;
      var v = 42, r = rateFor(cv, v);
      if (r >= r35 - 0.5) return null;                 /* never falls within the axis */
      return { v: v, r: r, ceil: ceil };
    }

    var marks = [];
    function paint() {
      var a = AX[state.axis];
      ['light', 'co2', 'temp'].forEach(function (k) {
        axBtns[k].classList.toggle('is-on', k === state.axis);
        srow[k].row.classList.toggle('is-x', k === state.axis);
        srow[k].val.textContent = state[k] + AX[k].unit + (k === state.axis ? ' — along the bottom' : '');
      });

      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Rate of photosynthesis against ' + esc(a.name.toLowerCase()) + '">';
      /* grid */
      for (var g = 0; g <= 100; g += 25) {
        var y = y2px(g);
        s += '<line x1="' + P.l + '" y1="' + y.toFixed(1) + '" x2="' + (W - P.r) + '" y2="' + y.toFixed(1) + '" stroke="#E6E4DC" stroke-width="1"/>';
        s += '<text x="' + (P.l - 8) + '" y="' + (y + 4).toFixed(1) + '" font-size="11" fill="#8A8A82" text-anchor="end">' + g + '</text>';
      }
      /* axes */
      s += '<line x1="' + P.l + '" y1="' + P.t + '" x2="' + P.l + '" y2="' + (H - P.b) + '" stroke="#1F2A24" stroke-width="1.4"/>';
      s += '<line x1="' + P.l + '" y1="' + (H - P.b) + '" x2="' + (W - P.r) + '" y2="' + (H - P.b) + '" stroke="#1F2A24" stroke-width="1.4"/>';
      /* x ticks */
      var step = (a.max - a.min) / 5;
      for (var t = a.min; t <= a.max + 0.01; t += step) {
        var xp = x2px(t, a);
        s += '<line x1="' + xp.toFixed(1) + '" y1="' + (H - P.b) + '" x2="' + xp.toFixed(1) + '" y2="' + (H - P.b + 5) + '" stroke="#1F2A24" stroke-width="1"/>';
        s += '<text x="' + xp.toFixed(1) + '" y="' + (H - P.b + 18) + '" font-size="11" fill="#5B6B63" text-anchor="middle">' + Math.round(t) + '</text>';
      }
      s += '<text x="' + ((P.l + W - P.r) / 2) + '" y="' + (H - 8) + '" font-size="12.5" fill="#3C3C3C" text-anchor="middle">' + esc(a.name) + ' /' + esc(a.unit.trim() || '%') + '</text>';
      s += '<text transform="translate(15,' + ((P.t + H - P.b) / 2) + ') rotate(-90)" font-size="12.5" fill="#3C3C3C" text-anchor="middle">Rate of photosynthesis (%)</text>';

      /* saved curves */
      marks = [];
      state.curves.forEach(function (cv) {
        if (cv.axis !== state.axis) return;            /* a curve belongs to its own axis */
        var ax = AX[cv.axis], d = '';
        for (var v = ax.min; v <= ax.max + 0.01; v += (ax.max - ax.min) / 160) {
          var px = x2px(v, ax), py = y2px(rateFor(cv, v));
          d += (d ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1);
        }
        s += '<path d="' + d + '" fill="none" stroke="' + COL[cv.i % 4] + '" stroke-width="2.4" stroke-linejoin="round"/>';
        var e = elbowOf(cv); if (e) marks.push({ cv: cv, kind: 'elbow', x: x2px(e.v, ax), y: y2px(e.r), e: e });
        var pk = peakOf(cv); if (pk) marks.push({ cv: cv, kind: 'peak', x: x2px(pk.v, ax), y: y2px(pk.r), e: pk });
      });
      /* the live curve, dashed, before it is plotted */
      var dl = '';
      for (var v2 = a.min; v2 <= a.max + 0.01; v2 += (a.max - a.min) / 160) {
        var px2 = x2px(v2, a), py2 = y2px(rateAt(v2));
        dl += (dl ? 'L' : 'M') + px2.toFixed(1) + ',' + py2.toFixed(1);
      }
      s += '<path d="' + dl + '" fill="none" stroke="#9AA39C" stroke-width="1.8" stroke-dasharray="5 4"/>';
      /* where the three sliders are standing now, on that dashed curve */
      var hx = x2px(state[state.axis], a), hy = y2px(rateAt(state[state.axis]));
      s += '<line x1="' + hx.toFixed(1) + '" y1="' + hy.toFixed(1) + '" x2="' + hx.toFixed(1) + '" y2="' + (H - P.b) + '" stroke="#9AA39C" stroke-width="1" stroke-dasharray="2 3"/>';
      s += '<circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="5.5" fill="#fff" stroke="#3C3C3C" stroke-width="2"/>';
      /* the marks, last so they sit on top */
      marks.forEach(function (m, i) {
        s += '<circle class="lg__mk" data-m="' + i + '" cx="' + m.x.toFixed(1) + '" cy="' + m.y.toFixed(1) + '" r="10" fill="#fff" stroke="' + COL[m.cv.i % 4] + '" stroke-width="2"/>' +
             '<text class="lg__mkt" data-m="' + i + '" x="' + m.x.toFixed(1) + '" y="' + (m.y + 4).toFixed(1) + '" font-size="12" font-weight="700" fill="' + COL[m.cv.i % 4] + '" text-anchor="middle">?</text>';
      });
      s += '</svg>';
      plot.innerHTML = s;
      plot.querySelectorAll('[data-m]').forEach(function (el) {
        el.style.cursor = 'pointer';
        el.addEventListener('click', function () { explain(marks[+el.getAttribute('data-m')]); });
      });

      /* the reading at the dot: the rate, and which factor is holding it back there */
      var caps = [fL(state.light), fC(state.co2), fT(state.temp)];
      var rate = Math.min.apply(null, caps), who = caps.indexOf(rate);
      var why = rate >= 0.98 ? 'Nothing is holding it back much here: all three are near their best. Real leaves stop about here, because their enzymes can work no faster.'
        : who === 2 && state.temp > 35 ? 'Too hot. The enzymes of photosynthesis are being denatured, so the rate falls however much light and carbon dioxide there is.'
        : who === 2 ? 'Temperature is limiting: the enzyme-controlled reactions are slow in the cold. Warm it and the rate rises — until something else runs short.'
        : who === 0 ? 'Light intensity is limiting: chlorophyll is capturing energy as fast as the light arrives. Raise it and the rate rises, until carbon dioxide or temperature takes over.'
        : 'Carbon dioxide concentration is limiting: the raw material is in short supply. Raise it and the rate rises, until light or temperature takes over.';
      read.innerHTML = '<span class="lg__rate"><i style="width:' + (rate * 100).toFixed(0) + '%"></i></span>' +
        '<b>Rate of photosynthesis: ' + (rate * 100).toFixed(0) + ' %</b>' +
        '<span class="lg__who">' + (rate >= 0.98 ? 'No single limiting factor' : 'Limiting factor here: <b>' + esc(NAME[['light', 'co2', 'temp'][who]]) + '</b>') + '</span>' +
        '<small>' + esc(why) + '</small>';

      legend.innerHTML = state.curves.map(function (cv) {
        var other = AX[cv.axis].others.map(function (k) { return NAME[k] + ' ' + cv[k] + AX[k].unit; }).join(', ');
        return '<span class="lg__key"' + (cv.axis === state.axis ? '' : ' data-off="1"') + '>' +
          '<i style="background:' + COL[cv.i % 4] + '"></i>' + esc(COLW[cv.i % 4]) + ' — ' + esc(other) +
          (cv.axis === state.axis ? '' : ' <em>(drawn against ' + esc(NAME[cv.axis]) + ')</em>') + '</span>';
      }).join('');
    }

    function explain(m) {
      var cv = m.cv, txt;
      if (m.kind === 'elbow') {
        var otherLim = fT(cv.temp) < (cv.axis === 'light' ? fC(cv.co2) : fL(cv.light)) ? 'temp' : (cv.axis === 'light' ? 'co2' : 'light');
        txt = '<b>The curve has levelled off.</b> Up to here, ' + NAME[cv.axis] + ' was the limiting factor: every increase raised the rate. ' +
              'From this point it is not — raising it further changes nothing, because <b>' + NAME[otherLim] + '</b> is now in shortest supply and setting the ceiling. ' +
              'Plot a second curve with ' + NAME[otherLim] + ' raised and you will see the whole plateau lift.';
      } else {
        txt = '<b>The rate is falling although the temperature is still rising.</b> Nothing has run short: the reactions of photosynthesis are controlled by enzymes, ' +
              'and above about 35 °C those enzymes are being <b>denatured</b> — their active sites change shape and stop working. ' +
              'That is why temperature is the odd one out: light and carbon dioxide level off, temperature peaks and falls.';
      }
      note.hidden = false;
      note.innerHTML = txt;
      note.scrollIntoView({ block: 'nearest' });
    }

    paint();
    box.appendChild(h('p', 'widget__note', 'A model, not a measurement — but the shapes are the ones the exam draws, and the rule behind them is the exam’s too: the rate is set by whichever factor is in shortest supply.'));
    box.__onReset = function () { state = { axis: 'light', light: 30, co2: 80, temp: 25, curves: [] }; };
    /* the graph stands on the left; the sliders, Plot and Clear, the read-out and the key stay here */
    if (spec.onStage) stageWidget(box, plot, spec.title || 'Which factor is limiting?');
    return box;
  }


  /* ---------- pondweed: the rate practical, judged on whether the data is any good ----------
     "More light, more bubbles" is the one thing every student already knows, so it is not what
     this teaches. What costs marks is everything around it, and each of those is here as
     something the reader can DO wrong and then be shown:

       · acclimation — change a condition and the plant takes minutes to settle. Count at once
         and the reading is partly of the old conditions.
       · the heat shield — a bare lamp warms the beaker. Move it closer and the temperature rises
         with the light, so two variables change together and neither result means anything.
       · false bubbles — warm water holds less dissolved gas, and bubbles come out of solution and
         off the leaf surface. They look identical to oxygen and inflate the count.
       · bubble size — bubbles are not all the same size, so a count is a rough measure of volume.
         Two identical runs differ; that is the apparatus, not the plant.

     Nothing is lectured. A finding appears only when the reader's own run has just demonstrated
     it, states WHAT happened in one line, and keeps the reason behind a press. Each is shown
     once — after that the reader is expected to know. */
  function pondweed(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'Count the bubbles',
      spec.ask || 'Set the apparatus up, let it settle, then count the oxygen for a minute. The number is the easy part — the question is whether it means anything.',
      'Run it properly'));

    var S = { d: 30, hco3: 2, bath: 20, shield: false, measureTo: 'beaker', settleMs: 5200, changedAt: Date.now() - 99999,
              prev: null, running: false, t: 0, n: 0, rows: [], found: {}, bubbles: [], gas: 0 };

    /* A 1 dm³ beaker is about 10.5 cm across, so its near face is about 5 cm short of the sprig
       at its centre. Measure to the glass and every reading is short by that same 5 cm — the
       light that actually reaches the plant is always less than the reading says, and always by
       a predictable amount. That is a SYSTEMATIC error: unlike the random scatter in each count,
       repeating the run and taking a mean does not touch it. */
    /* ONE SCALE for the ruler: 8 px to the centimetre. The beaker is drawn 136 px across, so
       its near face is 68 px — 8.5 cm — in front of the sprig at the centre.

       S.d is where the LAMP IS, measured from the plant, and moving a ruler does not move a lamp.
       What changes is the READING: held against the glass it is 8.5 cm short, every time. The
       rate is worked out from S.d; the table records the reading. */
    var PX_PER_CM = 8, BEAKER_OFFSET_CM = 8.5;

    /* THE GEOMETRY, IN ONE PLACE. The bubbles used to carry their own copies of these numbers,
       so when the apparatus moved right the drawing followed and the animation did not: they
       went on rising from x=354 — where the beaker used to be — and were funnelled to a point
       180 px from the plant. Both the drawing and the run read these now, so they cannot drift
       apart again. */
    var G = (function () {
      var BX = 466, BW = 136, BH = 176, BBOT = 322, BTOP = BBOT - BH, WTOP = BTOP + 20;
      var FX = BX + BW / 2;
      var FMOUTH = BBOT - 5, FRIM = 46, FNECK = 7, FSHOULDER = FMOUTH - 62, FSTEM_TOP = FSHOULDER - 46;
      var TW = 23, TTOP = WTOP + 8, TBOT = FSTEM_TOP + 26;
      return { W: 840, H: 366, BENCH: 330,
               BX: BX, BW: BW, BH: BH, BBOT: BBOT, BTOP: BTOP, WTOP: WTOP, FX: FX,
               FMOUTH: FMOUTH, FRIM: FRIM, FNECK: FNECK, FSHOULDER: FSHOULDER, FSTEM_TOP: FSTEM_TOP,
               TW: TW, TX: FX - TW / 2, TTOP: TTOP, TBOT: TBOT,
               CUT: FMOUTH - 6,                 /* the cut end of the stem: where bubbles are born */
               GATHER: TTOP + 15 };             /* just inside the tube's closed end: collected */
    })();
    function trueD() { return S.d; }
    function reading() { return S.measureTo === 'beaker' ? S.d - BEAKER_OFFSET_CM : S.d; }
    function I(d) { return Math.pow(10 / d, 2); }
    function fI(i) { return i / (i + 0.55); }
    function fC(c) { return c / (c + 1.1); }
    function fT(t) { return t <= 32 ? Math.max(0.04, t / 32) : Math.max(0, 1 - (t - 32) / 12); }
    /* the lamp's heat reaches the beaker only when nothing is in the way */
    function heatGain() { return S.shield ? 0 : Math.min(13, 13 * I(trueD()) / 1.05); }
    function waterTemp() { return S.bath + heatGain(); }
    var MAXB = 58;
    function realRate(st) {                       /* oxygen actually made, bubbles a minute */
      st = st || S;
      /* the light that reaches the PLANT, not the light the reading implies */
      var dd = st.d;                              /* the light travels to the plant, always */
      var temp = st.shield ? st.bath : st.bath + Math.min(13, 13 * I(dd) / 1.05);
      return Math.min(fI(I(dd)), fC(st.hco3), fT(temp)) * MAXB;
    }
    /* bubbles that are NOT oxygen: dissolved gas leaving warm water, and gas off the leaf */
    function falseRate() {
      var t = waterTemp();
      return t <= 28 ? 0 : Math.min(16, (t - 28) * 1.7);
    }
    function settleFrac() { return Math.min(1, (Date.now() - S.changedAt) / S.settleMs); }

    /* ---- controls ---- */
    var ctl = h('div', 'pw__ctl');
    var C = [
      { k: 'd', label: 'Lamp distance', min: 18, max: 50, step: 2, unit: ' cm' },
      { k: 'hco3', label: 'Sodium hydrogencarbonate', min: 0, max: 5, step: 0.5, unit: ' %' },
      { k: 'bath', label: 'Water bath set to', min: 5, max: 40, step: 1, unit: ' °C' }
    ];
    var rows = {};
    C.forEach(function (c) {
      var r = h('label', 'pw__row');
      r.innerHTML = '<span class="pw__lab">' + esc(c.label) + '<b></b></span>';
      var inp = document.createElement('input');
      inp.type = 'range'; inp.min = c.min; inp.max = c.max; inp.step = c.step; inp.value = S[c.k];
      inp.setAttribute('aria-label', c.label);
      inp.addEventListener('input', function () { if (S.running) return; var was = realRate(); S[c.k] = +inp.value; S.prev = { r: was }; S.changedAt = Date.now(); paint(); });
      r.appendChild(inp);
      ctl.appendChild(r);
      rows[c.k] = { inp: inp, val: r.querySelector('b') };
    });
    var measRow = h('div', 'pw__row pw__row--pick');
    measRow.innerHTML = '<span class="pw__lab">Measure the distance to</span>';
    var measBtns = {};
    [['beaker', 'the front of the beaker'], ['weed', 'the pondweed']].forEach(function (m) {
      var b = h('button', 'pw__pick', m[1]); b.type = 'button';
      b.addEventListener('click', function () { if (S.running) return; var was = realRate(); S.measureTo = m[0]; S.prev = { r: was }; S.changedAt = Date.now(); paint(); });
      measBtns[m[0]] = b; measRow.appendChild(b);
    });
    ctl.appendChild(measRow);

    var shieldRow = h('label', 'pw__row pw__row--check');
    var chk = document.createElement('input'); chk.type = 'checkbox';
    chk.addEventListener('change', function () { if (S.running) { chk.checked = S.shield; return; } var was = realRate(); S.shield = chk.checked; S.prev = { r: was }; S.changedAt = Date.now(); paint(); });
    shieldRow.appendChild(chk);
    shieldRow.appendChild(h('span', 'pw__lab', 'Heat shield — a tank of water between the lamp and the beaker'));
    ctl.appendChild(shieldRow);
    box.appendChild(ctl);

    var stage = h('div', 'pw__stage');
    box.appendChild(stage);

    var live = h('div', 'pw__live');
    box.appendChild(live);

    var finds = h('div', 'pw__finds');
    box.appendChild(finds);

    var btns = h('div', 'pw__btns');
    var bRun = h('button', 'wbtn', 'Count for one minute'); bRun.type = 'button';
    var bKeep = h('button', 'wbtn wbtn--quiet', 'Record this run'); bKeep.type = 'button'; bKeep.disabled = true;
    var bClear = h('button', 'wbtn wbtn--quiet', 'Clear'); bClear.type = 'button';
    btns.appendChild(bRun); btns.appendChild(bKeep); btns.appendChild(bClear);
    box.appendChild(btns);

    var table = h('div', 'pw__table');
    box.appendChild(table);

    /* ---- a finding: one line, and the reason behind a press. Shown once each. ---- */
    var FIND = {
      settle: ['You started counting before the plant had settled.',
        'After any change the rate takes several minutes to reach its new steady value. Count straight away and part of what you measure still belongs to the old conditions. In the lab you wait — and you wait the SAME time after every change, or the wait becomes a variable of its own.'],
      heat: ['The water is warmer than you set it.',
        'The lamp is heating the beaker. Move it closer and you raise the light AND the temperature together, so neither result tells you what the light did. Put a tank of water between the lamp and the beaker: it lets the light through and absorbs the heat.'],
      fake: ['Some of what you counted was not oxygen.',
        'Warm water holds less dissolved gas, so bubbles come out of solution and off the leaf surface. They look exactly like the oxygen ones and they inflate the count. With the heat shield in place the water stays at the bath temperature and they stop.'],
      size: ['Two runs at the same settings, two different numbers.',
        'Bubbles are not all the same size, so counting them measures volume only roughly. Repeats and a mean are the least you can do; collecting the gas and measuring its VOLUME in a syringe or a capillary is the better method, and worth saying so in an evaluation question.'],
      ruler: ['Your light values do not fit the counts you are getting.',
        'You measured to the front of the beaker. The light has to reach the <b>pondweed</b>, 8.5 cm further back, so every reading is short by the same 8.5 cm and every light value you calculate is too high. Notice what did NOT change when you moved the ruler: the lamp, and the number of bubbles. The plant does not care where you hold your ruler — only your data does. Being wrong by the same distance every time is a <b>systematic error</b>: unlike the scatter between repeats, taking a mean does not remove it, and no number of repeats will. Measure to the plant.'],
      dark: ['Almost nothing, even with the lamp right there.',
        'Check the other two before blaming the plant. Carbon dioxide is the raw material — without hydrogencarbonate there is little of it in the water — and below about 10 °C the enzymes are too slow. A control variable set wrong looks exactly like a dead plant.']
    };
    function found(k) {
      if (S.found[k]) return;
      S.found[k] = 1;
      var f = FIND[k], el0 = h('div', 'pw__find');
      el0.innerHTML = '<span class="pw__findq">!</span><b>' + esc(f[0]) + '</b> <button type="button" class="pw__why">Why?</button>';
      el0.querySelector('.pw__why').addEventListener('click', function () {
        el0.innerHTML = '<span class="pw__findq">!</span><b>' + esc(f[0]) + '</b> <span class="pw__findw">' + f[1] + '</span>';
      });
      finds.appendChild(el0);
    }

    /* ---- the apparatus ----
       Drawn to ONE scale, which is what was wrong before: a bench lamp is roughly two and a half
       times the height of a 1 dm³ beaker, a boiling tube is about a sixth of the beaker's width,
       and a filter funnel is about two thirds of it. Everything here is set from those ratios,
       so nothing towers over or shrinks against anything else.

       Three things that must be physically true and were not: the water bath SITS ON the bench;
       the funnel's mouth rests on the floor of the beaker with no gap and no platform under it;
       and the funnel covers the whole sprig, so every bubble it releases is caught. */
    function paintStage() {
      var W = G.W, H = G.H, BENCH = G.BENCH;
      var BW = G.BW, BH = G.BH, BX = G.BX, BBOT = G.BBOT, BTOP = G.BTOP, WTOP = G.WTOP, FX = G.FX;
      var BATH_W = 190, BATH_H = 36, BATH_X = FX - BATH_W / 2, BATH_BOT = BENCH, BATH_TOP = BENCH - BATH_H;
      /* the ruler runs from the lamp to whichever point is measured to, at 8 px to the cm, so
         its drawn length always IS the reading — and the lamp does not move when the ruler does */
      var rulerEnd = S.measureTo === 'beaker' ? BX : FX;
      var lampX = FX - S.d * PX_PER_CM;
      var temp = waterTemp(), hot = temp > S.bath + 1.5;
      var LBL = 650;
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Labelled apparatus: a sprig of pondweed under an inverted funnel in a large beaker of water standing in a water bath, an inverted boiling tube over the funnel stem collecting oxygen, a thermometer in the beaker, and a bench lamp ' + S.d + ' centimetres away' + (S.shield ? ' with a tank of water between them as a heat shield' : '') + '">';

      s += '<defs>' +
        '<linearGradient id="pwGlass" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".14" stop-color="#fff" stop-opacity=".05"/>' +
          '<stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".24"/></linearGradient>' +
        '<linearGradient id="pwWater" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="' + (hot ? '#CBE0EA' : '#CFE7F5') + '"/>' +
          '<stop offset="1" stop-color="' + (hot ? '#8FB6C4' : '#8CBFDC') + '"/></linearGradient>' +
        '<linearGradient id="pwBath" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#DCEAF2"/><stop offset="1" stop-color="#BCD6E4"/></linearGradient>' +
        '<radialGradient id="pwGlow" cx=".5" cy=".5" r=".5">' +
          '<stop offset="0" stop-color="#FFE6A0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="pwBeam" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0" stop-color="#FFE08A" stop-opacity=".45"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></linearGradient>' +
        '<linearGradient id="pwShade" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#E6E3D8"/><stop offset="1" stop-color="#AFAB9D"/></linearGradient>' +
        '<filter id="pwSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>' +
      '</defs>';

      s += '<rect x="0" y="' + BENCH + '" width="' + W + '" height="' + (H - BENCH) + '" fill="#E9E5DA"/>';
      s += '<line x1="0" y1="' + BENCH + '" x2="' + W + '" y2="' + BENCH + '" stroke="#C7C2B4" stroke-width="1.4"/>';

      var glow = Math.min(1, fI(I(S.d)) + 0.12);
      var beamEnd = S.shield ? lampX + 116 : BX;
      s += '<path d="M' + (lampX + 12) + ' 128 L' + beamEnd + ' ' + (BTOP + 6) + ' L' + beamEnd + ' ' + (BBOT - 8) + ' L' + (lampX + 12) + ' 188 Z" fill="url(#pwBeam)" opacity="' + (glow * 0.5).toFixed(2) + '"/>';

      /* the water bath, standing ON the bench */
      s += '<ellipse cx="' + FX + '" cy="' + (BENCH - 1) + '" rx="' + (BATH_W / 2 + 12) + '" ry="6" fill="#000" opacity=".09" filter="url(#pwSoft)"/>';
      s += '<path d="M' + BATH_X + ' ' + BATH_TOP + ' L' + BATH_X + ' ' + (BATH_BOT - 8) + ' Q' + BATH_X + ' ' + BATH_BOT + ' ' + (BATH_X + 10) + ' ' + BATH_BOT +
           ' L' + (BATH_X + BATH_W - 10) + ' ' + BATH_BOT + ' Q' + (BATH_X + BATH_W) + ' ' + BATH_BOT + ' ' + (BATH_X + BATH_W) + ' ' + (BATH_BOT - 8) +
           ' L' + (BATH_X + BATH_W) + ' ' + BATH_TOP + '" fill="url(#pwBath)" stroke="#89A9BA" stroke-width="2"/>';

      /* the beaker, standing in it */
      var beaker = 'M' + BX + ' ' + BTOP + ' L' + BX + ' ' + (BBOT - 12) + ' Q' + BX + ' ' + BBOT + ' ' + (BX + 13) + ' ' + BBOT +
                   ' L' + (BX + BW - 13) + ' ' + BBOT + ' Q' + (BX + BW) + ' ' + BBOT + ' ' + (BX + BW) + ' ' + (BBOT - 12) + ' L' + (BX + BW) + ' ' + BTOP;
      s += '<path d="' + beaker + '" fill="#F7FBFD" stroke="#7BA0B3" stroke-width="2.4" stroke-linejoin="round"/>';
      s += '<path d="M' + (BX + 2) + ' ' + WTOP + ' Q' + (BX + 11) + ' ' + (WTOP - 4.5) + ' ' + (BX + 22) + ' ' + (WTOP + 1) +
           ' L' + (BX + BW - 22) + ' ' + (WTOP + 1) + ' Q' + (BX + BW - 11) + ' ' + (WTOP - 4.5) + ' ' + (BX + BW - 2) + ' ' + WTOP +
           ' L' + (BX + BW - 2) + ' ' + (BBOT - 14) + ' Q' + (BX + BW - 2) + ' ' + (BBOT - 3) + ' ' + (BX + BW - 15) + ' ' + (BBOT - 3) +
           ' L' + (BX + 15) + ' ' + (BBOT - 3) + ' Q' + (BX + 2) + ' ' + (BBOT - 3) + ' ' + (BX + 2) + ' ' + (BBOT - 14) + ' Z" fill="url(#pwWater)"/>';
      [0.3, 0.52, 0.74].forEach(function (g) {
        var gy = WTOP + (BBOT - WTOP) * g;
        s += '<line x1="' + (BX + 8) + '" y1="' + gy.toFixed(0) + '" x2="' + (BX + 24) + '" y2="' + gy.toFixed(0) + '" stroke="#7BA0B3" stroke-width="1.1" opacity=".45"/>';
      });

      /* ---- the funnel: mouth flat on the floor of the beaker, no feet, no gap ---- */
      var FMOUTH = BBOT - 5, FRIM = 46, FNECK = 7, FSHOULDER = FMOUTH - 62, FSTEM_TOP = FSHOULDER - 46;
      s += '<path d="M' + (FX - FRIM) + ' ' + FMOUTH + ' L' + (FX - FNECK) + ' ' + FSHOULDER + ' L' + (FX + FNECK) + ' ' + FSHOULDER + ' L' + (FX + FRIM) + ' ' + FMOUTH + '" fill="#EAF5FA" fill-opacity=".28" stroke="#6E97AC" stroke-width="1.8" stroke-linejoin="round"/>';
      s += '<path d="M' + (FX - FRIM) + ' ' + FMOUTH + ' L' + (FX + FRIM) + ' ' + FMOUTH + '" stroke="#6E97AC" stroke-width="2.2" stroke-linecap="round"/>';
      s += '<rect x="' + (FX - FNECK) + '" y="' + FSTEM_TOP + '" width="' + (FNECK * 2) + '" height="' + (FSHOULDER - FSTEM_TOP) + '" fill="#EAF5FA" fill-opacity=".28" stroke="#6E97AC" stroke-width="1.8"/>';

      /* ---- the pondweed, wholly beneath the funnel ---- */
      var wb = G.CUT, wt = FSHOULDER + 8;
      s += '<path d="M' + (FX - 1) + ' ' + wb + ' C' + (FX - 10) + ' ' + (wb - 12) + ' ' + (FX + 7) + ' ' + (wb - 22) + ' ' + (FX - 2) + ' ' + (wb - 32) +
           ' C' + (FX - 9) + ' ' + (wb - 40) + ' ' + (FX + 4) + ' ' + (wb - 44) + ' ' + (FX - 1) + ' ' + wt + '" fill="none" stroke="#33804A" stroke-width="2.6" stroke-linecap="round"/>';
      for (var nI = 0; nI < 6; nI++) {
        var ny = wb - 5 - nI * ((wb - wt) / 6.5), nx = FX + (nI % 2 ? 3 : -4);
        [-1, 1].forEach(function (dir) {
          var L = 7.5, ex = nx + dir * L * 0.75, ey = ny - 1.2;
          s += '<ellipse cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" rx="' + L + '" ry="2.3" fill="' + (nI % 2 ? '#4C9A55' : '#59A962') + '" transform="rotate(' + (dir * 24) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ')"/>';
        });
      }
      s += '<line x1="' + (FX - 1) + '" y1="' + wb + '" x2="' + (FX - 1) + '" y2="' + (wb + 5) + '" stroke="#7E5A2A" stroke-width="2.6" stroke-linecap="round"/>';

      S.bubbles.forEach(function (b) {
        s += '<circle cx="' + b.x.toFixed(1) + '" cy="' + b.y.toFixed(1) + '" r="' + b.r.toFixed(1) + '" fill="' + (b.fake ? '#FBEEDF' : '#EFFAFF') + '" fill-opacity=".92" stroke="' + (b.fake ? '#D5A36F' : '#68A3C2') + '" stroke-width=".9"/>';
        s += '<circle cx="' + (b.x - b.r * 0.32).toFixed(1) + '" cy="' + (b.y - b.r * 0.34).toFixed(1) + '" r="' + (b.r * 0.27).toFixed(1) + '" fill="#fff"/>';
      });

      /* ---- the boiling tube: narrow, inverted, mouth over the funnel stem ---- */
      var TW = G.TW, TX = G.TX, TTOP = G.TTOP, TBOT = G.TBOT;
      s += '<path d="M' + TX + ' ' + TBOT + ' L' + TX + ' ' + (TTOP + 10) + ' Q' + TX + ' ' + TTOP + ' ' + (TX + TW / 2) + ' ' + TTOP +
           ' Q' + (TX + TW) + ' ' + TTOP + ' ' + (TX + TW) + ' ' + (TTOP + 10) + ' L' + (TX + TW) + ' ' + TBOT + '" fill="#E8F5FB" fill-opacity=".6" stroke="#6E97AC" stroke-width="1.8"/>';
      var gasH = Math.min(TBOT - TTOP - 16, S.gas * 0.8);
      if (gasH > 0) {
        s += '<path d="M' + (TX + 1.8) + ' ' + (TTOP + 11 + gasH).toFixed(1) + ' L' + (TX + 1.8) + ' ' + (TTOP + 10) + ' Q' + (TX + 1.8) + ' ' + (TTOP + 1.8) + ' ' + (TX + TW / 2) + ' ' + (TTOP + 1.8) +
             ' Q' + (TX + TW - 1.8) + ' ' + (TTOP + 1.8) + ' ' + (TX + TW - 1.8) + ' ' + (TTOP + 10) + ' L' + (TX + TW - 1.8) + ' ' + (TTOP + 11 + gasH).toFixed(1) + ' Z" fill="#FCFEFF"/>';
        s += '<line x1="' + (TX + 1.8) + '" y1="' + (TTOP + 11 + gasH).toFixed(1) + '" x2="' + (TX + TW - 1.8) + '" y2="' + (TTOP + 11 + gasH).toFixed(1) + '" stroke="#6E97AC" stroke-width="1.1"/>';
      }
      for (var v = 0; v < 5; v++) {
        var vy = TTOP + 16 + v * 11;
        if (vy < TBOT - 6) s += '<line x1="' + (TX + TW - 7) + '" y1="' + vy + '" x2="' + (TX + TW - 1.8) + '" y2="' + vy + '" stroke="#6E97AC" stroke-width=".85" opacity=".75"/>';
      }
      s += '<path d="M' + (TX - 2.5) + ' ' + TBOT + ' L' + (TX + TW + 2.5) + ' ' + TBOT + '" stroke="#6E97AC" stroke-width="2.2" stroke-linecap="round"/>';
      s += '<path d="M' + (TX + 5.5) + ' ' + (TTOP + 16) + ' L' + (TX + 5.5) + ' ' + (TBOT - 10) + '" stroke="#fff" stroke-width="2.2" opacity=".6" stroke-linecap="round"/>';

      /* the thermometer, clear of the bath and wholly visible */
      var THX = BX + BW - 24;
      s += '<rect x="' + (THX - 3.2) + '" y="' + (BTOP - 26) + '" width="6.4" height="' + (BBOT - 16 - (BTOP - 26)) + '" rx="3.2" fill="#FBFDFE" stroke="#7E9EAF" stroke-width="1.3"/>';
      for (var tk = 0; tk < 6; tk++) s += '<line x1="' + (THX + 3.2) + '" y1="' + (BTOP - 8 + tk * 17) + '" x2="' + (THX + 7.6) + '" y2="' + (BTOP - 8 + tk * 17) + '" stroke="#7E9EAF" stroke-width=".9"/>';
      var mercMax = BBOT - 26 - (BTOP - 20);
      var merc = Math.max(4, Math.min(mercMax, (temp - 2) / 48 * mercMax));
      s += '<rect x="' + (THX - 1.4) + '" y="' + (BBOT - 22 - merc).toFixed(1) + '" width="2.8" height="' + merc.toFixed(1) + '" fill="' + (hot ? '#C4552F' : '#D2492A') + '"/>';
      s += '<circle cx="' + THX + '" cy="' + (BBOT - 18) + '" r="5.4" fill="' + (hot ? '#C4552F' : '#D2492A') + '"/>';

      s += '<path d="' + beaker + '" fill="url(#pwGlass)" stroke="none"/>';
      s += '<path d="M' + (BX - 5) + ' ' + BTOP + ' L' + (BX + BW + 5) + ' ' + BTOP + '" stroke="#7BA0B3" stroke-width="3" stroke-linecap="round"/>';
      s += '<path d="M' + (BX + 16) + ' ' + (BTOP + 14) + ' L' + (BX + 16) + ' ' + (BBOT - 34) + '" stroke="#fff" stroke-width="3.2" opacity=".6" stroke-linecap="round"/>';

      /* the bath's front wall, over the beaker's foot */
      s += '<path d="M' + BATH_X + ' ' + (BATH_TOP + 12) + ' L' + BATH_X + ' ' + (BATH_BOT - 8) + ' Q' + BATH_X + ' ' + BATH_BOT + ' ' + (BATH_X + 10) + ' ' + BATH_BOT +
           ' L' + (BATH_X + BATH_W - 10) + ' ' + BATH_BOT + ' Q' + (BATH_X + BATH_W) + ' ' + BATH_BOT + ' ' + (BATH_X + BATH_W) + ' ' + (BATH_BOT - 8) +
           ' L' + (BATH_X + BATH_W) + ' ' + (BATH_TOP + 12) + ' Z" fill="#CFE2EC" fill-opacity=".6" stroke="#89A9BA" stroke-width="2"/>';
      s += '<path d="M' + (BATH_X + 2) + ' ' + (BATH_TOP + 12) + ' Q' + (BATH_X + 28) + ' ' + (BATH_TOP + 7) + ' ' + (BATH_X + 56) + ' ' + (BATH_TOP + 12) + ' T' + (BATH_X + 112) + ' ' + (BATH_TOP + 12) + ' T' + (BATH_X + 168) + ' ' + (BATH_TOP + 12) + ' L' + (BATH_X + BATH_W - 2) + ' ' + (BATH_TOP + 12) + '" fill="none" stroke="#8FB7CB" stroke-width="1.3" opacity=".8"/>';
      s += '<path d="M' + (BATH_X - 3) + ' ' + BATH_TOP + ' L' + (BATH_X + BATH_W + 3) + ' ' + BATH_TOP + '" stroke="#89A9BA" stroke-width="2.6" stroke-linecap="round"/>';

      /* ---- the heat shield ---- */
      if (S.shield) {
        /* a tank of water standing between the lamp and the beaker, so it travels with the lamp */
        var SHX = Math.min(lampX + 104, BX - 40);
        s += '<ellipse cx="' + SHX + '" cy="' + (BENCH - 1) + '" rx="28" ry="5" fill="#000" opacity=".09" filter="url(#pwSoft)"/>';
        s += '<path d="M' + (SHX - 18) + ' 176 L' + (SHX - 18) + ' ' + (BENCH - 4) + ' Q' + (SHX - 18) + ' ' + BENCH + ' ' + (SHX - 13) + ' ' + BENCH +
             ' L' + (SHX + 13) + ' ' + BENCH + ' Q' + (SHX + 18) + ' ' + BENCH + ' ' + (SHX + 18) + ' ' + (BENCH - 4) + ' L' + (SHX + 18) + ' 176" fill="url(#pwBath)" fill-opacity=".92" stroke="#7BA0B3" stroke-width="2"/>';
        s += '<path d="M' + (SHX - 16) + ' 192 Q' + (SHX - 8) + ' 188 ' + SHX + ' 192 Q' + (SHX + 8) + ' 196 ' + (SHX + 16) + ' 192 L' + (SHX + 16) + ' ' + (BENCH - 6) + ' L' + (SHX - 16) + ' ' + (BENCH - 6) + ' Z" fill="#CFE6F3" opacity=".8"/>';
        s += '<path d="M' + (SHX - 21) + ' 176 L' + (SHX + 21) + ' 176" stroke="#7BA0B3" stroke-width="2.6" stroke-linecap="round"/>';
        s += '<path d="M' + (SHX + 11) + ' 188 L' + (SHX + 11) + ' ' + (BENCH - 14) + '" stroke="#fff" stroke-width="2.6" opacity=".6" stroke-linecap="round"/>';
        s += '<text x="' + SHX + '" y="168" font-size="10" font-weight="600" fill="#2A2A26" text-anchor="middle">heat shield</text>';
      }

      /* ---- the bench lamp: about two and a half beakers tall, as it is on a bench ---- */
      var SHADE_BOT = 150, SHADE_TOP = 74, SHW = 46;
      s += '<ellipse cx="' + lampX + '" cy="' + (BENCH - 1) + '" rx="36" ry="6" fill="#000" opacity=".11" filter="url(#pwSoft)"/>';
      s += '<path d="M' + (lampX - 34) + ' ' + (BENCH - 2) + ' q34 -11 68 0 z" fill="#8C8A80"/>';
      s += '<rect x="' + (lampX - 34) + '" y="' + (BENCH - 13) + '" width="68" height="11" rx="5.5" fill="#AAA89D" stroke="#7C7A70" stroke-width="1.3"/>';
      s += '<rect x="' + (lampX - 3.5) + '" y="' + SHADE_BOT + '" width="7" height="' + (BENCH - 13 - SHADE_BOT) + '" rx="3.5" fill="#AAA89D" stroke="#7C7A70" stroke-width="1.1"/>';
      s += '<path d="M' + (lampX - SHW) + ' ' + SHADE_BOT + ' L' + (lampX + SHW) + ' ' + SHADE_BOT + ' L' + (lampX + SHW * 0.5) + ' ' + SHADE_TOP + ' L' + (lampX - SHW * 0.5) + ' ' + SHADE_TOP + ' Z" fill="url(#pwShade)" stroke="#6F6D64" stroke-width="1.9" stroke-linejoin="round"/>';
      s += '<path d="M' + (lampX - SHW + 2) + ' ' + (SHADE_BOT - 1) + ' L' + (lampX + SHW - 2) + ' ' + (SHADE_BOT - 1) + '" stroke="#6F6D64" stroke-width="1.6"/>';
      s += '<circle cx="' + lampX + '" cy="' + (SHADE_BOT - 8) + '" r="10" fill="#FFF6D8" stroke="#D9B860" stroke-width="1.3"/>';
      s += '<path d="M' + (lampX - 4) + ' ' + (SHADE_BOT - 5) + ' l4 -7 l4 7" fill="none" stroke="#C99A2E" stroke-width="1.2"/>';
      s += '<circle cx="' + lampX + '" cy="' + (SHADE_BOT - 8) + '" r="32" fill="url(#pwGlow)" opacity="' + (glow * 0.7).toFixed(2) + '"/>';
      s += '<text x="' + lampX + '" y="' + (SHADE_TOP - 10) + '" font-size="11.5" font-weight="600" fill="#2A2A26" text-anchor="middle">lamp</text>';

      /* ---- the ruler ---- */
      var RY = BENCH + 8, rw = rulerEnd - lampX;
      s += '<rect x="' + lampX + '" y="' + RY + '" width="' + rw + '" height="13" rx="2" fill="#F7E9C0" stroke="#C7A64B" stroke-width="1.2"/>';
      for (var t2 = 0; t2 <= rw; t2 += 10) s += '<line x1="' + (lampX + t2) + '" y1="' + RY + '" x2="' + (lampX + t2) + '" y2="' + (RY + (t2 % 50 === 0 ? 9 : 5)) + '" stroke="#AC8D3A" stroke-width="1"/>';
      s += '<text x="' + ((lampX + rulerEnd) / 2) + '" y="' + (RY - 4) + '" font-size="11.5" font-weight="700" fill="#3C3C3C" text-anchor="middle">' + reading().toFixed(1) + ' cm</text>';
      s += '<line x1="' + rulerEnd + '" y1="' + (RY - 2) + '" x2="' + rulerEnd + '" y2="' + (BENCH - 6) + '" stroke="#AC8D3A" stroke-width="1" stroke-dasharray="2 3"/>';

      /* ---- the labels ---- */
      var LAB = [
        { y: 150, to: [TX + TW, TTOP + 12],             t: 'boiling tube', sub: 'inverted — read the volume' },
        { y: 192, to: [THX + 7.6, BTOP + 46],           t: 'thermometer', sub: 'the water’s true temperature' },
        { y: 234, to: [FX + FNECK + 2, FSHOULDER + 4],  t: 'inverted funnel', sub: 'covers the whole sprig' },
        { y: 276, to: [FX + 20, FMOUTH - 30],           t: 'pondweed', sub: 'cut end down' },
        { y: 318, to: [BATH_X + BATH_W, BATH_TOP + 14], t: 'water bath', sub: 'holds temperature steady' }
      ];
      LAB.forEach(function (L) {
        s += '<path d="M' + L.to[0] + ' ' + L.to[1] + ' L' + (LBL - 14) + ' ' + L.y + ' L' + (LBL - 5) + ' ' + L.y + '" fill="none" stroke="#8A8A82" stroke-width="1"/>';
        s += '<circle cx="' + L.to[0] + '" cy="' + L.to[1] + '" r="2.2" fill="#8A8A82"/>';
        s += '<text x="' + LBL + '" y="' + (L.y + 3) + '" font-size="11.5" font-weight="600" fill="#2A2A26">' + esc(L.t) + '</text>';
        s += '<text x="' + LBL + '" y="' + (L.y + 16) + '" font-size="10" fill="#6B6B63">' + esc(L.sub) + '</text>';
      });
      s += '</svg>';
      stage.innerHTML = s;
    }

    function paint() {
      C.forEach(function (c) { rows[c.k].val.textContent = (c.k === 'd' ? reading().toFixed(1) : S[c.k]) + c.unit; rows[c.k].inp.disabled = S.running; });
      chk.disabled = S.running; chk.checked = S.shield;
      ['beaker', 'weed'].forEach(function (k) { measBtns[k].classList.toggle('is-on', S.measureTo === k); measBtns[k].disabled = S.running; });
      paintStage();
      var sf = settleFrac(), temp = waterTemp();
      live.innerHTML =
        '<span class="pw__settle' + (sf < 1 ? ' is-wait' : '') + '">' +
          (sf < 1 ? 'Settling — ' + Math.round(sf * 100) + '%' : 'Settled, ready to count') +
          '<i style="width:' + (sf * 100).toFixed(0) + '%"></i></span>' +
        '<span class="pw__clock">' + (S.running ? S.t + ' s' : (S.t ? 'finished' : 'not started')) + '</span>' +
        '<b>' + S.n + ' bubbles</b>' +
        '<span class="pw__int">light from your reading <b>' + I(reading()).toFixed(2) + '</b> units · water <b class="' + (temp > S.bath + 1.5 ? 'is-hot' : '') + '">' + temp.toFixed(0) + ' °C</b></span>';
      bKeep.disabled = S.running || !S.t;
      bRun.disabled = S.running;
    }

    /* ---- the run ---- */
    var timer = null, RUN_MS = 3000;
    bRun.addEventListener('click', function () {
      if (S.running) return;
      var sfAtStart = settleFrac();
      S.running = true; S.t = 0; S.n = 0; S.gas = 0; S.bubbles = []; paint();
      /* counting before it has settled measures partly the conditions you have just left */
      var blend = sfAtStart < 1 && S.prev && typeof S.prev.r === 'number'
        ? S.prev.r + (realRate() - S.prev.r) * sfAtStart : realRate();
      var err = 1 + (Math.random() - 0.5) * 0.18;
      var oxy = Math.max(0, blend * err);
      var fake = falseRate() * (0.8 + Math.random() * 0.4);
      var target = Math.round(oxy + fake);
      var fakeShare = target > 0 ? fake / (oxy + fake) : 0;
      var t0 = Date.now(), spawned = 0;
      timer = setInterval(function () {
        var frac = Math.min(1, (Date.now() - t0) / RUN_MS);
        S.t = Math.round(frac * 60);
        S.n = Math.round(target * frac);
        /* A STEADY STREAM, not a clump. Spawning one bubble per counted bubble each tick put
           eight or ten at the stem in the same frame, which looked like a blob rather than a
           plant. One bubble every RUN_MS/target milliseconds gives the even procession a real
           piece of pondweed produces, and each is born at its own moment so they stay spaced. */
        var now = Date.now();
        var gap = target > 0 ? RUN_MS / target : 1e9;
        while (spawned < S.n && now - t0 >= (spawned + 1) * gap && S.bubbles.length < 30) {
          spawned++;
          S.bubbles.push({ x: G.FX + (Math.random() * 8 - 4), y: G.CUT, r: 2.1 + Math.random() * 1.7,
                           v: 46 + Math.random() * 14, fake: Math.random() < fakeShare,
                           born: t0 + spawned * gap });
        }
        S.bubbles = S.bubbles.filter(function (b) {
          b.y = G.CUT - (now - b.born) / 1000 * b.v;
          if (b.y < G.FSHOULDER) { b.x += (G.FX - b.x) * 0.22; }  /* funnelled into the neck */
          if (b.y < G.GATHER) { S.gas += 1; return false; }        /* collected in the tube */
          return true;
        });
        if (frac >= 1) { clearInterval(timer); timer = null; S.t = 60; S.n = target; S.running = false; paint(); finish(sfAtStart, fake, target); return; }
        paint();
      }, 40);
    });

    function finish(sfAtStart, fake, target) {
      if (sfAtStart < 0.92) found('settle');
      if (heatGain() > 1.5) found('heat');
      if (fake >= 2.5) found('fake');
      if (S.measureTo === 'beaker') found('ruler');
      if (target <= 3 && I(trueD()) > 0.5) found('dark');
      var same = S.rows.filter(function (r) { return r.d === S.d && r.hco3 === S.hco3 && r.bath === S.bath && r.shield === S.shield; });
      if (same.length && Math.abs(same[same.length - 1].n - target) >= 3) found('size');
    }

    bKeep.addEventListener('click', function () {
      S.rows.push({ d: +reading().toFixed(1), i: I(reading()), hco3: S.hco3, bath: S.bath, shield: S.shield, temp: waterTemp(), n: S.n, meas: S.measureTo });
      paintTable();
    });
    bClear.addEventListener('click', function () { S.rows = []; paintTable(); });

    function paintTable() {
      if (!S.rows.length) { table.innerHTML = ''; return; }
      var by = {};
      S.rows.forEach(function (r) { var k = [r.d, r.hco3, r.bath, r.shield, r.meas].join('|'); (by[k] = by[k] || []).push(r); });
      var body = Object.keys(by).map(function (k) {
        var g = by[k], r0 = g[0];
        var mean = g.reduce(function (a, x) { return a + x.n; }, 0) / g.length;
        var drift = r0.temp - r0.bath;
        return '<tr><td>' + r0.d + '</td><td>' + r0.i.toFixed(2) + '</td><td>' + r0.hco3 + '</td>' +
               '<td>' + r0.bath + (drift > 1.5 ? ' <span class="pw__warn" title="the lamp warmed the water: two variables changed at once">→ ' + r0.temp.toFixed(0) + '</span>' : '') + '</td>' +
               '<td>' + (r0.shield ? 'yes' : '<span class="pw__warn">no</span>') + '</td>' +
               '<td>' + (r0.meas === 'weed' ? 'plant' : '<span class="pw__warn">glass</span>') + '</td>' +
               '<td>' + g.map(function (x) { return x.n; }).join(', ') + '</td><td><b>' + mean.toFixed(1) + '</b></td></tr>';
      }).join('');
      table.innerHTML = '<table class="ctable"><thead><tr><th>Lamp (cm)</th><th>Light (units)</th><th>NaHCO₃ (%)</th>' +
        '<th>Water (°C)</th><th>Shield</th><th>Measured to</th><th>Counts</th><th>Mean</th></tr></thead><tbody>' + body + '</tbody></table>' +
        '<p class="pw__hint">A row is only comparable with another if everything except the one variable is the same — including the column you were not watching.</p>';
    }

    paint(); paintTable();
    var tick = setInterval(function () { if (!S.running && settleFrac() < 1) paint(); }, 220);
    box.__onReset = function () { if (timer) clearInterval(timer); clearInterval(tick); };
    if (spec.onStage) stageWidget(box, stage, spec.title || 'Count the bubbles');
    return box;
  }


  /* ---------- watch: an embedded YouTube film ----------
     These films are not ours, so they are not copied into the repository — they play from
     YouTube, in the page, like any other video on the station.

     Two details that are deliberate. The player is not loaded until somebody presses play: what
     sits on the page is the film's own still with a play button over it, and the iframe is built
     on the click. So a station with three films on it still loads three images rather than three
     copies of YouTube's player, and a reader who never presses play is never handed to Google.
     And when it does load it loads from youtube-nocookie.com, which is YouTube's own no-tracking
     host — same film, no cookie until they choose to watch. */
  function watch(spec) {
    var id = spec.id || (String(spec.url || '').match(/[?&]v=([A-Za-z0-9_-]+)/) || [])[1] || '';
    var f = h('figure', 'ytv');
    var frame = h('div', 'ytv__frame');

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'ytv__poster';
    btn.setAttribute('aria-label', 'Play: ' + (spec.title || 'video') + ' (on YouTube)');
    var still = new Image();
    still.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    still.alt = ''; still.loading = 'lazy'; still.className = 'ytv__still';
    still.addEventListener('error', function () { btn.classList.add('is-bare'); });
    btn.appendChild(still);
    btn.appendChild(h('span', 'ytv__btn', '▶'));
    btn.appendChild(h('span', 'ytv__over', esc(spec.title || '')));
    btn.addEventListener('click', function () {
      var ifr = document.createElement('iframe');
      ifr.className = 'ytv__ifr';
      ifr.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      ifr.title = spec.title || 'Video';
      ifr.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      ifr.setAttribute('allowfullscreen', '');
      ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      frame.innerHTML = ''; frame.appendChild(ifr);
    });
    frame.appendChild(btn);
    f.appendChild(frame);

    f.appendChild(h('figcaption', 'media__cap',
      '<span class="kindtag">' + esc(spec.kind || 'Video') + '</span> ' + markCap(spec.text || '') +
      ' <a class="media__credit" href="' + esc(spec.url) + '" target="_blank" rel="noopener">' +
      esc(spec.by || '') + ', on YouTube</a>'));
    return f;
  }

  /* ---------- starchtest ----------
     The test on its own proves nothing, so there are four leaves to choose between and each one
     carries a different treatment. Every one of them spent 48 hours in the dark first — the step
     students leave out of the answer — so the dark leaf is here as a leaf you can actually test
     rather than as a sentence about a control. The four steps never change; only the leaf that
     goes in and the pattern that comes out. */
  function starchtest(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'The starch test', spec.ask, 'Choose a leaf, then press the steps'));

    var LEAVES = [
      { k: 'dark', chip: 'Kept in the dark', sub: 'the control',
        before: 'Every plant here stood in the dark for 48 hours first, so that its leaves used up the starch they already held. This one was then picked and tested straight away.',
        fresh: 'a green leaf from the plant kept in the dark',
        out: 'no blue-black anywhere: orange-brown all over',
        res: 'No starch at all.',
        say: 'The de-starching worked, and that is what makes the other three worth anything. It shows the leaves began with no starch, so any starch found in them afterwards was made during the experiment.' },

      { k: 'foil', chip: 'Foil over part', sub: 'is light needed?',
        before: 'De-starched in the dark, then a strip of aluminium foil was clipped across the middle of this leaf and the plant stood in the light for 48 hours. The foil is taken off just before the test.',
        fresh: 'a green leaf with a strip of foil clipped across it',
        out: 'blue-black, except a pale strip where the foil was',
        res: 'Blue-black everywhere except the covered strip.',
        say: 'Light is needed. Both parts are on the <b>same leaf</b>, so they had the same water, the same carbon dioxide, the same temperature and the same chlorophyll. Light is the only thing the covered strip did not get, so light is what it was missing.' },

      { k: 'vari', chip: 'Variegated leaf', sub: 'is chlorophyll needed?',
        before: 'A variegated leaf is green in some places and white in others, and the white cells hold no chlorophyll. De-starched in the dark, then 48 hours in the light. Draw the leaf before you start: the ethanol takes the colour out, and afterwards you cannot tell which part was which.',
        fresh: 'a variegated leaf: green in places, white in others',
        out: 'blue-black wherever the leaf was green, orange-brown where it was white',
        res: 'Blue-black only where the leaf had been green.',
        say: 'Chlorophyll is needed. Again both parts are on one leaf, so the light, the water, the carbon dioxide and the temperature were the same for both. Only the chlorophyll differed.' },

      { k: 'co2', chip: 'Sealed with soda lime', sub: 'is carbon dioxide needed?',
        before: 'De-starched in the dark. Then, still attached to the plant, this leaf was sealed inside a clear plastic bag holding <b>soda lime</b>, which absorbs carbon dioxide. Petroleum jelly round the neck of the bag seals it, and the plant stood in the light for 48 hours. Potassium hydroxide solution does the same job.',
        fresh: 'a green leaf sealed in a bag with soda lime',
        out: 'no blue-black anywhere: orange-brown all over',
        res: 'No starch, although the leaf was in the light the whole time.',
        say: 'Carbon dioxide is needed. This one needs a second leaf to go with it: another leaf on the same plant, bagged and sealed in exactly the same way but with <b>no soda lime</b> inside. That one turns blue-black. Without it you could argue it was the bag that stopped photosynthesis, not the missing carbon dioxide.' },

      /* Not a fifth drawn experiment: Dr Mompel's own class practical, photographed. Its leaves
         were never kept in the dark — they were picked from plants in the sun — so its photographs
         must not appear beside the drawn leaves, where a student would read them as the result of
         the foil, the variegated leaf or the soda lime (Daniel, 27 Sep). */
      { k: 'real', photo: true, chip: 'New and old leaves', sub: 'the class practical',
        before: 'This is a real class practical, not one of the drawn experiments. These leaves were <b>not</b> kept in the dark: all three were picked from plants growing in the sun. One is a new green leaf; the other two are old leaves, one red and one yellow, that had lost most of their chlorophyll.',
        res: 'The new leaf turned blue-black all over; the old leaves turned orange-brown with darker patches.',
        say: 'The new green leaf was full of starch. The old leaves still held a little: with most of their chlorophyll gone they made little new starch, and before a leaf falls the plant breaks down the starch it holds and carries the sugar away in the phloem. On the yellow leaf the darker patches are where it was still green.' }
    ];

    var STEPS = [
      { t: 'Boil the leaf in water', why: 'Kills the leaf and stops its reactions, breaks the cell membranes so the iodine can get in later, and softens it.' },
      { t: 'Boil it in ethanol, in a water bath', why: 'Ethanol dissolves the chlorophyll out of the leaf, so the colour change can be seen. A water bath, because ethanol catches fire — never over a flame.' },
      { t: 'Rinse in warm water', why: 'Ethanol makes the leaf brittle; warm water softens it so it can be spread flat.' },
      { t: 'Add iodine solution', why: 'Iodine solution is orange-brown. Where there is starch it turns blue-black.' }
    ];

    var CAP = ['', 'soft and limp; the reactions have stopped',
               'pale: the chlorophyll is now in the ethanol',
               'softened again and spread flat, ready for the iodine', ''];

    /* The class practical's photographs, one per stage, shown in place of the drawing when (and
       only when) "New and old leaves" is chosen. There is no photograph of the leaves just after
       boiling in water, so that stage keeps the one before and says so. */
    var SHOT = [
      { img: 'starch-leaves', cap: 'One new green leaf and two old leaves, one red and one yellow, all picked in the sun.' },
      { img: 'starch-leaves', cap: 'Boiled in water, the leaves go soft and limp. This step was not photographed.' },
      { img: 'starch-boil', tall: true, cap: 'Boiling in ethanol, in a water bath: the ethanol turns green because the chlorophyll is leaving the leaves.' },
      { img: 'starch-decolourised', cap: 'Rinsed: the green is gone. The new leaf is pale, the red leaf almost white, and the yellow leaf keeps its yellow.' },
      { img: 'starch-iodine', cap: 'After iodine solution.' }
    ];

    /* one leaf shape, drawn five times over; regions are cut out of it with a clip path so the
       margin of a variegated leaf and the strip under the foil are the same blade, not a
       second drawing laid on top */
    var BLADE = 'M20 138 C30 58 100 18 180 20 C180 88 120 143 20 138 Z';
    var RIB   = 'M22 136 C70 98 130 58 178 22';
    var VEINS = 'M58 108 C78 94 98 88 116 90 M78 94 C88 78 102 64 120 58 M106 76 C118 68 136 60 150 56';
    var STRIP = 'M9 -2 L49 -32 L191 160 L151 190 Z';                  /* the band of leaf the foil covered */

    /* The green of a variegated leaf, laid out along the midrib rather than scaled off the
       outline. A scaled outline gives an even border, and nothing about a real variegated
       leaf is even: the green runs out to the margin in places and pulls right back in
       others, with islands of white stranded in the green and islands of green out in the
       white. The two tables below are how far the green reaches on each side of the midrib,
       from the base to the tip — they are the drawing. */
    function ribAt(t) {
      var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
      return [a * 22 + b * 70 + c * 130 + d * 178, a * 136 + b * 98 + c * 58 + d * 22];
    }
    var NRM = [0.596, 0.808];                    /* across the leaf, towards the lower edge */
    var V_HI = [5, 19, 31, 20, 34, 25, 13, 28, 34, 17, 4];
    var V_LO = [5, 15, 27, 35, 18, 32, 24, 12, 29, 23, 5];
    /* stranded patches: [where along the leaf, how far across, radii, tilt] */
    var V_WHITE = [[0.30, -7, 7, 4.5, -32], [0.53, 11, 6, 4, 20], [0.74, -5, 5.5, 3.5, -40]];
    var V_GREEN = [[0.36, -38, 8, 5, -30], [0.60, 40, 9, 5.5, 25], [0.84, 31, 7, 4.5, 15]];

    function smooth(p) {                         /* closed Catmull-Rom, written out as cubics */
      var n = p.length, d = 'M' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1), i;
      for (i = 0; i < n; i++) {
        var q0 = p[(i - 1 + n) % n], q1 = p[i], q2 = p[(i + 1) % n], q3 = p[(i + 2) % n];
        d += 'C' + (q1[0] + (q2[0] - q0[0]) / 6).toFixed(1) + ' ' + (q1[1] + (q2[1] - q0[1]) / 6).toFixed(1) +
             ' ' + (q2[0] - (q3[0] - q1[0]) / 6).toFixed(1) + ' ' + (q2[1] - (q3[1] - q1[1]) / 6).toFixed(1) +
             ' ' + q2[0].toFixed(1) + ' ' + q2[1].toFixed(1);
      }
      return d + 'Z';
    }
    var VARI = (function () {
      var up = [], dn = [], i, t, m;
      for (i = 0; i < V_HI.length; i++) {
        t = i / (V_HI.length - 1); m = ribAt(t);
        up.push([m[0] - NRM[0] * V_HI[i], m[1] - NRM[1] * V_HI[i]]);
        dn.push([m[0] + NRM[0] * V_LO[i], m[1] + NRM[1] * V_LO[i]]);
      }
      return smooth(up.concat(dn.reverse()));
    }());
    function patches(list, fill, stroke) {
      return list.map(function (b) {
        var m = ribAt(b[0]), x = m[0] + NRM[0] * b[1], y = m[1] + NRM[1] * b[1];
        return '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + b[2] + '" ry="' + b[3] +
               '" transform="rotate(' + b[4] + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + fill +
               (stroke ? '" stroke="' + stroke + '" stroke-width="1' : '') + '"/>';
      }).join('');
    }

    var GREEN = ['#5DBF6E', '#2A6B3B'], DULL = ['#8CBE95', '#4E7A55'],
        PALE  = ['#F3F0E4', '#B9B29C'], WHITE = ['#F2EEDC', '#93A07B'],
        DARK  = ['#1E2140', '#0E1030'], IOD   = ['#CE9A55', '#94622A'];

    function look(k, st) {
      /* [blade, region] where region is the variegated middle or the covered strip */
      if (st === 0) return k === 'vari' ? [WHITE, GREEN] : [GREEN, null];
      if (st === 1) return k === 'vari' ? [WHITE, DULL] : [DULL, null];
      if (st === 2 || st === 3) return [PALE, null];
      if (k === 'foil') return [DARK, IOD];
      if (k === 'vari') return [IOD, DARK];
      return [IOD, null];                      /* the dark leaf and the sealed one: no starch anywhere */
    }

    function draw(k, st) {
      var pair = look(k, st), base = pair[0], reg = pair[1];
      var ghost = (st === 2 || st === 3) && (k === 'vari' || k === 'foil');
      var s = '<svg viewBox="0 0 200 156" class="st__svg" role="img" aria-label="' +
        esc(st === 0 ? LEAVES.filter(function (l) { return l.k === k; })[0].fresh
          : st === 4 ? LEAVES.filter(function (l) { return l.k === k; })[0].out : CAP[st]) + '">';
      s += '<defs><clipPath id="stClip"><path d="' + BLADE + '"/></clipPath>' +
           '<pattern id="stFoil" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">' +
           '<rect width="6" height="6" fill="#C9CCD1"/><line x1="0" y1="0" x2="0" y2="6" stroke="#AEB2B8" stroke-width="2"/></pattern></defs>';
      s += '<path d="' + BLADE + '" fill="' + base[0] + '" stroke="' + base[1] + '" stroke-width="1.6" stroke-linejoin="round"/>';
      if (reg) {
        s += '<g clip-path="url(#stClip)">';
        s += k === 'vari'
          ? '<path d="' + VARI + '" fill="' + reg[0] + '" stroke="' + reg[1] + '" stroke-width="1.2"/>' +
            patches(V_WHITE, base[0], base[1]) + patches(V_GREEN, reg[0], reg[1])
          : '<path d="' + STRIP + '" fill="' + reg[0] + '"/>';
        s += '</g>';
      }
      if (ghost) {
        s += '<g clip-path="url(#stClip)" fill="none" stroke="#A79E86" stroke-width="1.5" stroke-dasharray="5 4">';
        s += k === 'vari' ? '<path d="' + VARI + '"/>' + patches(V_GREEN, 'none', '#A79E86') : '<path d="' + STRIP + '"/>';
        s += '</g>';
      }
      var vc = st >= 2 && st <= 3 ? '#CFC8B2' : st === 4 ? 'none' : base[1];
      if (vc !== 'none') {
        s += '<path d="' + RIB + '" fill="none" stroke="' + vc + '" stroke-width="1.3"/>';
        s += '<path d="' + VEINS + '" fill="none" stroke="' + vc + '" stroke-width="1" opacity=".7"/>';
      }
      s += '<path d="M8 150 C12 146 16 142 21 138" fill="none" stroke="' +
           (st >= 2 ? '#C9C2AA' : base[1]) + '" stroke-width="3.4" stroke-linecap="round"/>';
      if (st === 0 && k === 'foil') {
        s += '<g clip-path="url(#stClip)"><path d="' + STRIP + '" fill="url(#stFoil)" stroke="#8E939A" stroke-width="1.4"/></g>';
      }
      if (st === 0 && k === 'co2') {
        s += '<rect x="12" y="9" width="180" height="138" rx="8" fill="#DCEAF2" fill-opacity=".3" stroke="#8FB6C8" stroke-width="1.6" stroke-dasharray="6 4"/>';
        s += '<rect x="131" y="115" width="55" height="23" rx="4" fill="#E8E2CF" stroke="#A79A74" stroke-width="1.3"/>';
        s += '<text x="158.5" y="130" font-size="8" fill="#6E6346" text-anchor="middle" font-family="ui-monospace,monospace">soda lime</text>';
        s += '<ellipse cx="14" cy="145" rx="7" ry="4.4" transform="rotate(-42 14 145)" fill="#F2E7CD" stroke="#B6A472" stroke-width="1.2"/>';
      }
      if (st === 0 && k === 'dark') {
        s += '<rect x="0" y="0" width="200" height="156" rx="6" fill="#2B3348" opacity=".22"/>';
        s += '<rect x="130" y="8" width="58" height="20" rx="4" fill="#2B3348" opacity=".82"/>';
        s += '<text x="159" y="21.5" font-size="8.5" fill="#EDEBE3" text-anchor="middle" font-family="ui-monospace,monospace">no light</text>';
      }
      return s + '</svg>';
    }

    /* ---- the parts of the widget ---- */
    var pick = h('div', 'st__pick'), before = h('p', 'st__before'),
        wrap = h('div', 'st'), left = h('div', 'st__leaf'), figure = h('div', 'st__fig'),
        cap = h('p', 'st__cap'), right = h('ol', 'st__steps'), res = h('div', 'st__res'),
        cmp = h('figure', 'st__cmp');
    left.appendChild(figure); left.appendChild(cap);
    wrap.appendChild(left); wrap.appendChild(right);
    res.hidden = true;
    cmp.hidden = true;

    /* Once the real practical is finished, its three stages appear side by side, so they can be
       compared without starting again. Each photograph is turned and scaled so the big leaf sits in
       the same place in all three; the other two leaves were re-placed by hand between the
       photographs, so they line up less exactly. The words are in the result above the strip. */
    var CMP = [
      { img: 'starch-cmp-before', h: 'With their colour' },
      { img: 'starch-cmp-clear',  h: 'Colour removed' },
      { img: 'starch-cmp-iodine', h: 'After iodine' }
    ];
    cmp.innerHTML = '<div class="st__cmprow">' + CMP.map(function (c, i) {
      return '<div class="st__cmpcell"><div class="st__cmph"><span class="n">' + (i + 1) + '</span>' + esc(c.h) + '</div>' +
        '<picture><source srcset="assets/photos/' + c.img + '-900.webp" type="image/webp">' +
        '<img src="assets/photos/' + c.img + '-900.jpg" width="600" height="714" loading="lazy" alt="The new and old leaves: ' + esc(c.h.toLowerCase()) + '"></picture></div>';
    }).join('') + '</div>' +
      '<figcaption>The same three leaves at each stage, side by side.</figcaption>';

    var leaf = LEAVES[0], at = 0, view = null, btns = [], steps = [];

    /* two groups, so the difference is plain before anything is pressed: four drawn experiments,
       each de-starched in the dark first, and one real practical in photographs */
    [['Drawn experiments', 'each kept in the dark first', LEAVES.filter(function (l) { return !l.photo; })],
     ['Real photographs', '', LEAVES.filter(function (l) { return l.photo; })]].forEach(function (g) {
      var grp = h('div', 'st__pickgrp' + (g[2][0] && g[2][0].photo ? ' st__pickgrp--real' : ''));
      grp.appendChild(h('div', 'st__pickh', esc(g[0]) + (g[1] ? ' <span>· ' + esc(g[1]) + '</span>' : '')));
      var row = h('div', 'st__pickrow');
      g[2].forEach(function (l) {
        var b = h('button', 'st__leafbtn' + (l.photo ? ' st__leafbtn--real' : ''), '<span>' + esc(l.chip) + '</span><small>' + esc(l.sub) + '</small>');
        b.type = 'button';
        b.addEventListener('click', function () { leaf = l; at = 0; view = null; paint(); });
        b.__leaf = l;
        btns.push(b); row.appendChild(b);
      });
      grp.appendChild(row); pick.appendChild(grp);
    });

    STEPS.forEach(function (s, i) {
      var li = h('li', 'st__step');
      var b = h('button', 'st__btn', '<span class="n">' + (i + 1) + '</span>' + esc(s.t)); b.type = 'button';
      var why = h('small', 'st__why', esc(s.why)); why.hidden = true;
      b.addEventListener('click', function () {
        if (i < at) { view = (view === i + 1 && at !== i + 1) ? null : i + 1; paint(); return; }   /* look back */
        if (i !== at) { toast('Do step ' + (at + 1) + ' first.'); return; }
        at = i + 1; view = null; paint();
      });
      li.appendChild(b); li.appendChild(why);
      steps.push({ li: li, why: why }); right.appendChild(li);
    });

    function paint() {
      btns.forEach(function (b) { b.classList.toggle('is-on', b.__leaf === leaf); });
      before.innerHTML = '<b>Before the test:</b> ' + leaf.before;
      var v = view == null ? at : view, back = v < at ? '<b>After step ' + v + ':</b> ' : '';
      wrap.classList.toggle('st--real', !!leaf.photo);
      if (leaf.photo) {
        /* the real practical: its photograph stands where the drawing does */
        var sh = SHOT[v];
        figure.innerHTML = '<picture><source srcset="assets/photos/' + sh.img + '-900.webp" type="image/webp">' +
          '<img class="st__photo' + (sh.tall ? ' st__photo--tall' : '') + '" src="assets/photos/' + sh.img + '-900.jpg" alt="' + esc(sh.cap) + '"></picture>';
        cap.innerHTML = back + esc(sh.cap);
      } else {
        figure.innerHTML = draw(leaf.k, v);
        cap.innerHTML = back + esc(v === 0 ? leaf.fresh : v === 4 ? leaf.out : CAP[v]);
      }
      steps.forEach(function (s, i) {
        s.li.classList.toggle('is-done', i < at);
        s.li.classList.toggle('is-view', i + 1 === v && v < at);
        s.why.hidden = i >= at;
      });
      res.hidden = at < STEPS.length;
      cmp.hidden = !(leaf.photo && at === STEPS.length);
      if (at === STEPS.length) res.innerHTML = '<b>' + esc(leaf.res) + '</b> ' + leaf.say;
    }

    box.appendChild(pick); box.appendChild(before); box.appendChild(wrap); box.appendChild(res); box.appendChild(cmp);
    paint();
    return box;
  }
  function toast(m) { var t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 2200); }

  /* ---------- indicator: two tubes, and whether the pair is a fair test ----------
     Four tubes that each had their own settings was incoherent — nothing stopped a reader making
     all four identical, and then there was nothing to compare. Two tubes, set freely, is the real
     shape of the experiment: you choose ONE comparison and you have to be able to say what it
     shows.

     So the verdict is on the PAIR, not on the tubes. Change one thing between them and it names
     what that pair proves. Change two and it says so, because a pair differing in two ways proves
     nothing whichever way the colours come out — which is the whole idea of a controlled
     comparison, and much harder to teach from a sentence than from a reader doing it. */
  function indicator(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'Hydrogencarbonate indicator',
      spec.ask || 'Two tubes. Set each one, then read what the pair does — and does not — prove.',
      'Compare two tubes'));

    var COL = { purple: '#8E63B8', orange: '#E2733A', yellow: '#E3C63C' };
    var WHERE = { light: 'bright light', dim: 'dim light', dark: 'the dark' };
    var T = [{ what: 'algae', where: 'light' }, { what: 'none', where: 'light' }];

    function readOf(t) {
      if (t.what === 'none') return { c: 'orange', name: 'orange-red', say: 'no change' };
      if (t.where === 'light') return { c: 'purple', name: 'purple', say: 'carbon dioxide down' };
      if (t.where === 'dark') return { c: 'yellow', name: 'yellow', say: 'carbon dioxide up' };
      return { c: 'orange', name: 'orange-red', say: 'no NET change' };
    }

    /* what the pair, taken together, is evidence for */
    function verdict() {
      var a = T[0], b = T[1];
      var sameWhat = a.what === b.what, sameWhere = a.where === b.where;
      if (sameWhat && sameWhere) return { ok: false, head: 'The two tubes are identical.',
        body: 'There is nothing to compare. A comparison needs exactly one thing to differ between them.' };
      if (!sameWhat && !sameWhere) return { ok: false, head: 'Two things differ at once.',
        body: 'The tubes have different contents AND stand in different light. If the colours are different you cannot say which of the two caused it. Change one thing only — that is what makes it a <b>fair test</b>.' };
      if (a.what === 'none' && b.what === 'none') return { ok: false, head: 'Neither tube has anything living in it.',
        body: 'Nothing can add or remove carbon dioxide, so neither tube can change. You need algae in at least one of them.' };
      if (sameWhere) {                                   /* plant against no plant */
        var w = WHERE[a.where];
        return { ok: true, head: 'A fair test: algae against no algae, both in ' + w + '.',
          body: 'This is the pair that shows the colour change was caused by the <b>algae</b> and not by the light, the warmth or the glass. The tube with nothing in it is the <b>control</b>, and every version of this experiment needs one.' };
      }
      /* same contents, different light */
      if (a.what === 'none') return { ok: false, head: 'Two empty tubes in different light.',
        body: 'Neither can change, so the pair shows only that light alone does not affect the indicator. True, but not what the experiment is for — put algae in them.' };
      var pair = [a.where, b.where].sort().join('+');
      if (pair === 'dark+light') return { ok: true, head: 'A fair test: the same algae, bright light against darkness.',
        body: 'Purple against yellow. In the light photosynthesis outruns respiration and carbon dioxide falls; in the dark there is no photosynthesis at all, only <b>respiration</b>, so carbon dioxide rises. The dark tube is the one that proves plants respire — the part students forget.' };
      if (pair === 'dim+light') return { ok: true, head: 'A fair test: the same algae, bright light against dim.',
        body: 'Purple against orange-red. Both tubes are photosynthesising and respiring; only the rate of photosynthesis differs. The dim tube has reached its <b>compensation point</b> — the two processes are equal, so there is no NET change. "No colour change" is not "nothing happening".' };
      return { ok: true, head: 'A fair test: the same algae, dim light against darkness.',
        body: 'Orange-red against yellow. In the dark only respiration runs, so carbon dioxide rises. In dim light photosynthesis has caught up with respiration exactly — the <b>compensation point</b> — so the concentration holds steady. The difference between the two tubes is photosynthesis.' };
    }

    var stage = h('div', 'ind__stage');
    box.appendChild(stage);
    var grid = h('div', 'ind__grid');
    box.appendChild(grid);
    var sayEl = h('div', 'ind__verdict');
    box.appendChild(sayEl);

    function paintStage() {
      var W = 460, H = 248, xs = [150, 310];
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Two boiling tubes of hydrogencarbonate indicator, one holding algal balls">';
      s += '<defs><linearGradient id="indGlass" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset=".2" stop-color="#fff" stop-opacity=".04"/>' +
        '<stop offset=".82" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".26"/></linearGradient>' +
        '<filter id="indSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6"/></filter></defs>';
      T.forEach(function (t, i) {
        var cx = xs[i], r = readOf(t);
        var TW = 52, TX = cx - TW / 2, TTOP = 42, TBOT = 202, LIQ = 74;
        s += '<ellipse cx="' + cx + '" cy="' + (TBOT + 7) + '" rx="25" ry="4.5" fill="#000" opacity=".08" filter="url(#indSoft)"/>';
        s += '<path d="M' + TX + ' ' + TTOP + ' L' + TX + ' ' + (TBOT - 20) + ' Q' + TX + ' ' + TBOT + ' ' + cx + ' ' + TBOT +
             ' Q' + (TX + TW) + ' ' + TBOT + ' ' + (TX + TW) + ' ' + (TBOT - 20) + ' L' + (TX + TW) + ' ' + TTOP + '" fill="#F4FAFD" stroke="#7BA0B3" stroke-width="2.4"/>';
        s += '<path d="M' + (TX + 2) + ' ' + LIQ + ' Q' + cx + ' ' + (LIQ - 5) + ' ' + (TX + TW - 2) + ' ' + LIQ +
             ' L' + (TX + TW - 2) + ' ' + (TBOT - 21) + ' Q' + (TX + TW - 2) + ' ' + (TBOT - 2) + ' ' + cx + ' ' + (TBOT - 2) +
             ' Q' + (TX + 2) + ' ' + (TBOT - 2) + ' ' + (TX + 2) + ' ' + (TBOT - 21) + ' Z" fill="' + COL[r.c] + '" fill-opacity=".82"/>';
        if (t.what === 'algae') {
          [[cx - 13, 182], [cx + 1, 186], [cx + 15, 181], [cx - 5, 172], [cx + 10, 169], [cx - 16, 169], [cx + 2, 174]].forEach(function (b, k) {
            s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="6.6" fill="' + (k % 2 ? '#4F9E56' : '#5CB165') + '" stroke="#2F7040" stroke-width="1"/>';
            s += '<circle cx="' + (b[0] - 2.1) + '" cy="' + (b[1] - 2.3) + '" r="1.9" fill="#BFE8C2" opacity=".8"/>';
          });
        }
        s += '<path d="M' + (TX - 4) + ' ' + TTOP + ' L' + (TX + TW + 4) + ' ' + TTOP + ' L' + (TX + TW) + ' ' + (TTOP - 18) + ' L' + TX + ' ' + (TTOP - 18) + ' Z" fill="#D8C3A0" stroke="#A88C5F" stroke-width="1.6" stroke-linejoin="round"/>';
        s += '<path d="M' + TX + ' ' + TTOP + ' L' + TX + ' ' + (TBOT - 20) + ' Q' + TX + ' ' + TBOT + ' ' + cx + ' ' + TBOT +
             ' Q' + (TX + TW) + ' ' + TBOT + ' ' + (TX + TW) + ' ' + (TBOT - 20) + ' L' + (TX + TW) + ' ' + TTOP + '" fill="url(#indGlass)"/>';
        s += '<path d="M' + (TX + 9) + ' ' + (LIQ + 14) + ' L' + (TX + 9) + ' ' + (TBOT - 42) + '" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>';
        if (t.where === 'dark') {
          s += '<rect x="' + (TX - 4) + '" y="88" width="' + (TW + 8) + '" height="82" rx="2" fill="#C9CCD1" stroke="#93989F" stroke-width="1.5"/>';
          for (var f = 0; f < 6; f++) s += '<line x1="' + (TX + f * 10) + '" y1="90" x2="' + (TX - 2 + f * 10) + '" y2="168" stroke="#AEB2B8" stroke-width="1"/>';
          s += '<text x="' + cx + '" y="81" font-size="9.5" fill="#6B6F75" text-anchor="middle" font-family="ui-monospace,monospace">FOIL</text>';
        } else {
          var lum = t.where === 'light' ? 1 : 0.34;
          s += '<circle cx="' + cx + '" cy="16" r="12" fill="#FFE9A8" opacity="' + lum.toFixed(2) + '"/>';
          for (var a2 = 0; a2 < 8; a2++) {
            var an = a2 * 45 * Math.PI / 180;
            s += '<line x1="' + (cx + Math.cos(an) * 14).toFixed(1) + '" y1="' + (16 + Math.sin(an) * 14).toFixed(1) + '" x2="' + (cx + Math.cos(an) * (t.where === 'light' ? 21 : 17)).toFixed(1) + '" y2="' + (16 + Math.sin(an) * (t.where === 'light' ? 21 : 17)).toFixed(1) + '" stroke="#E8B94A" stroke-width="1.8" opacity="' + lum.toFixed(2) + '" stroke-linecap="round"/>';
          }
        }
        s += '<text x="' + cx + '" y="' + (H - 16) + '" font-size="12.5" font-weight="700" fill="' + COL[r.c] + '" text-anchor="middle">' + esc(r.name) + '</text>';
        s += '<text x="' + cx + '" y="' + (H - 3) + '" font-size="10" fill="#6B6B63" text-anchor="middle">' + esc(r.say) + '</text>';
      });
      stage.innerHTML = s;
    }

    function paintGrid() {
      grid.innerHTML = '';
      T.forEach(function (t, i) {
        var card = h('div', 'ind__card');
        card.innerHTML = '<span class="ind__n">Tube ' + (i + 1) + '</span>' +
          '<label>In it <select data-k="what"><option value="algae">algal balls</option><option value="none">nothing</option></select></label>' +
          '<label>Kept in <select data-k="where"><option value="light">bright light</option><option value="dim">dim light</option><option value="dark">the dark</option></select></label>';
        card.querySelector('[data-k="what"]').value = t.what;
        card.querySelector('[data-k="where"]').value = t.where;
        card.querySelectorAll('select').forEach(function (sel) {
          sel.addEventListener('change', function () { t[sel.getAttribute('data-k')] = sel.value; paintAll(); });
        });
        grid.appendChild(card);
      });
    }

    function paintVerdict() {
      var v = verdict();
      sayEl.className = 'ind__verdict' + (v.ok ? ' is-ok' : ' is-no');
      sayEl.innerHTML = '<b>' + esc(v.head) + '</b> <span class="ind__vbody">' + v.body + '</span>';
    }

    function paintAll() { paintStage(); paintVerdict(); }
    paintGrid(); paintAll();
    box.appendChild(h('p', 'widget__note', 'The indicator starts orange-red, the colour it takes with the carbon dioxide in ordinary air, and answers one question only: has the carbon dioxide gone up, down, or not changed? Try to build a pair that shows the algae photosynthesise; then one that shows they respire; then one that proves the algae caused it.'));
    box.__onReset = function () { T[0] = { what: 'algae', where: 'light' }; T[1] = { what: 'none', where: 'light' }; };
    if (spec.onStage) stageWidget(box, stage, spec.title || 'Hydrogencarbonate indicator');
    return box;
  }

  /* ---------- potometer: the practical, set up and run as many times as you like ----------
     A bubble potometer drawn as the bench has it — the shoot in an airtight joint, the
     capillary tube on its scale, the reservoir with its tap, the beaker at the far end — with
     the conditions round the shoot set one at a time or together, a clock you set, a bubble
     that moves the distance the shoot's uptake gives it while you watch, a table that fills
     as you record runs, a mean whenever a condition is repeated, and a graph that picks its
     own x-axis from whichever factor you changed. The rates are a model built to be fair to
     the biology (the widget says so), not measured data. */
  var PO_SPECIES = [
    { id: 'bean',      name: 'French bean',   base: 3.2, lower: .7, d50: 4.0, note: 'broad, thin leaves',
      leaf: { kind: 'heart', scale: 1.05, fill: '#5DBF6E', stroke: '#2A6B3B' } },
    { id: 'sunflower', name: 'Sunflower',     base: 4.4, lower: .6, d50: 4.2, note: 'very large leaves',
      leaf: { kind: 'heart', scale: 1.3, fill: '#4FAE5E', stroke: '#245B33', rough: true } },
    { id: 'geranium',  name: 'Geranium',      base: 2.6, lower: .75, d50: 4.6, note: 'soft, hairy, rounded leaves',
      leaf: { kind: 'round', scale: .9, fill: '#7CC46A', stroke: '#3F7F3A' } },
    { id: 'privet',    name: 'Privet',        base: 1.7, lower: .97, d50: 6.2, note: 'small, glossy, waxy leaves',
      leaf: { kind: 'oval', scale: .72, fill: '#3F8F4E', stroke: '#1F5A2C', gloss: true } },
    { id: 'ivy',       name: 'Ivy',           base: 1.5, lower: .97, d50: 6.8, note: 'tough, waxy, lobed leaves',
      leaf: { kind: 'lobed', scale: .95, fill: '#3E8A4A', stroke: '#1F5A2C', gloss: true, paleVeins: true } },
    { id: 'marram',    name: 'Marram grass',  base: 0.5, lower: .03, d50: 9.5, note: 'narrow leaves, rolled into tubes',
      leaf: { kind: 'grass', scale: 1.2, fill: '#9DB884', stroke: '#5E7A4B' } }
  ];
  var PO_WIND = ['still air', 'a gentle breeze', 'fan on low', 'fan on high'];
  var PO_WINDF = [1, 1.5, 1.85, 2.05];   /* a rise that levels off: a fan thins the still air round the leaf; a stronger fan has little left to thin */
  var PO_GREASE = [['none', 'no grease'], ['upper', 'grease on the upper surface'], ['lower', 'grease on the lower surface'], ['both', 'grease on both surfaces']];
  /* a greased surface keeps only the other surface's share of the stomata (`lower` is the share underneath: nearly all on privet and ivy,
     two thirds or so on bean, sunflower and geranium, almost none on marram, whose stomata line the inside of the rolled leaf), plus a little loss through the cuticle */
  function poGreaseF(sp, g) { var lower = sp.lower == null ? .95 : sp.lower, cut = .05; return g === 'upper' ? cut + (1 - cut) * lower : g === 'lower' ? cut + (1 - cut) * (1 - lower) : g === 'both' ? cut : 1; }
  var PO_MM = 4.2, PO_X0 = 108, PO_STEM = 574, PO_BORE_R = 0.5;   /* the scale's 0 mark, and the shoot's stem, in the drawing's units */
  var PO_STATE = { runs: [], pos: 0, set: null, shoot: 1, shootF: .84 + Math.random() * .32, unlocked: false, line: 0, lineNames: [], hidden: [], dots: true, style: 'igcse', iv: null, err: 'none', mode: 'igcse', shootFs: {} };
  try { if (sessionStorage.getItem('plants-lab.potometer.unlocked') === '1') PO_STATE.unlocked = true; } catch (e) {}
  /* the bench, the table and the shoot survive a reload (the tab's own storage; closing the tab clears it) */
  function poSpecies(id) { return PO_SPECIES.filter(function (q) { return q.id === id; })[0]; }
  try {
    var PO_SAVED = JSON.parse(sessionStorage.getItem('plants-lab.potometer') || 'null');
    if (PO_SAVED && PO_SAVED.runs) {
      PO_SAVED.runs = PO_SAVED.runs.filter(function (r) { return r && r.s && poSpecies(r.s.sp && r.s.sp.id); });
      PO_SAVED.runs.forEach(function (r) { r.s.sp = poSpecies(r.s.sp.id); });
      if (PO_SAVED.set) { PO_SAVED.set.sp = poSpecies(PO_SAVED.set.sp && PO_SAVED.set.sp.id); if (!PO_SAVED.set.sp) PO_SAVED.set = null; }
      PO_STATE.runs = PO_SAVED.runs; PO_STATE.set = PO_SAVED.set; PO_STATE.pos = +PO_SAVED.pos || 0; PO_STATE.shoot = +PO_SAVED.shoot || 1; PO_STATE.shootF = +PO_SAVED.shootF || 1; PO_STATE.err = PO_SAVED.err || 'none'; PO_STATE.line = +PO_SAVED.line || 0; PO_STATE.lineNames = PO_SAVED.lineNames || []; PO_STATE.hidden = PO_SAVED.hidden || []; PO_STATE.dots = PO_SAVED.dots !== false;
      /* style and iv were written by poPersist and never read back: a reload dropped an IB table to IGCSE and forgot the declared independent variable */
      PO_STATE.style = PO_SAVED.style === 'ib' ? 'ib' : 'igcse'; PO_STATE.iv = PO_SAVED.iv || null;
      /* a table saved before the bench had modes: read the mode off the runs, so nobody's rows are hidden from them */
      PO_STATE.shootFs = PO_SAVED.shootFs || {};
      PO_STATE.mode = PO_SAVED.mode === 'full' || PO_SAVED.mode === 'igcse' ? PO_SAVED.mode
        : (PO_STATE.runs.some(function (r) { return r.s && (r.s.grease !== 'none' || r.s.joint === 'open' || (r.s.shoot || 1) !== ((PO_STATE.runs[0].s || {}).shoot || 1)); }) ? 'full' : 'igcse');
    }
  } catch (e) {}
  if (PO_STATE.shootFs[PO_STATE.shoot] == null) PO_STATE.shootFs[PO_STATE.shoot] = PO_STATE.shootF;
  function poPersist() {
    try { sessionStorage.setItem('plants-lab.potometer', JSON.stringify({ runs: PO_STATE.runs, pos: PO_STATE.pos, set: PO_STATE.set, shoot: PO_STATE.shoot, shootF: PO_STATE.shootF, err: PO_STATE.err, line: PO_STATE.line, lineNames: PO_STATE.lineNames, hidden: PO_STATE.hidden, dots: PO_STATE.dots, style: PO_STATE.style, iv: PO_STATE.iv, mode: PO_STATE.mode, shootFs: PO_STATE.shootFs })); } catch (e) {}
  }
  function sha256hex(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); });
  }

  function poLightF(L) { return .15 + .85 * (1 - Math.exp(-L / 35)) / (1 - Math.exp(-100 / 35)); }
  /* temperature: a straight rise as evaporation and diffusion speed up — next to nothing at 0 °C, twice the 20 °C rate at
     40 °C — and then a fall, because above about 40 °C the stomata close and the leaf begins to wilt */
  /* ----- temperature and humidity, as one thing, because they are one thing -----

     Transpiration is evaporation followed by diffusion. It is NOT enzyme-controlled, so it has no
     optimum and no denaturation: the old model rose to a peak at 40 °C and fell away above it,
     which drew an enzyme curve and taught the misconception this lab corrects two stations later.

     What drives it is the VAPOUR PRESSURE DEFICIT — the gap between the saturated air inside the
     leaf and the air outside. Saturation vapour pressure rises very steeply with temperature
     (Tetens' equation, about 7 % per °C near 20 °C), so warming the air widens that gap far faster
     than a straight line, and humidity acts on the same gap rather than as a separate factor.

     What CAN bend the curve over is the plant shutting its stomata when the air gets too dry for
     it — a water-saving response, not heat damage. Every species does it at its own point, and
     that is the difference worth seeing: a thin-leaved bean flattens off by about 40 °C, while
     marram grass, built for a hot dry dune, is still climbing at 50 °C. d50 is the deficit at
     which a species has half-closed.

     Each species is normalised to 1 at 20 °C and 50 % humidity, so `base` still means what it
     meant — the rate on an ordinary bench — and only the SHAPE of the response changes. */
  function poEs(T) { return 0.61078 * Math.exp(17.27 * T / (T + 237.3)); }           /* kPa */
  function poVpd(T, H) { return Math.max(0, poEs(T) * (1 - H / 100)); }
  function poStomata(sp, vpd) { var d = (sp && sp.d50) || 4.5; return 1 / (1 + (vpd / d) * (vpd / d)); }
  function poEvapF(sp, T, H) {
    var v = poVpd(T, H), ref = poVpd(20, 50);
    return (v * poStomata(sp, v)) / (ref * poStomata(sp, ref));
  }

  /* ----- the statistics of the results table, shared by the table and by the Learn text -----
     What each one is, in plain words, and how it is worked out — with the student's own trials when
     there are repeats, and with a fixed set of five otherwise. The Learn text's bold words and the
     table's headings and toggle all open the same pop-up. */
  /* the lines of the graph: each is a table of its own, in its own colour, so one factor can be compared across lines */
  var PO_LINE = ['#1F6FB2', '#D9772B', '#6E43A8', '#C23B3B', '#188F8F', '#7A5A1E'], PO_LINE_WORD = ['blue', 'orange', 'purple', 'red', 'teal', 'brown'];
  function poLineColour(i) { return PO_LINE[i % PO_LINE.length]; }
  function poLineName(i) { return (PO_STATE.lineNames[i] || '').trim() || 'Line ' + (i + 1); }
  /* the random error of a real reading — the watch started a moment early or late, a bubble that hesitates, a reading
     taken a little off the mark: about a millimetre either way, bell-shaped, never more than two and a half. It is what
     makes repeats differ, and so what gives a standard deviation something to measure. */
  function poJitter() { var u = Math.random() || 1e-9, v = Math.random(); var g = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); return Math.max(-2.5, Math.min(2.5, g * .9)); }
  var PO_T95 = { 2: 12.71, 3: 4.30, 4: 3.18, 5: 2.78, 6: 2.57 };
  function poStats(vals) {
    var n = vals.length, mean = vals.reduce(function (a, b) { return a + b; }, 0) / n;
    if (n < 2) return { n: n, mean: mean };
    var sd = Math.sqrt(vals.reduce(function (a, v) { return a + (v - mean) * (v - mean); }, 0) / (n - 1)), se = sd / Math.sqrt(n), t = PO_T95[n] || 2.78;
    return { n: n, mean: mean, sd: sd, se: se, t: t, ci: t * se };
  }
  function poKeyOf(s) { return [s.sp.id, s.leaves, s.light, s.temp, s.hum, s.wind, s.grease, s.joint, s.time].join('|'); }
  /* ----- two kinds of repeat, and only one of them says anything about the plant -----
     Trials on ONE mounted shoot are technical replicates: their spread is the repeatability of the
     method — how steadily the student times the run and reads the scale. Shoots cut from different
     plants are true replicates: their spread is how much the plants themselves differ, and it is the
     only spread that supports a sentence about the species (Hurlbert 1984; Lazic et al. 2018). So the
     widget keeps them apart everywhere — one shoot is one sub-row, one point on the graph and one term
     in every between-shoot figure — and NO standard error or confidence interval exists below three
     shoots. Letters run A, B, C… by the order the shoots first appear ON THIS LINE, never by
     PO_STATE.shoot, which only counts up and is cleared by neither the table nor the IV. */
  var PO_MAX_SHOOTS = 5;
  function poLetter(i) { return i < 0 ? '?' : String.fromCharCode(65 + i); }
  function poNest(g, order) {
    var by = {}, seq = [];
    g.trials.forEach(function (t) {
      var sh = t.r.s && t.r.s.shoot != null ? t.r.s.shoot : 0;   /* 0: saved before the shoot was stored — never counted as a shoot */
      if (!by[sh]) { by[sh] = { shoot: sh, letter: sh ? poLetter(order.indexOf(sh)) : '–', trials: [], vals: [] }; seq.push(by[sh]); }
      by[sh].trials.push(t); by[sh].vals.push(t.r.rate);
    });
    seq.sort(function (a, b) { return order.indexOf(a.shoot) - order.indexOf(b.shoot); });
    seq.forEach(function (q) { var st = poStats(q.vals); q.n = q.vals.length; q.mean = st.mean; q.sd = st.sd == null ? null : st.sd; });
    g.shoots = seq;
    return g;
  }
  /* the ONLY producer of a between-shoot number anywhere in the widget. With one shoot there is no
     between-shoot figure at all (null), and every statistic comes from that shoot's own trials instead —
     labelled "of the trials" wherever it is printed. With two shoots the interval is very wide
     (t = 12.71), which is the honest answer, not a reason to hide it. */
  function poShootStats(g) {
    var ok = (g.shoots || []).filter(function (q) { return q.shoot && q.n; });
    var k = ok.length, means = ok.map(function (q) { return q.mean; });
    if (!k) return { k: 0, shoots: ok, means: [], grand: null, sd: null, se: null, ci: null, t: null, diff: null };
    var st = poStats(means);
    return { k: k, shoots: ok, means: means, grand: st.mean,
             sd: k >= 2 ? st.sd : null, se: k >= 2 ? st.se : null, ci: k >= 2 ? st.ci : null, t: k >= 2 ? st.t : null,
             diff: k === 2 ? Math.abs(means[1] - means[0]) : null };
  }
  /* Every shoot is measured at every value of the independent variable, so this is a repeated-measures
     design: the honest statement about the EFFECT is each shoot's own change, not the spread at one
     level. Cumming's overlap rules are for independent groups and do not apply here. */
  function poPairedStats(rows, iv) {
    var F = iv && poFact(iv);
    if (!F || !F[2] || rows.length < 2) return null;
    var rs = rows.slice().sort(function (a, b) { return (+poIvValue(a.s, iv)) - (+poIvValue(b.s, iv)); });
    var lo = rs[0], hi = rs[rs.length - 1], a = {}, b = {};
    (lo.shoots || []).forEach(function (q) { if (q.shoot && q.n) a[q.shoot] = q.mean; });
    (hi.shoots || []).forEach(function (q) { if (q.shoot && q.n) b[q.shoot] = q.mean; });
    var ids = Object.keys(a).filter(function (id) { return b[id] != null; });
    if (ids.length < 2) return null;
    var rises = ids.map(function (id) { return b[id] - a[id]; }), st = poStats(rises);
    return { k: ids.length, rises: rises, mean: st.mean, se: st.se, ci: ids.length >= 3 ? st.ci : null,
             from: poIvSaid(lo.s, iv), to: poIvSaid(hi.s, iv),   /* a sentence, not a table cell: it keeps its unit */
             sameWay: rises.every(function (v) { return v > 0; }) || rises.every(function (v) { return v < 0; }) };
  }
  /* What goes in the first column of a results table is the INDEPENDENT VARIABLE. The
     controlled variables are the ones that did not change, so repeating them down every row
     says nothing; they are stated once, under the title. */
  var PO_FACTS = [['sp', 'Plant', false], ['leaves', 'Leaves on the shoot', true], ['light', 'Light (%)', true],
                  ['temp', 'Temperature (°C)', true], ['hum', 'Humidity (%)', true], ['wind', 'Wind', false],
                  ['grease', 'Petroleum jelly', false], ['joint', 'Joint at the bung', false], ['time', 'Time (min)', true]];
  var PO_IVCTL = { sp: 'species', leaves: 'leaves', light: 'light', temp: 'temp', hum: 'hum', wind: 'wind', grease: 'grease', joint: 'joint', time: 'time' };
  /* Two benches, one widget. The IGCSE bench is the experiment 0610 actually sets: the four factors,
     a joint that is always sealed and leaves that never carry petroleum jelly. The fuller one adds the
     two things that can be done on purpose or go wrong. The mode decides which APPARATUS exists — never
     which statistics do, because those follow the data. */
  var PO_FULL_ONLY = { grease: 1, joint: 1 }, PO_UID = 0;
  /* one glyph each, so the two benches are told apart by shape as well as by colour:
     a conical flask for the lab you are examined on, and this lab's own apparatus —
     a bubble in a capillary above its scale — for the fuller one */
  var PO_ICON_FLASK = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M6.2 1.9v4.3L2.8 12.3a1.6 1.6 0 0 0 1.4 2.4h7.6a1.6 1.6 0 0 0 1.4-2.4L9.8 6.2V1.9"/>'
    + '<path d="M5.1 1.9h5.8"/><path d="M4.35 10.6h7.3"/></svg>';
  var PO_ICON_TUBE = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'
    + '<rect x="1.4" y="3.5" width="13.2" height="5.2" rx="2.6"/>'
    + '<circle cx="5.9" cy="6.1" r="1.5" fill="currentColor" stroke="none"/>'
    + '<path d="M1.9 11.6h12.2M4 11.6v1.9M8 11.6v1.9M12 11.6v1.9"/></svg>';
  var PO_BENCH = [['igcse', 'IGCSE lab', PO_ICON_FLASK], ['full', 'More realistic', PO_ICON_TUBE]];
  function poFactsFor(mode) {
    if ((mode || PO_STATE.mode) === 'full') return PO_FACTS;
    return PO_FACTS.filter(function (F) { return !PO_FULL_ONLY[F[0]]; });
  }
  function poInMode(s, mode) {
    if ((mode || PO_STATE.mode) === 'full') return true;
    return s.grease === 'none' && s.joint !== 'open';
  }
  function poFact(k) { for (var i = 0; i < PO_FACTS.length; i++) if (PO_FACTS[i][0] === k) return PO_FACTS[i]; return null; }
  /* The BODY of a table carries numbers and names, never units: the unit is stated once, in the
     heading, and repeating it in every cell is the commonest thing wrong with a student's table. */
  function poIvValue(s, k) {
    return k === 'sp' ? esc(s.sp.name)
      : k === 'wind' ? esc(PO_WIND[s.wind])
      : k === 'grease' ? esc(s.grease === 'none' ? 'none' : s.grease === 'both' ? 'both surfaces' : s.grease + ' surface')
      : k === 'joint' ? (s.joint === 'open' ? 'not sealed' : 'sealed')
      : String(s[k]);
  }
  /* the same value WITH its unit, for prose — a title, a caption, the controlled-variable line */
  function poIvSaid(s, k) {
    var u = { light: ' %', hum: ' %', temp: ' °C', time: ' min' }[k] || '';
    return poIvValue(s, k) + u;
  }
  /* A column heading and a sentence want different words for the same variable: the heading is
     "Plant", the sentence is "the effect of SPECIES on…". Two phrasings, one per job. */
  var PO_IVPHRASE = { sp: ['species', 'for each species'], leaves: ['the number of leaves', 'at each number of leaves'],
                      light: ['light intensity', 'at each light intensity'], temp: ['temperature', 'at each temperature'],
                      hum: ['humidity', 'at each humidity'], wind: ['wind speed', 'at each wind speed'],
                      grease: ['petroleum jelly on the leaves', 'for each leaf surface covered with petroleum jelly'],
                      joint: ['the seal at the bung', 'with the joint sealed and unsealed'],
                      time: ['the time the run lasted', 'at each length of run'] };
  function poIvPhrase(k, which) { var e = PO_IVPHRASE[k]; return e ? e[which || 0] : null; }
  /* Several lines on one graph are several tables: the same independent variable, run again with
     one controlled variable set differently. Which one, is the thing the reader needs told — and
     if more than one differs, the comparison proves nothing, which is worth saying out loud. */
  function poLinesDifferBy(lines, iv) {
    if (lines.length < 2) return [];
    return poFactsFor().filter(function (F) {
      if (F[0] === iv) return false;
      var seen = {};
      lines.forEach(function (l) { if (l.rows && l.rows.length) seen[poIvValue(l.rows[0].s, F[0])] = 1; });
      return Object.keys(seen).length > 1;
    });
  }
  /* the sentence the whole rebuild exists for, printed where the two spreads sit side by side */
  /* ----- why a repeat, and why a new shoot -----
     Six words, each fastened to one quantity, each given a verdict for BOTH kinds of repeat.
     Definitions follow the VIM (JCGM 200:2012), which the ASE Language of Measurement — and so
     Cambridge — draws on. The two that are most often got wrong are stated as flatly as possible:
     REPEATING MEASURES precision, it does not improve it; and NEITHER kind of replication improves
     ACCURACY, because a leak makes every reading wrong in the same direction. */
  function poWhyRow(term, gloss, a, b) {
    return '<tr><td class="po__why__t">' + term + '<small>' + gloss + '</small></td>' +
      (b == null ? '<td colspan="2">' + a + '</td>' : '<td>' + a + '</td><td>' + b + '</td>') + '</tr>';
  }
  /* The marks are read as an answer to ONE question — does this kind of repeat IMPROVE it? So a
     ✓ means it improves it, a ✗ that it does not, and a ~ everything in between. Precision and
     repeatability take the ~ on the same-shoot side: repeating MEASURES them and does not improve
     them, and a tick there would teach a student exactly the wrong answer. */
  function poWhyMark(kind, text) {
    var m = kind === 'y' ? '<span class="po__why__v po__why__y">✓</span>' : kind === 'n' ? '<span class="po__why__v po__why__no">✗</span>' : '<span class="po__why__v po__why__p">~</span>';
    return m + text;
  }
  /* the live half: the student's own two spreads, and which of the two next moves buys more.
     The split is the nested one — a shoot mean's variance is the between-shoot variance plus the
     within-shoot variance divided by the number of trials — so the answer follows their data and
     inverts honestly at short run times, where the reading error really does dominate. */
  function poWhyLive(g, temp) {
    var nest = poShootStats(g), k = nest.k;
    if (k < 2) return null;
    var wv = nest.shoots.filter(function (q) { return q.n >= 2; }).map(function (q) { return q.sd * q.sd; });
    var m = Math.round(nest.shoots.reduce(function (a, q) { return a + q.n; }, 0) / k) || 1;
    var s2w = wv.length ? wv.reduce(function (a, v) { return a + v; }, 0) / wv.length : 0;
    var vObs = nest.sd != null ? nest.sd * nest.sd : 0, s2b = Math.max(0, vObs - s2w / m);
    var seNow = Math.sqrt(vObs / k), seTr = Math.sqrt((s2b + s2w / (m + 1)) / k), seSh = Math.sqrt(vObs / (k + 1));
    var gT = seNow ? (seNow - seTr) / seNow * 100 : 0, gS = seNow ? (seNow - seSh) / seNow * 100 : 0;
    return { k: k, m: m, sw: Math.sqrt(s2w), sb: nest.sd, grand: nest.grand, se: seNow,
             seTr: seTr, seSh: seSh, gT: gT, gS: gS, cond: temp };
  }
  function poWhyHtml(best, condSaid) {
    var live = best ? poWhyLive(best, condSaid) : null;
    /* Every sentence here follows Daniel's own guide ("Accuracy, precision, reliability and validity —
       IGCSE and IB"), checked against the IB Biology guide (first assessment 2025), the OxfordAQA
       subject vocabulary (the ASE definitions) and the ASE's Language of Mathematics in Science. */
    var h2 = '<div class="po__why__h"><span class="po__why__q">?</span>Why repeat a trial? Why use a shoot from another plant?</div>' +
      '<p class="po__why__top">Repeating a trial on the same shoot is a <b>technical replicate</b>. It tells you how consistent your measuring is, and averaging the trials gives a better value for <b>that one shoot — and nothing else</b>. ' +
      'Using a shoot from another plant is a <b>true replicate</b>. Only different plants contain the natural variation between individuals, so only they tell you about <b>plants of this kind</b>.</p>';
    var tbl = '<table class="po__why__g"><thead><tr><th>The word<em>does it help? ✓ yes · ~ in part · ✗ no</em></th>' +
      '<th>Repeating on the SAME shoot<em>a technical replicate</em></th>' +
      '<th>A shoot from ANOTHER plant<em>a true replicate</em></th></tr></thead><tbody>' +
      poWhyRow('Precision', 'how close repeated measurements are to each other',
        poWhyMark('p', '<b>Repeating lets you judge it</b> — you can only see how precise your measuring is after measuring more than once. Random errors spread your readings out; taking a mean cancels them out.'),
        poWhyMark('n', '<b>Not a question of precision.</b> The spread between plants is natural variation between individuals, not imprecise measuring.')) +
      poWhyRow('Repeatable and reproducible', 'two kinds of “I did it again and got the same answer”',
        poWhyMark('p', 'Repeating your trials checks that your results are <b>repeatable</b>: the same person, using the same method and equipment, gets the same results. ') +
        poWhyMark('n', 'Neither kind of repeat shows they are <b>reproducible</b> — that needs a <b>different person or different equipment</b> to follow your method, and it is the stronger test. A shoot from another plant is a new individual, not a new experimenter.'), null) +
      poWhyRow('Accuracy', 'how close a measurement is to the true value',
        poWhyMark('n', '<b>Neither can fix a systematic error.</b> A leak at the bung, or a bubble that did not start at 0, shifts <b>every</b> reading the same way — repeating gives you the same wrong answer, on one shoot or on five. Find and fix the cause.'), null) +
      poWhyRow('Reliability', 'the word IGCSE and IB use for this',
        poWhyMark('y', '<b>Yes.</b> At IGCSE and IB, repeating measurements and taking a mean is described as improving the reliability of your data. Write it that way.'),
        poWhyMark('y', '<b>Yes.</b> Using enough independent samples — enough different plants — improves it too.')) +
      poWhyRow('Validity', 'is the whole procedure suitable for answering the question?',
        poWhyMark('n', '<b>Not for a question about plants.</b> One plant cannot tell you about plants, however carefully you measure it.'),
        poWhyMark('y', '<b>Yes.</b> Several plants let your design answer a question about plants of this kind — as long as you also control variables and measure the right thing.')) +
      poWhyRow('<i>n</i>', 'what your sample size counts',
        poWhyMark('n', '<b>Still n = 1</b>, however many trials you do on the one shoot.'),
        poWhyMark('y', '<b>This is what n counts:</b> the number of different plants.')) +
      '</tbody></table>';
    var warn = '<p class="po__why__w"><b>The trap: pseudoreplication.</b> Measuring one shoot five times and writing n = 5 is called <b>pseudoreplication</b>. You have one plant — pretending you have five makes your conclusion look far stronger than it is. Both kinds of repeat are useful: just say which you did.</p>' +
      '<p class="po__why__w"><b>About the word “reliable”.</b> At IGCSE and IB, “repeating improves reliability” is correct — write it. In professional science the word has no single agreed meaning, so scientists usually say <b>repeatable</b> or <b>reproducible</b> instead, because those are exact.</p>' +
      '<p class="po__why__w po__why__w--bad"><b>Validity also asks: did you measure the right thing?</b> A potometer measures the water the shoot takes <b>in</b>, not the water its leaves lose — some is kept for growth and to keep the cells firm (turgid). No number of repeats changes that, which is why every heading here says <b>rate of water uptake</b>.</p>';
    var livehtml;
    if (!live) {
      livehtml = '<div class="po__why__live"><h4>In your own table</h4>' +
        '<p>Every run you have is on one shoot, so every number in your table is about <b>one plant</b>. Nothing in it can yet say how much ' +
        'plants of this kind differ. <b>Would a shoot from another plant give the same rate?</b> Press <b>Use a shoot from another plant</b> and find out.</p></div>';
    } else {
      var times = live.gT > 0.01 ? Math.round(live.gS / live.gT) : 0;
      livehtml = '<div class="po__why__live"><h4>In your own table' + (live.cond ? ', at ' + esc(live.cond) : '') + '</h4>' +
        '<table class="po__why__num"><tr><td>Your trials on one shoot differ by, on average</td><td><b>' + live.sw.toFixed(2) + ' mm/min</b> — how precise your measuring is</td></tr>' +
        '<tr><td>Your ' + live.k + ' shoots differ by</td><td><b>' + live.sb.toFixed(2) + ' mm/min</b> — natural variation between plants</td></tr></table>' +
        (live.sw > 0 ? (function () {
          var ratio = live.sb / live.sw;
          return '<p>' + (ratio >= 1.5
            ? 'The plants differ <b>' + ratio.toFixed(1) + ' times</b> as much as your measuring does, so the plants really do differ — it is not just your measuring.'
            : ratio >= 0.75
              ? 'Those two are about the same size, so at these conditions you <b>cannot yet tell the plants apart from your own measuring</b>. Measure for longer — a 10-minute run reads the scale four times as finely as a 2-minute one — or add a trial to each shoot.'
              : 'Your measuring varies <b>more</b> than the plants do here, so the spread you see is mostly your own reading error. Measure for longer before you compare the shoots.') + '</p>';
        })() : '') +
        '<p>Your answer for plants of this kind is <b>' + live.grand.toFixed(2) + (live.se ? ' ± ' + live.se.toFixed(2) : '') + ' mm/min</b> (standard error, <i>n</i> = ' + live.k + ' shoots).</p>' +
        '<table class="po__why__num"><tr><td>One more trial on every shoot would make that</td><td>± ' + live.seTr.toFixed(2) + ' <b>(' + live.gT.toFixed(1) + ' % narrower)</b></td></tr>' +
        '<tr><td>One more shoot would make it</td><td>± ' + live.seSh.toFixed(2) + ' <b>(' + live.gS.toFixed(1) + ' % narrower)</b></td></tr></table>' +
        '<p class="po__why__punch">' + (live.gS >= live.gT
          ? '<b>Another shoot helps ' + (times > 1 ? times + ' times as much as' : 'more than') + ' another trial</b> — and only different plants tell you about plants of this kind rather than about one shoot. If your time is short, use a shoot from another plant.'
          : '<b>Another trial helps more here</b>, because your runs are short and your reading error is still large. Measure for longer — then use a shoot from another plant, because only different plants tell you about plants of this kind.') + '</p></div>';
    }
    return h2 + tbl + warn + livehtml;
  }
  function poWhyOne(term, gloss, body) {
    return '<tr><td class="po__why__t">' + term + '<small>' + gloss + '</small></td><td>' + body + '</td></tr>';
  }
  /* the IGCSE bench: every trial is on one shoot, so the panel is about what repeating a trial is
     for — the examined answer — and it says plainly that there is a second kind of repeat, which
     lives on the other bench */
  function poWhyIgcse(best, condSaid) {
    /* four rows, not six: two rows that say nearly the same thing (precision and repeatability) confused
       a teacher who has taught these words for years, so the IGCSE panel keeps only the words that do
       different jobs here — and follows Daniel's guide word for word where it can */
    var h2 = '<div class="po__why__h"><span class="po__why__q">?</span>Why repeat a trial?</div>' +
      '<p class="po__why__top">Every trial on this bench is on the <b>same shoot</b>. Repeating a trial tells you <b>how consistent your measuring is</b> — and it is what an IGCSE question expects you to have done.</p>';
    var tbl = '<table class="po__why__g po__why__g--one"><thead><tr><th>The word</th><th>Does repeating a trial on the same shoot help?</th></tr></thead><tbody>' +
      poWhyOne('Anomalous result', 'a result that does not fit the others',
        poWhyMark('y', '<b>Yes — repeats let you spot one.</b> With a single trial you cannot tell that something went wrong: a leak, a bubble that stuck, a clock started late. With several, the odd one stands out, and you leave it out of the mean.')) +
      poWhyOne('Precision', 'how close repeated measurements are to each other',
        poWhyMark('p', '<b>Repeating lets you judge it</b> — you can only see how precise your measuring is after measuring more than once. Random errors spread your readings out; taking a mean cancels them out.')) +
      poWhyOne('Accuracy', 'how close a measurement is to the true value',
        poWhyMark('n', '<b>Repeating cannot fix a systematic error.</b> A leak at the bung, or a bubble that did not start at 0, shifts <b>every</b> reading the same way — repeat it and you get the same wrong answer. Find and fix the cause.')) +
      poWhyOne('Reliability', 'the word IGCSE uses for this',
        poWhyMark('y', '<b>Yes.</b> At IGCSE, repeating your measurements and taking a mean is described as making your data <b>more reliable</b>. Write it that way.')) +
      '</tbody></table>';
    var warn = '<p class="po__why__w"><b>In the exam</b>, write: repeat the investigation and <b>calculate a mean</b>, to make the results <b>more reliable</b>. Repeats also let you <b>identify anomalous results</b> and leave them out of the mean. Both earn marks.</p>';
    var door = '<div class="po__why__door"><p><b>One shoot is one plant.</b> Averaging your trials gives a better value for <b>this shoot — and nothing else</b>. To find out about plants of this kind you need shoots from <b>different plants</b> (true replicates), because only different plants show the natural variation between individuals.</p>' +
      '<button type="button" class="po__why__go">Try it on the More realistic bench →</button></div>';
    var live = '';
    if (best && best.trials.length) {
      var vals = best.trials.map(function (t) { return t.r.rate; }), st = poStats(vals);
      var good = best.trials.filter(function (t) { return !t.r.notZero; }).map(function (t) { return t.r.rate; });
      var bad = vals.length - good.length, st2 = good.length >= 2 ? poStats(good) : null;
      live = '<div class="po__why__live"><h4>In your own table' + (condSaid ? ', at ' + esc(condSaid) : '') + '</h4>' +
        (st.n < 2
          ? '<p>You have one trial so far. <b>Record a second under the same conditions</b> and you will see how steady your measuring is.</p>'
          : '<p>Your ' + st.n + ' trials differ by <b>' + st.sd.toFixed(2) + ' mm/min</b> (standard deviation) — that shows how precise your measuring is.</p>' +
            (bad && st2 ? '<p class="po__why__punch"><b>' + (bad === 1 ? 'One trial is' : bad + ' trials are') + ' marked red</b>: the bubble did not start from 0. Without ' + (bad === 1 ? 'it' : 'them') + ' the spread would be <b>' + st2.sd.toFixed(2) + ' mm/min</b> and the mean ' + st2.mean.toFixed(2) + ' instead of ' + st.mean.toFixed(2) + '. That is what an anomalous result costs — and why you repeat.</p>' : '')) +
        '</div>';
    }
    return h2 + tbl + warn + live + door;
  }
  function poNestNote(k, errK, ib) {
    var w = errK === 'sd' ? 'standard deviation' : errK === 'se' ? 'standard error' : '95 % confidence interval';
    /* the IB pair has no shoot rows and no tinted rows — the shoots are columns and their spread is in
       brackets — so the note has to point at the table that is actually on the page */
    if (ib) return '<p class="po__nest"><b>Two spreads, and they are not the same thing.</b> ' +
      'In Table 2, the figure in brackets beside each shoot is the spread of the trials on <b>that</b> shoot. It is about your method — how steadily you time the run and read the scale. ' +
      (errK === 'none' ? 'The mean across the shoots ' : 'The ' + w + ' across the shoots ') + 'is worked out from the ' + k + ' shoot means. It is about <b>plants of this kind</b>. ' +
      'The mean across the shoots does not average all the trials: it averages the shoot means, so each shoot counts once however many trials it has.</p>';
    return '<p class="po__nest"><b>Two spreads, and they are not the same thing.</b> ' +
      'On a shoot\'s row, the standard deviation is the spread of the trials on <b>that</b> shoot. It is about your method — how steadily you time the run and read the scale. ' +
      'On the tinted row, the figure is worked out from the ' + k + ' shoot means. It is about <b>plants of this kind</b>. ' +
      'Only the second can answer a question about the species, which is why that box is left empty on a shoot\'s row.' +
      (errK === 'none' ? '' : ' The ' + w + ' shown is worked out between shoots only, never from the trials.') +
      ' The tinted row does not average all the trials: it averages the ' + k + ' shoot means, so each shoot counts once however many trials it has.</p>';
  }
  function poPairedNote(p, ivWord) {
    var lo = p.mean - (p.ci || 0), hi = p.mean + (p.ci || 0), dir = p.mean > 0 ? 'rose' : 'fell';
    return '<p class="po__paired"><b>Every shoot changed in the same direction.</b> Between ' + esc(String(p.from)) + ' and ' + esc(String(p.to)) +
      ', the ' + p.k + ' shoots\' rates ' + dir + ' by ' + p.rises.map(function (v) { return Math.abs(v).toFixed(2); }).join(', ') + ' mm/min. ' +
      'Mean change ' + p.mean.toFixed(2) + ' mm/min' + (p.ci != null ? ' (95 % confidence interval ' + lo.toFixed(2) + ' to ' + hi.toFixed(2) + ')' : '') + ', <i>n</i> = ' + p.k + ' shoots. ' +
      'Each shoot was measured at both ends, so this — not an error bar at one level — is the honest statement about the effect of ' + (ivWord || 'the factor') + '.</p>';
  }
  function poErrBarsSaid(k) {
    return k === 'sd' ? 'error bars show one standard deviation either side of each mean'
         : k === 'se' ? 'error bars show one standard error either side of each mean'
         : k === 'ci' ? 'the band shows the 95 % confidence interval of each mean' : null;
  }
  /* every setting EXCEPT the one being changed: the controlled variables, written out once */
  function poControlledText(s, iv) {
    return poFactsFor().filter(function (F) { return F[0] !== iv; })
      .map(function (F) { return F[1].replace(/ \(.*\)$/, '').toLowerCase() + ' <b>' + poIvSaid(s, F[0]) + '</b>'; })
      .join(' · ');
  }
  function poCondText(s) {
    return esc(s.sp.name) + ' · ' + s.leaves + ' leaves · light ' + s.light + ' % · ' + s.temp + ' °C · humidity ' + s.hum + ' % · ' + esc(PO_WIND[s.wind]) +
      (s.grease === 'none' ? '' : ' · grease on the ' + esc(s.grease === 'both' ? 'two surfaces' : s.grease + ' surface')) + (s.joint === 'open' ? ' · <b>joint leaking</b>' : '') + ' · ' + s.time + ' min';
  }
  function poGroups(runs) {   /* one row per set of conditions, within each line; lines in order, rows in the order first recorded */
    var G = {}, order = [], lineShoots = {};
    runs.forEach(function (r, i) {
      var ln = r.line || 0, k = ln + '|' + poKeyOf(r.s);
      if (!G[k]) { G[k] = { key: k, line: ln, s: r.s, trials: [] }; order.push(k); }
      G[k].trials.push({ r: r, i: i });
      var sh = r.s && r.s.shoot;                              /* the order the shoots appear on a line fixes their letters for every row of it */
      if (sh != null) { if (!lineShoots[ln]) lineShoots[ln] = []; if (lineShoots[ln].indexOf(sh) < 0) lineShoots[ln].push(sh); }
    });
    order.sort(function (a, b) { return G[a].line - G[b].line; });
    /* `trials` stays exactly as it was, so every consumer that predates the shoots still works;
       `shoots` is added beside it */
    return order.map(function (k) { return poNest(G[k], lineShoots[G[k].line] || []); });
  }

  var PO_TERMS = {
    mean: { name: 'Mean', ib: false, what: 'Add the trials up and divide by how many there are. It is your best single answer for that set of conditions — the number to plot.' },
    sd:   { name: 'Standard deviation (SD)', ib: true, what: 'How spread out a set of values is around its mean. Which values matters: the trials on ONE shoot show how steady your method is, and the SHOOT MEANS show how much the plants differ. It has the same unit as the values.' },
    se:   { name: 'Standard error (SE)', ib: true, what: 'How well you know the mean itself, not how spread the values are. In this table it is always worked out between SHOOTS — so more shoots make it smaller, and more trials on one shoot barely move it.' },
    ci:   { name: '95 % confidence interval', ib: true, bey: true, what: 'The range the true mean is likely to be in, given what you measured. Few values give a wide interval; more narrow it. Do not judge a difference by whether two intervals overlap — that rule is for separate groups, and here the same shoots are measured at every setting.' }
  };
  /* the formulae, set as a mathematician would set them */
  var PO_FM = {
    mean: '<i>x̄</i> = <span class="fm__frac"><span class="fm__num">Σ <i>x</i></span><span class="fm__den"><i>n</i></span></span>',
    sd: '<i>s</i> = <span class="fm__sqrt">√</span><span class="fm__rad"><span class="fm__frac"><span class="fm__num">Σ (<i>x</i> − <i>x̄</i>)²</span><span class="fm__den"><i>n</i> − 1</span></span></span>',
    se: 'SE = <span class="fm__frac"><span class="fm__num"><i>s</i></span><span class="fm__den">√<i>n</i></span></span>',
    ci: '95 % CI = <i>x̄</i> ± <i>t</i> × SE'
  };
  var PO_KEY = {
    mean: '<i>x</i> one trial · Σ add them all up · <i>n</i> how many trials · <i>x̄</i> the mean',
    sd: '<i>x</i> one trial · <i>x̄</i> the mean · Σ add them all up · <i>n</i> how many trials · <i>s</i> the standard deviation',
    se: '<i>s</i> the standard deviation · <i>n</i> how many trials',
    ci: '<i>x̄</i> the mean · SE the standard error · <i>t</i> a number from a table: 12.71 for 2 trials, 4.30 for 3, 3.18 for 4, 2.78 for 5'
  };
  /* the working, one step a line, with these trials */
  function poSteps(term, st, vals, word, unitWord) {
    word = word || 'trials'; unitWord = unitWord || 'trials';
    var f2 = function (v) { return v.toFixed(2); }, f3 = function (v) { return v.toFixed(3); }, n = st.n, sum = vals.reduce(function (a, b) { return a + b; }, 0), steps = [], table = '';
    if (term === 'mean') {
      steps.push('Add the ' + word + ' up: ' + vals.map(f2).join(' + ') + ' = ' + f2(sum));
      steps.push('Divide by how many there are, ' + n + ': ' + f2(sum) + ' ÷ ' + n + ' = <b>' + f2(st.mean) + ' mm/min</b>');
    } else if (term === 'sd') {
      var sq = vals.map(function (v) { return (v - st.mean) * (v - st.mean); }), ssq = sq.reduce(function (a, b) { return a + b; }, 0), v1 = ssq / (n - 1);
      table = '<table class="po__pop__tbl"><thead><tr><th>Trial<br><i>x</i></th><th>Distance from the mean<br><i>x</i> − <i>x̄</i></th><th>Squared<br>(<i>x</i> − <i>x̄</i>)²</th></tr></thead><tbody>' +
        vals.map(function (v, k) { var d = v - st.mean; return '<tr><td>' + f2(v) + '</td><td>' + (d < 0 ? '−' : '+') + f2(Math.abs(d)) + '</td><td>' + f3(sq[k]) + '</td></tr>'; }).join('') + '</tbody></table>';
      steps.push('The mean of the ' + word + ': <i>x̄</i> = ' + f2(st.mean) + ' mm/min');
      steps.push('Each value\'s distance from the mean, then that distance squared — the table');
      steps.push('Add the squares up: Σ (<i>x</i> − <i>x̄</i>)² = ' + f3(ssq));
      steps.push('Divide by one less than the number of ' + unitWord + ': ' + f3(ssq) + ' ÷ ' + (n - 1) + ' = ' + f3(v1));
      steps.push('Take the square root: √' + f3(v1) + ' = <b>' + f2(st.sd) + ' mm/min</b>');
    } else if (term === 'se') {
      steps.push('The standard deviation of the ' + word + ': <i>s</i> = ' + f2(st.sd) + ' mm/min');
      steps.push('The square root of the number of ' + unitWord + ': √' + n + ' = ' + f2(Math.sqrt(n)));
      steps.push('Divide: ' + f2(st.sd) + ' ÷ ' + f2(Math.sqrt(n)) + ' = <b>' + f2(st.se) + ' mm/min</b>');
    } else {
      steps.push('The standard error of the mean: SE = ' + f3(st.se) + ' mm/min');
      steps.push('The number from the table for ' + n + ' trials: <i>t</i> = ' + st.t);
      steps.push('Multiply: ' + st.t + ' × ' + f3(st.se) + ' = <b>± ' + f2(st.ci) + ' mm/min</b>');
      steps.push('The interval: ' + f2(st.mean) + ' − ' + f2(st.ci) + ' to ' + f2(st.mean) + ' + ' + f2(st.ci) + ' = <b>' + f2(st.mean - st.ci) + ' to ' + f2(st.mean + st.ci) + ' mm/min</b> — the true mean is probably in there');
    }
    return table + '<ol class="po__pop__steps">' + steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
  }
  var PO_EXAMPLE = [2.1, 2.4, 2.0, 2.3, 2.2];
  function poPopHTML(term, runs, level) {
    var T = PO_TERMS[term]; if (!T) return '';
    /* the between-shoot column's own pop-up must not work its example on trials: that is the
       pseudo-replication the table exists to keep apart, printed two centimetres from the right figure */
    var shootLvl = level === 'shoot', word = shootLvl ? 'shoot means' : 'trials', unitWord = shootLvl ? 'shoots' : 'trials';
    var ex = poGroups(runs || []).filter(function (g) { return shootLvl ? poShootStats(g).k >= 2 : g.trials.length >= 2; })[0], worked;
    if (ex) {
      var vals = shootLvl ? poShootStats(ex).means : ex.trials.map(function (t) { return t.r.rate; }), st = poStats(vals);
      worked = '<div class="po__pop__how"><p><b>Worked out for your first row with repeats</b> (' + poCondText(ex.s) + '): ' + st.n + ' ' + word + ', ' + vals.map(function (v) { return v.toFixed(2); }).join(', ') + ' mm/min; mean ' + st.mean.toFixed(2) + '.</p>' + poSteps(term, st, vals, word, unitWord) + '</div>';
      if (term !== 'mean' && st.sd === 0) worked += '<p class="po__pop__note">Your trials are identical to the millimetre, so their spread is 0. The scale reads to 1 mm, and a difference smaller than that is hidden by it — measure for longer, and the trials will show their spread.</p>';   /* resolution, seen */
    } else {
      var st2 = poStats(PO_EXAMPLE);
      worked = '<div class="po__pop__how"><p><b>Worked example</b> — five trials on one shoot at 20 °C in still air: ' + PO_EXAMPLE.map(function (v) { return v.toFixed(2); }).join(', ') + ' mm/min; mean 2.20.</p>' + poSteps(term, st2, PO_EXAMPLE, 'trials', 'trials') + '</div>' +
               '<p class="po__pop__note">Record two trials of your own under the same conditions and the working is done with your numbers instead.</p>';
    }
    return '<div class="po__pop__h"><span>' + esc(T.name) + (T.ib ? ' <span class="po__pop__ib">' + (T.bey ? 'Beyond IB and IGCSE' : 'IB content · beyond IGCSE') + '</span>' : '') + '</span><button type="button" class="po__pop__x" aria-label="Close">✕</button></div>' +
           '<p>' + esc(T.what) + '</p>' +
           '<div class="po__pop__fm">' + PO_FM[term] + '</div><p class="po__pop__key">' + (shootLvl ? PO_KEY[term].replace(/how many trials/g, 'how many shoots').replace(/one trial/g, 'one shoot mean') : PO_KEY[term]) + '</p>' +
           worked +
           (T.ib ? '<p class="po__pop__note">' + (T.bey ? 'This is beyond IB Biology as well as IGCSE: IB asks for the standard deviation and the standard error, not confidence intervals. Scientists often put confidence intervals on this graph.' : 'This is IB Biology content: standard deviation and standard error are not in the IGCSE 0610 syllabus, which wants the mean. They are what a scientist would put on this graph.') + '</p>' : '');
  }
  /* a bold statistic in the Learn text opens its pop-up under the sentence it is in */
  global.PoStats = { show: function (term, anchor) {
    var html = poPopHTML(term, PO_STATE.runs); if (!html) return;
    var old = document.querySelector('.po__pop--inline'); if (old) old.parentNode.removeChild(old);
    var host = anchor.closest('li, p, .exam-part, .card') || anchor.parentNode;
    var pop = h('div', 'po__pop po__pop--inline', html);
    if (host.tagName === 'LI' || host.tagName === 'P') host.parentNode.insertBefore(pop, host.nextSibling); else host.appendChild(pop);
    pop.querySelector('.po__pop__x').addEventListener('click', function () { if (pop.parentNode) pop.parentNode.removeChild(pop); });
    if (pop.scrollIntoView) pop.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } };

  function potometer(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'Run the potometer', spec.ask, 'Set it up and press start'));
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* ----- the controls ----- */
    var ctl = h('div', 'po__ctl');
    function sel(label, id, opts, v) {
      var lab = h('label', 'po__row', '<span>' + esc(label) + '</span>');
      var s = document.createElement('select'); s.setAttribute('data-k', id);
      opts.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; s.appendChild(op); });
      s.value = v; lab.appendChild(s); ctl.appendChild(lab); return s;
    }
    function range(label, id, min, max, v, unit, step) {
      var lab = h('label', 'po__row po__row--range', '<span>' + esc(label) + '<b></b></span>');
      var r = document.createElement('input'); r.type = 'range'; r.min = min; r.max = max; r.step = step || 1; r.value = v; r.setAttribute('data-k', id); r.setAttribute('aria-label', label);
      lab.appendChild(r); ctl.appendChild(lab);
      return { inp: r, val: lab.querySelector('b'), unit: unit };
    }
    /* The one thing you change. Choosing it FREEZES everything else, which is what makes the
       others controlled variables rather than things you happened not to touch — and it is why
       the table can carry the independent variable alone in its first column. Changing it means
       starting again: the frozen settings would differ between the old rows and the new. */
    var ivRow = h('label', 'po__row po__row--iv', '<span>Independent variable <small>the one thing you change</small></span>');
    var ivSel = document.createElement('select'); ivSel.setAttribute('data-k', 'iv');
    function fillIv() {                                   /* only the factors this bench has */
      ivSel.innerHTML = '';
      [['', '— choose one, and the rest are held constant —']].concat(poFactsFor().map(function (F) { return [F[0], F[1].replace(/ \(.*\)$/, '')]; }))
        .forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; ivSel.appendChild(op); });
      ivSel.value = PO_STATE.iv || '';
    }
    fillIv();
    ivRow.appendChild(ivSel); ctl.appendChild(ivRow);

    var species = sel('Plant', 'species', PO_SPECIES.map(function (s) { return [s.id, s.name]; }), 'bean');
    var speciesNote = h('small', 'po__snote'); ctl.appendChild(speciesNote);
    var leaves = range('Leaves on the shoot', 'leaves', 1, 6, 5, '');
    var light = range('Light', 'light', 0, 100, 60, ' %', 5);
    var temp = range('Temperature', 'temp', 0, 50, 20, ' °C');
    var hum = range('Humidity', 'hum', 20, 100, 50, ' %', 5);
    var wind = range('Wind', 'wind', 0, 3, 0, '');
    var grease = sel('Petroleum jelly on the leaves', 'grease', PO_GREASE.map(function (g) { return [g[0], g[1]]; }), 'none');
    var joint = sel('The joint at the bung', 'joint', [['sealed', 'sealed with petroleum jelly'], ['open', 'not sealed']], 'sealed');
    var time = sel('Measure for', 'time', [['1', '1 minute'], ['2', '2 minutes'], ['3', '3 minutes'], ['5', '5 minutes'], ['10', '10 minutes']], '5');
    if (PO_STATE.set) { var S0 = PO_STATE.set; species.value = S0.sp.id; leaves.inp.value = S0.leaves; light.inp.value = S0.light; temp.inp.value = S0.temp; hum.inp.value = S0.hum; wind.inp.value = S0.wind; grease.value = S0.grease; joint.value = S0.joint || 'sealed'; time.value = String(S0.time); }

    /* ----- which bench: the four factors, or the whole apparatus -----
       A radio group rather than a switch: both names stay readable, so a student can see what the
       other position is before choosing it, and a screen reader is given the group and the choice.
       It sits above the controls and OUTSIDE the table, which the teacher's word keeps hidden. */
    var poUid = ++PO_UID, modeName = 'po-mode-' + poUid;
    var modeBox = h('fieldset', 'po__mode');
    modeBox.innerHTML = '<legend>Which bench are you using?</legend>' +
      '<div class="po__mode__seg">' +
      PO_BENCH.map(function (o) {
        return '<label class="po__mode__b po__mode__b--' + o[0] + '"><input type="radio" name="' + modeName + '" value="' + o[0] + '">' +
          '<span class="po__mode__i" aria-hidden="true">' + o[2] + '</span><span class="po__mode__t">' + o[1] + '</span></label>';
      }).join('') + '</div><p class="po__mode__say"></p>';
    var modeSay = modeBox.querySelector('.po__mode__say');
    var greaseRow = grease.parentNode, jointRow = joint.parentNode;
    /* An IGCSE practical is done on ONE shoot, repeated. True replication — a shoot cut from another
       plant — belongs to the fuller bench, and so do the tables and graph that keep the two kinds of
       repeat apart. The IGCSE bench stays as simple as the exam it prepares for. */
    function poModeSaid() {
      return PO_STATE.mode === 'full'
        ? 'Every control: petroleum jelly on the leaves, a joint at the bung that can leak, and shoots cut from other plants — true replicates, kept apart from your repeat trials in the table and on the graph.'
        : 'Four factors: temperature, wind, humidity and light, on one shoot with repeated trials. The joint at the bung is always sealed, and the leaves never carry petroleum jelly.';
    }
    /* the shoot each line started on — the one the IGCSE bench shows, and remounts */
    function poFirstShoots() {
      var f = {};
      runs.forEach(function (r) { var ln = r.line || 0, sh = r.s && r.s.shoot; if (f[ln] == null && sh != null) f[ln] = sh; });
      return f;
    }
    function poRemountFirst() {
      if (PO_STATE.mode === 'full') return;
      var f = poFirstShoots()[PO_STATE.line];
      if (f == null || f === PO_STATE.shoot) return;
      PO_STATE.shoot = f;
      if (PO_STATE.shootFs[f] != null) PO_STATE.shootF = PO_STATE.shootFs[f];
    }
    function poApplyMode() {
      var full = PO_STATE.mode === 'full';
      greaseRow.hidden = !full; jointRow.hidden = !full;
      bNew.hidden = !full;                                  /* no true replicates at IGCSE */
      bWhy.textContent = full ? '? Why repeat? Why a new shoot?' : '? Why repeat a trial?';
      errBar.querySelectorAll('button[data-k="se"],button[data-k="ci"]').forEach(function (b) { b.hidden = !full; });
      if (!full && (errK === 'se' || errK === 'ci')) { errK = 'sd'; PO_STATE.err = 'sd'; errBar.querySelectorAll('button[data-k]:not(.po__dots)').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-k') === 'sd' ? 'true' : 'false'); }); }
      poRemountFirst();
      /* a hidden select still holds its value, and settings() reads straight off the DOM — so it would
         go on stamping grease='both' onto every new run, which this bench would then hide */
      if (!full) { grease.value = 'none'; joint.value = 'sealed'; }
      if (!full && (PO_STATE.iv === 'grease' || PO_STATE.iv === 'joint')) { PO_STATE.iv = null; ivWas = ''; }
      fillIv();
      modeBox.querySelectorAll('.po__mode__b').forEach(function (l) {
        var i = l.querySelector('input'); i.checked = i.value === PO_STATE.mode; l.classList.toggle('is-on', i.checked);
      });
      modeSay.textContent = poModeSaid();
    }
    modeBox.addEventListener('change', function (e) {
      if (!e.target || e.target.name !== modeName || run) return;
      var want = e.target.value; if (want === PO_STATE.mode) return;
      var firsts = poFirstShoots();
      var lose = want === 'igcse' ? runs.filter(function (r) { return !poInMode(r.s, 'igcse') || (r.s.shoot != null && firsts[r.line || 0] != null && r.s.shoot !== firsts[r.line || 0]); }).length : 0;
      PO_STATE.mode = want; poApplyMode(); remember(); paintConditions(); paintData();
      say.textContent = want === 'full'
        ? 'The whole apparatus. You can now set petroleum jelly on the leaves and whether the joint at the bung is sealed — and cut a shoot from another plant, a true replicate.'
        : lose ? lose + (lose === 1 ? ' run is' : ' runs are') + ' not shown on this bench: they used petroleum jelly, an unsealed joint, or a second shoot. Nothing is deleted — switch back to see them again.'
        : 'The IGCSE bench: four factors, the joint sealed, no petroleum jelly on the leaves.';
    });

    /* ----- the bench ----- */
    var stage = h('div', 'po__stage');
    function ticks() {
      var s = '';
      for (var mm = 0; mm <= 100; mm += 5) {
        var x = PO_X0 + mm * PO_MM, tall = mm % 10 === 0;
        s += '<line x1="' + x.toFixed(1) + '" y1="314" x2="' + x.toFixed(1) + '" y2="' + (tall ? 326 : 321) + '"/>';
        if (tall) s += '<text x="' + x.toFixed(1) + '" y="338" text-anchor="middle">' + mm + '</text>';
      }
      return s;
    }
    var LEAVES = [[136, -1, .15, 86, 40], [118, 1, -.05, 80, 38], [100, -1, -.2, 84, 40], [84, 1, -.3, 74, 36], [66, -1, -.3, 64, 32], [50, 1, -.42, 52, 26]];
    /* marram grass is a tuft, not a stem with leaves: long blades fanning up from the bung */
    var GRASS = [[150, -.55, -1, 132, 13], [150, .38, -1, 136, 13], [150, -.1, -1, 138, 12], [150, .8, -1, 122, 13], [150, -1, -1.05, 116, 12], [150, .16, -1, 128, 12]];   /* fanned from the sheath, the third one upright where a stem would be */
    /* a leaf's outline in its own frame: the base at 0,0, the tip along +x at L, half-width W.
       Each plant has the leaf it really has, simplified to one outline and its veins. */
    function outline(kind, L, W, rough) {
      var f = function (v) { return v.toFixed(1); };
      if (kind === 'heart') {          /* bean, sunflower: heart-shaped, widest near the base */
        var d = 'M0 0 C' + f(-L * .06) + ' ' + f(-W * .7) + ' ' + f(L * .3) + ' ' + f(-W * 1.15) + ' ' + f(L * .5) + ' ' + f(-W * .95) + ' C' + f(L * .72) + ' ' + f(-W * .75) + ' ' + f(L * .92) + ' ' + f(-W * .32) + ' ' + f(L) + ' 0';
        d += ' C' + f(L * .92) + ' ' + f(W * .32) + ' ' + f(L * .72) + ' ' + f(W * .75) + ' ' + f(L * .5) + ' ' + f(W * .95) + ' C' + f(L * .3) + ' ' + f(W * 1.15) + ' ' + f(-L * .06) + ' ' + f(W * .7) + ' 0 0 Z';
        return d;
      }
      if (kind === 'oval') {           /* privet: a small blunt oval */
        return 'M0 0 C' + f(L * .1) + ' ' + f(-W * .9) + ' ' + f(L * .7) + ' ' + f(-W * .95) + ' ' + f(L) + ' 0 C' + f(L * .7) + ' ' + f(W * .95) + ' ' + f(L * .1) + ' ' + f(W * .9) + ' 0 0 Z';
      }
      if (kind === 'round') {          /* geranium: a scalloped disc on its stalk, the stalk joining near the middle */
        var pts = [], n = 9, cx = L * .5, r = L * .5;
        for (var i = 0; i < n; i++) { var a = -Math.PI + i * 2 * Math.PI / n, a2 = a + Math.PI / n, r1 = r * .9, r2 = r * 1.16; pts.push([cx + Math.cos(a) * r1, Math.sin(a) * r1 * (W / (L * .5)), cx + Math.cos(a2) * r2, Math.sin(a2) * r2 * (W / (L * .5))]); }
        var d2 = 'M' + f(pts[0][0]) + ' ' + f(pts[0][1]);
        for (var k = 0; k < n; k++) { var p = pts[k], q = pts[(k + 1) % n]; d2 += ' Q' + f(p[2]) + ' ' + f(p[3]) + ' ' + f(q[0]) + ' ' + f(q[1]); }
        return d2 + ' Z';
      }
      if (kind === 'lobed') {          /* ivy: five rounded lobes, the middle one longest, on a broad blade */
        var pt = function (a, rr) { var t = a * Math.PI / 180; return [Math.cos(t) * L * rr, Math.sin(t) * W * 1.9 * rr]; };
        var lobes = [[-66, .56], [-33, .8], [0, 1], [33, .8], [66, .56]], sin = .46, d3 = 'M0 0';
        var first = pt(-88, .3); d3 += ' L' + f(first[0]) + ' ' + f(first[1]);
        lobes.forEach(function (lb, i) {
          var a = lb[0], rr = lb[1], s1 = pt(a - 15, sin), c1 = pt(a - 13, rr * 1.06), c2 = pt(a + 13, rr * 1.06), s2 = pt(a + 15, sin);
          if (i) { var pv = lobes[i - 1]; var mid = pt((pv[0] + a) / 2, sin * .92); d3 += ' Q' + f(mid[0]) + ' ' + f(mid[1]) + ' ' + f(s1[0]) + ' ' + f(s1[1]); } else d3 += ' L' + f(s1[0]) + ' ' + f(s1[1]);
          d3 += ' C' + f(c1[0]) + ' ' + f(c1[1]) + ' ' + f(c2[0]) + ' ' + f(c2[1]) + ' ' + f(s2[0]) + ' ' + f(s2[1]);
        });
        var last = pt(88, .3); d3 += ' L' + f(last[0]) + ' ' + f(last[1]);
        return d3 + ' Z';
      }
      /* grass: a long narrow blade, tapering to a point, that bends back a little at the tip */
      return 'M0 ' + f(-W * .5) + ' C' + f(L * .45) + ' ' + f(-W * .7) + ' ' + f(L * .85) + ' ' + f(-W * .1) + ' ' + f(L) + ' ' + f(W * .9) + ' C' + f(L * .82) + ' ' + f(W * .25) + ' ' + f(L * .45) + ' ' + f(W * .1) + ' 0 ' + f(W * .5) + ' Z';
    }
    function veins(kind, L, W, pale) {
      var f = function (v) { return v.toFixed(1); }, cls = 'po__vein' + (pale ? ' po__vein--pale' : ''), v = '';
      if (kind === 'grass') { v += '<path class="' + cls + '" d="M0 0 C' + f(L * .4) + ' ' + f(-W * .05) + ' ' + f(L * .8) + ' 0 ' + f(L * .96) + ' ' + f(W * .06) + '"/><path class="' + cls + '" d="M0 ' + f(-W * .14) + ' C' + f(L * .4) + ' ' + f(-W * .2) + ' ' + f(L * .7) + ' ' + f(-W * .1) + ' ' + f(L * .85) + ' 0"/>'; return v; }
      if (kind === 'round' || kind === 'lobed') { [-58, -30, 0, 30, 58].forEach(function (a) { var t = a * Math.PI / 180, r = kind === 'round' ? L * .78 : L * (Math.abs(a) > 40 ? .5 : Math.abs(a) > 10 ? .72 : .9); v += '<path class="' + cls + '" d="M' + (kind === 'round' ? f(L * .25) + ' 0' : '0 0') + ' L' + f((kind === 'round' ? L * .25 : 0) + Math.cos(t) * r) + ' ' + f(Math.sin(t) * (kind === 'round' ? W * .8 : W * 1.5) * (r / L)) + '"/>'; }); return v; }
      v += '<path class="' + cls + '" d="M0 0 L' + f(L * .94) + ' 0"/>';
      var pairs = kind === 'heart' ? [.16, .36, .56, .74] : [.3, .55];
      pairs.forEach(function (t) { var reach = W * (kind === 'heart' ? .8 : .7) * (1 - Math.abs(t - .4) * 1.1); v += '<path class="' + cls + '" d="M' + f(L * t) + ' 0 Q' + f(L * (t + .06)) + ' ' + f(-reach * .45) + ' ' + f(L * (t + .14)) + ' ' + f(-reach) + ' M' + f(L * t) + ' 0 Q' + f(L * (t + .06)) + ' ' + f(reach * .45) + ' ' + f(L * (t + .14)) + ' ' + f(reach) + '"/>'; });
      return v;
    }
    function leafPath(y, dx, dy, len, wid, spec) {
      var bx = PO_STEM, by = y, m = Math.sqrt(dx * dx + dy * dy), ux = dx / m, uy = dy / m;
      var lf = spec || PO_SPECIES[0].leaf, L = len * lf.scale, W = (wid / 2) * lf.scale;
      if (lf.kind === 'grass') { L = len; W = wid * .5; }
      var ang = Math.atan2(uy, ux) * 180 / Math.PI;
      var tipX = bx + ux * L, tipY = by + uy * L;
      return '<g class="po__leaf" transform="translate(' + bx + ' ' + by + ') rotate(' + ang.toFixed(1) + ')">' +
        '<path class="po__blade" d="' + outline(lf.kind, L, W, lf.rough) + '" fill="' + lf.fill + '" stroke="' + lf.stroke + '"/>' +
        (lf.gloss ? '<path class="po__gloss" d="M' + (L * .12).toFixed(1) + ' ' + (-W * .35).toFixed(1) + ' Q' + (L * .45).toFixed(1) + ' ' + (-W * .7).toFixed(1) + ' ' + (L * .8).toFixed(1) + ' ' + (-W * .25).toFixed(1) + '"/>' : '') +
        veins(lf.kind, L, W, lf.paleVeins) +
        '<circle class="po__vap" cx="' + (L * .86).toFixed(1) + '" cy="' + (-W * .6 - 4).toFixed(1) + '" r="3.4" transform="rotate(' + (-ang).toFixed(1) + ' ' + (L * .86).toFixed(1) + ' ' + (-W * .6 - 4).toFixed(1) + ')"/></g>';
    }
    /* The bench, drawn in the order things really stand: the fan and the lamp at the back, then
       the stand, then the tubing as one continuous tube — an outer glass line, a lighter glass
       body and the water inside, all on the same path, so the capillary, its bend into the beaker
       and the reservoir's T-junction fill without a gap — then the beaker's water over the part
       of the tube that dips into it, the beaker's glass in front, then the scale and the shoot,
       and the words last. Nothing stands behind the tube or the scale. The reservoir is open at
       the top, as it is on the bench. */
    var TUBE = 'M70 392 V312 Q70 300 82 300 H574';                 /* the capillary meets the shoot's tube at its centre line */
    var WIDE = 'M574 150 V293';                                     /* the shoot's tube: the same tubing, drawn wide */                 /* the capillary: up out of the beaker, along the scale, into the shoot's tube */
    var RES = 'M420 300 V140';                                      /* the reservoir, joined to it from above; its water stands at 140 */
    /* -6 to 452: "beaker of water" and "clamp stand" (y 434) stand 14 units above the bench's foot and "lamp" (y 30) 18 below its top,
       not on them (tools/edge-names.mjs, 9 Dec 2026) */
    stage.innerHTML = '<svg viewBox="0 -6 960 458" class="po__svg" role="img" aria-label="A bubble potometer on a bench: a leafy shoot held in an airtight rubber bung on a clamp stand, its tube joined to a capillary tube that lies along a millimetre scale and dips into a beaker of water at the far end, with an open reservoir and a tap rising from the capillary. A thermometer hangs on the stand; a fan and a lamp stand beyond the shoot.">' +
      '<rect x="0" y="-6" width="960" height="458" fill="#F7F4EC"/>' +
      '<path d="M0 414 H960" stroke="#C9BFA6" stroke-width="3"/>' +
      /* the fan, on its stand, beyond the shoot */
      '<g class="po__fan"><rect x="795" y="396" width="50" height="10" rx="3" fill="#4A4F55"/><rect x="817" y="206" width="6" height="190" fill="#6B7178"/>' +
      '<rect x="813" y="202" width="14" height="18" rx="4" fill="#5B6167"/>' +
      '<circle cx="820" cy="176" r="33" fill="#F4F6F7" stroke="#7F94A2" stroke-width="2"/>' +
      '<g class="po__blades" fill="#9AA6AE">' + [0, 90, 180, 270].map(function (a) { return '<path transform="rotate(' + a + ' 820 176)" d="M820 176 C828 168 844 160 848 171 C851 179 836 186 820 176 Z"/>'; }).join('') + '</g>' +
      '<g class="po__grille">' + (function () { var g = ''; for (var i = 0; i < 12; i++) { var t = i * Math.PI / 6; g += '<line x1="' + (820 + Math.cos(t) * 11).toFixed(1) + '" y1="' + (176 + Math.sin(t) * 11).toFixed(1) + '" x2="' + (820 + Math.cos(t) * 32).toFixed(1) + '" y2="' + (176 + Math.sin(t) * 32).toFixed(1) + '"/>'; } return g; })() + '<circle cx="820" cy="176" r="24"/><circle cx="820" cy="176" r="11" fill="#C9D0D5"/></g>' +
      '<circle cx="820" cy="176" r="4" fill="#4A4F55"/>' +
      '<g class="po__air"><path d="M782 160 H752"/><path d="M780 176 H746"/><path d="M782 192 H752"/></g></g>' +
      /* the lamp, on the bench beyond the fan, shining back over the shoot */
      '<g class="po__lamp"><rect x="902" y="396" width="48" height="10" rx="3" fill="#4A4F55"/><path d="M926 396 L922 74 L890 62" stroke="#6B7178" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M896 42 L856 36 L850 86 L892 80 Z" fill="#6B7178"/><path class="po__bulb" d="M856 38 L850 84 L836 62 Z" fill="#FFE99A"/></g>' +
      '<path class="po__beam" d="M846 50 L470 30 L470 214 L846 76 Z" fill="#FFE99A"/><ellipse class="po__glow" cx="' + PO_STEM + '" cy="112" rx="130" ry="100" fill="#FFE99A"/>' +
      '<path class="po__bag" d="M486 26 H664 Q680 26 680 42 V208 Q680 224 664 224 H486 Q470 224 470 208 V42 Q470 26 486 26 Z"/>' +
      /* the clamp stand, right of the shoot, with a thermometer hung on it */
      '<rect x="610" y="402" width="170" height="12" rx="3" fill="#4A4F55"/><rect x="700" y="54" width="9" height="350" fill="#6B7178"/>' +
      '<rect x="684" y="168" width="34" height="24" rx="3" fill="#4A4F55"/><rect x="620" y="176" width="66" height="8" fill="#4A4F55"/>' +
      '<path d="M588 168 v24 M622 168 v24" stroke="#4A4F55" stroke-width="6" stroke-linecap="round"/>' +
      '<g class="po__therm"><path d="M709 64 H740" stroke="#6B7178" stroke-width="3"/><rect x="734" y="56" width="12" height="120" rx="6" fill="#fff" stroke="#7F94A2" stroke-width="2"/><rect class="po__merc" x="738" y="120" width="4" height="50" fill="#D64545"/><circle cx="740" cy="182" r="8" fill="#D64545"/>' +
      '<text class="po__read po__tread" x="740" y="224" text-anchor="middle">20 °C</text><text class="po__read po__hread" x="30" y="32">50 % humidity</text></g>' +
      /* the beaker's back, so the tube shows inside it */
      '<path d="M30 330 V408 Q30 412 34 412 H126 Q130 412 130 408 V330" fill="#EAF4FA" stroke="none"/>' +
      /* the shoot's tube: wider glass, full of water, closed by the bung */
      /* the tubing, as one tube: glass outside, glass body, water inside — the capillary, the reservoir and the shoot's wide tube each layer at a time, so every join merges */
      '<path class="po__tube-out" d="' + TUBE + ' ' + RES + ' V122"/><path class="po__tube-out po__tube--wide" d="' + WIDE + '"/>' +
      '<path class="po__tube-glass" d="' + TUBE + ' ' + RES + ' V122"/><path class="po__tube-glass po__tube--wide" d="' + WIDE + '"/>' +
      '<path class="po__tube-water" d="' + TUBE + ' ' + RES + '"/><path class="po__tube-water po__tube--wide" d="' + WIDE + '"/>' +
      /* the reservoir's funnel, open at the top */
      '<path class="po__glass" d="M396 100 L414 122 V128 M444 100 L426 122 V128"/>' +
      '<g class="po__tap"><rect x="404" y="232" width="32" height="14" rx="3" fill="#6B7178"/><rect x="392" y="235" width="12" height="8" rx="2" fill="#9AA1A8"/><circle cx="388" cy="239" r="5" fill="#4A4F55"/></g>' +
      /* the beaker's water over the dipped end, then its glass in front */
      '<rect x="32" y="350" width="96" height="60" fill="#BFE0F5" opacity=".62"/>' +
      '<path d="M30 330 V408 Q30 412 34 412 H126 Q130 412 130 408 V330" fill="none" stroke="#7F94A2" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 350 H130" stroke="#8FB3C7" stroke-width="1.2" opacity=".8"/>' +
      /* the rubber bung, and the shoot in it */
      '<rect x="558" y="150" width="32" height="26" rx="4" fill="#6E4A33"/>' +
      '<g class="po__stem"><path d="M' + PO_STEM + ' 262 V28" stroke="#3E9A57" stroke-width="7" stroke-linecap="round"/><path d="M' + PO_STEM + ' 262 V178" stroke="#2F7D46" stroke-width="7" stroke-linecap="round" opacity=".55"/></g>' +
      /* a grass has no stem: the cut leaf bases stand in the water, and a short sheath at the bung holds the tuft */
      '<g class="po__tuft" style="display:none"><path d="M' + (PO_STEM - 5) + ' 262 L' + (PO_STEM - 3) + ' 178 M' + PO_STEM + ' 262 V178 M' + (PO_STEM + 5) + ' 262 L' + (PO_STEM + 3) + ' 178" stroke="#8FAA76" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M' + (PO_STEM - 9) + ' 152 Q' + PO_STEM + ' 126 ' + (PO_STEM + 9) + ' 152 Z" fill="#C9D9A6" stroke="#5E7A4B" stroke-width="1.2"/></g>' +
      '<g class="po__leaves">' + LEAVES.map(function (L) { return leafPath(L[0], L[1], L[2], L[3], L[4], PO_SPECIES[0].leaf); }).join('') + '</g>' +
      /* the scale under the capillary */
      '<rect x="98" y="310" width="440" height="36" rx="3" fill="#FFF9E6" stroke="#C9B77A" stroke-width="1.2"/>' +
      '<g class="po__ticks">' + ticks() + '</g>' +
      '<ellipse class="po__bubble" cx="' + PO_X0 + '" cy="300" rx="6" ry="3.4"/>' +
      '<g class="po__names"><text x="30" y="434">beaker of water</text><text x="160" y="284" text-anchor="middle">air bubble</text><text x="300" y="284" text-anchor="middle">capillary tube</text><text x="318" y="368" text-anchor="middle">scale, in mm</text>' +
      '<text x="388" y="112" text-anchor="end">reservoir</text><text x="378" y="246" text-anchor="end">tap</text><text x="436" y="198">rubber bung,</text><text x="436" y="226">airtight</text>' +
      '<text x="650" y="434">clamp stand</text><text x="862" y="182">fan</text><text x="900" y="30">lamp</text></g>' +
      '</svg>';
    var svg = stage.firstChild, bubble = svg.querySelector('.po__bubble'), leavesG = svg.querySelector('.po__leaves'), leafEls = svg.querySelectorAll('.po__leaf'), leafKind = 'bean';
    function growLeaves(sp) {
      if (sp.id === leafKind) return; leafKind = sp.id;
      leavesG.innerHTML = (sp.leaf.kind === 'grass' ? GRASS : LEAVES).map(function (L) { return leafPath(L[0], L[1], L[2], L[3], L[4], sp.leaf); }).join('');
      svg.querySelector('.po__stem').style.display = sp.leaf.kind === 'grass' ? 'none' : '';
      svg.querySelector('.po__tuft').style.display = sp.leaf.kind === 'grass' ? '' : 'none';
      leafEls = svg.querySelectorAll('.po__leaf');
    }
    var tread = svg.querySelector('.po__tread'), hread = svg.querySelector('.po__hread'), merc = svg.querySelector('.po__merc'), glow = svg.querySelector('.po__glow');

    /* ----- the clock and the reading ----- */
    var clock = h('div', 'po__clock', '<b>0:00</b><span>of <i></i> · runs at ×30</span>');
    var clockB = clock.querySelector('b'), clockOf = clock.querySelector('i');
    var read = h('div', 'po__reading', '<span class="po__at">bubble at <b>0</b> mm</span>'); read.setAttribute('aria-live', 'polite');
    var atB = read.querySelector('b');
    var btns = h('div', 'po__btns');
    var bStart = h('button', 'wbtn po__start', '▶ Start the clock'), bReset = h('button', 'wbtn wbtn--quiet po__tapbtn', 'Open the tap'), bRecord = h('button', 'wbtn po__rec', 'Record this run'), bNew = h('button', 'wbtn wbtn--quiet po__newshoot', 'Use a shoot from another plant');
    var bLine = h('button', 'wbtn wbtn--quiet po__newline', '＋ New line on the graph');
    var bSet = h('button', 'wbtn wbtn--quiet po__resetset', '↺ Reset the settings'), bAll = h('button', 'wbtn po__resetall', '↺ Reset the practical');
    bSet.setAttribute('data-tip', 'The settings back to the start — the plant, the leaves, the light, the temperature, the humidity, the wind, the grease, the joint and the time. Your recorded runs are kept.');
    /* what each button is for, shown at once on hover or keyboard focus */
    bStart.setAttribute('data-tip', 'Starts the clock. The bubble moves as fast as the shoot takes water in, at 30 times real speed.');
    bReset.setAttribute('data-tip', 'Opens the reservoir tap: water pushes the bubble back to the 0 mark, ready for the next run.');
    bRecord.setAttribute('data-tip', 'Keeps this run as a trial of these conditions, in the table — up to five trials a row.');
    bNew.setAttribute('data-tip', 'A shoot cut from a different plant of the same kind: a true replicate. Repeating on one shoot is a technical replicate — it shows how steady your measuring is, not how plants differ.');
    bLine.setAttribute('data-tip', 'Keeps what you have and starts a new line on the graph, in its own colour and with its own table, so you can compare: another plant, the fan on, the dark…');
    bAll.setAttribute('data-tip', 'Everything back to the start: the settings, the bubble, the shoot, the tables and the graph. When there is a table to lose it asks first: press it twice.');
    /* two rows: the run — start, tap, record — with the settings reset at its end; the comparisons — another plant, a new
       line — with the practical's reset at its end */
    var rowA = h('div', 'po__brow'), rowB = h('div', 'po__brow');
    [bStart, bReset, bRecord, bSet].forEach(function (b) { b.type = 'button'; rowA.appendChild(b); });
    /* the standing question, next to the button it is about, and OUTSIDE the table the teacher's
       word gates — the student is collecting data long before that word is given */
    var bWhy = h('button', 'wbtn wbtn--quiet po__whybtn', '? Why repeat? Why a new shoot?');
    bWhy.setAttribute('aria-expanded', 'false');
    [bNew, bWhy, bLine, bAll].forEach(function (b) { b.type = 'button'; rowB.appendChild(b); });
    btns.appendChild(rowA); btns.appendChild(rowB);
    var whyBox = h('div', 'po__why'); whyBox.hidden = true;
    bWhy.addEventListener('click', function () {
      whyBox.hidden = !whyBox.hidden;
      bWhy.setAttribute('aria-expanded', whyBox.hidden ? 'false' : 'true');
      bWhy.classList.toggle('is-open', !whyBox.hidden);
      if (!whyBox.hidden) paintWhy();
    });
    function paintWhy() {
      if (whyBox.hidden) return;
      var rs = groups().filter(function (g) { return g.line === PO_STATE.line; });
      /* the conditions the student has worked on hardest — most shoots, then most trials, then the
         most recent. A stated, neutral rule, so the panel is not quietly picking its best example. */
      var best = null, bk = -1, bn = -1;
      rs.forEach(function (g) {
        var k = poShootStats(g).k, t = g.trials.length;
        if (k > bk || (k === bk && t >= bn)) { bk = k; bn = t; best = g; }
      });
      /* on the IGCSE bench the lesson IS the anomalous result, so a row holding one of the student's
         own red trials is the row to talk about */
      if (PO_STATE.mode !== 'full') {
        var red = rs.filter(function (g) { return g.trials.some(function (t) { return t.r.notZero; }) && g.trials.length >= 3; })[0];
        if (red) best = red;
      }
      whyBox.innerHTML = PO_STATE.mode === 'full' ? poWhyHtml(best, best && PO_STATE.iv ? poIvSaid(best.s, PO_STATE.iv) : '') : poWhyIgcse(best, best && PO_STATE.iv ? poIvSaid(best.s, PO_STATE.iv) : '');
      var go = whyBox.querySelector('.po__why__go');
      if (go) go.addEventListener('click', function () {
        var r = modeBox.querySelector('input[value="full"]'); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
        paintWhy(); bNew.focus();
      });
    }
    bRecord.disabled = true;
    var result = h('div', 'po__result'); result.hidden = true; result.setAttribute('aria-live', 'polite');
    var say = h('p', 'po__say');

    /* ----- the model ----- */
    function settings() {
      var sp = PO_SPECIES.filter(function (s) { return s.id === species.value; })[0];
      return { sp: sp, leaves: +leaves.inp.value, light: +light.inp.value, temp: +temp.inp.value, hum: +hum.inp.value, wind: +wind.inp.value, grease: grease.value, joint: joint.value, time: +time.value, shoot: PO_STATE.shoot };
    }
    function rateOf(s) {
      var g = poGreaseF(s.sp, s.grease);
      return s.sp.base * (s.leaves / 5) * poLightF(s.light) * poEvapF(s.sp, s.temp, s.hum) * PO_WINDF[s.wind] * g;
    }
    global.PoModel = { rateOf: rateOf, species: PO_SPECIES, wind: PO_WIND, vpd: poVpd, evap: poEvapF };   /* for the audits: the curve each factor gives */
    var pos = 0, run = null, raf = null, lastRun = null;
    function remember() { PO_STATE.set = settings(); PO_STATE.pos = pos; PO_STATE.runs = runs; poPersist(); }   /* the shoot and its factor already live in PO_STATE */
    /* Everything but the independent variable is disabled, and says so. */
    /* The controlled variables are held constant WITHIN A LINE, which is the unit a table and a
       set of conditions belong to. So they are settable while the current line is still empty —
       that is when you decide what this line is — and locked the moment its first run is
       recorded. It makes "New line on the graph" work the way it reads: start a line, set the
       one thing you want to compare, and it holds for every row of that line. */
    function lineOpen() { return !runs.some(function (r) { return (r.line || 0) === PO_STATE.line; }); }
    function freezeControls() {
      var iv = PO_STATE.iv, live = iv ? PO_IVCTL[iv] : null, open = lineOpen();
      ctl.querySelectorAll('.po__row').forEach(function (row) {
        if (row === ivRow) return;
        var inp = row.querySelector('input,select'); if (!inp) return;
        var isIv = !!iv && inp.getAttribute('data-k') === live;
        var frozen = !!iv && !isIv && !open;
        if (!run) inp.disabled = frozen;          /* a run locks the lot; this owns the rest of the time */
        row.classList.toggle('po__row--frozen', frozen);
        row.classList.toggle('po__row--open', !!iv && !isIv && open);
        row.classList.toggle('po__row--isiv', isIv);
      });
      ivRow.classList.toggle('po__row--set', !!iv);
    }
    function paintConditions() {
      var s = settings();
      freezeControls();
      speciesNote.textContent = s.sp.note; growLeaves(s.sp);
      leaves.val.textContent = s.leaves; light.val.textContent = s.light + ' %'; temp.val.textContent = s.temp + ' °C'; hum.val.textContent = s.hum + ' %'; wind.val.textContent = PO_WIND[s.wind];
      clockOf.textContent = s.time + ' min';
      leafEls.forEach(function (l, i) { l.classList.toggle('is-off', i >= s.leaves); });
      glow.style.opacity = (s.light / 100 * .55).toFixed(2);
      svg.querySelector('.po__bulb').style.opacity = (.25 + s.light / 100 * .75).toFixed(2);
      merc.setAttribute('y', (172 - s.temp / 50 * 104).toFixed(1)); merc.setAttribute('x', 738); merc.setAttribute('height', (s.temp / 50 * 104 + 4).toFixed(1));
      svg.querySelector('.po__beam').style.opacity = (s.light / 100 * .22).toFixed(2);
      tread.textContent = s.temp + ' °C'; hread.textContent = s.hum + ' % humidity';
      svg.classList.toggle('is-bagged', s.hum >= 85);
      svg.classList.toggle('is-dark', s.light <= 10);
      svg.setAttribute('data-wind', s.wind);
      svg.classList.toggle('is-greased', s.grease !== 'none');
      var r = rateOf(s);
      remember();
      svg.style.setProperty('--vap', (2.6 / Math.max(.15, r / 2.5)).toFixed(2) + 's');
      if (!run) {
        var expected = r * s.time;
        say.innerHTML = expected > 100
          ? 'At these settings the bubble would travel about <b>' + Math.round(expected) + ' mm</b> in ' + s.time + ' min — past the end of the scale. Measure for less time, or slow the shoot down.'
          : 'Change what you like, then start the clock. Every setting is one factor; change one at a time if you want to see what it does.';
      }
    }
    [leaves, light, temp, hum, wind].forEach(function (r) { r.inp.addEventListener('input', paintConditions); });
    [species, grease, joint, time].forEach(function (s) { s.addEventListener('change', paintConditions); });

    function setBubble(mm) { pos = mm; PO_STATE.pos = mm; bubble.setAttribute('cx', (PO_X0 + mm * PO_MM).toFixed(1)); atB.textContent = String(Math.round(mm)); }   /* read as the scale is read: to the nearest millimetre */
    function fmt(sec) { var m = Math.floor(sec / 60), s2 = Math.floor(sec % 60); return m + ':' + (s2 < 10 ? '0' : '') + s2; }

    function start() {
      if (run) { finish(); return; }                       /* a second press skips to the end */
      var s = settings(), rate = rateOf(s) * PO_STATE.shootF * (1 + (Math.random() - .5) * .2);   /* repeats on a real bench differ by a few per cent: hand timing, a bubble that hesitates */
      var d = rate * s.time, from = pos, capped = false, leak = s.joint === 'open', stuck = false;
      if (leak) { d *= .35 + Math.random() * .5; if (Math.random() < .25) { d *= .3; stuck = true; } }
      d += poJitter(); if (d < .6) d = .6 + Math.random() * .4;   /* the bench's own random error, on top of the shoot's few per cent */   /* air drawn in at the joint instead of water: the bubble moves less, and by a different amount each time */
      if (from + d > 100) { d = 100 - from; capped = true; }
      run = { s: s, rate: rate, d: d, from: from, capped: capped, leak: leak, stuck: stuck, notReset: from >= .5, t0: null, T: s.time * 2000 };
      result.hidden = true; bRecord.disabled = true; bStart.textContent = 'Skip to the end';
      ctl.classList.add('is-locked'); ctl.querySelectorAll('input,select').forEach(function (e) { e.disabled = true; });
      svg.classList.add('is-running');
      say.textContent = 'Running. The bubble moves as fast as the shoot takes water in — almost as fast as its leaves lose it.';
      if (still) { finish(); return; }
      raf = requestAnimationFrame(tick);
    }
    function tick(now) {
      if (!run) return;
      if (!stage.isConnected) { raf = null; run = null; return; }
      if (run.t0 == null) run.t0 = now;
      var k = Math.min(1, (now - run.t0) / run.T);
      setBubble(run.from + run.d * k);
      clockB.textContent = fmt(k * run.s.time * 60);
      if (k < 1) raf = requestAnimationFrame(tick); else finish();
    }
    function finish() {
      if (raf) cancelAnimationFrame(raf); raf = null;
      var r = run; run = null;
      /* the bubble settles on the millimetre mark it will be read at, so the drawing and the numbers agree exactly */
      var start = Math.round(r.from), end = Math.round(r.from + r.d);
      setBubble(end); clockB.textContent = fmt(r.s.time * 60);
      svg.classList.remove('is-running');
      ctl.classList.remove('is-locked'); ctl.querySelectorAll('input,select').forEach(function (e) { e.disabled = false; }); freezeControls();
      bStart.textContent = '▶ Start the clock';
      var distance = r.notReset ? end : end - start, mins = r.s.time, rate = distance / mins, vol = Math.PI * PO_BORE_R * PO_BORE_R * +rate.toFixed(2);   /* from the rate as printed, so checking the line gives the same number */   /* without the tap the scale is read from 0 */
      lastRun = { s: r.s, distance: distance, rate: rate, leak: r.leak, notZero: !!r.notReset };
      result.hidden = false;
      result.innerHTML = '<div class="po__stat"><span>Distance moved</span><b>' + distance + ' mm</b><small>' + (r.notReset ? 'read from 0 to ' + end + ' on the scale — but the bubble started at ' + start : 'from ' + start + ' to ' + end + ' on the scale, read to the nearest mm (± 0.5)') + '</small></div>' +
        '<div class="po__stat"><span>Rate of uptake</span><b>' + rate.toFixed(2) + ' mm/min</b><small>' + distance + ' mm ÷ ' + mins + ' min</small></div>' +
        '<div class="po__stat"><span>Volume taken up</span><b>' + vol.toFixed(2) + ' mm³/min</b><small>π × 0.5² × ' + rate.toFixed(2) + ', for a 1 mm bore</small></div>' +
        (r.notReset ? '<p class="po__warn">The bubble started at ' + start + ' mm, not 0, and this bench reads the scale from 0 — so the distance is ' + start + ' mm too long and the rate too high. The reading you want is where the bubble ended minus where it started: ' + end + ' − ' + start + ' = ' + (end - start) + ' mm. You can still record it: it goes in the table marked in red, and you will see what one bad trial does to the spread. Open the tap before the next run.</p>' : '') +
        (r.capped ? '<p class="po__warn">The bubble reached the end of the scale before the time was up, so this reading is too small. Open the tap, and measure for less time or slow the shoot down.</p>' : '') +
        (r.leak ? '<p class="po__warn">The joint at the bung was not sealed. Air was drawn in there instead of water from the tube, so the bubble moved less than the shoot took up' + (r.stuck ? ' — and stuck for part of the run' : '') + '. Every leaking reading is too small (a systematic error) and by a different distance each time (a random one on top). Seal the joint with petroleum jelly.</p>' : '');
      var full = trialsFor(r.s) >= MAX_TRIALS;
      bRecord.disabled = !!r.capped || full;
      remember();
      say.textContent = r.notReset ? 'The bubble did not start from 0. Record it if you like — it will be marked in red — then open the tap and run again.' : r.capped ? 'Not a fair reading — the bubble ran out of scale.' : full ? 'Five trials for these conditions already: change something for the next row.' : r.leak ? 'You can record it — a leaking reading in the table is worth seeing next to a sealed one.' : 'Read the scale, then record the run as a trial. Repeat it for a mean, or change one factor for a new row.';
    }
    function resetBubble() {
      if (run) return;
      svg.classList.add('is-tapping');
      var from = pos, t0 = null;
      function back(now) {
        if (t0 == null) t0 = now;
        var k = still ? 1 : Math.min(1, (now - t0) / 600);
        setBubble(from * (1 - k)); clockB.textContent = '0:00';
        if (k < 1 && stage.isConnected) requestAnimationFrame(back); else { svg.classList.remove('is-tapping'); remember(); }
      }
      if (still) back(0); else requestAnimationFrame(back);   /* without motion the bubble is back at once, so a run can start straight after */
      result.hidden = true; bRecord.disabled = true;
      say.textContent = 'Tap opened: water from the reservoir pushed the bubble back to the start. Close it and you are ready to go again.';
    }
    /* the whole practical back to its first state — a run in progress dropped, the settings as they were, the bubble at 0,
       shoot A, the table empty. The teacher's word, once given, holds for the session. */
    /* the settings alone, back to the start: the runs, the lines and the shoot stay */
    function resetSettings() {
      if (run) return;
      species.value = 'bean'; leaves.inp.value = 5; light.inp.value = 60; temp.inp.value = 20; hum.inp.value = 50; wind.inp.value = 0; grease.value = 'none'; joint.value = 'sealed'; time.value = '5';
      paintConditions();
      say.textContent = 'Settings back to the start: French bean, 5 leaves, 60 % light, 20 °C, 50 % humidity, still air, no grease, joint sealed, 5 minutes. Your runs and lines are kept.';
    }
    function resetAll() {
      if (raf) cancelAnimationFrame(raf); raf = null; run = null; lastRun = null;
      svg.classList.remove('is-running'); svg.classList.remove('is-tapping');
      ctl.classList.remove('is-locked'); ctl.querySelectorAll('input,select').forEach(function (e) { e.disabled = false; }); freezeControls();
      bStart.textContent = '▶ Start the clock';
      species.value = 'bean'; leaves.inp.value = 5; light.inp.value = 60; temp.inp.value = 20; hum.inp.value = 50; wind.inp.value = 0; grease.value = 'none'; joint.value = 'sealed'; time.value = '5';
      PO_STATE.shoot = 1; PO_STATE.shootF = .84 + Math.random() * .32; PO_STATE.shootFs = { 1: PO_STATE.shootF };   /* shoot A is a shoot like any other: fixed at 1.00 it was the model's own rate, with B and C scattered round it */
      runs.length = 0; errK = 'none'; PO_STATE.err = 'none'; PO_STATE.line = 0; PO_STATE.lineNames = []; PO_STATE.hidden = []; PO_STATE.dots = true; bDots.setAttribute('aria-pressed', 'true');
      errBar.querySelectorAll('button[data-k]:not(.po__dots)').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-k') === 'none' ? 'true' : 'false'); });
      pop.hidden = true; popTerm = null;
      result.hidden = true; bRecord.disabled = true; clockB.textContent = '0:00';
      setBubble(0); paintConditions(); paintData();
      say.textContent = 'Back to the start: the settings as they were, the bubble at 0, shoot A, and the table cleared.';
    }
    /* a button that would lose recorded work asks first: pressed once it becomes the question and waits five seconds
       for the second press; left alone, it forgets. With nothing to lose it just does the thing. */
    function armed(b, question, sure, doIt) {
      var timer = null, label = b.textContent;
      function disarm() { clearTimeout(timer); timer = null; b.classList.remove('is-armed'); b.textContent = label; }
      b.addEventListener('click', function () {
        if (!sure()) { doIt(); return; }
        if (b.classList.contains('is-armed')) { disarm(); doIt(); return; }
        label = b.textContent;                              /* the words may have changed since it was wired */
        b.classList.add('is-armed'); b.textContent = typeof question === 'function' ? question() : question;
        say.textContent = 'That would lose the runs you have recorded. Press it again to go ahead, or leave it and it forgets in a few seconds.';
        timer = setTimeout(disarm, 5000);
      });
    }
    bStart.addEventListener('click', start);
    bReset.addEventListener('click', resetBubble);
    bSet.addEventListener('click', resetSettings);
    armed(bAll, 'Sure? Press again to reset', function () { return runs.length > 0; }, resetAll);
    bNew.addEventListener('click', function () {
      if (run) return;
      if (poShootsOnLine() >= PO_MAX_SHOOTS) {
        say.textContent = PO_MAX_SHOOTS + ' shoots on this line already — as many as the table holds. Finish the ones you have, or start a new line on the graph.';
        return;
      }
      PO_STATE.shoot = (PO_STATE.shoot || 1) + 1; PO_STATE.shootF = .84 + Math.random() * .32; PO_STATE.shootFs[PO_STATE.shoot] = PO_STATE.shootF;
      resetBubble(); remember();
      say.textContent = 'Shoot ' + String.fromCharCode(64 + PO_STATE.shoot) + ', cut from another plant of the same kind: its own leaves, its own rate. Trials on one shoot are technical replicates; shoots from different plants are true replicates — only they say something about the species.';
    });

    /* ----- the results table: one row per set of conditions, up to five trials, and what the trials say -----
       A run is recorded as a trial of its conditions (everything set, the shoot aside); five is the
       most for one row. From two trials on, the row shows the mean, the standard deviation, the
       standard error and a 95 % confidence interval, each with a plain-words note on what it is
       and how it was worked out. The graph plots the means, with the error you choose: whiskers for
       the SD or the SE, a band for the confidence interval. */
    var runs = PO_STATE.runs;
    var MAX_TRIALS = 5, T95 = PO_T95;
    var tableBox = h('div', 'po__data'); tableBox.hidden = true;
    /* the reveal: a word from the teacher shows the table and the graph the page has kept */
    var NEED = (global.LAB_CONFIG && global.LAB_CONFIG.potometerUnlock) || '';
    var unlocked = !NEED || PO_STATE.unlocked;
    var gate = h('div', 'po__gate');
    gate.innerHTML = '<span class="po__kept"></span><form class="po__unlock"><label>The page has kept every run you recorded. Your teacher has the word that shows its table and graph: <input type="password" autocomplete="off" aria-label="The word" placeholder="the word"></label><button type="submit" class="wbtn">Show them</button><span class="po__gatesay" role="status"></span></form>';
    var kept = gate.querySelector('.po__kept'), gateForm = gate.querySelector('form'), gateIn = gate.querySelector('input'), gateSay = gate.querySelector('.po__gatesay');
    gateForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var word = gateIn.value.trim().toLowerCase(); if (!word) return;
      sha256hex(word).then(function (hex) {
        if (hex === NEED) { unlocked = true; PO_STATE.unlocked = true; try { sessionStorage.setItem('plants-lab.potometer.unlocked', '1'); } catch (e) {} gateIn.value = ''; gateSay.textContent = ''; paintData(); }
        else { gateSay.textContent = 'Not that word.'; gateIn.select(); }
      });
    });
    var tableWrap = h('div', 'po__tablewrap'), tabsEl = h('div', 'po__linetabs'), pop = h('div', 'po__pop'), chart = h('div', 'po__chart'), popTerm = null, popLevel = '';
    pop.hidden = true;
    var tools = h('div', 'po__tools');
    var errK = PO_STATE.err || 'none', kNow = 0;   /* kNow: shoots on the current line, set by paintData — the gate on SE and CI */
    var errBar = h('div', 'po__errbar', '<span class="po__errbar__l">Error bars</span>');
    [['none', 'none'], ['sd', 'standard deviation'], ['se', 'standard error'], ['ci', '95 % confidence interval']].forEach(function (o) {
      var b = h('button', 'po__errbar__b', esc(o[1])); b.type = 'button'; b.setAttribute('data-k', o[0]); b.setAttribute('aria-pressed', o[0] === errK ? 'true' : 'false');
      b.addEventListener('click', function () {
        errK = o[0]; PO_STATE.err = errK; errBar.querySelectorAll('button[data-k]:not(.po__dots)').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-k') === errK ? 'true' : 'false'); }); paintData(); });   /* the ? on the column heading explains the statistic; choosing one only draws it */
      errBar.appendChild(b);
    });
    /* the trials themselves can be hidden, so the means and their error bars stand clear */
    var bDots = h('button', 'po__errbar__b po__dots', '× every trial'); bDots.type = 'button'; bDots.setAttribute('data-k', 'dots'); bDots.setAttribute('aria-pressed', PO_STATE.dots ? 'true' : 'false'); bDots.title = 'Show or hide the single trials behind each mean';
    bDots.addEventListener('click', function () { PO_STATE.dots = !PO_STATE.dots; bDots.setAttribute('aria-pressed', PO_STATE.dots ? 'true' : 'false'); poPersist(); paintData(); });
    errBar.appendChild(h('span', 'po__errbar__l po__errbar__l2', 'Points')); errBar.appendChild(bDots);
    /* The same results, laid out the two ways a student will be asked for them. 0610 wants one
       ruled table with the repeats and the mean together; the IB wants the raw data and the
       processed data in separate, separately titled tables. Showing the difference beats
       describing it. */
    errBar.appendChild(h('span', 'po__errbar__l po__errbar__l2', 'Table style'));
    [['igcse', 'IGCSE'], ['ib', 'IB']].forEach(function (o) {
      var b = h('button', 'po__errbar__b po__style', esc(o[1])); b.type = 'button'; b.setAttribute('data-s', o[0]);
      b.setAttribute('aria-pressed', PO_STATE.style === o[0] ? 'true' : 'false');
      b.setAttribute('title', o[0] === 'ib'
        ? 'Table 1 the raw data, Table 2 the processed data, each titled above it and each heading carrying its unit and uncertainty'
        : 'One ruled table: the conditions, the repeats and the mean, with the unit in every heading');
      b.addEventListener('click', function () {
        PO_STATE.style = o[0];
        errBar.querySelectorAll('.po__style').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-s') === o[0] ? 'true' : 'false'); });
        poPersist(); paintData();
      });
      errBar.appendChild(b);
    });
    var bCopy = h('button', 'wbtn wbtn--quiet', 'Copy the table'), bClear = h('button', 'wbtn wbtn--quiet', 'Clear the table');
    [bCopy, bClear].forEach(function (b) { b.type = 'button'; tools.appendChild(b); });
    tableBox.appendChild(errBar); tableBox.appendChild(tabsEl); tableBox.appendChild(tableWrap); tableBox.appendChild(pop); tableBox.appendChild(chart); tableBox.appendChild(tools);

    var keyOf = poKeyOf, condText = poCondText;
    /* grease and the joint are part of a row's identity (poKeyOf), so a row is wholly on this bench
       or wholly off it — filtering by group leaves each trial's index pointing at the real array */
    function poShootsOnLine() {
      var seen = {}, k = 0;
      runs.forEach(function (r) { var sh = r.s && r.s.shoot; if (sh && (r.line || 0) === PO_STATE.line && !seen[sh]) { seen[sh] = 1; k++; } });
      return k;
    }
    function groups() {
      var G = poGroups(runs);
      if (PO_STATE.mode === 'full') return G;
      var first = poFirstShoots();
      return G.filter(function (g) { return poInMode(g.s); }).map(function (g) {
        var f = first[g.line];
        if (f == null) return g;
        var keep = g.trials.filter(function (t) { var sh = t.r.s && t.r.s.shoot; return sh == null || sh === f; });
        return keep.length === g.trials.length ? g : poNest({ key: g.key, line: g.line, s: g.s, trials: keep }, [f]);   /* each t.i still indexes the real array */
      }).filter(function (g) { return g.trials.length; });
    }
    /* five trials is the cap for ONE shoot at one set of conditions. Counting across shoots would make
       the second shoot unrunnable at every condition the first had finished — which is the whole point
       of cutting it. Compared against the argument's own shoot, not the one now mounted. */
    function trialsFor(s) {
      var k = keyOf(s), sh = s.shoot;
      return runs.filter(function (r) { return keyOf(r.s) === k && (r.line || 0) === PO_STATE.line && r.s.shoot === sh; }).length;
    }
    var stats = poStats;
    var TERMS = PO_TERMS;
    function showTerm(term, level) {
      if (!PO_TERMS[term]) return;
      popTerm = term; popLevel = level || '';
      pop.innerHTML = poPopHTML(term, runs, level);
      pop.hidden = false;
      pop.querySelector('.po__pop__x').addEventListener('click', function () { pop.hidden = true; popTerm = null; });
    }
    bRecord.addEventListener('click', function () {
      if (!lastRun) return;
      if (trialsFor(lastRun.s) >= MAX_TRIALS) { say.textContent = 'Five trials for these conditions already. Change something for the next row, or clear the table.'; bRecord.disabled = true; return; }
      lastRun.line = PO_STATE.line; runs.push(lastRun); var n = trialsFor(lastRun.s); lastRun = null; bRecord.disabled = true;
      paintData();
      say.textContent = 'Recorded as trial ' + n + ' of these conditions. Open the tap before the next run.' + (n >= MAX_TRIALS ? ' That is five — enough for a mean; change something for the next row.' : '');
    });
    /* Clear empties every table on every line — "Delete this line", above the table, is the one-line
       version — so when there is more than one line its words and its question say so. It also
       forgets a finished run that was never recorded, so nothing drops into the fresh table unasked. */
    function poLineCount() { var ls = {}; runs.forEach(function (r) { ls[r.line || 0] = 1; }); return Object.keys(ls).length; }
    armed(bClear, function () {
      var k = poLineCount();
      return k > 1 ? 'Clear all ' + k + ' lines? Press again' : 'Sure? Press again to clear';
    }, function () { return runs.length > 0; }, function () {
      runs.length = 0; PO_STATE.line = 0; PO_STATE.lineNames = []; PO_STATE.hidden = [];
      lastRun = null; bRecord.disabled = true;
      paintData();
      say.textContent = 'The tables are empty. Your settings, the shoot and the independent variable are as they were.';
    });
    bLine.addEventListener('click', function () {
      if (run) return;
      var have = runs.some(function (r) { return (r.line || 0) === PO_STATE.line; });
      if (!have) { say.textContent = poLineName(PO_STATE.line) + ' has no runs yet: record a run first, then start the next line.'; return; }
      var next = 0; runs.forEach(function (r) { next = Math.max(next, (r.line || 0) + 1); });
      PO_STATE.line = next; PO_STATE.lineNames[next] = '';   /* a line number can come back after a delete; its old name must not */
      remember(); paintData();
      say.textContent = poLineName(next) + ' started, in ' + PO_LINE_WORD[next % PO_LINE_WORD.length] + '. Everything but the independent variable is unlocked until you record the first run on it: change the ONE thing you want to compare — another plant, the fan on, the leaves greased — and it is held constant for the rest of this line.';
    });
    /* Changing the independent variable is starting a new experiment, not editing this one:
       the settings that were held constant would differ between the rows already taken and the
       rows to come, and a table like that proves nothing. So it asks, and then clears. */
    var ivWas = PO_STATE.iv || '';
    ivSel.addEventListener('change', function () {
      var want = ivSel.value;
      if (want === ivWas) return;
      if (runs.length) {
        var ok = window.confirm('Changing the independent variable starts the experiment again, because everything else has to be held constant from the first run.\n\nThe ' +
                                runs.length + ' run' + (runs.length === 1 ? '' : 's') + ' already recorded will be cleared. Go ahead?');
        if (!ok) { ivSel.value = ivWas; return; }
        runs.length = 0; PO_STATE.line = 0; PO_STATE.lineNames = []; PO_STATE.hidden = [];
      }
      ivWas = want; PO_STATE.iv = want || null;
      poPersist(); paintConditions(); paintData();
      say.textContent = want
        ? poFact(want)[1].replace(/ \(.*\)$/, '') + ' is the independent variable. Everything else is now held constant — change it, run, record, and repeat.'
        : 'No independent variable chosen: every setting is free, and the table lists the conditions in full.';
    });

    /* ----- Copy the table: exactly what is on the screen -----
       It used to rebuild its own export — a Conditions string in every row, five trial columns
       whatever was used, every statistic whatever the error bar said, and every line at once — so
       what a student pasted was not the table they had been looking at. Now it reads the table(s)
       drawn for this line, in the style chosen: each title above its table, the two-level headings
       with their merged cells, the controlled variables, and what n counts. The grey distance under
       each rate, the ✕ buttons and the [?] marks stay behind: they are aids at the bench, not part of
       a table anyone hands in. It goes to the clipboard twice over — as a real table for Word, Docs
       or Pages, and as tab-separated text for a spreadsheet. */
    function poCellText(td) {
      var c = td.cloneNode(true);
      c.querySelectorAll('small, .po__del').forEach(function (e) { e.parentNode.removeChild(e); });
      return c.textContent.replace(/\s+/g, ' ').trim();
    }
    function poGrid(tbl) {                             /* rowspan and colspan opened out into a plain grid */
      var grid = [];
      [].slice.call(tbl.rows).forEach(function (tr, ri) {
        grid[ri] = grid[ri] || [];
        var ci = 0;
        [].slice.call(tr.cells).forEach(function (td) {
          while (grid[ri][ci] !== undefined) ci++;
          var t = poCellText(td), rs = td.rowSpan || 1, cs = td.colSpan || 1;
          for (var r = 0; r < rs; r++) for (var c = 0; c < cs; c++) {
            grid[ri + r] = grid[ri + r] || [];
            grid[ri + r][ci + c] = r === 0 && c === 0 ? t : '';
          }
          ci += cs;
        });
      });
      return grid;
    }
    function poCleanTable(tbl) {
      var c = tbl.cloneNode(true);
      c.querySelectorAll('small, .po__del, colgroup, caption').forEach(function (e) { e.parentNode.removeChild(e); });
      c.querySelectorAll('.po__term').forEach(function (e) { e.parentNode.replaceChild(document.createTextNode(e.textContent), e); });
      c.querySelectorAll('.po__srow td').forEach(function (td) { td.setAttribute('style', 'font-weight:bold;background:#EEF3EC'); });
      c.querySelectorAll('*').forEach(function (e) { e.removeAttribute('class'); e.removeAttribute('title'); e.removeAttribute('data-i'); });
      c.removeAttribute('class');
      c.setAttribute('border', '1'); c.setAttribute('cellspacing', '0'); c.setAttribute('cellpadding', '4');
      c.setAttribute('style', 'border-collapse:collapse;font-family:Calibri,Arial,sans-serif;font-size:11pt');
      c.querySelectorAll('th,td').forEach(function (x) { x.setAttribute('style', (x.getAttribute('style') || '') + ';border:1px solid #000;padding:3px 6px;vertical-align:middle'); });
      return c.outerHTML;
    }
    function poCopyBlocks() {
      var html = [], tsv = [], multiLine = tabsEl.querySelectorAll('.po__linetab').length > 1;
      if (multiLine) {
        var nm = (PO_STATE.lineNames[PO_STATE.line] || '').trim();
        var head = poLineName(PO_STATE.line) + (nm && nm !== poLineName(PO_STATE.line) ? ' — ' + nm : '');
        html.push('<p><b>' + esc(head) + '</b></p>'); tsv.push(head, '');
      }
      tableWrap.querySelectorAll('table.po__table').forEach(function (tbl, ti) {
        var cap = tbl.querySelector('caption'), capText = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
        if (ti) { html.push('<p></p>'); tsv.push(''); }
        html.push('<p>' + (cap ? cap.innerHTML : '') + '</p>' + poCleanTable(tbl));
        tsv.push(capText);
        poGrid(tbl).forEach(function (row) { tsv.push(row.join('\t')); });
        /* what belongs with THIS table: the controlled variables, and what n counts */
        var sib = tbl.nextElementSibling;
        while (sib && sib.tagName !== 'TABLE') {
          var t = sib.textContent.replace(/\s+/g, ' ').trim();
          if (sib.classList.contains('po__ctrlvars')) { html.push('<p>' + sib.innerHTML + '</p>'); tsv.push(t); }
          else if (/^n = \d+ shoots/.test(t)) { var stop = t.indexOf('. '), first = stop > 0 ? t.slice(0, stop + 1) : t;   /* no look-behind: older iPad Safari would refuse the whole file */ html.push('<p><i>n</i>' + esc(first.slice(1)) + '</p>'); tsv.push(first); }
          sib = sib.nextElementSibling;
        }
      });
      return { html: html.join('\n'), tsv: tsv.join('\n') };
    }
    bCopy.addEventListener('click', function () {
      var out = poCopyBlocks(), label = bCopy.textContent;
      if (!out.tsv.trim()) return;
      var done = function () { bCopy.textContent = 'Copied — paste into a document or a spreadsheet'; setTimeout(function () { bCopy.textContent = label; }, 2400); };
      function plain() {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.tsv).then(done, fallback);
        else fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = out.tsv; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
      try {
        if (navigator.clipboard && navigator.clipboard.write && global.ClipboardItem) {
          navigator.clipboard.write([new global.ClipboardItem({
            'text/html': new Blob([out.html], { type: 'text/html' }),
            'text/plain': new Blob([out.tsv], { type: 'text/plain' })
          })]).then(done, plain);
          return;
        }
      } catch (e) {}
      plain();
    });
    /* One table or two, and that is the difference worth teaching.
       IGCSE (0610 Paper 6) wants ONE ruled table: the conditions, the repeats, and the mean
       worked out beside them. Headings carry the quantity and its unit.
       IB wants the raw data and the processed data kept APART. Table 1 is what the instrument
       read — here the distance the bubble moved, in whole millimetres, with the uncertainty of
       reading a millimetre scale in the heading. Table 2 is what was done with it: the mean rate
       and the spread. Both tables are titled ABOVE, and numbered, which is where a table title
       goes; a figure's caption goes BELOW it. */
    function firstCell(s) { return PO_STATE.iv ? '<span class="po__ivval">' + poIvValue(s, PO_STATE.iv) + '</span>' : condText(s); }
    function firstHead() { var F = PO_STATE.iv && poFact(PO_STATE.iv); return F ? esc(F[1]) : 'Conditions'; }
    function controlledLine(rows) {
      if (!PO_STATE.iv || !rows.length) return '';
      return '<p class="po__ctrlvars"><b>Controlled variables</b> (the same for every row): ' + poControlledText(rows[0].s, PO_STATE.iv) + '.</p>';
    }
    function delBtn(t) {
      return '<button type="button" class="po__del" data-i="' + t.i + '" aria-label="Delete this trial">✕</button>';
    }
    function trialCls(r) {
      return 'po__trial' + (r.leak ? ' po__trial--leak' : '') + (r.notZero ? ' po__trial--nozero' : '');
    }
    /* ----- the rows -----
       One shoot, one row. The independent variable's cell is rowspanned down the block, so the first
       column carries the IV and nothing else. The tinted row under each block is worked out from the
       shoot MEANS, not from the pooled trials, so each shoot counts once however many trials it has —
       with three trials each the two agree, and they stop agreeing the moment one shoot has more.
       The between-shoot box is blank on a shoot's row: trials on one shoot cannot say anything about
       the plant, and the table enforces that rather than a paragraph under it. */
    function trialTd(t, raw) {
      if (!t) return '<td class="po__trial po__trial--empty">—</td>';
      var r = t.r;
      return '<td class="' + trialCls(r) + '"' + (r.notZero ? ' title="The bubble did not start from 0, so this reading is too high. Press the cross to drop it."' : '') + '>' +
        (raw ? r.distance : r.rate.toFixed(2)) + (raw ? '' : '<small>' + r.distance + ' mm</small>') + delBtn(t) + '</td>';
    }
    function statTd(v, pre, bold) {
      return '<td class="po__statcell">' + (v == null ? '<span class="po__blank">—</span>'
        : (bold ? '<b>' : '') + (pre || '') + v.toFixed(2) + (bold ? '</b>' : '')) + '</td>';
    }
    var blankTd = '<td class="po__statcell"><span class="po__blank">—</span></td>';
    /* Columns showing the same quantity must be the same width. Left to itself the browser hands the
       leftover space to whichever column happens to hold the widest text, which is what made Trial 3
       balloon while Trial 1 stayed narrow — and with table-layout:fixed a spanning header gives every
       column under it an equal share, so a long heading spills. One colgroup settles both. */
    function colsFor(w) {
      var tot = w.reduce(function (a, b) { return a + b; }, 0);
      return '<colgroup>' + w.map(function (x) { return '<col style="width:' + (x / tot * 100).toFixed(2) + '%">'; }).join('') + '</colgroup>';
    }
    function blockHtml(g, o) {
      var nest = poShootStats(g), out = '';
      var seq = g.shoots && g.shoots.length ? g.shoots : [{ letter: '–', trials: g.trials, n: g.trials.length, mean: null, sd: null }];
      var span = o.multi ? seq.length + (o.raw ? 0 : 1) : 1;   /* the raw table has no tinted row: spanning one more pushed every later block a row out of line */
      seq.forEach(function (q, i) {
        var cells = '';
        for (var j = 0; j < o.m; j++) cells += trialTd(q.trials[j], o.raw);
        out += '<tr>' +
          (i === 0 ? '<td class="po__cond po__ivcell"' + (span > 1 ? ' rowspan="' + span + '"' : '') + '>' + firstCell(g.s) + '</td>' : '') +
          (o.multi ? '<td class="po__shootcell">' + q.letter + '</td>' : '') + cells +
          (o.raw ? '' : statTd(q.mean, '', true) + (o.within ? statTd(q.sd) : '') + (o.solo ? statTd(poStats(q.vals || [])[errK], errK === 'ci' ? '± ' : '') : '') + (o.between ? blankTd : '')) +
          '</tr>';
      });
      if (o.multi && !o.raw) {
        out += '<tr class="po__srow"><td class="po__shootcell">All ' + nest.k + ' shoots</td><td colspan="' + o.m + '"></td>' +
          statTd(nest.grand, '', true) + (o.within ? blankTd : '') +
          (o.between ? statTd(nest[errK], errK === 'ci' ? '± ' : '') : '') + '</tr>';
      }
      return out;
    }
    /* IB table 2, when there are several shoots: each shoot becomes a COLUMN, so sixteen processed
       rows become four. The figure in brackets is that shoot's own spread. */
    function procWideHtml(rows, order) {
      return rows.map(function (g) {
        var nest = poShootStats(g), by = {};
        (g.shoots || []).forEach(function (q) { by[q.shoot] = q; });
        return '<tr><td class="po__cond">' + firstCell(g.s) + '</td>' +
          order.map(function (sh) {
            var q = by[sh];
            return '<td class="po__statcell">' + (!q || !q.n ? '<span class="po__blank">—</span>'
              : '<b>' + q.mean.toFixed(2) + '</b>' + (q.sd == null ? '' : ' (' + q.sd.toFixed(2) + ')')) + '</td>';
          }).join('') +
          statTd(nest.grand, '', true) + (errK === 'none' ? '' : statTd(nest[errK], errK === 'ci' ? '± ' : '')) + '</tr>';
      }).join('');
    }
    function procRowHtml(g) {                  /* IB table 2, one shoot: only what was worked out from the trials */
      var vals = g.trials.map(function (t) { return t.r.rate; }), st = stats(vals);
      return '<tr><td class="po__cond">' + firstCell(g.s) + '</td>' +
        '<td class="po__statcell">' + g.trials.length + '</td>' +
        '<td class="po__statcell"><b>' + st.mean.toFixed(2) + '</b></td>' +
        (errK === 'none' ? '' : '<td class="po__statcell">' + (st[errK] != null ? (errK === 'ci' ? '± ' : '') + st[errK].toFixed(2) : '—') + '</td>') + '</tr>';
    }

    /* the tabs above the table are the lines of the graph, one table each; the tab you are on is where runs are recorded */
    function paintData() {
      /* whether a control is frozen depends on whether the CURRENT LINE has runs, and that is
         exactly what changes here — recording, deleting, clearing, switching line, starting one */
      freezeControls();
      var G = groups(), lines = [];
      G.forEach(function (g) { if (lines.indexOf(g.line) < 0) lines.push(g.line); });
      if (lines.indexOf(PO_STATE.line) < 0) lines.push(PO_STATE.line);
      lines.sort(function (a, b) { return a - b; });
      var shown = G.reduce(function (a, g) { return a + g.trials.length; }, 0), tucked = runs.length - shown;
      kept.textContent = shown ? shown + (shown === 1 ? ' run recorded' : ' runs recorded') + (lines.length > 1 ? ' on ' + lines.length + ' lines' : '') + ' — write each one in your own table as you go.' : 'Nothing recorded yet.';
      if (tucked) kept.textContent += '  ' + tucked + (tucked === 1 ? ' run is' : ' runs are') + ' kept but not shown: ' + (tucked === 1 ? 'it used' : 'they used') + ' petroleum jelly, an unsealed joint or a second shoot, which this bench does not have.';
      gate.hidden = unlocked || !NEED;
      tableBox.hidden = !shown || !unlocked;
      poPersist();
      if (!shown) { tabsEl.innerHTML = ''; tableWrap.innerHTML = ''; chart.innerHTML = ''; pop.hidden = true; popTerm = null; return; }
      tabsEl.innerHTML = lines.map(function (ln) {
        var rows = G.filter(function (g) { return g.line === ln; }), n = rows.reduce(function (a, g) { return a + g.trials.length; }, 0);
        return '<button type="button" class="po__linetab" data-line="' + ln + '" data-rows="' + rows.length + '" data-n="' + n + '" aria-pressed="' + (ln === PO_STATE.line ? 'true' : 'false') + '" style="--lc:' + poLineColour(ln) + '" title="' + esc(poLineName(ln)) + ': ' + n + (n === 1 ? ' run' : ' runs') + '"><span class="po__swatch"></span>' + (ln + 1) + '<small>' + esc(poLineName(ln)) + '</small></button>';
      }).join('');
      var cur = PO_STATE.line, rows = G.filter(function (g) { return g.line === cur; });
      var ibStyle = PO_STATE.style === 'ib';
      if (!bCopy.textContent.match(/^Copied/)) bCopy.textContent = ibStyle ? 'Copy the tables' : 'Copy the table';
      bCopy.setAttribute('data-tip', 'Copies the ' + (ibStyle ? 'two tables' : 'table') + ' you are looking at, with ' + (ibStyle ? 'their titles' : 'its title') + ' and the controlled variables, ready to paste into a document or a spreadsheet.' +
        (lines.length > 1 ? ' Only this line: open another line’s tab to copy its table.' : ''));
      if (!bClear.classList.contains('is-armed')) bClear.textContent = lines.length > 1 ? 'Clear all the tables' : ibStyle ? 'Clear the tables' : 'Clear the table';
      var errName = errK === 'sd' ? 'SD' : errK === 'se' ? 'SE' : '95 % CI';
      var term = function (k, label, level) { return '<button type="button" class="po__term" data-term="' + k + '"' + (level ? ' data-level="' + level + '"' : '') + ' title="What this is, and how it was worked out">' + label + '</button>'; };

      /* A results table has TWO header rows when several columns are the same quantity. The unit
         is written once, at the top, over all of them; the row beneath only says which trial.
         Writing "mm min⁻¹" five times is what makes a student's table look like a spreadsheet
         and not like a result. */
      var IVH = firstHead();
      var trialCells = [1, 2, 3, 4, 5].map(function (i) { return '<th>Trial ' + i + '</th>'; }).join('');

      /* A title tells a reader what the table is of without their having to look at it: the
         dependent variable, the independent variable, and the organism. */
      /* when the species IS the variable, naming one of them in the title contradicts it */
      var sp = rows.length ? rows[0].s.sp.name : 'a leafy shoot';
      var ofShoot = PO_STATE.iv === 'sp' ? '' : ' of a ' + esc(sp) + ' shoot';
      var forShoot = PO_STATE.iv === 'sp' ? '' : ', for a ' + esc(sp) + ' shoot';
      var ivWord = PO_STATE.iv ? poIvPhrase(PO_STATE.iv, 0) : null;
      var ivEach = PO_STATE.iv ? poIvPhrase(PO_STATE.iv, 1) : null;

      /* ----- how many shoots, and therefore which table this is -----
         k, the number of shoots contributing runs, decides the SHAPE. Not the bench, not the style
         toggle: a statistic exists when the data supports it and not before. */
      var nests = rows.map(poShootStats);
      var kMax = nests.reduce(function (a2, q) { return Math.max(a2, q.k); }, 0);
      kNow = kMax;
      /* no gate: with one shoot the standard error and the interval come from its trials, with several from
         the shoot means — the column heading, the caption and the pop-up all say which */
      var multi = kMax >= 2;
      var order = [];                      /* the shoots of this line, in the order they first appear */
      rows.forEach(function (g) { (g.shoots || []).forEach(function (q) { if (q.shoot && order.indexOf(q.shoot) < 0) order.push(q.shoot); }); });
      var m = 1;
      rows.forEach(function (g) {
        var seq = g.shoots && g.shoots.length ? g.shoots : [{ trials: g.trials }];
        seq.forEach(function (q) { if (q.trials.length > m) m = q.trials.length; });
      });
      var within = multi, between = multi && errK !== 'none', solo = !multi && errK !== 'none';
      var evenTrials = rows.every(function (g) { return (g.shoots && g.shoots.length ? g.shoots : [{ trials: g.trials }]).every(function (q) { return q.trials.length === m; }); });
      var trialCells2 = ''; for (var ti = 1; ti <= m; ti++) trialCells2 += '<th>Trial ' + ti + '</th>';
      var errLong = errK === 'sd' ? 'Standard deviation' : errK === 'se' ? 'Standard error' : '95 % confidence interval';
      var withinH = '<th>' + term('sd', 'Standard deviation of the trials') + '</th>';
      var betweenH = '<th>' + term(errK, errLong + ' of the shoot means', 'shoot') + '</th>';
      var paired = poPairedStats(rows, PO_STATE.iv);

      /* A title names the species, the independent variable and the dependent variable, states the
         range the IV was taken over — and then only what a reader cannot see: what the tint means,
         what is in brackets, what the grey figures are. It does not narrate the columns. */
      var shootWord = multi ? kMax + ' ' + esc(sp) + ' shoots' : 'a ' + esc(sp) + ' shoot';
      var ofShoots = PO_STATE.iv === 'sp' ? '' : ' of ' + shootWord;
      var rangeSaid = '';
      if (PO_STATE.iv && poFact(PO_STATE.iv) && poFact(PO_STATE.iv)[2] && rows.length > 1) {
        var vs = rows.map(function (g) { return +poIvValue(g.s, PO_STATE.iv); }).sort(function (x, y) { return x - y; });
        rangeSaid = ' over the range ' + vs[0] + '–' + vs[vs.length - 1] + (poFact(PO_STATE.iv)[1].match(/\(([^)]*)\)/) ? ' ' + poFact(PO_STATE.iv)[1].match(/\(([^)]*)\)/)[1] : '');
      }
      var kMin = nests.reduce(function (a2, q) { return Math.min(a2, q.k || 0); }, kMax), uneven = multi && kMin < kMax;
      var tintNote = !multi ? '' : uneven ? ' Tinted rows are worked out from the shoot means; each says how many shoots it uses.' : ' Tinted rows are worked out from the ' + kMax + ' shoot means.';
      var greyTail = ' Grey figures are the bubble\'s distance, in mm.';
      var titleIGCSE = (ivWord
        ? 'The effect of ' + ivWord + ' on the rate of water uptake' + ofShoots + ', measured with a bubble potometer' + rangeSaid + '.'
        : 'Rate of water uptake' + ofShoots + ' under a range of conditions, measured with a bubble potometer. No independent variable was chosen, so each row gives all of its conditions.') + tintNote + greyTail;
      var titleRAW = (ivWord
        ? 'Raw data: the distance moved by the air bubble in a bubble potometer, ' + ivEach + (PO_STATE.iv === 'sp' ? '' : ', for ' + shootWord) + '.'
        : 'Raw data: the distance moved by the air bubble in a bubble potometer, for ' + shootWord + '. No independent variable was chosen, so each row gives all of its conditions.') +
        ' Each distance was read to the nearest millimetre, so each is uncertain by ± 0.5 mm.';
      var titlePROC = 'Processed data: ' + (ivWord
        ? 'the effect of ' + ivWord + ' on the mean rate of water uptake' + ofShoots + rangeSaid
        : 'the mean rate of water uptake' + ofShoots + ', with no independent variable chosen') + '.' +
        (multi ? ' Brackets are the standard deviation of each shoot\'s own trials.' : '');

      var lineHead = '<div class="po__linehead" style="--lc:' + poLineColour(cur) + '"><span class="po__swatch"></span><input class="po__linename" value="' + esc(PO_STATE.lineNames[cur] || '') + '" placeholder="' + esc(poLineName(cur)) + ' — name it: privet, fan on, dark…"><span class="po__linenote">the runs you record now go on this line</span>' + (lines.length > 1 ? '<button type="button" class="wbtn wbtn--quiet po__delline">Delete this line</button>' : '') + '</div>';

      /* One column, one quantity. The small grey figure is an aid at the bench and is not part of the
         table; say so, because a student copying this layout would be copying a fault. The shoot
         column is the exception — it WOULD appear, because it says which plant each row is about. */
      var greyNote = '<p class="po__stylenote po__stylenote--grey">Under each rate, in grey, is the distance the bubble moved, so a reading can be checked against the number worked out from it. <b>It would not appear in a table you handed in</b> — one column, one quantity.' + (multi ? ' The shoot column would: it says which piece of plant each row is about.' : '') + '</p>';

      var tables = '';
      if (rows.length && ibStyle) {
        var procHead = multi
          ? '<thead><tr><th rowspan="2">' + IVH + '</th><th colspan="' + order.length + '">Mean rate of water uptake for each shoot (mm min⁻¹)</th>' +
            '<th colspan="' + (errK === 'none' ? 1 : 2) + '">Across the ' + (uneven ? '' : kMax + ' ') + 'shoots (mm min⁻¹)</th></tr>' +
            '<tr>' + order.map(function (sh, i) { return '<th>Shoot ' + poLetter(i) + '</th>'; }).join('') +
            '<th>' + term('mean', 'Mean', 'shoot') + '</th>' + (errK === 'none' ? '' : '<th>' + term(errK, errLong, 'shoot') + '</th>') + '</tr></thead>'
          : '<thead><tr><th rowspan="2">' + IVH + '</th><th rowspan="2">Number of trials, <i>n</i></th>' +
            '<th colspan="' + (errK === 'none' ? 1 : 2) + '">Rate of water uptake (mm min⁻¹)</th></tr>' +
            '<tr><th>' + term('mean', 'Mean') + '</th>' + (errK === 'none' ? '' : '<th>' + term(errK, errName) + '</th>') + '</tr></thead>';
        var wRaw = [13].concat(multi ? [9] : []); for (var wi = 0; wi < m; wi++) wRaw.push(13);
        var wProc = multi ? [13].concat(order.map(function () { return 14; })).concat([11]).concat(errK === 'none' ? [] : [13])
                          : [16, 7, 12].concat(errK === 'none' ? [] : [14]);
        tables =
          '<table class="po__table"><caption class="po__cap"><b>Table 1.</b> ' + titleRAW + '</caption>' + colsFor(wRaw) +
          '<thead><tr><th rowspan="2">' + IVH + '</th>' + (multi ? '<th rowspan="2">Shoot</th>' : '') +
          '<th colspan="' + m + '">Distance moved by the bubble (mm)</th></tr>' +
          '<tr>' + trialCells2 + '</tr></thead>' +
          '<tbody>' + rows.map(function (g) { return blockHtml(g, { multi: multi, m: m, raw: true }); }).join('') + '</tbody></table>' + controlledLine(rows) +
          '<table class="po__table po__table--proc"><caption class="po__cap"><b>Table 2.</b> ' + titlePROC + '</caption>' + colsFor(wProc) + procHead +
          '<tbody>' + (multi ? procWideHtml(rows, order) : rows.map(procRowHtml).join('')) + '</tbody></table>' +
          '<p class="po__stylenote">' + (multi ? '<i>n</i> = ' + (uneven ? kMin + '–' + kMax : kMax) + ' shoots' + (uneven ? ' (fewer where a shoot was not measured)' : '') + ', with ' + (evenTrials ? '' : 'up to ') + m + ' trial' + (m === 1 ? '' : 's') + ' on each' + (errK === 'none' ? '. ' : ': the ' + errLong.toLowerCase() + ' is worked out from the shoot means, not from the trials. ') : '') + 'Rate = distance ÷ time, worked out for each trial' + (multi ? ', then averaged for each shoot, then the ' + kMax + ' shoot means averaged — so each shoot counts once, however many trials it has' : ' and then averaged') + '. IB keeps the two apart: <b>what the instrument read</b> in one table, <b>what you did with it</b> in the next.</p>';
      } else if (rows.length) {
        var span = m + 1 + (within ? 1 : 0) + (between ? 1 : 0) + (solo ? 1 : 0);
        var w = [12].concat(multi ? [8] : []); for (var wj = 0; wj < m; wj++) w.push(10);
        w.push(10); if (within) w.push(17); if (solo) w.push(15); if (between) w.push(17);
        tables =
          '<table class="po__table"><caption class="po__cap"><b>Table 1.</b> ' + titleIGCSE + '</caption>' + colsFor(w) +
          '<thead><tr><th rowspan="2">' + IVH + '</th>' + (multi ? '<th rowspan="2">Shoot</th>' : '') +
          '<th colspan="' + span + '">Rate of water uptake (mm min⁻¹)</th></tr>' +
          '<tr>' + trialCells2 + '<th>' + term('mean', 'Mean') + '</th>' + (within ? withinH : '') + (solo ? '<th>' + term(errK, errLong + ' of the trials') + '</th>' : '') + (between ? betweenH : '') + '</tr></thead>' +
          '<tbody>' + rows.map(function (g) { return blockHtml(g, { multi: multi, m: m, within: within, between: between, solo: solo }); }).join('') + '</tbody></table>' + controlledLine(rows) + greyNote +
          '<p class="po__stylenote">One ruled table, the repeats and the mean together, the unit written once above the columns it belongs to — which is what 0610 Paper 6 asks for.</p>';
      }
      /* with no independent variable the table still shows everything — but it says so, at the top, where it is read first */
      if (rows.length && !PO_STATE.iv) tables = '<p class="po__noiv"><b>No independent variable chosen.</b> Every row lists all of its conditions, so nothing is held constant yet. Choose an independent variable above: the first column becomes that one variable, and everything else is held constant and listed under the table.</p>' + tables;
      if (multi) tables += poNestNote(kMax, errK, ibStyle);
      if (uneven) {
        var shortRows = rows.filter(function (g, gi) { return nests[gi].k < kMax; })
          .map(function (g, gi2) { var kk = poShootStats(g).k; return (PO_STATE.iv ? poIvSaid(g.s, PO_STATE.iv) : 'one row') + ' (' + kk + ' of ' + kMax + ')'; });
        tables += '<p class="po__nest po__nest--warn"><b>Not every shoot was measured every time.</b> Fewer shoots at ' + shortRows.join(', ') + '. Each tinted row says how many shoots it uses, but a mean of fewer shoots is not directly comparable with the rest — measure every shoot at every value.</p>';
      }
      paintWhy();
      if (paired && paired.sameWay) tables += poPairedNote(paired, ivWord);
      tableWrap.innerHTML = lineHead + tables;
      tabsEl.querySelectorAll('.po__linetab').forEach(function (b) { b.addEventListener('click', function () { PO_STATE.line = +b.getAttribute('data-line'); poRemountFirst(); remember(); paintData(); say.textContent = 'On ' + poLineName(PO_STATE.line) + ': the runs you record now go on it.'; }); });
      var nameIn = tableWrap.querySelector('.po__linename');
      nameIn.addEventListener('change', function () { PO_STATE.lineNames[cur] = nameIn.value.trim(); poPersist(); paintData(); });
      tableWrap.querySelectorAll('.po__del').forEach(function (b) { b.addEventListener('click', function () { runs.splice(+b.getAttribute('data-i'), 1); paintData(); }); });
      tableWrap.querySelectorAll('.po__term').forEach(function (b) { b.addEventListener('click', function () { showTerm(b.getAttribute('data-term'), b.getAttribute('data-level')); }); });
      var del = tableWrap.querySelector('.po__delline');
      if (del) armed(del, 'Sure? Press again to delete', function () { return true; }, function () {
        for (var k = runs.length - 1; k >= 0; k--) if ((runs[k].line || 0) === cur) runs.splice(k, 1);
        PO_STATE.hidden = PO_STATE.hidden.filter(function (x) { return x !== cur; });
        var left = []; runs.forEach(function (r) { if (left.indexOf(r.line || 0) < 0) left.push(r.line || 0); });
        PO_STATE.line = left.length ? Math.max.apply(null, left) : 0;
        paintData();
      });
      chart.innerHTML = graph(G);
      wireLegend();
      function wireLegend() { chart.querySelectorAll('.po__legend__b').forEach(function (b) { b.addEventListener('click', function () { var ln = +b.getAttribute('data-line'), at = PO_STATE.hidden.indexOf(ln); if (at < 0) PO_STATE.hidden.push(ln); else PO_STATE.hidden.splice(at, 1); poPersist(); chart.innerHTML = graph(G); wireLegend(); }); }); }
      if (popTerm && (popTerm === 'mean' || popTerm === errK)) showTerm(popTerm, popLevel); else { pop.hidden = true; popTerm = null; popLevel = ''; }   /* the pop-up is re-worked from the table as it now is */
    }
    /* the graph plots one point per row of the table — its mean — and picks its x-axis: the one factor that changed */
    var FACT_ALL = [['leaves', 'Leaves on the shoot', true], ['light', 'Light (%)', true], ['temp', 'Temperature (°C)', true], ['hum', 'Humidity (%)', true], ['wind', 'Wind', false], ['time', 'Time (min)', true], ['sp', 'Plant', false], ['grease', 'Grease', false], ['joint', 'Joint at the bung', false]];
    function fval(s, f) { return f === 'sp' ? s.sp.name : f === 'wind' ? PO_WIND[s.wind] : f === 'joint' ? (s.joint === 'open' ? 'not sealed' : 'sealed') : s[f]; }
    function graph(G) {
      /* the x-axis can only be a factor this bench has, and the bench can change between paints */
      var FACT = FACT_ALL.filter(function (F) { return PO_STATE.mode === 'full' || !PO_FULL_ONLY[F[0]]; });
      var all = []; G.forEach(function (g) { if (all.indexOf(g.line) < 0) all.push(g.line); }); all.sort(function (a, b) { return a - b; });
      var shown = all.filter(function (ln) { return PO_STATE.hidden.indexOf(ln) < 0; });
      var legend = all.length > 1 ? '<div class="po__legend">' + all.map(function (ln) { var vis = shown.indexOf(ln) >= 0; return '<button type="button" class="po__legend__b" data-line="' + ln + '" aria-pressed="' + (vis ? 'true' : 'false') + '" style="--lc:' + poLineColour(ln) + '" title="' + (vis ? 'Hide' : 'Show') + ' this line on the graph"><span class="po__swatch"></span>' + esc(poLineName(ln)) + '</button>'; }).join('') + '<small>click a line to hide or show it</small></div>' : '';
      var GS = G.filter(function (g) { return shown.indexOf(g.line) >= 0; }), multi = shown.filter(function (ln) { return GS.some(function (g) { return g.line === ln; }); }).length > 1;
      if (!GS.length) return legend + '<small class="po__gnote">Every line is hidden. Click one in the list to show it.</small>';
      if (!multi && GS.length < 2 && !(GS.length === 1 && GS[0].trials.length >= 2)) return legend + '<small class="po__gnote">Record a second trial, or a second set of conditions, and the graph draws itself.</small>';
      var varyOf = function (rows) { return FACT.filter(function (F) { var vals = {}; rows.forEach(function (g) { vals[fval(g.s, F[0])] = 1; }); return Object.keys(vals).length > 1; }); };
      var byLine = shown.map(function (ln) { return { ln: ln, rows: GS.filter(function (g) { return g.line === ln; }) }; }).filter(function (l) { return l.rows.length; });
      /* the x-axis: the one factor that changes along a line — the same one on every line, or the graph falls back to rows */
      var counts = {}; byLine.forEach(function (l) { var v = varyOf(l.rows); if (v.length === 1) counts[v[0][0]] = (counts[v[0][0]] || 0) + 1; });
      var bestKey = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0];
      var F = bestKey ? FACT.filter(function (x) { return x[0] === bestKey; })[0] : null;
      var mode = F && byLine.every(function (l) { var v = varyOf(l.rows); return v.length === 0 || (v.length === 1 && v[0][0] === F[0]); }) ? 'factor' : (!multi && varyOf(GS).length === 0 ? 'trials' : 'row');
      /* One set of conditions run on more than one shoot is the state the crossover creates, and it
         fell to 'trials': six runs on two shoots were drawn as six points against Trial 1..6, which
         is a series of pseudo-replicates. x is the shoot instead. */
      if (mode === 'trials' && GS.length === 1 && poShootStats(GS[0]).k >= 2) mode = 'shoot';
      var W = 560, H = 240, L = 54, R = 16, T = 18, B = 54;
      /* ----- one point per set of conditions, and the point is the mean of the SHOOT MEANS -----
         Not the mean of the pooled trials: each shoot counts once however many trials it carries.
         The error mark is the between-shoot figure, and poShootStats gives null below three shoots,
         so no whisker can be drawn from pseudo-replicates. `all` becomes the shoot means, which
         turns the existing faint-dot layer into one dot per SHOOT — the middle layer of a SuperPlot
         (Lord et al. 2020, J Cell Biol) without a line of new geometry. With one shoot it is exactly
         what it always was: the trials, with their own spread. */
      var mk = function (g, x) {
        var nest = poShootStats(g);
        if (nest.k >= 2) {
          return { x: x, mean: nest.grand, all: nest.means, allBad: nest.means.map(function () { return false; }),
                   err: errK === 'sd' ? nest.sd : errK === 'se' ? nest.se : errK === 'ci' ? nest.ci : null,
                   k: nest.k, hollow: false,
                   shoots: nest.shoots.map(function (q) {
                     return { letter: q.letter, mean: q.mean, sd: q.sd, vals: q.vals, bad: q.trials.map(function (t) { return !!t.r.notZero; }) };
                   }) };
        }
        var vals = g.trials.map(function (t) { return t.r.rate; }), st = stats(vals);
        return { x: x, mean: st.mean, all: vals, allBad: g.trials.map(function (t) { return !!t.r.notZero; }),
                 err: errK === 'sd' ? st.sd : errK === 'se' ? st.se : errK === 'ci' ? st.ci : null,
                 k: nest.k, hollow: false };
      };
      /* Bars are for CATEGORIES; a number line is for numbers. Three questions, not one:
           numeric — is the x-axis a number line? A measured factor is (temperature, light,
                     humidity, leaves, time), and so is the trial number.
           bars    — only where x is a set of names: the plant, the wind setting, the grease,
                     the joint; or a row that differs in more than one factor at once, which is
                     a treatment rather than a value.
           joined  — a line through the points claims the x-axis is continuous and that between
                     two readings the rate passes through the values between. True of
                     temperature. NOT true of trial number, where the order is arbitrary — so
                     the trials are drawn as points and left unjoined.
         Trial number was being treated as a category, which is why the first runs came out as
         bars even though 1, 2, 3 is as numeric as an axis gets. */
      var numeric = mode === 'factor' ? !!F[2] : mode === 'trials';   /* 'shoot' is a set of names, so it is neither numeric nor joined */
      var isBar = !numeric;   /* the boolean; the caption's error-bar SENTENCE is a separate thing, and used to share this name */
      var joined = numeric && mode === 'factor';
      var ORDER = mode === 'factor' ? ({ wind: PO_WIND, sp: PO_SPECIES.map(function (q) { return q.name; }), grease: PO_GREASE.map(function (q) { return q[0]; }), joint: ['sealed', 'not sealed'] })[F[0]] : null;
      var kGraph = GS.reduce(function (a2, g) { return Math.max(a2, poShootStats(g).k); }, 0);
      if (kGraph >= 2 && mode === 'factor') H = 300;
      var kGraphMin = GS.reduce(function (a2, g) { var k2 = poShootStats(g).k; return k2 ? Math.min(a2, k2) : a2; }, kGraph);
      var nShoots = kGraphMin < kGraph ? kGraphMin + '–' + kGraph : String(kGraph);   /* uneven coverage: say so, do not round it up */
      var series = byLine.map(function (l) {
        var pts;
        if (mode === 'factor') { pts = l.rows.map(function (g) { return mk(g, numeric ? +fval(g.s, F[0]) : fval(g.s, F[0])); }); pts.sort(function (a, b) { return numeric ? a.x - b.x : ORDER.indexOf(a.x) - ORDER.indexOf(b.x); }); }
        else if (mode === 'shoot') pts = (l.rows[0].shoots || []).filter(function (q) { return q.shoot && q.n; }).map(function (q) {
          var qs = poStats(q.vals);   /* each shoot's own spread: n here is that shoot's trials */
          return { x: 'Shoot ' + q.letter, mean: q.mean, all: q.vals, allBad: q.trials.map(function (t) { return !!t.r.notZero; }), err: errK === 'sd' ? qs.sd : errK === 'se' ? qs.se : errK === 'ci' ? qs.ci : null, k: 1 };
        });
        else if (mode === 'trials') pts = l.rows[0].trials.map(function (t, i) { return { x: i + 1, mean: t.r.rate, all: [t.r.rate], allBad: [!!t.r.notZero], err: null }; });
        else pts = l.rows.map(function (g, i) { return mk(g, i + 1); });
        return { ln: l.ln, colour: poLineColour(l.ln), name: poLineName(l.ln), pts: pts };
      });
      var xlab = mode === 'factor' ? F[1] : mode === 'trials' ? 'Trial' : 'Row';
      var note = mode === 'factor' ? 'Mean rate of uptake against ' + F[1].toLowerCase().replace(/ \(.*\)$/, '') + (multi ? ', one line a table, each in its own colour; each point is the mean of its trials.' : ' — the one factor you changed; each point is the mean of its trials.')
        : mode === 'trials' ? 'One set of conditions so far, and its trials one by one. The points are not joined: trial number is an order you happened to work in, not a quantity, so nothing passes between them. Change a factor and run again for a graph of means.'
        : multi ? 'The lines do not change the same one factor, so this is the mean by row of each table. Change one thing at a time — the same thing on every line — to compare them.'
        : 'More than one factor changed between rows (' + varyOf(GS).map(function (Fx) { return Fx[1].toLowerCase().replace(/ \(.*\)$/, ''); }).join(', ') + '), so this is the mean by row. Change one thing at a time to see what it does.';
      var allPts = []; series.forEach(function (sr) { allPts = allPts.concat(sr.pts); });
      var top = Math.max.apply(null, allPts.map(function (p) {
        var t2 = Math.max(Math.max.apply(null, p.all), p.err != null ? p.mean + p.err : 0);
        (p.shoots || []).forEach(function (q) { t2 = Math.max(t2, q.sd != null ? q.mean + q.sd : q.mean, Math.max.apply(null, q.vals)); });
        return t2;
      }));
      var ymax = top * 1.15 || 1;
      var ystep = ymax > 10 ? 5 : ymax > 4 ? 2 : ymax > 2 ? 1 : ymax > 1 ? .5 : .25;
      function Y(v) { return T + (H - T - B) * (1 - Math.max(0, v) / ymax); }
      var cats = [], lo = 0, hi = 0, slot = 0;
      /* a little air at each end, so the first and last readings are points on a graph rather
         than marks sitting on the axis */
      if (numeric) { var xs = allPts.map(function (p) { return p.x; }); lo = Math.min.apply(null, xs); hi = Math.max.apply(null, xs);
        var xpad = (hi - lo) * 0.07 || 0.5; lo -= xpad; hi += xpad; }
      else { allPts.forEach(function (p) { if (cats.indexOf(p.x) < 0) cats.push(p.x); }); cats.sort(function (a, b) { return mode === 'factor' ? ORDER.indexOf(a) - ORDER.indexOf(b) : a - b; }); slot = (W - L - R) / cats.length; }
      function XN(v) { return lo === hi ? (L + W - R) / 2 : L + (W - L - R) * (v - lo) / (hi - lo); }
      /* IGCSE plots every point as a CROSS, never a dot: the centre of a cross marks the reading
         exactly, where a dot of any size covers it. Trials, means, shoot means and the plants' mean
         are all crosses, told apart by size and weight; the bold ones stand on a white halo so a
         whisker or a line passing behind does not break them up. */
      function cross(cx, cy, r, cls, colour, halo, title) {
        var d = 'M' + (cx - r).toFixed(1) + ' ' + (cy - r).toFixed(1) + 'L' + (cx + r).toFixed(1) + ' ' + (cy + r).toFixed(1) +
                'M' + (cx - r).toFixed(1) + ' ' + (cy + r).toFixed(1) + 'L' + (cx + r).toFixed(1) + ' ' + (cy - r).toFixed(1);
        return (halo ? '<path class="po__xhalo" d="' + d + '"/>' : '') +
               '<path class="' + cls + '" style="stroke:' + colour + '" d="' + d + '">' + (title ? '<title>' + title + '</title>' : '') + '</path>';
      }
      var dodgeGap = 60;
      if (numeric) { var ux = allPts.map(function (p) { return p.x; }).filter(function (v2, i2, a) { return a.indexOf(v2) === i2; }).sort(function (a, b) { return a - b; });
        for (var ui = 1; ui < ux.length; ui++) dodgeGap = Math.min(dodgeGap, XN(ux[ui]) - XN(ux[ui - 1])); }
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="po__gsvg" role="img" aria-label="' + esc(note) + '">';
      for (var v = 0; v <= ymax; v += ystep) s += '<line class="po__grid" x1="' + L + '" y1="' + Y(v).toFixed(1) + '" x2="' + (W - R) + '" y2="' + Y(v).toFixed(1) + '"/><text class="po__gt" x="' + (L - 6) + '" y="' + (Y(v) + 3.5).toFixed(1) + '" text-anchor="end">' + (ystep < 1 ? v.toFixed(2) : v) + '</text>';
      s += '<line class="po__axis" x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '"/><line class="po__axis" x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '"/>';
      s += '<text class="po__gl" transform="rotate(-90)" x="' + (-(T + H - B) / 2) + '" y="14" text-anchor="middle" font-size="10.5">Rate of water uptake (mm min⁻¹)</text><text class="po__gl" x="' + ((L + W - R) / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(xlab) + '</text>';
      function cap1(s2) { return s2.charAt(0).toUpperCase() + s2.slice(1); }
      var nS = series.length, withErrAny = false;
      series.forEach(function (sr, k) {
        var c = sr.colour, bw = numeric ? 0 : Math.min(kGraph >= 2 ? 76 : 28, slot * .8 / nS);   /* with shoots, a bar must be wide enough to hold them beside its own error bar */
        var xOf = function (p) { return numeric ? XN(p.x) : L + slot * (cats.indexOf(p.x) + .5) + (k - (nS - 1) / 2) * bw; };
        var withErr = sr.pts.filter(function (p) { return p.err != null; }); if (withErr.length) withErrAny = true;
        if (errK === 'ci' && numeric && withErr.length >= 2) {
          var up = withErr.map(function (p) { return xOf(p).toFixed(1) + ',' + Y(p.mean + p.err).toFixed(1); }), dn = withErr.slice().reverse().map(function (p) { return xOf(p).toFixed(1) + ',' + Y(p.mean - p.err).toFixed(1); });
          s += '<polygon class="po__band" style="fill:' + c + '" points="' + up.concat(dn).join(' ') + '"/>';
        }
        if (joined && sr.pts.length > 1) s += '<polyline class="po__line" style="stroke:' + c + '" points="' + sr.pts.map(function (p) { return xOf(p).toFixed(1) + ',' + Y(p.mean).toFixed(1); }).join(' ') + '"/>';
        sr.pts.forEach(function (p) {
          var x = xOf(p);
          /* On a categorical axis the bar carries the colour, so an error bar in that same
             colour disappears into it. The bar keeps its hue as a light fill with a solid
             outline — identity intact — and the error bar is drawn in ink over the top. On a
             line chart the whisker still wears its series colour: there the line is the
             identity and the whisker belongs to it. */
          if (isBar) s += '<rect class="po__gbar" style="fill:' + c + ';stroke:' + c + '" x="' + (x - bw / 2).toFixed(1) + '" y="' + Y(p.mean).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (H - B - Y(p.mean)).toFixed(1) + '"/>';
          /* BOTH spreads on one figure. Each shoot is drawn a few pixels either side of its reading —
             the position dodge used for exactly this — as a hollow point at its own mean with a THIN
             bar: the standard deviation of that shoot's trials, the repeatability of the method.
             The plant is drawn at the reading itself, as a solid point at the mean of the shoot means
             with a THICK bar: the spread between shoots, how much the plants differ. Set side by side
             the lesson is visible — when the thick bar is longer than the thin ones, the plants differ
             by more than the measuring does. (Lord et al. 2020, J Cell Biol, for the layering.) */
          if (p.shoots && p.shoots.length >= 2) {
            /* the shoots fan out either side of the reading with a gap at the centre, where the plant's
               own bar stands — so no shoot is ever drawn underneath it. Shoot A is always leftmost. */
            var kk = p.shoots.length, left = Math.floor(kk / 2), gut = isBar ? Math.max(8, bw * .27) : 14;
            var room = isBar ? bw * .62 : dodgeGap * .46, stp = Math.max(5, Math.min(isBar ? 16 : 12, (room - gut) / Math.max(1, kk - left)));
            p.shoots.forEach(function (q, qi) {
              var qx = qi < left ? x - gut - (left - 1 - qi) * stp : x + gut + (qi - left) * stp;
              if (PO_STATE.dots) q.vals.forEach(function (v2, vi) {
                s += cross(qx, Y(v2), 2.3, 'po__dot po__dot--trial' + (q.bad[vi] ? ' po__dot--bad' : ''), c, false);
              });
              if (errK === 'sd' && q.sd != null) {
                var y1 = Y(q.mean + q.sd), y2 = Y(q.mean - q.sd);
                s += '<path class="po__whisker po__whisker--shoot" style="stroke:' + c + '" d="M' + qx.toFixed(1) + ' ' + y1.toFixed(1) + ' V' + y2.toFixed(1) +
                     ' M' + (qx - 2.4).toFixed(1) + ' ' + y1.toFixed(1) + ' h4.8 M' + (qx - 2.4).toFixed(1) + ' ' + y2.toFixed(1) + ' h4.8"/>';
              }
              s += cross(qx, Y(q.mean), 3.6, 'po__dotshoot', c, true, 'Shoot ' + esc(q.letter) + ': mean ' + q.mean.toFixed(2) + (q.sd != null ? ', SD of its trials ' + q.sd.toFixed(2) : ''));
            });
          }
          if (p.err != null) {
            if (errK === 'ci' && isBar) s += '<rect class="po__band po__band--onbar" x="' + (x - bw * .7).toFixed(1) + '" y="' + Y(p.mean + p.err).toFixed(1) + '" width="' + (bw * 1.4).toFixed(1) + '" height="' + (Y(p.mean - p.err) - Y(p.mean + p.err)).toFixed(1) + '"/>';
            if (errK !== 'ci') s += '<path class="po__whisker' + (isBar ? ' po__whisker--onbar' : '') + (p.shoots ? ' po__whisker--grand' : '') + '" style="' + (isBar ? '' : 'stroke:' + c) + '" d="M' + x.toFixed(1) + ' ' + Y(p.mean + p.err).toFixed(1) + ' V' + Y(p.mean - p.err).toFixed(1) + ' M' + (x - 6).toFixed(1) + ' ' + Y(p.mean + p.err).toFixed(1) + ' h12 M' + (x - 6).toFixed(1) + ' ' + Y(p.mean - p.err).toFixed(1) + ' h12"/>';
          }
          /* the red ones go on LAST: with one trial in a row the mean dot sits exactly on the
             trial dot, and whichever is painted second is the one you see */
          var badDots = '';
          if (PO_STATE.dots && !p.shoots) p.all.forEach(function (v2, i3) {
            var isBad = !!(p.allBad && p.allBad[i3]);
            var c1 = cross(x, Y(v2), 3.2, 'po__dot' + (p.all.length > 1 ? ' po__dot--rep' : '') + (isBad ? ' po__dot--bad' : ''), c, false);
            if (isBad) badDots += c1; else s += c1;
          });
          s += cross(x, Y(p.mean), p.shoots ? 5.8 : p.all.length > 1 ? 5.2 : 4.4, 'po__dotmean' + (p.shoots ? ' po__dotmean--grand' : ''), c, true);   /* every row keeps its mean marker; the trials behind it can be hidden */
          s += badDots;
        });
      });
      var ticks = numeric ? allPts.map(function (p) { return p.x; }).filter(function (v2, i2, a) { return a.indexOf(v2) === i2; }).sort(function (a, b) { return a - b; }) : cats;
      var every = ticks.length > 8 ? Math.ceil(ticks.length / 8) : 1;
      ticks.forEach(function (tv, i2) { if (i2 % every === 0 || i2 === ticks.length - 1) s += '<text class="po__gt" x="' + (numeric ? XN(tv) : L + slot * (i2 + .5)).toFixed(1) + '" y="' + (H - B + 14) + '" text-anchor="middle">' + esc(String(tv)) + '</text>'; });
      /* A figure's caption is built like a table's title: what is plotted, of what, and what the
         error bars are — and the last of those is a switch, so the caption follows it. The
         sentence about overlapping intervals stays: it is the one thing a reader most often gets
         wrong, and it belongs with the figure it is about. */
      var gSp = GS.length ? GS[0].s.sp.name : 'a leafy shoot';
      var gIv = mode === 'factor' ? (poIvPhrase(F[0], 0) || F[1].toLowerCase().replace(/ \(.*\)$/, '')) : null;
      var errSaid = withErrAny ? poErrBarsSaid(errK) : null;
      var diff = multi ? poLinesDifferBy(byLine, mode === 'factor' ? F[0] : null) : [];
      var lineSaid = '';
      if (multi) {
        if (diff.length === 1) {
          var vals = byLine.map(function (l) { return poIvSaid(l.rows[0].s, diff[0][0]); });
          lineSaid = ' One line for each ' + (poIvPhrase(diff[0][0], 0) || diff[0][1].toLowerCase()) + ': ' + vals.join(' and ') + '.';
        } else if (diff.length === 0) {
          lineSaid = ' The lines were run under the same conditions, so any difference between them is the scatter of the readings.';
        } else {
          lineSaid = ' The lines differ in more than one way (' + diff.map(function (Fx) { return poIvPhrase(Fx[0], 0) || Fx[1].toLowerCase(); }).join(', ') +
                     '), so a difference between them cannot be put down to any one of them.';
        }
      }
      /* what the marks are, and what n counts — the two things a figure caption must state */
      var nSaid = kGraph >= 2 && errK === 'sd'
        ? ' Small crosses are the ' + kGraph + ' shoots, each the mean of its own trials, with thin bars showing one standard deviation of those trials — how precise the measuring is. Large crosses are the mean of the ' + kGraph + ' shoot means, with thick bars showing one standard deviation between the shoots — the natural variation between plants (n = ' + nShoots + ' shoots' + (kGraphMin < kGraph ? ', fewer where a shoot was not measured' : '') + ').'
        : kGraph >= 2
        ? ' Small crosses are the ' + kGraph + ' shoots, each the mean of its own trials; large crosses are the mean of the ' + kGraph + ' shoot means (n = ' + nShoots + ' shoots' + (kGraphMin < kGraph ? ', fewer where a shoot was not measured' : '') + ').'
        : mode === 'shoot' ? ' Each large cross is one shoot, the mean of its own trials; the faint crosses behind it are those trials.'
        : ' Each point is the mean of its trials on one shoot (n = 1 shoot).';
      var figTitle = gIv
        ? 'The effect of ' + gIv + ' on the mean rate of water uptake' + (F[0] === 'sp' ? ' of a leafy shoot' : multi ? '' : ' of ' + (kGraph >= 2 ? kGraph + ' ' + gSp + ' shoots' : 'a ' + gSp + ' shoot')) + '.' +
          lineSaid + nSaid + (errSaid && !(kGraph >= 2 && errK === 'sd') ? ' ' + cap1(errSaid).replace('Error bars show', kGraph >= 2 ? 'Thick bars show' : 'Error bars show') + (kGraph >= 2 ? ', worked out between shoots' : ', worked out from the trials on one shoot') + '.' : '')
        : cap1(note) + lineSaid + nSaid + (errSaid ? ' ' + cap1(errSaid) + (mode === 'shoot' ? ', worked out from each shoot\'s own trials' : kGraph < 2 && errK !== 'none' ? ', worked out from the trials on one shoot' : '') + '.' : '');
      /* The overlap rule is for INDEPENDENT groups. Here the same shoots are measured at every value of
         the independent variable, so it does not apply — a student following it reads two overlapping
         bands and concludes "no difference" while every shoot rose. With one shoot the bands come from
         technical replicates and say nothing about the plant at all. Neither case earns the old sentence. */
      var ciNote = !(withErrAny && errK === 'ci') ? ''
        : kGraph >= 2
          ? ' Do not judge a difference by whether two bands overlap: the same shoots were measured at every point, so the overlap rule, which is for separate groups, does not apply here. Read the change in each shoot instead.'
          : ' These bands come from repeated trials on one shoot, so they show how steady your method was — not how much shoots of this plant differ.';
      /* a key for the two kinds of mark, whenever shoots are drawn beside each other — the caption
         says it in words, the key shows it in the same ink the figure uses */
      var gkey = '';
      if (kGraph >= 2 && mode === 'factor') {
        var kc = series.length ? series[0].colour : '#14572B';
        var thin = errK === 'sd' ? '<path d="M8 2 V14 M5.6 2 h4.8 M5.6 14 h4.8" stroke="' + kc + '" stroke-width="1.15" fill="none" opacity=".8"/>' : '';
        var thick = errK !== 'none' && errK !== 'ci' ? '<path d="M8 1 V15 M4.5 1 h7 M4.5 15 h7" stroke="' + kc + '" stroke-width="2.6" fill="none"/>' : '';
        gkey = '<div class="po__gkey">' +
          '<span><svg width="16" height="16" viewBox="0 0 16 16">' + thin + '<path d="M4.4 4.4L11.6 11.6M4.4 11.6L11.6 4.4" stroke="#fff" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="M4.4 4.4L11.6 11.6M4.4 11.6L11.6 4.4" stroke="' + kc + '" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>one shoot — the mean of its trials' + (errK === 'sd' ? ', and their spread: <b>how precise your measuring is</b>' : '') + '</span>' +
          '<span><svg width="16" height="16" viewBox="0 0 16 16">' + thick + '<path d="M2.6 2.6L13.4 13.4M2.6 13.4L13.4 2.6" stroke="#fff" stroke-width="5.6" stroke-linecap="round" fill="none"/><path d="M2.6 2.6L13.4 13.4M2.6 13.4L13.4 2.6" stroke="' + kc + '" stroke-width="3" stroke-linecap="round" fill="none"/></svg>the plants — the mean of the shoot means' + (errK === 'sd' ? ', and the spread <b>between shoots</b>' : errK === 'se' ? ', and the standard error <b>between shoots</b>' : '') + '</span>' +
          '</div>';
      }
      s += '</svg>' + legend + gkey + '<small class="po__gnote"><b>Figure 1.</b> ' + esc(figTitle + ciNote) + '</small>';
      return s;
    }

    /* ----- put it together -----
       On a wide screen the bench and its live numbers stand in the plate column on the left
       (plate.js empties and shows #benchHost for this station), and this widget keeps the
       controls, the buttons and the data. On a phone everything stacks inside the widget. */
    var live = h('div', 'po__live'); live.appendChild(clock); live.appendChild(read); live.appendChild(result);
    var slot = h('div', 'po__slot');
    var wrap2 = h('div', 'po');
    var right = h('div', 'po__right'); right.appendChild(modeBox); right.appendChild(ctl); right.appendChild(btns); right.appendChild(say);
    wrap2.appendChild(slot); wrap2.appendChild(right);
    box.appendChild(wrap2); box.appendChild(whyBox); box.appendChild(gate); box.appendChild(tableBox);
    box.appendChild(h('p', 'widget__note', 'A model, scaled to published class results rather than measured here (the sources are in the lab\'s credits file). Temperature and humidity act together in it, because in a real leaf they are one thing: what drives transpiration is the gap between the saturated air inside the leaf and the air outside, and that gap widens very steeply as the air warms and as it dries. Every run starts where the last one left the bubble unless you open the tap. Each run carries the small random errors of a real bench — hand timing, a bubble that hesitates, a reading to the nearest millimetre — so repeats differ, as they should.'));
    var wideQ = window.matchMedia('(min-width: 1001px)');
    function mount() {
      var host = document.getElementById('benchHost'), sim = document.getElementById('simHost');
      /* When the whole widget has been moved into the simulation column its apparatus must stay
         with its controls; otherwise mount() keeps pulling the stage and the readout back to the
         bench and the student is left with controls that drive something they cannot see. */
      var inSim = !!(sim && sim.contains(box));
      var wide = wideQ.matches && host && !host.hidden && !inSim;
      var target = wide ? host : slot;
      if (stage.parentNode !== target) {
        if (wide) host.innerHTML = '';
        target.appendChild(stage); target.appendChild(live);
      }
      box.classList.toggle('po--split', !!wide);
    }
    box.__onMove = mount;     /* app.js re-runs this after re-parenting the widget */
    var onWide = function () { if (box.isConnected) mount(); else wideQ.removeEventListener('change', onWide); };
    wideQ.addEventListener('change', onWide);
    mount();
    poApplyMode(); setBubble(PO_STATE.pos || 0); paintConditions(); paintData();
    return box;
  }

  /* ---------- sourcesink: two seasons ---------- */
  function sourcesink(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'Source or sink?', spec.ask, 'Pick a season'));
    var SEASONS = {
      summer: { label: 'Summer — leaves in full sun', parts: [
        ['Leaves', 'source', 'making glucose all day and loading sucrose into the phloem'], ['Roots', 'sink', 'growing, and storing some sugar as starch'],
        ['Shoot tip', 'sink', 'dividing cells need sucrose for respiration and growth'], ['Flower', 'sink', 'makes no food of its own; every petal was built from translocated sugar'],
        ['Fruit and seeds', 'sink', 'filling up: the sugar in a fruit came from the leaves'], ['Potato tuber', 'sink', 'swelling as it stores starch']] },
      spring: { label: 'Spring — a tuber sprouting', parts: [
        ['Potato tuber', 'source', 'its starch is converted back to sucrose and sent up to the new shoot'], ['New shoot', 'sink', 'growing fast, and no leaves big enough to feed itself yet'],
        ['Young leaves', 'sink', 'still unfolding: they use more than they make until they are full size'], ['New roots', 'sink', 'growing down into the soil'],
        ['Seed, germinating', 'source', 'its stored food is digested and sent to the seedling'], ['Seedling', 'sink', 'living on the seed’s store until its leaves open']] }
    };
    var tabs = h('div', 'ss__tabs'), list = h('ul', 'ss__list'), say = h('p', 'ss__say');
    function show(k) {
      tabs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-on', b.dataset.k === k); });
      list.innerHTML = SEASONS[k].parts.map(function (p) {
        return '<li class="ss__part ss__part--' + p[1] + '"><b>' + esc(p[0]) + '</b><span class="ss__tag">' + p[1] + '</span><small>' + esc(p[2]) + '</small></li>';
      }).join('');
      say.textContent = k === 'summer' ? 'Sucrose moves from the leaves to everything else: down to the roots and tubers, up to the flowers and fruit. Both directions at once, in different phloem tubes.'
        : 'The store is the source now, and the new growth the sink. The same tuber that was a sink in summer is feeding the plant in spring.';
    }
    Object.keys(SEASONS).forEach(function (k) { var b = h('button', 'wbtn', esc(SEASONS[k].label)); b.type = 'button'; b.dataset.k = k; b.addEventListener('click', function () { show(k); }); tabs.appendChild(b); });
    box.appendChild(tabs); box.appendChild(list); box.appendChild(say); show('summer');
    return box;
  }

  /* ---------- auxin: the tip, the classic experiments, and the two organs ----------
     This is not a lookup table of outcomes. The state of the apparatus feeds a model —
     how much auxin is made, whether the tip can see the light, how it splits left and
     right, what reaches the elongation zone down each side — and the bend FALLS OUT of
     the difference in cell length. So combinations nobody planned for still answer
     correctly, and a student who reasons from the mechanism is rewarded rather than
     having to guess which button the author anticipated.

     Two things the old version had wrong and which the literature settles:
     light REDISTRIBUTES auxin, it does not destroy it (Briggs, Tocher and Wilson 1957 recovered the same
     total from lit and dark coleoptiles, split about 2:1 towards the shade); and in a
     ROOT the same auxin INHIBITS elongation, so the side with more of it grows less. */
  function auxin(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'The auxin experiments', spec.ask, 'Run an experiment'));

    var S = { organ: 'shoot', lay: 'up', light: 'left', top: 'intact', layer: 'gel',
              cover: 'none', mica: 'none', block: 'none', cap: 'intact', p: 0, t: null };

    var wrap = h('div', 'ax');
    var panel = h('div', 'ax__panel');
    var acts  = h('div', 'ax__acts');
    var slot  = h('div', 'ax__slot');
    var pack  = h('div', 'ax__pack');
    var stage = h('div', 'ax__stage');
    var key   = h('div', 'ax__key');
    /* ONE place for the words. A green strip that replaced itself line by line, and then a
       purple box underneath that said most of it again, made the reader do the joining up and
       repeated half the content. The account is now written into a single list as the run goes:
       each line types itself out, and it STAYS, so by the end the whole story is on the page in
       the order it happened, at whatever speed the reader wants to go back over it. */
    var logEl = h('ul', 'ax__log');
    var pins = h('ol', 'ax__pins');
    pack.appendChild(stage); pack.appendChild(pins); pack.appendChild(key); pack.appendChild(logEl);
    slot.appendChild(pack);
    wrap.appendChild(panel); wrap.appendChild(acts); wrap.appendChild(slot);
    box.appendChild(wrap);

    /* ----- the controls ----- */
    var GROUPS = [
      { key: 'organ', label: 'Organ', opts: [['shoot', 'Shoot'], ['root', 'Root']] },
      { key: 'lay', label: 'How it is standing', opts: [['up', 'upright'], ['side', 'laid on its side']],
        when: function () { return S.organ === 'shoot'; } },
      { key: 'light', label: 'Light', opts: [['left', '☀ from the left'], ['top', '☀ from above'], ['right', '☀ from the right'], ['dark', '🌙 darkness']],
        when: function () { return S.organ === 'shoot' && S.lay === 'up'; } },
      /* Once it is on its side its flanks are the upper and lower ones, so light from the
         left or right would strike the tip end-on and mean nothing. Above or dark are the
         two that say something — and only the dark one says it cleanly. */
      { key: 'light', label: 'Light', opts: [['top', '☀ from above'], ['dark', '🌙 darkness']],
        when: function () { return S.organ === 'shoot' && S.lay === 'side'; } },
      { key: 'top', label: 'The shoot tip', opts: [['intact', 'left on'], ['cut', 'cut off'], ['replaced', 'cut off, put back'], ['shiftL', 'put back, shifted left'], ['shiftR', 'put back, shifted right']],
        when: function () { return S.organ === 'shoot' && S.lay === 'up'; } },
      { key: 'top', label: 'The shoot tip', opts: [['intact', 'left on'], ['cut', 'cut off']],
        when: function () { return S.organ === 'shoot' && S.lay === 'side'; } },
      { key: 'layer', label: 'Between tip and stump', opts: [['gel', 'gelatin (lets auxin through)'], ['mica', 'mica (lets nothing through)']],
        when: function () { return S.organ === 'shoot' && S.top.indexOf('replaced') === 0 || S.organ === 'shoot' && S.top.indexOf('shift') === 0; } },
      { key: 'cover', label: 'Cover', opts: [['none', 'nothing'], ['opaque', 'opaque cap on the tip'], ['clear', 'clear cap on the tip'], ['collar', 'opaque collar lower down']],
        when: function () { return S.organ === 'shoot' && S.top !== 'cut'; } },
      { key: 'block', label: 'Agar block on the stump', opts: [['none', 'none'], ['plainL', 'plain, left'], ['plainR', 'plain, right'], ['auxinL', 'soaked in auxin, left'], ['auxinR', 'soaked in auxin, right']],
        when: function () { return S.organ === 'shoot' && S.lay === 'up' && S.top === 'cut'; } },
      { key: 'cap', label: 'The root cap', opts: [['intact', 'left on'], ['cut', 'cut off']],
        when: function () { return S.organ === 'root'; } }
    ];

    function buildPanel() {
      panel.innerHTML = '';
      GROUPS.forEach(function (g) {
        if (g.when && !g.when()) return;
        var row = h('div', 'ax__grp');
        row.appendChild(h('b', 'ax__grpl', g.label));
        var pills = h('div', 'ax__pills');
        g.opts.forEach(function (o) {
          var b = h('button', 'ax__lamp' + (S[g.key] === o[0] ? ' is-on' : ''), o[1]);
          b.type = 'button';
          b.addEventListener('click', function () {
            S[g.key] = o[0];
            /* a control that has just become meaningless should not keep an odd value */
            if (g.key === 'top' && o[0] !== 'cut') S.block = 'none';
            if (g.key === 'top' && o[0] === 'cut') S.cover = 'none';
            /* a sideways shoot has no left or right flank to light */
            if (g.key === 'lay' && o[0] === 'side') {
              if (S.light === 'left' || S.light === 'right') S.light = 'dark';
              if (S.top !== 'intact' && S.top !== 'cut') S.top = 'intact';   /* the off-centre replacements are upright experiments */
              S.block = 'none';
            }
            buildPanel(); run();
          });
          pills.appendChild(b);
        });
        row.appendChild(pills); panel.appendChild(row);
      });
    }

    /* How much longer a flank of the elongation zone gets when all the auxin it could have
       reaches it, in the px the geometry is written in. It is the ONLY size in the drawing
       that is a choice: it is set large enough that a lesson's worth of growth is visible in
       a ten-second run. Everything else — how the growth splits between the flanks, and
       therefore how far the organ turns — is read off the model. */
    var EXT = 54;
    var TIP_OVER = 0.66;        /* how far a replaced tip is pushed across, in half-widths */

    /* ----- the model: apparatus in, biology out ----- */
    function model() {
      var made = 0, offset = 0, sees = false, who = '', thru = 1;

      if (S.organ === 'root') {
        made = 1;                                  /* auxin arrives from the shoot above */
      } else {
        if (S.top === 'intact') made = 1;
        else if (S.top === 'cut') {
          if (S.block.indexOf('auxin') === 0) { made = 1; offset = S.block.slice(-1) === 'L' ? -1 : 1; }
          else if (S.block.indexOf('plain') === 0) { made = 0; offset = S.block.slice(-1) === 'L' ? -1 : 1; }
        } else {
          /* A tip put back on mica goes on MAKING auxin — cutting a shoot does not stop its tip
             working. What the mica stops is the auxin getting down into the stump. Setting made
             to zero drew a tip that had stopped producing, which is a different experiment and a
             wrong one: the whole point of Boysen-Jensen's plate is that the auxin is there and
             cannot pass. */
          made = 1;
          if (S.layer === 'mica') thru = 0;
          if (S.top === 'shiftL') offset = -1;
          if (S.top === 'shiftR') offset = 1;
        }
      }

      /* One number carries every stimulus: which flank the auxin is pushed towards, where
         +1 is the flank at +u — the RIGHT of an upright shoot, the LOWER side of anything
         lying down. Writing it once means light and gravity can act together, or disagree,
         without a branch for each pairing. */
      var HI = 0.67, bias = 0, lit = false, grav = false;   /* Briggs measured roughly two to one */
      if (S.organ === 'root') {
        grav = S.cap === 'intact';                 /* the CAP is the gravity detector, not the tip */
        if (grav) bias += 1;
      } else {
        grav = S.lay === 'side';                   /* gravity acts on it with or without a tip */
        var canSee = S.cover !== 'opaque';         /* an opaque cap blinds the tip; a collar below it does not */
        if (made <= 0 || S.top === 'cut') { /* no auxin to move */ }
        else if (S.lay === 'side') {
          bias += 1;                               /* gravity needs no window to get in */
          /* light from overhead falls on the UPPER flank of a shoot that is lying down, so it
             shades the lower one — pushing the auxin the same way gravity already is */
          if (S.light === 'top' && canSee) { lit = true; bias += 1; }
        } else if (canSee && (S.light === 'left' || S.light === 'right')) {
          lit = true; bias += (S.light === 'left' ? 1 : -1);
        }
      }
      bias = Math.max(-1, Math.min(1, bias));
      sees = lit || grav;
      var fR = 0.5 + (HI - 0.5) * bias, fL = 1 - fR;

      /* A BLOCK on half a stump simply feeds that half: there is nothing else going on. */
      if (offset !== 0 && made > 0 && S.top === 'cut') {
        var strong = 0.85;
        fL = offset < 0 ? strong : 1 - strong;
        fR = 1 - fL;
      }
      /* A TIP put back off-centre is not so simple, and overriding the light here was the
         widget telling a lie it had not earned. Shifting the tip does not switch the light off:
         the tip still detects it and still moves its auxin across to its own shaded half. What
         the shift changes is which part of the tip is in a position to hand anything down —
         only the part actually sitting on the cut face can, and a tip pushed two thirds of its
         width across hangs that much of itself out over the air. So work the delivery out
         instead of asserting it: how much of each half of the tip overlaps each flank of the
         stump, and how much auxin each half of the tip is holding.
         The geometry wins, which is why Paál got a bend in the dark — but the lamp is not
         doing nothing. Shine it from the side the tip HANGS OVER and the two act against each
         other and the bend is smaller; shine it from the far side and they pull together and
         the bend is bigger. It never reverses: even working against the shift, the light can
         only move about a fifth of what the tip is holding, and the overhang has already
         taken a third of the tip out of contact. */
      if (offset !== 0 && made > 0 && S.top.indexOf('shift') === 0) {
        var dd = offset * TIP_OVER;                 /* where the tip sits, in half-widths */
        var wl = lit ? (S.light === 'left' ? 1 - HI : HI) : 0.5;   /* the tip's LEFT half holds */
        var wr = 1 - wl, lo = Math.max(-1, dd - 1), hi = Math.min(1, dd + 1);
        var seg = function (a, b) {
          a = Math.max(a, lo); b = Math.min(b, hi);
          if (b <= a) return 0;
          return wl * Math.max(0, Math.min(b, dd) - Math.max(a, dd - 1)) +
                 wr * Math.max(0, Math.min(b, dd + 1) - Math.max(a, dd));
        };
        var aL = seg(-1, 0), aR = seg(0, 1);
        if (aL + aR > 0) { fL = aL / (aL + aR); fR = 1 - fL; }
      }

      var dL = made * fL * thru, dR = made * fR * thru;   /* what actually reaches the cells */

      /* the inversion: more auxin stretches a shoot cell and holds back a root cell */
      var gL = S.organ === 'root' ? (1 - dL) : dL,
          gR = S.organ === 'root' ? (1 - dR) : dR;
      if (S.organ === 'shoot' && made === 0) { gL = 0; gR = 0; }

      /* The bend is not chosen, it is forced. Give the two flanks the lengths their auxin has
         earned them — Z + gL·EXT down one side, Z + gR·EXT down the other — and pin them to the
         two edges of one organ of width 2·HW, and there is exactly one angle the pair can turn
         through: the difference in their lengths divided by the width. Hence the division.
         A fixed number of degrees here instead (it used to be 54, for every organ alike) drew
         whatever curve looked about right and left the cells to inherit their length from the
         curve — the explanation backwards. It also could not be right for both organs at once,
         because the root is drawn thinner than the shoot: the same 54 over-drew the shoot's
         flank difference by a ninth and under-drew the thin root's by a third, so the root, the
         one place where the flank lengths ARE the lesson, was the one drawn least truthfully.
         Dividing by the organ's own width makes the thin root turn further for the same
         difference in growth, which is also what a thin organ really does. */
      var bend = (gL - gR) * EXT / (2 * geoFor().HW);   /* + bends right, − bends left */

      /* Whose experiment is on the bench. Each clause has to name the WHOLE arrangement,
         stimulus included: a cap with the lamp off is nobody's experiment, and crediting it to
         Darwin taught a student that the cap alone was the point. */
      var lateral = S.light === 'left' || S.light === 'right';
      if (S.organ === 'shoot' && S.lay === 'up') {
        if (S.top === 'intact' && lateral && S.cover === 'opaque') who = 'Darwin, 1880';
        else if (S.top === 'intact' && lateral && S.cover === 'collar') who = 'Darwin, 1880';
        else if (S.top === 'intact' && lateral && S.cover === 'clear') who = 'Darwin, 1880';
        else if (S.top === 'cut' && lateral && S.block === 'none') who = 'Darwin, 1880';
        else if (S.top === 'cut' && S.block.indexOf('auxin') === 0) who = 'Went, 1928';
        else if (S.top === 'cut' && S.block.indexOf('plain') === 0) who = 'Went, 1928 — the control';
        else if (S.top.indexOf('shift') === 0 && S.light === 'dark' && S.layer !== 'mica') who = 'Paál, 1919';
        else if (S.top === 'replaced' && S.layer === 'mica') who = 'Boysen-Jensen, 1913';
        /* Three different papers. The gelatin experiment is the 1911 one; the mica sheet and the
           plate slid into a slit are both 1913. Crediting all three to 1913 made one of them wrong. */
        /* A tip pushed to one side is Paal's arrangement, not Boysen-Jensen's — his sat squarely
           on the stump, and the whole of his point was that nothing else had been changed. */
        else if (S.top === 'replaced' && S.layer === 'gel' && lateral) who = 'Boysen-Jensen, 1911';
      }

      return { made: made, sees: sees, lit: lit, grav: grav, fL: fL, fR: fR, dL: dL, dR: dR,
               gL: gL, gR: gR, bend: bend, offset: offset, who: who, thru: thru };
    }

    /* ----- geometry -----
       A growing organ is a beam. It leaves its base on a fixed heading, curves only where
       the cells are actually elongating, and runs straight again above that. Writing it as
       an integral of the heading keeps the base planted and stops the whole thing collapsing
       to a point as the curvature goes to zero, which is what wrecked the first attempt. */
    var GEO = {
      shoot:     { W: 640, H: 400, BX: 300, BY: 330, phi0: 0,           LEN: 200, HW: 32, ELO: [92, 158], TIP: 166 },
      shootSide: { W: 640, H: 400, BX: 138, BY: 210, phi0: Math.PI / 2, LEN: 200, HW: 32, ELO: [92, 158], TIP: 166 },
      /* The root is drawn THINNER than the shoot on purpose: a radicle is a fine thread beside
         the seed it came out of, and at HW 29 against a 66 px seed the thing read as a sausage
         with an egg stuck on the end. Everything inside it — the cells, the wash, the grains,
         the cap — is written in terms of HW, so they all follow. */
      /* phi0 is where the organ points before any bending. A radicle does not come out of a
         seed sideways and then think about it: it leaves the seed heading DOWN and turns further
         down as it goes. Drawn horizontally it was also the wrong shape on the page — a smooth
         pale shaft sticking straight out of a round seed, which is not a silhouette to put in
         front of a class. Angled at 34 degrees below the horizontal it reads as a root from the
         first frame, and the gravitropic turn then has somewhere to go. */
      /* A radicle and the young shoot above it are about the SAME thickness, and the picture
         has to show that. At a 10 px stem beside a 38 px root the seedling read as one solid
         shape with a thin whisker on top. A stem that thick needs headroom, so the root's own
         canvas is taller than the shoot's and the soil line sits lower down it. */
      root:      { W: 640, H: 520, BX: 232, BY: 250, phi0: Math.PI * 0.689, LEN: 230, HW: 19, ELO: [110, 184], TIP: 196 }
    };
    /* The soil is fixed geometry, so it is built once and handed back on every frame after
       that. draw() runs sixty times a run behind 130 auxin grains; rebuilding and reparsing a
       hundred and fifty circles that never move is work for nothing. */
    var SOIL_Y = 170;                    /* where the ground is, on the root's own canvas */
    var SOIL = '';
    function soilBody(g) {
      if (SOIL) return SOIL;
      var out = '<defs><linearGradient id="axSoil" x1="0" y1="0" x2="0" y2="1">' +
                '<stop offset="0" stop-color="#EFE5D1"/><stop offset=".55" stop-color="#EFE5D1"/>' +
                '<stop offset="1" stop-color="#F7F0E0"/></linearGradient></defs>';
      out += '<rect x="-20" y="' + SOIL_Y + '" width="' + (g.W + 40) + '" height="' + (g.H - SOIL_Y + 20) + '" fill="url(#axSoil)"/>';
      for (var sq = 0; sq < 150; sq++) {
        var fa = frac(0.37 + sq * 0.7548776662), fb = frac(0.11 + sq * 0.5698402910);
        var fr = frac(fa * 31.4 + fb * 13.7);
        /* they thin out with depth, so the empty soil a phone crop leaves below the root does
           not read as a slab of colour */
        out += '<circle cx="' + (-10 + fa * (g.W + 20)).toFixed(1) + '" cy="' + (SOIL_Y + 8 + fb * (g.H - SOIL_Y - 18)).toFixed(1) +
               '" r="' + (0.7 + fr * 1.5).toFixed(1) + '" fill="' + (fr > 0.72 ? '#D6C6A0' : '#E5D9BC') +
               '" opacity="' + (0.82 - 0.6 * fb).toFixed(2) + '"/>';
      }
      out += '<path d="M-20 ' + SOIL_Y + ' H' + (g.W + 20) + '" stroke="#CCBC98" stroke-width="1.6"/>';
      SOIL = out;
      return SOIL;
    }

    function geoFor() {
      return S.organ === 'root' ? GEO.root : S.lay === 'side' ? GEO.shootSide : GEO.shoot;
    }

    function beam(g, bend) {
      var A = g.ELO[0], B = g.ELO[1], k = bend / (B - A), p0 = g.phi0;
      var cA = [g.BX + A * Math.sin(p0), g.BY - A * Math.cos(p0)];
      var PHI = p0 + bend;
      var cB = Math.abs(k) < 1e-6
        ? [cA[0] + (B - A) * Math.sin(p0), cA[1] - (B - A) * Math.cos(p0)]
        : [cA[0] + (Math.cos(p0) - Math.cos(PHI)) / k, cA[1] - (Math.sin(PHI) - Math.sin(p0)) / k];
      return function (s, u) {
        var phi, cx, cy;
        if (s <= A)      { phi = p0;  cx = g.BX + s * Math.sin(p0);       cy = g.BY - s * Math.cos(p0); }
        else if (s <= B) {
          phi = p0 + k * (s - A);
          if (Math.abs(k) < 1e-6) { cx = cA[0] + (s - A) * Math.sin(p0); cy = cA[1] - (s - A) * Math.cos(p0); }
          else { cx = cA[0] + (Math.cos(p0) - Math.cos(phi)) / k; cy = cA[1] - (Math.sin(phi) - Math.sin(p0)) / k; }
        } else           { phi = PHI; cx = cB[0] + (s - B) * Math.sin(PHI); cy = cB[1] - (s - B) * Math.cos(PHI); }
        return [cx + u * Math.cos(phi), cy + u * Math.sin(phi), phi];
      };
    }

    function f1(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }

    /* Labels are collected while the drawing is built and only placed once it is finished.
       Hand-placed coordinates were clipping off the canvas and landing on top of each other
       as soon as the apparatus changed; a layout pass cannot do either. Every leader ends in
       a horizontal run into the words, which is how a candidate is expected to label a figure. */
    var LAB = [];
    function ruled(px, py, tx, ty, text) { LAB.push({ px: px, py: py, text: text }); return ''; }

    function wrapText(t, max) {
      var words = t.split(' '), out = [], line = '';
      words.forEach(function (w) {
        if (!line.length) line = w;
        else if ((line + ' ' + w).length <= max) line += ' ' + w;
        else { out.push(line); line = w; }
      });
      if (line.length) out.push(line);
      return out;
    }

    /* Below about 470 px there is no room for a column of words beside the drawing: the
       column falls outside the visible box and the words shrink to five pixels. So the labels
       become numbered pins on the drawing and a numbered list under it — the same thing the
       finder widget does, and the same thing a printed figure does when it runs out of margin. */
    /* A number on the drawing and its words somewhere below is a lookup, and a lookup the
       reader has to scroll for is a lookup they will not make. The words go ON the drawing, in
       the corner, with the numbers tying each line to its pin. */
    /* How tall a band the words need above the drawing. Hunting for an empty corner does not
       work: on a narrow box the drawing fills it, and whichever corner is free in one state is
       occupied in the next — the sun moves, the pot is on one side, the wavy path runs off the
       other. So the words are given a band of their own ABOVE the drawing and the box is made
       taller to hold it. Then nothing can be covered, in any state. */
    function pinBand(vw) {
      if (!LAB.length) return 0;
      var n = 0;
      LAB.forEach(function (L) { n += wrapText(L.text, Math.max(28, Math.floor((vw - 26) / 5.1))).length; });
      return n * 12.6 + 12;
    }

    function pinLabels(g, vx, vw, band) {
      pins.innerHTML = '';
      if (!LAB.length) return '';
      var out = '', lines = [];
      LAB.forEach(function (L, i) {
        wrapText(L.text, Math.max(28, Math.floor((vw - 26) / 5.1))).forEach(function (ln, k) {
          lines.push((k ? '   ' : (i + 1) + '. ') + ln);
        });
      });
      lines.forEach(function (ln, i) {
        out += '<text class="ax__pintxt" x="' + (vx + 9) + '" y="' + (-band + 13 + i * 12.6).toFixed(1) + '">' + ln + '</text>';
      });
      out += '<path d="M' + (vx + 6) + ' -3 H' + (vx + vw - 6) + '" stroke="#E0DAC9" stroke-width="1"/>';
      LAB.forEach(function (L, i) {
        /* The disc sits OUTSIDE the organ with a short leader back to the feature. Centred on the
           anchor it covered the very cells, arrows and starch grains its own words were naming. */
        var away = Math.abs(g.phi0) < 0.1
          ? [L.px >= g.BX ? 19 : -19, 0]      /* an upright organ: push the disc sideways */
          : [0, L.py >= g.BY ? 19 : -19];     /* one lying down: push it up or down */
        var dx2 = L.px + away[0], dy2 = L.py + away[1];
        var n = i + 1;
        out += '<path d="M' + L.px.toFixed(1) + ' ' + L.py.toFixed(1) + ' L' + dx2.toFixed(1) + ' ' + dy2.toFixed(1) + '" stroke="#5A5A5A" stroke-width="1.2"/>';
        out += '<circle cx="' + dx2.toFixed(1) + '" cy="' + dy2.toFixed(1) + '" r="9" fill="#FFFFFF" stroke="#5A5A5A" stroke-width="1.5"/>';
        out += '<text class="ax__pin" x="' + dx2.toFixed(1) + '" y="' + (dy2 + 4).toFixed(1) + '" text-anchor="middle">' + n + '</text>';
      });
      return out;
    }

    function placeLabels(g, right) {
      pins.innerHTML = '';
      if (!LAB.length) return '';
      var x = right ? g.W - 150 : 150, out = '';
      var rows = LAB.map(function (L) { return { px: L.px, py: L.py, lines: wrapText(L.text, 22) }; })
                    .sort(function (a, b) { return a.py - b.py; });
      var y = 30;
      rows.forEach(function (r) {
        var hgt = r.lines.length * 12.5;
        y = Math.max(y, Math.min(r.py - hgt / 2, g.H - hgt - 14));
        r.y = y;
        y += hgt + 12;
      });
      /* if the stack ran off the bottom, slide the whole column up rather than clip it */
      var over = y - 12 - (g.H - 10);
      if (over > 0) rows.forEach(function (r) { r.y -= over; });
      rows.forEach(function (r) {
        var mid = r.y + r.lines.length * 12.5 / 2 - 4;
        out += '<path d="M' + r.px.toFixed(1) + ' ' + r.py.toFixed(1) + ' L' + (right ? x - 14 : x + 14) + ' ' + mid.toFixed(1) +
               ' L' + x + ' ' + mid.toFixed(1) + '" fill="none" stroke="#9A9A9A" stroke-width="1.1"/>';
        out += '<circle cx="' + r.px.toFixed(1) + '" cy="' + r.py.toFixed(1) + '" r="2.2" fill="#9A9A9A"/>';
        r.lines.forEach(function (ln, i) {
          out += '<text class="ax__l" x="' + (right ? x + 5 : x - 5) + '" y="' + (r.y + i * 12.5 + 4).toFixed(1) +
                 '" text-anchor="' + (right ? 'start' : 'end') + '">' + ln + '</text>';
        });
      });
      return out;
    }

    /* ----- the drawing ----- */
    var narrow = false;
    function gauge() { var w2 = stage.clientWidth || 0; if (w2) narrow = w2 < 470; }

    function draw(M, p) {
      var base = geoFor(), root = S.organ === 'root';
      LAB = [];
      var made   = clamp(p / 0.18),
          detect = clamp((p - 0.18) / 0.18),
          lat    = clamp((p - 0.36) / 0.22),
          down   = clamp((p - 0.58) / 0.20),
          grow   = clamp((p - 0.78) / 0.22);

      /* Elongation is the whole point, so it has to be visible as LENGTH, not only as a bend.
         The zone lengthens by what the auxin reaching it has earned, which is why a shoot with
         its tip cut off now sits there and does nothing while an intact one climbs. */
      var ext = (M.gL + M.gR) / 2 * EXT * grow;
      var g = { W: base.W, H: base.H, BX: base.BX, BY: base.BY, phi0: base.phi0, HW: base.HW,
                LEN: base.LEN + ext, TIP: base.TIP + ext, ELO: [base.ELO[0], base.ELO[1] + ext],
                ZONE0: base.ELO[0], ZONE1: base.ELO[1] + ext };
      var bend = M.bend * grow, at = beam(g, bend);

      /* A frame riding the organ. Its origin sits on the centre line at distance s, its x axis
         runs ACROSS the organ (the u direction) and its y axis runs back down it. Anything drawn
         inside is therefore drawn in the organ's own coordinates and stays seated on it however
         the organ is turned or bent. Everything except the mica plate used to be composed from
         g.BX / g.BY, which silently assumed the organ stood upright and unbent: laid on its side
         the whole apparatus was left behind, 200 px away, and some of it off the canvas. */
      function rider(s0) {
        var q = at(s0, 0);
        return '<g transform="translate(' + q[0].toFixed(2) + ',' + q[1].toFixed(2) +
               ') rotate(' + (q[2] * 180 / Math.PI).toFixed(2) + ')">';
      }
      /* One column, and every anchor that has a choice of flank takes the one on its side, so a
         leader never crosses the drawing to reach its words. */
      /* On an organ lying down the label column is still to the right, so an anchor on the LOWER
         flank sends its leader straight along the body. Anchoring on the upper flank lets it rise
         clear of the drawing before it turns for the words. */
      var labRight = root ? true : S.light !== 'right';
      var labU = (root || S.lay === 'side') ? -g.HW : (labRight ? g.HW : -g.HW);
      /* the depth of the cell boxes on each flank. On the narrower root they are a little
         shallower, so the lumen left between them still holds the grain cloud (which spreads
         to 0.58 HW) instead of the grains lying on top of the cells. */
      var HW = g.HW, K = 9, CW = root ? 7 : 11;

      /* With the words underneath, the column they used to occupy is dead space. Cropping it at
         a fixed 500 still left the organ off to one side, because the geometry was laid out to
         leave room for that column. So the window is centred on what is actually drawn, which
         both centres the drawing and makes it bigger in the same move. */
      var vx = 0, vw = g.W;
      if (narrow) {
        if (root) { vx = 80; vw = 450; }
        else if (S.lay === 'side') { vx = 40; vw = 420; }
        else { vw = 330; vx = g.BX - vw / 2; }
      }
      var s = '';
      /* The body gradient must run ACROSS the organ, which is what makes a flat band read as a
         cylinder. Written once for a shoot standing up it ran left to right, and on a root —
         which lies along the page — that shaded the base and the tip dark and the middle pale,
         like a bone. So the root takes the same gradient turned through a right angle. */
      /* A shaded band is what makes a flat shape read as a cylinder, and it only works if the
         shading runs ACROSS the organ. In page coordinates that is a different direction for
         every organ: the upright shoot is shaded left to right, the root lies on a diagonal.
         Given in the page's own units, straight across the root's own width, the highlight
         follows the root instead of drifting across it as it descends. */
      var bgrad = root ? (function () { var a = at(0, -HW), b = at(0, HW);
            return ' gradientUnits="userSpaceOnUse" x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) +
                   '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"'; })()
          : ' x1="0" y1="0" x2="1" y2="0"';
      s += '<defs><linearGradient id="axBody"' + bgrad + '>' +
           '<stop offset="0" stop-color="' + (root ? '#CFBC93' : '#3E8F46') + '"/>' +
           '<stop offset=".42" stop-color="' + (root ? '#EFE4C9' : '#54AC5C') + '"/>' +
           '<stop offset="1" stop-color="' + (root ? '#CFBC93' : '#3E8F46') + '"/></linearGradient>' +
           (root ? '<linearGradient id="axUnder" gradientUnits="userSpaceOnUse" x1="' + at(0, 0)[0].toFixed(1) + '" y1="' + at(0, 0)[1].toFixed(1) +
                   '" x2="' + at(52, 0)[0].toFixed(1) + '" y2="' + at(52, 0)[1].toFixed(1) + '">' +
                   '<stop offset="0" stop-color="#8A7346" stop-opacity=".45"/><stop offset=".55" stop-color="#8A7346" stop-opacity=".12"/>' +
                   '<stop offset="1" stop-color="#8A7346" stop-opacity="0"/></linearGradient>' : '') +
           '<radialGradient id="axSeed" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#F3E7CB"/><stop offset=".55" stop-color="#E2CFA4"/><stop offset="1" stop-color="#C8AE7C"/></radialGradient>' +
           '<linearGradient id="axStem" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4E9B4F"/><stop offset=".45" stop-color="#7CC06E"/><stop offset="1" stop-color="#4E9B4F"/></linearGradient>' +
           '<linearGradient id="axLeaf" x1="0" y1="1" x2=".7" y2="0"><stop offset="0" stop-color="#57A555"/><stop offset=".55" stop-color="#7CC46E"/><stop offset="1" stop-color="#9AD68A"/></linearGradient>' +
           '<radialGradient id="axSun" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#FFE07A"/><stop offset="1" stop-color="#F3AC16"/></radialGradient></defs>';
      var bg = '#FBFAF6';

      /* soil, or the bench the seedling lies on */
      if (root) {
        bg = '#FAF5E9';                               /* the air above the soil */
        /* Soil as a body with grains in it rather than a dashed line with nothing under it: it
           says where the seedling is, and it gives the root hairs something to be among. The
           grains are fixed, so they are built once and kept — draw() runs every frame, and
           rebuilding and reparsing 150 circles behind 130 auxin grains, sixty times a run, is
           work for a picture that never changes. It fades out downwards so that on a phone,
           where the crop leaves a lot of empty soil below the root, the bottom half of the box
           is not a flat brown slab. */
        s += soilBody(g);
        /* on a phone, clear of the stem — which is now as thick as the root and was standing
           on the first half of these words */
        s += '<text class="ax__s" x="' + (narrow ? vx + 156 : 10) + '" y="' + (SOIL_Y - 8) + '">soil surface</text>';
        /* The shoot was a 4.5 px whisker beside a root eight times its width, which is the first
           thing that made the picture unbelievable. It is now a stem with a thickness, a pair of
           seed leaves and a hook — small beside the root, as a young seedling's shoot is, but
           plainly the same plant. Placed off the root's own origin rather than at absolute page
           coordinates, so it follows if the root's geometry is ever moved again. */
        var stX = g.BX - 16, stY = g.BY - 28;  /* beside the radicle: one embryo, one way out */
        var apX = stX - 26, apY = stY - 120, c2X = stX - 20, c2Y = stY - 86;
        var stem = 'M' + stX + ' ' + stY + ' C ' + (stX + 2) + ' ' + (stY - 44) + ' ' + c2X + ' ' + c2Y + ' ' + apX + ' ' + apY;
        s += '<path d="' + stem + '" fill="none" stroke="#3F7F41" stroke-width="' + (2 * HW) + '" stroke-linecap="round"/>';
        s += '<path d="' + stem + '" fill="none" stroke="url(#axStem)" stroke-width="' + (2 * HW - 6) + '" stroke-linecap="round"/>';
        /* A pair of seed leaves, drawn at the size the stem asks for rather than at a size of
           their own: two blades the length of two and a half stem widths, opposite each other
           on short stalks, with a midrib and three pairs of veins each, and the growing point
           still folded between them. Two flat wedges a fifth of that size read as a bird. */
        var lfA = Math.atan2(apX - c2X, c2Y - apY) * 180 / Math.PI;   /* the stem's own heading */
        var lfL = 2.5 * HW * 2;
        function blade(turn) {
          var k = (lfL / 100).toFixed(3), v = '';
          for (var iv = 0; iv < 3; iv++) {
            var y0 = -28 - iv * 20, y1 = -46 - iv * 19, xw = 19 - iv * 5;
            v += '<path d="M0 ' + y0 + ' Q' + (xw * 0.7) + ' ' + (y0 - 5) + ' ' + xw + ' ' + y1 +
                 ' M0 ' + y0 + ' Q' + (-xw * 0.7) + ' ' + (y0 - 5) + ' ' + (-xw) + ' ' + y1 + '"/>';
          }
          return '<g transform="rotate(' + turn + ') scale(' + k + ')">' +
                 '<path d="M0 -3 L0 -16" stroke="#3B7A3E" stroke-width="5" stroke-linecap="round"/>' +
                 '<path d="M0 -14 C 23 -33 31 -71 0 -104 C -31 -71 -23 -33 0 -14 Z" fill="url(#axLeaf)" stroke="#3B7A3E" stroke-width="2.4" stroke-linejoin="round"/>' +
                 '<path d="M0 -18 L0 -98" stroke="#3B7A3E" stroke-width="2" opacity=".6"/>' +
                 '<g fill="none" stroke="#3B7A3E" stroke-width="1.5" opacity=".42">' + v + '</g></g>';
        }
        s += '<g transform="translate(' + apX + ',' + apY + ') rotate(' + lfA.toFixed(1) + ')">' +
             blade(-46) + blade(46) +
             '<path d="M0 2 C 7 -8 7 -20 0 -30 C -7 -20 -7 -8 0 2 Z" fill="#8FD07F" stroke="#3B7A3E" stroke-width="1.8" stroke-linejoin="round"/>' +
             '</g>';
        s += '<text class="ax__s" x="' + (stX + 28) + '" y="' + (stY - 104) + '">shoot, growing up</text>';
        /* The seed itself is drawn LAST, with the root cap, so that it covers the root's square
           base end instead of being butt-jointed to it — see below. */
      }

      /* the beam first: the light needs to know where the flank it is lighting actually is */
      /* the light, and which flank of the organ it falls on */
      var lit = null;
      if (!root && S.light !== 'dark') {
        var sx = S.light === 'left' ? (narrow ? vx + 46 : 62)
               : S.light === 'right' ? (narrow ? vx + vw - 46 : g.W - 62)
               : (S.lay === 'side' ? (narrow ? vx + vw - 70 : 390) : g.BX),
            sy = S.light === 'top' ? 48 : 104;
        for (var ry = 0; ry < 12; ry++) {
          var an = ry * 30 * Math.PI / 180;
          s += '<line x1="' + (sx + Math.cos(an) * 24).toFixed(1) + '" y1="' + (sy + Math.sin(an) * 24).toFixed(1) +
               '" x2="' + (sx + Math.cos(an) * 33).toFixed(1) + '" y2="' + (sy + Math.sin(an) * 33).toFixed(1) +
               '" stroke="#F3AC16" stroke-width="3" stroke-linecap="round"/>';
        }
        s += '<circle cx="' + sx + '" cy="' + sy + '" r="20" fill="url(#axSun)"/>';
        /* rays that start at the sun and stop ON the flank they are lighting — floating bars
           that ended in mid-air read as stray lines rather than as light arriving */
        /* An overhead lamp is a SIDE stimulus for a shoot that is lying down: it falls on the
           upper flank and shades the lower one. That is the confound the dark run removes. */
        lit = (S.cover === 'opaque' || S.top === 'cut') ? null
            : S.lay === 'side' ? (S.light === 'top' ? -1 : null)
            : S.light === 'left' ? -1 : S.light === 'right' ? 1 : null;
        if (lit !== null) {
          var op = (0.3 + 0.55 * detect).toFixed(2);
          for (var b2 = 0; b2 < 4; b2++) {
            var sAt = g.LEN - 26 - b2 * 34, hit = at(Math.max(30, sAt), lit < 0 ? -HW : HW);
            var dx = hit[0] - sx, dy = hit[1] - sy, dl = Math.hypot(dx, dy) || 1;
            var x2 = sx + dx / dl * 34, y2 = sy + dy / dl * 34;
            var x3 = hit[0] - dx / dl * 5, y3 = hit[1] - dy / dl * 5;
            s += '<line x1="' + x2.toFixed(1) + '" y1="' + y2.toFixed(1) + '" x2="' + x3.toFixed(1) + '" y2="' + y3.toFixed(1) +
                 '" stroke="#F2A72E" stroke-width="2.6" stroke-linecap="round" opacity="' + op + '"/>';
            var ah = Math.atan2(dy, dx);
            s += '<path d="M' + x3.toFixed(1) + ' ' + y3.toFixed(1) +
                 ' L' + (x3 - Math.cos(ah - 0.42) * 9).toFixed(1) + ' ' + (y3 - Math.sin(ah - 0.42) * 9).toFixed(1) +
                 ' L' + (x3 - Math.cos(ah + 0.42) * 9).toFixed(1) + ' ' + (y3 - Math.sin(ah + 0.42) * 9).toFixed(1) +
                 ' Z" fill="#F2A72E" opacity="' + op + '"/>';
          }
        }
      }
      if (root) {                                   /* the stimulus is gravity: show it as such */
        var rgx = narrow ? vx + vw - 40 : 448;   /* clear of the shoot's own label */
        s += '<g opacity="' + (0.3 + 0.7 * detect).toFixed(2) + '"><line x1="' + rgx + '" y1="56" x2="' + rgx + '" y2="' + (SOIL_Y - 14) + '" stroke="#7A7A7A" stroke-width="2.4"/>' +
             '<path d="M' + rgx + ' ' + (SOIL_Y - 8) + ' l-6 -10 h12 Z" fill="#7A7A7A"/><text class="ax__s" x="' + rgx + '" y="46" text-anchor="middle">gravity</text></g>';
      }

      /* the body */
      var cut = S.organ === 'shoot' && S.top !== 'intact';
      var flat = cut || (root && S.cap === 'cut');  /* a cut end is square; only an intact tip is domed */
      var bodyTop = cut ? g.TIP - 8 : root && S.cap === 'cut' ? g.TIP : g.LEN;
      /* WHERE THE TIP ACTUALLY IS. A tip cut off and put back sits on the cut face, and a
         shifted one sits off to one side of it. Everything that has to agree with that tip —
         its cap, the collar below it, a plate slid in under it, and the auxin it makes — is
         built from these numbers instead of from the organ's own apex. Built from the apex,
         a cap hung in the air beside a shifted tip and left the tip bare, which is the one
         thing Paal's experiment must not show. */
      var putBack = !root && S.top !== 'intact' && S.top !== 'cut';
      var tipOff  = (S.top === 'shiftL' ? -1 : S.top === 'shiftR' ? 1 : 0) * TIP_OVER * HW;  /* across the stump */
      var tipApex = bodyTop + 51;                  /* the crown of a tip that has been put back */

      var d = 'M' + f1(at(0, HW));
      for (var i4 = 1; i4 <= K; i4++) { var ss = bodyTop * i4 / K; d += ' L' + f1(at(ss, HW)); }
      var topL = at(bodyTop, -HW);
      if (flat) d += ' L' + f1(topL);
      else {
        var pTip = at(bodyTop, 0), phiT = pTip[2];
        d += ' Q' + (pTip[0] + Math.sin(phiT) * HW * 0.95).toFixed(1) + ' ' + (pTip[1] - Math.cos(phiT) * HW * 0.95).toFixed(1) + ' ' + f1(topL);
      }
      for (var i5 = K - 1; i5 >= 0; i5--) d += ' L' + f1(at(bodyTop * i5 / K, -HW));
      /* A radicle does not end in a square cut where it meets the seed: it narrows and runs on
         into the embryo inside. Closed with a straight line the tube showed a corner sticking
         out past the seed coat, which is the join the eye goes to first. */
      if (root) d += ' C' + f1(at(-34, -HW * 0.72)) + ' ' + f1(at(-34, HW * 0.72)) + ' ' + f1(at(0, HW));
      d += ' Z';
      s += '<path d="' + d + '" fill="url(#axBody)" stroke="' + (root ? '#9A8459' : '#2C6E36') + '" stroke-width="2" stroke-linejoin="round"/>';

      /* the cells. In the elongation zone the boxes on each flank are drawn to the length
         that flank's auxin has earned it, so the curve above is the sum of what is drawn
         here rather than a shape imposed on top of it.
         Both flanks are cut from the SAME four intervals of s, and that is not a shortcut.
         Sweeping an interval of the centre line out to +HW and to −HW gives two edges whose
         lengths differ by exactly 2·HW·bend shared between them, and model() picks bend so
         that that difference IS gL·EXT − gR·EXT. So one set of bounds, drawn once at +HW and
         once at −HW, hands each flank its own earned length to the pixel, and the body outline
         they tile cannot develop a seam. Stretching the boxes by hand from the growth instead
         would compute the same two lengths a second way and let the two ways drift apart. */
      /* Cells outside the zone keep the length they started with; the four inside it are
         redrawn longer as the zone extends. Dividing the whole flank into equal boxes, as
         this did before, made every cell grow — which is the one thing that is not happening. */
      var CELL = 19;                                  /* the length of a cell before it stretches */
      /* What an in-zone box measures before anything stretches it. The zone is always cut into
         four however long it is, and it is not a whole number of CELLs long, so "it has grown"
         has to be measured against this and not against CELL. */
      var REST = (base.ELO[1] - base.ELO[0]) / 4;
      function cellBounds() {
        var z0 = Math.max(0, Math.min(g.ZONE0, bodyTop)), z1 = Math.max(z0, Math.min(g.ZONE1, bodyTop));
        var b = [0], v;
        for (v = CELL; v < z0 - 5; v += CELL) b.push(v);
        if (z0 > 0.5) b.push(z0);
        for (var i = 1; i <= 4; i++) b.push(z0 + (z1 - z0) * i / 4);
        for (v = z1 + CELL; v < bodyTop - 5; v += CELL) b.push(v);
        if (bodyTop > z1 + 0.5) b.push(bodyTop);
        return b;
      }
      function chain(sign) {
        var out = '', B = cellBounds();
        for (var i = 0; i < B.length - 1; i++) {
          var s0 = B[i], s1 = B[i + 1];
          var mid = (s0 + s1) / 2, inZone = mid >= g.ZONE0 - 0.5 && mid <= g.ZONE1 + 0.5;
          /* On the root the long mature stretch between the seed and the zone is where the root
             hairs are, and a ladder of cell outlines under them read as graph paper. Two cells
             either side of the zone still make the point that those are not the ones stretching. */
          if (root && !inZone && s1 < g.ZONE0 + 0.5) continue;
          var p1 = at(s0, sign * HW), p2 = at(s1, sign * HW), p3 = at(s1, sign * (HW - CW)), p4 = at(s0, sign * (HW - CW));
          /* What decides whether a cell is drawn as elongating is whether it IS longer than it
             started, not whether its share of the auxin beat a fixed number. The old cut-off at
             0.42 left the lit flank pale and arrowless while the same frame drew it 28% longer,
             and with a plate on the shaded side it silenced BOTH flanks of a shoot that had
             visibly grown — the key saying "this cell is elongating" against a drawing that
             showed none.
             Measured along the edge actually drawn, p1 to p2, because that is the length the
             reader can see. Reading (s1 - s0) instead measured the CENTRE line, which is the
             mean of the two flanks and so returns the same answer on both: the held-back flank
             was handed an arrow earned by the flank opposite it. */
          var drawn = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
          var grew = inZone && drawn > REST + 0.6;
          /* On the root the not-yet-elongating cell was so near white that the one box between
             the zone and the cap read as a gap in the drawing rather than as a cell. */
          var fill = !inZone ? (root ? '#F0E7D2' : '#C6E2AC')
                   : root ? (grew ? '#D3EAC8' : '#EADEBE')
                          : (grew ? '#A8D98C' : '#D9E9CC');
          out += '<path d="M' + f1(p1) + ' L' + f1(p2) + ' L' + f1(p3) + ' L' + f1(p4) + ' Z" fill="' + fill +
                 '" stroke="' + (root ? '#9A8459' : '#2C6E36') + '" stroke-width="1.3"/>';
          /* the divider between cells fades as the cell stretches: a stretched cell is longer,
             so its neighbours are further apart */
          /* the arrow says "this cell is elongating"; its length says by how much */
          if (grew) {
            var am = Math.min(5.5, (s1 - s0) * 0.16);
            out += dblArrow(at(s0 + am, sign * (HW - CW / 2)), at(s1 - am, sign * (HW - CW / 2)), root ? '#6B5A33' : '#1F5A31');
          }
        }
        return out;
      }
      s += chain(1) + chain(-1);

      /* Where the radicle passes under the seed coat it is in the seed's shadow, and without
         that the coat's edge just cut cleanly across a flat ribbon. The band is the body's own
         shape over the same stretch, so it needs no clipping and cannot spill. */
      if (root) {
        s += '<path d="M' + f1(at(0, -HW)) + ' L' + f1(at(52, -HW)) + ' L' + f1(at(52, HW)) + ' L' + f1(at(0, HW)) +
             ' Z" fill="url(#axUnder)"/>';
      }

      /* ROOT HAIRS. They are what tells you at a glance that this is a root and not a pale
         shoot, and WHERE they are is itself the lesson the root station teaches: a hair is an
         outgrowth of an epidermal cell that has finished elongating, so they cover the mature
         zone BEHIND the elongation zone and stop dead before it. None on the cap, none on the
         elongating cells — which is also why the tip can be pushed through soil at all.
         Drawn in the organ's own frame, so they stay seated on the flank however it bends, and
         bounded by ZONE0 rather than by a number, so the growing zone never overruns them. */
      if (root) {
        var hS0 = 48, hS1 = g.ZONE0 - 9;              /* clear of the seed; short of the zone */
        if (hS1 - hS0 > 16) {
          var hN = Math.max(4, Math.round((hS1 - hS0) / 2.1));
          for (var hf = 0; hf < 2; hf++) {
            var hSg = hf ? 1 : -1;
            for (var hi = 0; hi <= hN; hi++) {
              /* a half-step stagger between the flanks, so the two rows do not read as rungs */
              var ht = (hi + hf * 0.5) / hN;
              if (ht > 1) continue;
              var hs = hS0 + (hS1 - hS0) * ht;
              var hj = frac(hi * 0.7548776662 + hf * 0.31), hk = frac(hi * 0.5698402910 + hf * 0.67);
              /* The band is graded, not a rectangle of bristles: the youngest hairs, nearest the
                 elongation zone, are barely out; they are at their longest a third of the way
                 back; and the oldest, nearest the seed, are shorter again, because root hairs
                 live a few days and the oldest are being shed. */
              var hL = (4 + 16 * Math.pow(Math.sin(Math.PI * (0.26 + 0.64 * ht)), 1.25)) * (0.62 + 0.72 * hj);
              /* Every hair the same length and the same lean is a comb, not a root; every hair
                 leaning its own way is straw. They stand out from the flank, most of them tipped
                 a little back towards the seed, and each keeps its own lean. */
              /* A hair is a single epidermal cell drawn out into a fine thread, so it is thin,
                 it is not straight, and it does not point the same way as its neighbour. Drawn
                 as one quadratic they came out as stiff bristles; a cubic with the two controls
                 pulled different ways gives each one a slight S, which is what a thread lying
                 among soil grains does. */
              var hSw = -0.10 + 0.62 * hk;                /* how far back it leans, in hair-lengths */
              var hP0 = at(hs, hSg * (HW - 1.2));
              var hC1 = at(hs + hL * 0.10, hSg * (HW + hL * 0.34));
              var hC2 = at(hs - hL * (hSw * 0.75), hSg * (HW + hL * 0.72));
              var hP1 = at(hs - hL * hSw, hSg * (HW + hL));
              s += '<path d="M' + f1(hP0) + ' C' + f1(hC1) + ' ' + f1(hC2) + ' ' + f1(hP1) + '" fill="none" stroke="#B09164" stroke-width="' +
                   (0.7 + 0.4 * hj).toFixed(2) + '" stroke-linecap="round" opacity="' + (0.6 + 0.34 * hj).toFixed(2) + '"/>';
            }
          }
        }
      }

      /* the tip: the part that makes the auxin and reads the light, drawn as its own region
         because "the shoot" bending is never the answer — it is the TIP that detects */
      if (!root && S.top === 'intact') {
        var td = 'M' + f1(at(g.TIP, HW));
        for (var i6 = 1; i6 <= 4; i6++) td += ' L' + f1(at(g.TIP + (g.LEN - g.TIP) * i6 / 4, HW));
        var pT = at(g.LEN, 0), phT = pT[2];
        td += ' Q' + (pT[0] + Math.sin(phT) * HW * 0.95).toFixed(1) + ' ' + (pT[1] - Math.cos(phT) * HW * 0.95).toFixed(1) + ' ' + f1(at(g.LEN, -HW));
        for (var i7 = 3; i7 >= 0; i7--) td += ' L' + f1(at(g.TIP + (g.LEN - g.TIP) * i7 / 4, -HW));
        td += ' Z';
        s += '<path d="' + td + '" fill="#2F7D46" opacity=".55"/>';
        s += '<path d="M' + f1(at(g.TIP, HW)) + ' L' + f1(at(g.TIP, -HW)) + '" stroke="#1F5A31" stroke-width="1.8" stroke-dasharray="4 3"/>';
      }

      /* a detached tip, sitting back on the stump with something between it and the stump */
      if (putBack) {
        s += rider(bodyTop);
        s += '<rect x="' + (-HW) + '" y="-9" width="' + (HW * 2) + '" height="8" rx="2" fill="' +
             (S.layer === 'mica' ? '#B9BFC7' : '#F2E7C8') + '" stroke="' + (S.layer === 'mica' ? '#6C7681' : '#C9B77E') + '" stroke-width="1.5"/>';
        s += '<path d="M' + (tipOff - HW) + ' -9 v-26 q0 -16 ' + HW + ' -16 q' + HW + ' 0 ' + HW + ' 16 v26 Z" fill="#2F7D46" opacity=".72" stroke="#1F5A31" stroke-width="1.6"/>';
        s += '</g>';
        var tA = at(bodyTop + 30, tipOff), tB = at(bodyTop + 5, labU);
        s += ruled(tA[0], tA[1], 0, 0, tipOff ? 'the cut tip, replaced off-centre' : 'the cut tip, replaced on the stump');
        s += ruled(tB[0], tB[1], 0, 0, S.layer === 'mica' ? 'mica: nothing crosses' : 'gelatin: auxin crosses');
      }

      /* an agar block on a decapitated stump */
      if (!root && S.top === 'cut' && S.block !== 'none') {
        var bl = S.block.slice(-1) === 'L', hasA = S.block.indexOf('auxin') === 0;
        var bx0 = bl ? -HW : 0;
        s += rider(bodyTop);
        s += '<rect x="' + bx0 + '" y="-16" width="' + HW + '" height="16" rx="2" fill="' + (hasA ? '#F6DFAE' : '#EFEFE6') + '" stroke="' + (hasA ? '#C2921F' : '#B8B8AC') + '" stroke-width="1.6"/>';
        if (hasA) for (var q2 = 0; q2 < 4; q2++)
          s += '<circle cx="' + (bx0 + 6 + (q2 % 2) * 12) + '" cy="' + (-11 + Math.floor(q2 / 2) * 7) + '" r="2.6" fill="#F5A623" stroke="#B9761A" stroke-width=".8"/>';
        s += '</g>';
        var aA = at(bodyTop + 16, bx0 + HW / 2);
        s += ruled(aA[0], aA[1], 0, 0, hasA ? 'agar block soaked in auxin' : 'plain agar block (the control)');
      }

      /* Caps, collars and the plate are solid things wrapped round the outside of the organ,
         so they are collected here and laid down AFTER the auxin. Drawn in place, the grains
         inside a capped tip and the queue held up against the plate were painted over the top
         of them, and an opaque cap you could see the auxin through says the opposite of what
         an opaque cap is for. */
      var sOver = '';

      /* caps and collars */
      if (!root && S.top !== 'cut' && S.cover !== 'none') {
        if (S.cover === 'collar') {
          /* Darwin's control only proves anything if the collar covers the WHOLE of the region
             that is going to bend. A short band over the top of the zone left most of the
             elongating cells outside it, so a reader could answer "the light still reached the
             cells that grew" — which is the objection the experiment exists to close. It now
             runs from below the zone to just under the tip, and it is swept along the organ
             rather than drawn as one straight rectangle, which at this length would lift off a
             bending shoot. Kept translucent on purpose: it is opaque to LIGHT, and the point is
             that you can still watch the auxin and the elongation going on underneath it. */
          var cLo = Math.max(5, g.ZONE0 - 9), cHi = (putBack ? bodyTop : g.TIP) - 3;
          var cU = HW + 5, cK = 9, cd = 'M' + f1(at(cLo, cU)), ci;
          for (ci = 1; ci <= cK; ci++) cd += ' L' + f1(at(cLo + (cHi - cLo) * ci / cK, cU));
          cd += ' L' + f1(at(cHi, -cU));
          for (ci = cK - 1; ci >= 0; ci--) cd += ' L' + f1(at(cLo + (cHi - cLo) * ci / cK, -cU));
          sOver += '<path d="' + cd + ' Z" fill="#3A3A3A" opacity=".4" stroke="#242424" stroke-width="1.8" stroke-linejoin="round"/>';
          var cA = at(cHi - 12, labU < 0 ? -cU : cU);
          sOver += ruled(cA[0], cA[1], 0, 0, 'opaque collar over the whole growing zone; the tip is still bare');
        } else {
          /* The cap goes over whatever tip is up there: the organ's own apex, or the cut tip
             sitting on the stump — and it is deep enough to cover that tip and no deeper. On an
             intact shoot that is the whole shaded tip region plus a little of the stem below it;
             on a tip put back it stops flush with the joint, so the gelatin or the mica under it
             stays in plain sight. Built from the shoot's own apex at a fixed depth, it hung in
             the air beside a shifted tip and left the tip it was meant to blind uncovered. */
          var kS = putBack ? tipApex : g.LEN, kU = putBack ? tipOff : 0;
          var kD = putBack ? 42 : (g.LEN - g.TIP) + 5;
          sOver += rider(kS) + '<path d="M' + (kU - HW - 3) + ' ' + kD + ' v-' + kD + ' q0 -20 ' + (HW + 3) + ' -20 q' + (HW + 3) + ' 0 ' + (HW + 3) + ' 20 v' + kD + ' Z" fill="' +
               (S.cover === 'opaque' ? '#3A3A3A' : '#BFD8E8') + '" opacity="' + (S.cover === 'opaque' ? '.9' : '.55') + '" stroke="' + (S.cover === 'opaque' ? '#222' : '#7FA8C4') + '" stroke-width="1.6"/></g>';
          var kA = at(kS + 8, kU + (labU < 0 ? -(HW + 3) : HW + 3));   /* on the cap's crown, clear of the tip's own leader */
          sOver += ruled(kA[0], kA[1], 0, 0, S.cover === 'opaque' ? 'opaque cap: no light reaches the tip'
            : M.lit ? 'clear cap: light still reaches the tip' : 'clear cap: it transmits light');
        }
      }

      /* the root cap and its statoliths — the detector, and the thing that does the detecting */
      if (root) {
        if (S.cap === 'intact') {
          /* A root cap is blunt. A quadratic stretched far enough to cover the body's own tip
             came to a point instead, so it is a cubic: two controls out beyond the apex hold the
             curve wide, and the cap covers the root end without turning into a wedge. */
          /* It also has to be WIDER than the root, not narrower. Sprung straight from the flank
             at the junction, the curve fell inside the body at once and the root's own outline
             and domed end stuck out around it in a kite of stray lines. A cap is a thimble: it
             runs parallel to the flank, a whisker proud of it, and only then turns over the end. */
          /* The shoulder sits a little BEHIND g.TIP and the flanks are drawn in to meet the
             root's own width there. Squared off exactly at g.TIP and a full 1.6 proud all the
             way, the cap ended in a butt joint with a sliver of bare body showing on each
             flank between the last cell box and the brown, and it read as a thumb pushed onto
             the end rather than as a sheath over it. */
          var cHW = HW + 1.2, cSh = g.LEN - 16, cSh0 = g.TIP - 5;
          var c1 = at(g.LEN + 30, cHW * 0.9), c2 = at(g.LEN + 30, -cHW * 0.9);
          s += '<path d="M' + f1(at(cSh0, HW - 0.5)) + ' L' + f1(at(cSh0 + 9, cHW)) + ' L' + f1(at(cSh, cHW)) +
               ' C' + f1(c1) + ' ' + f1(c2) + ' ' + f1(at(cSh, -cHW)) +
               ' L' + f1(at(cSh0 + 9, -cHW)) + ' L' + f1(at(cSh0, -(HW - 0.5))) +
               ' Z" fill="#BFA478" stroke="#8A7346" stroke-width="1.8" stroke-linejoin="round"/>';
          /* the shoulder where the cap ends and the root proper begins, and one arc inside it:
             a cap is layers of cells that slough off as the tip is pushed through the soil */
          s += '<path d="M' + f1(at(cSh0, HW - 0.5)) + ' L' + f1(at(cSh0, -(HW - 0.5))) + '" stroke="#8A7346" stroke-width="1.4" opacity=".5"/>';
          s += '<path d="M' + f1(at(g.TIP + 6, cHW * 0.96)) + ' C' + f1(at(g.LEN + 18, cHW * 0.72)) + ' ' + f1(at(g.LEN + 18, -cHW * 0.72)) +
               ' ' + f1(at(g.TIP + 6, -cHW * 0.96)) + '" fill="none" stroke="#9C8455" stroke-width="1.2" opacity=".5"/>';
          for (var q3 = 0; q3 < 7; q3++) {
            var sss = g.TIP + 7 + (q3 % 4) * 8 + Math.floor(q3 / 4) * 4;
            /* They must finish on the LOWER side — that is the whole observation. A fixed offset
               could not carry the grain that starts highest past the axis, so two of the seven
               settled above the centre line and the cap appeared to detect nothing. */
            var uFrom = -HW * 0.55 + (q3 % 4) * HW * 0.34;
            /* Landed in one narrow band they piled into a single blob and the cap looked like it
               held two grains, not seven. They settle ALONG the floor of the cap, spread down it
               and stacked two deep, which is what a heap of sunk grains looks like. */
            var uTo = HW * (0.86 - 0.3 * Math.floor(q3 / 4));
            var ps = at(sss, uFrom + (uTo - uFrom) * detect);
            s += '<circle cx="' + ps[0].toFixed(1) + '" cy="' + ps[1].toFixed(1) + '" r="3" fill="#6B5A33" opacity=".9"/>';
          }
          s += ruled(at(g.LEN - 12, 0)[0], at(g.LEN - 12, 0)[1], 396, 300, 'root cap: starch grains sink to the lower side', true);
        } else {
          /* Dashing the body's own square end put a second 2 px brown line on top of the first
             and the reader saw an ordinary blunt root, 40 px shorter than the intact one — the
             comparison came out as a difference in SIZE. The outline of what was taken off is
             the clearest way to say it was taken off, and it keeps the two states the same
             length so the comparison is about the cap. */
          var k1 = at(g.LEN + 30, (HW + 1.2) * 0.9), k2 = at(g.LEN + 30, -(HW + 1.2) * 0.9);
          s += '<path d="M' + f1(at(g.TIP, HW)) + ' L' + f1(at(g.LEN - 16, HW + 1.2)) + ' C' + f1(k1) + ' ' + f1(k2) +
               ' ' + f1(at(g.LEN - 16, -(HW + 1.2))) + ' L' + f1(at(g.TIP, -HW)) +
               '" fill="none" stroke="#8A7346" stroke-width="1.6" stroke-dasharray="4 3" opacity=".45"/>';
          s += '<path d="M' + f1(at(g.TIP, HW)) + ' L' + f1(at(g.TIP, -HW)) + '" stroke="#8A7346" stroke-width="2.2"/>';
          s += ruled(at(g.TIP, 0)[0], at(g.TIP, 0)[1], 396, 300, 'root cap cut off: the main gravity detector is gone', true);
        }
      }

      /* The concentration, as depth of colour. Twenty-six dots in a narrow lumen cannot show a
         two-to-one difference on their own — the eye reads two sparse clouds as one. A wash down
         each flank, as deep as that flank's share, says at a glance where the auxin is. */
      if (M.made > 0 && down > 0.02) {
        [[-1, M.dL], [1, M.dR]].forEach(function (fk) {
          var sg = fk[0], share = fk[1] / (M.made || 1);
          if (share <= 0.02) return;
          var lo = g.ZONE0 - 6, hi = Math.min(bodyTop, g.ZONE1 + 10), a = [], i2;
          for (i2 = 0; i2 <= 8; i2++) a.push(at(lo + (hi - lo) * i2 / 8, sg * (HW - CW + 1)));
          for (i2 = 8; i2 >= 0; i2--) a.push(at(lo + (hi - lo) * i2 / 8, sg * 1.5));
          s += '<path d="M' + a.map(f1).join(' L') + ' Z" fill="#F5A623" opacity="' +
               (share * 0.30 * down).toFixed(3) + '"/>';
        });
      }

      /* the auxin. Made evenly across the tip, spread sideways only if the tip has read a
         one-sided stimulus, then carried down. Nothing is destroyed on the way: the count
         of grains never changes, only where they end up, which is the point Briggs settled. */
      if (M.made > 0) {
        /* Many small grains rather than a few large ones. Nine against seventeen is a count
           you have to make; twenty-six against fifty is a density you simply see. */
        var N = 130, nL = Math.round(N * M.fL);
        /* A concentration is a GRADIENT across the tissue, not two separate groups with a gap
           down the middle. Two bands read as two clumps, and they say something false: auxin is
           everywhere in the shoot, just denser on one side. So each grain's position across the
           organ is drawn from a density that leans towards the fuller flank — the inverse of a
           linear distribution, which for a two-to-one split means twice as many grains arriving
           at one edge as at the other, with every value in between filled. */
        /* lean on what ARRIVES (dL/dR), not on what left the tip (fL/fR): with a plate holding
           one flank back, the cloud in the zone is even, and the difference is the queue above
           the plate rather than a gradient below it. */
        var mk = M.made || 1, lean = M.thru === 0 ? 0 : (M.dR - M.dL) / mk;
        /* The real split is about two to one, and two to one is not a difference the eye reads
           across a narrow shoot — it looks like scatter. So the DRAWING is deliberately steeper
           than the biology: roughly nine to one, which is unmistakable. The sentences and the
           verdict still say two to one, which is the number a student writes; the widget's own
           note says the picture leans harder than that on purpose. */
        /* A straight-line density cannot lean far enough: even at its limit it only puts three
           quarters of the grains on one side, which still reads as scatter. A power curve can put
           nine tenths of them there while still filling the whole width, so there is no gap and
           no second group — just a cloud heavily piled to one side. */
        var want = 0.5 + 0.4 * Math.min(1, Math.abs(lean) / 0.34);          /* 0.5 even, 0.9 leaning */
        var kSign = lean < 0 ? -1 : 1;
        var kExp = Math.abs(lean) < 0.02 ? 1 : Math.log(0.5) / Math.log(1 - want);
        function across(u01) {
          var x = 2 * Math.pow(u01, kExp) - 1;
          return kSign * (x < -1 ? -1 : x > 1 ? 1 : x);
        }
        /* Auxin is made WHERE THE SOURCE IS, and the source is not always the organ's own tip:
           a replaced tip sits above the cut face, and an agar block sits on it. Starting every
           grain at the stump's own height put the auxin below the very thing that made it, and
           in the replaced-tip states it began life already inside the elongation zone. */
        var srcLo, srcHi, srcU = 0;
        if (putBack) { srcLo = bodyTop + 12; srcHi = bodyTop + 46; srcU = tipOff; }
        else if (S.organ === 'shoot' && S.top === 'cut') { srcLo = bodyTop - 14; srcHi = bodyTop - 2; }
        /* A ROOT DOES NOT MAKE THE AUXIN IT BENDS WITH, and the drawing used to say it did:
           every grain was born inside the root cap, which told the student the cap was the
           source. It is the detector and the relay. The auxin comes down from the shoot above,
           travels to the tip through the MIDDLE of the root, and is then carried BACK to the
           growing region through the outer layers — which is precisely how the cap gets to
           decide which flank receives more of it. So the root's grains are born just below the
           seed, run down the centre line to the tip, and only then fan out and come back. */
        else if (root) { srcLo = 4; srcHi = 40; }
        else { srcLo = g.TIP + 4; srcHi = g.LEN - 8; }     /* the tip region itself */
        /* Where the auxin turns round. With the cap on, that is inside the cap. With the cap
           CUT OFF it was still turning at g.TIP + 12 — twelve units past the cut face, in open
           soil, inside a cap that is not there. It now turns just inside the cut end, which is
           what is left of the apex to turn in. */
        var viaS = (root && S.cap === 'cut') ? Math.max(8, g.TIP - 14) : g.TIP + 12;
        for (var q = 0; q < N; q++) {
          /* The R2 sequence — the plastic number's two reciprocals — which is built to spread
             points evenly in TWO dimensions. The golden ratio paired with something else is not:
             it laid the grains along visible diagonal chains, which read as structure that is not
             there. */
          var a1 = frac(0.5 + q * 0.7548776662), b1 = frac(0.5 + q * 0.5698402910);
          /* spread THROUGH the source region, not along one line across it: born on a single
             height, twenty-six grains read as a bar rather than as auxin being made */
          var sTop = srcLo + frac(b1 * 1.7 + a1 * 0.5) * (srcHi - srcLo);
          /* A tip or a block set to one side makes its auxin on that side. Starting even and
             sliding across would show a redistribution that never happened. */
          /* A block on half a stump makes its auxin in that half; a tip put back makes it
             across the whole of ITSELF, which for a shifted tip is not the middle of the
             stump. Reading only M.offset, a shifted tip made half its auxin in the air
             beside it. */
          var uEven = putBack ? srcU + (a1 * 2 - 1) * HW * 0.5
            : root ? (a1 * 2 - 1) * HW * 0.24          /* down the middle: the stele, not the flanks */
            : M.offset !== 0 ? M.offset * HW * (0.18 + 0.34 * b1)
            : (a1 * 2 - 1) * HW * 0.54;
          /* A low-discrepancy pair packed this densely starts to look like a lattice, which reads
             as pattern rather than as scattered grains. A small fixed offset per grain breaks it
             without making anything jump between frames. Declared BEFORE it is used: read one
             line too early it was undefined on the first grain, which put that grain at NaN — and
             every grain after it silently borrowed its predecessor's offset. */
          var js = (frac(a1 * 43.7 + b1 * 17.3) - 0.5) * 5.5, ju = (frac(a1 * 11.9 + b1 * 31.1) - 0.5) * 3.4;
          var uSide = (M.thru === 0 ? srcU : 0) + across(b1) * HW * (M.thru === 0 ? 0.5 : 0.58) + ju;
          var sEnd = M.thru === 0 ? srcLo + a1 * (srcHi - srcLo)   /* nothing crosses: it stays in the tip */
                   : g.ZONE0 + 5 + a1 * (g.ZONE1 - g.ZONE0 - 10) + js;

          /* ONE continuous journey per grain, not three stages for all of them together. Staged,
             the whole cloud sat at the tip, then split into two groups, then slid down — which is
             where the robotic, stepping look came from, and it showed a separation happening in
             one place at one moment. Each grain now appears at its own moment and drifts sideways
             WHILE it travels down, so what you see is a stream leaving the tip and fanning to one
             side: the same biology, told as a flow. */
          var born = frac(a1 * 3.1 + b1 * 0.7) * 0.34;
          var age = clamp((p - born) / Math.max(0.2, 0.86 - born));
          if (age > 0) {
            var s2, u2;
            if (root) {
              /* two legs, because the journey has two: down the middle to the tip, then back up
                 the outside to the elongation zone. Drawn as one move it could only ever show
                 auxin appearing where it is used. */
              var lA = clamp(age / 0.46), lB = clamp((age - 0.46) / 0.54);
              var eA = lA * lA * (3 - 2 * lA);
              var eB = lB < 0.5 ? 2 * lB * lB : 1 - Math.pow(-2 * lB + 2, 2) / 2;
              s2 = lB <= 0 ? sTop + (viaS - sTop) * eA : viaS + (sEnd - viaS) * eB;
              /* The sideways move happens IN THE CAP and nowhere else: the columella cells at
                 the tip send more of it out to the lower side, and what leaves the cap then
                 travels back with the split already made (Ottenschlager et al. 2003 PNAS
                 100:2987; Swarup et al. 2005 Nat Cell Biol 7:1057). Fanning it out gradually
                 over the whole return showed the gradient forming all the way up the root,
                 which is a different claim and not the one the cap experiment tests. */
              var eU = clamp(lB * 3.2); eU = eU * eU * (3 - 2 * eU);
              u2 = uEven + (uSide - uEven) * eU;
              var pgR = at(Math.max(4, s2), u2);
              s += '<circle cx="' + pgR[0].toFixed(1) + '" cy="' + pgR[1].toFixed(1) + '" r="1.55" fill="#F0900E" opacity="' +
                   Math.min(1, age * 7).toFixed(2) + '"/>';
              continue;
            }
            var es = age < 0.5 ? 2 * age * age : 1 - Math.pow(-2 * age + 2, 2) / 2;   /* along the shoot */
            /* Which stimulus is pushing decides WHERE the sideways move happens. Light works on
               the tip — split the apex and the asymmetry disappears (Briggs, Tocher and Wilson
               1957), and the gradient made up there is carried down intact (Baskin, Briggs and
               Iino 1986) — so the fan finishes early, near the top. Gravity does not: the
               lateral movement runs along the organ (Iino 1995), so with the shoot lying down
               the fan opens the whole way down instead of at the tip. */
            var eu = clamp(age * (S.organ === 'shoot' && S.lay === 'side' ? 1 : 1.6));
            eu = eu * eu * (3 - 2 * eu);                                              /* across it */
            var s2 = sTop + (sEnd - sTop) * es;
            var u2 = uEven + (uSide - uEven) * eu;
            var pg = at(Math.max(4, s2), u2);
            var opa = Math.min(1, age * 7);
            s += '<circle cx="' + pg[0].toFixed(1) + '" cy="' + pg[1].toFixed(1) + '" r="1.55" fill="#F0900E" opacity="' + opa.toFixed(2) + '"/>';
          }
        }
      }

      s += sOver;                                  /* the apparatus, over the auxin it contains */

      /* the ruled labels for the parts that are always there */
      if (!root) {
        if (S.top === 'intact') {
          /* The tip makes the auxin and reads the LIGHT. It does not read gravity, and saying
             it did was the widget's worst claim: a stem senses which way is down all along its
             length, in a sheath of cells whose starch grains sink. Decapitated stem segments
             still bend to gravity as long as they keep the elongation zone (Fukaki, Fujisawa and
             Tasaka 1996), shoots without a normal endodermis lose gravitropism while their roots
             keep it (Fukaki et al. 1998), and in the very organ drawn here the lateral movement
             of auxin is at the tip for light but along the organ for gravity (Iino 1995).
             Beside a root cap that IS the detector, the old label taught a tidy false symmetry
             that a student would later have to unlearn. */
          var tipSays = 'shoot tip: makes the auxin' + (M.lit ? ', and detects the light' : '');
          var tp = at(S.cover === 'none' ? g.LEN - 16 : g.TIP + 8, labU);
          s += ruled(tp[0], tp[1], 0, 0, tipSays);
        }
        else {
          var sp = at(bodyTop - 12, labU);
          s += ruled(sp[0], sp[1], 0, 0, S.top === 'cut'
            ? 'the stump: no tip, so no auxin of its own'
            : S.layer === 'mica' ? 'the stump: the mica keeps the tip\'s auxin out'
            : 'the stump: the tip\'s auxin passes into it');
        }
        var pe = at((g.ZONE0 + g.ZONE1) / 2, labU);
        s += ruled(pe[0], pe[1], 0, 0, 'zone of elongation');
        if (S.lay === 'side' && M.made > 0) {          /* name the detector where it actually is */
          var pg2 = at(g.ZONE0 * 0.55, labU);
          s += ruled(pg2[0], pg2[1], 0, 0, 'the whole stem feels gravity, not just the tip');
        }
        if (S.lay === 'side') {
          s += '<rect x="0" y="0" width="' + g.BX + '" height="' + g.H + '" fill="#E4D9C3"/>';
          s += '<line x1="' + g.BX + '" y1="0" x2="' + g.BX + '" y2="' + g.H + '" stroke="#B79E74" stroke-width="2"/>';
          /* On a phone the window is cropped to x >= vx, and these words were centred on a strip
             of pot that is mostly outside it, so the label sat off the canvas in every sideways
             state. The short form fits the piece of pot that is actually showing. */
          var potX = narrow ? vx + (g.BX - vx) / 2 : g.BX / 2;
          s += '<text class="ax__s" x="' + potX + '" y="22" text-anchor="middle">' +
               (narrow ? 'the pot' : 'the pot, on its side') + '</text>';
          var gx = narrow ? vx + vw - 44 : 560;
          s += '<g opacity="' + (0.3 + 0.7 * detect).toFixed(2) + '"><line x1="' + gx + '" y1="300" x2="' + gx + '" y2="352" stroke="#7A7A7A" stroke-width="2.4"/>' +
               '<path d="M' + gx + ' 358 l-6 -10 h12 Z" fill="#7A7A7A"/><text class="ax__s" x="' + gx + '" y="290" text-anchor="middle">gravity</text></g>';
        } else {
          s += '<rect x="0" y="' + g.BY + '" width="' + g.W + '" height="' + (g.H - g.BY) + '" fill="#E4D9C3"/>';
          s += '<line x1="0" y1="' + g.BY + '" x2="' + g.W + '" y2="' + g.BY + '" stroke="#B79E74" stroke-width="2"/>';
        }
      } else {
        var pr = at((g.ZONE0 + g.ZONE1) / 2, labU);
        s += ruled(pr[0], pr[1], 0, 0, 'zone of elongation');
        /* named where they are, because where they are is the point: behind the growing tip */
        /* at the FAR end of the hair band, not its middle: anchored halfway along, the leader
           for the label that says "behind the tip, not on it" was drawn across the tip. */
        var phr = at(g.ZONE0 - 14, -(HW + 8));
        s += ruled(phr[0], phr[1], 0, 0, 'root hair cells: behind the tip, not on it');
        /* Correcting towards the vertical overshoots, and the tip is knocked aside by stones.
           Both are real, and together they are why a root in soil follows a wavy path. */
        if (grow > 0.85) {
          /* The path has to leave the tip pointing where the tip points, and start beyond the cap
             rather than inside it. Built in screen coordinates with a fixed downward step it left
             the root at 26 degrees off its own heading, out of the middle of the cap. */
          var e0 = at(g.LEN, 0), ph0 = e0[2], DOWN = Math.PI;
          var off0 = HW * 1.05;               /* ON the cap's own crown: a track leaves the tip, it does not float near it */
          var cx = e0[0] + Math.sin(ph0) * off0, cy = e0[1] - Math.cos(ph0) * off0;
          var pts = [[cx, cy]];
          /* It goes on turning towards the vertical, which is what a correcting root does — and
             it keeps the path in the empty soil below rather than running it out to the right
             through the words. */
          for (var wv = 1; wv <= 22; wv++) {
            /* The turn towards the vertical PASSES it and comes back, damping — which is what
               "it overshoots and corrects" means. Before, the heading turned monotonically and
               was clamped at the vertical, so nothing overshot anything; the waving was a plain
               sideways displacement laid on a straight line, and the words described a picture
               that was not there. One mechanism, drawn once. */
            /* With no cap there is nothing to detect which way is down, so there is nothing to
               correct towards: the root simply carries on the way it was pointing. Drawing the
               path only when the cap is ON left the one state where a straight path IS the
               result with no path at all — and a straight line beside a waving one is the
               clearest way to show what the cap was doing. */
            var ph = M.sees
              ? ph0 + (DOWN - ph0) * Math.min(1, wv / 22 * 2.2) + 0.5 * Math.exp(-wv / 14) * Math.sin(wv / 2.3)
              : ph0;
            cx += Math.sin(ph) * 5; cy -= Math.cos(ph) * 5;
            pts.push([cx, cy]);
          }
          s += '<path d="M' + pts.map(f1).join(' L') + '" fill="none" stroke="#9A8459" stroke-width="2.4" stroke-dasharray="5 4" opacity=".65"/>';
          var wLab = pts[narrow ? 8 : 4];    /* early, on the LEFT of the path: anchored at 13 the
                                                dot landed on the words themselves and the leader
                                                ran backwards to reach them */
          s += ruled(wLab[0], wLab[1], 0, 0, M.sees ? 'it overshoots and corrects, so the path waves'
            : 'no detector, so no correction: it carries straight on');
        }
      }

      /* NOW the labels are known, so the band they need can be measured and the box opened to
         hold it. Measured before they were collected it was always zero, and the words landed on
         the drawing they were describing. */
      var band = narrow ? pinBand(vw) : 0;
      /* The narration used to be repeated INSIDE the drawing on a phone, because the strip
         below it replaced itself line by line and a reader looking at the drawing missed it.
         The account is now a list that keeps every line, so there is nothing to miss and no
         reason to say it twice. The drawing gets its full height back. */
      var head = '<svg viewBox="' + vx + ' ' + (-band) + ' ' + vw + ' ' + (g.H + band) +
                 '" role="img" aria-label="' + verdictPlain(M) + '">' +
                 '<rect x="' + (vx - 4) + '" y="' + (-band - 4) + '" width="' + (vw + 8) +
                 '" height="' + (g.H + band + 8) + '" fill="' + bg + '"/>';
      stage.innerHTML = head + s + (narrow ? pinLabels(g, vx, vw, band) : placeLabels(g, labRight)) + '</svg>';
    }

    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function frac(v) { return v - Math.floor(v); }

    /* A double-headed arrow lying along a cell, drawn only inside cells that are actually
       elongating. It is the elongation itself made visible: each arrow is as long as the cell
       it sits in, so the flank that stretched more carries visibly longer arrows than the one
       that did not. A label can only assert that; this shows it. */
    function dblArrow(pA, pB, col) {
      var dx = pB[0] - pA[0], dy = pB[1] - pA[1], L = Math.hypot(dx, dy) || 1;
      if (L < 11) return '';
      var ux = dx / L, uy = dy / L, hd = Math.min(4.4, L * 0.26);
      var o = '<line x1="' + pA[0].toFixed(1) + '" y1="' + pA[1].toFixed(1) +
              '" x2="' + pB[0].toFixed(1) + '" y2="' + pB[1].toFixed(1) +
              '" stroke="' + col + '" stroke-width="1.5" stroke-linecap="round"/>';
      [[pA, 1], [pB, -1]].forEach(function (e) {
        var q = e[0], sg = e[1];
        var bx = q[0] + ux * hd * sg, by = q[1] + uy * hd * sg;
        var nx = -uy * hd * 0.62, ny = ux * hd * 0.62;
        o += '<path d="M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' L' + (bx + nx).toFixed(1) + ' ' + (by + ny).toFixed(1) +
             ' M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' L' + (bx - nx).toFixed(1) + ' ' + (by - ny).toFixed(1) +
             '" stroke="' + col + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
      });
      return o;
    }

    /* Reveal a line of markup a character at a time without ever showing a half-written tag:
       the markup is parsed first, its text nodes are emptied, and the characters are handed
       back in order. Typing the raw string instead would put "<b" on the screen. */
    function typer(el, html) {
      el.innerHTML = html;
      var nodes = [], total = 0;
      (function walk(node) {
        for (var i = 0; i < node.childNodes.length; i++) {
          var c = node.childNodes[i];
          if (c.nodeType === 3) { nodes.push({ n: c, s: c.data }); total += c.data.length; c.data = ''; }
          else walk(c);
        }
      })(el);
      return { total: total, show: function (k) {
        var left = k;
        for (var i = 0; i < nodes.length; i++) {
          var s = nodes[i].s, want;
          if (left <= 0) want = '';
          else if (left >= s.length) { want = s; left -= s.length; }
          else { want = s.slice(0, left); left = 0; }
          if (nodes[i].n.data !== want) nodes[i].n.data = want;
        }
      } };
    }

    /* ----- what the student is told, built from the model and not from a table ----- */
    var STEPS = [
      [0.00, function (M) { return S.organ === 'root'
        ? 'Auxin comes down from the shoot above, through the middle of the root.'
        : M.made <= 0 ? (S.block.indexOf('plain') === 0 ? 'There is no auxin here to move: plain agar carries none.'
                                                         : 'There is no auxin here to move: the tip that made it has been cut off.')
        : S.top === 'cut' ? 'Auxin diffuses from the block into the side of the stump beneath it.'
        : S.top !== 'intact' ? 'Auxin is made in the cut tip, now replaced on the stump.'
        : 'Auxin is made in the shoot tip — in the light or in the dark.'; }],
      [0.18, function (M) { return S.organ === 'root'
        ? (M.sees ? 'Heavy starch grains sink inside the cap cells. That is how the root detects gravity.'
                  : 'With the cap removed, almost no cells with sinking starch grains remain.')
        : S.lay === 'side'
          ? (M.made === 0 ? 'Lying down, gravity acts on it, and the stem can still detect the direction of gravity.'
             : M.lit ? 'Lying down and lit from above: gravity and light act in the same direction, so this run cannot separate them.'
             : S.light === 'dark' ? 'Lying down, in the dark. Gravity is the only stimulus.'
             : 'The opaque cap keeps light off the tip, so gravity is the only stimulus.')
        : (M.offset !== 0 && S.top.indexOf('shift') === 0 ? 'The tip has been replaced off-centre on the cut surface.'
           : M.sees ? 'The tip detects light coming from one side.'
                  : (S.cover === 'opaque' ? 'The opaque cap blocks the light, so the tip detects nothing.'
                     : S.light === 'dark' ? 'In darkness there is no stimulus to detect.'
                     : S.light === 'top' ? 'Light from straight above favours no side of the tip.'
                     : 'No one-sided stimulus is detected.')); }],
      /* A state where nothing is moving does not need three separate sentences saying so.
         Both of these stand down when there is no auxin, and the first and last beats carry it. */
      [0.36, function (M) { return M.made === 0 ? ''
        : S.organ === 'root' ? (M.sees ? 'Those cells actively transport auxin out of their LOWER wall. Auxin does not sink; it is moved.'
                                       : 'It turns back at the cut surface, with neither side favoured.')
        : M.thru === 0 ? 'It accumulates in the tip: the mica blocks its path.'
        : M.offset !== 0 ? 'Auxin can only enter the part of the stump the tip is in contact with.'
        : M.sees ? (S.lay === 'side' ? 'Starch grains sink in a sheath of cells all along the stem, and auxin is pushed to the LOWER flank.'
                    : 'Auxin is carried across to the shaded side. None is destroyed.')
        : 'The auxin stays evenly spread.'; }],
      [0.58, function (M) { return M.made === 0 ? ''
        : S.organ === 'root' ? 'It travels back from the tip to the zone of elongation.'
        : M.thru === 0 ? 'The mica is impermeable, so none of it reaches the stump.'
        : 'The auxin travels down to the zone of elongation.'; }],
      /* This beat says WHY, and stops there. The result — which way it goes, and what that is
         called — is the line that follows it, in bold. Saying the outcome here as well meant
         every run ended by telling the reader the same thing twice over. */
      [0.78, function (M) {
        var diff = Math.abs(M.gL - M.gR) > 0.04;
        if (M.made === 0 && S.organ === 'shoot') return 'With no auxin, no cell elongates.';
        if (M.thru === 0) return 'Without auxin, none of the cells below can elongate.';
        if (!diff) return '';                      /* the result line carries this one on its own */
        if (S.organ === 'root') return 'More auxin below. In a root a high concentration INHIBITS cell elongation, so the lower cells elongate less than the upper ones.';
        if (S.lay === 'side') return 'More auxin below. In a shoot a high concentration STIMULATES cell elongation, so the lower cells elongate more than the upper ones.';
        return 'The ' + (M.dL > M.dR ? 'left' : 'right') + ' side has more auxin, so those cells elongate more, and that flank is now longer than the other.'; }]
    ];

    function verdictPlain(M) {
      var diff = Math.abs(M.gL - M.gR) > 0.04;
      if (S.organ === 'root') return diff ? 'A root bending downwards' : 'A root growing straight';
      if (M.made === 0) return 'A shoot that is not growing';
      if (M.thru === 0) return 'A cut shoot that is not growing, its auxin held in the tip above the mica';
      if (S.lay === 'side') return diff ? 'A shoot lying on its side, turning upwards' : 'A shoot lying on its side, growing straight on';
      return diff ? 'A shoot bending to the ' + (M.gL > M.gR ? 'right' : 'left') : 'A shoot growing straight up';
    }

    function paintKey(M) {
      var it = [], hasAuxin = !M || M.made > 0;
      var hasArrows = !M || (M.made > 0 && (M.gL > 0.02 || M.gR > 0.02));
      function sw(inner) { return '<svg class="ax__sw" viewBox="0 0 16 16" aria-hidden="true">' + inner + '</svg>'; }
      if (hasAuxin) it.push([sw('<circle cx="8" cy="8" r="5" fill="#F5A623" stroke="#B9761A" stroke-width="1.4"/><circle cx="6.4" cy="6.4" r="1.7" fill="#FFE7B5"/>'), 'auxin']);
      it.push([sw('<rect x="2" y="3" width="12" height="10" rx="1.5" fill="' + (S.organ === 'root' ? '#E9DCC0' : '#C6E2AC') + '" stroke="' + (S.organ === 'root' ? '#9A8459' : '#2C6E36') + '" stroke-width="1.6"/>'), 'one cell']);
      if (hasArrows) it.push([sw('<g stroke="' + (S.organ === 'root' ? '#6B5A33' : '#1F5A31') + '" stroke-width="1.6" fill="none" stroke-linecap="round">' +
                  '<line x1="3" y1="8" x2="13" y2="8"/><path d="M3 8 L6 5 M3 8 L6 11 M13 8 L10 5 M13 8 L10 11"/></g>'),
               'this cell is elongating — the longer the arrow, the more it has stretched']);
      if (S.organ === 'root' && S.cap === 'intact')
        it.push([sw('<circle cx="8" cy="8" r="4.4" fill="#6B5A33"/>'), 'starch grain (statolith)']);
      if (S.organ === 'root')
        it.push([sw('<path d="M3 14 C7 8 9 8 13 2" fill="none" stroke="#9A8459" stroke-width="2.2" stroke-dasharray="4 3"/>'), 'dashed line: the path it takes through the soil']);
      if (S.organ === 'shoot' && S.top !== 'intact' && S.top !== 'cut')
        it.push([sw('<rect x="1.5" y="5.5" width="13" height="5.5" rx="1.2" fill="' + (S.layer === 'mica' ? '#B9BFC7' : '#F2E7C8') + '" stroke="' + (S.layer === 'mica' ? '#6C7681' : '#C9B77E') + '" stroke-width="1.4"/>'), S.layer === 'mica' ? 'mica layer' : 'gelatin — auxin crosses it']);
      if (S.organ === 'shoot' && S.top === 'cut' && S.block !== 'none')
        it.push([sw('<rect x="1.5" y="3" width="13" height="10" rx="1.2" fill="' + (S.block.indexOf('auxin') === 0 ? '#F6DFAE' : '#EFEFE6') + '" stroke="' + (S.block.indexOf('auxin') === 0 ? '#C2921F' : '#B8B8AC') + '" stroke-width="1.4"/>'), S.block.indexOf('auxin') === 0 ? 'agar block with auxin' : 'plain agar block']);
      key.innerHTML = it.map(function (x) { return '<span class="ax__keyi">' + x[0] + x[1] + '</span>'; }).join('');
    }

    /* The run has already narrated what happened, line by line, so this adds only the two
       things it cannot: the result stated as a result, and the sentences a student has to be
       able to write down. Everything here used to repeat a step almost word for word. */
    function closing(M) {
      var diff = Math.abs(M.gL - M.gR) > 0.04, pts = [];
      /* The result is written as a CLAUSE, not a sentence, because it is not announced
         separately: it finishes the last line of the account, in bold, in the same size as
         everything else. A bigger line of its own underneath said again, one beat later, what
         the drawing had just shown — and the account had to stop for it. */
      var tail = S.organ === 'root'
        ? (diff ? 'and the root bends downwards. It is positively gravitropic'
                : 'and both sides get the same, so the root grows straight')
        : M.made === 0 ? 'so the shoot does not grow and does not bend'
        : M.thru === 0 ? 'and the stump neither grows nor bends'
        : S.lay === 'side'
          ? (diff && M.bend < 0 ? 'and the shoot turns upwards. This is negative gravitropism'
             : diff ? 'so the shoot curves downwards'
             : 'and both flanks get the same, so it stays lying where it was put')
        : diff ? 'so the shoot bends ' + (M.gL > M.gR ? 'to the right' : 'to the left') +
                 (M.sees && M.offset === 0 ? ', towards the light' : '')
               : 'and both sides get the same, so the shoot grows straight';

      if (S.organ === 'root') {
        if (M.sees) {
          pts.push('In a <b>root</b> a high concentration of auxin <b>inhibits</b> cell elongation, the opposite of its effect in a shoot. That is the sentence to learn.');
          pts.push('A real root overshoots the vertical and corrects, and stones deflect the tip. That is why its path waves.');
        } else {
          pts.push('The cap is the <b>detector</b>, not the source. Auxin still arrives and the root still grows; it can no longer detect the direction of gravity.');
        }
      } else if (S.lay === 'side' && M.made > 0) {
        /* Nothing here when the tip is capped: the second beat has already said that the cap
           leaves gravity as the only stimulus, in very nearly the same words. */
        if (M.lit) pts.push('Run it again in darkness: only gravity is left, and the result then means something.');
        else if (S.light === 'dark') pts.push('In darkness there is no light to confuse the result, so the upward growth can only be a response to gravity.');
      } else if (S.lay === 'side') {
        pts.push('What is missing is the <b>auxin</b>, not the ability to detect gravity. Supply auxin lower down and the shoot responds to gravity again.');
      } else if (M.made === 0) {
        pts.push(S.top === 'cut' && S.block.indexOf('plain') === 0
          ? 'Same agar, same position, no response. That is the control: it is the <b>auxin</b> in the block that matters, not the block.'
          : 'The tip was the <b>source</b>. After a few hours the stump begins to produce its own auxin and growth resumes.');
      } else if (M.thru === 0) {
        pts.push('The tip is still <b>producing</b> auxin: cutting a shoot does not stop the tip working. Replace the mica with gelatin and the same shoot bends.');
      } else {
        /* Paal's run was in the DARK, and every account of it says so in the same breath as the
           result: the point was that with no light at all the shoot still bent. Nobody appears to
           have published the lit version, and the widget was quietly presenting the model's
           answer to it as though somebody had. Say which is which. */
        if (M.offset !== 0 && S.top.indexOf('shift') === 0)
          pts.push(S.light === 'dark'
            ? 'Paál worked in <b>darkness</b>, so the position of the tip was the only thing that could act.'
            : 'Here it is the <b>position</b> of the tip that determines where the auxin goes, not the direction of the light.');
        if (S.cover === 'collar')
          pts.push('The collar covers the stem but not the tip. The tip is the detector, so the response still occurs.');
      }
      /* Four bullets after a five-line narration is a wall. The ones pushed first are the ones
         most particular to this arrangement, so the tail is what goes. */
      return { tail: tail, pts: pts.slice(0, 2), who: M.who };
    }

    /* The whole account as a list of moments: the five narration beats at their own points in
       the run, then the result, then the sentences to write down, one after the other once the
       drawing has stopped moving. */
    function script(M) {
      var b = [], i;
      for (i = 0; i < STEPS.length; i++) {
        var txt = STEPS[i][1](M);
        if (txt) b.push({ at: STEPS[i][0], text: txt, kind: 'step' });
      }
      var c = closing(M);
      /* onto the end of the last thing said, not underneath it */
      if (b.length) {
        var last = b[b.length - 1];
        last.text = last.text.replace(/[.!]$/, '') + ' — <b>' + c.tail + '</b>.';
        last.kind = 'end';
      } else {
        b.push({ at: 1, text: c.tail.charAt(0).toUpperCase() + c.tail.slice(1) + '.', kind: 'end' });
      }
      for (i = 0; i < c.pts.length; i++) b.push({ at: 1, text: c.pts[i], kind: 'pt' });
      if (c.who) b.push({ at: 1, text: 'This is the arrangement used by <b>' + c.who + '</b>.', kind: 'who' });
      return b;
    }

    function run() {
      var M = model();
      if (S.t) { clearInterval(S.t); S.t = null; }
      paintKey(M);
      logEl.innerHTML = '';
      var beats = script(M);
      var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function addLine(beat) {
        var prev = logEl.lastChild;
        if (prev) prev.className = prev.className.replace(' is-now', '');
        var li = h('li', 'ax__logi is-' + beat.kind + ' is-now');
        logEl.appendChild(li);
        return typer(li, beat.text);
      }

      if (still) {
        S.p = 1; draw(M, 1);
        beats.forEach(function (bt) { addLine(bt).show(1e9); });
        return;
      }

      /* Five sentences in 4.6 seconds is under a second each — unreadable, and most of the
         class is reading in their second language. Nearly ten seconds gives about two seconds a
         line; and now that the lines stay on the page, nobody has to keep up at all. */
      var t0 = Date.now(), MS = 9600, next = 0, cur = null, curAt = 0, curDone = 0;
      var CPS = 48, TYPE_MAX = 2600;     /* characters a second, and a ceiling per line */
      function dur(ty) { return Math.min(TYPE_MAX, ty.total / CPS * 1000); }
      S.p = 0; draw(M, 0);
      S.t = setInterval(function () {
        var now = Date.now(), p = Math.min(1, (now - t0) / MS);
        if (S.p < 1) { S.p = p; draw(M, p); }
        if (cur) cur.show(Math.ceil((now - curAt) / dur(cur) * cur.total));

        if (next < beats.length) {
          var bt = beats[next], due;
          /* The closing lines follow the drawing, one after another, each waiting for the one
             before it to FINISH TYPING — a clock alone knows nothing about how long a sentence
             is. curDone is when the current line finishes; measuring the remaining time against
             `now` instead put the next line 300 ms into the future on every single tick, so it
             was never due and the closing lines never appeared at all. */
          due = bt.kind === 'step' ? t0 + bt.at * MS : Math.max(t0 + MS, curDone) + 320;
          if (now >= due) {
            if (cur) cur.show(1e9);
            cur = addLine(bt); curAt = now; curDone = now + dur(cur); next++;
          }
        } else if (p >= 1 && now >= curDone) {
          clearInterval(S.t); S.t = null;
          if (cur) cur.show(1e9);
          var last = logEl.lastChild;
          if (last) last.className = last.className.replace(' is-now', '');
          draw(M, 1);
        }
      }, 40);
    }

    /* Start and Reset sit directly under the controls, where the settings are made — not in
       the header. You set the apparatus up and then start it, which is the order the experiment
       happens in, and it is the difference between watching the run and scrolling past it. */
    var goBtn = h('button', 'ax__go', '↻ Run it again');
    goBtn.type = 'button';
    goBtn.addEventListener('click', run);
    var resetBtn = h('button', 'ax__rst', '↺ Reset');
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', function () {
      if (S.t) { clearInterval(S.t); S.t = null; }
      S.organ = 'shoot'; S.lay = 'up'; S.light = 'left'; S.top = 'intact'; S.layer = 'gel';
      S.cover = 'none'; S.block = 'none'; S.cap = 'intact';
      buildPanel(); run();
    });
    acts.appendChild(goBtn); acts.appendChild(resetBtn);

    /* On the station page the drawing stands in the plant's column, so a change to the controls
       is seen at once instead of being scrolled past. In the Practise column the whole widget is
       already there, so it stays where it is. */
    /* The drawing takes the plant's column while the student is looking at this widget, and
       gives it back when they have scrolled past. Moving it OUT of the text for good would be
       simpler, but then the page would be a different height while it was away and the scroll
       position would jump under the reader's hand. So on a wide screen the block lives in the
       column from the start and only its VISIBILITY follows the scroll: the page geometry never
       changes, so nothing can flap. */
    var wideQ = window.matchMedia('(min-width: 1001px)');
    /* below that the plant is a sticky strip across the top of the page rather than a column
       beside it — the same place, just turned through ninety degrees */
    var stripQ = window.matchMedia('(max-width: 1000px) and (min-height: 561px)');
    var staged = null, tick = 0;

    function host() { return document.getElementById('simHost'); }
    function owned() { var hs = host(); return !!(hs && hs.contains(box)); }   /* the Practise column has the lot */

    /* Where the drawing lives: in the plant's column beside the text, in the sticky strip above
       it, or inline in the text. In the column there is room for the words that read the drawing
       to go with it; the strip is only about a third of a phone screen, so the drawing goes there
       alone and its words stay in the text below, where there is room to read them. */
    function mode() {
      if (!spec.onStage || owned() || !host()) return 'flow';
      if (wideQ.matches) return 'column';
      if (stripQ.matches) return 'strip';
      return 'flow';
    }

    function mount() {
      var hs = host(), m = mode();
      if (m === 'column') {
        if (pack.parentNode !== hs) { hs.innerHTML = ''; hs.appendChild(pack); }
      } else {
        if (pack.parentNode !== slot) slot.appendChild(pack);
        if (m === 'strip') { if (stage.parentNode !== hs) { hs.innerHTML = ''; hs.appendChild(stage); } }
        else if (stage.parentNode !== pack) pack.insertBefore(stage, pack.firstChild);
      }
      box.classList.toggle('ax--split', m === 'column');
      box.classList.toggle('ax--strip', m === 'strip');
      if (m === 'flow' && staged !== null) { staged = null; if (global.Plate && global.Plate.stageSim) global.Plate.stageSim(false); }
      if (m !== 'flow') { staged = null; look(); }
      watch();
      var was = narrow; gauge();
      if (narrow !== was) run();          /* the label style changed, so the drawing must be remade */
    }
    box.__onMove = mount;

    /* Which box actually scrolls changes with the layout: the notes column on a wide screen,
       the whole stage on a phone. Naming one of them by class worked on the desktop and meant the
       swap never fired on a phone, because the element being listened to never moved. */
    function scrollerOf(el) {
      var n = el && el.parentNode;
      while (n && n.nodeType === 1) {
        var st = window.getComputedStyle(n);
        if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight + 4) return n;
        n = n.parentNode;
      }
      return null;
    }
    function reading() {
      var r = panel.getBoundingClientRect(), sc = scrollerOf(box) || scroller;
      var t = 0, b = window.innerHeight || 800;
      if (sc) { var q = sc.getBoundingClientRect(); t = q.top; b = q.bottom; }
      /* in the strip the drawing sits ABOVE the text, so the band that counts as "level with it"
         has to start below the strip, not at the top of the scrolling box */
      var hs = host(), lead = (mode() === 'strip' && hs) ? hs.getBoundingClientRect().height : 0;
      return r.bottom > t + lead + 40 && r.top < b - 40;
    }
    /* Staging can change the height of the strip — most of all when it has to open a fold the
       reader had closed — and that moves the page under them. The widget then finds itself
       outside the band that put it there, unstages, the strip shrinks back, and it is inside
       again: the flicker. Measuring the widget before and after and correcting the scroll by the
       difference removes the shift, and with it the loop. */
    function say(v) {
      if (v === staged) return;
      staged = v;
      var sc = scrollerOf(box), before = box.getBoundingClientRect().top;
      if (global.Plate && global.Plate.stageSim) global.Plate.stageSim(v);
      if (sc) {
        var moved = box.getBoundingClientRect().top - before;
        if (Math.abs(moved) > 1) sc.scrollTop += moved;
      }
    }
    function look() {
      if (!box.isConnected) { detach(); return; }
      if (mode() === 'flow') return;
      say(cw ? cw.wants() : reading());
    }

    /* An observer rather than a scroll handler: it is told when the widget comes level with the
       reader whatever box is doing the scrolling, and it is told at layout changes too, which a
       scroll listener never hears. The band it watches starts BELOW the strip, because on a phone
       the strip covers the top of the page and anything under it is not being read. */
    var io = null, cw = null;
    function watch() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      var m = mode(); if (m === 'flow' || !window.IntersectionObserver) return;
      /* in its card: the drawing stands in the column while the card is open (cardWatch) */
      if ((cw = cardWatch(box, function (v) { say(v); }))) return;
      var col = document.querySelector('.platecol');
      var lead = (m === 'strip' && col) ? Math.round(col.getBoundingClientRect().height) : 0;
      /* One band, fixed. Making it depend on whether the widget was already staged meant
         rebuilding the observer every time the state changed, and the rebuilt observer answered
         the boundary case differently from the one that had just fired — so at a scroll position
         right on the edge it turned on, rebuilt, turned off, rebuilt, on again. That was the
         flicker: not the scrolling, but the widget arguing with itself. */
      var edge = 30;
      try {
        io = new IntersectionObserver(function (es) {
          if (!es || !es.length) return;
          say(!!es[es.length - 1].isIntersecting);
        }, { root: scrollerOf(box) || null, rootMargin: (-lead - edge) + 'px 0px ' + (-edge) + 'px 0px', threshold: 0 });
        /* Watch the CONTROLS, not the whole widget. Staging lifts the drawing out of the widget,
           which makes the widget about 260 px shorter — so a widget observed whole would leave the
           band the instant it was staged, come back the instant it was not, and flicker all the
           way down the page. The controls never move and never change size, and they are the part
           a reader is actually working with. */
        io.observe(panel);
      } catch (e) { io = null; }
    }
    /* The observer decides whether the drawing is staged, and NOTHING else does. A scroll
       handler testing the same thing with a band of its own disagreed with the observer near the
       edges, and the two of them took turns setting the state — on, off, on, off, all the way
       down the page. That was the flicker. This only re-measures the box, for the label style. */
    function onScroll() {
      if (tick) return;
      tick = requestAnimationFrame(function () {
        tick = 0;
        var was = narrow; gauge();
        if (narrow !== was) { run(); watch(); }
      });
    }
    var scroller = null;
    /* Scroll events do not bubble, but they DO capture, so one listener at the document catches
       whichever box is scrolling. Resolving the scroller once at startup was fragile: on a phone
       the element that scrolls is not the one that scrolls on a desktop, and at the moment the
       widget is built the layout may not have settled enough to tell which it is. */
    function attach() {
      scroller = scrollerOf(box);
      document.addEventListener('scroll', onScroll, { passive: true, capture: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }
    function detach() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      if (tick) { cancelAnimationFrame(tick); tick = 0; }
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      wideQ.removeEventListener('change', onWide);
      stripQ.removeEventListener('change', onWide);
    }
    var onWide = function () { if (box.isConnected) mount(); else detach(); };
    wideQ.addEventListener('change', onWide);
    stripQ.addEventListener('change', onWide);

    buildPanel();
    requestAnimationFrame(function () { attach(); gauge(); mount(); run(); });
    box.appendChild(h('p', 'widget__note', 'Nothing here is a stored answer. Each time you run it, each side is drawn to the length its own auxin gives it. In a shoot, more auxin makes a side longer. In a root, more auxin makes it shorter. Either way, the bend follows from the two lengths. Write <b>two to one</b> for the auxin. That does not make one side twice as long: both sides had a length before either of them grew, so the auxin only adds to what was already there. One side is about a fifth longer than the other, and a fifth is enough to bend it.'));
    box.__onReset = function () { if (S.t) clearInterval(S.t); detach(); };
    return box;
  }

  /* ---------- the drawings ---------- */
  function flowerSvg(labelled) {
    /* A half-flower: the near half cut away, so the carpel is open and the ovules show. Drawn to
       the drawing rules — one outline per part, no shading, ruled labels in a column — and the
       geometry is fixed, because the hotspot question uses the same drawing with the labels off.
       viewBox 0 0 500 340 (labelled, 524 x 350 since 9 Dec 2026: room for the right names and the title inside its edge).

       Everything is attached to the RECEPTACLE, which is the point of drawing it at all: sepals
       outermost and lowest, then petals, then the ring of stamens, and the carpel in the middle.
       A flower where the stamens grow out of the side of the ovary is the commonest thing wrong
       with a drawn one, and a student who copies it loses the mark for where the parts join. */
    var back =
      /* the two petals of the far half: narrower, standing higher, behind the carpel */
      '<path data-part="petal" class="fl__petal fl__petal--back" d="M242 274 C222 234 196 168 186 52 C214 96 238 182 252 262 Z"/>' +
      '<path data-part="petal" class="fl__petal fl__petal--back" d="M258 274 C278 234 304 168 314 52 C286 96 262 182 248 262 Z"/>';
    var parts =
      /* the stalk, widening into the receptacle every other part is attached to */
      '<path data-part="receptacle" class="fl__stalk" d="M240 340 V310 C240 302 222 298 215 290 C210 282 224 272 250 272 C276 272 290 282 285 290 C278 298 260 302 260 310 V340 Z"/>' +
      /* sepals: short green blades below the petals, curving down and out */
      '<path data-part="sepal" class="fl__sepal" d="M230 278 C212 288 188 300 160 314 C186 318 212 312 232 303 C242 298 242 286 238 279 Z"/>' +
      '<path data-part="sepal" class="fl__sepal" d="M270 278 C288 288 312 300 340 314 C314 318 288 312 268 303 C258 298 258 286 262 279 Z"/>' +
      /* the two petals of the near half, cut through: the broad ones */
      '<path data-part="petal" class="fl__petal" d="M232 278 C192 248 112 186 88 60 C146 92 216 176 246 264 Z"/>' +
      '<path data-part="petal" class="fl__petal" d="M268 278 C308 248 388 186 412 60 C354 92 284 176 254 264 Z"/>' +
      /* stamens: the filament rises from the receptacle, not from the side of the ovary */
      '<path data-part="filament" class="fl__filament" d="M231 282 C218 248 196 194 172 156"/>' +
      '<path data-part="filament" class="fl__filament" d="M269 282 C282 248 304 194 328 156"/>' +
      /* an anther is two lobes side by side, which is why it splits down the middle to shed */
      '<g data-part="anther" class="fl__anther"><ellipse cx="165" cy="140" rx="7.5" ry="17"/><ellipse cx="179" cy="140" rx="7.5" ry="17"/></g>' +
      '<g data-part="anther" class="fl__anther"><ellipse cx="321" cy="140" rx="7.5" ry="17"/><ellipse cx="335" cy="140" rx="7.5" ry="17"/></g>' +
      /* pollen, on the anthers and shaken loose: not clickable, or it would cover the anther */
      '<g class="fl__pollen">' +
      '<circle cx="165" cy="127" r="2.6"/><circle cx="178" cy="124" r="2.6"/><circle cx="172" cy="136" r="2.4"/>' +
      '<circle cx="157" cy="148" r="2.4"/><circle cx="186" cy="151" r="2.6"/><circle cx="152" cy="116" r="2.2"/>' +
      '<circle cx="190" cy="112" r="2.2"/><circle cx="174" cy="100" r="2"/>' +
      '<circle cx="335" cy="127" r="2.6"/><circle cx="322" cy="124" r="2.6"/><circle cx="328" cy="136" r="2.4"/>' +
      '<circle cx="343" cy="148" r="2.4"/><circle cx="314" cy="151" r="2.6"/><circle cx="348" cy="116" r="2.2"/>' +
      '<circle cx="310" cy="112" r="2.2"/><circle cx="326" cy="100" r="2"/></g>' +
      /* the carpel, standing in the middle of the receptacle */
      '<g data-part="ovary" class="fl__ovary"><ellipse cx="250" cy="242" rx="40" ry="36"/>' +
      '<ellipse class="fl__locule" cx="250" cy="244" rx="30" ry="27"/></g>' +
      /* each ovule hangs from the ovary wall on a short stalk, which is what holds it there */
      '<g class="fl__funicle"><path d="M222 228 L233 238"/><path d="M250 271 L250 260"/><path d="M278 226 L267 236"/></g>' +
      '<circle data-part="ovule" class="fl__ovule" cx="233" cy="238" r="9"/>' +
      '<circle data-part="ovule" class="fl__ovule" cx="250" cy="260" r="9"/>' +
      '<circle data-part="ovule" class="fl__ovule" cx="267" cy="236" r="9"/>' +
      '<path data-part="style" class="fl__style" d="M243 208 C243 174 246 132 247 94 H253 C254 132 257 174 257 208 Z"/>' +
      '<path data-part="stigma" class="fl__stigma" d="M226 90 C226 74 238 68 245 76 C247 69 253 69 255 76 C262 68 274 74 274 90 C274 98 263 103 250 103 C237 103 226 98 226 90 Z"/>' +
      /* nectaries sit on the receptacle beside the ovary, drawn last so nothing buries them */
      '<path data-part="nectary" class="fl__nectary" d="M228 288 a6 6 0 1 0 -12 0 a6 6 0 1 0 12 0 M284 288 a6 6 0 1 0 -12 0 a6 6 0 1 0 12 0"/>';
    var labels = '';
    if (labelled) {
      /* Every leader is RULED HORIZONTALLY, out to the label at its own part's height. Two
         horizontal lines at different heights cannot cross, which is the whole point: a crossed
         leader is marked wrong in Paper 6, so a lab that draws one is teaching the mistake. The
         work is therefore in the anchors — each sits on its own part, and no two are closer than
         about 25 units, so the words do not collide. */
      var R = [[250, 86, 'stigma'], [335, 130, 'anther'], [252, 165, 'style'], [304, 200, 'filament'],
               [267, 230, 'ovule'], [284, 255, 'ovary'], [282, 288, 'nectary', true]];
      var Lf = [[110, 120, 'petal'], [196, 308, 'sepal']];
      R.forEach(function (l) {
        labels += '<line class="fl__lead' + (l[3] ? ' fl__lead--extra' : '') + '" x1="' + l[0] + '" y1="' + l[1] + '" x2="446" y2="' + l[1] + '"/>' +
          '<circle class="fl__dot" cx="' + l[0] + '" cy="' + l[1] + '" r="2.2"/>' +
          '<text class="fl__lab' + (l[3] ? ' fl__lab--extra' : '') + '" x="452" y="' + (l[1] + 4) + '">' + l[2] + '</text>';
      });
      Lf.forEach(function (l) {
        labels += '<line class="fl__lead" x1="' + l[0] + '" y1="' + l[1] + '" x2="54" y2="' + l[1] + '"/>' +
          '<circle class="fl__dot" cx="' + l[0] + '" cy="' + l[1] + '" r="2.2"/>' +
          '<text class="fl__lab" x="48" y="' + (l[1] + 4) + '" text-anchor="end">' + l[2] + '</text>';
      });
      labels += '<text class="fl__title" x="8" y="332">An insect-pollinated flower, cut in half</text>';
    }
    /* labelled, 524 x 350: the right names ("filament", "nectary") end about 14 units inside the drawing's right edge and the title
       14 above its foot (they had ended on the edge itself; tools/edge-names.mjs, 9 Dec 2026); the hotspot question's drawing, with
       no names, keeps 500 x 340, so its regions do not move */
    return '<svg viewBox="' + (labelled ? '0 0 524 350' : '0 0 500 340') + '" class="fl__svg" role="img" aria-label="A labelled drawing of an insect-pollinated flower cut in half: sepals and petals attached round the receptacle, a ring of stamens whose filaments rise from the receptacle to two-lobed anthers dusted with pollen, and in the middle the carpel — ovary cut open to show three ovules, style, and a sticky stigma on top">' + back + parts + labels + '</svg>';
  }

  var PART_INFO = {
    sepal: ['Sepal', 'Protects the flower while it is a bud. Green, leaf-like, outside the petals.'],
    petal: ['Petal', 'Attracts insects: large, brightly coloured and often scented in an insect-pollinated flower.'],
    stamen: ['Stamen', 'The male part: a filament holding up an anther.'],
    filament: ['Filament', 'The stalk of a stamen. Holds the anther up where a visiting insect brushes against it.'],
    anther: ['Anther', 'Makes pollen grains, each carrying the male gamete.'],
    carpel: ['Carpel', 'The female part: stigma, style and ovary together.'],
    stigma: ['Stigma', 'Receives pollen grains. Sticky in an insect-pollinated flower.'],
    style: ['Style', 'Holds the stigma up above the ovary. The pollen tube grows down through it.'],
    ovary: ['Ovary', 'Contains the ovules. After fertilisation it becomes the fruit.'],
    ovule: ['Ovule', 'Contains the female gamete. After fertilisation it becomes a seed.'],
    nectary: ['Nectary', 'Makes nectar, the sugary reward that keeps insects visiting. Not one of the ten parts the 0610 syllabus names.'],
    receptacle: ['Receptacle', 'The top of the flower stalk, which all the parts are attached to. Not one of the ten parts the 0610 syllabus names.']
  };

  /* ---------- water: where the charges come from, a polar molecule, hydrogen bonds, cohesion and adhesion
     (opens from the words in the text) ---------- */
  function waterSvg() {
    var R = 21, r = 12.5, L = 29, HALF = 52.25 * Math.PI / 180;
    function pt(x, y, d, a) { return [x + d * Math.cos(a), y + d * Math.sin(a)]; }
    function f(n) { return (+n).toFixed(1); }
    function txt(x, y, t, size, weight, fill, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' + size + '"' + (weight ? ' font-weight="' + weight + '"' : '') + ' fill="' + fill + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + t + '</text>'; }
    function delta(p, sign) { return txt(p[0], p[1] + 5, 'δ' + sign, 14.5, 700, sign === '−' ? '#9E2F2B' : '#2F5F8F', 'middle'); }
    function title(y, t) { return txt(16, y, t, 16.5, 700, '#3D7A54'); }
    function note(x, y, t, anchor) { return txt(x, y, t, 13.2, 0, '#5B6B63', anchor); }
    function hb(a, b) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="#2F6FB3" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>'; }
    /* a space-filling molecule: the oxygen at (x, y), its hydrogens 104.5° apart about the direction phi (degrees).
       h: the hydrogens; beyond(i): a spot clear of hydrogen i; back(off): a spot behind the oxygen, off px to one side */
    function mol(x, y, phi) {
      var p = phi * Math.PI / 180, angs = [p - HALF, p + HALF], hs = angs.map(function (a) { return pt(x, y, L, a); });
      var s = '<g>';
      hs.forEach(function (h) { s += '<line x1="' + x + '" y1="' + y + '" x2="' + f(h[0]) + '" y2="' + f(h[1]) + '" stroke="#B9C2C8" stroke-width="7" stroke-linecap="round"/>'; });
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="#D9534F" stroke="#9E2F2B" stroke-width="1.4"/>' + txt(x, y + 5, 'O', 14, 700, '#fff', 'middle');
      hs.forEach(function (h) { s += '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + r + '" fill="#F5F7F8" stroke="#7F8F9A" stroke-width="1.3"/>' + txt(h[0], h[1] + 4.5, 'H', 12, 700, '#33414A', 'middle'); });
      return { svg: s + '</g>', h: hs, edge: function (a) { return pt(x, y, R, a); },
               beyond: function (i) { return pt(x, y, L + r + 14, angs[i]); },
               back: function (off) { var b = pt(x, y, R + 16, p + Math.PI); return [b[0] - Math.sin(p) * (off || 0), b[1] + Math.cos(p) * (off || 0)]; } };
    }
    var s = '<svg viewBox="0 0 440 684" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four drawings: a dot-and-cross diagram of water with the shared electrons nearer the oxygen; a polar molecule with its δ− and δ+ ends; water molecules hydrogen-bonded to one another (cohesion); a water molecule hydrogen-bonded to the cellulose of the xylem wall (adhesion)">';
    /* ---- 1. dot and cross: the shared electrons sit nearer the oxygen ---- */
    s += title(24, 'Where the charges come from');
    var ox = 104, oy = 104, RO = 36, RH = 17, DH = 42;
    s += '<circle cx="' + ox + '" cy="' + oy + '" r="' + RO + '" fill="#FBEBEA" stroke="#9E2F2B" stroke-width="1.4"/>';
    [-1, 1].forEach(function (sg) {
      var a = sg * HALF, hc = pt(ox, oy, DH, a), u = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a) * sg, Math.cos(a) * sg];
      s += '<circle cx="' + f(hc[0]) + '" cy="' + f(hc[1]) + '" r="' + RH + '" fill="#EEF3F7" fill-opacity=".9" stroke="#7F8F9A" stroke-width="1.3"/>';
      var hl = pt(ox, oy, DH + 7, a); s += txt(hl[0], hl[1] + 4.5, 'H', 12.5, 700, '#33414A', 'middle');
      /* the shared pair, drawn nearer the oxygen than the middle of the overlap */
      var c = pt(ox, oy, 28, a), perp = [-Math.sin(a), Math.cos(a)], d = [c[0] + perp[0] * 4.5, c[1] + perp[1] * 4.5], x = [c[0] - perp[0] * 4.5, c[1] - perp[1] * 4.5];
      s += '<circle cx="' + f(d[0]) + '" cy="' + f(d[1]) + '" r="2.7" fill="#9E2F2B"/>';
      s += '<path d="M' + f(x[0] - 3) + ' ' + f(x[1] - 3) + 'L' + f(x[0] + 3) + ' ' + f(x[1] + 3) + 'M' + f(x[0] - 3) + ' ' + f(x[1] + 3) + 'L' + f(x[0] + 3) + ' ' + f(x[1] - 3) + '" stroke="#2F5F8F" stroke-width="1.7" stroke-linecap="round"/>';
      /* the pull: an arrow alongside the bond, from the hydrogen towards the oxygen */
      var a1 = pt(ox, oy, 50, a), a2 = pt(ox, oy, 27, a); a1 = [a1[0] + n[0] * 15, a1[1] + n[1] * 15]; a2 = [a2[0] + n[0] * 15, a2[1] + n[1] * 15];
      s += '<line x1="' + f(a1[0]) + '" y1="' + f(a1[1]) + '" x2="' + f(a2[0] + u[0] * 5) + '" y2="' + f(a2[1] + u[1] * 5) + '" stroke="#2F6FB3" stroke-width="1.6"/>';
      s += '<path d="M' + f(a2[0]) + ' ' + f(a2[1]) + 'L' + f(a2[0] + u[0] * 7 + perp[0] * 3.5) + ' ' + f(a2[1] + u[1] * 7 + perp[1] * 3.5) + 'L' + f(a2[0] + u[0] * 7 - perp[0] * 3.5) + ' ' + f(a2[1] + u[1] * 7 - perp[1] * 3.5) + 'Z" fill="#2F6FB3"/>';
      s += delta(pt(ox, oy, DH + RH + 13, a), '+');
    });
    /* the two lone pairs, on the back of the oxygen's shell */
    [Math.PI - 0.5, Math.PI + 0.5].forEach(function (a) { var c = pt(ox, oy, RO, a), t = [-Math.sin(a), Math.cos(a)]; [-4, 4].forEach(function (k) { s += '<circle cx="' + f(c[0] + t[0] * k) + '" cy="' + f(c[1] + t[1] * k) + '" r="2.7" fill="#9E2F2B"/>'; }); });
    s += txt(ox, oy + 6, 'O', 16, 700, '#9E2F2B', 'middle');
    s += delta([ox - RO - 15, oy], '−');
    s += note(176, 62, 'Oxygen has 6 outer electrons (•),') + note(176, 78, 'each hydrogen 1 (×). Two shared') + note(176, 94, 'pairs make the two bonds.');
    s += note(176, 118, 'Oxygen attracts the shared electrons') + note(176, 134, 'more strongly than hydrogen does,') + note(176, 150, 'so they sit nearer the oxygen (the') + note(176, 166, 'arrows): δ− there, δ+ on each hydrogen.');
    /* ---- 2. the result: a polar molecule ---- */
    s += title(214, 'The result: a polar molecule');
    var A = mol(70, 278, 0); s += A.svg;
    s += delta(A.back(), '−') + delta(A.beyond(0), '+') + delta(A.beyond(1), '+');
    s += note(132, 262, 'Slightly negative at the back of the') + note(132, 278, 'oxygen (δ−), slightly positive at each') + note(132, 294, 'hydrogen (δ+): a polar molecule.');
    /* ---- 3. cohesion: a chain ---- */
    s += title(366, 'Cohesion — water holds on to water');
    var B = mol(62, 422, 0), C = mol(178, 448, -18), D = mol(300, 422, -30);
    s += hb(B.h[1], C.edge(162 * Math.PI / 180)) + hb(C.h[1], D.edge(150 * Math.PI / 180));
    s += B.svg + C.svg + D.svg;
    s += delta(B.beyond(1), '+') + delta(C.back(14), '−') + delta(C.beyond(1), '+') + delta(D.back(14), '−');
    s += note(112, 500, 'hydrogen bond', 'middle') + '<line x1="114" y1="488" x2="120" y2="452" stroke="#2F6FB3" stroke-width="1"/>';
    s += note(385, 400, 'and so on,', 'middle') + note(385, 416, 'up the xylem', 'middle');
    s += note(228, 496, 'δ+ H to δ− O, again and again:') + note(228, 512, 'one continuous column.');
    /* ---- 4. adhesion: the wall ---- */
    s += title(548, 'Adhesion — water holds on to the xylem wall');
    s += '<rect x="16" y="558" width="38" height="104" rx="3" fill="#D8C39A" stroke="#9A7B4F" stroke-width="1.2"/>';
    for (var i = 0; i < 6; i++) s += '<line x1="20" y1="' + (566 + i * 16) + '" x2="50" y2="' + (570 + i * 16) + '" stroke="#B89A62" stroke-width="1"/>';
    s += '<text transform="translate(40 610) rotate(-90)" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5B4425">cellulose</text>';
    /* two –OH groups on the cellulose, the oxygen δ− */
    [584, 638].forEach(function (y) {
      s += '<line x1="54" y1="' + y + '" x2="84" y2="' + y + '" stroke="#B9C2C8" stroke-width="6" stroke-linecap="round"/><line x1="84" y1="' + y + '" x2="100" y2="' + (y - 12) + '" stroke="#B9C2C8" stroke-width="6" stroke-linecap="round"/>';
      s += '<circle cx="84" cy="' + y + '" r="13" fill="#D9534F" stroke="#9E2F2B" stroke-width="1.2"/>' + txt(84, y + 4.5, 'O', 12, 700, '#fff', 'middle');
      s += '<circle cx="100" cy="' + (y - 12) + '" r="9" fill="#F5F7F8" stroke="#7F8F9A" stroke-width="1.2"/>' + txt(100, y - 8.5, 'H', 10, 700, '#33414A', 'middle');
      s += delta([84, y + 23], '−');
    });
    var E = mol(170, 611, 180);
    s += hb([97, 586], E.h[1]) + hb([97, 636], E.h[0]) + E.svg;
    s += delta(E.back(), '−') + delta(E.beyond(1), '+') + delta(E.beyond(0), '+');
    s += note(226, 586, '–OH groups on the cellulose') + note(226, 602, 'are polar too, so the same') + note(226, 618, 'hydrogen bonds form between') + note(226, 634, 'water and the wall: the column') + note(226, 650, 'clings to the xylem and does') + note(226, 666, 'not slip back.');
    return s + '</svg>';
  }

  /* ---------- trunk: a tree cut across — cork, phloem, cambium, and the rings of xylem it makes (opens from the words) ---------- */
  function trunkSvg() {
    var cx = 132, cy = 196, s = '<svg viewBox="0 0 484 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A tree trunk cut across: cork on the outside, then a thin layer of phloem, the cambium, and ring after ring of xylem, the oldest at the centre">';
    function ring(r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1"' : '') + '/>'; }
    function txt(x, y, t, size, weight, fill, anchor) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '"' + (weight ? ' font-weight="' + weight + '"' : '') + ' fill="' + fill + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + t + '</text>'; }
    function lead(ang, r, x, y) { var a = ang * Math.PI / 180, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a); return '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + x + '" y2="' + y + '" stroke="#1F2A24" stroke-width="1"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="2.6" fill="#1F2A24"/>'; }
    s += txt(16, 24, 'A tree trunk, cut across', 16.5, 700, '#3D7A54');
    s += ring(124, '#5B3E27');                                  /* bark: cork on the outside */
    s += ring(112, '#8FB08A', '#5F7F5A');                       /* phloem: a thin living layer */
    s += ring(103, '#2E6B3E');                                  /* cambium: one layer of dividing cells */
    var r = 100, k = 0;                                         /* the rings: pale, wide spring wood, then darker, narrow summer wood — one pair a year */
    while (r > 34) { var w = 9 - k * 0.35, sw = 3; s += ring(r, '#E8D6B0') + ring(r - w + sw, '#B9895A'); r -= w; k++; }
    s += ring(r, '#9A6A45') + ring(4, '#5B3E27');               /* heartwood: old xylem, then the pith */
    /* The label column must start clear of the bark. The trunk is centred at x=132 with an
       outer radius of 124, so it reaches x=256; the labels used to begin at 250 and every one
       of them sat on the bark. LABEL_X is the one number that governs it, and the viewBox is
       wide enough for the longest line ("Xylem = wood, a ring a year:", bold) beside it. */
    var LABEL_X = 268;
    var L = [
      [-38, 121, LABEL_X, 60, ['Cork: the outer bark —', 'dead, waterproof cells']],
      [-20, 108, LABEL_X, 114, ['Phloem: a thin living layer', 'just under the bark']],
      [-4, 103, LABEL_X, 168, ['Cambium: one layer of', 'dividing cells — new xylem', 'inwards, new phloem outwards']],
      [22, 78, LABEL_X, 236, ['Xylem = wood, a ring a year:', 'pale wide spring wood, then', 'darker narrow summer wood']],
      [48, 22, LABEL_X, 300, ['Heartwood: old xylem, no', 'longer carrying water']]
    ];
    L.forEach(function (e) { s += lead(e[0], e[1], e[2] - 6, e[3] - 4); e[4].forEach(function (t, i) { s += txt(e[2], e[3] + i * 16, t, 13.2, i === 0 ? 700 : 0, i === 0 ? '#1F2A24' : '#5B6B63'); }); });
    s += txt(16, 344, 'Each year the cambium adds one ring of xylem: that is how a trunk', 13.2, 0, '#5B6B63') + txt(16, 360, 'thickens, and why the rings count its years.', 13.2, 0, '#5B6B63');
    return s + '</svg>';
  }
  var DIAGRAMS = {
    'flower': { svg: flowerSvg(true) },
    'flower-blank': { svg: flowerSvg(false) },
    'water': { svg: waterSvg() },
    'trunk': { svg: trunkSvg() }
  };
  /* A drawing may be several panels tall. "water#cohesion" crops the viewBox to that panel, so
     a reader who clicked "cohesion" is shown cohesion rather than the top of the sheet and a
     scrollbar they may not notice. The panels are declared beside the drawing. */
  var PANELS = {
    water: { charges: [0, 0, 440, 198], polar: [0, 196, 440, 154],
             cohesion: [0, 348, 440, 182], adhesion: [0, 530, 440, 154] }
  };
  function svgFor(name) {
    var part = null, i = String(name).indexOf('#');
    if (i > 0) { part = name.slice(i + 1); name = name.slice(0, i); }
    var d = DIAGRAMS[name]; if (!d) return '';
    var box = part && PANELS[name] && PANELS[name][part];
    if (!box) return d.svg;
    return d.svg.replace(/viewBox="[^"]*"/, 'viewBox="' + box.join(' ') + '"');
  }

  function diagram(spec) {
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'A drawing', spec.ask, 'Click the parts'));
    var wrap = h('div', 'fl'), left = h('div', 'fl__left'), stage = h('div', 'fl__stage');
    stage.innerHTML = svgFor(spec.name || 'flower');
    left.appendChild(stage);
    /* A drawing names the parts; only a photograph shows what they look like. The same flower
       both ways, on one switch, so a reader can put one over the other in their head — which is
       the step between labelling a diagram and recognising the thing on the bench. */
    var shot = null;
    if (spec.photo) {
      shot = h('figure', 'fl__photo');
      var pins = spec.photo.pins || [], pic;
      if (pins.length) {
        /* The photograph is labelled the same way the drawing is: leaders RULED HORIZONTALLY out
           to a column, so no two can cross. The picture sits in the middle of a wider viewBox and
           the words go in the margins, because there is no plain ground inside the frame to write
           on. Positions are given as percentages of the picture, so the margins follow its shape. */
        var wh = (global.PHOTO_SIZE || {})[spec.photo.img + '-900.jpg'] || [274, 284];
        var IW = wh[0], IH = wh[1], PAD = Math.round(IW * 0.26), VW = IW + PAD * 2;
        var s = '<svg viewBox="0 0 ' + VW + ' ' + IH + '" class="fl__psvg" role="img" aria-label="' + esc(spec.photo.alt || '') + '">' +
          '<image href="assets/photos/' + spec.photo.img + '-900.jpg" x="' + PAD + '" y="0" width="' + IW + '" height="' + IH + '"/>';
        pins.forEach(function (q) {
          var x = PAD + q[0] / 100 * IW, y = q[1] / 100 * IH, right = q[3] !== 'left';
          var end = right ? PAD + IW + 4 : PAD - 4, tx = right ? PAD + IW + 10 : PAD - 10;
          s += '<line class="fl__lead" x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + end + '" y2="' + y.toFixed(1) + '"/>' +
               '<circle class="fl__dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.4"/>' +
               '<text class="fl__lab" x="' + tx + '" y="' + (y + 4).toFixed(1) + '"' + (right ? '' : ' text-anchor="end"') + '>' + esc(q[2]) + '</text>';
        });
        pic = s + '</svg>';
      } else {
        pic = '<picture><source srcset="assets/photos/' + spec.photo.img + '-900.webp" type="image/webp">' +
              '<img src="assets/photos/' + spec.photo.img + '-900.jpg" alt="' + esc(spec.photo.alt || '') + '" loading="lazy"></picture>';
      }
      shot.innerHTML = pic + '<figcaption>' + (spec.photo.cap ? markCap(spec.photo.cap) + ' · ' : '') +
        esc(spec.photo.credit || '') + '</figcaption>';
      shot.hidden = true;
      left.appendChild(shot);
      var sw = h('div', 'fl__switch');
      [['Drawing', false], ['Photograph', true]].forEach(function (o, i) {
        var b = h('button', 'wbtn' + (i === 0 ? ' is-on' : ''), o[0]); b.type = 'button';
        b.addEventListener('click', function () {
          stage.hidden = o[1]; shot.hidden = !o[1];
          wrap.classList.toggle('is-photo', o[1]);
          sw.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-on', x === b); });
        });
        sw.appendChild(b);
      });
      left.insertBefore(sw, stage);
    }
    var info = h('div', 'fl__info', '<b>Click any part</b><small>Ten names on the syllabus: sepals, petals, stamens (filament and anther), carpel (stigma, style, ovary and ovules).</small>');
    var seen = {}, done = null;
    stage.querySelectorAll('[data-part]').forEach(function (el) {
      el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
      var p = el.getAttribute('data-part');
      var pi = PART_INFO[p]; if (pi) el.setAttribute('aria-label', pi[0]);
      function pick() {
        stage.querySelectorAll('[data-part]').forEach(function (x) { x.classList.toggle('is-on', x.getAttribute('data-part') === p); });
        var group = p === 'filament' || p === 'anther' ? ' <span class="fl__group">part of the stamen</span>' : (p === 'stigma' || p === 'style' || p === 'ovary' || p === 'ovule') ? ' <span class="fl__group">part of the carpel</span>' : '';
        info.innerHTML = '<b>' + esc(pi[0]) + '</b>' + group + '<small>' + esc(pi[1]) + '</small>';
        seen[p] = 1;
        var need = ['sepal', 'petal', 'filament', 'anther', 'stigma', 'style', 'ovary', 'ovule'];
        if (need.every(function (k) { return seen[k]; }) && !done) { done = h('p', 'widget__done', 'All eight — with stamen and carpel as the two groups, that is the ten names.'); box.appendChild(done); }
      }
      el.addEventListener('click', pick);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    wrap.appendChild(left); wrap.appendChild(info); box.appendChild(wrap);
    return box;
  }

  /* ---------- pollentube ----------
     From pollination to fruit, in a longitudinal section of one carpel with three ovules.

     Everything drawn is a pure function of the time t. Play, Pause, a click on a step and reduced
     motion all come down to render(t), and a headless check can seek to any frame.

     The camera moves, because no single view can show both ends of the story. A pollen nucleus is
     a few micrometres across and a style is millimetres long, so the nucleus was a dot in the old
     300 px drawing. The labels live in the two side margins and never on the drawing. Every leader
     is ruled horizontally, and labels on one side keep the order of their parts, so no two cross.

     The biology it animates, checked against the sources in the IB panel:
       · the nuclei travel near the tip WHILE the tube grows (the old version grew the whole tube
         first and sent the nucleus down afterwards, which is not what happens);
       · each ovule receives its own tube, which enters through the micropyle;
       · after fertilisation the ovules and the ovary grow TOGETHER, so steps 5 and 6 overlap in the
         drawing as they do in a real flower;
       · the IB layer (D3.1.8, "production of gametes inside … pollen grains"): a tube cell and a
         generative cell; the generative cell divides by mitosis inside the tube, as in two-celled
         pollen, about 70% of species (Brewbaker 1967, Am J Bot 54: 1069); one male gamete fuses
         with the egg cell and the other with the central cell, which is beyond IB. */
  var PT_UID = 0;
  function pollentube(spec) {
    var uid = ++PT_UID;
    var box = h('div', 'widget');
    box.appendChild(head(spec.title || 'From pollen grain to fruit', spec.ask, 'Press play'));

    /* ----- the frame: two label margins and the viewport between them ----- */
    var W = 420, H = 450, GUT = 106, VX = GUT, VY = 8, VW = 208, VH = 434;

    function clamp01(k) { return k < 0 ? 0 : k > 1 ? 1 : k; }
    function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
    function ease(k) { k = clamp01(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
    function lerp(a, b, k) { return a + (b - a) * k; }
    function hex(c) {
      if (c.charAt(0) !== '#') return c.replace(/[^\d,]/g, '').split(',').map(Number);
      return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    }
    function mixc(a, b, k) {
      k = clamp01(k); if (k === 0) return a; if (k === 1) return b;
      var x = hex(a), y = hex(b);
      return 'rgb(' + Math.round(lerp(x[0], y[0], k)) + ',' + Math.round(lerp(x[1], y[1], k)) + ',' + Math.round(lerp(x[2], y[2], k)) + ')';
    }
    function n2(v) { return Math.round(v * 100) / 100; }
    /* Anything that moves or scales gets four decimals, not two. With the zoom rounded to 0.01 and
       the pan exact, a part 300 units down the drawing was drawn up to 1.5 units from where it
       belonged, and on the other side on the next frame: the whole drawing shook during every zoom,
       by as much as 6 px between frames. */
    function n4(v) { return Math.round(v * 10000) / 10000; }

    /* ----- the paths the three tubes grow along (world units; x = 104 is the axis) -----
       Grain 0 is the one the camera follows. The order across the style is the order across the
       ovary, so no tube crosses another: the left grain's tube leaves the column first, for the top
       ovule; the right grain's goes to the right-hand ovule; the middle grain's goes on to the
       bottom. Centripetal Catmull–Rom, so a tight bend never loops. */
    function spline(P) {
      var pts = [], i, k, n = P.length;
      var E0 = [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]], E1 = [2 * P[n - 1][0] - P[n - 2][0], 2 * P[n - 1][1] - P[n - 2][1]];
      function tj(ti, a, b) { return ti + Math.max(1e-4, Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), .5)); }
      for (i = 0; i < n - 1; i++) {
        var p0 = i ? P[i - 1] : E0, p1 = P[i], p2 = P[i + 1], p3 = i + 2 < n ? P[i + 2] : E1;
        var t0 = 0, t1 = tj(t0, p0, p1), t2 = tj(t1, p1, p2), t3 = tj(t2, p2, p3);
        for (k = 0; k < 14; k++) {
          var t = lerp(t1, t2, k / 14), q = [0, 1].map(function (d) {
            var a1 = (t1 - t) / (t1 - t0) * p0[d] + (t - t0) / (t1 - t0) * p1[d];
            var a2 = (t2 - t) / (t2 - t1) * p1[d] + (t - t1) / (t2 - t1) * p2[d];
            var a3 = (t3 - t) / (t3 - t2) * p2[d] + (t - t2) / (t3 - t2) * p3[d];
            var b1 = (t2 - t) / (t2 - t0) * a1 + (t - t0) / (t2 - t0) * a2;
            var b2 = (t3 - t) / (t3 - t1) * a2 + (t - t1) / (t3 - t1) * a3;
            return (t2 - t) / (t2 - t1) * b1 + (t - t1) / (t2 - t1) * b2;
          });
          pts.push(q);
        }
      }
      pts.push(P[n - 1].slice());
      var len = [0];
      for (i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      return { pts: pts, len: len, total: len[len.length - 1] };
    }
    function at(path, L) {
      var pts = path.pts, len = path.len, last = pts.length - 1;
      if (L <= 0) return { x: pts[0][0], y: pts[0][1], a: Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]), i: 0 };
      if (L >= path.total) return { x: pts[last][0], y: pts[last][1], a: Math.atan2(pts[last][1] - pts[last - 1][1], pts[last][0] - pts[last - 1][0]), i: last - 1 };
      var lo = 0, hi = last;
      while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (len[mid] < L) lo = mid; else hi = mid; }
      var u = (L - len[lo]) / ((len[hi] - len[lo]) || 1);
      return { x: lerp(pts[lo][0], pts[hi][0], u), y: lerp(pts[lo][1], pts[hi][1], u), a: Math.atan2(pts[hi][1] - pts[lo][1], pts[hi][0] - pts[lo][0]), i: lo };
    }
    function upto(path, L) {
      if (L <= .01) return '';
      var e = at(path, L), d = 'M' + n2(path.pts[0][0]) + ' ' + n2(path.pts[0][1]);
      for (var i = 1; i <= e.i; i++) d += 'L' + n2(path.pts[i][0]) + ' ' + n2(path.pts[i][1]);
      return d + 'L' + n4(e.x) + ' ' + n4(e.y);
    }

    var GRAINS = [
      { x: 122, y: 43.5, drop: .5, land: 2.9, sway: 5 },
      { x: 104, y: 39, drop: .15, land: 2.5, sway: -4 },
      { x: 86, y: 43.5, drop: .75, land: 3.15, sway: 4 }
    ];
    var OVULES = [                                   /* dir: which way the micropyle faces */
      { cx: 78, cy: 250, dir: 1 },
      { cx: 130, cy: 292, dir: -1 },
      { cx: 78, cy: 334, dir: 1 }
    ];
    var TUBES = [
      { g: 0, o: 1, t0: 5.6, t1: 17.3, pts: [[122, 43.5], [121, 51], [116, 62], [108.6, 73], [107.6, 90], [107.5, 140], [107.5, 196], [107.6, 250], [107.8, 276], [109.5, 286.5], [113.5, 291.3], [119.5, 292]] },
      { g: 1, o: 2, t0: 5.3, t1: 17, pts: [[104, 39], [104, 50], [104, 62], [104, 90], [104, 140], [104, 196], [104, 260], [104, 312], [103.3, 325], [100, 331.8], [95, 333.8], [89, 334]] },
      { g: 2, o: 0, t0: 5.5, t1: 15.9, pts: [[86, 43.5], [87.5, 51], [92.5, 62], [99.6, 73], [100.5, 90], [100.5, 140], [100.5, 196], [100.5, 228], [100.3, 239], [98.4, 246.5], [94.6, 249.7], [89, 250]] }
    ];
    TUBES.forEach(function (tb) { tb.path = spline(tb.pts); });

    /* slow start (the grain germinates), steady growth, slow finish in the micropyle */
    function prog(u) {
      var a = .1, b = .06, v = 1 / (1 - a / 2 - b / 2), r;
      u = clamp01(u);
      if (u < a) return v * u * u / (2 * a);
      if (u > 1 - b) { r = 1 - u; return 1 - v * r * r / (2 * b); }
      return v * (u - a / 2);
    }
    function tubeLen(tb, t) { return tb.path.total * prog((t - tb.t0) / (tb.t1 - tb.t0)); }
    function whenLen(tb, L) {                        /* the time the tube reaches length L */
      var lo = tb.t0, hi = tb.t1;
      for (var i = 0; i < 40; i++) { var mid = (lo + hi) / 2; if (tubeLen(tb, mid) < L) lo = mid; else hi = mid; }
      return hi;
    }
    function lenAtY(tb, y) { for (var i = 0; i < tb.path.pts.length; i++) if (tb.path.pts[i][1] >= y) return tb.path.len[i]; return tb.path.total; }
    TUBES.forEach(function (tb) {
      tb.burst = tb.t1 + .6;
      tb.move0 = tb.burst + .3; tb.move1 = tb.move0 + 2;
      tb.fuse0 = tb.move1; tb.fuse1 = tb.fuse0 + 1.3;
      tb.div = whenLen(tb, tb.path.total * .42);     /* IB: the generative cell divides */
    });
    var A = TUBES[0];
    var T_STYLE = whenLen(A, lenAtY(A, 196));       /* A's tip leaves the style */
    var T4 = A.t1, T5 = A.fuse1 + 1.6, T6 = T5 + 5.6, END = T6 + 6.2;

    var STEPS = [
      /* Each step's words by level (8 Nov 2026, the Inheritance Lab's structure; Daniel: "exactly what is IGCSE and what
         is IB and what is beyond … It needs to be very, very clear"): `p` is the IGCSE line (0610 16.3.12, Supplement:
         the pollen tube, its entry into the ovule, then fertilisation); `ib` the IB line, shown with the IB layer; `bey`
         a line in neither syllabus, shown with the IB layer too (memory plant-reproduction-syllabus-fence). Steps 5 and
         6 are in the 0610 syllabus until 2015 ("the formation of a seed … and fruit (produced from the ovary wall)",
         past-syllabus s15-fruit), not 2026–2028: their tag says so, as the station's own badge does. */
      { t: 0, still: 3, h: 'Pollination', p: 'Pollen grains land on the sticky stigma. In this animation there are three.',
        /* IB D3.1.8 (SL), checked in the IB Biology guide 2025: "production of gametes inside ovules and pollen grains" */
        ib: 'Each grain contains two cells: a tube cell, with the tube nucleus, and a small generative cell.' },
      { t: A.t0, h: 'The pollen tube grows', p: 'Each grain grows a pollen tube down through the style. A pollen nucleus moves down each tube, near its tip. In most plants this takes hours, or a few days.',
        /* IB D3.1.8: "pollen development" */
        ib: 'In each tube, the tube nucleus moves near the tip. The generative cell divides by mitosis into two male gametes.' },
      { t: T_STYLE, still: T4 - 2, h: 'Into an ovule', p: 'Each tube enters the ovary, then its own ovule, through a small opening: the micropyle.' },
      { t: T4, h: 'Fertilisation', p: 'In each ovule, a pollen nucleus fuses with the nucleus of the female gamete. The new cell is a zygote.',
        /* IB D3.1.8: "fertilization to produce an embryo". Double fertilisation is in neither the 0610 syllabus nor the
           IB guide (it never names the central cell, the endosperm or double fertilization): Beyond. */
        ib: 'In each ovule, one male gamete fuses with the egg cell.',
        bey: 'The second male gamete fuses with the central cell. Two fusions in one ovule: double fertilisation.' },
      { t: T5, h: 'The ovule becomes a seed', tag: 'old syllabus \u00b7 until 2015', p: 'The zygote develops into an embryo, and the outside of the ovule becomes the seed coat. Each fertilised ovule becomes one seed.' },
      { t: T6, h: 'The ovary becomes the fruit', tag: 'old syllabus \u00b7 until 2015', p: 'Over several weeks the ovary develops into the fruit, with the three seeds inside. The style and stigma wither.' }
    ];
    function stepAt(t) { var k = 0; for (var i = 0; i < STEPS.length; i++) if (t >= STEPS[i].t) k = i; return k; }
    function stepEnd(i) { return i + 1 < STEPS.length ? STEPS[i + 1].t : END; }

    /* ----- colours: [flower, then fruit] where a part changes ----- */
    var C = {
      stig: ['#C6D862', '#8F714A'], stigLine: ['#62842A', '#6B5032'], pap: ['#DCE98A', '#A0825A'],
      style: ['#CFE4A0', '#A68A60'], styleDark: ['#A9CB78', '#8A6C46'], styleLine: ['#648F33', '#6B5032'],
      wall: ['#9ACA66', '#E4733B'], wallDark: ['#74A948', '#B84A26'], wallLine: ['#4C7C2C', '#8C3418'],
      loc: ['#F2F8E4', '#FBD7B8'], col: ['#E0EDC0', '#F4BF96'], tract: '#F1F7DD',
      ovBody: ['#EDF5D8', '#F5E6C2'], integ: ['#88B055', '#94622F'], integIn: ['#BDD598', '#C99B63'],
      sac: '#FFFCF0', egg: '#F7D3E3', eggLine: '#C06F97', eggN: '#AE3F77',
      male: '#2C63AE', maleRim: '#DCE7F7', tubeN: '#B8A68C', gen: '#DCE6F5', polar: '#D588B1',
      zyg: '#6A48A5', endo: '#9A7CC6', glow: '#F4E3F7',
      grainA: '#F8D766', grainB: '#E2A522', grainLine: '#A36F12', spike: '#D5961B',
      tubeWall: '#CF9C3E', tubeIn: '#FFF3CE',
      embryo: '#EEE0A0', embryoLine: '#AD9448',
      sepal: '#6CA443', sepalLine: '#477728', stalk: '#7CB04F', stalkLine: '#4F7F2F'
    };

    /* ----- the drawing ----- */
    var id = function (k) { return 'pt' + k + uid; };
    var spikes = '';
    for (var s = 0; s < 16; s++) {
      var a0 = s / 16 * Math.PI * 2, a1 = a0 + .11, a2 = a0 - .11;
      spikes += 'M' + n2(6.6 * Math.cos(a2)) + ' ' + n2(6.6 * Math.sin(a2)) + 'L' + n2(8.9 * Math.cos(a0)) + ' ' + n2(8.9 * Math.sin(a0)) + 'L' + n2(6.6 * Math.cos(a1)) + ' ' + n2(6.6 * Math.sin(a1)) + 'Z';
    }
    var PAP = [[76.5, 56], [79.5, 51.5], [83.5, 49], [88, 49], [92, 51], [96.5, 47.8], [100.2, 45], [104, 44], [107.8, 45], [111.5, 47.8], [116, 51], [120, 49], [124.5, 49], [128.5, 51.5], [131.5, 56]];
    var svgHtml =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" class="pt__svg" role="img" aria-label="A carpel cut in half. Three pollen grains land on the stigma, and each grows a pollen tube down the style into its own ovule. In each ovule a pollen nucleus fuses with the nucleus of the female gamete. Then the ovules become seeds and the ovary becomes a fruit.">' +
      '<defs>' +
        '<clipPath id="' + id('v') + '"><rect x="' + VX + '" y="' + VY + '" width="' + VW + '" height="' + VH + '" rx="14"/></clipPath>' +
        '<clipPath id="' + id('s') + '"><rect data-r="styleclip" x="-50" y="-100" width="300" height="300"/></clipPath>' +
        '<linearGradient id="' + id('gs') + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" data-r="gs0"/><stop offset=".45" data-r="gs1"/><stop offset="1" data-r="gs2"/></linearGradient>' +
        '<radialGradient id="' + id('go') + '" cx=".36" cy=".3" r=".8"><stop offset="0" data-r="go0"/><stop offset="1" data-r="go1"/></radialGradient>' +
        '<radialGradient id="' + id('gg') + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="' + C.grainA + '"/><stop offset="1" stop-color="' + C.grainB + '"/></radialGradient>' +
        '<radialGradient id="' + id('gl') + '"><stop offset="0" stop-color="#E9D8FF" stop-opacity="1"/><stop offset=".55" stop-color="#C7A6F0" stop-opacity=".55"/><stop offset="1" stop-color="#C7A6F0" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect class="pt__view" x="' + VX + '" y="' + VY + '" width="' + VW + '" height="' + VH + '" rx="14"/>' +
      '<g clip-path="url(#' + id('v') + ')"><g data-r="cam">' +
        '<path data-r="stalk" fill="' + C.stalk + '" stroke="' + C.stalkLine + '" stroke-width=".9"/>' +
        '<path data-r="sepals" fill="' + C.sepal + '" stroke="' + C.sepalLine + '" stroke-width=".9"/>' +
        '<ellipse data-r="recep" fill="' + C.stalk + '" stroke="' + C.stalkLine + '" stroke-width=".9"/>' +
        '<path data-r="wall" fill="url(#' + id('go') + ')" stroke-width="1.2"/>' +
        '<path data-r="hl" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="3"/>' +
        '<g data-r="style">' +
          '<path data-r="stylefill" fill="url(#' + id('gs') + ')"/>' +
          '<path data-r="stract" stroke="none"/>' +
          '<path data-r="styleedge" fill="none" stroke-width="1.1" clip-path="url(#' + id('s') + ')"/>' +
        '</g>' +
        '<path data-r="locule" stroke-width=".6"/>' +
        '<path data-r="tract" stroke="none"/>' +
        OVULES.map(function (o, i) {
          return '<path data-r="fun' + i + '" fill="none" stroke-linecap="round"/><path data-r="funin' + i + '" fill="none" stroke-linecap="round"/>' +
            '<g data-r="ov' + i + '">' +
              '<ellipse data-r="body' + i + '" rx="16.4" ry="11.4"/>' +
              '<rect data-r="canal' + i + '" x="12.6" y="-1.8" width="6" height="3.6"/>' +
              '<path data-r="integ' + i + '" fill="none" stroke-linecap="round"/>' +
              '<path data-r="integin' + i + '" fill="none" stroke-width=".7" stroke-linecap="round"/>' +
              '<ellipse data-r="sac' + i + '" cx="1" rx="10.5" ry="6.2" fill="' + C.sac + '" stroke="#D8C9A2" stroke-width=".5"/>' +
              '<g data-r="emb' + i + '"><ellipse data-r="cot' + i + '" fill="' + C.embryo + '" stroke="' + C.embryoLine + '" stroke-width=".6"/>' +
                '<path data-r="split' + i + '" fill="none" stroke="' + C.embryoLine + '" stroke-width=".6"/>' +
                '<ellipse data-r="rad' + i + '" rx="2.4" ry="1.5" fill="#E4D48E" stroke="' + C.embryoLine + '" stroke-width=".5"/></g>' +
              '<circle data-r="egg' + i + '" cx="7.2" r="3.1" fill="' + C.egg + '" stroke="' + C.eggLine + '" stroke-width=".5"/>' +
              '<circle data-r="glow' + i + '" cx="7.2" fill="url(#' + id('gl') + ')"/>' +
              '<circle data-r="ring' + i + '" cx="7.2" fill="none" stroke="' + C.zyg + '"/>' +
              '<circle data-r="eggn' + i + '" cx="7.2" r="1.45"/>' +
              '<circle data-r="pol' + i + 'a" cx="-1.5" cy="-1.3" r="1.05" fill="' + C.polar + '"/><circle data-r="pol' + i + 'b" cx="-1.5" cy="1.3" r="1.05" fill="' + C.polar + '"/>' +
              '<circle data-r="endo' + i + '" cx="-1.5" fill="' + C.endo + '"/>' +
            '</g>';
        }).join('') +
        '<g data-r="stigma">' +
          PAP.map(function (p) { return '<circle data-r="pap" cx="' + p[0] + '" cy="' + p[1] + '" r="2"/>'; }).join('') +
          '<path data-r="stigpath" stroke-width="1.1" d="M95 74C88 72 74 70 74 60C74 52 80 48 86 49C90 49 93 51 94.5 52.5C96 46 100 44 104 44C108 44 112 46 113.5 52.5C115 51 118 49 122 49C128 48 134 52 134 60C134 70 120 72 113 74Z"/>' +
          '<path d="M80 55C83 51.5 87 51 90 52M99 48C101.5 46.5 104.5 46.2 107 47" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>' +
        '</g>' +
        '<g data-r="tubes">' + TUBES.map(function (tb, i) {
          return '<path data-r="tw' + i + '" fill="none" stroke="' + C.tubeWall + '" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>' +
                 '<path data-r="ti' + i + '" fill="none" stroke="' + C.tubeIn + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
                 '<circle data-r="pop' + i + '" fill="' + C.tubeIn + '" stroke="' + C.tubeWall + '" stroke-width=".5"/>';
        }).join('') + '</g>' +
        '<g data-r="grains">' + GRAINS.map(function (g, i) {
          return '<g data-r="gr' + i + '"><path d="' + spikes + '" fill="' + C.spike + '"/><circle r="7" fill="url(#' + id('gg') + ')" stroke="' + C.grainLine + '" stroke-width=".8"/>' +
                 '</g>';
        }).join('') + '</g>' +
        '<g data-r="nuclei">' + TUBES.map(function (tb, i) {
          return '<ellipse data-r="pn' + i + '" fill="' + C.male + '" stroke="' + C.maleRim + '" stroke-width=".45"/>' +
                 '<ellipse data-r="tn' + i + '" fill="' + C.tubeN + '" stroke="#6E5E4B" stroke-width=".4"/>' +
                 '<path data-r="gc' + i + '" fill="' + C.gen + '" stroke="#7F9FD0" stroke-width=".4"/>' +
                 '<ellipse data-r="gn' + i + 'a" fill="' + C.male + '"/><ellipse data-r="gn' + i + 'b" fill="' + C.male + '"/>' +
                 '<ellipse data-r="m' + i + 'a" fill="' + C.male + '" stroke="' + C.maleRim + '" stroke-width=".45"/>' +
                 '<ellipse data-r="m' + i + 'b" fill="' + C.male + '" stroke="' + C.maleRim + '" stroke-width=".45"/>';
        }).join('') + '</g>' +
      '</g></g>' +
      '<rect class="pt__viewline" x="' + VX + '" y="' + VY + '" width="' + VW + '" height="' + VH + '" rx="14"/>' +
      '<g data-r="labels" class="pt__labs"></g>' +
      '</svg>';

    var fig = h('div', 'pt__fig', svgHtml);
    var svg = fig.firstChild, R = {};
    Array.prototype.forEach.call(svg.querySelectorAll('[data-r]'), function (el) {
      var k = el.getAttribute('data-r');
      if (k === 'pap') (R.pap = R.pap || []).push(el); else R[k] = el;
    });
    function set(el, attrs) { for (var k in attrs) el.setAttribute(k, attrs[k]); }
    function show(el, op) { el.setAttribute('opacity', n2(clamp01(op))); el.style.display = op > .004 ? '' : 'none'; }

    /* ----- the camera: [centre x, centre y, zoom] ----- */
    var CAM_FULL = [104, 222, 1], CAM_STIGMA = [105, 58, 3.3], CAM_OVULE = [123, 292, 4.2], CAM_SEEDS = [104, 292, 1.48], CAM_FRUIT = [104, 236, .98];
    function mixCam(p, q, k) {
      k = clamp01(k);
      var sc = p[2] * Math.pow(q[2] / p[2], k);
      /* move the centre as fast as the view narrows, so the thing zoomed into stays in view */
      var kc = Math.abs(q[2] - p[2]) < 1e-6 ? k : (1 / p[2] - 1 / sc) / (1 / p[2] - 1 / q[2]);
      return [lerp(p[0], q[0], kc), lerp(p[1], q[1], kc), sc];
    }
    function tipOf(tb, t) { return at(tb.path, tubeLen(tb, t)); }
    function camAt(t) {
      if (t <= 3) return CAM_FULL;
      if (t <= 5) return mixCam(CAM_FULL, CAM_STIGMA, ease(seg(t, 3, 5)));
      if (t <= 6) return CAM_STIGMA;
      var c;
      if (t < T5) {
        var tip = tipOf(A, Math.min(t, A.t1));
        var zoom = lerp(lerp(3.3, 2.7, ease(seg(t, 6, 7.6))), 1.6, ease(seg(t, T_STYLE - .5, T_STYLE + 1.6)));
        var lead = lerp(30, 50, ease(seg(t, T_STYLE - .5, T_STYLE + 1.6)));
        var follow = [lerp(104, tip.x, .25), tip.y + lead, zoom];
        c = mixCam(CAM_STIGMA, follow, ease(seg(t, 6, 7)));
        c = mixCam(c, CAM_OVULE, ease(seg(t, A.t1 - 2.5, A.t1 + .3)));
        return c;
      }
      if (t < T6) return mixCam(CAM_OVULE, CAM_SEEDS, ease(seg(t, T5, T5 + 1.6)));
      return mixCam(CAM_SEEDS, CAM_FRUIT, ease(seg(t, T6, T6 + 1.7)));
    }

    /* ----- the state at time t ----- */
    function grainAt(i, t) {
      var G = GRAINS[i], u = seg(t, G.drop, G.land);
      var x = G.x + G.sway * Math.sin(u * Math.PI * 2.2) * (1 - u);
      var y = lerp(-42, G.y, .5 - .5 * Math.cos(Math.PI * u));
      var rot = 110 * (1 - ease(u));
      var squash = t > G.land ? 1 - .08 * Math.sin(Math.PI * seg(t, G.land, G.land + .3)) : 1;
      var swell = 1 + .1 * ease(seg(t, 4.6, 5.6));
      return { x: x, y: y, rot: rot, sx: swell / Math.sqrt(squash), sy: swell * squash, s: swell, on: u > 0 };
    }
    function inGrain(gp, dx, dy) {                   /* a point inside a grain, turning with it */
      var r = gp.rot * Math.PI / 180;
      return { x: gp.x + (dx * Math.cos(r) - dy * Math.sin(r)) * gp.s, y: gp.y + (dx * Math.sin(r) + dy * Math.cos(r)) * gp.s };
    }
    function ovaryAt(t) {
      var g = lerp(0, .3, ease(seg(t, T5 + .9, T5 + 5.2))) + .7 * ease(seg(t, T6 + .5, T6 + 5.4));
      var rx = 62 + 26 * g, ry = 98 + 22 * g, wall = 10 + 6 * g;
      return { g: g, rx: rx, ry: ry, wall: wall, cy: 390 - ry, top: 390 - 2 * ry, ripe: ease(seg(t, T6 + 2, T6 + 5.8)) };
    }
    function ovuleAt(i, t, ov) {                     /* where an ovule (or seed) is, and how big */
      var O = OVULES[i];
      var sg = lerp(0, .4, ease(seg(t, T5 + .9, T5 + 5.2))) + .6 * ease(seg(t, T6 + .5, T6 + 5.4));
      return { x: 104 + (O.cx - 104) * ov.rx / 62, y: ov.cy + (O.cy - 292) * ov.ry / 98, s: 1 + .45 * sg, dir: O.dir };
    }
    function toWorld(op, u, v) { return { x: op.x + op.dir * u * op.s, y: op.y + v * op.s }; }
    function elli(cx, cy, rx, ry) { return 'M' + n4(cx - rx) + ' ' + n4(cy) + 'A' + n4(rx) + ' ' + n4(ry) + ' 0 1 0 ' + n4(cx + rx) + ' ' + n4(cy) + 'A' + n4(rx) + ' ' + n4(ry) + ' 0 1 0 ' + n4(cx - rx) + ' ' + n4(cy) + 'Z'; }
    function nuc(el, x, y, rx, ry, deg, op) {
      show(el, op);
      if (op > .004) set(el, { rx: n4(Math.max(.05, rx)), ry: n4(Math.max(.05, ry)), transform: 'translate(' + n4(x) + ' ' + n4(y) + ') rotate(' + n4(deg) + ')' });
    }
    function lens(el, x, y, rx, ry, deg, op) {        /* a spindle-shaped cell */
      show(el, op);
      if (op > .004) set(el, { d: 'M0 ' + n4(-ry) + 'Q' + n4(rx * 2) + ' 0 0 ' + n4(ry) + 'Q' + n4(-rx * 2) + ' 0 0 ' + n4(-ry) + 'Z', transform: 'translate(' + n4(x) + ' ' + n4(y) + ') rotate(' + n4(deg) + ')' });
    }

    var ib = false, S = {};                          /* S: the frame just drawn, for the labels */
    function render(t) {
      var cam = camAt(t), ov = ovaryAt(t), g = ov.g, ripe = ov.ripe;
      var wither = ease(seg(t, T6 + .3, T6 + 3.6));
      S = { t: t, cam: cam, ov: ov, ovules: [], grains: [], nuc: [], wither: wither };
      set(R.cam, { transform: 'matrix(' + n4(cam[2]) + ' 0 0 ' + n4(cam[2]) + ' ' + n4(VX + VW / 2 - cam[2] * cam[0]) + ' ' + n4(VY + VH / 2 - cam[2] * cam[1]) + ')' });

      /* stalk, sepals, receptacle */
      var rw = 30 + 6 * g;
      set(R.stalk, { d: 'M' + n2(104 - 6 - g) + ' 392C' + n2(104 - 5.5 - g) + ' 420 ' + n2(104 - 5.5) + ' 440 ' + n2(104 - 5.5) + ' 470L' + n2(104 + 5.5) + ' 470C' + n2(104 + 5.5) + ' 440 ' + n2(104 + 5.5 + g) + ' 420 ' + n2(104 + 6 + g) + ' 392Z' });
      set(R.sepals, { d: 'M' + n2(104 - rw + 6) + ' 396C' + n2(80 - 10 * g) + ' 392 60 380 ' + n2(40 - 8 * g) + ' ' + n2(368 - 6 * g) + 'C' + n2(58 - 6 * g) + ' 386 80 400 ' + n2(104 - rw + 12) + ' 400Z' +
                         'M' + n2(104 + rw - 6) + ' 396C' + n2(128 + 10 * g) + ' 392 148 380 ' + n2(168 + 8 * g) + ' ' + n2(368 - 6 * g) + 'C' + n2(150 + 6 * g) + ' 386 128 400 ' + n2(104 + rw - 12) + ' 400Z' });
      set(R.recep, { cx: 104, cy: 393, rx: n2(rw), ry: n2(9 + g) });

      /* the ovary wall, becoming the fruit wall */
      set(R.wall, { d: elli(104, ov.cy, ov.rx, ov.ry), stroke: mixc(C.wallLine[0], C.wallLine[1], ripe) });
      R.go0.setAttribute('stop-color', mixc(C.wall[0], C.wall[1], ripe));
      R.go1.setAttribute('stop-color', mixc(C.wallDark[0], C.wallDark[1], ripe));
      var hr = ov.rx * .78, hy = ov.cy - ov.ry * .55;
      set(R.hl, { d: 'M' + n2(104 - hr * .9) + ' ' + n2(hy + ov.ry * .25) + 'Q' + n2(104 - hr) + ' ' + n2(hy - ov.ry * .12) + ' ' + n2(104 - hr * .55) + ' ' + n2(hy - ov.ry * .3), 'stroke-opacity': n2(.12 + .3 * ripe) });

      /* style and stigma: fixed until the fruit forms, then they wither to a stub */
      var sLen = 124 * (1 - .8 * wither), sw = 1 - .45 * wither, base = ov.top + 2, top = base - sLen, ht = 8 * sw, hb = 11 * sw;
      var yb = ov.top + 14;
      set(R.stylefill, { d: 'M' + n2(104 - ht) + ' ' + n2(top - 2) + 'C' + n2(104 - ht) + ' ' + n2(lerp(top, yb, .55)) + ' ' + n2(104 - hb * .9) + ' ' + n2(yb - 16) + ' ' + n2(104 - hb - 4) + ' ' + n2(yb) +
                              'L' + n2(104 + hb + 4) + ' ' + n2(yb) + 'C' + n2(104 + hb * .9) + ' ' + n2(yb - 16) + ' ' + n2(104 + ht) + ' ' + n2(lerp(top, yb, .55)) + ' ' + n2(104 + ht) + ' ' + n2(top - 2) + 'Z' });
      set(R.styleedge, { d: 'M' + n2(104 - ht) + ' ' + n2(top - 2) + 'C' + n2(104 - ht) + ' ' + n2(lerp(top, yb, .55)) + ' ' + n2(104 - hb * .9) + ' ' + n2(yb - 16) + ' ' + n2(104 - hb - 4) + ' ' + n2(yb) +
                              'M' + n2(104 + ht) + ' ' + n2(top - 2) + 'C' + n2(104 + ht) + ' ' + n2(lerp(top, yb, .55)) + ' ' + n2(104 + hb * .9) + ' ' + n2(yb - 16) + ' ' + n2(104 + hb + 4) + ' ' + n2(yb),
                         stroke: mixc(C.styleLine[0], C.styleLine[1], wither) });
      set(R.styleclip, { y: n2(top - 40), height: n2(ov.top + 3 - (top - 40)) });
      R.gs0.setAttribute('stop-color', mixc(C.styleDark[0], C.styleDark[1], wither));
      R.gs1.setAttribute('stop-color', mixc(C.style[0], C.style[1], wither));
      R.gs2.setAttribute('stop-color', mixc(C.styleDark[0], C.styleDark[1], wither));
      var lean = -7 * wither;
      R.style.setAttribute('transform', 'rotate(' + n4(lean) + ' 104 ' + n4(base) + ')');
      var ss = 1 - .55 * wither, sb = [104 + (top - base) * Math.sin(lean * Math.PI / 180) * -1, base + (top - base) * Math.cos(lean * Math.PI / 180)];
      set(R.stigma, { transform: 'translate(' + n4(sb[0]) + ' ' + n4(sb[1] + 2 * ss) + ') rotate(' + n4(lean) + ') scale(' + n4(ss) + ') translate(-104 -74)' });
      set(R.stigpath, { fill: mixc(C.stig[0], C.stig[1], wither), stroke: mixc(C.stigLine[0], C.stigLine[1], wither) });
      R.pap.forEach(function (p) { set(p, { fill: mixc(C.pap[0], C.pap[1], wither), stroke: mixc(C.stigLine[0], C.stigLine[1], wither), 'stroke-width': '.5' }); });

      /* inside the ovary */
      var lrx = ov.rx - ov.wall, lry = ov.ry - ov.wall, locTop = ov.cy - lry, locBot = ov.cy + lry, cw = 6 + g;
      set(R.locule, { d: elli(104, ov.cy, lrx, lry), fill: mixc(C.loc[0], C.loc[1], ripe), stroke: mixc('#BFD79A', '#E9A77D', ripe) });
      var tw = 5.4 * sw;
      set(R.stract, { d: 'M' + n2(104 - tw * .85) + ' ' + n2(top + 3) + 'L' + n2(104 + tw * .85) + ' ' + n2(top + 3) + 'L' + n2(104 + tw) + ' ' + n2(yb) + 'L' + n2(104 - tw) + ' ' + n2(yb) + 'Z',
                      fill: mixc(C.tract, C.style[1], wither) });
      set(R.tract, { d: 'M' + n2(104 - cw) + ' ' + n2(locTop - 1) + 'L' + n2(104 + cw) + ' ' + n2(locTop - 1) + 'L' + n2(104 + cw) + ' ' + n2(locBot - 6) +
                             'Q104 ' + n2(locBot + 2) + ' ' + n2(104 - cw) + ' ' + n2(locBot - 6) + 'Z',
                     fill: mixc(C.col[0], C.col[1], ripe) });

      var coat = ease(seg(t, T5 + .9, T5 + 4.6)), coat2 = ease(seg(t, T6 + 1, T6 + 5));
      var emb = seg(t, T5 + .9, T5 + 4.8);
      OVULES.forEach(function (O, i) {
        var op = ovuleAt(i, t, ov); S.ovules.push(op);
        var tb = TUBES.filter(function (x) { return x.o === i; })[0];
        R['ov' + i].setAttribute('transform', 'translate(' + n4(op.x) + ' ' + n4(op.y) + ') scale(' + n4(op.s * op.dir) + ' ' + n4(op.s) + ')');
        var colX = 104 - op.dir * (cw - 1.5), at1 = toWorld(op, 9, 9.5);
        var fd = 'M' + n2(colX) + ' ' + n2(op.y + 11.5 * op.s) + 'Q' + n2(op.x + op.dir * 15 * op.s) + ' ' + n2(op.y + 12 * op.s) + ' ' + n2(at1.x) + ' ' + n2(at1.y);
        set(R['fun' + i], { d: fd, stroke: mixc('#9DC174', '#DE9A6E', ripe), 'stroke-width': n2(5 * op.s) });
        set(R['funin' + i], { d: fd, stroke: mixc(C.col[0], C.col[1], ripe), 'stroke-width': n2(3.6 * op.s) });
        R['body' + i].setAttribute('fill', mixc(C.ovBody[0], C.ovBody[1], coat));
        R['canal' + i].setAttribute('fill', mixc(C.loc[0], C.loc[1], ripe));
        var gapA = lerp(16, 5, coat) * Math.PI / 180;
        function arc(rx, ry) { var x = n2(rx * Math.cos(gapA)), y = n2(ry * Math.sin(gapA)); return 'M' + x + ' ' + y + 'A' + rx + ' ' + ry + ' 0 1 1 ' + x + ' ' + (-y); }
        set(R['integ' + i], { d: arc(17, 12), stroke: mixc(mixc(C.integ[0], C.integ[1], coat), '#7A4A22', coat2), 'stroke-width': n2(2.1 + 1 * coat) });
        set(R['integin' + i], { d: arc(13.8, 9.2), stroke: mixc(C.integIn[0], C.integIn[1], coat) });
        R['canal' + i].setAttribute('height', n2(lerp(3.6, 1.4, coat))); R['canal' + i].setAttribute('y', n2(-lerp(3.6, 1.4, coat) / 2));
        show(R['integin' + i], 1 - .75 * coat);
        show(R['sac' + i], 1 - seg(emb, .1, .6));

        /* fertilisation, in the ovule's own coordinates */
        var f = ease(seg(t, tb.fuse0, tb.fuse1)), f2 = ease(seg(t, tb.fuse0 + .25, tb.fuse1 + .25));
        var gone = seg(emb, 0, .35);
        show(R['egg' + i], 1 - gone);
        set(R['eggn' + i], { r: n2(lerp(1.45, 1.95, f)), fill: mixc(C.eggN, C.zyg, f) });
        show(R['eggn' + i], 1 - gone);
        var pulse = seg(t, tb.fuse0, tb.fuse1 + .5), ring = seg(t, tb.fuse1 - .2, tb.fuse1 + 1.1);
        set(R['glow' + i], { r: n2(4.5 + 2.5 * ease(pulse)) });
        show(R['glow' + i], pulse > 0 && pulse < 1 ? Math.sin(Math.PI * pulse) : 0);
        set(R['ring' + i], { r: n2(2.2 + 9 * ease(ring)), 'stroke-width': n2(.9 * (1 - ring) + .15) });
        show(R['ring' + i], ring > 0 && ring < 1 ? .85 * (1 - ring) : 0);
        show(R['pol' + i + 'a'], ib ? 1 - f2 : 0); show(R['pol' + i + 'b'], ib ? 1 - f2 : 0);
        R['pol' + i + 'a'].setAttribute('cy', n2(-1.3 * (1 - f2))); R['pol' + i + 'b'].setAttribute('cy', n2(1.3 * (1 - f2)));
        set(R['endo' + i], { r: n2(lerp(1, 1.7, f2)) });
        show(R['endo' + i], ib ? f2 * (1 - seg(t, T5 + 1.2, T5 + 3.2)) : 0);

        /* the zygote develops into an embryo: two cotyledons and the root end at the micropyle */
        var E = ease(emb), ecx = lerp(7.2, -.8, E), erx = lerp(2.4, 12.3, E), ery = lerp(2.4, 7.4, E);
        show(R['emb' + i], seg(emb, .12, .4));
        set(R['cot' + i], { cx: n2(ecx), rx: n2(erx), ry: n2(ery) });
        set(R['split' + i], { d: 'M' + n2(ecx - erx * .92) + ' 0L' + n2(ecx + erx * .7) + ' 0', opacity: n2(seg(emb, .45, .8)) });
        set(R['rad' + i], { cx: n2(Math.min(ecx + erx * .78, 10.6)), cy: n2(ery * .32), opacity: n2(seg(emb, .5, .85)) });
      });

      /* the pollen grains */
      GRAINS.forEach(function (G, i) {
        var gp = grainAt(i, t); S.grains.push(gp);
        var gel = R['gr' + i];
        show(gel, gp.on ? 1 - seg(t, T6, T6 + .8) : 0);
        gel.setAttribute('transform', 'translate(' + n4(gp.x) + ' ' + n4(gp.y) + ') rotate(' + n4(gp.rot) + ') scale(' + n4(gp.sx) + ' ' + n4(gp.sy) + ')');
      });

      /* the tubes and what travels in them */
      var tubesOp = 1 - seg(t, T5 + .1, T5 + 1.2);
      TUBES.forEach(function (tb, i) {
        var L = tubeLen(tb, t), tip = at(tb.path, L), d = upto(tb.path, L), gp = S.grains[tb.g];
        set(R['tw' + i], { d: d }); set(R['ti' + i], { d: d });
        show(R['tw' + i], d ? tubesOp : 0); show(R['ti' + i], d ? tubesOp : 0);
        var pop = seg(t, tb.burst, tb.burst + .9);
        set(R['pop' + i], { cx: n2(tip.x - Math.cos(tip.a) * .5), cy: n2(tip.y - Math.sin(tip.a) * .5), r: n2(1.4 + 2.4 * ease(pop)) });
        show(R['pop' + i], pop > 0 && pop < 1 ? (1 - pop) * .9 : 0);
        var deg = tip.a * 180 / Math.PI - 90;
        function behind(back, gx, gy, k0, k1) {      /* in the grain, then just behind the tip */
          var inG = inGrain(gp, gx, gy), p = at(tb.path, Math.max(0, L - back)), k = seg(L, k0, k1);
          return { x: lerp(inG.x, p.x, k), y: lerp(inG.y, p.y, k), k: k, deg: p.a * 180 / Math.PI - 90 };
        }
        var eggW = toWorld(S.ovules[tb.o], 7.2, 0), cenW = toWorld(S.ovules[tb.o], -1.5, 0);
        var mv = ease(seg(t, tb.move0, tb.move1)), mv2 = ease(seg(t, tb.move0 + .25, tb.move1 + .25));
        var f = ease(seg(t, tb.fuse0, tb.fuse1)), f2 = ease(seg(t, tb.fuse0 + .25, tb.fuse1 + .25));
        if (!ib) {
          var p = behind(5.5, .5, 1.9, 4, 14);
          var x = lerp(p.x, eggW.x, mv), y = lerp(p.y, eggW.y, mv);
          var rx = lerp(lerp(2.2, 1.15, p.k), 1.5, mv) * (1 - f), ry = lerp(lerp(1.8, 2.6, p.k), 1.5, mv) * (1 - f);
          nuc(R['pn' + i], x, y, rx, ry, lerp(p.deg, 0, mv), gp.on && f < 1 ? 1 : 0);
          S.nuc.push({ x: x, y: y, on: gp.on && f < 1 });
          [R['tn' + i], R['gc' + i], R['gn' + i + 'a'], R['gn' + i + 'b'], R['m' + i + 'a'], R['m' + i + 'b']].forEach(function (el) { show(el, 0); });
        } else {
          show(R['pn' + i], 0);
          var tn = behind(3.2, -1.6, 1.2, 3, 11);
          nuc(R['tn' + i], tn.x, tn.y, lerp(2.5, 1.25, tn.k), lerp(2.1, 3, tn.k), lerp(gp.rot + 20, tn.deg, tn.k), gp.on ? 1 - seg(t, tb.burst, tb.burst + .8) : 0);
          var dv = seg(t, tb.div, tb.div + .9), sep = 1.8 * ease(seg(dv, .35, 1));
          var gc = behind(8.8, 3.3, -.6, 8, 18);
          var inGdeg = gp.rot - 15;
          lens(R['gc' + i], gc.x, gc.y, lerp(.9, 1.1, gc.k), lerp(3.4, 3.6, gc.k) + 1.8 * ease(dv), lerp(inGdeg, gc.deg, gc.k), gp.on ? 1 - seg(dv, .7, 1) : 0);
          [['a', 1], ['b', -1]].forEach(function (q) {
            var el = R['gn' + i + q[0]], gdeg = lerp(inGdeg, gc.deg, gc.k), ga = gdeg * Math.PI / 180 + Math.PI / 2;
            nuc(el, gc.x + Math.cos(ga) * sep * q[1], gc.y + Math.sin(ga) * sep * q[1], .6, 1.35, gdeg,
                gp.on ? (q[0] === 'a' ? 1 : seg(dv, .3, .4)) * (1 - seg(dv, .7, 1)) : 0);
          });
          var ma = behind(7, 2, -1.4, 8, 18), mb = behind(10.6, 2, -1.4, 8, 18);
          var ax = lerp(ma.x, eggW.x, mv), ay = lerp(ma.y, eggW.y, mv), bx = lerp(mb.x, cenW.x, mv2), by = lerp(mb.y, cenW.y, mv2);
          nuc(R['m' + i + 'a'], ax, ay, lerp(1.05, 1.4, mv) * (1 - f), lerp(2, 1.4, mv) * (1 - f), lerp(ma.deg, 0, mv), gp.on && f < 1 ? seg(dv, .7, 1) : 0);
          nuc(R['m' + i + 'b'], bx, by, lerp(1.05, 1.2, mv2) * (1 - f2), lerp(2, 1.2, mv2) * (1 - f2), lerp(mb.deg, 0, mv2), gp.on && f2 < 1 ? seg(dv, .7, 1) : 0);
          S.nuc.push({ tn: tn, gc: gc, ma: { x: ax, y: ay }, mb: { x: bx, y: by }, div: dv, on: gp.on });
        }
      });
      drawLabels(t);
    }

    /* ----- labels: in the margins, ruled horizontally, one side at a time ----- */
    var FONT = 13, FAMILY = 'Calibri, Carlito, "Segoe UI", system-ui, -apple-system, "Helvetica Neue", sans-serif', ctx = null, widths = {};
    function textW(s) {
      var key = FONT + '|' + s;
      if (widths[key] == null) {
        try { ctx = ctx || document.createElement('canvas').getContext('2d'); ctx.font = '600 ' + FONT + 'px ' + FAMILY; widths[key] = ctx.measureText(s).width; }
        catch (e) { widths[key] = s.length * FONT * .53; }
      }
      return widths[key];
    }
    function wrap(text, room) {
      var words = text.split(' '), lines = [], cur = '';
      words.forEach(function (w) { if (!cur) cur = w; else if (textW(cur + ' ' + w) <= room) cur += ' ' + w; else { lines.push(cur); cur = w; } });
      if (cur) lines.push(cur);
      return lines;
    }
    function ovaryEdge(side) { var ov = S.ov, y = S.cam[1], dy = (y - ov.cy) / ov.ry, hw = ov.rx * Math.sqrt(Math.max(0, 1 - dy * dy)); return { x: side === 'L' ? 104 - hw + 5 : 104 + hw - 5, y: y }; }
    /* level with the middle of the view, but never below the style's own base */
    function styleEdge(side) { var y = Math.min(S.cam[1], S.ov.top - 10); return { x: side === 'L' ? 104 - 8.6 - (y - 72) * .012 : 104 + 8.6 + (y - 72) * .012, y: y }; }
    function ovW(i, u, v) { return toWorld(S.ovules[i], u, v); }
    var LABELS = [
      /* the carpel, before anything happens */
      { tx: 'stigma', side: 'L', t0: -1, t1: 1.1, at: function () { return { x: 79, y: 62 }; } },
      { tx: 'style', side: 'R', t0: -1, t1: 1.1, at: function () { return { x: 112.2, y: 132 }; } },
      { tx: 'ovary', side: 'L', t0: -1, t1: 1.1, at: function () { return { x: 46, y: 292 }; } },
      { tx: 'ovule', side: 'R', t0: -1, t1: 1.1, at: function () { return ovW(1, -14, -6.8); } },
      /* 1 pollination */
      { tx: 'stigma', side: 'L', t0: 3.4, t1: 9, at: function () { return { x: 79, y: 62 }; } },
      { tx: 'pollen grain', side: 'R', t0: 3.2, t1: 7.4, layer: 'core', at: function () { var g = S.grains[0]; return { x: g.x + 7.6 * g.s, y: g.y }; } },
      { tx: 'pollen grain', side: 'R', t0: 3.2, t1: 4.7, layer: 'ib', at: function () { var g = S.grains[0]; return { x: g.x + 7.6 * g.s, y: g.y }; } },
      { tx: 'tube nucleus', side: 'R', t0: 4.9, t1: A.t1 - 2.2, layer: 'ib', dot: C.tubeN, at: function () { var n = S.nuc[0].tn; return { x: n.x - 1.2, y: n.y }; } },
      { tx: 'generative cell', side: 'R', t0: 4.9, t1: A.div + .5, layer: 'ib', dot: C.male, at: function () { var n = S.nuc[0].gc; return { x: n.x + 1.4, y: n.y }; } },
      /* 2 the tube grows */
      { tx: 'style', side: 'L', t0: 7.6, t1: T_STYLE + .4, at: function () { return styleEdge('L'); } },
      { tx: 'pollen tube', side: 'R', t0: 6.9, t1: A.t1 + .5, at: function () { var L = tubeLen(A, S.t), p = at(A.path, Math.max(8, L - 40)); return { x: p.x + 1.6, y: p.y }; } },
      { tx: 'pollen nucleus', side: 'R', t0: 7.6, t1: A.t1 - 2.2, layer: 'core', dot: C.male, at: function () { var n = S.nuc[0]; return { x: n.x + 1.4, y: n.y }; } },
      { tx: 'two male gametes', side: 'R', t0: A.div + .8, t1: A.t1 - 2.2, layer: 'ib', dot: C.male, at: function () { var n = S.nuc[0]; return { x: (n.ma.x + n.mb.x) / 2 + 1.4, y: (n.ma.y + n.mb.y) / 2 }; } },
      /* 3 into an ovule */
      { tx: 'ovary', side: 'L', t0: T_STYLE + .3, t1: A.t1 - 1.2, at: function () { return ovaryEdge('L'); } },
      { tx: 'ovule', side: 'R', t0: T_STYLE + 1.6, t1: A.t1 + .6, at: function () { return ovW(1, -14, -6.8); } },
      { tx: 'micropyle', side: 'L', t0: A.t1 - 1.5, t1: A.burst + .9, at: function () { return ovW(1, 17.2, 2.4); } },
      /* 4 fertilisation */
      { tx: 'pollen nucleus', side: 'L', t0: A.t1 - 1.6, t1: A.fuse0 + .35, layer: 'core', dot: C.male, at: function () { var n = S.nuc[0]; return { x: n.x - 1.4, y: n.y + 1.2 }; } },
      { tx: 'male gamete', side: 'L', t0: A.t1 - 1.6, t1: A.fuse0 + .35, layer: 'ib', dot: C.male, at: function () { var n = S.nuc[0].ma; return { x: n.x - 1.4, y: n.y + 1.2 }; } },
      { tx: 'nucleus of the female gamete', side: 'R', t0: A.t1 + .4, t1: A.fuse1 - .2, dot: C.eggN, at: function () { return ovW(1, 7.2, -1.2); } },
      { tx: 'zygote', side: 'R', t0: A.fuse1 - .2, t1: T5 + 1.2, at: function () { return ovW(1, 7.2, -3.1); } },
      { tx: 'endosperm nucleus', side: 'R', t0: A.fuse1 + .25, t1: T5 + .9, layer: 'ib', dot: C.endo, at: function () { return ovW(1, -1.5, 1.6); } },
      /* 5 the ovule becomes a seed */
      { tx: 'seed coat', side: 'L', t0: T5 + 2.2, t1: T6 + .6, at: function () { return ovW(0, -16.8, 1.5); } },
      { tx: 'seed', side: 'R', t0: T5 + 1.8, t1: T6 + .6, at: function () { return ovW(1, -15.5, -5); } },
      { tx: 'embryo', side: 'L', t0: T5 + 3, t1: T6 + .6, at: function () { var o = S.ovules[2]; return toWorld(o, -7, 2); } },
      /* 6 the ovary becomes the fruit */
      { tx: 'withered stigma and style', side: 'R', t0: T6 + 2.6, t1: END + 9, at: function () { var ov = S.ov; return { x: 104 + 5, y: ov.top - 14 * (1 - .8 * S.wither) - 4 }; } },
      { tx: 'fruit', side: 'L', t0: T6 + 2, t1: END + 9, at: function () { var ov = S.ov; return { x: 104 - ov.rx * .96, y: ov.cy + ov.ry * .28 }; } },
      { tx: 'seeds', side: 'R', t0: T6 + 2.4, t1: END + 9, at: function () { return ovW(1, -13, -8); } }
    ];
    function drawLabels(t) {
      var cam = S.cam, list = [], lh = FONT * 1.16, gap = 5, seen = {};
      /* Reduce motion (Daniel, 9 Nov 2026: "Nothing should disappear"): a step's still names every part named at any
         moment of the step, where that part is in the still (stillK: the step whose still this is) */
      var sa = stillK > -1 ? STEPS[stillK].t : null, sz = stillK > -1 ? segEnd(stillK) : null;
      LABELS.forEach(function (lb) {
        if (lb.layer === 'core' && ib) return;
        if (lb.layer === 'ib' && !ib) return;
        var op = sa != null ? (lb.t0 < sz && lb.t1 > sa && !seen[lb.tx] ? 1 : 0) : Math.min(seg(t, lb.t0, lb.t0 + .35), 1 - seg(t, lb.t1 - .35, lb.t1));
        if (op > .01) seen[lb.tx] = 1;
        if (op <= .01) return;
        var w = lb.at(), sx = VX + VW / 2 + cam[2] * (w.x - cam[0]), sy = VY + VH / 2 + cam[2] * (w.y - cam[1]);
        var inX = Math.min(sx - VX, VX + VW - sx), inY = Math.min(sy - VY, VY + VH - sy);
        if (inX < 2 || inY < 2) return;
        op *= Math.min(1, inX / 12, inY / 12);
        var lines = wrap(lb.tx, GUT - (lb.dot ? 22 : 12) - 4);
        list.push({ side: lb.side, sx: sx, sy: sy, ly: sy, op: op, lines: lines, h: lines.length * lh, dot: lb.dot });
      });
      var out = '';
      ['L', 'R'].forEach(function (side) {
        var it = list.filter(function (x) { return x.side === side; }).sort(function (a, b) { return a.sy - b.sy; }), i;
        /* Two labels only keep each other at a distance as much as both are showing. When one fades
           out, the other slides back to its own part over the same third of a second, instead of
           jumping there in one frame (up to 28 px). */
        function room(p, q) { return (p.h / 2 + gap + q.h / 2) * Math.min(p.op, q.op); }
        if (it.length && it[0].ly < 3 + it[0].h / 2) it[0].ly = 3 + it[0].h / 2;
        for (i = 1; i < it.length; i++) { var lo = it[i - 1].ly + room(it[i - 1], it[i]); if (it[i].ly < lo) it[i].ly = lo; }
        for (i = it.length - 1; i >= 0; i--) {
          var hi = i === it.length - 1 ? H - 4 - it[i].h / 2 : it[i + 1].ly - room(it[i], it[i + 1]);
          if (it[i].ly > hi) it[i].ly = hi;
        }
        it.forEach(function (x) {
          var ex = side === 'L' ? VX : VX + VW, dir = side === 'L' ? -1 : 1;
          var bend = Math.abs(x.ly - x.sy) > .5;
          var d = 'M' + n2(x.sx) + ' ' + n2(x.sy) + 'L' + n2(ex + dir * 2) + ' ' + n2(x.sy) + (bend ? 'L' + n2(ex + dir * 7) + ' ' + n2(x.ly) : '') + 'L' + n2(ex + dir * 9) + ' ' + n2(x.ly);
          var tx = ex + dir * (x.dot ? 20 : 12), anchor = side === 'L' ? 'end' : 'start';
          var y0 = x.ly - x.h / 2 + FONT * .82;
          out += '<g opacity="' + n2(x.op) + '">' +
            '<path class="pt__leadhalo" d="' + d + '"/><path class="pt__lead" d="' + d + '"/>' +
            '<circle class="pt__pin" cx="' + n2(x.sx) + '" cy="' + n2(x.sy) + '" r="1.7"/>' +
            (x.dot ? '<circle cx="' + n2(ex + dir * 14) + '" cy="' + n2(x.ly) + '" r="3.6" fill="' + x.dot + '" stroke="#FFFFFF" stroke-width="1"/>' : '') +
            '<text class="pt__lab" x="' + n2(tx) + '" y="' + n2(y0) + '" text-anchor="' + anchor + '" style="font-size:' + FONT + 'px">' +
            x.lines.map(function (ln, k) { return '<tspan x="' + n2(tx) + '" dy="' + (k ? n2(lh) : 0) + '">' + esc(ln) + '</tspan>'; }).join('') + '</text></g>';
        });
      });
      R.labels.innerHTML = out;
    }

    /* ----- the controls: above the drawing and the steps ----- */
    var bar = h('div', 'pt__bar');
    var play = h('button', 'pt__play'); play.type = 'button';
    var all = h('button', 'pt__all', '<span class="pt__ico" aria-hidden="true">▶▶</span> Play all'); all.type = 'button';
    all.title = 'Play every step without stopping';
    var progBar = h('div', 'pt__prog');
    progBar.setAttribute('aria-hidden', 'true');
    STEPS.forEach(function (st, i) {
      var sgm = h('span', 'pt__seg', '<i></i>');
      sgm.style.flexGrow = (stepEnd(i) - st.t).toFixed(2);
      sgm.addEventListener('click', function () { goStep(i); });
      progBar.appendChild(sgm);
    });
    var count = h('span', 'pt__count');
    bar.appendChild(play); bar.appendChild(all); bar.appendChild(progBar); bar.appendChild(count);
    box.appendChild(bar);

    var wrap2 = h('div', 'pt');
    var now = h('p', 'pt__now'); now.setAttribute('aria-live', 'polite');
    fig.appendChild(now);
    var side = h('div', 'pt__side');
    var steps = h('ol', 'pt__steps');
    /* a step's words, a line per level, each with its mark (the other labs' stepper look: sp__lv) */
    function lvLine(lv, text, extra) {
      return '<span class="sp__lv sp__lv--' + lv + (extra ? ' ' + extra : '') + '"><b class="sp__lvt">' + ({ ig: 'IGCSE', ib: 'IB', bey: 'Beyond' })[lv] + '</b> ' + esc(text) + '</span>';
    }
    STEPS.forEach(function (st, i) {
      var li = h('li', 'pt__step');
      var b = h('button', 'pt__stepb',
        '<span class="pt__num">' + (i + 1) + '</span><span class="pt__txt"><b>' + esc(st.h) + '</b>' +
        (st.tag ? ' <span class="pt__tag">' + esc(st.tag) + '</span>' : '') +
        '<span class="pt__p">' + lvLine('ig', st.p) +
        (st.ib ? lvLine('ib', st.ib, 'pt__stepib') : '') + (st.bey ? lvLine('bey', st.bey, 'pt__stepib') : '') + '</span></span>');
      b.type = 'button';
      b.addEventListener('click', function () { goStep(i); });
      li.appendChild(b); steps.appendChild(li);
    });
    /* the key to the marks, once, above the steps; IB and Beyond only while the IB layer shows their lines */
    side.appendChild(h('p', 'sp__legend',
      '<span class="sp__lv sp__lv--ig"><b class="sp__lvt">IGCSE</b> in the 0610 syllabus: learn these lines</span>' +
      '<span class="sp__lv sp__lv--ib pt__lgib"><b class="sp__lvt">IB</b> not in the 0610 syllabus; in IB Biology</span>' +
      '<span class="sp__lv sp__lv--bey pt__lgib"><b class="sp__lvt">Beyond</b> in neither syllabus</span>'));
    side.appendChild(steps);

    var more = h('button', 'pt__more'); more.type = 'button'; more.setAttribute('aria-expanded', 'false');
    var panel = h('div', 'pt__ib');
    panel.hidden = true;
    panel.innerHTML =
      '<p class="pt__ibbanner"><b>IB Biology, D3.1.8</b> — how gametes are made inside a pollen grain. Beyond IGCSE 0610.</p>' +
      '<p>The anther makes pollen grains by <b>meiosis</b>, so every nucleus in a grain is haploid. Inside the young grain, the nucleus then divides by <b>mitosis</b>. This makes two cells:</p>' +
      '<ul><li>a large <b>tube cell</b>, with the <b>tube nucleus</b>. This cell grows the pollen tube;</li>' +
      '<li>a small <b>generative cell</b> inside it. The generative cell divides by mitosis again, to make <b>two male gametes</b>.</li></ul>' +
      '<p>The tube nucleus and the male gametes move down near the tip of the growing tube. In most flowering plants the generative cell divides inside the tube, as in the animation. In grasses it divides before the pollen is released from the anther.</p>' +
      '<p>In the ovule, <b>one male gamete fuses with the egg cell</b>, which is the female gamete. This is the fertilisation that makes the zygote.</p>' +
      '<div class="pt__beyond"><b>Beyond IB.</b> The second male gamete fuses with the <b>central cell</b> of the ovule, which usually has two nuclei. This starts the <b>endosperm</b>, a food store for the embryo. Two fusions in one ovule are called <b>double fertilisation</b>. Only flowering plants make their food store this way. Neither IGCSE nor IB asks for it.</div>' +
      '<p class="pt__src">Sources: IB Biology guide (first assessment 2025), D3.1.8 · Clegg, Davis and Talbot, <i>Biology for the IB Diploma</i>, 3rd edition (Hodder, 2023), chapter D3.1 · Brewbaker (1967), <i>American Journal of Botany</i> 54: 1069–1083 — about 70% of the 2,000 species studied release pollen with two cells.</p>';
    function paintMore() {
      more.setAttribute('aria-expanded', ib ? 'true' : 'false');
      more.innerHTML = ib ? '<span class="pt__ibchip">IB</span> Hide the detail inside the pollen grain'
                          : '<span class="pt__ibchip">IB</span> <span class="pt__moreq">Want to know more?</span> A pollen grain has more than one nucleus';
      panel.hidden = !ib;
      wrap2.classList.toggle('is-ib', ib);
    }
    more.addEventListener('click', function () { ib = !ib; paintMore(); render(stillK > -1 ? stillT(stillK) : T); });
    wrap2.appendChild(fig); wrap2.appendChild(side);
    box.appendChild(wrap2);
    /* under both columns, so the explanation reads at a comfortable width */
    box.appendChild(more); box.appendChild(panel);

    /* ----- playing, one step at a time -----
       Each step plays, then waits on its last frame until Next is pressed. Run straight through,
       the steps gave 4 to 6 seconds for 12 to 30 words (47 with the IB line). That is faster than
       an adult reads English silently, about 240 words a minute (Brysbaert 2019), with no time
       left to watch the drawing, and Daniel could not finish reading them. Learner-paced segments
       are also what the research on animations recommends (Mayer and Chandler 2001). "Play all"
       still runs the whole story without stopping, for revision. */
    var T = 0, playing = false, raf = null, last = null, started = false, stopAt = null;
    function segEnd(i) { return i + 1 < STEPS.length ? STEPS[i + 1].t - .02 : END; }
    /* Reduce motion: the step whose still is drawn (-1: none), Play all's timer, and each step's still time: a moment
       whose view holds every part the step names (step 1 before the view closes in on the stigma), else its end */
    var stillK = -1, slideT = null, allMode = false;
    function stillT(i) { return STEPS[i].still != null ? STEPS[i].still : segEnd(i); }
    function atStepEnd() { return started && !playing && stopAt != null && T >= stopAt - 1e-3; }
    function still() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    function paint(t) {
      render(stillK > -1 ? stillT(stillK) : t);
      var k = stepAt(t), done = t >= END - 1e-6;
      Array.prototype.forEach.call(steps.children, function (li, i) {
        li.classList.toggle('is-on', started && i === k);
        li.classList.toggle('is-done', started && (i < k || (done && i === k)));
      });
      Array.prototype.forEach.call(progBar.children, function (sg, i) {
        var a = STEPS[i].t, b = stepEnd(i);
        sg.firstChild.style.width = (started ? clamp01((t - a) / (b - a)) * 100 : 0).toFixed(1) + '%';
        sg.classList.toggle('is-on', started && i === k);
      });
      count.textContent = started ? 'Step ' + (k + 1) + ' of ' + STEPS.length : STEPS.length + ' steps';
      var nowText = started ? 'Step ' + (k + 1) + ': ' + STEPS[k].h + '. IGCSE: ' + STEPS[k].p + (ib && STEPS[k].ib ? ' IB: ' + STEPS[k].ib : '') + (ib && STEPS[k].bey ? ' Beyond: ' + STEPS[k].bey : '') : '';
      if (now.textContent !== nowText) now.textContent = nowText;
      syncPlay();
    }
    function syncPlay() {
      var ended = T >= END - 1e-3, next = atStepEnd() && !ended;
      play.innerHTML = playing ? '<span class="pt__ico" aria-hidden="true">❚❚</span> Pause'
        : ended ? '<span class="pt__ico" aria-hidden="true">↻</span> Play again'
        : !started ? '<span class="pt__ico" aria-hidden="true">▶</span> Play'
        : next ? '<span class="pt__ico" aria-hidden="true">▶</span> Next step'
        : '<span class="pt__ico" aria-hidden="true">▶</span> Resume';
      play.classList.toggle('is-playing', playing);
      play.classList.toggle('is-next', next);
    }
    function stop() {
      playing = false;
      if (raf) cancelAnimationFrame(raf); raf = null;
      if (slideT) { clearTimeout(slideT); slideT = null; }
    }
    /* Play all with Reduce motion: each step's still in turn, held for its step's time; nothing moves inside a still */
    function slides(i) {
      stillK = i; T = segEnd(i); playing = true; paint(T);
      slideT = setTimeout(function () {
        slideT = null;
        if (!box.isConnected) { stop(); return; }
        if (i + 1 < STEPS.length) slides(i + 1); else { playing = false; paint(T); }
      }, Math.max(1500, (stepEnd(i) - STEPS[i].t) * 1000));
    }
    function frame(ts) {
      if (!box.isConnected) { stop(); return; }
      if (last == null) last = ts;
      var lim = stopAt == null ? END : stopAt;
      T = Math.min(lim, T + Math.min(.1, (ts - last) / 1000)); last = ts;
      if (T >= lim) { playing = false; raf = null; paint(T); return; }
      paint(T);
      raf = requestAnimationFrame(frame);
    }
    /* play from one moment to another, then wait there. With Reduce motion there is no movement at all: the step is
       shown as ONE still that names everything the step names (Play all: each step's still in turn). */
    function run(from, to, whole) {
      stop(); watchSize(); started = true; stopAt = to; allMode = !!whole;
      if (still()) { if (whole) slides(stepAt(from)); else { T = to; stillK = stepAt(to); paint(T); } return; }
      stillK = -1;
      T = from; playing = true; last = null; paint(T);
      raf = requestAnimationFrame(frame);
    }
    function goStep(i) { run(STEPS[i].t, segEnd(i)); }
    play.addEventListener('click', function () {
      if (playing) { stop(); paint(T); return; }
      if (!started || T >= END - 1e-3) { goStep(0); return; }
      if (atStepEnd()) { goStep(stepAt(T) + 1); return; }
      run(T, stopAt == null ? segEnd(stepAt(T)) : stopAt, allMode);          /* resume */
    });
    all.addEventListener('click', function () {
      var from = !started || T >= END - 1e-3 ? 0 : atStepEnd() ? STEPS[stepAt(T) + 1].t : T;
      run(from, END, true);
    });

    /* the drawing gets smaller on a phone, so its labels get relatively bigger */
    function fit() {
      var wpx = svg.getBoundingClientRect ? svg.getBoundingClientRect().width : 0;
      var ww = wrap2.getBoundingClientRect ? wrap2.getBoundingClientRect().width : 0;
      if (ww) wrap2.classList.toggle('pt--stack', ww < 560);
      if (!wpx) return;
      var k = wpx / W, font = Math.round(Math.max(13, Math.min(17, 11.5 / k)) * 2) / 2;
      try { var fam = getComputedStyle(document.documentElement).getPropertyValue('--font').trim(); if (fam) FAMILY = fam; } catch (e) {}
      if (font !== FONT) { FONT = font; render(T); }
    }
    /* a removed node reports a size of zero once: let go of it then, and look again on Play */
    var ro = null;
    function watchSize() {
      if (ro || !window.ResizeObserver) return;
      ro = new ResizeObserver(function () { if (!box.isConnected) { ro.disconnect(); ro = null; return; } fit(); });
      ro.observe(wrap2);
    }
    if (window.ResizeObserver) watchSize(); else window.addEventListener('resize', fit);

    box.__onReset = function () { stop(); if (ro) { ro.disconnect(); ro = null; } };
    /* for the headless check (_pt.html): jump straight to a frame, with or without the IB layer */
    box.__seek = function (t, withIb) {
      stop(); stillK = -1;
      if (withIb != null && !!withIb !== ib) { ib = !!withIb; paintMore(); }
      started = t > 0; stopAt = null; T = Math.max(0, Math.min(END, t)); paint(T);
      return { steps: STEPS.map(function (st) { return Math.round(st.t * 100) / 100; }), end: END };
    };

    paintMore();
    paint(0);
    box.__filmSteps = STEPS.length;            /* its card's heading: "Animation · 6 steps" (app.js filmCard) */
    return box;
  }

  /* ---------- the plant's column, and who is standing in it ----------
     Three things now want the same place: the Read the plant viewer, the auxin experiments, and the
     station photographs that should appear beside the words the reader has reached. Two of them can
     be level with the reader at the same time, and #simHost holds exactly one thing, so one arbiter
     owns it. Every claim says whether it is able (its layout has room), and whether the reader is
     level with it; the arbiter stages the claim nearest the middle of the reading area, and a higher
     rank wins over a lower one, so the interactive viewer always beats a photograph. ---------- */
  var STAGE = (function () {
    var claims = [], holder = null;
    function scrollerOf(el) {
      var n = el && el.parentNode;
      while (n && n.nodeType === 1) {
        var st = window.getComputedStyle(n);
        if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight + 4) return n;
        n = n.parentNode;
      }
      return null;
    }
    function band(c) {
      var sc = scrollerOf(c.box), t = 0, b = window.innerHeight || 800;
      if (sc) { var q = sc.getBoundingClientRect(); t = q.top; b = q.bottom; }
      return [t, b];
    }
    function dist(c) {
      var el = (c.watch && c.watch()) || c.box, r = el.getBoundingClientRect(), tb = band(c);
      return Math.abs((r.top + r.bottom) / 2 - (tb[0] + tb[1]) / 2) - (c.rank || 0) * 1e6;
    }
    function choose() {
      var best = null, bestD = Infinity;
      for (var i = claims.length - 1; i >= 0; i--) {
        var c = claims[i];
        if (!c.box.isConnected) { claims.splice(i, 1); if (holder === c) holder = null; continue; }
        if (!c.wants || (c.able && !c.able())) continue;
        var d = dist(c);
        if (d < bestD) { bestD = d; best = c; }
      }
      return best;
    }
    function apply() {
      var win = choose();
      if (win === holder) return;
      var ref = (win || holder || {}).box, sc = ref && scrollerOf(ref);
      var before = ref && ref.isConnected ? ref.getBoundingClientRect().top : 0;
      var old = holder;
      holder = win;
      if (old && old.off) old.off();
      if (win && win.on) win.on();
      if (global.Plate && global.Plate.stageSim) global.Plate.stageSim(!!win);
      /* staging can change the height of the strip above the words: correct the scroll by what moved */
      if (sc && ref && ref.isConnected) {
        var moved = ref.getBoundingClientRect().top - before;
        if (Math.abs(moved) > 1) sc.scrollTop += moved;
      }
    }
    /* Two drawings in ONE open card both want the column (Rate and gas exchange: Count the bubbles and the indicator
       tubes). The arbiter then gives it to the one nearer the middle of the reading area, and looks again as the reader
       scrolls through the card. Claims that follow the reader (not in a card) are left to their observers. */
    var tick = 0;
    function rechoose() {
      tick = 0;
      var n = 0;
      for (var i = 0; i < claims.length; i++) if (claims[i].card && claims[i].wants) n++;
      if (n > 1) apply();
    }
    document.addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(rechoose); }, { passive: true, capture: true });
    return {
      add: function (c) { c.wants = false; claims.push(c); return c; },
      drop: function (c) {
        var i = claims.indexOf(c); if (i >= 0) claims.splice(i, 1);
        if (holder !== c) return;
        holder = null;
        if (c.off) c.off();
        /* A widget taken off the page (the tab changed) is dropped here too, and it must not hand
           the column back: by then the column may hold the Practise tab's copy of a simulation,
           and stageSim(false) would hide it. Only a claim still on the page gives the column up. */
        if (!c.box.isConnected) return;
        apply();
        if (!holder && global.Plate && global.Plate.stageSim) global.Plate.stageSim(false);
      },
      want: function (c, v) { v = !!v; if (c.wants === v) { if (v) apply(); return; } c.wants = v; apply(); },
      holding: function (c) { return holder === c; },
      scrollerOf: scrollerOf
    };
  })();

  /* ---------- a drawing in a card: in the column while its card is open ----------
     In a card (a sentence of What you need to know that opens, or the animation's own card), a drawing stands in the
     plant's column for as long as its card is open and the widget is shown (Daniel, 4 Nov 2026: "as long as … is open, I
     should be able to see the animation"; 8 Nov 2026: the Inheritance Lab's structure in every lab), and not while the
     reader merely scrolls level with it. The Immunity and Circulation Labs' cardWants. Returns { wants(), stop() }, or
     null when the box is not in a card: then the old rule, level with the reader, still holds. */
  function cardWatch(box, tell) {
    var card = box.closest ? box.closest('.xcard') : null;
    if (!card || !global.MutationObserver) return null;
    function wants() { return card.classList.contains('is-open') && !box.hidden && !(box.parentNode && box.parentNode.closest && box.parentNode.closest('[hidden]')); }
    var mo = new MutationObserver(function () { if (box.isConnected) tell(wants()); else mo.disconnect(); });
    mo.observe(card, { attributes: true, attributeFilter: ['class'] });
    mo.observe(box, { attributes: true, attributeFilter: ['hidden'] });
    tell(wants());
    return { wants: wants, stop: function () { mo.disconnect(); } };
  }

  /* ---------- stageWidget: a widget's drawing stands in the plant's column ----------
     Daniel's rule for every animation (Circulation Lab 25–26 Sep; here, 27 Sep, for Count the
     bubbles and the hydrogencarbonate tubes): the drawing on the LEFT, the controls on the right,
     so nothing has to be scrolled between them. The widget hands over its drawing. On a wide screen
     the drawing never sits in the words: it waits, hidden, until the reader is level with the
     widget, then stands where the plant is. On a phone it goes to the strip at the top. Where there
     is room for neither (a short landscape phone, or the Practise tab's own column) it stays in
     the widget. The whole widget box is watched, and its height does not change when the drawing
     leaves, so the band cannot flicker. The arbiter above decides who holds the column. */
  function stageWidget(box, drawing, title) {
    var pack = h('div', 'stg-pack');
    if (title) pack.appendChild(h('div', 'stg-pack__h', esc(title)));
    var mark = document.createComment(' the drawing lives here when it is not staged ');
    drawing.parentNode.insertBefore(mark, drawing);
    pack.appendChild(drawing);
    mark.parentNode.insertBefore(pack, mark.nextSibling);
    var park = h('div', 'stg-park'); park.hidden = true; box.appendChild(park);

    var wideQ = window.matchMedia('(min-width: 1001px)');
    var stripQ = window.matchMedia('(max-width: 1000px) and (min-height: 561px)');
    function host() { return document.getElementById('simHost'); }
    function owned() { var hs = host(); return !!(hs && hs.contains(box)); }
    function mode() {
      if (owned() || !host()) return 'flow';
      if (wideQ.matches) return 'column';
      if (stripQ.matches) return 'strip';
      return 'flow';
    }
    function place(on) {
      var m = mode(), hs = host();
      if (m === 'flow') {
        if (pack.previousSibling !== mark) mark.parentNode.insertBefore(pack, mark.nextSibling);
      } else {
        var want = on ? hs : park;
        if (pack.parentNode !== want) { if (want === hs) hs.innerHTML = ''; want.appendChild(pack); }
      }
      pack.classList.toggle('stg-pack--strip', m === 'strip');
      box.classList.toggle('is-staged', m !== 'flow');
    }
    var claim = STAGE.add({
      box: box, rank: 0,
      able: function () { return mode() !== 'flow'; },
      watch: function () { return box; },
      on: function () { place(true); },
      off: function () { place(false); }
    });
    var io = null, cw = null, LOWER = .35;
    function reading() {
      var r = box.getBoundingClientRect(), sc = STAGE.scrollerOf(box);
      var t = 0, b = window.innerHeight || 800;
      if (sc) { var q = sc.getBoundingClientRect(); t = q.top; b = q.bottom; }
      var hs = host(), lead = (mode() === 'strip' && hs) ? hs.getBoundingClientRect().height : 0;
      return r.bottom > t + lead + 30 && r.top < b - LOWER * (b - t - lead);
    }
    function watch() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      var m = mode();
      if (m === 'flow' || !window.IntersectionObserver) { STAGE.want(claim, false); return; }
      if ((cw = cardWatch(box, function (v) { STAGE.want(claim, v); }))) { claim.card = true; return; }
      var col = document.querySelector('.platecol');
      var lead = (m === 'strip' && col) ? Math.round(col.getBoundingClientRect().height) : 0;
      try {
        io = new IntersectionObserver(function (es) {
          if (!es || !es.length) return;
          if (!box.isConnected) { detach(); return; }
          STAGE.want(claim, !!es[es.length - 1].isIntersecting);
        }, { root: STAGE.scrollerOf(box) || null, rootMargin: (-lead - 30) + 'px 0px -' + Math.round(LOWER * 100) + '% 0px', threshold: 0 });
        io.observe(box);
      } catch (e) { io = null; }
    }
    function mount() { place(STAGE.holding(claim)); watch(); STAGE.want(claim, mode() !== 'flow' && (cw ? cw.wants() : reading())); }
    function detach() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      wideQ.removeEventListener('change', onWide);
      stripQ.removeEventListener('change', onWide);
      STAGE.drop(claim);
    }
    var onWide = function () { if (box.isConnected) mount(); else detach(); };
    wideQ.addEventListener('change', onWide);
    stripQ.addEventListener('change', onWide);
    var ownReset = box.__onReset;
    box.__onReset = function () { if (ownReset) ownReset(); detach(); };
    box.__onMove = mount;
    requestAnimationFrame(mount);
  }

  /* ---------- a pin picture (finder) in the plant's column ----------
     Daniel, 8 Nov 2026: pressing a pin on a "Find the …" picture seemed to do nothing, because its name came up below
     the picture, out of view; "put the image on the left, and then you click on the left … and then you show on the
     right the root tip, the seed coat, the root hairs". So on a wide screen, while its card is open, the picture with its
     pins stands where the plant is, and its names stay in the card on the right, each joined to its pin by a ruled line
     (the shared finder's box.__split). On a phone, and outside a card, it stays where it is, names beside or under it. */
  function stageFinder(box) {
    if (!box || !box.__split) return;
    var hd = box.querySelector('.widget__h'), title = '';
    if (hd) { var c = hd.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('button, .widget__try'), function (x) { x.remove(); }); title = c.textContent.trim(); }
    var pack = h('div', 'stg-pack fd-pack');
    if (title) pack.appendChild(h('div', 'stg-pack__h', esc(title)));
    var wideQ = window.matchMedia('(min-width: 1001px)');
    function host() { return document.getElementById('simHost'); }
    function owned() { var hs = host(); return !!(hs && hs.contains(box)); }
    function mode() { return !owned() && host() && wideQ.matches ? 'column' : 'flow'; }
    function place(on) {
      var hs = host();
      if (on && mode() === 'column' && hs) {
        if (pack.parentNode !== hs) { hs.innerHTML = ''; hs.appendChild(pack); }
        box.__split(pack);
      } else {
        box.__split(null);
        if (pack.parentNode) pack.parentNode.removeChild(pack);
      }
    }
    var claim = STAGE.add({
      box: box, rank: 0,
      able: function () { return mode() === 'column'; },
      watch: function () { return box; },
      on: function () { place(true); },
      off: function () { place(false); }
    });
    var cw = null;
    function mount() {
      if (cw) { cw.stop(); cw = null; }
      if (mode() !== 'column') { STAGE.want(claim, false); place(false); return; }
      cw = cardWatch(box, function (v) { STAGE.want(claim, v); });
      if (cw) claim.card = true; else STAGE.want(claim, false);
    }
    function detach() { if (cw) { cw.stop(); cw = null; } wideQ.removeEventListener('change', onWide); STAGE.drop(claim); place(false); }
    var onWide = function () { if (box.isConnected) mount(); else detach(); };
    wideQ.addEventListener('change', onWide);
    var ownReset = box.__onReset;
    box.__onReset = function () { if (ownReset) ownReset(); detach(); };
    requestAnimationFrame(mount);
  }

  /* ---------- stagephoto: a station photograph that stands in the plant's column ----------
     Daniel, on station 12: "make sure that you don't repeat images and then the images maybe show up
     on the left. As the students scroll, those images show on the left." So on a wide screen the
     picture never sits in the words at all: the words keep one quiet line naming it, and the picture
     itself appears where the plant is while the reader is level with it. On a phone it goes to the
     strip. Where there is room for neither, it is an ordinary figure. ---------- */
  function stagephoto(spec) {
    var box = h('figure', 'sph');
    var sent = h('span', 'sph__sent'); sent.setAttribute('aria-hidden', 'true');
    var stub = h('p', 'sph__stub');
    var park = h('div', 'sph__park'); park.hidden = true;
    var shell = h('div', 'sph__shell');
    var P = W.picture({ img: spec.img, alt: spec.alt || '' });
    shell.appendChild(P.pic);
    if (spec.cap) shell.appendChild(h('figcaption', 'sph__cap', markCap(spec.cap)));
    if (spec.credit) shell.appendChild(h('p', 'sph__credit', esc(spec.credit)));
    box.appendChild(sent); box.appendChild(stub); box.appendChild(park); box.appendChild(shell);

    var wideQ = window.matchMedia('(min-width: 1001px)');
    var stripQ = window.matchMedia('(max-width: 1000px) and (min-height: 561px)');
    function host() { return document.getElementById('simHost'); }
    function owned() { var hs = host(); return !!(hs && hs.contains(box)); }
    function mode() {
      if (owned() || !host()) return 'flow';
      if (wideQ.matches) return 'column';
      if (stripQ.matches) return 'strip';
      return 'flow';
    }
    function place(on) {
      var m = mode(), hs = host();
      box.classList.toggle('sph--staged', m !== 'flow');
      shell.classList.toggle('sph__shell--strip', m === 'strip');
      stub.hidden = m === 'flow';
      stub.innerHTML = m === 'flow' ? '' :
        '<span class="sph__arrow" aria-hidden="true">' + (m === 'strip' ? '▲' : '◀') + '</span> ' + W.mk(spec.stub || spec.cap || '');
      var want = m === 'flow' ? box : (on ? hs : park);
      if (shell.parentNode !== want) {
        if (want === hs) hs.innerHTML = '';
        want.appendChild(shell);
      }
    }
    var claim = STAGE.add({
      box: box, rank: 0,
      able: function () { return mode() !== 'flow'; },
      watch: function () { return stub.hidden ? box : stub; },
      on: function () { place(true); },
      off: function () { place(false); }
    });
    /* the sentinel is a point at the top of the line that names the picture, and a point does not
       move when the picture leaves the words — so nothing here can chase its own tail */
    var io = null, cw = null, INSET = 20;
    function watch() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      if (mode() === 'flow' || !window.IntersectionObserver) { STAGE.want(claim, false); return; }
      if ((cw = cardWatch(box, function (v) { STAGE.want(claim, v); }))) { claim.card = true; return; }
      try {
        io = new IntersectionObserver(function (es) {
          if (!es || !es.length) return;
          if (!box.isConnected) { detach(); return; }
          STAGE.want(claim, !!es[es.length - 1].isIntersecting);
        }, { root: STAGE.scrollerOf(box) || null, rootMargin: '-' + INSET + '% 0px -' + INSET + '% 0px', threshold: 0 });
        io.observe(sent);
      } catch (e) { io = null; }
    }
    function mount() { place(STAGE.holding(claim)); watch(); }
    function detach() { if (io) { io.disconnect(); io = null; } if (cw) { cw.stop(); cw = null; } wideQ.removeEventListener('change', onWide); stripQ.removeEventListener('change', onWide); STAGE.drop(claim); }
    var onWide = function () { if (box.isConnected) mount(); else detach(); };
    wideQ.addEventListener('change', onWide);
    stripQ.addEventListener('change', onWide);
    box.__onMove = mount;
    box.__onReset = detach;
    requestAnimationFrame(mount);
    return box;
  }

  /* ---------- adapt: two plants, feature by feature ----------
     Every chip shows the feature itself. The pictures are photographs, slides under the microscope,
     and, for the two root features, animated diagrams: no photograph shows roots in the soil. Each
     picture is described in the station's spec (pics), keyed by the chip's name.

     Where the picture goes follows the auxin experiments. On a wide screen it stands in the plant's
     column while the chips are level with the reader. On a phone it goes in the strip above the text,
     and its words stay under the chips. In the Practise column the whole widget is there, so it stays
     inside. Labels follow the drawing rules: a leader ruled horizontally to a name in the margin, or,
     when there is no room for a margin, a numbered pin and a key underneath. */
  var AD_UID = 0;
  function adSvg(tag, attrs) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  var AD_CTX = null;
  function adTextW(str) {
    try {
      AD_CTX = AD_CTX || document.createElement('canvas').getContext('2d');
      AD_CTX.font = '600 13px ' + (getComputedStyle(document.documentElement).getPropertyValue('--font').trim() || 'sans-serif');
      return AD_CTX.measureText(str).width;
    } catch (e) { return str.length * 7; }
  }
  function adStill() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function adClamp(k) { return k < 0 ? 0 : k > 1 ? 1 : k; }
  function adSeg(t, a, b) { return adClamp((t - a) / (b - a)); }
  function adEase(k) { k = adClamp(k); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function adRand(seed) { var s = seed >>> 0; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function adF(v) { return (Math.round(v * 100) / 100).toString(); }
  /* a root drawn as a ribbon that tapers from w0 to w1 along its centre line */
  function adRibbon(pts, w0, w1) {
    var L = [], R = [], n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len, w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      L.push(adF(pts[i][0] + nx * w) + ' ' + adF(pts[i][1] + ny * w));
      R.unshift(adF(pts[i][0] - nx * w) + ' ' + adF(pts[i][1] - ny * w));
    }
    return 'M' + L.join('L') + 'L' + R.join('L') + 'Z';
  }
  function adLine(pts) { return 'M' + pts.map(function (p) { return adF(p[0]) + ' ' + adF(p[1]); }).join('L'); }

  /* ----- the two diagrams. Each returns { el, w, h, dur, loop, still, render(t), ref(name) } ----- */
  var AD_DIAGRAMS = {
    /* A barrel cactus and its roots, in section, to scale: 3.2 units to 1 cm, so the plant is about
       50 cm tall and its roots run 3 to 14 cm deep, about 8 cm on average — the depth Nobel measured
       for Ferocactus acanthodes (Oecologia 27: 117, 1977). Beside it stands a mesquite, and the
       mesquite is drawn at the same scale, which is why only the foot of its trunk fits in the
       picture: one root goes straight down, past a marked break in the scale, to the water table.
       Roots have been dug up more than 50 m down (Phillips 1963, Ecology 44: 424).
       The labels are inside the picture, so the picture can have the whole width. */
    'desert-roots': function () {
      var W = 760, H = 560, uid = ++AD_UID, rnd = adRand(7), CM = 3.2;
      var BREAK = 372, WATER = 468, MX = 626, CX = 236;
      function surf(x) { return 210 + 1.8 * Math.sin(x / 53) + 1.2 * Math.sin(x / 19 + 1); }
      var sP = []; for (var x = 0; x <= W; x += 8) sP.push([x, surf(x)]);
      var surfPath = adLine(sP);
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="adv__svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="adSky' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E9DCC3"/><stop offset="1" stop-color="#F8F0E2"/></linearGradient>' +
          '<linearGradient id="adSoil' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#DDBE92"/><stop offset=".35" stop-color="#C9A273"/><stop offset="1" stop-color="#9C7249"/></linearGradient>' +
          '<linearGradient id="adBody' + uid + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#28592D"/><stop offset=".28" stop-color="#4B874B"/><stop offset=".5" stop-color="#7DB46E"/><stop offset=".73" stop-color="#4A864A"/><stop offset="1" stop-color="#255329"/></linearGradient>' +
          '<linearGradient id="adBark' + uid + '" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#4C3820"/><stop offset=".3" stop-color="#7A5C36"/><stop offset=".62" stop-color="#8E6C3F"/><stop offset="1" stop-color="#4A3620"/></linearGradient>' +
          '<linearGradient id="adWet' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4A2F18" stop-opacity=".5"/><stop offset=".8" stop-color="#4A2F18" stop-opacity=".36"/><stop offset="1" stop-color="#4A2F18" stop-opacity="0"/></linearGradient>' +
          '<clipPath id="adSoilClip' + uid + '"><path d="' + surfPath + 'L' + W + ' ' + H + 'L0 ' + H + 'Z"/></clipPath>' +
        '</defs>' +
        '<rect width="' + W + '" height="215" fill="url(#adSky' + uid + ')"/>' +
        '<path d="M0 182 L70 168 L140 177 L220 155 L280 170 L360 159 L440 176 L520 157 L600 173 L680 163 L760 172 L760 212 L0 212Z" fill="#E0CAA4" opacity=".8"/>' +
        '<path d="M0 194 L96 187 L180 193 L264 184 L348 192 L440 186 L540 194 L640 188 L760 193 L760 212 L0 212Z" fill="#D6BD93" opacity=".55"/>' +
        '<path d="' + surfPath + 'L' + W + ' ' + H + 'L0 ' + H + 'Z" fill="url(#adSoil' + uid + ')"/>';
      var soil = '';
      for (var i = 0; i < 420; i++) {
        var gx = rnd() * W, gy = 214 + Math.pow(rnd(), .85) * (H - 220), gr = .6 + rnd() * rnd() * 3.6;
        var col = ['#B08759', '#E6CFA8', '#98704A', '#D1B188', '#86643F'][Math.floor(rnd() * 5)];
        soil += '<ellipse cx="' + adF(gx) + '" cy="' + adF(gy) + '" rx="' + adF(gr * 1.3) + '" ry="' + adF(gr) + '" fill="' + col + '" opacity="' + adF(.3 + rnd() * .45) + '"/>';
      }
      s += '<g clip-path="url(#adSoilClip' + uid + ')">' + soil +
           '<rect data-r="wet" x="0" y="0" width="' + W + '" height="0" fill="url(#adWet' + uid + ')"/>' +
           '<rect data-r="deep" x="0" y="0" width="' + W + '" height="0" fill="url(#adWet' + uid + ')"/>' +
           '<g data-r="water" opacity="0"><rect x="0" y="' + WATER + '" width="' + W + '" height="' + (H - WATER) + '" fill="#2C86C8" opacity=".55"/>' +
           '<path d="' + (function () {
             var d3 = 'M0 ' + WATER;
             for (var wx = 0; wx < W; wx += 40) d3 += 'Q' + (wx + 20) + ' ' + (WATER + (wx % 80 ? 5 : -5)) + ' ' + (wx + 40) + ' ' + WATER;
             return d3;
           })() + '" fill="none" stroke="#7FB6DC" stroke-width="3" opacity=".95"/>' +
           (function () {
             var bb = '';
             for (var wb = 0; wb < 44; wb++) {
               var bx = rnd() * W, by = WATER + 8 + rnd() * (H - WATER - 14);
               bb += '<circle cx="' + adF(bx) + '" cy="' + adF(by) + '" r="' + adF(1.6 + rnd() * 2.6) + '" fill="#CDE6F7" opacity="' + adF(.4 + rnd() * .45) + '"/>';
             }
             return bb;
           })() + '</g></g>';
      s += '<path d="' + surfPath + '" fill="none" stroke="#9F7A50" stroke-width="1.3" opacity=".75"/>';
      /* the depth ruler, in centimetres, beside the cactus */
      var ruler = '<g transform="translate(30 0)"><path d="M0 ' + adF(surf(30)) + 'V' + adF(surf(30) + 30 * CM) + '" stroke="#3B2A1A" stroke-width="1.5"/>';
      [0, 10, 20, 30].forEach(function (cm) {
        var yy = surf(30) + cm * CM;
        ruler += '<path d="M-5 ' + adF(yy) + 'H5" stroke="#3B2A1A" stroke-width="1.5"/><text data-r="rul" x="9" y="' + adF(yy + 4.5) + '" class="adv__ruler">' + (cm ? cm + ' cm' : '0') + '</text>';
      });
      s += ruler + '</g>';

      var roots = '', flows = '';
      /* [side, start x, depth of the run in cm, length in cm, seed] */
      var MAIN = [[-1, 222, 5, 62, 11], [-1, 228, 9, 48, 12], [-1, 216, 3, 40, 13], [-1, 232, 13, 30, 14],
                  [1, 250, 4, 66, 15], [1, 244, 8, 52, 16], [1, 256, 2.5, 42, 17], [1, 240, 12, 32, 18]];
      MAIN.forEach(function (m) {
        var r2 = adRand(m[4]), side = m[0], len = m[3] * CM, pts = [];
        for (var sl = 0; sl <= len; sl += 6) {
          var k = sl / len, xx = m[1] + side * sl;
          var depth = 1.6 * CM + (m[2] - 1.6) * CM * adEase(Math.min(1, k / .3)) + Math.sin(sl / 23 + m[4]) * 1.8;
          pts.push([xx, surf(xx) + depth]);
        }
        roots += '<path class="adv__root" d="' + adRibbon(pts, 5.4, .8) + '"/>';
        flows += '<path class="adv__flow" data-r="flow" d="' + adLine(pts.slice().reverse()) + '"/>';
        [.2, .38, .56, .72, .86].forEach(function (bk, bi) {
          var p0 = pts[Math.round(bk * (pts.length - 1))], bl = 12 + r2() * 24, bp = [];
          var ang = (bi % 2 ? .75 : -.25) * (.5 + r2() * .6);
          for (var q = 0; q <= 5; q++) bp.push([p0[0] + side * q / 5 * bl * .85, p0[1] + q / 5 * bl * ang]);
          if (bp[5][1] < surf(bp[5][0]) + 5) bp[5][1] = surf(bp[5][0]) + 5;
          roots += '<path class="adv__root" d="' + adRibbon(bp, 1.9, .35) + '"/>';
        });
      });
      var tap = []; for (var ty = 0; ty <= 15 * CM; ty += 4) tap.push([CX + Math.sin(ty / 9) * 1.5, surf(CX) + 5 + ty]);
      roots += '<path class="adv__root" d="' + adRibbon(tap, 8, 1.4) + '"/>';
      [[.35, -1], [.55, 1], [.75, -1]].forEach(function (b) {
        var p0 = tap[Math.round(b[0] * (tap.length - 1))], bp = [];
        for (var q = 0; q <= 4; q++) bp.push([p0[0] + b[1] * q * 4.6, p0[1] + q * 2.6]);
        roots += '<path class="adv__root" d="' + adRibbon(bp, 1.8, .35) + '"/>';
      });
      /* the mesquite's one root, straight down through the break to the water */
      var mtap = [];
      for (var my = 0; my <= WATER + 26 - surf(MX); my += 5) mtap.push([MX + Math.sin(my / 30) * 3.6, surf(MX) + my]);
      roots += '<path class="adv__root" d="' + adRibbon(mtap, 15, 3.4) + '"/>';
      [[.14, -1, 34], [.28, 1, 28], [.5, -1, 24], [.66, 1, 22], [.83, -1, 18]].forEach(function (b) {
        var p0 = mtap[Math.round(b[0] * (mtap.length - 1))], bp = [];
        for (var q = 0; q <= 5; q++) bp.push([p0[0] + b[1] * q / 5 * b[2], p0[1] + q / 5 * b[2] * .75]);
        roots += '<path class="adv__root" d="' + adRibbon(bp, 3.2, .7) + '"/>';
      });
      var mflow = '<path class="adv__flow" data-r="mflow" d="' + adLine(mtap.slice().reverse()) + '"/>';
      s += roots + '<g data-r="flows" opacity="0">' + flows + '</g><g data-r="mflows" opacity="0">' + mflow + '</g>';

      /* the break in the scale: below here the picture is no longer to scale, and says so */
      function zigPts(y) {
        var out = [];
        for (var zx = 0; zx <= W + 26; zx += 13) out.push([zx, y + (zx % 26 ? -5 : 5)]);
        return out;
      }
      function pathOf(pts) { return 'M' + pts.map(function (q) { return adF(q[0]) + ' ' + adF(q[1]); }).join('L'); }
      var zTop = zigPts(BREAK - 9), zBot = zigPts(BREAK + 9);
      s += '<g><path d="' + pathOf(zTop) + 'L' + pathOf(zBot.slice().reverse()).slice(1) + 'Z" fill="#F4EEE1"/>' +
           '<path d="' + pathOf(zTop) + '" fill="none" stroke="#A98A5E" stroke-width="1.4"/>' +
           '<path d="' + pathOf(zBot) + '" fill="none" stroke="#A98A5E" stroke-width="1.4"/></g>';

      /* the barrel cactus, about 50 cm tall */
      var base = surf(CX), top = base - 50 * CM, hw = 66;
      var cac = '<ellipse cx="' + (CX + 3) + '" cy="' + adF(base + 2) + '" rx="' + (hw + 20) + '" ry="6" fill="#5A3E22" opacity=".18"/>' +
        '<path d="M' + (CX - hw + 2) + ' ' + adF(base) + ' C' + (CX - hw - 7) + ' ' + adF(base - 44) + ' ' + (CX - hw - 4) + ' ' + adF(top + 36) + ' ' + (CX - 38) + ' ' + adF(top + 10) +
        ' C' + (CX - 20) + ' ' + adF(top - 3) + ' ' + (CX + 20) + ' ' + adF(top - 3) + ' ' + (CX + 38) + ' ' + adF(top + 10) +
        ' C' + (CX + hw + 4) + ' ' + adF(top + 36) + ' ' + (CX + hw + 7) + ' ' + adF(base - 44) + ' ' + (CX + hw - 2) + ' ' + adF(base) + ' Z" fill="url(#adBody' + uid + ')"/>';
      var spines = '';
      for (var rb = 0; rb <= 8; rb++) {
        var th = (-78 + rb * 19.5) * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th);
        var x0 = CX + 12 * sn, y0 = top + 6, x1 = CX + (hw + 6) * sn, y1 = top + (base - top) * .45, x2 = CX + (hw - 2) * sn, y2 = base;
        cac += '<path d="M' + adF(x0) + ' ' + adF(y0) + ' Q' + adF(x1) + ' ' + adF(y1) + ' ' + adF(x2) + ' ' + adF(y2) + '" fill="none" stroke="#1F4A25" stroke-width="1.7" opacity="' + adF(.2 + .5 * cs) + '"/>' +
               '<path d="M' + adF(x0 + 3) + ' ' + adF(y0) + ' Q' + adF(x1 + 3.5) + ' ' + adF(y1) + ' ' + adF(x2 + 3.5) + ' ' + adF(y2) + '" fill="none" stroke="#B5DC9E" stroke-width="1.1" opacity="' + adF(.1 + .28 * cs) + '"/>';
        [.08, .2, .32, .44, .56, .68, .8, .92].forEach(function (u) {
          var ax = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * x1 + u * u * x2, ay = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * y1 + u * u * y2;
          spines += '<ellipse cx="' + adF(ax) + '" cy="' + adF(ay) + '" rx="2.4" ry="1.8" fill="#F1E8CF"/>';
          [[-1.05, 8], [-.35, 13], [.3, 10], [1, 7]].forEach(function (sp) {
            var an = sp[0] + sn * .6, lx = Math.sin(an) * sp[1], ly = -Math.cos(an) * sp[1] * .6 - 1.5;
            spines += '<path d="M' + adF(ax) + ' ' + adF(ay) + ' q' + adF(lx * .45) + ' ' + adF(ly * .35) + ' ' + adF(lx) + ' ' + adF(ly) + '" stroke="' + (sp[1] > 12 ? '#B4552F' : '#E6CB84') + '" stroke-width="' + (sp[1] > 12 ? '1.35' : '1') + '" fill="none" stroke-linecap="round"/>';
          });
        });
      }
      var flowers = '';
      [[CX - 22, top + 8, -24], [CX, top + 1, 0], [CX + 22, top + 8, 24]].forEach(function (fl) {
        for (var pt = 0; pt < 8; pt++) flowers += '<ellipse cx="' + fl[0] + '" cy="' + adF(fl[1] - 6) + '" rx="2.8" ry="7.5" fill="#F4C54C" stroke="#D38A2A" stroke-width=".5" transform="rotate(' + (fl[2] + (pt - 3.5) * 20) + ' ' + fl[0] + ' ' + adF(fl[1]) + ')"/>';
        flowers += '<circle cx="' + fl[0] + '" cy="' + adF(fl[1] - 1) + '" r="3" fill="#C4612C"/>';
      });
      s += '<g data-r="cactus">' + cac + spines + flowers + '</g>';

      /* the mesquite, at the same scale: a trunk about 26 cm across, so the tree runs far off the top
         of the picture. Only its foot fits, which is the point being made. */
      var mb = surf(MX), tw = 13 * CM;
      var mes = '<ellipse cx="' + (MX + 4) + '" cy="' + adF(mb + 2) + '" rx="' + (tw + 34) + '" ry="7" fill="#5A3E22" opacity=".18"/>' +
        '<path d="M' + adF(MX - tw - 16) + ' ' + adF(mb) + ' C' + adF(MX - tw - 6) + ' ' + adF(mb - 26) + ' ' + adF(MX - tw + 2) + ' ' + adF(mb - 60) + ' ' + adF(MX - tw + 4) + ' -30' +
        'L' + adF(MX + tw - 2) + ' -30 C' + adF(MX + tw - 1) + ' ' + adF(mb - 64) + ' ' + adF(MX + tw + 8) + ' ' + adF(mb - 24) + ' ' + adF(MX + tw + 18) + ' ' + adF(mb) + 'Z" fill="url(#adBark' + uid + ')"/>';
      /* two branches leaving the top of the picture, so the trunk reads as a tree and not a post */
      mes += '<path d="M' + adF(MX - tw + 6) + ' -6 C' + adF(MX - tw - 30) + ' -18 ' + adF(MX - tw - 58) + ' -34 ' + adF(MX - tw - 96) + ' -78" fill="none" stroke="#6B502E" stroke-width="' + adF(tw * .55) + '" stroke-linecap="round"/>' +
             '<path d="M' + adF(MX + tw - 8) + ' -14 C' + adF(MX + tw + 24) + ' -30 ' + adF(MX + tw + 40) + ' -52 ' + adF(MX + tw + 62) + ' -92" fill="none" stroke="#6B502E" stroke-width="' + adF(tw * .45) + '" stroke-linecap="round"/>';
      for (var bk2 = 0; bk2 < 22; bk2++) {
        var by2 = -20 + rnd() * (mb + 10), bx2 = MX - tw + 6 + rnd() * (tw * 2 - 12);
        mes += '<path d="M' + adF(bx2) + ' ' + adF(by2) + ' q' + adF(-2 + rnd() * 4) + ' ' + adF(12 + rnd() * 26) + ' ' + adF(-1 + rnd() * 3) + ' ' + adF(26 + rnd() * 40) + '" fill="none" stroke="#3E2C18" stroke-width="' + adF(.8 + rnd()) + '" opacity="' + adF(.25 + rnd() * .3) + '"/>';
      }
      s += '<g data-r="mesquite">' + mes + '</g>';

      var rain = '';
      for (var d = 0; d < 120; d++) rain += '<line data-r="drop" x1="0" y1="0" x2="-3" y2="14" stroke="#5E88B2" stroke-width="1.4" stroke-linecap="round" opacity="0"/>';
      var vap = '';
      for (var v = 0; v < 10; v++) vap += '<path data-r="vap" d="M0 0 c-3 -6 3 -10 0 -16 c-3 -6 3 -10 0 -16" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity="0"/>';
      s += '<g>' + rain + '</g><g>' + vap + '</g>';

      /* the labels live inside the picture, so the picture can have the whole width. Each one is a
         short line of words with a halo, and a rule to the thing it names. */
      /* the short forms are for a phone, where the words are drawn larger against a smaller picture */
      var LABS = [
        { t: 'the stem stores the water', s: 'the stem stores water', x: 24, y: 96, at: 5.2, lead: [[150, 92], [CX - hw + 6, 118]] },
        { t: 'rain wets the top only', s: 'rain wets the top', x: 352, y: 128, at: 2.6, lead: [[430, 134], [440, 226]] },
        { t: 'roots spread wide, just under the surface', s: 'wide, shallow roots', x: 122, y: 302, at: .4, lead: [[214, 294], [226, 252]] },
        { t: 'the rest soaks away, below the roots', s: 'the rest soaks away', x: 250, y: 348, at: 9.4, lead: [[390, 341], [396, 300]] },
        { t: 'one root goes straight down', s: 'one root, straight down', x: 290, y: 420, at: 10.8, lead: [[500, 414], [MX - 20, 412]] },
        { t: 'the water table: metres down, and always there', s: 'the water table', x: 26, y: 512, at: 12.2, light: true }
      ];
      var labSvg = '';
      LABS.forEach(function (L, li) {
        labSvg += '<g data-r="lab" opacity="0">' +
          (L.lead ? '<path data-r="lead" class="adv__ilead" d="M' + L.lead[0][0] + ' ' + L.lead[0][1] + 'L' + L.lead[1][0] + ' ' + L.lead[1][1] + '"/>' +
                    '<circle class="adv__idot" cx="' + L.lead[1][0] + '" cy="' + L.lead[1][1] + '" r="3"/>' : '') +
          '<text data-r="labt" class="adv__ilab' + (L.light ? ' adv__ilab--light' : '') + '" x="' + L.x + '" y="' + L.y + '">' + L.t + '</text></g>';
      });
      s += labSvg + '</svg>';

      var wrap = document.createElement('div'); wrap.innerHTML = s;
      var el = wrap.firstChild, R = {};
      ['wet', 'deep', 'cactus', 'flows', 'water', 'mflows'].forEach(function (k) { R[k] = el.querySelector('[data-r="' + k + '"]'); });
      var drops = el.querySelectorAll('[data-r="drop"]'), vaps = el.querySelectorAll('[data-r="vap"]'), flowEls = el.querySelectorAll('[data-r="flow"]');
      var mflowEl = el.querySelector('[data-r="mflow"]'), labEls = el.querySelectorAll('[data-r="lab"]');
      var labTexts = el.querySelectorAll('[data-r="labt"]'), leads = el.querySelectorAll('[data-r="lead"]'), rulTexts = el.querySelectorAll('[data-r="rul"]');
      var DX = [], DP = [], VX = [];
      for (var q3 = 0; q3 < drops.length; q3++) { DX.push(rnd() * (W + 60)); DP.push(rnd()); }
      for (var q4 = 0; q4 < vaps.length; q4++) VX.push(60 + q4 * 62 + rnd() * 20);
      var S0 = surf(W / 2);
      function render(t) {
        var rainOn = adSeg(t, .4, .9) * (1 - adSeg(t, 3.2, 3.8));
        for (var i2 = 0; i2 < drops.length; i2++) {
          var yy = ((t * 560 + DP[i2] * 240) % 240) - 24, xx = DX[i2] - yy * .2;
          drops[i2].setAttribute('transform', 'translate(' + adF(xx) + ' ' + adF(yy) + ')');
          drops[i2].setAttribute('opacity', adF(rainOn * .8 * (yy < surf(xx) - 14 ? 1 : 0)));
        }
        var wetD = 14 * CM * adEase(adSeg(t, 1, 3.8)), dry = 6 * CM * adEase(adSeg(t, 7.8, 10.8));
        var sink = 16 * CM * adEase(adSeg(t, 7.8, 11));
        R.wet.setAttribute('y', adF(S0 - 6 + dry + sink * .55));
        R.wet.setAttribute('height', adF(Math.max(0, 6 + wetD - dry - sink * .2)));
        R.wet.setAttribute('opacity', adF(1 - .55 * adSeg(t, 8.5, 11)));
        R.deep.setAttribute('y', adF(S0 + 14 * CM + sink * .4));
        R.deep.setAttribute('height', adF(sink * .9));
        R.deep.setAttribute('opacity', adF(.8 * adSeg(t, 8, 9.5)));
        R.flows.setAttribute('opacity', adF(adSeg(t, 3.3, 3.9) * (1 - adSeg(t, 8.6, 9.6))));
        for (var f = 0; f < flowEls.length; f++) flowEls[f].style.strokeDashoffset = adF(-t * 24);
        R.water.setAttribute('opacity', adF(adSeg(t, 8.6, 9.8)));
        R.mflows.setAttribute('opacity', adF(adSeg(t, 10.4, 11.4)));
        if (mflowEl) mflowEl.style.strokeDashoffset = adF(-t * 24);
        var sw = 1 + .035 * adEase(adSeg(t, 3.6, 7.6));
        R.cactus.setAttribute('transform', 'translate(' + CX + ' ' + adF(surf(CX)) + ') scale(' + adF(sw) + ' 1) translate(' + (-CX) + ' ' + adF(-surf(CX)) + ')');
        var vo = adSeg(t, 7.8, 8.4) * (1 - adSeg(t, 10.6, 11.4));
        for (var j = 0; j < vaps.length; j++) {
          var rise = ((t - 7.8) * 14 + j * 7) % 40;
          vaps[j].setAttribute('transform', 'translate(' + adF(VX[j]) + ' ' + adF(surf(VX[j]) - 4 - rise) + ')');
          vaps[j].setAttribute('opacity', adF(vo * .85 * (1 - rise / 40)));
        }
        for (var L2 = 0; L2 < labEls.length; L2++) labEls[L2].setAttribute('opacity', adF(adSeg(t, LABS[L2].at, LABS[L2].at + .7)));
      }
      /* keep the words the same size on the screen whatever size the picture is drawn at */
      function scaleTo(px) {
        var k = px ? W / px : 1, small = px && px < 440;
        for (var i3 = 0; i3 < labTexts.length; i3++) {
          labTexts[i3].textContent = small ? (LABS[i3].s || LABS[i3].t) : LABS[i3].t;
          labTexts[i3].style.fontSize = adF((small ? 10.5 : 11.5) * k) + 'px';
          labTexts[i3].style.strokeWidth = adF(4.2 * k) + 'px';
        }
        for (var i4 = 0; i4 < leads.length; i4++) leads[i4].style.strokeWidth = adF(1.2 * k) + 'px';
        for (var i5 = 0; i5 < rulTexts.length; i5++) rulTexts[i5].style.fontSize = adF(10.5 * k) + 'px';
      }
      /* Reduce motion (Daniel, 9 Nov 2026: "Nothing should disappear"): ONE still holds the whole story: the end (every
         name, the deep soak, the water table and the mesquite's water), with the rain falling and the water in the shallow
         roots, which the end no longer shows */
      function stillRender() {
        render(14.4);
        R.flows.setAttribute('opacity', '1');
        for (var i6 = 0; i6 < drops.length; i6++) {
          var yy = ((2 * 560 + DP[i6] * 240) % 240) - 24, xx = DX[i6] - yy * .2;
          drops[i6].setAttribute('transform', 'translate(' + adF(xx) + ' ' + adF(yy) + ')');
          drops[i6].setAttribute('opacity', adF(.8 * (yy < surf(xx) - 14 ? 1 : 0)));
        }
      }
      return { el: el, w: W, h: H, dur: 14.4, still: 14.4, stillRender: stillRender, render: render, scaleTo: scaleTo };
    },

    /* A water lily in a pond, in section: leaves floating on long stalks, the thick stem (rhizome)
       lying in the mud, and small roots anchoring it. A slow current sways the stalks, which bend
       instead of snapping. The leaves are drawn a little from above, so they read as flat discs. */
    'lily-roots': function () {
      var W = 640, H = 420, uid = ++AD_UID, rnd = adRand(21), SURF = 96;
      function mud(x) { return 318 + 2.6 * Math.sin(x / 47) + 1.6 * Math.sin(x / 17 + 2); }
      var mP = []; for (var x = 0; x <= W; x += 8) mP.push([x, mud(x)]);
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="adv__svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="alSky' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E4EEEC"/><stop offset="1" stop-color="#F5F8F3"/></linearGradient>' +
          '<linearGradient id="alWater' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#A2CDD3"/><stop offset=".4" stop-color="#72A6B1"/><stop offset="1" stop-color="#406F7A"/></linearGradient>' +
          '<linearGradient id="alMud' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6E553B"/><stop offset=".5" stop-color="#55422F"/><stop offset="1" stop-color="#3B2E25"/></linearGradient>' +
          '<linearGradient id="alRhiz' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#A68660"/><stop offset=".5" stop-color="#7A5C3C"/><stop offset="1" stop-color="#51402C"/></linearGradient>' +
          '<radialGradient id="alPad' + uid + '" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#8CC266"/><stop offset=".7" stop-color="#5A9744"/><stop offset="1" stop-color="#3F7534"/></radialGradient>' +
        '</defs>' +
        '<rect width="' + W + '" height="' + (SURF + 1) + '" fill="url(#alSky' + uid + ')"/>' +
        '<rect y="' + SURF + '" width="' + W + '" height="' + (H - SURF) + '" fill="url(#alWater' + uid + ')"/>' +
        '<path d="M60 ' + SURF + ' L130 ' + SURF + ' L200 320 L80 320Z M250 ' + SURF + ' L300 ' + SURF + ' L360 320 L262 320Z M458 ' + SURF + ' L522 ' + SURF + ' L600 320 L482 320Z" fill="#FFFFFF" opacity=".07"/>';
      var cur = '';
      [150, 200, 250, 292].forEach(function (cy) {
        cur += '<path data-r="cur" d="M-40 ' + cy + ' C60 ' + (cy - 6) + ' 140 ' + (cy + 6) + ' 240 ' + cy + ' S440 ' + (cy - 6) + ' 540 ' + cy + ' S700 ' + (cy + 5) + ' 760 ' + cy + '" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="22 30" opacity=".22"/>';
      });
      s += '<g>' + cur + '</g>';
      s += '<path d="' + adLine(mP) + 'L' + W + ' ' + H + 'L0 ' + H + 'Z" fill="url(#alMud' + uid + ')"/>';
      var grains = '';
      for (var i = 0; i < 220; i++) {
        var gx = rnd() * W, gy = 326 + rnd() * 92, gr = .6 + rnd() * 2;
        grains += '<ellipse cx="' + adF(gx) + '" cy="' + adF(gy) + '" rx="' + adF(gr * 1.4) + '" ry="' + adF(gr) + '" fill="' + (rnd() < .5 ? '#86694C' : '#2E231C') + '" opacity="' + adF(.28 + rnd() * .4) + '"/>';
      }
      s += grains;
      /* small roots, drawn before the rhizome so it covers their tops */
      var roots = '', rootTips = [];
      for (var rx = 214; rx <= 404; rx += 12) {
        var rr = adRand(rx), len = 26 + rr() * 34, lean = (rr() - .5) * 1.1, pts = [];
        for (var q = 0; q <= 7; q++) pts.push([rx + lean * q * len / 7 + Math.sin(q * 1.3 + rx) * 1.3, 338 + q * len / 7]);
        roots += '<path class="adv__lroot" d="' + adRibbon(pts, 2.4, .5) + '"/>';
        rootTips.push(pts[4]);
        if (rr() < .6) {
          var p0 = pts[3], bp = [];
          for (var b = 0; b <= 4; b++) bp.push([p0[0] + (lean >= 0 ? 1 : -1) * b * 3.6, p0[1] + b * 3]);
          roots += '<path class="adv__lroot" d="' + adRibbon(bp, 1.1, .3) + '"/>';
        }
      }
      s += roots;
      s += '<path d="M204 331 C201 319 214 312 232 314 L390 311 C412 311 424 319 422 331 C420 343 408 348 392 347 L232 349 C214 349 206 343 204 331Z" fill="url(#alRhiz' + uid + ')" stroke="#3F2F20" stroke-width=".9"/>';
      [236, 262, 289, 316, 343, 370].forEach(function (lx) { s += '<ellipse cx="' + lx + '" cy="317" rx="6" ry="2.6" fill="#4A3624" opacity=".7"/>'; });
      s += '<path d="M420 322 c9 -9 18 -7 19 1 c-4 3 -9 2 -11 -2" fill="#9FC27A" stroke="#557E3E" stroke-width=".8"/>';
      /* stalks: base on the rhizome, top under a floating leaf, or under the flower */
      var STALKS = [[236, 314, 112, SURF, 18, 0], [266, 313, 250, SURF, 22, 1.3], [312, 312, 336, SURF - 6, 14, 2.1], [350, 312, 452, SURF, 20, 3.2], [386, 312, 566, SURF, 17, .7]];
      s += '<g>' + STALKS.map(function () { return '<path class="adv__stalk" d="M0 0"/><path class="adv__stalkhi" d="M0 0"/>'; }).join('') + '</g>';
      s += '<g>' + STALKS.map(function (st, k) {
        if (k === 2) {
          var petals = '';
          function petal(a, len, wid, fill) {
            return '<path d="M0 0 C' + adF(-wid) + ' ' + adF(-len * .4) + ' ' + adF(-wid * .5) + ' ' + adF(-len * .9) + ' 0 ' + adF(-len) + ' C' + adF(wid * .5) + ' ' + adF(-len * .9) + ' ' + adF(wid) + ' ' + adF(-len * .4) + ' 0 0Z" fill="' + fill + '" stroke="#DCC3D6" stroke-width=".7" transform="rotate(' + a + ')"/>';
          }
          [-80, -56, 56, 80].forEach(function (a) { petals += petal(a, 19, 7, '#F7EEF4'); });
          [-34, -12, 12, 34].forEach(function (a) { petals += petal(a, 22, 7.5, '#FFFFFF'); });
          return '<g data-r="leaf"><path d="M-22 4 C-12 -1 12 -1 22 4 C12 8 -12 8 -22 4Z" fill="#4E8A3F"/>' + petals +
                 '<ellipse cx="0" cy="-5" rx="6.5" ry="4" fill="#F0C23A" stroke="#CF9A22" stroke-width=".6"/></g>';
        }
        var rw = [58, 62, 0, 58, 52][k], ry = rw * .17, notch = k % 2 ? 1 : -1;
        var veins = '';
        for (var vn = 0; vn < 9; vn++) { var va = vn / 9 * Math.PI * 2; veins += '<path d="M0 0 L' + adF(Math.cos(va) * rw * .88) + ' ' + adF(Math.sin(va) * ry * .88) + '" stroke="#A9D38A" stroke-width=".7" opacity=".5"/>'; }
        return '<g data-r="leaf">' +
          '<ellipse cx="0" cy="2.4" rx="' + rw + '" ry="' + adF(ry) + '" fill="#6A3632"/>' +
          '<ellipse cx="0" cy="0" rx="' + rw + '" ry="' + adF(ry) + '" fill="url(#alPad' + uid + ')" stroke="#2F5A2B" stroke-width=".7"/>' + veins +
          '<path d="M0 0 L' + adF(notch * rw) + ' ' + adF(-ry * .12) + ' L' + adF(notch * rw) + ' ' + adF(ry * .5) + 'Z" fill="#8FBFC7"/>' +
          '<ellipse cx="' + adF(-rw * .25) + '" cy="' + adF(-ry * .3) + '" rx="' + adF(rw * .35) + '" ry="' + adF(ry * .22) + '" fill="#FFFFFF" opacity=".16"/></g>';
      }).join('') + '</g>';
      s += '<path d="M0 ' + (SURF + .5) + ' H' + W + '" stroke="#FFFFFF" stroke-width="1.2" opacity=".7"/></svg>';

      var wrap = document.createElement('div'); wrap.innerHTML = s;
      var el = wrap.firstChild;
      var stalkEls = el.querySelectorAll('.adv__stalk'), hiEls = el.querySelectorAll('.adv__stalkhi'), leafEls = el.querySelectorAll('[data-r="leaf"]'), curEls = el.querySelectorAll('[data-r="cur"]');
      var tops = [];
      function render(t) {
        var env = Math.min(1, t / 2);
        STALKS.forEach(function (st, k) {
          var sway = st[4] * env * Math.sin(.9 * t + st[5]), bx = st[0], by = st[1], tx = st[2] + sway * .45, ty = st[3];
          var c1x = bx + (tx - bx) * .12 + sway * .25, c1y = by - 80, c2x = tx - (tx - bx) * .3 + sway * .9, c2y = ty + 85;
          var d = 'M' + bx + ' ' + by + ' C' + adF(c1x) + ' ' + c1y + ' ' + adF(c2x) + ' ' + c2y + ' ' + adF(tx) + ' ' + adF(ty + 2);
          stalkEls[k].setAttribute('d', d); hiEls[k].setAttribute('d', d);
          leafEls[k].setAttribute('transform', 'translate(' + adF(tx) + ' ' + ty + ') rotate(' + adF(sway * .05) + ')');
          tops[k] = [bx, by, c1x, c1y, c2x, c2y, tx, ty];
        });
        for (var c = 0; c < curEls.length; c++) curEls[c].style.strokeDashoffset = adF(-t * 18);
      }
      function onStalk(k, u) {
        var p = tops[k]; if (!p) return null;
        var a = 1 - u;
        return [a * a * a * p[0] + 3 * a * a * u * p[2] + 3 * a * u * u * p[4] + u * u * u * p[6],
                a * a * a * p[1] + 3 * a * a * u * p[3] + 3 * a * u * u * p[5] + u * u * u * p[7]];
      }
      return { el: el, w: W, h: H, dur: 40, loop: true, still: 0, render: render,
               ref: function (name) {
                 if (name === 'stalk') { var p = onStalk(4, .45); return p ? [p[0] / W * 100, p[1] / H * 100] : null; }
                 if (name === 'roots') { var r = rootTips[12]; return r ? [r[0] / W * 100, r[1] / H * 100] : null; }
                 return null;
               } };
    }
  };

  /* CAM photosynthesis, for the extension chip. A patch of cactus skin in section, through a day
     and a night of 16 seconds: the thick cuticle and the epidermis, a stoma, the air space below it,
     and chlorenchyma cells with chloroplasts round a large vacuole. At night the stoma opens, carbon
     dioxide diffuses in and is stored as malic acid, and the vacuoles fill with it (amber). By day
     the stoma closes, the acid goes down as it releases carbon dioxide, and the chloroplasts use
     that carbon dioxide to make sugar in the light. Black and Osmond (2003), Photosynthesis Research 76: 329. */
  AD_DIAGRAMS.cam = function () {
    var W = 640, H = 420, uid = ++AD_UID, P = 16;
    function dayness(ph) {
      if (ph < .44) return 0; if (ph < .5) return adEase((ph - .44) / .06);
      if (ph < .94) return 1; return 1 - adEase((ph - .94) / .06);
    }
    function acidAt(ph) {
      if (ph < .44) return .12 + .72 * adEase(ph / .44);
      if (ph < .5) return .84;
      if (ph < .94) return .84 - .72 * adEase((ph - .5) / .44);
      return .12;
    }
    function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
    function mix(a, b, k) { var x = hex(a), y = hex(b); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(x[i] + (y[i] - x[i]) * adClamp(k)); }).join(',') + ')'; }
    var CELLS = [[16, 196, 206, 402], [214, 218, 428, 404], [436, 196, 624, 402]];
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="adv__svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<defs><linearGradient id="acSky' + uid + '" x1="0" x2="0" y1="0" y2="1"><stop data-r="sky0" offset="0"/><stop data-r="sky1" offset="1"/></linearGradient>' +
      CELLS.map(function (c, i) {
        return '<clipPath id="acVac' + uid + '_' + i + '"><rect x="' + (c[0] + 24) + '" y="' + (c[1] + 32) + '" width="' + (c[2] - c[0] - 48) + '" height="' + (c[3] - c[1] - 58) + '" rx="26"/></clipPath>';
      }).join('') + '</defs>' +
      '<rect width="' + W + '" height="122" fill="url(#acSky' + uid + ')"/>';
    var stars = '';
    [[90, 22], [150, 64], [228, 30], [300, 84], [372, 18], [430, 58], [516, 36], [586, 78], [610, 20], [48, 96]].forEach(function (st) { stars += '<circle data-r="star" cx="' + st[0] + '" cy="' + st[1] + '" r="1.4" fill="#FFFFFF"/>'; });
    s += '<g data-r="stars">' + stars + '</g>' +
      '<circle data-r="sun" r="17" fill="#FFD25A" stroke="#F4A93A" stroke-width="3"/>' +
      '<g data-r="moon"><circle r="14" fill="#F4F1DE"/><circle cx="6" cy="-4" r="12" data-r="moonbite"/></g>' +
      '<text data-r="phase" x="24" y="44" class="adv__camhead"></text>' +
      '<text data-r="line1" x="24" y="72" class="adv__camtxt"></text>' +
      '<text data-r="line2" x="24" y="96" class="adv__camtxt"></text>';
    /* inside the stem: the mesophyll background, three cells, their vacuoles, the acid, the chloroplasts */
    s += '<rect y="160" width="' + W + '" height="' + (H - 160) + '" fill="#E6EFD9"/>' +
         '<path d="M250 164 C270 188 300 204 320 206 C340 204 370 188 390 164Z" fill="#F7FAF1"/>';
    var chl = [];
    CELLS.forEach(function (c, i) {
      var cx0 = c[0], cy0 = c[1], cx1 = c[2], cy1 = c[3];
      s += '<rect x="' + cx0 + '" y="' + cy0 + '" width="' + (cx1 - cx0) + '" height="' + (cy1 - cy0) + '" rx="34" fill="#CFE3B4" stroke="#6F8F4E" stroke-width="3"/>' +
           '<rect x="' + (cx0 + 24) + '" y="' + (cy0 + 32) + '" width="' + (cx1 - cx0 - 48) + '" height="' + (cy1 - cy0 - 58) + '" rx="26" fill="#F5FAFC" stroke="#9DB7BF" stroke-width="1.6"/>' +
           '<g clip-path="url(#acVac' + uid + '_' + i + ')"><rect data-r="acid" x="' + (cx0 + 24) + '" width="' + (cx1 - cx0 - 48) + '" y="' + cy1 + '" height="0" fill="#F0A93C" opacity=".5"/>' +
           '<path data-r="acidtop" d="M0 0" fill="none" stroke="#E0902A" stroke-width="1.6" opacity=".7"/></g>';
      var n = i === 1 ? 12 : 9, cx = (cx0 + cx1) / 2, cy = (cy0 + cy1) / 2, rx = (cx1 - cx0) / 2 - 12, ry = (cy1 - cy0) / 2 - 14;
      for (var k = 0; k < n; k++) {
        var a = k / n * Math.PI * 2 + (i === 1 ? .15 : .4), px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
        if (py < cy0 + 8 || py > cy1 - 8) continue;
        chl.push([px, py]);
        s += '<ellipse cx="' + adF(px) + '" cy="' + adF(py) + '" rx="10" ry="5.5" transform="rotate(' + adF(a * 180 / Math.PI + 90) + ' ' + adF(px) + ' ' + adF(py) + ')" fill="#3F8A3A" stroke="#23541F" stroke-width="1"/>' +
             '<path d="M' + adF(px - 5) + ' ' + adF(py) + 'H' + adF(px + 5) + '" stroke="#8CCB7A" stroke-width=".9" transform="rotate(' + adF(a * 180 / Math.PI + 90) + ' ' + adF(px) + ' ' + adF(py) + ')"/>';
      }
      s += '<circle cx="' + adF(cx0 + (cx1 - cx0) * .78) + '" cy="' + (cy0 + 20) + '" r="7" fill="#C9B6D6" stroke="#8E74A6" stroke-width="1"/>';
    });
    /* the skin on top: a thick cuticle and a row of epidermis cells, with the stoma in the middle */
    s += '<rect y="116" width="' + W + '" height="12" fill="#D9AD55"/><rect y="116" width="' + W + '" height="3" fill="#F2D38B" opacity=".8"/>';
    for (var ex = 0; ex < W; ex += 64) {
      if (ex >= 256 && ex < 384) continue;
      s += '<rect x="' + (ex + 2) + '" y="129" width="60" height="33" rx="9" fill="#EDF4DF" stroke="#7E9A62" stroke-width="2"/>';
    }
    s += '<rect x="258" y="129" width="30" height="33" rx="8" fill="#EDF4DF" stroke="#7E9A62" stroke-width="2"/><rect x="352" y="129" width="30" height="33" rx="8" fill="#EDF4DF" stroke="#7E9A62" stroke-width="2"/>' +
         '<rect data-r="porecut" x="312" y="114" width="16" height="16" fill="#F7FAF1"/>' +
         '<g data-r="gl"><ellipse cx="0" cy="146" rx="15" ry="19" fill="#9BCB7D" stroke="#4E7D3A" stroke-width="2.4"/><path d="M8 131 Q14 146 8 161" fill="none" stroke="#3B6A2B" stroke-width="3.2"/><ellipse cx="-3" cy="142" rx="3.5" ry="2.2" fill="#3F8A3A"/><ellipse cx="-2" cy="152" rx="3.5" ry="2.2" fill="#3F8A3A"/></g>' +
         '<g data-r="gr"><ellipse cx="0" cy="146" rx="15" ry="19" fill="#9BCB7D" stroke="#4E7D3A" stroke-width="2.4"/><path d="M-8 131 Q-14 146 -8 161" fill="none" stroke="#3B6A2B" stroke-width="3.2"/><ellipse cx="3" cy="142" rx="3.5" ry="2.2" fill="#3F8A3A"/><ellipse cx="2" cy="152" rx="3.5" ry="2.2" fill="#3F8A3A"/></g>';
    /* moving things: CO2 in at night, CO2 to the chloroplasts by day, sugar, and a little water vapour */
    var dots = '';
    for (var d = 0; d < 12; d++) dots += '<g data-r="co2n"><circle r="6" fill="#6B6B6B" stroke="#fff" stroke-width="1.2"/></g>';
    for (var d2 = 0; d2 < 12; d2++) dots += '<g data-r="co2d"><circle r="6" fill="#6B6B6B" stroke="#fff" stroke-width="1.2"/></g>';
    for (var d3 = 0; d3 < 6; d3++) dots += '<path data-r="sugar" d="M0 -6 L5.2 -3 L5.2 3 L0 6 L-5.2 3 L-5.2 -3Z" fill="#FFFFFF" stroke="#C0842A" stroke-width="1.6"/>';
    for (var d4 = 0; d4 < 4; d4++) dots += '<circle data-r="vap" r="4.2" fill="#4E9BD8" stroke="#fff" stroke-width="1"/>';
    s += dots + '<text data-r="co2tag" class="adv__camtag">CO₂</text></svg>';

    var box = document.createElement('div'); box.innerHTML = s;
    var el = box.firstChild, R = {};
    ['sky0', 'sky1', 'stars', 'sun', 'moon', 'moonbite', 'phase', 'line1', 'line2', 'porecut', 'gl', 'gr', 'co2tag'].forEach(function (k) { R[k] = el.querySelector('[data-r="' + k + '"]'); });
    var acids = el.querySelectorAll('[data-r="acid"]'), tops = el.querySelectorAll('[data-r="acidtop"]');
    var co2n = el.querySelectorAll('[data-r="co2n"]'), co2d = el.querySelectorAll('[data-r="co2d"]'), sugars = el.querySelectorAll('[data-r="sugar"]'), vaps = el.querySelectorAll('[data-r="vap"]');
    var nearChl = chl.filter(function (c) { return c[0] > 214 && c[0] < 428 && c[1] > 218; });
    var TEXT = { night: ['NIGHT · cool', 'Stomata open: CO₂ diffuses in', 'and is stored as malic acid.'],
                 day: ['DAY · hot', 'Stomata closed: little water lost.', 'The acid gives back the CO₂.'] };
    function frac(x) { return x - Math.floor(x); }
    function render(t) {
      var ph = frac(t / P + .02), dn = dayness(ph), nightW = 1 - dn;
      R.sky0.setAttribute('stop-color', mix('#101B38', '#8FCBEA', dn));
      R.sky1.setAttribute('stop-color', mix('#2B3D63', '#DDF0F6', dn));
      R.moonbite.setAttribute('fill', mix('#101B38', '#8FCBEA', dn));
      R.stars.setAttribute('opacity', adF(nightW));
      var sa = adSeg(ph, .47, .97), ma = ph < .5 ? adSeg(ph, -.03, .47) : adSeg(ph, .97, 1.47);
      R.sun.setAttribute('transform', 'translate(' + adF(380 + 230 * sa) + ' ' + adF(104 - 76 * Math.sin(Math.PI * sa)) + ')');
      R.sun.setAttribute('opacity', adF(dn));
      R.moon.setAttribute('transform', 'translate(' + adF(380 + 230 * ma) + ' ' + adF(104 - 70 * Math.sin(Math.PI * ma)) + ')');
      R.moon.setAttribute('opacity', adF(nightW));
      var txt = dn < .5 ? TEXT.night : TEXT.day, fadeTxt = Math.abs(dn - .5) * 2;
      R.phase.textContent = txt[0]; R.line1.textContent = txt[1]; R.line2.textContent = txt[2];
      ['phase', 'line1', 'line2'].forEach(function (k) {
        R[k].setAttribute('fill', dn < .5 ? '#FFFFFF' : '#1F2A20');
        R[k].setAttribute('opacity', adF(adClamp(fadeTxt * 1.4)));
      });
      /* the stoma: the two guard cells bow apart at night */
      var gap = 3 + 9 * nightW;
      R.gl.setAttribute('transform', 'translate(' + adF(320 - 15 - gap) + ' 0)');
      R.gr.setAttribute('transform', 'translate(' + adF(320 + 15 + gap) + ' 0)');
      R.porecut.setAttribute('x', adF(320 - gap)); R.porecut.setAttribute('width', adF(gap * 2));
      /* the acid in each vacuole */
      var lev = acidAt(ph);
      for (var i = 0; i < acids.length; i++) {
        var c = CELLS[i], vy0 = c[1] + 32, vy1 = c[3] - 26, y = vy1 - lev * (vy1 - vy0);
        acids[i].setAttribute('y', adF(y)); acids[i].setAttribute('height', adF(vy1 - y + 2));
        tops[i].setAttribute('d', 'M' + (c[0] + 24) + ' ' + adF(y) + ' Q' + adF((c[0] + c[2]) / 2) + ' ' + adF(y + 3 * Math.sin(t * 2 + i)) + ' ' + (c[2] - 24) + ' ' + adF(y));
      }
      /* carbon dioxide in through the stoma at night, down to the vacuole */
      for (var n = 0; n < co2n.length; n++) {
        var u = frac(t / 3.2 + n / co2n.length), px, py;
        var sx = 372 + (n * 37) % 240;
        if (u < .4) { var k1 = u / .4; px = sx + (320 - sx) * adEase(k1); py = 40 + 80 * adEase(k1); }
        else if (u < .6) { var k2 = (u - .4) / .2; px = 320; py = 120 + 60 * k2; }
        else { var k3 = (u - .6) / .4; px = 320 + ((n % 5) - 2) * 26 * k3; py = 180 + 150 * adEase(k3); }
        co2n[n].setAttribute('transform', 'translate(' + adF(px) + ' ' + adF(py) + ')');
        co2n[n].setAttribute('opacity', adF(nightW * (u > .9 ? (1 - u) * 10 : 1) * .95));
      }
      /* by day, out of the vacuole to the chloroplasts, where sugar appears */
      for (var m = 0; m < co2d.length; m++) {
        var v = frac(t / 2.6 + m / co2d.length), target = nearChl[m % nearChl.length] || [320, 300];
        var ox = 280 + (m * 29) % 80, oy = 300 + (m * 17) % 60;
        co2d[m].setAttribute('transform', 'translate(' + adF(ox + (target[0] - ox) * adEase(v)) + ' ' + adF(oy + (target[1] - oy) * adEase(v)) + ')');
        co2d[m].setAttribute('opacity', adF(dn * (v > .8 ? (1 - v) * 5 : 1) * .95));
      }
      for (var g = 0; g < sugars.length; g++) {
        var w2 = frac(t / 2.6 + g / sugars.length + .35), tg = nearChl[(g * 2) % nearChl.length] || [320, 300];
        sugars[g].setAttribute('transform', 'translate(' + adF(tg[0] + (g % 2 ? -14 : 14)) + ' ' + adF(tg[1] - 12 - 10 * w2) + ')');
        sugars[g].setAttribute('opacity', adF(dn * Math.sin(Math.PI * w2)));
      }
      /* a little water vapour escapes while the stoma is open at night: the cool air keeps it little */
      for (var q = 0; q < vaps.length; q++) {
        var z = frac(t / 4 + q / vaps.length);
        vaps[q].setAttribute('transform', 'translate(' + adF(320 + (q - 1.5) * 10 * z) + ' ' + adF(190 - 170 * z) + ')');
        vaps[q].setAttribute('opacity', adF(nightW * .8 * Math.sin(Math.PI * z)));
      }
      R.co2tag.setAttribute('x', dn < .5 ? '352' : '440'); R.co2tag.setAttribute('y', dn < .5 ? '100' : '232');
      R.co2tag.setAttribute('opacity', adF(Math.abs(dn - .5) * 2));
    }
    /* Reduce motion: one still cannot hold both halves of the day, so there are two, night and day, and a button between
       them (the static stand-in for the loop) */
    return { el: el, w: W, h: H, dur: 1e9, loop: true, still: 6.4, stills: [[6.4, 'Show the day'], [11, 'Show the night']], render: render,
             ref: function (name) {
               if (name === 'chloro') {
                 var right = nearChl.filter(function (p) { return p[0] > 360; }).sort(function (x, y) { return y[1] - x[1]; });
                 var c = right[0] || nearChl[0]; return c ? [c[0] / W * 100, c[1] / H * 100] : null;
               }
               return null;
             } };
  };

  /* ----- a picture with its labels, and its animation if it has one ----- */
  function adFigure(pic, host, keyEl, alive) {
    var fig = h('div', 'adv__fig'), frame = h('div', 'adv__frame'), labs = h('div', 'adv__labs');
    var over = adSvg('svg', { 'class': 'adv__over', 'aria-hidden': 'true' });
    var iw = 4, ih = 3, D = null, still = adStill();
    if (pic.svg && AD_DIAGRAMS[pic.svg]) {
      D = AD_DIAGRAMS[pic.svg](); iw = D.w; ih = D.h; frame.appendChild(D.el); frame.classList.add('adv__frame--svg');
    } else if (pic.img) {
      var P = W.picture({ img: pic.img, alt: pic.alt || '' });
      var wh = (global.PHOTO_SIZE || {})[pic.img + '-900.jpg'] || [900, 600];
      iw = wh[0]; ih = wh[1];
      P.img.loading = 'eager';
      var SZ = '(max-width: 1000px) 94vw, 560px';
      P.img.sizes = SZ; var so = P.pic.querySelector('source'); if (so) so.sizes = SZ;
      frame.appendChild(P.pic);
    }
    fig.appendChild(frame); fig.appendChild(over); fig.appendChild(labs);
    fig.setAttribute('role', 'img');
    fig.setAttribute('aria-label', (pic.alt || '') + ((pic.pins || []).length ? ' Labelled: ' + pic.pins.map(function (q) { return q[2]; }).join(', ') + '.' : ''));
    host.appendChild(fig);

    var pins = pic.pins || [], G = { left: 0, wi: 0, hi: 0, narrow: false }, items = [], rings = [], fxEls = null;
    function pos(q) {
      var o = q[4] || {}, r = o.ref && D && D.ref ? D.ref(o.ref) : null;
      return r || [q[0], q[1]];
    }
    function layout() {
      var W0 = host.clientWidth; if (!W0) return;
      var maxH = host.classList.contains('adv__stage--fill') ? Math.max(120, host.clientHeight - 6) : Infinity;
      var need = { l: 0, r: 0 };
      pins.forEach(function (q) { var k = q[3] === 'left' ? 'l' : 'r'; need[k] = Math.max(need[k], adTextW(q[2])); });
      function margin(w) { return w ? Math.min(150, Math.max(84, Math.ceil(w) + 18)) : 0; }
      /* a picture that carries its own labels wants the whole width: no gutters at all */
      var mL0 = pic.inside ? 0 : margin(need.l), mR0 = pic.inside ? 0 : margin(need.r);
      var foot = replay || stillB ? 32 : 0;       /* Play again sits UNDER the picture, never on it */
      var room = maxH === Infinity ? Infinity : Math.max(120, maxH - foot);
      var narrow = !pic.inside && (W0 - mL0 - mR0 < 240 || room < 200);
      var mL = narrow ? 0 : mL0, mR = narrow ? 0 : mR0;
      var wi = W0 - mL - mR, hi = wi * ih / iw;
      if (hi > room) { hi = room; wi = hi * iw / ih; }
      var left = mL + (W0 - mL - mR - wi) / 2;
      G = { left: left, wi: wi, hi: hi, narrow: narrow, W0: W0 };
      if (replay) { replay.style.left = adF(left) + 'px'; replay.style.top = adF(hi + 6) + 'px'; }
      if (stillB) { stillB.style.left = adF(left) + 'px'; stillB.style.top = adF(hi + 6) + 'px'; }
      if (D && D.scaleTo) D.scaleTo(wi);
      fig.style.height = adF(hi + foot) + 'px';
      fig.classList.toggle('adv__fig--narrow', narrow);
      frame.style.left = adF(left) + 'px'; frame.style.width = adF(wi) + 'px'; frame.style.height = adF(hi) + 'px';
      over.setAttribute('width', W0); over.setAttribute('height', adF(hi)); over.setAttribute('viewBox', '0 0 ' + W0 + ' ' + adF(hi));
      draw();
    }
    /* rings and leaders are redrawn whenever the size changes; the name tags are HTML, so they wrap */
    function draw() {
      over.innerHTML = ''; labs.innerHTML = ''; items = []; rings = [];
      if (keyEl) keyEl.innerHTML = '';
      (pic.rings || []).forEach(function (r) {
        var g = adSvg('g', { 'class': 'adv__ringg' });
        var e = { cx: G.left + r[0] / 100 * G.wi, cy: r[1] / 100 * G.hi, rx: r[2] / 100 * G.wi, ry: r[3] / 100 * G.hi };
        ['adv__ringhalo', 'adv__ring'].forEach(function (c) { g.appendChild(adSvg('ellipse', { 'class': c, cx: adF(e.cx), cy: adF(e.cy), rx: adF(e.rx), ry: adF(e.ry) })); });
        over.appendChild(g); rings.push(g);
      });
      fxEls = adSvg('g', { 'class': 'adv__fx' }); over.appendChild(fxEls);
      var side = { left: [], right: [] };
      (pic.inside ? [] : pins).forEach(function (q, i) {
        var p = pos(q), it = { q: q, i: i, ax: G.left + p[0] / 100 * G.wi, ay: p[1] / 100 * G.hi, right: q[3] !== 'left' };
        it.g = adSvg('g', { 'class': 'adv__pin' });
        over.appendChild(it.g);
        if (G.narrow) {
          it.g.appendChild(adSvg('circle', { 'class': 'adv__numhalo', cx: adF(it.ax), cy: adF(it.ay), r: 11 }));
          it.g.appendChild(adSvg('circle', { 'class': 'adv__num', cx: adF(it.ax), cy: adF(it.ay), r: 9 }));
          var tx = adSvg('text', { 'class': 'adv__numtxt', x: adF(it.ax), y: adF(it.ay + 4), 'text-anchor': 'middle' });
          tx.textContent = String(i + 1); it.g.appendChild(tx);
          if (keyEl) { it.li = h('li', 'adv__keyi', esc(q[2])); keyEl.appendChild(it.li); }
        } else {
          it.lab = h('span', 'adv__lab adv__lab--' + (it.right ? 'r' : 'l'), esc(q[2]));
          it.lab.style.width = adF(Math.max(60, (it.right ? G.W0 - (G.left + G.wi) : G.left) - 12)) + 'px';
          labs.appendChild(it.lab);
          side[it.right ? 'right' : 'left'].push(it);
        }
        items.push(it);
      });
      if (!G.narrow) ['left', 'right'].forEach(function (k) {
        var list = side[k].sort(function (a, b) { return a.ay - b.ay; }), j;
        list.forEach(function (it) { it.h = it.lab.offsetHeight || 18; it.ly = it.ay; });
        for (j = 1; j < list.length; j++) { var lo = list[j - 1].ly + (list[j - 1].h + list[j].h) / 2 + 4; if (list[j].ly < lo) list[j].ly = lo; }
        for (j = list.length - 1; j >= 0; j--) {
          var hiY = j === list.length - 1 ? G.hi - list[j].h / 2 : list[j + 1].ly - (list[j + 1].h + list[j].h) / 2 - 4;
          if (list[j].ly > hiY) list[j].ly = hiY;
          if (list[j].ly < list[j].h / 2) list[j].ly = list[j].h / 2;
        }
        list.forEach(leader);
      });
      reveal(lastT, true);
    }
    function leader(it) {
      var edge = it.right ? G.left + G.wi : G.left, dir = it.right ? 1 : -1;
      it.lab.style.top = adF(it.ly - it.h / 2) + 'px';
      it.lab.style.left = it.right ? adF(edge + 10) + 'px' : '0px';
      var d = 'M' + adF(it.ax) + ' ' + adF(it.ay) + 'H' + adF(edge + dir * 3) + (Math.abs(it.ly - it.ay) > .5 ? 'L' + adF(edge + dir * 8) + ' ' + adF(it.ly) : 'H' + adF(edge + dir * 8));
      if (!it.hal) {
        it.hal = adSvg('path', { 'class': 'adv__leadhalo' }); it.ln = adSvg('path', { 'class': 'adv__lead' });
        it.dot = adSvg('circle', { 'class': 'adv__dot', r: 2.6 });
        it.g.appendChild(it.hal); it.g.appendChild(it.ln); it.g.appendChild(it.dot);
      }
      it.hal.setAttribute('d', d); it.ln.setAttribute('d', d);
      it.dot.setAttribute('cx', adF(it.ax)); it.dot.setAttribute('cy', adF(it.ay));
    }
    /* a label whose part moves with the drawing (a swaying stalk) follows it, and only its leader moves */
    function follow() {
      if (G.narrow) return;
      items.forEach(function (it) {
        var o = it.q[4] || {}; if (!o.ref) return;
        var p = pos(it.q); it.ax = G.left + p[0] / 100 * G.wi; it.ay = p[1] / 100 * G.hi; leader(it);
      });
    }
    var lastT = -1;
    function reveal(t, instant) {
      lastT = t;
      rings.forEach(function (g) { g.classList.add('is-on'); });
      items.forEach(function (it, k) {
        var at = (it.q[4] || {}).at, on = at == null ? t >= 0 : t >= at;
        if (instant) { it.g.style.transitionDelay = ''; if (it.lab) it.lab.style.transitionDelay = ''; }
        it.g.classList.toggle('is-on', on); if (it.lab) it.lab.classList.toggle('is-on', on); if (it.li) it.li.classList.toggle('is-on', on);
      });
    }

    /* ----- animation: a diagram's own timeline, or a few particles over a photograph ----- */
    var raf = null, t0 = null, ro = null, done = false;
    var fx = pic.fx ? adParticles(pic.fx) : null;
    function frameFn(now) {
      if (!fig.isConnected || (alive && !alive())) { stop(); return; }
      if (t0 == null) t0 = now;
      var t = (now - t0) / 1000, shown = !!fig.offsetParent;
      if (D && !D.loop) {
        var tt = Math.min(t, D.dur);
        D.render(tt); follow(); reveal(tt);
        if (t >= D.dur) { done = true; raf = null; if (replay) replay.hidden = false; return; }
      } else if (D) {
        if (shown) { D.render(t); follow(); reveal(t); }
      } else if (fx) {
        if (shown) fx.step(t, G, fxEls);
      } else { raf = null; return; }
      raf = requestAnimationFrame(frameFn);
    }
    /* with Reduce motion: ONE still holding every part and name (D.stillRender, else D.still), or for a day-and-night
       loop one still for each half and a button between them (D.stills); a pupil may still choose to play it (force) */
    var stillAt = 0, forced = false;
    function showStill() {
      if (D) {
        if (D.stills) D.render(D.stills[stillAt][0]); else if (D.stillRender) D.stillRender(); else D.render(D.still != null ? D.still : D.dur);
        follow(); reveal(1e9, true);
      } else { reveal(1e9, true); if (fx) fx.still(G, fxEls); }
      if (stillB) stillB.textContent = D.stills[stillAt][1];
      if (replay) { replay.hidden = false; replay.textContent = '▶ Play'; }
    }
    function play(force) {
      if (raf) cancelAnimationFrame(raf);
      t0 = null; done = false; if (replay) { replay.hidden = true; replay.textContent = '↻ Play again'; }
      forced = force === true;
      if (still && !forced) { showStill(); return; }
      if (!D) reveal(1e9);
      raf = requestAnimationFrame(frameFn);
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; if (ro) { ro.disconnect(); ro = null; } }
    var replay = null, stillB = null;
    if (D && !D.loop) {
      replay = h('button', 'adv__replay', '↻ Play again'); replay.type = 'button'; replay.hidden = true;
      replay.addEventListener('click', function () { play(true); });
      fig.appendChild(replay);
    }
    if (D && D.stills && still) {
      stillB = h('button', 'adv__replay adv__still', D.stills[0][1]); stillB.type = 'button';
      stillB.addEventListener('click', function () { stillAt = (stillAt + 1) % D.stills.length; showStill(); });
      fig.appendChild(stillB);
    }
    if (D) D.render(0);
    layout();
    if (!D) items.forEach(function (it, k) { it.g.style.transitionDelay = (.35 + k * .18) + 's'; if (it.lab) it.lab.style.transitionDelay = (.35 + k * .18) + 's'; });
    if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (fig.isConnected) layout(); }); ro.observe(host); }
    var frozen = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { fig.classList.add('is-in'); if (!frozen) play(); }); });
    return { stop: stop, layout: layout, fig: fig,
             seek: function (t) { frozen = true; stop(); if (D) { D.render(D.loop ? t : Math.min(t, D.dur)); follow(); reveal(t, true); } else { reveal(1e9, true); if (fx) fx.still(G, fxEls); } fig.classList.add('is-in'); } };
  }

  /* Particles over a photograph, for the two features whose point is something moving that no
     photograph can show: water vapour kept in a pit, and gases passing through a stoma. Positions
     are percentages of the picture, so they stay on the part as the picture is resized. */
  function adParticles(fx) {
    var rnd = adRand(5), P = [], N = fx.type === 'gas' ? 16 : 14;
    function born(k, t) {
      if (fx.type === 'pit') return { k: k, x: fx.stoma[0] + (rnd() - .5) * 2, y: fx.stoma[1] - 1.5, vx: 0, vy: 0, t0: t, out: false, life: 1 };
      var incoming = k % 2 === 0;
      return incoming
        ? { k: k, co2: true, x: fx.pore[0] + (rnd() - .5) * 16, y: fx.above[1] + rnd() * 4, t0: t, stage: 0, life: 1 }
        : { k: k, co2: false, x: fx.below[0] + (rnd() - .5) * 8, y: fx.below[1] + rnd() * 6, t0: t, stage: 0, life: 1 };
    }
    function step(t, G, g) {
      if (!G.wi) return;
      if (!P.length) for (var k = 0; k < N; k++) { var b = born(k, t - rnd() * 3); P.push(b); }
      var dt = 1 / 60;
      P.forEach(function (p, i) {
        if (fx.type === 'pit') {
          var c = fx.pit;
          p.vx += (rnd() - .5) * .9; p.vy += (rnd() - .52) * .9; p.vx *= .86; p.vy *= .86;
          p.x += p.vx * dt * 6; p.y += p.vy * dt * 6;
          var ex = (p.x - c[0]) / c[2], ey = (p.y - c[1]) / c[3];
          if (!p.out && ex * ex + ey * ey > 1) {
            if (p.y < fx.mouth[1] + 1 && Math.abs(p.x - fx.mouth[0]) < c[2] * .5 && rnd() < .05) p.out = true;
            else { p.x = c[0] + (p.x - c[0]) / Math.sqrt(ex * ex + ey * ey) * .96; p.y = c[1] + (p.y - c[1]) / Math.sqrt(ex * ex + ey * ey) * .96; p.vx *= -.5; p.vy *= -.5; }
          }
          if (p.out) { p.vy -= .6; p.life -= dt * .6; }
          if (p.life <= 0 || t - p.t0 > 16) P[i] = born(p.k, t);
        } else {
          var sp = 9 * dt;
          if (p.co2) {
            if (p.stage === 0) { p.x += (fx.pore[0] - p.x) * .035; p.y += sp * 1.1; if (p.y >= fx.pore[1] - .5) p.stage = 1; }
            else { p.x += (rnd() - .5) * .4; p.y += sp; if (p.y > fx.below[1] + 4) p.life -= dt * 1.5; }
          } else {
            if (p.stage === 0) { p.x += (fx.pore[0] - p.x) * .05; p.y -= sp; if (p.y <= fx.pore[1] + .5) p.stage = 1; }
            else { p.x += (rnd() - .5) * .5 + .05; p.y -= sp * 1.1; if (p.y < fx.above[1] + 5) p.life -= dt * 1.5; }
          }
          if (p.life <= 0) P[i] = born(p.k, t);
        }
      });
      paint(G, g, t);
    }
    var els = [], halo = null, tags = [];
    function paint(G, g, t) {
      if (!g) return;
      if (!els.length || els[0].ownerSVGElement !== g.ownerSVGElement) {
        g.innerHTML = ''; els = []; tags = [];
        if (fx.type === 'pit') {
          halo = adSvg('ellipse', { 'class': 'adv__haze' }); g.appendChild(halo);
        } else {
          [['CO₂ in', 'adv__gastag adv__gastag--co2', fx.tagCo2], ['O₂ out', 'adv__gastag adv__gastag--o2', fx.tagO2]].forEach(function (tg) {
            var tx = adSvg('text', { 'class': tg[1] }); tx.textContent = tg[0]; g.appendChild(tx); tags.push([tx, tg[2]]);
          });
        }
        P.forEach(function (p) { var c = adSvg('circle', { r: 3, 'class': 'adv__mol' + (p.co2 ? ' adv__mol--co2' : '') }); g.appendChild(c); els.push(c); });
      }
      if (halo) {
        var c = fx.pit;
        halo.setAttribute('cx', adF(G.left + c[0] / 100 * G.wi)); halo.setAttribute('cy', adF(c[1] / 100 * G.hi));
        halo.setAttribute('rx', adF(c[2] / 100 * G.wi)); halo.setAttribute('ry', adF(c[3] / 100 * G.hi));
        halo.setAttribute('opacity', adF(.5 + .15 * Math.sin(t * 1.6)));
      }
      tags.forEach(function (tg) { tg[0].setAttribute('x', adF(G.left + tg[1][0] / 100 * G.wi)); tg[0].setAttribute('y', adF(tg[1][1] / 100 * G.hi)); });
      P.forEach(function (p, i) {
        if (!els[i]) return;
        els[i].setAttribute('cx', adF(G.left + p.x / 100 * G.wi)); els[i].setAttribute('cy', adF(p.y / 100 * G.hi));
        els[i].setAttribute('opacity', adF(Math.max(0, p.life) * .95));
      });
    }
    return { step: step, still: function (G, g) { for (var s = 0; s < 240; s++) step(s / 60 + 3, G, g); } };
  }

  function adapt(spec) {
    var box = h('div', 'widget ad-w');
    box.appendChild(head(spec.title || 'Read the plant', spec.ask, 'Click the features'));
    var PLANTS = [
      { name: 'A cactus, in a desert', kind: 'xerophyte', problem: 'Too little water; fierce sun; a downpour now and then.', feats: [
        ['Leaves reduced to spines', 'a tiny surface area', 'so almost no water is lost by transpiration — and the spines keep animals off'],
        ['Thick, fleshy stem', 'stores water, and holds the chloroplasts', 'so photosynthesis happens in the stem and the store lasts through the dry season'],
        ['Thick waxy cuticle', 'waterproofs the whole surface', 'so water cannot evaporate through it'],
        ['Few stomata, sunk in pits', 'trap a pocket of humid air over each pore', 'so the concentration gradient out of the plant is small and little water vapour diffuses away'],
        ['Roots spread wide, just under the surface', 'catch rain as soon as it falls', 'before it soaks away or evaporates'],
        /* not in 0610 or the IB guide: marked as an extension, on the chip and in the picture */
        ['Stomata open at night (CAM)', 'take in carbon dioxide in the cool night and store it as an acid', 'so the stomata can stay closed in the heat of the day, and little water is lost', 'ext']] },
      { name: 'A water lily, in a pond', kind: 'hydrophyte', problem: 'Water everywhere; little oxygen in the mud; light only at the surface.', feats: [
        ['Large, flat leaves that float', 'catch light at the surface and touch the air', 'so it can photosynthesise and exchange gases above the water'],
        ['Stomata on the upper surface', 'open onto the air, not the water', 'so carbon dioxide can get in and oxygen out'],
        ['Large air spaces in leaves and stems', 'give buoyancy and carry oxygen down', 'so the leaves float and the roots in the airless mud can respire'],
        ['Thin cuticle', 'there is no water to save', 'so nothing is spent on waterproofing'],
        ['Long, thin, flexible stem', 'the water holds it up', 'so it bends in a current instead of snapping'],
        ['Small roots', 'water and mineral ions come in over the whole surface', 'so a big root system is not needed']] }
    ];
    var PICS = spec.pics || {};
    var wrap = h('div', 'ad'), cards = [], slots = [], chipsAll = [];

    /* ----- the viewer: a heading, the picture, its key and its words ----- */
    var pack = h('div', 'adv'), vhead = h('div', 'adv__head'), stage = h('div', 'adv__stage');
    var keyEl = h('ol', 'adv__key'), cap = h('p', 'adv__cap');
    cap.setAttribute('aria-live', 'polite');
    pack.appendChild(vhead); pack.appendChild(stage); pack.appendChild(keyEl); pack.appendChild(cap);
    var live = null, lastPlant = 0;

    function showIntro() {
      if (live) { live.stop(); live = null; }
      vhead.innerHTML = '<b class="adv__title">See each feature</b>';
      stage.innerHTML = ''; keyEl.innerHTML = '';
      var intro = h('div', 'adv__intro');
      (spec.intro || []).forEach(function (t, k) {
        var tile = h('button', 'adv__tile adv__tile--' + PLANTS[k].kind); tile.type = 'button';
        var P = W.picture({ img: t.img, alt: '' });
        if (P) tile.appendChild(P.pic);
        tile.appendChild(h('span', 'adv__tilecap', esc(PLANTS[k].name)));
        tile.addEventListener('click', function () { var b = cards[k].querySelector('.ad__chip'); if (b) b.click(); });
        intro.appendChild(tile);
      });
      stage.appendChild(intro);
      cap.textContent = 'Click a feature on either plant, and a picture of that feature appears here.';
    }
    function showPic(pi, f) {
      var p = PLANTS[pi], pic = PICS[f[0]];
      if (live) { live.stop(); live = null; }
      vhead.innerHTML = '<span class="adv__tag adv__tag--' + p.kind + '">' + (p.kind === 'xerophyte' ? 'Xerophyte' : 'Hydrophyte') + '</span>' +
                        (f[3] === 'ext' ? '<span class="adv__tag adv__tag--ext">Extension</span>' : '') +
                        '<b class="adv__title">' + esc(f[0]) + '</b>';
      stage.innerHTML = ''; keyEl.innerHTML = '';
      if (!pic) { cap.textContent = ''; return; }
      live = adFigure(pic, stage, keyEl, function () { return box.isConnected; });
      cap.innerHTML = esc(pic.cap || '') + (pic.credit ? '<span class="adv__credit">' + esc(pic.credit) + '</span>' : '');
    }

    PLANTS.forEach(function (p, pi) {
      var col = h('div', 'ad__plant ad__plant--' + p.kind);
      col.innerHTML = '<h4>' + esc(p.name) + '<small>' + esc(p.problem) + '</small></h4>';
      var chips = h('div', 'ad__chips'), say = h('p', 'ad__say', '<i>Click a feature.</i>'), slot = h('div', 'ad__slot');
      p.feats.forEach(function (f) {
        var b = h('button', 'ad__chip' + (f[3] === 'ext' ? ' ad__chip--ext' : ''), esc(f[0]) + (f[3] === 'ext' ? ' <span class="ad__extpill">extension</span>' : '')); b.type = 'button';
        b.setAttribute('data-feat', f[0]);
        b.addEventListener('click', function () {
          chipsAll.forEach(function (x) { x.classList.toggle('is-on', x === b); });
          say.innerHTML = (f[3] === 'ext' ? '<span class="ad__extnote">Extension: not in 0610 or the IB guide</span> ' : '') + '<span class="ad__f">' + esc(f[0]) + '</span> <span class="ad__arrow">→</span> <span class="ad__d">' + esc(f[1]) + '</span> <span class="ad__arrow">→</span> <span class="ad__w">' + esc(f[2]) + '</span>';
          cards.forEach(function (c, k) { if (k !== pi) { var s2 = c.querySelector('.ad__say'); if (s2 && !c.querySelector('.ad__chip.is-on')) s2.innerHTML = '<i>Click a feature.</i>'; } });
          lastPlant = pi;
          showPic(pi, f);
          mount();
        });
        chips.appendChild(b); chipsAll.push(b);
      });
      col.appendChild(chips); col.appendChild(say); col.appendChild(slot);
      cards.push(col); slots.push(slot); wrap.appendChild(col);
    });
    box.appendChild(wrap);
    box.appendChild(h('p', 'widget__note', 'Feature → what it does → why that matters here. An answer with only the first part earns nothing.'));

    /* ----- where the viewer stands: the column, the strip, or inside the widget ----- */
    var wideQ = window.matchMedia('(min-width: 1001px)');
    var stripQ = window.matchMedia('(max-width: 1000px) and (min-height: 561px)');
    var park = h('div', 'ad__park'); park.hidden = true; box.appendChild(park);
    function host() { return document.getElementById('simHost'); }
    function owned() { var hs = host(); return !!(hs && hs.contains(box)); }
    function mode() {
      if (!spec.onStage || owned() || !host()) return 'flow';
      if (wideQ.matches) return 'column';
      if (stripQ.matches) return 'strip';
      return 'flow';
    }
    /* arrange the pack for this mode. In the column the picture never sits in the words: it waits,
       hidden, until the reader is level with the chips and the arbiter stages it. */
    function place(on) {
      var hs = host(), m = mode(), home = slots[lastPlant];
      if (m === 'column') {
        if (stage.parentNode !== pack) pack.insertBefore(stage, keyEl);
        var want = on ? hs : park;
        if (pack.parentNode !== want) { if (want === hs) hs.innerHTML = ''; want.appendChild(pack); }
      } else if (m === 'strip') {
        if (pack.parentNode !== home) home.appendChild(pack);
        if (on) { if (stage.parentNode !== hs) { hs.innerHTML = ''; hs.appendChild(stage); } }
        else if (stage.parentNode !== pack) pack.insertBefore(stage, keyEl);
      } else {
        if (pack.parentNode !== home) home.appendChild(pack);
        if (stage.parentNode !== pack) pack.insertBefore(stage, keyEl);
      }
      stage.classList.toggle('adv__stage--fill', m === 'strip' && on);
      box.classList.toggle('ad--split', m === 'column');
      box.classList.toggle('ad--strip', m === 'strip');
      if (live) live.layout();
    }
    var claim = STAGE.add({
      box: box, rank: 1,                         /* the viewer beats a photograph for the column */
      able: function () { return mode() !== 'flow'; },
      watch: function () { return wrap; },
      on: function () { place(true); },
      off: function () { place(false); }
    });
    function mount() {
      place(STAGE.holding(claim));
      watch();
      STAGE.want(claim, mode() !== 'flow' && (cw ? cw.wants() : reading()));
    }
    box.__onMove = mount;     /* app.js re-runs this after re-parenting the widget */

    function reading() {
      var r = wrap.getBoundingClientRect(), sc = STAGE.scrollerOf(box);
      var t = 0, b = window.innerHeight || 800;
      if (sc) { var q = sc.getBoundingClientRect(); t = q.top; b = q.bottom; }
      var hs = host(), lead = (mode() === 'strip' && hs) ? hs.getBoundingClientRect().height : 0;
      return r.bottom > t + lead + 30 && r.top < b - LOWER * (b - t - lead);
    }
    /* one observer, one fixed band, watching the two plant cards (which do not change size when the
       picture is staged): the same rules the auxin experiments settled on. The band stops a third of
       the way up from the bottom, so opening the station still shows the plant, and the pictures take
       its place only once the reader has scrolled down to the chips. */
    var io = null, cw = null, LOWER = .35;
    function watch() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      var m = mode();
      if (m === 'flow' || !window.IntersectionObserver) { STAGE.want(claim, false); return; }
      if ((cw = cardWatch(box, function (v) { STAGE.want(claim, v); }))) { claim.card = true; return; }
      var col = document.querySelector('.platecol');
      var lead = (m === 'strip' && col) ? Math.round(col.getBoundingClientRect().height) : 0;
      try {
        io = new IntersectionObserver(function (es) {
          if (!es || !es.length) return;
          /* a widget taken off the page (the tab changed) is told once more that it is out of view */
          if (!box.isConnected) { detach(); return; }
          STAGE.want(claim, !!es[es.length - 1].isIntersecting);
        }, { root: STAGE.scrollerOf(box) || null, rootMargin: (-lead - 30) + 'px 0px -' + Math.round(LOWER * 100) + '% 0px', threshold: 0 });
        io.observe(wrap);
      } catch (e) { io = null; }
    }
    function detach() {
      if (io) { io.disconnect(); io = null; }
      if (cw) { cw.stop(); cw = null; }
      if (live) { live.stop(); live = null; }
      wideQ.removeEventListener('change', onWide);
      stripQ.removeEventListener('change', onWide);
      STAGE.drop(claim);
    }
    var onWide = function () { if (box.isConnected) mount(); else detach(); };
    wideQ.addEventListener('change', onWide);
    stripQ.addEventListener('change', onWide);
    box.__onReset = detach;
    /* for the headless checks: show a feature by its chip's name, and jump its animation to time t */
    box.__show = function (name, t) {
      for (var i = 0; i < chipsAll.length; i++) if (chipsAll[i].getAttribute('data-feat') === name) { chipsAll[i].click(); break; }
      if (t != null && live) live.seek(t);
      return !!live;
    };

    showIntro();
    requestAnimationFrame(function () { mount(); });
    return box;
  }

  /* ---------- curio: one strange true thing about plants, fenced off from the syllabus ----------
     Daniel asked for these: "the world of plants is incredible and there are all these kind of
     weird things". A photograph, a short story in plain sentences, and the paper it comes from.
     Every card says, in its own head, that it is beyond both syllabuses, and that an exam question can
     still use it (Daniel, 28 Sep 2026: never "not examined"). ---------- */
  function curio(spec) {
    /* ~like this~ is italic. The lab's own _like this_ means "underline this exam word", which is
       not what a scientific name or a journal title wants, and Terms.mark would escape a raw tag. */
    function ital(html) { return html.replace(/~([^~]+)~/g, '<i>$1</i>'); }
    var box = h('section', 'curio' + (spec.shape === 'tall' ? ' curio--tall' : ''));
    box.appendChild(h('div', 'curio__head',
      '<span class="curio__pill">Did you know?</span>' +
      '<span class="curio__fence">Beyond 0610 and the IB guide — an exam question can still use it.</span>'));
    var body = h('div', 'curio__body');
    if (spec.img) {
      var P = W.picture({ img: spec.img, alt: spec.alt || '' });
      var fig = h('figure', 'curio__fig');
      fig.appendChild(P.pic);
      if (spec.credit) fig.appendChild(h('figcaption', 'curio__credit', ital(esc(spec.credit))));
      body.appendChild(fig);
    }
    var txt = h('div', 'curio__text');
    txt.appendChild(h('h4', 'curio__title', esc(spec.title || '')));
    (spec.body || []).forEach(function (t) { txt.appendChild(h('p', 'curio__p', ital(W.mk(t)))); });
    if (spec.source) txt.appendChild(h('p', 'curio__src', ital(esc(spec.source))));
    body.appendChild(txt);
    box.appendChild(body);
    return box;
  }

  /* ---------- labelphoto: a real photograph, labelled the way a drawing is ----------
     Labels sit in the margins at their part's own height, each on a leader RULED HORIZONTALLY, so no
     two leaders can cross. Parts can be ringed, and neighbouring labels can be bracketed into the
     structure they make up (anther + filament = stamen). Positions are percentages of the picture;
     ring sizes are in the picture's own pixels, so a rotated ring keeps its shape. The leaders and
     rings carry a halo, because a photograph is dark in one place and pale in the next. */
  function labelphoto(spec) {
    var f = h('figure', 'photo lp');
    var wh = (global.PHOTO_SIZE || {})[spec.img + '-900.jpg'] || [400, 400];
    var IW = wh[0], IH = wh[1], PAD = Math.round(IW * 0.40), VW = IW + PAD * 2;
    var pins = spec.pins || [], at = {};
    var s = '<svg viewBox="0 0 ' + VW + ' ' + IH + '" class="lp__svg" role="img" aria-label="' + esc(spec.alt || '') + '">' +
      '<image href="assets/photos/' + spec.img + '-900.jpg" x="' + PAD + '" y="0" width="' + IW + '" height="' + IH + '"/>';
    (spec.rings || []).forEach(function (r) {
      var cx = PAD + r[0] / 100 * IW, cy = r[1] / 100 * IH, tr = r[4] ? ' transform="rotate(' + r[4] + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')"' : '';
      var e = ' cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + r[2] + '" ry="' + r[3] + '"' + tr;
      s += '<ellipse class="lp__ringhalo"' + e + '/><ellipse class="lp__ring"' + e + '/>';
    });
    function textW(t) { return t.length * 7.4; }
    /* where a horizontal line at height y meets a ring, on the side facing the label — so a label can
       name the WHOLE ringed structure (the leader stops on its outline) while another names what is
       inside it (the leader goes in) */
    function ringEdgeX(r, y, right) {
      var cx = PAD + r[0] / 100 * IW, cy = r[1] / 100 * IH, rx = r[2], ry = r[3], th = (r[4] || 0) * Math.PI / 180;
      var A = rx * Math.sin(th), B = ry * Math.cos(th), R = Math.sqrt(A * A + B * B), d = y - cy;
      if (!R || Math.abs(d) > R) return null;
      var al = Math.atan2(A, B), s1 = Math.asin(d / R);
      var xs = [s1 - al, Math.PI - s1 - al].map(function (t) { return cx + rx * Math.cos(t) * Math.cos(th) - ry * Math.sin(t) * Math.sin(th); });
      return right ? Math.max(xs[0], xs[1]) : Math.min(xs[0], xs[1]);
    }
    pins.forEach(function (q) {
      var x = PAD + q[0] / 100 * IW, y = q[1] / 100 * IH, right = q[3] !== 'left';
      if (q[4] && q[4].edgeOf != null && spec.rings && spec.rings[q[4].edgeOf]) {
        var ex = ringEdgeX(spec.rings[q[4].edgeOf], y, right); if (ex != null) x = ex;
      }
      var end = right ? PAD + IW + 5 : PAD - 5, tx = right ? PAD + IW + 11 : PAD - 11;
      at[q[2]] = { y: y, right: right, w: textW(q[2]) };
      var ln = ' x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + end + '" y2="' + y.toFixed(1) + '"';
      s += '<line class="lp__leadhalo"' + ln + '/><line class="lp__lead"' + ln + '/>' +
           '<circle class="lp__dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3"/>' +
           '<text class="lp__lab" x="' + tx + '" y="' + (y + 4.5).toFixed(1) + '"' + (right ? '' : ' text-anchor="end"') + '>' + esc(q[2]) + '</text>';
    });
    /* a bracket joins two labels that sit next to each other on the same side, and names what they make up */
    (spec.groups || []).forEach(function (g) {
      var a = at[g[1]], b = at[g[2]]; if (!a || !b) return;
      var y1 = Math.min(a.y, b.y) - 8, y2 = Math.max(a.y, b.y) + 8, w = Math.max(a.w, b.w), mid = (y1 + y2) / 2;
      if (a.right) {
        var xb = PAD + IW + 11 + w + 9;
        s += '<path class="lp__brace" d="M' + (xb - 6).toFixed(1) + ' ' + y1.toFixed(1) + 'H' + xb.toFixed(1) + 'V' + y2.toFixed(1) + 'H' + (xb - 6).toFixed(1) + '"/>' +
             '<text class="lp__group" x="' + (xb + 8).toFixed(1) + '" y="' + (mid + 4.5).toFixed(1) + '">' + esc(g[3]) + '</text>';
      } else {
        var xl = PAD - 11 - w - 9;
        s += '<path class="lp__brace" d="M' + (xl + 6).toFixed(1) + ' ' + y1.toFixed(1) + 'H' + xl.toFixed(1) + 'V' + y2.toFixed(1) + 'H' + (xl + 6).toFixed(1) + '"/>' +
             '<text class="lp__group" x="' + (xl - 8).toFixed(1) + '" y="' + (mid + 4.5).toFixed(1) + '" text-anchor="end">' + esc(g[3]) + '</text>';
      }
    });
    f.innerHTML = s + '</svg><figcaption>' + (spec.cap ? markCap(spec.cap) + ' · ' : '') + esc(spec.credit || '') + '</figcaption>';
    return f;
  }

  [['video', video], ['germinate', germinate], ['equation', equation], ['limitgraph', limitgraph], ['watch', watch], ['pondweed', pondweed], ['starchtest', starchtest], ['indicator', indicator],
   ['potometer', potometer], ['sourcesink', sourcesink], ['auxin', auxin], ['diagram', diagram], ['labelphoto', labelphoto], ['pollentube', pollentube], ['adapt', adapt],
   ['curio', curio], ['stagephoto', stagephoto]]
    .forEach(function (m) { W.register(m[0], m[1]); });

  global.Learn = { widget: W.widget, reap: W.reap, svgFor: svgFor, DIAGRAMS: DIAGRAMS, PART_INFO: PART_INFO, stageFinder: stageFinder };
})(window);
