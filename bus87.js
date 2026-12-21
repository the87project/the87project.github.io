/* The 87's bus. One London double-decker, 87 places: 40 upstairs, 47 down
   (22 seated, 25 standing). Lifted out of the polls page so the spending page
   draws the same bus from the same code rather than a lookalike of it.

   roomSvg(groups, seed, flipped, stableFaces) -> {svg, counts, lists}
   where a group is {label, pct, color} and `share` may carry the unrounded
   figure behind the published percentage. */
(function(){
'use strict';

function escapeForHtml(str){
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

const TOTAL = 87;

// Seats per group: largest-remainder method. Each share is scaled to the 87 seats, every group gets the
// whole seats it has earned, and any seats still unassigned go one at a time to the groups with the biggest
// leftover fractions (ties: the larger share, then list order). A group very close to zero can have zero seats.
//
// A group may carry `share`: the unrounded figure behind its published percentage, usually the weighted
// respondent count straight off the pollster's tables. Published percentages are each rounded to a whole
// number before we ever see them, and on a subgroup that rounding is enough to move a passenger between
// groups. Where `share` is given it feeds the same method below, so the seats follow the real distribution
// rather than the rounded print of it; `pct` is still what the entry displays. Only the ratios matter, so
// raw counts work as well as percentages.
function seatCounts(groups){
  const val = g => (typeof g.share === 'number' ? g.share : g.pct);
  const total = groups.reduce((t, g) => t + val(g), 0) || 1;
  const quota = groups.map(g => val(g) / total * TOTAL);
  const seats = quota.map(q => Math.floor(q + 1e-9));
  let left = TOTAL - seats.reduce((a, b) => a + b, 0);
  const order = quota.map((q, i) => i)
    .sort((a, b) => ((quota[b] - seats[b]) - (quota[a] - seats[a])) || (val(groups[b]) - val(groups[a])) || (a - b));
  for(let k = 0; left > 0; k++, left--) seats[order[k % order.length]]++;
  return seats;
}

// deterministic pseudo-random for stable jitter
function seeded(seed){
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

// --- illustrated characters ---
const SKIN = ['#F1C7A8','#E0AC7E','#C68B59','#9C6B43','#7A4E30','#5C3A22'];
const HAIRC = ['#1E1E1E','#4A3222','#8C6239','#B0641F','#C9C4BA','#67493B'];

function shade(hex, f){
  const n = parseInt(hex.slice(1),16);
  let r=(n>>16)&255, g=(n>>8)&255, b=n&255;
  r=Math.min(255,Math.max(0,Math.round(r*f)));
  g=Math.min(255,Math.max(0,Math.round(g*f)));
  b=Math.min(255,Math.max(0,Math.round(b*f)));
  return '#'+((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');
}

/* `attrs` rides on the figure's own group so a page can find one passenger
   again after the fact (the spending page names who they are on hover). */
function personSvg(x, y, color, rand, scale, hollow, attrs){
  // hollow = "don't know / unsure": a full, countable figure rendered in flat soft grey with
  // grey outlines, and drawn behind the coloured passengers — present but not competing for attention
  const skin = hollow ? '#D6D2C7' : SKIN[Math.floor(rand()*SKIN.length)];
  const hair = hollow ? '#B0AB9C' : HAIRC[Math.floor(rand()*HAIRC.length)];
  const shirt = hollow ? '#C2BDB0' : shade(color, 0.85 + rand()*0.35);
  const trouser = hollow ? '#A19C8D' : (rand() < 0.5 ? '#2A2A2A' : '#4B4640');
  const hairstyle = Math.floor(rand()*4);
  const S = hollow
    ? 'stroke="#7A7568" stroke-width="1" stroke-linejoin="round"'
    : 'stroke="#141414" stroke-width="0.9" stroke-linejoin="round"';
  let p = `<g ${attrs || ''} opacity="${hollow ? 0.9 : 1}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${scale})">`;
  // legs
  p += `<rect x="-2.7" y="3" width="2" height="7.4" rx="0.9" fill="${trouser}" ${S}/>`;
  p += `<rect x="0.7" y="3" width="2" height="7.4" rx="0.9" fill="${trouser}" ${S}/>`;
  // arms
  p += `<rect x="-4.6" y="-5" width="1.8" height="7.6" rx="0.9" fill="${shade(shirt,0.9)}" ${S}/>`;
  p += `<rect x="2.8" y="-5" width="1.8" height="7.6" rx="0.9" fill="${shade(shirt,0.9)}" ${S}/>`;
  // torso
  p += `<path d="M -3.2 -5.8 Q 0 -7.6 3.2 -5.8 L 3 3.6 L -3 3.6 Z" fill="${shirt}" ${S}/>`;
  // head
  p += `<circle cx="0" cy="-10.6" r="3.3" fill="${skin}" ${S}/>`;
  // hair variants
  if(hairstyle===0){ // short cap
    p += `<path d="M -3.2 -11.2 Q 0 -15.4 3.2 -11.2 Q 0 -13.4 -3.2 -11.2 Z" fill="${hair}" ${S}/>`;
  } else if(hairstyle===1){ // curly
    p += `<circle cx="-2" cy="-13" r="1.5" fill="${hair}" ${S}/><circle cx="0" cy="-13.8" r="1.6" fill="${hair}" ${S}/><circle cx="2" cy="-13" r="1.5" fill="${hair}" ${S}/>`;
  } else if(hairstyle===2){ // bun
    p += `<path d="M -3.2 -11 Q 0 -14.8 3.2 -11 Q 0 -12.8 -3.2 -11 Z" fill="${hair}" ${S}/><circle cx="0" cy="-15" r="1.3" fill="${hair}" ${S}/>`;
  } else { // longer hair
    p += `<path d="M -3.4 -11 Q 0 -15.2 3.4 -11 L 3.6 -6.5 L 2.2 -7.5 L 2.4 -11 Q 0 -13 -2.4 -11 L -2.2 -7.5 L -3.6 -6.5 Z" fill="${hair}" ${S}/>`;
  }
  p += `</g>`;
  return p;
}

function roomSvg(groups, seedNum, flipped, stableFaces){
  // coordinate space matches the bus artwork: bus.png is 1792x592
  const W = 1792, IMGH = 592;
  const rand = seeded(seedNum);
  let svg = `<svg class="room" viewBox="0 -46 ${W} 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side profile of a double-decker bus of 87 passengers grouped by opinion${flipped ? ', driving left' : ''}">`;

  // deck labels above the roofline (always upright, never mirrored)
  svg += `<text x="200" y="-18" font-family="Inter, sans-serif" font-weight="600" font-size="20" letter-spacing="1.5" fill="#83898F">Upper deck &middot; 40 people</text>`;
  svg += `<text x="720" y="-18" font-family="Inter, sans-serif" font-weight="600" font-size="20" letter-spacing="1.5" fill="#83898F">Lower deck &middot; 47 people (22 seated, 25 standing)</text>`;

  // ----- seat counts (largest remainder) -----
  const counts = seatCounts(groups);
  svg = svg.replace('grouped by opinion', 'grouped by opinion: ' + groups.map((g, i) => escapeForHtml(g.label) + ' ' + counts[i]).join(', '));

  // ----- 87 places mapped to each artwork's transparent window bands -----
  // flipped = outgoing minister: uses the left-facing "departing" artwork, whose cab sits on the
  // left, so its window x-ranges differ from the standard right-facing bus.
  const seats = [];
  const SC = 3.0;
  // measured window-frame (mullion) x-positions in each artwork, per deck — seats dodge clear of these
  const MULLIONS = {
    standard: {
      upper: [342,402,532,586,744,938,1069,1174,1230,1295,1420],
      lower: [360,390,532,605,753,937,1069,1168,1229,1293,1414],
    },
    departing: {
      upper: [380,502,572,627,726,851,1052,1193,1245,1374,1428],
      lower: [388,512,577,635,720,858,1074,1176,1243,1396],
    },
  };
  // nudge an interior seat clear of any mullion within `pad`; run twice to settle cascades
  function dodgeMullions(x, lines, pad){
    for(let pass=0; pass<2; pass++){
      for(const m of lines){
        const d = x - m;
        if(Math.abs(d) < pad) x = m + (d >= 0 ? pad : -pad);
      }
    }
    return x;
  }
  function rowSeats(n, y, x0, x1, seated, mullionLines){
    const step = (x1 - x0) / (n - 1);
    for(let i=0;i<n;i++){
      let x = x0 + i*step;
      if(mullionLines && i > 0 && i < n-1) x = dodgeMullions(x, mullionLines, 15);
      seats.push({x, y, seated});
    }
  }
  const M = flipped ? MULLIONS.departing : MULLIONS.standard;
  if(flipped){
    rowSeats(20, 148, 325, 1560, true, M.upper);   // upper back row — seated
    rowSeats(20, 170, 335, 1565, true, M.upper);   // upper front row — seated
    rowSeats(22, 350, 415, 1378, true, M.lower);   // lower back row — 22 seated
    rowSeats(25, 372, 405, 1385, false, M.lower);  // lower front row — 25 standing
  } else {
    rowSeats(20, 148, 235, 1480, true, M.upper);   // upper back row — seated
    rowSeats(20, 170, 250, 1495, true, M.upper);   // upper front row — seated
    rowSeats(22, 350, 420, 1385, true, M.lower);   // lower back row — 22 seated
    rowSeats(25, 372, 410, 1395, false, M.lower);  // lower front row — 25 standing, packed tighter
  }

  // simple side-view chair: seat back + pad, drawn behind the passenger
  function chairSvg(x, y, scale){
    return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${scale})">`
      + `<path d="M -7 1.5 L -7 6.8 L 4.8 6.8 L 4.8 4.6 L -4 4.6 L -4 1.5 Z" fill="#E9E7DF" stroke="#B8B4A8" stroke-width="0.6" stroke-linejoin="round"/>`
      + `</g>`;
  }

  // ----- seat passengers in opinion blocks -----
  // Each colour is one contiguous block. Solid groups fill from the driver's-cab end backwards;
  // the faded "don't know" group is anchored to the rear of EACH deck, so its see-through figures
  // never sit sandwiched between solid blocks (which would read as empty seats). The cab is on the
  // right for the standard bus and on the left for the departing (flipped) bus, so "front" flips.
  const isHollowGroup = g => /don'?t know|unsure|undecided/i.test(g.label);
  const solidIdx = groups.map((g,i)=>i).filter(i => !isHollowGroup(groups[i]));
  const fadedIdx = groups.map((g,i)=>i).filter(i => isHollowGroup(groups[i]));
  const order = [...solidIdx, ...fadedIdx];   // block order, faded last (= rear)

  // split the 87 seats into the two decks (first 40 upper, next 47 lower)
  const deckSeatIdx = [[], []];
  seats.forEach((s, i) => { (i < 40 ? deckSeatIdx[0] : deckSeatIdx[1]).push(i); });
  // order each deck front -> rear (front = cab end). Filling in `order` then leaves faded at the rear.
  deckSeatIdx.forEach(arr => arr.sort((a,b) => flipped ? seats[a].x - seats[b].x : seats[b].x - seats[a].x));

  // pack groups sequentially across all 87 seats in block order and cut at seat 40: a group only
  // straddles the two decks when its own seats genuinely cross the 40-seat line (too big for one
  // floor). Small groups stay whole on a single deck instead of being sprinkled on both.
  const perDeck = [{}, {}];
  let filled = 0;
  order.forEach(gi => {
    const c = counts[gi];
    const up = Math.max(0, Math.min(c, 40 - filled));
    perDeck[0][gi] = up;
    perDeck[1][gi] = c - up;
    filled += c;
  });

  // lay each deck out front -> rear following the block order
  const assign = new Array(seats.length);
  [0,1].forEach(d => {
    const arr = deckSeatIdx[d];
    let p = 0;
    order.forEach(gi => { for(let k=0;k<perDeck[d][gi];k++) assign[arr[p++]] = gi; });
  });

  // ----- passengers first, then the bus artwork on top: figures show through the transparent glass -----
  const drawSeat = (s, i) => {
    const g = groups[assign[i]];
    const hollow = /don'?t know|unsure|undecided/i.test(g.label);
    // stableFaces: draw each seat from its own stream, keyed by seat index rather than by draw
    // order, so a seat's face, fidget and scale do not depend on how the groups are sized. The
    // shared `rand` stream is consumed in draw order, and the draw order shifts with the
    // don't-know count, so regrouping the same bus would otherwise recast all 87 people.
    // Off unless asked for: every existing entry keeps the faces it has today.
    const r = stableFaces ? seeded(seedNum + (i + 1) * 7919) : rand;
    const jx = (r() - .5) * (s.seated ? 8 : 12);
    const jy = (r() - .5) * 7;
    const sc = SC * (0.95 + r() * 0.1);
    if(s.seated) svg += chairSvg(s.x + jx, s.y + jy, sc);
    svg += personSvg(s.x + jx, s.y + jy, g.color, r, sc, hollow, `class="pax" data-g="${assign[i]}"`);
  };
  const isHollow = i => /don'?t know|unsure|undecided/i.test(groups[assign[i]].label);
  const wipeId = 'wp' + seedNum + (flipped ? 'f' : '');
  svg += `<defs><clipPath id="${wipeId}"><rect class="wipe${flipped ? ' wipe-r' : ''}" x="0" y="-46" width="${W}" height="650"/></clipPath></defs><g clip-path="url(#${wipeId})">`;
  // unsure/don't-know first so they sit at the back, behind the coloured passengers
  seats.forEach((s, i) => { if(isHollow(i)) drawSeat(s, i); });
  seats.forEach((s, i) => { if(!isHollow(i)) drawSeat(s, i); });

  svg += `</g>`;
  // bus artwork over the passengers (windows are transparent). Outgoing minister uses the
  // left-facing "departing" artwork — already correctly oriented, so no mirroring needed.
  svg += `<image href="${flipped ? '/bus-departing.png' : '/bus.png'}" x="0" y="0" width="${W}" height="${IMGH}"/>`;
  // ground
  svg += `<line x1="60" y1="588" x2="${W-60}" y2="588" stroke="#3A3A3A" stroke-width="2.5"/>`;

  svg += `</svg>`;
  const lists = [0,1].map(d => order.flatMap(gi => new Array(perDeck[d][gi]).fill(gi)));   // group index per person, front -> rear
  return {svg, counts, lists};
}

window.BUS87 = {TOTAL, seatCounts, seeded, shade, SKIN, HAIRC, personSvg, roomSvg};
})();
