/* Antarmuka modul Kacamata. Foto dan titik tidak disimpan. */
(function () {
  const G = window.Glasses;
  const app = document.getElementById('app');
  const total = G.POINTS.length;
  let image = null;
  let points = [];
  let shape = null;  // pilihan manual menimpa hasil ukur
  let frame = null;
  let color = 'asli'; // 'asli' = warna bawaan tiap model
  let lens = 'bening';
  let message = '';
  let busy = false;     // deteksi otomatis sedang berjalan
  let current = 0;      // menandai foto terbaru
  function finish() {
    shape = G.classify(G.measure(points));
    frame = G.SHAPES[shape].best[0];
  }

  function detect() {
    const mine = ++current;
    busy = true;
    render();
    window.Face.load().then(function (d) {
      if (mine !== current) return;
      const faces = d.detect(image).faceLandmarks;
      busy = false;
      if (faces.length !== 1) {
        message = (faces.length ? 'Terdeteksi lebih dari satu wajah.' : 'Wajah tidak terdeteksi.') + ' Coba foto lain, atau tandai titik secara manual.';
      } else {
        points = window.Face.points(faces[0], image.width, image.height);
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
    window.Frames.onFace(g, frame, points[8], points[9], color, [points[4], points[5]], lens);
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
      window.Frames.icon(c, c.getAttribute('data-icon'), color, lens);
    });
  }

  function chips(items, selected, attr) {
    return '<div class="chips">' + Object.keys(items).map(function (k) {
      return '<button class="pick' + (k === selected ? ' on' : '') + '" data-' + attr + '="' + k + '" aria-pressed="' + (k === selected) + '">' + items[k] + '</button>';
    }).join('') + '</div>';
  }

  function finishNames() {
    const names = { asli: 'Bawaan model' };
    Object.keys(window.Frames.FINISHES).forEach(function (k) { names[k] = window.Frames.FINISHES[k].name; });
    return names;
  }

  function lensNames() {
    const names = {};
    Object.keys(window.Frames.LENSES).forEach(function (k) { names[k] = window.Frames.LENSES[k].name; });
    return names;
  }
  // Tautan hanya membuka pencarian; tidak ada data pengguna yang dikirim.
  function market() {
    const sun = lens === 'hitam' || lens === 'cokelat';
    const q = encodeURIComponent((sun ? 'kacamata hitam ' : 'frame kacamata ') + G.FRAMES[frame].replace(/[()\/]/g, ' ').toLowerCase());
    const link = function (url, name) { return '<a href="' + url + q + '" target="_blank" rel="noopener noreferrer">' + name + '</a>'; };
    return '<h4>' + G.FRAMES[frame] + ' di pasaran</h4><p>Kisaran ukuran umum (lensa □ jembatan): <b>' + G.SIZES[frame] + ' mm</b></p><p>Cari di ' +
      link('https://shopee.co.id/search?keyword=', 'Shopee') + ' · ' + link('https://www.tokopedia.com/search?q=', 'Tokopedia') + '</p>';
  }

  function result() {
    if (points.length < total) return '';
    const s = G.SHAPES[shape];
    const names = {};
    Object.keys(G.SHAPES).forEach(function (k) { names[k] = G.SHAPES[k].name; });
    return '<section class="card"><h3>Bentuk wajah: ' + s.name + '</h3><p>' + s.why + '</p>' +
      '<p><b>Disarankan:</b> ' + s.best.map(function (k) { return G.FRAMES[k]; }).join(', ') + '.</p><p><b>Kurang disarankan:</b> ' + s.avoid + '</p></section>' +
      '<section class="card no-print"><h3>Coba bingkai di foto</h3>' + gallery(s.best) + '<h4>Warna bingkai</h4>' + chips(finishNames(), color, 'finish') +
      '<h4>Lensa</h4>' + chips(lensNames(), lens, 'lens') + market() +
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
        } else if (b.getAttribute('data-finish')) color = b.getAttribute('data-finish');
        else if (b.getAttribute('data-lens')) lens = b.getAttribute('data-lens');
        else frame = b.getAttribute('data-frame');
        again();
      };
    });
  }
  render();
})();
