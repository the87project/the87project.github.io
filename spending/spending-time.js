/* How the £100 has changed, 2003-04 to 2025-26.
   PESA table 4.2 gives the same twelve functions and the total for every one
   of those years, so each year can be cut into its own £100. You draw the
   debt-interest line first, because what you expect is the point of the
   chart; the real line only appears once you have committed to one. */
(function(){
  if(typeof SPENDING === 'undefined') return;
  var D = SPENDING, H = D.hist;
  if(!H) return;
  var host = document.getElementById('timeSec');
  if(!host) return;

  var YEARS = H.years, N = YEARS.length;
  var NAME = {}; D.to.forEach(function(t){ NAME[t.k] = t.n; });
  NAME.di = 'Interest on government debt';

  /* the line you are asked to draw */
  var KEY = 'di';
  function share(k, i){ return H.bn[k][i] / H.bn.tme[i] * 100; }
  var real = YEARS.map(function(_, i){ return share(KEY, i); });

  /* ---------- chart geometry ---------- */
  /* a phone gets a narrower, taller drawing: a 760x330 box scaled into a
     343px column is 149px high, which is nothing to draw a line on */
  var narrow = (host.clientWidth || 760) < 540;
  var W = narrow ? 380 : 760, Hh = narrow ? 300 : 330;
  var L = 44, R = 12, T = 14, B = 40;
  var YMAX = 14;                      // debt interest sits between 6% and 10%
  var x = function(i){ return L + i * (W - L - R) / (N - 1); };
  var y = function(v){ return T + (1 - v / YMAX) * (Hh - T - B); };
  var nearest = function(px){ return Math.max(0, Math.min(N - 1, Math.round((px - L) / ((W - L - R) / (N - 1))))); };

  var guess = new Array(N).fill(null);
  var revealed = false;

  var svg = document.getElementById('timeChart');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + Hh);
  var btn = document.getElementById('timeReveal');
  var verdict = document.getElementById('timeVerdict');

  function path(vals){
    var d = '', started = false;
    vals.forEach(function(v, i){
      if(v == null){ started = false; return; }
      d += (started ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1) + ' ';
      started = true;
    });
    return d.trim();
  }
  function drawn(){ return guess.filter(function(v){ return v != null; }).length; }

  function paint(){
    var g = '';
    // gridlines and the % axis
    for(var v = 0; v <= YMAX; v += 2){
      g += '<line x1="' + L + '" y1="' + y(v) + '" x2="' + (W - R) + '" y2="' + y(v)
         + '" stroke="var(--rule)" stroke-width="1"/>'
         + '<text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-family="IBM Plex Mono, monospace"'
         + ' font-size="10" fill="var(--ink-soft)">£' + v + '</text>';
    }
    // every fifth year, so the axis does not turn into a wall of type
    var every = narrow ? 8 : 5;
    YEARS.forEach(function(yr, i){
      // the last year always prints; a neighbour too close to it does not
      if(i !== N - 1 && (i % every || N - 1 - i < every - 1)) return;
      var anc = i === 0 ? 'start' : (i === N - 1 ? 'end' : 'middle');
      g += '<text x="' + x(i) + '" y="' + (Hh - 20) + '" text-anchor="' + anc + '" font-family="IBM Plex Mono, monospace"'
         + ' font-size="10" fill="var(--ink-soft)">' + yr + '</text>';
    });
    // the definitional breaks, marked rather than smoothed over
    if(revealed){
      H.breaks.forEach(function(b){
        var i = YEARS.indexOf(b.year);
        if(i < 0) return;
        g += '<line x1="' + x(i) + '" y1="' + T + '" x2="' + x(i) + '" y2="' + (Hh - B)
           + '" stroke="var(--dk-border)" stroke-width="1" stroke-dasharray="3 4"/>';
      });
    }
    if(drawn()) g += '<path d="' + path(guess) + '" fill="none" stroke="var(--ink-soft)" stroke-width="2"'
                   + ' stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round"/>';
    if(revealed){
      g += '<path d="' + path(real) + '" fill="none" stroke="var(--accent)" stroke-width="2.5"'
         + ' stroke-linecap="round" stroke-linejoin="round"/>';
      g += '<circle cx="' + x(N - 1) + '" cy="' + y(real[N - 1]) + '" r="4" fill="var(--accent)"/>';
    }
    svg.innerHTML = g;
    btn.disabled = revealed || drawn() < Math.ceil(N * 0.6);
    btn.textContent = revealed ? 'Draw it again' : 'Show the real line';
    if(revealed) btn.disabled = false;
  }

  /* ---------- drawing ---------- */
  var drawing = false;
  function put(ev){
    var r = svg.getBoundingClientRect();
    var px = (ev.clientX - r.left) / r.width * W;
    var py = (ev.clientY - r.top) / r.height * Hh;
    var v = (1 - (py - T) / (Hh - T - B)) * YMAX;
    guess[nearest(px)] = Math.max(0, Math.min(YMAX, v));
    paint();
  }
  svg.addEventListener('pointerdown', function(ev){
    if(revealed) return;
    drawing = true; svg.setPointerCapture(ev.pointerId); put(ev); ev.preventDefault();
  });
  svg.addEventListener('pointermove', function(ev){ if(drawing) put(ev); });
  svg.addEventListener('pointerup', function(){ drawing = false; });
  svg.addEventListener('pointercancel', function(){ drawing = false; });

  btn.addEventListener('click', function(){
    if(revealed){
      revealed = false; guess = new Array(N).fill(null);
      verdict.innerHTML = ''; thenBlock.hidden = true; paint(); return;
    }
    revealed = true;
    thenBlock.hidden = false;
    var n = 0, err = 0;
    guess.forEach(function(v, i){ if(v != null){ n++; err += Math.abs(v - real[i]); } });
    /* a line drawn with a finger often stops a column short of the right
       edge, so compare at the last year they actually reached */
    var last = -1;
    guess.forEach(function(v, i){ if(v != null) last = i; });
    var mine = last >= 0 ? guess[last] : null, now = real[N - 1], then = real[0];
    verdict.innerHTML = '<p><strong>Debt interest took £' + then.toFixed(2) + ' of every £100 in '
      + YEARS[0] + ' and £' + now.toFixed(2) + ' in ' + YEARS[N - 1] + '.</strong>'
      + (mine != null ? ' You had it at £' + mine.toFixed(2) + ' by ' + YEARS[last]
         + ', where it really was £' + real[last].toFixed(2) + '. Across the years you drew, your line was out by £'
         + (err / n).toFixed(2) + ' on average.' : '')
      + '</p><p class="sp-note">The dotted verticals are years when the definition changed, so the line either '
      + 'side of one is not comparing like with like: '
      + H.breaks.map(function(b){ return '<strong>' + b.year + '</strong> ' + b.note; }).join(' ')
      + '</p>';
    paint();
    thenNow();
  });

  /* ---------- then and now ---------- */
  var thenBlock = document.getElementById('thenBlock');
  var pick = document.getElementById('thenYear');
  var out  = document.getElementById('thenNow');
  YEARS.slice(0, N - 1).forEach(function(yr, i){
    var o = document.createElement('option');
    o.value = i; o.textContent = yr;
    if(yr === '2010-11') o.selected = true;
    pick.appendChild(o);
  });

  function barFor(i){
    return '<div class="sp-bar">' + D.to.map(function(t){
      var s = share(t.k, i);
      return '<span style="width:' + Math.max(s, 0) + '%;background:var(--ink-soft)" title="'
           + t.n + ' £' + s.toFixed(2) + '"></span>';
    }).join('') + '</div>';
  }
  function thenNow(){
    var i = +pick.value;
    var rows = D.to.map(function(t){
      return {n: t.n, then: share(t.k, i), now: share(t.k, N - 1)};
    }).sort(function(a, b){ return Math.abs(b.now - b.then) - Math.abs(a.now - a.then); });
    out.innerHTML =
        '<p class="sp-bn">' + YEARS[i] + ' · total spending £' + H.bn.tme[i].toLocaleString() + 'bn</p>'
      + barFor(i)
      + '<p class="sp-bn" style="margin-top:14px">' + YEARS[N - 1] + ' · total spending £'
      + H.bn.tme[N - 1].toLocaleString() + 'bn</p>'
      + barFor(N - 1)
      + rows.map(function(r){
          var d = r.now - r.then;
          return '<div class="sp-row"><span class="lbl">' + r.n + '</span><span class="amt">£'
            + r.then.toFixed(2) + ' <span class="caret">→</span> £' + r.now.toFixed(2)
            + ' <span class="sp-delta" style="color:' + (Math.abs(d) < 0.5 ? 'var(--ink-soft)' : 'var(--accent)')
            + '">' + (d >= 0 ? '+' : '−') + '£' + Math.abs(d).toFixed(2) + '</span></span></div>';
        }).join('')
      + '<p class="sp-note">Both columns are that year’s own £100, so this is what changed in the shape of '
      + 'spending, not in its size. Cash spending rose from £' + H.bn.tme[i].toLocaleString() + 'bn to £'
      + H.bn.tme[N - 1].toLocaleString() + 'bn over the same stretch, and none of it is adjusted for inflation.</p>';
  }
  pick.addEventListener('change', function(){ if(revealed) thenNow(); });

  paint();
})();
