/* The "Our buses" fleet pictogram. Shared, because the About page draws it
   and the polls page links into a category from it. Reads the global ENTRIES
   from entries.js; call buildFleet() once the page is up. */
/* the polls page defines this in its own script; the About page has no such
   script, so the fleet carries its own copy rather than depending on one */
if(typeof escapeForHtml !== 'function'){
  var escapeForHtml = function(str){
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  };
}
// ----- "Our buses" fleet pictogram in the About section -----
const CAT_ORDER = ['tech','health','economy','society','politics','votingintention','cabinet'];
const CAT_META = {
  tech:    {label:'Technology & AI',  color:'#2E5FB7'},
  health:  {label:'Health & Ethics',  color:'#2AA198'},
  economy: {label:'Economy',          color:'#E28A2B'},
  society: {label:'Society',          color:'#4C9A3F'},
  politics:{label:'Politics',         color:'#C93B32'},
  votingintention:{label:'Voting Intention',color:'#6B4FA0'},
  cabinet: {label:"Burnham's Cabinet",color:'#D9B417'},
};
function buildFleet(){
  const fleet = document.getElementById('fleet');
  const legend = document.getElementById('fleetLegend');
  if(!fleet || !legend) return;
  const byCat = {};
  ENTRIES.forEach(e => { (byCat[e.cat] = byCat[e.cat] || []).push(e); });
  const cats = CAT_ORDER.filter(c => byCat[c] && byCat[c].length);
  legend.innerHTML = cats.map(c =>
    `<span class="leg"><span class="leg-sw" style="background:${CAT_META[c].color}"></span>${CAT_META[c].label} (${byCat[c].length})</span>`
  ).join('');

  const N = cats.reduce((n, c) => n + byCat[c].length, 0);

  /* A depot board, not a map. There used to be a street plan round this with
     traffic, buildings and parks in it; none of that was data, so it has gone.
     What is left is one bus per poll, parked in rows by section: the shape of
     the block IS the number of polls in that section. */
  const BW = 44, BH = BW * 592 / 1792;        // bus.png is 1792x592
  /* a narrow screen gets a narrower drawing, not smaller buses: the SVG is
     scaled to the column either way, so fewer per row means bigger ones */
  const W = (fleet.clientWidth && fleet.clientWidth < 540) ? 360 : 800;
  const GAP = 6, HEAD = 26, ROWH = BH + 13, BLOCKGAP = 26;
  const perRow = Math.floor((W + GAP) / (BW + GAP));

  const filters = cats.map(c =>
    `<filter id="tint-${c}" x="-5%" y="-5%" width="110%" height="110%">`
    + `<feFlood flood-color="${CAT_META[c].color}" result="c"/>`
    + `<feBlend in="c" in2="SourceGraphic" mode="multiply" result="m"/>`
    + `<feComposite in="m" in2="SourceGraphic" operator="in"/>`
    + `</filter>`
  ).join('');

  // biggest section first, the same order the polls page uses
  const order = cats.slice().sort((a, b) =>
    byCat[b].length - byCat[a].length || CAT_ORDER.indexOf(a) - CAT_ORDER.indexOf(b));

  const blockH = c => HEAD + Math.ceil(byCat[c].length / perRow) * ROWH;
  const H = order.reduce((h, c) => h + blockH(c) + BLOCKGAP, 0) - BLOCKGAP + 2;

  let s = `<svg class="depot" viewBox="0 0 ${W} ${H.toFixed(1)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${N} buses, one per poll, parked in rows by section: ${order.map(c => CAT_META[c].label + ' ' + byCat[c].length).join(', ')}">`;
  s += `<defs>${filters}</defs>`;

  let y = 0;
  order.forEach(c => {
    const col = CAT_META[c].color, list = byCat[c], n = list.length;
    const label = escapeForHtml(CAT_META[c].label);
    const nRows = Math.ceil(n / perRow);

    s += `<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}" stroke="var(--line)" stroke-width="1"/>`;
    s += `<g class="rbus" data-cat="${c}" role="button" tabindex="0">`
      + `<title>${label}: ${n} ${n === 1 ? 'poll' : 'polls'}</title>`
      + `<rect x="0" y="${y.toFixed(1)}" width="${W}" height="${HEAD}" fill="transparent"/>`
      + `<rect x="0" y="${(y + 6).toFixed(1)}" width="3" height="11" fill="${col}"/>`
      + `<text x="12" y="${(y + 16).toFixed(1)}" font-family="Inter, sans-serif" font-weight="800" font-size="12" letter-spacing="1.1" fill="var(--ink)">${label.toUpperCase()}</text>`
      + `<text x="${W}" y="${(y + 16).toFixed(1)}" text-anchor="end" font-family="Inter, sans-serif" font-weight="600" font-size="12" fill="var(--ink-soft)">${n} ${n === 1 ? 'poll' : 'polls'}</text>`
      + `</g>`;

    for(let rr = 0; rr < nRows; rr++){
      const occ = Math.min(perRow, n - rr * perRow);
      const yb = y + HEAD + rr * ROWH;
      // the kerb each row is parked against, only as wide as the row is full
      s += `<line x1="0" y1="${(yb + BH + 4).toFixed(1)}" x2="${(occ * (BW + GAP) - GAP).toFixed(1)}" y2="${(yb + BH + 4).toFixed(1)}" stroke="${col}" stroke-opacity=".45" stroke-width="1"/>`;
      for(let k = 0; k < occ; k++){
        const e = list[rr * perRow + k];
        s += `<g class="rbus" data-cat="${c}" transform="translate(${(k * (BW + GAP)).toFixed(1)},${yb.toFixed(1)})" role="button" tabindex="0">`
          + `<title>${escapeForHtml(e.question || '')}</title>`
          + `<image href="${(window.THE87_HOME || '')}bus.png" x="0" y="0" width="${BW}" height="${BH.toFixed(1)}" filter="url(#tint-${c})"/>`
          + `</g>`;
      }
    }
    y += blockH(c) + BLOCKGAP;
  });

  s += `</svg>`;
  fleet.innerHTML = s;

  fleet.querySelectorAll('.rbus').forEach(el => {
    el.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); el.dispatchEvent(new Event('click')); } });
    el.addEventListener('click', () => {
      const cat = el.getAttribute('data-cat');
      /* on the polls page the category is a tab to click; from the About page
         there is no tab to reach for, so hand it over in the URL instead */
      const tab = document.querySelector(`.tab[data-cat="${cat}"]`);
      if(tab){
        if(typeof resetSearchQuietly === 'function') resetSearchQuietly();
        tab.click(); window.scrollTo({top:0, behavior:'smooth'});
      }else{
        window.location.href = (window.THE87_HOME || '') + '?cat=' + encodeURIComponent(cat);
      }
    });
  });
}
