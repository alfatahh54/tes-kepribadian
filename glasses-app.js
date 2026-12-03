/* Antarmuka modul Kacamata. Foto dan titik tidak disimpan. */
(function () {
  const G = window.Glasses;
  const app = document.getElementById('app');
  const total = G.POINTS.length;
  let image = null;
  let points = [];
  let shape = null;  // pilihan manual menimpa hasil ukur
  let frame = null;
  let message = '';

  function open(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = function () {
      const scale = Math.min(1, 800 / Math.max(img.width, img.height));
      image = document.createElement('canvas');
      image.width = Math.max(1, Math.round(img.width * scale));
      image.height = Math.max(1, Math.round(img.height * scale));
      image.getContext('2d').drawImage(img, 0, 0, image.width, image.height);
      URL.revokeObjectURL(url);
      points = []; shape = null; frame = null; message = '';
      render();
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      image = null; points = [];
      message = 'Foto tidak bisa dibuka. Gunakan format JPG atau PNG.';
      render();
    };
    img.src = url;
  }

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

  function draw(canvas) {
    const g = canvas.getContext('2d');
    g.drawImage(image, 0, 0);
    const r = Math.max(3, image.width / 150);
    if (points.length < total) {
      points.forEach(function (p, i) {
        g.fillStyle = '#ffeb3b'; g.strokeStyle = '#000'; g.lineWidth = 1;
        g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillText(String(i + 1), p.x + r + 2, p.y);
      });
      return;
    }
    // Urutkan mata dari kiri ke kanan agar urutan ketukan tidak membalik bingkai.
    const eyes = [points[8], points[9]].sort(function (a, b) { return a.x - b.x; });
    const gap = Math.hypot(eyes[1].x - eyes[0].x, eyes[1].y - eyes[0].y);
    const angle = Math.atan2(eyes[1].y - eyes[0].y, eyes[1].x - eyes[0].x);
    const w = gap * 0.82;
    g.save();
    g.translate((eyes[0].x + eyes[1].x) / 2, (eyes[0].y + eyes[1].y) / 2);
    g.rotate(angle);
    g.strokeStyle = '#17171c';
    g.lineWidth = Math.max(2, gap * 0.045);
    [-1, 1].forEach(function (side) {
      g.save(); g.translate(side * gap / 2, 0); lens(g, frame, w, side); g.restore();
      g.beginPath(); g.moveTo(side * (gap / 2 + w / 2), -w * 0.15); g.lineTo(side * (gap / 2 + w * 0.8), -w * 0.18); g.stroke();
    });
    g.beginPath(); g.moveTo(-(gap - w) / 2, -w * 0.1); g.quadraticCurveTo(0, -w * 0.2, (gap - w) / 2, -w * 0.1); g.stroke();
    g.restore();
  }

  function chips(items, selected, attr) {
    return '<div class="chips">' + Object.keys(items).map(function (k) {
      return '<button class="pick' + (k === selected ? ' on' : '') + '" data-' + attr + '="' + k + '" aria-pressed="' + (k === selected) + '">' + items[k] + '</button>';
    }).join('') + '</div>';
  }

  function result() {
    if (points.length < total) return '';
    const s = G.SHAPES[shape];
    const names = {};
    Object.keys(G.SHAPES).forEach(function (k) { names[k] = G.SHAPES[k].name; });
    return '<section class="card"><h3>Bentuk wajah: ' + s.name + '</h3><p>' + s.why + '</p>' +
      '<p><b>Disarankan:</b> ' + s.best.map(function (k) { return G.FRAMES[k]; }).join(', ') + '.</p><p><b>Kurang disarankan:</b> ' + s.avoid + '</p></section>' +
      '<section class="card no-print"><h3>Coba bingkai di foto</h3>' + chips(G.FRAMES, frame, 'frame') +
      '<h4>Hasil terasa kurang pas? Pilih bentuk wajah sendiri</h4>' + chips(names, shape, 'shape') + '</section>' +
      '<p class="note">Perkiraan dari titik yang Anda tandai. Pratinjau hanya ilustrasi, bukan ukuran bingkai sebenarnya; tetap coba langsung di optik.</p>' +
      '<div class="actions no-print"><button id="print">Cetak / Simpan PDF</button></div>';
  }

  function again() {
    const y = window.scrollY;
    app.classList.add('still');
    render();
    window.scrollTo(0, y);
  }

  function render() {
    const done = points.length === total;
    app.innerHTML =
      '<section class="hero"><p class="eyebrow">Berdasarkan bentuk wajah</p><h1>Cari Bentuk Kacamata</h1><p>Unggah foto wajah, tandai beberapa titik, lalu coba bingkainya.</p></section>' +
      '<section class="card"><div class="no-print"><b>Ambil foto wajah</b>' + window.Camera.buttons +
      '<label for="file">Atau pilih foto dari galeri</label><input id="file" type="file" accept="image/*">' +
      '<p class="note">Foto lurus dari depan, dahi terlihat, tanpa kacamata. Foto diproses di perangkat ini, tidak diunggah dan tidak disimpan.</p>' +
      (image && !done ? '<p role="status"><b>Titik ' + (points.length + 1) + ' dari ' + total + ':</b> ketuk ' + G.POINTS[points.length] + '</p>' : '') +
      (image && points.length ? '<div class="actions"><button id="undo" class="secondary">Batalkan titik terakhir</button><button id="clear" class="secondary">Tandai ulang</button></div>' : '') +
      '</div>' + (message ? '<p class="warn" role="alert">' + message + '</p>' : '') + '<div id="stage"></div></section>' + result();

    window.Camera.bind(open);
    document.getElementById('file').onchange = function (e) { open(e.target.files[0]); };
    if (!image) return;
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    draw(canvas);
    document.getElementById('stage').appendChild(canvas);
    canvas.onclick = function (e) {
      if (points.length === total) return;
      const box = canvas.getBoundingClientRect();
      points.push({ x: (e.clientX - box.left) * canvas.width / box.width, y: (e.clientY - box.top) * canvas.height / box.height });
      if (points.length === total) {
        shape = G.classify(G.measure(points));
        frame = G.SHAPES[shape].best[0];
      }
      again();
    };
    if (points.length) {
      document.getElementById('undo').onclick = function () { points.pop(); again(); };
      document.getElementById('clear').onclick = function () { points = []; again(); };
    }
    if (!done) return;
    document.getElementById('print').onclick = function () { window.print(); };
    Array.prototype.forEach.call(document.querySelectorAll('.pick'), function (b) {
      b.onclick = function () {
        if (b.getAttribute('data-shape')) {
          shape = b.getAttribute('data-shape');
          frame = G.SHAPES[shape].best[0];
        } else frame = b.getAttribute('data-frame');
        again();
      };
    });
  }
  render();
})();
