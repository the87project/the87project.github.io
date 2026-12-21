/* Rebalance the £100 yourself.
   Two modes, because they are two different claims: borrow the difference,
   where the borrowing line moves and nothing else has to; or balance the
   books, where the £100 has to stay £100 and you have to find the money.
   It is arithmetic only. Moving a slider says nothing about whether a service
   could be run for less, and nothing at all about who would be affected. */
(function(){
  if(typeof SPENDING === 'undefined') return;
  var D = SPENDING;
  var rows = document.getElementById('mixRows');
  if(!rows) return;
  var out    = document.getElementById('mixOut');
  var modeEl = document.getElementById('mixMode');
  var reset  = document.getElementById('mixReset');

  var BN_PER_POUND = D.tme / 100;          // £1 of the £100 is £13.6bn
  var base = {}, now = {};
  D.to.forEach(function(t){
    base[t.k] = t.bn / D.tme * 100;
    now[t.k]  = base[t.k];
  });
  var mode = 'borrow';

  var money = function(v){ return '£' + v.toFixed(2); };
  var bn = function(v){ return '£' + (Math.abs(v) * BN_PER_POUND).toFixed(1) + 'bn'; };

  /* Every slider runs 0 to the same number. Giving each line its own maximum
     put all twelve handles in the middle, so £1.11 of recreation looked the
     size of £29.95 of social protection. One scale, headroom above the
     biggest line, and the handles sit where the money actually is. */
  var MAX = Math.ceil(Math.max.apply(null, D.to.map(function(t){ return base[t.k]; })) * 1.2 / 5) * 5;

  var ticks = '';
  for(var tk = 0; tk <= MAX; tk += 10){
    ticks += '<span class="mix-tick" style="left:calc(7px + ' + (tk / MAX * 100) + '% - '
          + (tk / MAX * 14) + 'px)">£' + tk + '</span>';
  }
  rows.innerHTML = '<div class="mix-row mix-axis" aria-hidden="true"><span></span>'
      + '<span class="mix-ticks">' + ticks + '</span><span></span></div>'
    + D.to.filter(function(t){ return t.bn > 0; }).map(function(t){
    return '<div class="mix-row" data-k="' + t.k + '">'
      + '<span class="mix-name">' + t.n + '</span>'
      + '<input class="mix-slider" type="range" min="0" max="' + MAX + '" step="0.05" value="'
      + base[t.k].toFixed(2) + '" data-k="' + t.k + '" aria-label="' + t.n + ', pounds of every 100">'
      + '<span class="mix-val" data-v="' + t.k + '"></span>'
      + '</div>';
  }).join('');

  function total(){
    return D.to.reduce(function(s, t){ return s + (t.bn > 0 ? now[t.k] : t.bn / D.tme * 100); }, 0);
  }
  /* PESA's own function rows sum to a penny over the published total, so the
     untouched page is measured against that, not against a flat £100. Start
     with nothing moved and the difference is zero, as it should be. */
  var BASE_TOTAL = total();

  function paint(){
    D.to.forEach(function(t){
      var el = rows.querySelector('[data-v="' + t.k + '"]');
      if(!el) return;
      /* the red runs from the left to wherever the handle is, so the length
         of one line against another is the comparison */
      var sl = rows.querySelector('.mix-slider[data-k="' + t.k + '"]');
      if(sl){
        var f = (7 + now[t.k] / MAX * (sl.clientWidth - 14)) / (sl.clientWidth || 1) * 100;
        sl.style.backgroundImage = 'linear-gradient(to right, var(--accent) 0 ' + f.toFixed(2)
          + '%, var(--rule) ' + f.toFixed(2) + '% 100%)';
      }
      var d = now[t.k] - base[t.k];
      el.innerHTML = money(now[t.k])
        + (Math.abs(d) >= 0.01
            ? ' <span class="mix-delta">' + (d > 0 ? '+' : '−') + bn(d) + '</span>'
            : '');
    });
    var tot = total(), diff = tot - BASE_TOTAL;
    var h = '<div class="mix-total"><span>Total</span><strong>' + money(tot) + '</strong></div>';
    if(mode === 'borrow'){
      var borrowed = D.borrowedP + diff;
      h += '<p class="mix-line">' + (Math.abs(diff) < 0.005
        ? 'Unchanged: ' + money(D.borrowedP) + ' of every £100 borrowed, ' + bn(D.borrowedP) + ' over the year.'
        : (diff > 0 ? 'You have spent ' + money(diff) + ' more, so borrowing rises to '
                    : 'You have spent ' + money(-diff) + ' less, so borrowing falls to ')
          + '<strong>' + money(borrowed) + '</strong> of every £100'
          + (borrowed < 0
              ? ', which is a surplus of ' + bn(borrowed) + '.'
              : ', ' + bn(borrowed) + ' over the year.'))
        + '</p>';
    } else {
      h += '<p class="mix-line">' + (Math.abs(diff) < 0.005
        ? 'Balanced. The £100 still adds up, and borrowing stays at ' + money(D.borrowedP) + '.'
        : (diff > 0 ? 'You are <strong>' + money(diff) + '</strong> over, ' + bn(diff) + '. Something has to come down.'
                    : 'You are <strong>' + money(-diff) + '</strong> under, ' + bn(diff) + '. There is room to spend.'))
        + '</p>';
    }
    out.innerHTML = h;
  }

  rows.addEventListener('input', function(e){
    var s = e.target.closest('.mix-slider');
    if(!s) return;
    now[s.dataset.k] = parseFloat(s.value);
    paint();
  });
  modeEl.addEventListener('click', function(e){
    var b = e.target.closest('[data-mix]');
    if(!b) return;
    mode = b.dataset.mix;
    Array.prototype.forEach.call(modeEl.querySelectorAll('[data-mix]'), function(x){
      var on = x.dataset.mix === mode;
      x.classList.toggle('active', on);
      x.setAttribute('aria-pressed', on);
    });
    paint();
  });
  reset.addEventListener('click', function(){
    D.to.forEach(function(t){
      now[t.k] = base[t.k];
      var s = rows.querySelector('.mix-slider[data-k="' + t.k + '"]');
      if(s) s.value = base[t.k].toFixed(2);
    });
    paint();
  });

  paint();
  // the fill is worked out in pixels, so it has to be redrawn when they change
  window.addEventListener('resize', paint, {passive:true});
})();
