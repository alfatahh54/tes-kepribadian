/* Render bingkai kacamata bergaya nyata (dipakai modul Kacamata dan Laporan Gaya). */
(function () {
  const FINISHES = {
    hitam: { name: 'Hitam', base: '#16161a', light: '#6a6a74', dark: '#050507' },
    tortoise: { name: 'Tortoise', base: '#5a3214', light: '#c98a3d', dark: '#1f0f05', mottled: true },
    emas: { name: 'Emas', base: '#b8903c', light: '#fbe7a6', dark: '#6e5018' },
    perak: { name: 'Perak', base: '#9aa1aa', light: '#f4f6f9', dark: '#525861' },
    bening: { name: 'Transparan', base: 'rgba(214,190,160,0.62)', light: 'rgba(255,255,255,0.9)', dark: 'rgba(140,112,84,0.7)' }
  };
  // rim = tebal bingkai relatif terhadap lebar lensa; metal = jembatan tipis dan bantalan hidung.
  const MODELS = {
    kotak: { rim: 0.085, finish: 'hitam' }, wayfarer: { rim: 0.115, finish: 'hitam' }, cateye: { rim: 0.095, finish: 'tortoise' },
    besar: { rim: 0.08, finish: 'tortoise' }, bulat: { rim: 0.045, finish: 'emas', metal: true }, oval: { rim: 0.045, finish: 'perak', metal: true },
    aviator: { rim: 0.032, finish: 'emas', metal: true }, geometris: { rim: 0.04, finish: 'emas', metal: true },
    browline: { rim: 0.035, finish: 'tortoise', metal: true, brow: 0.15 }, setengah: { rim: 0.016, finish: 'hitam', metal: true, brow: 0.07 }
  };

  Object.assign(MODELS, {
    panto: { rim: 0.075, finish: 'tortoise' }, boston: { rim: 0.07, finish: 'bening' }, wellington: { rim: 0.1, finish: 'hitam' },
    butterfly: { rim: 0.075, finish: 'tortoise' }, slim: { rim: 0.028, finish: 'perak', metal: true },
    navigator: { rim: 0.034, finish: 'perak', metal: true }, tanpabingkai: { rim: 0.012, finish: 'perak', metal: true, rimless: true },
    clubround: { rim: 0.035, finish: 'hitam', metal: true, brow: 0.14 }
  });
  const LENSES = {
    bening: { name: 'Bening', stops: ['rgba(60,80,100,0.20)', 'rgba(160,190,210,0.07)', 'rgba(255,255,255,0.10)'] },
    antiradiasi: { name: 'Anti sinar biru (ilustrasi)', stops: ['rgba(70,120,255,0.30)', 'rgba(200,220,150,0.10)', 'rgba(255,230,140,0.14)'] },
    hitam: { name: 'Sunglasses hitam', stops: ['rgba(8,10,14,0.94)', 'rgba(20,24,30,0.86)', 'rgba(45,52,62,0.74)'] },
    cokelat: { name: 'Sunglasses cokelat gradasi', stops: ['rgba(60,30,10,0.92)', 'rgba(120,70,30,0.70)', 'rgba(190,140,90,0.38)'] }
  };

  // Sudut dibulatkan: daftar titik menjadi garis tertutup yang halus.
  function rounded(g, pts, radius) {
    const n = pts.length;
    g.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
    for (let i = 0; i < n; i++) g.arcTo(pts[i][0], pts[i][1], pts[(i + 1) % n][0], pts[(i + 1) % n][1], radius);
  }

  // Bentuk lensa berpusat di (0,0); side = -1 kiri, 1 kanan (sisi luar).
  function shape(g, kind, w, side) {
    const h = w * 0.72;
    const poly = function (list, r) { rounded(g, list.map(function (p) { return [p[0] * w * side, p[1] * h]; }), r * w); };
    g.beginPath();
    if (kind === 'bulat') g.arc(0, 0, w * 0.45, 0, Math.PI * 2);
    else if (kind === 'panto') poly([[-0.47, -0.55], [0.5, -0.56], [0.42, 0.4], [0.02, 0.66], [-0.39, 0.4]], 0.27);
    else if (kind === 'boston') poly([[-0.5, -0.42], [-0.2, -0.62], [0.3, -0.62], [0.52, -0.34], [0.34, 0.58], [-0.34, 0.58]], 0.3);
    else if (kind === 'wellington') poly([[-0.49, -0.56], [0.53, -0.58], [0.46, 0.58], [-0.42, 0.58]], 0.15);
    else if (kind === 'butterfly') poly([[-0.42, -0.46], [0.62, -0.72], [0.55, 0.55], [0.05, 0.64], [-0.4, 0.28]], 0.24);
    else if (kind === 'slim') poly([[-0.5, -0.32], [0.5, -0.34], [0.46, 0.3], [-0.46, 0.32]], 0.14);
    else if (kind === 'navigator') poly([[-0.48, -0.52], [0.53, -0.54], [0.48, 0.52], [-0.28, 0.66], [-0.45, 0.3]], 0.16);
    else if (kind === 'tanpabingkai') poly([[-0.48, -0.4], [0.5, -0.42], [0.46, 0.4], [-0.44, 0.42]], 0.18);
    else if (kind === 'clubround') poly([[-0.46, -0.48], [0.5, -0.5], [0.44, 0.45], [0, 0.62], [-0.4, 0.45]], 0.3);
    else if (kind === 'oval') g.ellipse(0, 0, w * 0.5, h * 0.46, 0, 0, Math.PI * 2);
    else if (kind === 'besar') poly([[-0.5, -0.64], [0.57, -0.66], [0.52, 0.66], [-0.44, 0.7]], 0.26);
    else if (kind === 'cateye') poly([[-0.47, -0.38], [0.6, -0.68], [0.44, 0.38], [0.02, 0.5], [-0.42, 0.34]], 0.2);
    else if (kind === 'aviator') {
      g.moveTo(-side * w * 0.46, -h * 0.4);
      g.bezierCurveTo(-side * w * 0.1, -h * 0.56, side * w * 0.5, -h * 0.54, side * w * 0.52, -h * 0.2);
      g.bezierCurveTo(side * w * 0.55, h * 0.4, side * w * 0.24, h * 0.76, -side * w * 0.06, h * 0.72);
      g.bezierCurveTo(-side * w * 0.38, h * 0.66, -side * w * 0.54, -h * 0.3, -side * w * 0.46, -h * 0.4);
    } else if (kind === 'wayfarer') poly([[-0.49, -0.47], [0.57, -0.55], [0.44, 0.45], [-0.36, 0.48]], 0.13);
    else if (kind === 'geometris') poly([[-0.5, 0], [-0.28, -0.56], [0.28, -0.56], [0.5, 0], [0.28, 0.56], [-0.28, 0.56]], 0.05);
    else if (kind === 'browline') poly([[-0.48, -0.44], [0.52, -0.46], [0.46, 0.44], [-0.42, 0.46]], 0.2);
    else poly([[-0.5, -0.42], [0.5, -0.42], [0.48, 0.42], [-0.48, 0.42]], 0.1);
    g.closePath();
  }

  // Warna bingkai: gradasi agar tampak mengilap; tortoise diberi bercak.
  function paint(g, f, size) {
    if (f.mottled) {
      const tile = document.createElement('canvas');
      tile.width = tile.height = 64;
      const t = tile.getContext('2d');
      t.fillStyle = f.base;
      t.fillRect(0, 0, 64, 64);
      let seed = 7;
      const random = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (let i = 0; i < 70; i++) {
        t.fillStyle = i % 2 ? f.dark : f.light;
        t.globalAlpha = 0.35 + random() * 0.4;
        t.beginPath();
        t.ellipse(random() * 64, random() * 64, 2 + random() * 7, 2 + random() * 4, random() * 3, 0, Math.PI * 2);
        t.fill();
      }
      return g.createPattern(tile, 'repeat');
    }
    const p = g.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
    p.addColorStop(0, f.dark);
    p.addColorStop(0.22, f.light);
    p.addColorStop(0.45, f.base);
    p.addColorStop(0.8, f.dark);
    p.addColorStop(1, f.base);
    return p;
  }

  function glass(g, kind, w, side, lens) {
    g.save();
    shape(g, kind, w, side);
    g.clip();
    const tint = g.createLinearGradient(0, -w * 0.4, 0, w * 0.4);
    const stops = (LENSES[lens] || LENSES.bening).stops;
    tint.addColorStop(0, stops[0]);
    tint.addColorStop(0.55, stops[1]);
    tint.addColorStop(1, stops[2]);
    g.fillStyle = tint;
    g.fillRect(-w, -w, w * 2, w * 2);
    g.rotate(-0.6); // pantulan cahaya miring
    g.fillStyle = 'rgba(255,255,255,0.17)';
    g.fillRect(-w * 0.34, -w, w * 0.13, w * 2);
    g.fillStyle = 'rgba(255,255,255,0.10)';
    g.fillRect(-w * 0.14, -w, w * 0.04, w * 2);
    g.restore();
  }

  /*
   * Gambar kacamata dengan pusat di (0,0). gap = jarak pusat lensa, w = lebar lensa.
   * ears (opsional) = dua titik ujung gagang pada koordinat yang sama.
   */
  function glasses(g, kind, gap, w, finish, ears, lens) {
    const m = MODELS[kind] || MODELS.kotak;
    const f = FINISHES[finish] || FINISHES[m.finish];
    const rim = Math.max(1, w * m.rim);
    const ink = paint(g, f, w);
    g.save();
    g.lineCap = g.lineJoin = 'round';

    [-1, 1].forEach(function (side) {
      g.save(); g.translate(side * gap / 2, 0); glass(g, kind, w, side, lens); g.restore();
    });

    // Bayangan tipis di wajah.
    g.shadowColor = 'rgba(0,0,0,0.35)';
    g.shadowBlur = w * 0.07;
    g.shadowOffsetY = w * 0.045;

    // Gagang meruncing dari engsel ke arah telinga.
    const hingeX = gap / 2 + w * 0.5, hingeY = -w * 0.17;
    [-1, 1].forEach(function (side, i) {
      const end = ears ? ears[i] : null;
      const ex = end ? side * Math.max(Math.abs(end.x), hingeX + w * 0.1) : side * (hingeX + w * 0.16);
      const ey = end ? end.y : hingeY - w * 0.02;
      const thick = Math.max(rim, w * (m.metal ? 0.045 : 0.11));
      g.fillStyle = ink;
      g.beginPath();
      g.moveTo(side * hingeX * 0.97, hingeY - thick / 2);
      g.quadraticCurveTo((side * hingeX + ex) / 2, hingeY - thick / 2, ex, ey - thick * 0.15);
      g.lineTo(ex, ey + thick * 0.15);
      g.quadraticCurveTo((side * hingeX + ex) / 2, hingeY + thick * 0.35, side * hingeX * 0.97, hingeY + thick / 2);
      g.fill();
    });

    // Bingkai lensa.
    g.strokeStyle = ink;
    [-1, 1].forEach(function (side) {
      g.save();
      g.translate(side * gap / 2, 0);
      g.lineWidth = rim;
      shape(g, kind, w, side);
      if (m.rimless) { // hanya tepi lensa yang tipis
        g.strokeStyle = 'rgba(255,255,255,0.75)';
        g.stroke();
        g.restore();
        return;
      }
      g.stroke();
      if (m.brow) { // bagian atas lebih tebal
        g.beginPath();
        g.rect(-w, -w, w * 2, w * (kind === 'browline' ? 0.84 : 0.8));
        g.clip();
        g.lineWidth = w * m.brow;
        shape(g, kind, w, side);
        g.stroke();
      }
      g.restore();
    });

    // Jembatan hidung.
    const inner = Math.max(w * 0.02, gap / 2 - w * (kind === 'bulat' ? 0.44 : 0.47));
    g.lineWidth = Math.max(1, m.metal ? w * 0.035 : rim * 0.95);
    g.strokeStyle = ink;
    g.beginPath();
    g.moveTo(-inner, -w * 0.12);
    g.quadraticCurveTo(0, -w * 0.24, inner, -w * 0.12);
    g.stroke();
    if (kind === 'aviator' || kind === 'navigator') {
      g.beginPath(); g.moveTo(-inner - w * 0.04, -w * 0.28); g.lineTo(inner + w * 0.04, -w * 0.28); g.stroke();
    }

    g.shadowColor = 'transparent';
    [-1, 1].forEach(function (side) {
      // Kilap pada tepi atas, titik engsel, dan bantalan hidung.
      g.save();
      g.translate(side * gap / 2, -rim * 0.22);
      g.beginPath(); g.rect(-w, -w, w * 2, w * 0.8); g.clip();
      g.lineWidth = Math.max(0.6, rim * 0.16);
      g.strokeStyle = 'rgba(255,255,255,0.45)';
      shape(g, kind, w, side);
      if (!m.rimless) g.stroke();
      g.restore();
      g.fillStyle = f === FINISHES.emas ? FINISHES.emas.light : FINISHES.perak.light;
      g.beginPath(); g.arc(side * hingeX * 0.985, hingeY, Math.max(0.8, w * 0.017), 0, Math.PI * 2); g.fill();
      if (m.metal) {
        g.fillStyle = 'rgba(235,240,245,0.65)';
        g.beginPath(); g.ellipse(side * inner * 0.85, w * 0.09, w * 0.028, w * 0.07, -side * 0.35, 0, Math.PI * 2); g.fill();
      }
    });
    g.restore();
  }

  // Pasang pada wajah: dua titik mata, finish opsional, dua titik tepi wajah untuk gagang.
  function onFace(g, kind, eyeA, eyeB, finish, sides, lens) {
    const byX = function (a, b) { return a.x - b.x; };
    const eyes = [eyeA, eyeB].sort(byX);
    const gap = Math.hypot(eyes[1].x - eyes[0].x, eyes[1].y - eyes[0].y);
    if (!gap) return;
    const angle = Math.atan2(eyes[1].y - eyes[0].y, eyes[1].x - eyes[0].x);
    const cx = (eyes[0].x + eyes[1].x) / 2, cy = (eyes[0].y + eyes[1].y) / 2;
    const w = gap * 0.84;
    const down = w * 0.05; // pusat lensa sedikit di bawah pupil
    const ears = sides && sides.slice().sort(byX).map(function (p) {
      const dx = p.x - cx, dy = p.y - cy;
      // Titik tepi wajah lebih rendah dari puncak telinga, jadi gagang dibuat hampir mendatar.
      const y = dy * Math.cos(angle) - dx * Math.sin(angle) - down;
      return { x: dx * Math.cos(angle) + dy * Math.sin(angle), y: -w * 0.17 + (y + w * 0.17) * 0.12 };
    });
    g.save();
    g.translate(cx, cy);
    g.rotate(angle);
    g.translate(0, down);
    glasses(g, kind, gap, w, finish, ears, lens);
    g.restore();
  }

  // Gambar contoh untuk kartu pilihan (kanvas 160 x 70).
  function icon(canvas, kind, finish, lens) {
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.save();
    g.translate(80, 37);
    glasses(g, kind, 66, 55, finish, null, lens);
    g.restore();
  }

  window.Frames = { FINISHES: FINISHES, LENSES: LENSES, MODELS: MODELS, onFace: onFace, icon: icon };
})();
