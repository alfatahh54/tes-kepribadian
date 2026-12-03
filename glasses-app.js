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
  let busy = false;     // deteksi otomatis sedang berjalan
  let current = 0;      // menandai foto terbaru
  let detector = null;  // dimuat sekali, saat foto pertama

  // Titik MediaPipe, urutannya sama dengan G.POINTS.
  const LANDMARKS = [10, 152, 54, 284, 234, 454, 172, 397, 468, 473];

  function loadDetector() {
    if (!detector) {
      const base = new URL('vendor/mediapipe/', document.baseURI).href;
      detector = import(base + 'vision_bundle.mjs').then(function (v) {
        return v.FilesetResolver.forVisionTasks(base + 'wasm').then(function (files) {
          return v.FaceLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: base + 'face_landmarker.task' }, runningMode: 'IMAGE', numFaces: 2 });
        });
      });
      detector.catch(function () { detector = null; });
    }
    return detector;
  }

  function finish() {
    shape = G.classify(G.measure(points));
    frame = G.SHAPES[shape].best[0];
  }

  function detect() {
    const mine = ++current;
    busy = true;
    render();
    loadDetector().then(function (d) {
      if (mine !== current) return;
      const faces = d.detect(image).faceLandmarks;
      busy = false;
      if (faces.length !== 1) {
        message = (faces.length ? 'Terdeteksi lebih dari satu wajah.' : 'Wajah tidak terdeteksi.') + ' Coba foto lain, atau tandai titik secara manual.';
      } else {
        points = LANDMARKS.map(function (i) { return { x: faces[0][i].x * image.width, y: faces[0][i].y * image.height }; });
        // Titik teratas model berada di bawah garis rambut, jadi diperpanjang sedikit (perkiraan).
        const top = points[0], chin = points[1];
        points[0] = { x: top.x + (top.x - chin.x) * 0.1, y: top.y + (top.y - chin.y) * 0.1 };
        finish();
      }
      render();
    }).catch(function () {
      if (mine !== current) return;
      busy = false;
      message = 'Deteksi otomatis tidak bisa dijalankan (perlu dibuka lewat server atau Vercel, di browser yang mendukung WebGL). Tandai titik secara manual.';
      render();
    });
  }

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
      detect();
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      image = null; points = [];
      current++; busy = false;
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

  // Kartu bergambar; model yang disarankan ditampilkan lebih dulu.
  function gallery(best) {
    const keys = best.concat(Object.keys(G.FRAMES).filter(function (k) { return best.indexOf(k) === -1; }));
    return '<div class="frames">' + keys.map(function (k) {
      return '<button class="framecard' + (k === frame ? ' on' : '') + '" data-frame="' + k + '" aria-pressed="' + (k === frame) + '">' +
        '<canvas width="160" height="70" data-icon="' + k + '" aria-hidden="true"></canvas><b>' + G.FRAMES[k] + '</b>' +
        (best.indexOf(k) !== -1 ? '<em>★ Disarankan</em>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function drawIcons() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-icon]'), function (c) {
      const g = c.getContext('2d');
      g.translate(80, 37);
      g.strokeStyle = '#17171c';
      g.lineWidth = 3;
      [-1, 1].forEach(function (side) {
        g.save(); g.translate(side * 34, 0); lens(g, c.getAttribute('data-icon'), 54, side); g.restore();
      });
      g.beginPath(); g.moveTo(-8, -5); g.quadraticCurveTo(0, -12, 8, -5); g.stroke();
    });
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
      '<section class="card no-print"><h3>Coba bingkai di foto</h3>' + gallery(s.best) +
      '<h4>Hasil terasa kurang pas? Pilih bentuk wajah sendiri</h4>' + chips(names, shape, 'shape') + '</section>' +
      '<p class="note">Perkiraan otomatis dari foto. Pratinjau hanya ilustrasi, bukan ukuran bingkai sebenarnya; tetap coba langsung di optik.</p>' +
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
      '<section class="hero"><p class="eyebrow">Berdasarkan bentuk wajah</p><h1>Cari Bentuk Kacamata</h1><p>Unggah foto wajah, bentuknya dikenali otomatis, lalu coba bingkainya.</p></section>' +
      '<section class="card"><div class="no-print"><b>Ambil foto wajah</b>' + window.Camera.buttons +
      '<label for="file">Atau pilih foto dari galeri</label><input id="file" type="file" accept="image/*">' +
      '<p class="note">Foto lurus dari depan, dahi terlihat, tanpa kacamata. Foto diproses di perangkat ini, tidak diunggah dan tidak disimpan.</p>' +
      (busy ? '<p role="status"><b>Mendeteksi wajah…</b></p>' : '') +
      (image && !done && !busy ? '<p role="status"><b>Titik ' + (points.length + 1) + ' dari ' + total + ':</b> ketuk ' + G.POINTS[points.length] + '</p>' : '') +
      (image && !busy && points.length ? '<div class="actions"><button id="undo" class="secondary">Batalkan titik terakhir</button><button id="clear" class="secondary">Tandai ulang</button></div>' : '') +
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
      if (busy || points.length === total) return;
      const box = canvas.getBoundingClientRect();
      points.push({ x: (e.clientX - box.left) * canvas.width / box.width, y: (e.clientY - box.top) * canvas.height / box.height });
      if (points.length === total) { message = ''; finish(); }
      again();
    };
    if (!busy && points.length) {
      document.getElementById('undo').onclick = function () { points.pop(); again(); };
      document.getElementById('clear').onclick = function () { points = []; again(); };
    }
    if (!done) return;
    drawIcons();
    document.getElementById('print').onclick = function () { window.print(); };
    Array.prototype.forEach.call(document.querySelectorAll('.pick, .framecard'), function (b) {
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
