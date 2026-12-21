/* The two bars, the drill-down, the bus, and the scale the money is shown in.
   Money is a share of the pot — £100, £1,000, or the tax one person paid.
   People are a share of 87, drawn with the same bus the polls use. The two
   units never swap: a pound is never a passenger. */
(function(){
  if(typeof SPENDING === 'undefined' || typeof BUS87 === 'undefined') return;
  var D = SPENDING;
  var roomSvg = BUS87.roomSvg, seatCounts = BUS87.seatCounts;

  /* house colours, the same pair the polls use for a two-way split */
  var C_IN = '#2AA198', C_GAP = '#E28A2B', C_REST = '#C2BDB0';

  var sel = null, kidSel = null, mode = 'now';
  var esc = function(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };

  /* ---------- the scale everything is priced in ---------- */
  /* '100' and '1000' are the same pot cut finer: at £100 the Christmas Bonus
     rounds to a penny. 'me' divides by one person's income tax and NI, which
     changes the labels and not one proportion — tax is not earmarked, and the
     page says so where you set it. */
  var SCALE = {mode:'100', tax:null, gross:null};
  /* 'me' with nothing typed in yet is still £100: the control reveals the box
     rather than blanking every figure on the page while you find your payslip */
  function hasTax(){ return SCALE.mode === 'me' && SCALE.tax > 0; }
  function pot(){ return hasTax() ? SCALE.tax : (SCALE.mode === '1000' ? 1000 : 100); }
  function amt(bn){
    var v = bn / D.tme * pot();
    var sign = v < 0 ? '\u2212' : '';          // a real minus, and in front of the £
    v = Math.abs(v);
    if(hasTax() && v >= 100) return sign + '£' + Math.round(v).toLocaleString();
    return sign + '£' + v.toFixed(2);
  }
  function potLabel(){
    return hasTax() ? 'of the £' + Math.round(SCALE.tax).toLocaleString() + ' you paid'
         : SCALE.mode === '1000' ? 'of every £1,000' : 'of every £100';
  }

  /* 2025-26 rates, England, Wales and Northern Ireland. HMRC, Rates and
     thresholds for employers 2025 to 2026: personal allowance £12,570,
     basic 20% on the first £37,700 of taxable income, higher 40% to £125,140
     of income, additional 45% above; employee NI 8% from £12,570 to £50,270
     and 2% above. Scotland has its own six bands and is not modelled. */
  function taxAndNI(gross){
    if(!(gross > 0)) return null;
    var pa = gross > 100000 ? Math.max(0, 12570 - (gross - 100000) / 2) : 12570;
    var ti = Math.max(0, gross - pa);
    var it = Math.min(ti, 37700) * 0.20
           + Math.min(Math.max(ti - 37700, 0), 112570 - 37700) * 0.40
           + Math.max(ti - 112570, 0) * 0.45;
    var ni = Math.min(Math.max(gross - 12570, 0), 50270 - 12570) * 0.08
           + Math.max(gross - 50270, 0) * 0.02;
    return {it: it, ni: ni, total: it + ni};
  }

  /* 13226 (thousands) -> "13.23 million", 41 -> "41,000" */
  function headcount(th){
    return th >= 1000 ? (th/1000).toFixed(2).replace(/\.?0+$/,'') + ' million'
                      : Math.round(th).toLocaleString() + ',000';
  }

  document.getElementById('seatPeople').textContent = D.seatPeople.toLocaleString();

  /* ---------- the two bars ---------- */
  function drawBar(el, items, pickable){
    el.innerHTML = '';
    items.forEach(function(d){
      var s = document.createElement('span');
      s.style.width = Math.max(d.bn / D.tme * 100, 0) + '%';
      if(d.borrowed){ s.className = 'seg-b'; } else { s.style.background = 'var(--ink-soft)'; }
      s.title = d.n + ' ' + amt(d.bn);
      if(pickable){ s.dataset.seg = d.k; s.style.cursor = 'pointer'; }
      el.appendChild(s);
    });
  }
  function paintBar(el){
    Array.prototype.forEach.call(el.children, function(s){
      if(!s.dataset.seg) return;
      s.style.background = (s.dataset.seg === sel) ? 'var(--accent)'
                         : (sel ? 'var(--dk-border)' : 'var(--ink-soft)');
    });
  }

  /* ---------- where it came from ---------- */
  var listFrom = document.getElementById('listFrom');
  function renderFrom(){
    listFrom.innerHTML = '';
    D.frm.forEach(function(d){
      var r = document.createElement('div');
      r.className = 'sp-row';
      r.innerHTML = '<span class="lbl">' + esc(d.n)
        + (d.src === 'derived' ? '<span class="sp-flag">Derived</span>' : '')
        + '</span><span class="amt">' + amt(d.bn) + '</span>';
      listFrom.appendChild(r);
    });
    drawBar(document.getElementById('barFrom'), D.frm, false);
  }
  var resid = D.frm.filter(function(d){ return d.src === 'derived'; })[0];
  if(resid) document.getElementById('fromNote').textContent = resid.note;

  /* ---------- the bus ---------- */
  function entitledRate(k){
    /* only a take-up rate that can actually be applied to this caseload:
       the pensioner-only and universal credit figures cannot be */
    return (k.takeup && k.takeup.rate && !k.takeup.pens) ? k.takeup.rate : null;
  }
  function groupsFor(k, which){
    var rate = entitledRate(k);
    if(which === 'ent' && rate){
      var ent = k.caseload / (rate/100);
      return [
        {label:'Receiving it',           share:k.caseload,        pct:null, color:C_IN},
        {label:'Entitled, not claiming', share:ent - k.caseload,  pct:null, color:C_GAP},
        {label:'Everyone else',          share:D.pop/1000 - ent,  pct:null, color:C_REST}
      ];
    }
    return [
      {label:'Receiving it',  share:k.caseload,                           pct:null, color:C_IN},
      {label:'Everyone else', share:Math.max(D.pop/1000 - k.caseload, 0), pct:null, color:C_REST}
    ];
  }
  function busFor(k, i, which){
    var groups = groupsFor(k, which);
    /* one seed per benefit, stable faces: switching view keeps the same 87
       people in the same seats and only changes what they are counted in */
    var out = roomSvg(groups, 601 + i * 13, false, true);
    var legend = groups.map(function(g, gi){
      return '<span class="legend-item"><span class="legend-swatch" style="background:' + g.color
           + '"></span>' + g.label + ' (' + out.counts[gi] + ')</span>';
    }).join('');
    return '<div class="room-wrap" data-groups=\'' + JSON.stringify(groups.map(function(g, gi){
        return {l: g.label, n: out.counts[gi], h: Math.round(g.share * 1000)};
      })).replace(/'/g, '&#39;') + '\'>' + out.svg + '</div>'
      + '<div class="legend">' + legend + '</div>'
      + '<p class="sp-pax" aria-live="polite">Each figure stands for ' + D.seatPeople.toLocaleString() + ' people.</p>';
  }

  /* ---------- the people layer under one policy ---------- */
  function people(k, i){
    if(k.gap)     return '<p class="sp-why">' + k.note + '</p>';
    if(k.nocount) return '<p class="sp-why">' + k.nocount + '</p>';
    if(k.seats == null) return '';

    var rate = entitledRate(k);
    var h = '<div class="sp-people">';
    if(rate){
      h += '<div class="bdrow" role="group" aria-label="Show who the payment reaches">'
         + '<span class="sortbar-label">Show</span>'
         + '<button class="sortbtn' + (mode === 'now' ? ' active' : '') + '" type="button" data-mode="now"'
         + ' aria-pressed="' + (mode === 'now') + '">Who received it</button>'
         + '<button class="sortbtn' + (mode === 'ent' ? ' active' : '') + '" type="button" data-mode="ent"'
         + ' aria-pressed="' + (mode === 'ent') + '">Who was entitled</button></div>';
    }
    var which = rate ? mode : 'now';
    var counts = seatCounts(groupsFor(k, which));

    if(which === 'ent'){
      h += '<p class="sp-count"><strong>' + counts[0] + ' of 87 received it. '
         + (counts[1] === 1 ? 'One more was' : counts[1] + ' more were')
         + ' entitled and did not claim it.</strong></p>'
         + busFor(k, i, 'ent')
         + '<p class="analysis">' + k.takeup.note + '</p>';
    } else {
      var line = headcount(k.caseload) + ' people received it in ' + D.year + ', ';
      line += counts[0] > 0 ? counts[0] + ' of every 87.' : 'too few to earn one of the 87 seats.';
      if(k.unit === 'person' && k.per) line += ' That is about £' + k.per.toLocaleString() + ' each over the year.';
      h += '<p class="sp-count"><strong>' + line + '</strong></p>' + busFor(k, i, 'now');
      if(k.unitNote) h += '<p class="analysis">' + k.unitNote + '</p>';
      if(k.takeup && !rate) h += '<p class="analysis">' + k.takeup.note + '</p>';
    }
    h += '<div class="entry-actions">'
      + '<button type="button" class="act-btn" data-act="share">Share link</button>'
      + '<button type="button" class="act-btn" data-act="image">Save as image</button>'
      + '<span class="act-status" role="status" aria-live="polite"></span></div>';
    return h + '</div>';
  }

  /* ---------- a category panel ---------- */
  function panel(cat){
    var kids = D.kids[cat.k];
    var h = '<div class="sp-panel"><h3>' + esc(cat.n) + ', ' + amt(cat.bn) + ' ' + potLabel() + '</h3>';
    if(!kids){
      h += '<p class="sp-why">' + (cat.why || '') + '</p></div>';
      return h;
    }
    h += '<p class="sp-bn">£' + cat.bn.toLocaleString() + 'bn in ' + D.year + '.</p>';
    kids.forEach(function(k, i){
      var open = kidSel === i;
      h += '<button class="sp-kid" type="button" data-kid="' + i + '" aria-expanded="' + open + '">'
         + '<span class="klbl">' + esc(k.n) + '</span>'
         + '<span class="kamt">' + amt(k.bn) + '</span></button>';
      if(open) h += people(k, i);
    });
    return h + '</div>';
  }

  /* ---------- what it went on ---------- */
  var listTo = document.getElementById('listTo');
  var barTo  = document.getElementById('barTo');

  function render(){
    renderFrom();
    listTo.innerHTML = '';
    D.to.forEach(function(cat){
      var open = sel === cat.k;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sp-row';
      b.dataset.cat = cat.k;
      b.setAttribute('aria-expanded', open);
      b.innerHTML = '<span class="lbl">' + esc(cat.n) + ' <span class="caret">'
        + (open ? '&#9662;' : '&#9656;') + '</span></span>'
        + '<span class="amt">' + amt(cat.bn) + '</span>';
      listTo.appendChild(b);
      if(open){
        var wrap = document.createElement('div');
        wrap.innerHTML = panel(cat);
        listTo.appendChild(wrap);
      }
    });
    drawBar(barTo, D.to, true);
    paintBar(barTo);
    document.querySelectorAll('.sp-scaleword').forEach(function(el){ el.textContent = potLabel(); });
    /* in 'my share' the sentence has to change, not just the numbers: your
       own money is all tax, so none of it was borrowed. What is true is what
       share of it went on servicing borrowing. */
    var pull = document.getElementById('pullLine');
    var cav = document.getElementById('pullCav');
    if(cav) cav.hidden = hasTax();   // the near-match is between two figures only one of which is left
    if(!pull) return;
    if(hasTax()){
      pull.innerHTML = '<strong>' + amt(130.3) + ' of the £' + Math.round(SCALE.tax).toLocaleString()
        + ' you paid went on interest on money borrowed before.</strong> Across the whole budget, £'
        + (D.psnb / D.tme * 100).toFixed(2) + ' of every £100 spent was borrowed rather than raised in tax.';
    } else {
      pull.innerHTML = '<strong>' + amt(D.psnb) + ' ' + potLabel()
        + ' the government spent was borrowed. ' + amt(130.3)
        + ' went on interest on what it had borrowed before.</strong>';
    }
  }

  function urlNow(){
    var u = location.origin + location.pathname;
    if(sel) u += '?c=' + sel + (kidSel != null ? '&b=' + kidSel : '');
    return u;
  }
  function pushUrl(){
    try{ history.replaceState(null, '', urlNow().replace(location.origin, '')); }catch(e){}
  }
  function open(k){
    sel = (sel === k) ? null : k;
    kidSel = null; mode = 'now';
    render(); pushUrl();
  }

  /* ---------- clicks ---------- */
  listTo.addEventListener('click', function(e){
    var act = e.target.closest('[data-act]');
    if(act){ doAct(act); return; }
    var tab = e.target.closest('[data-mode]');
    if(tab){ mode = tab.dataset.mode; render(); return; }
    var kid = e.target.closest('[data-kid]');
    if(kid){
      var i = +kid.dataset.kid;
      kidSel = (kidSel === i) ? null : i;
      mode = 'now';
      render(); pushUrl();
      return;
    }
    var cat = e.target.closest('[data-cat]');
    if(cat) open(cat.dataset.cat);
  });
  barTo.addEventListener('click', function(e){
    var s = e.target.closest('[data-seg]');
    if(s) open(s.dataset.seg);
  });

  /* ---------- who is this passenger ---------- */
  /* every figure carries the group it was counted in, so pointing at one can
     say what it is one of rather than leaving 87 anonymous shapes */
  listTo.addEventListener('pointerover', function(e){
    var pax = e.target.closest('.pax');
    var wrap = e.target.closest('.room-wrap');
    if(!wrap) return;
    var cap = wrap.parentNode.querySelector('.sp-pax');
    if(!cap) return;
    if(!pax){ cap.textContent = cap.dataset.base; return; }
    var groups = JSON.parse(wrap.dataset.groups);
    var g = groups[+pax.dataset.g];
    if(!g) return;
    if(!cap.dataset.base) cap.dataset.base = cap.textContent;
    cap.textContent = 'This passenger is one of ' + headcount(g.h/1000) + ' '
      + (g.l === 'Everyone else' ? 'people the payment did not reach' : g.l.toLowerCase())
      + ', ' + g.n + ' of the 87.';
  });
  listTo.addEventListener('pointerleave', function(){
    document.querySelectorAll('.sp-pax').forEach(function(cap){
      if(cap.dataset.base) cap.textContent = cap.dataset.base;
    });
  }, true);

  /* ---------- share and save ---------- */
  function status(btn, msg){
    var el = btn.parentNode.querySelector('.act-status');
    if(el) el.textContent = msg;
  }
  async function doAct(btn){
    var cat = D.to.filter(function(t){ return t.k === sel; })[0];
    var k = cat && D.kids[cat.k] && D.kids[cat.k][kidSel];
    if(!k) return;
    if(btn.dataset.act === 'share'){
      try{
        await navigator.clipboard.writeText(urlNow());
        status(btn, 'Link copied');
      }catch(err){ window.prompt('Copy this link', urlNow()); }
      return;
    }
    var panelEl = btn.closest('.sp-people');
    var room = panelEl && panelEl.querySelector('svg.room');
    if(!room || typeof CARD87 === 'undefined'){ status(btn, 'Not available here'); return; }
    status(btn, 'Making image…');
    try{
      await CARD87.save({
        kicker: 'Where the money goes · ' + cat.n + ' · ' + D.year,
        headline: panelEl.querySelector('.sp-count').textContent,
        strapline: 'Where the UK government’s money goes',
        busSvg: room,
        legend: Array.prototype.map.call(panelEl.querySelectorAll('.legend .legend-item'), function(li){
          return {color: li.querySelector('.legend-swatch').style.background,
                  text: li.textContent.replace(/\s+/g, ' ').trim()};
        }),
        source: 'Source: DWP, Benefit expenditure and caseload tables, Autumn 2026. '
              + k.n + ', ' + D.year + ' outturn.',
        filename: 'the87-money-' + k.n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png',
        shareTitle: k.n
      });
      status(btn, 'Image saved');
    }catch(err){
      if(err && err.name === 'AbortError'){ status(btn, ''); return; }
      console.error(err);
      status(btn, 'Could not make the image here');
    }
  }

  /* ---------- the scale control ---------- */
  var scaleBar = document.getElementById('scaleBar');
  var taxBox   = document.getElementById('taxBox');
  var salary   = document.getElementById('salary');
  var taxOut   = document.getElementById('taxOut');

  function setScale(m){
    SCALE.mode = m;
    Array.prototype.forEach.call(scaleBar.querySelectorAll('[data-scale]'), function(b){
      var on = b.dataset.scale === m;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    taxBox.hidden = (m !== 'me');
    if(m === 'me' && !SCALE.tax){ salary.focus(); }
    render();
  }
  scaleBar.addEventListener('click', function(e){
    var b = e.target.closest('[data-scale]');
    if(!b) return;
    setScale(b.dataset.scale);
  });
  salary.addEventListener('input', function(){
    var g = parseFloat(String(salary.value).replace(/[^0-9.]/g, ''));
    var t = taxAndNI(g);
    if(!t){ SCALE.tax = null; SCALE.gross = null; taxOut.textContent = ''; render(); return; }
    SCALE.tax = t.total; SCALE.gross = g;
    taxOut.innerHTML = 'On £' + Math.round(g).toLocaleString() + ' you paid about <strong>£'
      + Math.round(t.total).toLocaleString() + '</strong> in ' + D.year
      + ': £' + Math.round(t.it).toLocaleString() + ' income tax and £'
      + Math.round(t.ni).toLocaleString() + ' National Insurance. '
      + 'The figures below are that £' + Math.round(t.total).toLocaleString()
      + ' split the way the whole budget was split.';
    render();
  });

  /* a shared link carries the section in the query string: the scrapers keep a
     query string and throw a fragment away */
  try{
    var q = new URLSearchParams(location.search);
    var want = q.get('c');
    if(want && D.to.some(function(t){ return t.k === want; })){
      sel = want;
      var b = parseInt(q.get('b'), 10);
      if(!isNaN(b) && D.kids[sel] && D.kids[sel][b]) kidSel = b;
    }
  }catch(e){}

  render();
})();
