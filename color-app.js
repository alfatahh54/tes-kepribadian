/* Antarmuka modul Cek Warna & Gaya (berdiri sendiri, terpisah dari tes kepribadian). */
(function () {
  const C = window.ColorStyle;
  const app = document.getElementById('app');
  // Foto dan hasilnya sengaja tidak disimpan.
  let photo = null;   // canvas berisi foto yang diperkecil
  let samples = [];   // warna hasil ketukan pengguna
  let auto = null;    // warna hasil deteksi otomatis
  let message = '';

  function median(values) {
    values.sort(function (x, y) { return x - y; });
    return values[Math.floor(values.length / 2)];
  }
  // Ambil warna tengah (median) dari area; skinOnly menyaring piksel non-kulit.
  function sample(x, y, w, h, skinOnly) {
    const data = photo.getContext('2d').getImageData(x, y, w, h).data;
    const r = [], g = [], b = [];
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 250 || (skinOnly && !C.isSkin(data[i], data[i + 1], data[i + 2]))) continue;
      r.push(data[i]); g.push(data[i + 1]); b.push(data[i + 2]);
    }
    if (!r.length || (skinOnly && r.length < data.length / 4 * 0.05)) return null;
    return [median(r), median(g), median(b)];
  }
  function current() {
    if (!samples.length) return auto;
    return [0, 1, 2].map(function (k) {
      return Math.round(samples.reduce(function (s, c) { return s + c[k]; }, 0) / samples.length);
    });
  }
  function open(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = function () {
      const scale = Math.min(1, 800 / Math.max(img.width, img.height));
      photo = document.createElement('canvas');
      photo.width = Math.max(1, Math.round(img.width * scale));
      photo.height = Math.max(1, Math.round(img.height * scale));
      photo.getContext('2d').drawImage(img, 0, 0, photo.width, photo.height);
      URL.revokeObjectURL(url);
      samples = [];
      auto = sample(Math.floor(photo.width * 0.25), Math.floor(photo.height * 0.2),
        Math.ceil(photo.width * 0.5), Math.ceil(photo.height * 0.6), true);
      message = '';
      render();
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      photo = null;
      message = 'Foto tidak bisa dibuka. Gunakan format JPG atau PNG.';
      render();
    };
    img.src = url;
  }

  function card(title, body) {
    return '<section class="card"><h3>' + title + '</h3>' + body + '</section>';
  }
  function swatches(colors) {
    return '<div class="swatches">' + colors.map(function (c) {
      return '<div class="swatch"><i style="background:' + c[1] + '"></i><span>' + c[0] + '</span></div>';
    }).join('') + '</div>';
  }
  function result() {
    const rgb = current();
    if (!rgb) return photo ? '<p class="warn center">Kulit belum terdeteksi. Ketuk bagian pipi atau dahi pada foto.</p>' : '';
    const x = C.analyze(rgb);
    C.saveResult(x);
    return card('Warna kulit yang terbaca', '<div class="swatches">' + '<div class="swatch"><i style="background:rgb(' + rgb.join(',') + ')"></i><span>' +
      (samples.length ? samples.length + ' titik pilihan' : 'Deteksi otomatis') + '</span></div></div>') +
      card('Hasil: undertone ' + x.tone.name + ' · kulit ' + x.depth.name, '<p>' + x.depth.tip + '</p><p><b>Aksesori:</b> ' + x.tone.metal + '.</p>') +
      card('Warna yang disarankan', swatches(x.tone.best)) +
      card('Padanan busana', C.outfits(x.tone).map(function (o) { return '<h4>' + o.title + '</h4>' + swatches(o.colors); }).join('')) +
      card('Pakai seperlunya di dekat wajah', swatches(x.tone.avoid)) +
      '<p class="note">Ini panduan gaya, bukan aturan. Hasil bisa berbeda karena pencahayaan dan layar; Analisis foto sangat dipengaruhi lampu, filter, dan kamera; coba juga kainnya di depan cermin.</p>' +
      '<p class="no-print"><a href="index.html">Lihat gabungannya dengan hasil tes kepribadian &rarr;</a></p>' +
      '<div class="actions no-print"><button id="print">Cetak / Simpan PDF</button><button id="reset" class="secondary">Hapus foto</button></div>';
  }
  function render() {
    app.innerHTML =
      '<section class="hero"><p class="eyebrow">Berdasarkan warna kulit</p><h1>Cek Warna &amp; Gaya</h1><p>Unggah atau ambil foto wajah untuk melihat palet warna Anda.</p></section>' +
      '<section class="card"><div class="no-print"><b>Ambil foto wajah</b>' + window.Camera.buttons +
      '<label for="file">Atau pilih foto dari galeri</label><input id="file" type="file" accept="image/*">' +
      '<p class="note">Gunakan cahaya alami, tanpa filter dan riasan tebal. Foto diproses di perangkat ini, tidak diunggah dan tidak disimpan. Hanya hasil warnanya yang disimpan di browser ini agar bisa tampil di laporan kepribadian.</p>' +
      (photo ? '<p class="note">Agar lebih akurat, ketuk pipi atau dahi pada foto (boleh beberapa titik).</p>' : '') + '</div>' +
      (message ? '<p class="warn" role="alert">' + message + '</p>' : '') + '<div id="stage"></div></section>' + result();

    window.Camera.bind(open);
    document.getElementById('file').onchange = function (e) { open(e.target.files[0]); };
    if (!photo) return;
    document.getElementById('stage').appendChild(photo);
    photo.onclick = function (e) {
      const box = photo.getBoundingClientRect();
      const x = Math.floor((e.clientX - box.left) * photo.width / box.width);
      const y = Math.floor((e.clientY - box.top) * photo.height / box.height);
      const rgb = sample(Math.max(0, x - 7), Math.max(0, y - 7), 15, 15, false);
      if (!rgb) return;
      samples.push(rgb);
      const top = window.scrollY;
      app.classList.add('still');
      render();
      window.scrollTo(0, top);
    };
    if (current()) {
      document.getElementById('print').onclick = function () { window.print(); };
      document.getElementById('reset').onclick = function () {
        photo = null; auto = null; samples = [];
        C.saveResult(null);
        render();
        window.scrollTo(0, 0);
      };
    }
  }
  render();
})();
