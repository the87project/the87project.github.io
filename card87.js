/* The shareable card: the red band, the headline, the bus and its legend,
   drawn to a PNG in the browser. Shared, because the polls page and the
   spending page both save one and they should come out identical.

   CARD87.save({kicker, headline, busSvg, legend, source, filename, shareTitle})
   kicker   small uppercase line above the headline
   headline the question, or the finding
   busSvg   an <svg class="room"> element already on the page
   legend   [{color, text}]
   source   the full source line, already prefixed with "Source: "        */
(function(){
'use strict';

var _assetCache = {};
function dataUri(path){
  if(!_assetCache[path]) _assetCache[path] = fetch(path).then(function(r){
    if(!r.ok) throw new Error(path); return r.blob();
  }).then(function(b){ return new Promise(function(res){
    var fr = new FileReader(); fr.onload = function(){ res(fr.result); }; fr.readAsDataURL(b);
  }); });
  return _assetCache[path];
}
function wrapLines(text, ctx, maxW){
  var words = String(text).split(/\s+/), lines = [], cur = '';
  words.forEach(function(w){
    var t = cur ? cur + ' ' + w : w;
    if(ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t;
  });
  if(cur) lines.push(cur);
  return lines;
}
var xmlEsc = function(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
};

async function save(o){
  var room = o.busSvg;
  if(!room) throw new Error('no bus');
  var assets = await Promise.all([
    dataUri('/bus.png'),
    dataUri('/fonts/archivo-black-latin-400-normal.woff2'),
    dataUri('/fonts/archivo-latin-wght-normal.woff2')
  ]);
  var busPng = assets[0], fBlack = assets[1], fArch = assets[2];
  await document.fonts.ready;

  var W = 1200, PAD = 56;
  var cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  ctx.font = '700 40px "Space Grotesk", Georgia, serif';
  // margin of safety: the saved picture can fall back to a wider font
  var qLines = wrapLines(o.headline, ctx, (W - PAD * 2) * 0.86);
  ctx.font = '500 20px Inter, Arial, sans-serif';

  var legend = o.legend || [];
  var lx = PAD, legendRows = [[]];
  legend.forEach(function(l){
    var w = ctx.measureText(l.text).width + 44;
    if(lx + w > W - PAD && legendRows[legendRows.length - 1].length){ legendRows.push([]); lx = PAD; }
    legendRows[legendRows.length - 1].push({color: l.color, text: l.text, x: lx});
    lx += w;
  });

  ctx.font = '500 17px Inter, Arial, sans-serif';
  var srcLines = wrapLines(o.source || '', ctx, W - PAD * 2);
  var qH = qLines.length * 50;
  var busH = Math.round((W - PAD * 2) * 650 / 1792);
  var y = 78 + 34;                    // below the red band
  var metaY = y; y += 18;
  var qY = y + 38; y += qH + 14;
  var busY = y; y += busH + 10;
  var legY = y + 20; y += legendRows.length * 36 + 14;
  var srcY = y + 18; y += srcLines.length * 24 + 24;
  var footY = y + 22, H = footY + 40;

  /* the markup says href="/bus.png" with a leading slash: without allowing for
     it the bus is never swapped for its data URI and the card comes out as
     passengers floating in mid-air */
  var busSvg = room.outerHTML.replace(/href="\/?(bus|bus-departing)\.png"/g, function(){
    return 'href="' + busPng + '"';
  });

  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">'
    + '<defs><style>@font-face{font-family:\'Archivo Black\';src:url(' + fBlack + ') format(\'woff2\');}'
    + '@font-face{font-family:\'Archivo\';font-weight:100 900;src:url(' + fArch + ') format(\'woff2\');}</style></defs>'
    + '<rect width="' + W + '" height="' + H + '" fill="#FAF6EC"/>'
    + '<rect width="' + W + '" height="78" fill="#DC241F"/>'
    + '<text x="' + PAD + '" y="53" font-family="\'Space Grotesk\',Arial Black,sans-serif" font-size="30" fill="#FFF6E0" letter-spacing="1">THE 87 PROJECT</text>'
    + '<text x="' + (W - PAD) + '" y="52" text-anchor="end" font-family="Inter,Arial,sans-serif" font-weight="600" font-size="18" fill="#FFF6E0">' + xmlEsc(o.strapline || 'UK public opinion, one double-decker at a time') + '</text>'
    + '<text x="' + PAD + '" y="' + metaY + '" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="16" letter-spacing="2" fill="#6A7077">' + xmlEsc(String(o.kicker || '').toUpperCase()) + '</text>'
    + qLines.map(function(l, i){
        return '<text x="' + PAD + '" y="' + (qY + i * 50) + '" font-family="\'Space Grotesk\',Georgia,serif" font-weight="700" font-size="40" fill="#1A1A1A">' + xmlEsc(l) + '</text>';
      }).join('')
    + busSvg.replace('<svg ', '<svg x="' + PAD + '" y="' + busY + '" width="' + (W - PAD * 2) + '" height="' + busH + '" ')
    + legendRows.map(function(row, ri){
        return row.map(function(l){
          return '<rect x="' + l.x + '" y="' + (legY + ri * 36 - 14) + '" width="18" height="18" rx="3" fill="' + xmlEsc(l.color) + '"/>'
            + '<text x="' + (l.x + 26) + '" y="' + (legY + ri * 36 + 1) + '" font-family="Inter,Arial,sans-serif" font-weight="500" font-size="20" fill="#1A1A1A">' + xmlEsc(l.text) + '</text>';
        }).join('');
      }).join('')
    + srcLines.map(function(l, i){
        return '<text x="' + PAD + '" y="' + (srcY + i * 24) + '" font-family="Inter,Arial,sans-serif" font-size="17" fill="#6A7077">' + xmlEsc(l) + '</text>';
      }).join('')
    + '<text x="' + PAD + '" y="' + footY + '" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="18" fill="#DC241F">the87project.com</text>'
    + '</svg>';

  var img = new Image();
  await new Promise(function(res, rej){
    img.onload = res; img.onerror = rej;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
  var scale = 2;
  var out = document.createElement('canvas');
  out.width = W * scale; out.height = H * scale;
  var c2 = out.getContext('2d'); c2.scale(scale, scale);
  // WebKit often leaves embedded pictures blank on the first draw, so decode first and draw twice
  if(img.decode){ try{ await img.decode(); }catch(_){} }
  c2.drawImage(img, 0, 0, W, H);
  await new Promise(function(r){ setTimeout(r, 80); });
  c2.clearRect(0, 0, W, H); c2.drawImage(img, 0, 0, W, H);

  var blob = await new Promise(function(res){ out.toBlob(res, 'image/png'); });
  var file = new File([blob], o.filename || 'the87.png', {type: 'image/png'});
  if(navigator.canShare && navigator.canShare({files: [file]}) && window.matchMedia('(pointer:coarse)').matches){
    await navigator.share({files: [file], title: o.shareTitle || o.headline});
  } else {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  }
}

window.CARD87 = {save: save, dataUri: dataUri, wrapLines: wrapLines, xmlEsc: xmlEsc};
})();
