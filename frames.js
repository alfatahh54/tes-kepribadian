/* Gambar bingkai kacamata (dipakai modul Kacamata dan Laporan Gaya). */
(function () {
  function lens(g, kind, w, side) {
    const h = w * 0.7;
    g.beginPath();
    if (kind === 'bulat') g.arc(0, 0, w * 0.45, 0, Math.PI * 2);
    else if (kind === 'oval') g.ellipse(0, 0, w / 2, h * 0.45, 0, 0, Math.PI * 2);
    else if (kind === 'cateye') {
      g.moveTo(side * w * 0.58, -h * 0.62);
      g.quadraticCurveTo(side * w * 0.5, h * 0.45, 0, h * 0.42);
      g.quadraticCurveTo(-side * w * 0.5, h * 0.4, -side * w * 0.46, -h * 0.25);
      g.quadraticCurveTo(0, -h * 0.5, side * w * 0.58, -h * 0.62);
    } else if (kind === 'aviator') {
      g.moveTo(-w * 0.48, -h * 0.4);
      g.lineTo(w * 0.48, -h * 0.4);
      g.bezierCurveTo(w * 0.55, h * 0.75, -w * 0.55, h * 0.75, -w * 0.48, -h * 0.4);
    } else if (kind === 'wayfarer') {
      g.moveTo(-w * 0.54, -h * 0.46);
      g.lineTo(w * 0.54, -h * 0.46);
      g.lineTo(w * 0.4, h * 0.42);
      g.lineTo(-w * 0.4, h * 0.42);
    } else if (kind === 'geometris') {
      [[-0.5, 0], [-0.28, -0.6], [0.28, -0.6], [0.5, 0], [0.28, 0.6], [-0.28, 0.6]].forEach(function (p, i) {
        g[i ? 'lineTo' : 'moveTo'](p[0] * w, p[1] * h);
      });
    } else if (kind === 'besar') g.ellipse(0, h * 0.06, w * 0.56, h * 0.66, 0, 0, Math.PI * 2);
    else if (kind === 'setengah') {
      // Hanya bagian atas dan sisi; bawah lensa tanpa bingkai.
      g.moveTo(-w / 2, h * 0.15);
      g.lineTo(-w / 2, -h * 0.4);
      g.lineTo(w / 2, -h * 0.4);
      g.lineTo(w / 2, h * 0.15);
      g.stroke();
      return;
    } else g.rect(-w / 2, -h * 0.4, w, h * 0.8);
    g.closePath();
    g.stroke();
    if (kind === 'browline') {
      g.save();
      g.lineWidth *= 2.5;
      g.beginPath(); g.moveTo(-w / 2, -h * 0.4); g.lineTo(w / 2, -h * 0.4); g.stroke();
      g.restore();
    }
  }

  // Pasang bingkai pada dua titik mata; warna opsional.
  function onFace(g, kind, eyeA, eyeB, color) {
    // Urutkan dari kiri ke kanan agar bingkai tidak terbalik.
    const eyes = [eyeA, eyeB].sort(function (a, b) { return a.x - b.x; });
    const gap = Math.hypot(eyes[1].x - eyes[0].x, eyes[1].y - eyes[0].y);
    const w = gap * 0.82;
    g.save();
    g.translate((eyes[0].x + eyes[1].x) / 2, (eyes[0].y + eyes[1].y) / 2);
    g.rotate(Math.atan2(eyes[1].y - eyes[0].y, eyes[1].x - eyes[0].x));
    g.strokeStyle = color || '#17171c';
    g.lineWidth = Math.max(2, gap * 0.045);
    [-1, 1].forEach(function (side) {
      g.save(); g.translate(side * gap / 2, 0); lens(g, kind, w, side); g.restore();
      g.beginPath(); g.moveTo(side * (gap / 2 + w / 2), -w * 0.15); g.lineTo(side * (gap / 2 + w * 0.8), -w * 0.18); g.stroke();
    });
    g.beginPath(); g.moveTo(-(gap - w) / 2, -w * 0.1); g.quadraticCurveTo(0, -w * 0.2, (gap - w) / 2, -w * 0.1); g.stroke();
    g.restore();
  }

  window.Frames = { lens: lens, onFace: onFace };
})();
