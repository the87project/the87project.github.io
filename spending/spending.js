/* The two bars, the drill-down, and the bus.
   Money is a share of every £100. People are a share of 87, drawn with the
   same bus the polls use (/bus87.js), so a passenger here and a passenger on
   a poll mean the same thing. A pound is never drawn as a passenger. */
(function(){
  if(typeof SPENDING === 'undefined' || typeof BUS87 === 'undefined') return;
  var D = SPENDING;
  var roomSvg = BUS87.roomSvg, seatCounts = BUS87.seatCounts;

  /* house colours, the same pair the polls use for a two-way split */
  var C_IN = '#2AA198', C_GAP = '#E28A2B', C_REST = '#C2BDB0';

  var sel = null, kidSel = null, mode = 'now';
  var money = function(p){ return '£' + p.toFixed(2); };
  var esc = function(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
  /* 13226 (thousands) -> "13.23 million", 41 -> "41,000" */
  var headcount = function(th){
    return th >= 1000 ? (th/1000).toFixed(2).replace(/\.?0+$/,'') + ' million'
                      : Math.round(th).toLocaleString() + ',000';
  };

  document.getElementById('seatPeople').textContent = D.seatPeople.toLocaleString();
  document.getElementById('pullLine').innerHTML =
    '<strong>' + money(D.borrowedP) + ' of every £100 the government spent was borrowed. '
    + money(D.interestP) + ' went on interest on what it had borrowed before.</strong>';

  /* ---------- the two bars ---------- */
  function drawBar(el, items, pickable){
    el.innerHTML = '';
    items.forEach(function(d){
      var s = document.createElement('span');
      s.style.width = Math.max(d.p, 0) + '%';
      if(d.borrowed){ s.className = 'seg-b'; } else { s.style.background = 'var(--ink-soft)'; }
      s.title = d.n + ' ' + money(d.p);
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
  D.frm.forEach(function(d){
    var r = document.createElement('div');
    r.className = 'sp-row';
    r.innerHTML = '<span class="lbl">' + esc(d.n)
      + (d.src === 'derived' ? '<span class="sp-flag">Derived</span>' : '')
      + '</span><span class="amt">' + money(d.p) + '</span>';
    listFrom.appendChild(r);
  });
  var resid = D.frm.filter(function(d){ return d.src === 'derived'; })[0];
  if(resid) document.getElementById('fromNote').textContent = resid.note;
  drawBar(document.getElementById('barFrom'), D.frm, false);

  /* ---------- the bus ---------- */
  var seatsLeft = function(k){ return Math.max(D.pop/1000 - k.caseload, 0); };

  /* An entitled bus is only drawn where DWP publishes a take-up rate that can
     actually be applied to this caseload. Pensioner-only rates and the
     universal credit figure cannot, and those rows get no second view. */
  function entitledRate(k){
    return (k.takeup && k.takeup.rate && !k.takeup.pens) ? k.takeup.rate : null;
  }

  function groupsFor(k, which){
    var rate = entitledRate(k);
    if(which === 'ent' && rate){
      var ent = k.caseload / (rate/100);
      return [
        {label:'Receiving it',          share:k.caseload,        pct:null, color:C_IN},
        {label:'Entitled, not claiming', share:ent - k.caseload, pct:null, color:C_GAP},
        {label:'Everyone else',          share:D.pop/1000 - ent, pct:null, color:C_REST}
      ];
    }
    return [
      {label:'Receiving it',  share:k.caseload,  pct:null, color:C_IN},
      {label:'Everyone else', share:seatsLeft(k), pct:null, color:C_REST}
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
    return '<div class="room-wrap">' + out.svg + '</div><div class="legend">' + legend + '</div>';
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
    return h + '</div>';
  }

  /* ---------- a category panel ---------- */
  function panel(cat){
    var kids = D.kids[cat.k];
    var h = '<div class="sp-panel"><h3>' + esc(cat.n) + ', ' + money(cat.p) + ' of every £100</h3>';
    if(!kids){
      h += '<p class="sp-why">' + (cat.why || '') + '</p></div>';
      return h;
    }
    h += '<p class="sp-bn">£' + cat.bn.toLocaleString() + 'bn in ' + D.year + '.</p>';
    kids.forEach(function(k, i){
      var open = kidSel === i;
      h += '<button class="sp-kid" type="button" data-kid="' + i + '" aria-expanded="' + open + '">'
         + '<span class="klbl">' + esc(k.n) + '</span>'
         + '<span class="kamt">' + money(k.p) + '</span></button>';
      if(open) h += people(k, i);
    });
    return h + '</div>';
  }

  /* ---------- what it went on ---------- */
  var listTo = document.getElementById('listTo');
  var barTo  = document.getElementById('barTo');
  drawBar(barTo, D.to, true);

  function render(){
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
        + '<span class="amt">' + money(cat.p) + '</span>';
      listTo.appendChild(b);
      if(open){
        var wrap = document.createElement('div');
        wrap.innerHTML = panel(cat);
        listTo.appendChild(wrap);
      }
    });
    paintBar(barTo);
  }

  function open(k){
    sel = (sel === k) ? null : k;
    kidSel = null;
    mode = 'now';
    render();
    try{
      history.replaceState(null, '', sel ? (location.pathname + '?c=' + sel) : location.pathname);
    }catch(e){}
  }

  listTo.addEventListener('click', function(e){
    var tab = e.target.closest('[data-mode]');
    if(tab){ mode = tab.dataset.mode; render(); return; }
    var kid = e.target.closest('[data-kid]');
    if(kid){
      var i = +kid.dataset.kid;
      kidSel = (kidSel === i) ? null : i;
      mode = 'now';
      render();
      return;
    }
    var cat = e.target.closest('[data-cat]');
    if(cat) open(cat.dataset.cat);
  });

  barTo.addEventListener('click', function(e){
    var s = e.target.closest('[data-seg]');
    if(s) open(s.dataset.seg);
  });

  /* a shared link carries the section in the query string: the scrapers keep a
     query string and throw a fragment away */
  try{
    var want = new URLSearchParams(location.search).get('c');
    if(want && D.to.some(function(t){ return t.k === want; })) sel = want;
  }catch(e){}

  render();
})();
