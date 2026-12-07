/* Ilustrasi pakaian sederhana (SVG), diwarnai sesuai palet. */
(function (root) {
  const TOP = 'M35 22 L50 14 Q60 24 70 14 L85 22 L104 48 L90 58 L84 48 L84 100 L36 100 L36 48 L30 58 L16 48 Z';
  const LONG = 'M35 22 L50 14 Q60 24 70 14 L85 22 L104 92 L90 96 L82 52 L84 104 L36 104 L38 52 L30 96 L16 92 Z';
  function path(d, fill) { return '<path d="' + d + '" fill="' + fill + '" stroke="#00000030" stroke-linejoin="round"/>'; }
  function line(d) { return '<path d="' + d + '" fill="none" stroke="#00000045" stroke-width="1.4"/>'; }
  function dots(list, r, fill) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '"/>'; }).join(''); }

  // Setiap bentuk digambar pada bidang 120 x 120.
  const SHAPES = {
    tee: function (c) { return path(TOP, c); },
    polo: function (c) { return path(TOP, c) + line('M50 14 L55 28 L60 20 L65 28 L70 14 M60 20 L60 44'); },
    shirt: function (c) { return path(LONG, c) + line('M50 14 L55 27 L60 20 L65 27 L70 14 M60 22 L60 104'); },
    blouse: function (c) { return path('M36 22 L50 14 L60 34 L70 14 L84 22 L102 80 L89 84 L80 50 L88 104 L32 104 L40 50 L31 84 L18 80 Z', c); },
    sweater: function (c) { return path(LONG, c) + line('M50 15 Q60 28 70 15 M36 96 L84 96'); },
    jacket: function (c) { return path(LONG, c) + line('M60 22 L60 104 M42 70 L54 70 M66 70 L78 70'); },
    blazer: function (c) { return path(LONG, c) + path('M50 15 L60 62 L70 15 Q60 24 50 15 Z', '#f4efe4') + line('M50 15 L46 38 L60 62 L74 38 L70 15') + dots([[60, 72], [60, 86]], 2.2, '#00000070'); },
    coat: function (c) { return path('M33 20 L50 12 Q60 22 70 12 L87 20 L106 94 L92 98 L84 52 L90 118 L30 118 L36 52 L28 98 L14 94 Z', c) + line('M60 20 L60 118 M34 70 L86 70'); },
    batik: function (c) { return path(TOP, c) + line('M60 22 L60 100') + dots([[46, 38], [74, 38], [50, 56], [70, 56], [44, 74], [76, 74], [52, 90], [68, 90], [24, 46], [96, 46]], 3.4, '#e9ddc5aa'); },
    pants: function (c) { return path('M38 6 L82 6 L88 114 L68 114 L60 40 L52 114 L32 114 Z', c) + line('M38 14 L82 14'); },
    shorts: function (c) { return path('M38 20 L82 20 L88 82 L64 82 L60 50 L56 82 L32 82 Z', c); },
    skirt: function (c) { return path('M42 14 L78 14 L94 84 L26 84 Z', c) + line('M42 22 L78 22'); },
    longskirt: function (c) { return path('M43 8 L77 8 L96 114 L24 114 Z', c) + line('M43 16 L77 16 M60 20 L60 112'); },
    sneaker: function (c) { return path('M14 78 L18 52 L44 52 L62 68 L100 76 Q110 80 106 90 L14 90 Z', c) + path('M14 84 L108 84 L106 92 L14 92 Z', '#f7f4ec') + line('M42 58 L52 70 M50 62 L60 72'); },
    loafer: function (c) { return path('M14 82 L18 60 Q34 54 46 66 L96 76 Q112 80 106 90 L14 90 Z', c) + line('M44 68 L64 72 L60 80'); },
    flat: function (c) { return path('M14 80 Q20 66 34 74 Q52 86 78 76 Q108 76 106 90 L14 90 Z', c); },
    heel: function (c) { return path('M14 52 Q28 76 62 80 L102 84 Q110 90 100 92 L58 90 Q40 80 24 78 L24 92 L16 92 Z', c); },
    bag: function (c) { return line('M44 42 Q44 20 60 20 Q76 20 76 42') + path('M20 42 L100 42 L96 96 L24 96 Z', c) + line('M22 58 L98 58'); },
    watch: function (c) { return path('M48 8 L72 8 L70 112 L50 112 Z', c) + '<circle cx="60" cy="60" r="27" fill="#f4efe4" stroke="#b08d3c" stroke-width="6"/>' + line('M60 60 L60 44 M60 60 L72 66'); },
    belt: function (c) { return path('M6 50 L114 50 L114 70 L6 70 Z', c) + '<rect x="20" y="44" width="30" height="32" rx="4" fill="none" stroke="#b08d3c" stroke-width="5"/>'; }
  };

  function item(kind, color) {
    return '<svg viewBox="0 0 120 120" aria-hidden="true">' + SHAPES[kind](color) + '</svg>';
  }
  function outfit(top, bottom, shoe, colors) {
    return '<svg viewBox="0 0 120 250" aria-hidden="true">' +
      '<g transform="translate(0,92)">' + SHAPES[bottom](colors[1]) + '</g>' +
      '<g>' + SHAPES[top](colors[0]) + '</g>' +
      '<g transform="translate(18,184) scale(.7)">' + SHAPES[shoe](colors[2]) + '</g></svg>';
  }

  const api = { SHAPES: SHAPES, item: item, outfit: outfit };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Garments = api;
})(this);
