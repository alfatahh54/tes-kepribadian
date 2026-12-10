/* Laporan Gaya 17 halaman. Foto diproses di perangkat dan tidak disimpan. */
(function () {
  const C = window.ColorStyle, G = window.Glasses, D = window.StyleData, W = window.Garments;
  const app = document.getElementById('app');
  const form = { name: '', gender: 'pria', skin: 'berminyak', tone: 'auto', shape: 'auto' };
  let photo = null;     // canvas foto (diperkecil)
  let face = null;      // titik wajah, bila terdeteksi
  let skinRgb = null;
  let status = '';
  let busy = false;
  let current = 0;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function $(id) { return document.getElementById(id); }

  /* ---------- Foto ---------- */
  function median(list) { list.sort(function (a, b) { return a - b; }); return list[Math.floor(list.length / 2)]; }
  function readSkin(points) {
    const g = photo.getContext('2d');
    // Titik di pipi: di bawah tiap mata, setinggi sekitar tulang pipi.
    const r = [], gr = [], b = [];
    [points[8], points[9]].forEach(function (eye) {
      const drop = Math.abs(points[1].y - eye.y) * 0.35;
      const size = Math.max(4, Math.round(Math.abs(points[9].x - points[8].x) * 0.22));
      const d = g.getImageData(Math.round(eye.x - size / 2), Math.round(eye.y + drop - size / 2), size, size).data;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 250) { r.push(d[i]); gr.push(d[i + 1]); b.push(d[i + 2]); }
    });
    return r.length ? [median(r), median(gr), median(b)] : null;
  }

  function open(file) {
    if (!file) return;
    const mine = ++current;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = function () {
      URL.revokeObjectURL(url);
      if (mine !== current) return;
      photo = face = skinRgb = null; busy = false;
      status = 'Foto tidak bisa dibuka. Gunakan format JPG atau PNG.';
      renderForm();
    };
    img.onload = function () {
      URL.revokeObjectURL(url);
      if (mine !== current) return;
      const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
      photo = document.createElement('canvas');
      photo.width = Math.max(1, Math.round(img.width * scale));
      photo.height = Math.max(1, Math.round(img.height * scale));
      photo.getContext('2d').drawImage(img, 0, 0, photo.width, photo.height);
      face = skinRgb = null; busy = true; status = 'Menganalisis wajah…';
      renderForm();
      window.Face.load().then(function (d) {
        if (mine !== current) return;
        const found = d.detect(photo).faceLandmarks;
        busy = false;
        if (found.length === 1) {
          face = window.Face.points(found[0], photo.width, photo.height);
          skinRgb = readSkin(face);
          status = 'Wajah terbaca. Anda bisa membuat laporan.';
        } else status = (found.length ? 'Terdeteksi lebih dari satu wajah.' : 'Wajah tidak terdeteksi.') + ' Pakai foto lain, atau pilih undertone dan bentuk wajah sendiri.';
        renderForm();
      }).catch(function () {
        if (mine !== current) return;
        busy = false;
        status = 'Deteksi wajah tidak bisa dijalankan. Pilih undertone dan bentuk wajah sendiri.';
        renderForm();
      });
    };
    img.src = url;
  }

  // Potongan persegi di sekitar wajah, dengan syal warna dan/atau bingkai.
  function portrait(opts) {
    opts = opts || {};
    const size = 360;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    g.fillStyle = '#e9e2d8';
    g.fillRect(0, 0, size, size);
    let side, left, top;
    if (face) {
      side = Math.hypot(face[0].x - face[1].x, face[0].y - face[1].y) * 1.75;
      left = (face[0].x + face[1].x) / 2 - side / 2;
      top = face[0].y - side * 0.18;
    } else {
      side = Math.min(photo.width, photo.height);
      left = (photo.width - side) / 2;
      top = (photo.height - side) / 2;
    }
    const k = size / side;
    g.drawImage(photo, -left * k, -top * k, photo.width * k, photo.height * k);
    const map = function (p) { return { x: (p.x - left) * k, y: (p.y - top) * k }; };
    if (opts.drape) {
      const chin = face ? map(face[1]) : { x: size / 2, y: size * 0.76 };
      const y = Math.min(chin.y + size * 0.05, size * 0.86);
      g.fillStyle = opts.drape;
      g.beginPath();
      g.moveTo(0, size); g.lineTo(0, y + size * 0.1);
      g.quadraticCurveTo(chin.x - size * 0.2, y - size * 0.01, chin.x, y + size * 0.04);
      g.quadraticCurveTo(chin.x + size * 0.2, y - size * 0.01, size, y + size * 0.1);
      g.lineTo(size, size); g.fill();
    }
    if (opts.frame && face) window.Frames.onFace(g, opts.frame, map(face[8]), map(face[9]), opts.finish, [map(face[4]), map(face[5])]);
    if (opts.lines && face) {
      g.strokeStyle = '#f0c14b'; g.lineWidth = 2; g.setLineDash([7, 5]);
      [[2, 3], [4, 5], [6, 7], [0, 1]].forEach(function (pair) {
        const a = map(face[pair[0]]), b = map(face[pair[1]]);
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      });
    }
    return c.toDataURL('image/jpeg', 0.85);
  }

  /* ---------- Potongan tampilan ---------- */
  function img(src, caption, extra) {
    return '<figure><img src="' + src + '" alt="' + esc(caption || 'Foto Anda') + '">' + (caption ? '<figcaption><b>' + caption + '</b>' + (extra || '') + '</figcaption>' : '') + '</figure>';
  }
  function swatch(colors, small) {
    return '<div class="sw' + (small ? ' small' : '') + '">' + colors.map(function (c) {
      return '<div><i style="background:' + c[1] + '"></i><span>' + c[0] + (small ? '' : '<br>' + c[1].toUpperCase()) + '</span></div>';
    }).join('') + '</div>';
  }
  function list(items, cls) { return '<ul class="' + (cls || '') + '">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function box(title, body, cls) { return '<section class="box ' + (cls || '') + '"><h3>' + title + '</h3>' + body + '</section>'; }
  function grid(n, items) { return '<div class="g g' + n + '">' + items.join('') + '</div>'; }

  /* ---------- Data hasil ---------- */
  function personality() {
    try {
      const s = JSON.parse(localStorage.getItem('tes-kepribadian-v1'));
      const r = window.Scoring.score(s.answers, window.DATA);
      return { type: r.type, info: window.DATA.TYPES[r.type], group: window.Insights.group(r.type).name };
    } catch (e) { return null; }
  }
  function profile() {
    const auto = skinRgb ? C.analyze(skinRgb) : null;
    const key = form.tone !== 'auto' ? form.tone : auto && auto.key;
    const shape = form.shape !== 'auto' ? form.shape : face && G.classify(G.measure(face));
    if (!key || !shape) return null;
    const depth = auto ? [ 'Terang', 'Sedang (sawo matang)', 'Dalam (gelap)' ].indexOf(auto.depth.name) : 1;
    const p = personality();
    return {
      key: key, tone: C.TONES[key], depth: depth, season: D.SEASONS[key][depth],
      shapeKey: shape, shape: G.SHAPES[shape], person: p,
      style: p ? C.STYLES[p.group] : { style: 'Rapi dan natural', items: 'Potongan bersih, warna dari palet, aksesori secukupnya.' },
      neutrals: D.NEUTRALS[key], metals: D.METALS[key], g: D.GENDER[form.gender], skin: D.SKIN[form.skin],
      scent: D.SCENT[p ? p.group : 'Umum']
    };
  }

  /* ---------- 17 halaman ---------- */
  function pages(x) {
    const best = x.tone.best, neu = x.neutrals, avoid = x.tone.avoid, g = x.g;
    const name = form.name.trim() || 'Kamu';
    const frames = x.shape.best.concat(['wayfarer', 'setengah', 'geometris', 'oval', 'kotak', 'bulat'].filter(function (k) { return x.shape.best.indexOf(k) === -1; }));
    const frameName = function (k) { return G.FRAMES[k]; };
    const photoWarn = 'Perkiraan dari satu foto. Lampu, filter, dan riasan dapat mengubah hasil.';
    // Kombinasi warna busana: [atasan, bawahan, sepatu]
    const looks = [[best[0], neu[2], neu[0]], [neu[0], best[2], neu[1]], [best[1], neu[3], neu[0]], [best[5] || best[3], neu[2], neu[1]]];
    function outfitCards(rows, notes, combos) {
      return grid(2, rows.map(function (o, i) {
        const col = (combos || looks)[i];
        return '<article class="box look"><div class="fig">' + W.outfit(o[1], o[2], o[3], [col[0][1], col[1][1], col[2][1]]) + '</div><div><h3>0' + (i + 1) + ' · ' + o[0] + '</h3><p>' + notes[i][0] + '</p>' +
          list(['Atasan: ' + col[0][0], 'Bawahan: ' + col[1][0], 'Sepatu: ' + col[2][0]]) + swatch(col, true) + '<p class="hint">' + notes[i][1] + '</p></div></article>';
      }));
    }
    const P = [];
    function page(chapter, title, sub, body) { P.push({ chapter: chapter, title: title, sub: sub, body: body }); }

    page('Ringkasan', 'Laporan Gaya ' + esc(name), x.season + ' · ' + x.style.style,
      grid(2, [box('Foto saat ini', img(portrait())), box('Arah warna dekat wajah', img(portrait({ drape: best[0][1] })))]) +
      grid(3, [box('Bentuk wajah', '<p class="big">' + x.shape.name + '</p><p>' + D.SHAPE_NOTES[x.shapeKey] + '</p>'),
        box('Undertone', '<p class="big">' + x.tone.name + '</p><p>Logam: ' + x.tone.metal + '.</p>'),
        box('Karakter gaya', '<p class="big">' + x.style.style + '</p><p>' + x.style.items + '</p>')]) +
      box('Palet terbaik', swatch(best)) +
      box('3 langkah minggu ini', list(['Pakai ' + best[0][0].toLowerCase() + ' di dekat wajah dan lihat bedanya di cermin.', 'Bawa pilihan potongan "' + g.hair[x.shapeKey][0] + '" ke tukang potong rambut.', 'Siapkan pakaian sejak malam sebelumnya.'], 'num'), 'gold'));

    page('Snapshot', 'Ringkasan Gaya', 'Profil dan arah gaya dalam satu halaman',
      grid(2, [box('Fitur wajah', img(portrait({ lines: true })) + '<p>' + D.SHAPE_NOTES[x.shapeKey] + '</p>'),
        '<div>' + box('Warna netral andalan', swatch(neu)) + box('Batasi di dekat wajah', swatch(avoid), 'bad') + box('Logam', swatch(x.metals)) + '</div>']) +
      box('Kepribadian', x.person ? '<p><b>' + x.person.type + ' · ' + x.person.info.name + '.</b> ' + x.person.info.summary + '</p><p><b>Karier yang disarankan:</b> ' + x.person.info.c.map(function (c) { return c[0]; }).join(', ') + '.</p>' : '<p>Belum ada hasil tes kepribadian di browser ini. Selesaikan tes, lalu buat ulang laporan.</p>') +
      grid(2, [box('Fokus utama', list(['Warna yang tepat di dekat wajah', 'Potongan rambut yang rapi', 'Pakaian yang pas di badan'], 'num')), box('Hindari', list(['Warna yang membuat wajah tampak kusam', 'Ukuran yang terlalu longgar atau sempit', 'Terlalu banyak aksen sekaligus'], 'no'), 'bad')]));

    page('Warna', 'Analisis Warna', 'Perkiraan arah musim: ' + x.season,
      '<p class="hint">' + photoWarn + '</p>' + box('Warna terbaik dekat wajah', grid(4, best.map(function (c) { return img(portrait({ drape: c[1] }), c[0], '<br>' + c[1].toUpperCase()); })), 'good') +
      box('Warna netral', grid(4, neu.map(function (c) { return img(portrait({ drape: c[1] }), c[0]); }))) +
      box('Warna pembanding', grid(4, avoid.map(function (c) { return img(portrait({ drape: c[1] }), c[0]); })), 'bad'));

    page('Proporsi', 'Analisis Bentuk Wajah', x.shape.name + ': ' + D.SHAPE_NOTES[x.shapeKey],
      grid(2, [box('Garis ukur', img(portrait({ lines: true })) + '<p class="hint">' + (face ? 'Dahi, pipi, rahang, dan panjang wajah.' : 'Garis tidak tersedia karena wajah tidak terdeteksi.') + '</p>'),
        box('Artinya untuk gaya', '<p><b>Kacamata:</b> ' + x.shape.why + '</p><p><b>Kerah:</b> ' + D.COLLAR[x.shapeKey] + '</p><p><b>Rambut:</b> ' + g.hair[x.shapeKey].slice(0, 3).join(', ') + '.</p>')]) +
      box('Perbandingan bentuk wajah', grid(3, Object.keys(G.SHAPES).map(function (k) { return '<div class="tile' + (k === x.shapeKey ? ' on' : '') + '"><b>' + G.SHAPES[k].name + '</b><span>' + D.SHAPE_NOTES[k] + '</span></div>'; }))));

    page(g.hairTitle, g.hairTitle, 'Pilihan untuk wajah ' + x.shape.name.toLowerCase(),
      box('Enam potongan untuk dicoba', grid(3, g.hair[x.shapeKey].map(function (h, i) { return '<div class="tile"><em>0' + (i + 1) + '</em><b>' + h + '</b><span>' + (i < 2 ? 'Perawatan ringan, mulai dari sini.' : i < 4 ? 'Perlu ditata setiap pagi.' : 'Pilihan lebih berani.') + '</span></div>'; }))) +
      box(form.gender === 'pria' ? 'Pilihan janggut' : 'Tiga level riasan', list(g.facial)) +
      box('Kalimat untuk tukang potong', '<p class="quote">“' + g.script + '”</p>', 'gold') +
      grid(2, [box('Kebiasaan', list(['Rapikan potongan tiap 4–8 minggu', 'Keringkan dengan lembut', 'Pakai produk secukupnya'], 'ok')), box('Hindari', list(['Produk berlebihan yang membuat lepek', 'Mengubah warna tanpa uji tempel', 'Potongan yang sulit Anda rawat'], 'no'), 'bad')]));

    page('Grooming', 'Grooming Harian', 'Rapi, bersih, tetap natural',
      grid(3, g.grooming.map(function (r, i) { return box('0' + (i + 1) + ' · ' + r[0], img(portrait({ drape: [neu[0], neu[3], best[0]][i][1] })) + '<p>' + r[1] + '</p>'); })) +
      box('Rutinitas 5 menit', list(['Bersihkan wajah', 'Pelembap lalu tabir surya', 'Rapikan alis' + (form.gender === 'pria' ? ' dan janggut' : ''), 'Tata rambut', 'Lip balm dan hand cream'], 'num')) +
      box('Hindari', list(['Melewatkan tabir surya', 'Alis dicukur terlalu tipis', 'Wewangian berlebihan'], 'no'), 'bad'));

    page('Perawatan', 'Rutinitas Perawatan', 'Kulit ' + x.skin.name + ' (berdasarkan pilihan Anda)',
      grid(2, [box('Pagi', list([x.skin.cleanser, x.skin.moist, 'Tabir surya SPF 30 atau lebih'], 'num'), 'gold'), box('Malam', list(['Angkat tabir surya atau riasan', x.skin.cleanser, x.skin.moist], 'num'))]) +
      box('Bahan tambahan (opsional)', grid(4, x.skin.extra.map(function (e) { return '<div class="tile"><b>' + e + '</b><span>Coba satu per satu dan ikuti label.</span></div>'; }))) +
      box('Sebaiknya dihindari', list(x.skin.avoid, 'no'), 'bad') +
      box('Kebiasaan kecil', list(['Tidur cukup', 'Makan sayur, buah, dan protein', 'Ganti sarung bantal dan handuk secara rutin', 'Jangan memencet jerawat'], 'ok')) +
      '<p class="hint">Panduan umum, bukan diagnosis atau saran medis. Keluhan yang berlanjut perlu diperiksa dokter kulit.</p>');

    page('Kacamata & Aksesori', 'Kacamata & Aksesori', 'Wajah ' + x.shape.name.toLowerCase() + ', logam ' + x.metals[0][0].toLowerCase(),
      box('Bingkai yang disarankan', grid(3, frames.slice(0, 3).map(function (k) { return img(portrait({ frame: k }), frameName(k)); })) + '<p>' + x.shape.why + '</p>' + (face ? '' : '<p class="hint">Pratinjau bingkai tidak tersedia karena wajah tidak terdeteksi.</p>'), 'good') +
      box('Alternatif untuk dicoba', grid(3, frames.slice(3, 6).map(function (k) { return img(portrait({ frame: k }), frameName(k)); }))) +
      box('Sebaiknya dihindari', '<p>' + x.shape.avoid + '</p>', 'bad') +
      grid(2, [box('Logam', swatch(x.metals)), box('Aksesori', list(['Jam tangan dengan ukuran sebanding pergelangan', 'Ikat pinggang senada sepatu', 'Satu aksen utama saja'], 'ok'))]));

    page('Gaya Sehari-hari', 'Gaya Sehari-hari', 'Santai, tetap terlihat niat',
      outfitCards(g.outfits.daily, [['Kampus, kantor santai, aktivitas harian.', 'Bahan katun nyaman untuk cuaca panas.'], ['Akhir pekan dan brunch.', 'Linen terasa sejuk.'], ['Ruangan ber-AC dan hari hujan.', 'Pilih rajutan tipis.'], ['Kumpul teman dan makan malam.', 'Lapisan ringan memberi dimensi.']]));

    page('Gaya Kerja', 'Gaya Kerja', 'Dari pagi sampai setelah jam kantor',
      outfitCards(g.outfits.work, [['Rutinitas dan rapat internal.', 'Potongan pas, tidak ketat.'], ['Presentasi dan kesan pertama.', 'Bahu jatuh alami.'], ['Hari kreatif yang lebih bebas.', 'Hindari logo besar.'], ['Acara santai setelah kerja.', 'Lengan boleh digulung.']]) +
      box('Kode pakaian', list(['<b>Business formal:</b> setelan dan sepatu kulit.', '<b>Business casual:</b> kemeja atau blus dengan celana atau rok rapi.', '<b>Smart casual:</b> atasan rapi dan sepatu bersih.'])));

    page('Acara', 'Acara & Kondangan', 'Momen penting dengan tampilan yang pas',
      outfitCards(g.outfits.event, [['Rapat besar dan seremoni kantor.', 'Warna dalam terlihat tegas.'], ['Gala dan malam penghargaan.', 'Ikuti aturan busana undangan.'], ['Kondangan siang atau malam.', 'Motif sedang tidak terlalu ramai.'], ['Ulang tahun dan perayaan.', 'Tambahkan satu aksen warna.']], [[neu[3], neu[3], neu[1]], [neu[1], neu[1], neu[1]], [best[1], neu[2], neu[1]], [best[3], neu[0], neu[1]]]) +
      box('Sebelum berangkat', list(['Cek dress code di undangan', 'Setrika dan coba pakaian sehari sebelumnya', 'Bawa lapisan untuk ruangan dingin'], 'ok')));

    page('Liburan 4 Musim', 'Liburan 4 Musim', 'Contoh skenario; cek prakiraan cuaca kota tujuan',
      grid(4, D.TRAVEL.map(function (t, i) {
        const col = [best[i], neu[(i + 2) % 4], neu[1]];
        return box(t[0], '<p class="hint">Contoh ' + t[1] + '</p><div class="fig">' + W.outfit(t[2], t[3], 'sneaker', col.map(function (c) { return c[1]; })) + '</div>' + list(t[4], 'ok') + '<p><b>Lapisan:</b> ' + t[5] + '</p>' + swatch(col, true));
      })) +
      box('Tips bepergian', list(['Pakai lapisan yang mudah dilepas', 'Gunakan sepatu yang sudah nyaman', 'Pakai jaket paling tebal di pesawat agar koper ringan', 'Pilih satu palet agar mudah dipadukan'], 'num')));

    page('Kesan Profesional', 'Kesan Profesional', 'Cara tampil di ruangan dan di kamera',
      grid(3, [['Wawancara', neu[0], 'Rapi dengan kerah terbuka; hindari motif ramai.'], ['Rapat video', best[1], 'Warna polos yang kontras dengan latar.'], ['Presentasi', neu[3], 'Warna dalam dan pakaian yang leluasa bergerak.']].map(function (r) { return box(r[0], img(portrait({ drape: r[1][1] }), r[1][0]) + '<p>' + r[2] + '</p>'); })) +
      box('Setup kamera', list(['Cahaya lembut dari depan sekitar 45°', 'Kamera sejajar mata', 'Latar polos dan rapi', 'Kepala dan bahu di tengah bingkai'], 'ok')) +
      grid(2, [box('Warna tegas', swatch(best.slice(0, 4), true), 'gold'), box('Warna lembut', swatch(neu, true))]));

    page('Lemari Kapsul', 'Lemari Kapsul', 'Lebih sedikit pakaian, lebih banyak kombinasi',
      box('16 item dasar', grid(4, g.capsule.map(function (c, i) {
        const colors = neu.concat(best.slice(0, 4));
        const col = /terang/i.test(c[0]) ? neu[0] : /gelap/i.test(c[0]) ? neu[1] : /jeans/i.test(c[0]) ? neu[3]
          : /sepatu|loafers|flat|heels|tas|ikat|jam/i.test(c[0]) ? neu[1] : colors[(i * 3) % colors.length];
        return '<div class="tile item">' + W.item(c[1], col[1]) + '<b>' + c[0] + '</b><span>' + col[0] + '</span></div>';
      }))) +
      box('Aturan padu padan', list(['Tiga bagian warna netral, satu bagian warna aksen', 'Pastikan tiap atasan cocok dengan minimal dua bawahan', 'Cek lemari dulu sebelum membeli'], 'num'), 'gold'));

    page('Detail & Finishing', 'Detail & Finishing', 'Hal kecil yang sering diperhatikan',
      grid(3, [['Kit harian', ['watch', 'sneaker', 'bag']], ['Kit kerja', ['watch', g.outfits.work[0][3], 'belt']], ['Kit malam', [g.outfits.event[0][3], 'bag', 'watch']]].map(function (k, i) {
        return box(k[0], k[1].map(function (kind) { return '<div class="tile item">' + W.item(kind, [neu[1], neu[2], best[i]][i][1]) + '</div>'; }).join(''));
      })) +
      grid(2, [box('Investasi', list(['Sepatu yang nyaman', 'Tas kerja', 'Jam atau aksesori klasik'], 'ok'), 'good'), box('Bisa hemat', list(['Aksesori musiman', 'Barang yang cepat berganti tren'], 'ok'))]));

    page('Parfum', 'Arah Parfum', x.scent[0],
      box('Piramida aroma', ['Top notes', 'Heart notes', 'Base notes'].map(function (n, i) { return '<h4>' + n + '</h4>' + grid(3, x.scent[i + 1].map(function (a) { return '<div class="tile"><b>' + a + '</b></div>'; })); }).join('')) +
      box('Pemakaian', grid(3, [['Harian', '2 semprotan'], ['Kantor', '1–2 semprotan'], ['Acara', '3 semprotan']].map(function (m) { return '<div class="tile"><b>' + m[0] + '</b><span>' + m[1] + '</span></div>'; }))) +
      box('Tips', list(['Semprot di titik nadi tanpa digosok', 'Coba dulu di kulit dan tunggu beberapa jam', 'Simpan di tempat sejuk, jauh dari matahari'], 'num')) +
      '<p class="hint">Arah aroma mengikuti kelompok kepribadian sebagai inspirasi, bukan dasar ilmiah.</p>');

    const shop = [[g.capsule[0][0], best[0]], [g.capsule[1][0], neu[0]], [g.capsule[3][0], best[1]], [g.capsule[5][0], neu[3]], [form.gender === 'pria' ? 'Chino' : 'Celana lurus', neu[2]], [g.capsule[11][0], neu[0]], [g.capsule[12][0], neu[1]], ['Tas kerja', neu[1]], ['Jam tangan', x.metals[0]], ['Kacamata ' + G.FRAMES[x.shape.best[0]].toLowerCase(), neu[1]]];
    page('Daftar Belanja', 'Daftar Belanja', 'Pakai yang sudah ada, beli bertahap',
      '<table><thead><tr><th>Item</th><th>Warna</th><th>Cari di</th></tr></thead><tbody>' + shop.map(function (s) {
        const q = encodeURIComponent(s[0] + ' ' + s[1][0] + ' ' + form.gender);
        return '<tr><td>' + s[0] + '</td><td><i class="dot" style="background:' + s[1][1] + '"></i>' + s[1][0] + '</td><td><a href="https://shopee.co.id/search?keyword=' + q + '" target="_blank" rel="noopener noreferrer">Shopee</a> · <a href="https://www.tokopedia.com/search?q=' + q + '" target="_blank" rel="noopener noreferrer">Tokopedia</a></td></tr>';
      }).join('') + '</tbody></table>' +
      box('Mulai dari sini', list(['Periksa lemari dan tandai yang sudah sesuai palet', 'Beli satu atasan warna terbaik lebih dulu', 'Cek ukuran, bahan, dan aturan retur'], 'num'), 'gold') +
      '<p class="hint">Tautan hanya membuka pencarian; produk, harga, dan stok tidak diperiksa.</p>');
    return P;
  }

  /* ---------- Tampilan ---------- */
  function fit() {
    const doc = $('doc');
    if (doc) doc.style.zoom = Math.min(1, (window.innerWidth - 16) / 794);
  }
  function renderReport() {
    const x = profile();
    const P = pages(x);
    app.className = 'report';
    app.innerHTML = '<div class="toolbar no-print"><button id="back" class="secondary">&larr; Ubah data</button><button id="print">Cetak / Simpan PDF</button><button id="save">Unduh file</button></div><div id="doc">' +
      P.map(function (p, i) {
        const n = ('0' + (i + 1)).slice(-2);
        return '<article class="sheet"><header><span class="brand">Style File</span><span>Bab ' + n + ' · ' + p.chapter + '</span><span class="pill">' + n + ' / ' + P.length + '</span></header>' +
          '<h2>' + p.title + '</h2><p class="sub">' + p.sub + '</p>' + p.body + '<footer>Saran gaya berdasarkan foto dan pilihan Anda. Bukan penilaian ahli.</footer></article>';
      }).join('') + '</div>';
    $('back').onclick = renderForm;
    $('save').onclick = function () {
      window.Download({ name: 'laporan-gaya ' + form.name, title: 'Laporan Gaya', styles: ['style.css', 'report.css'], mainClass: 'report' });
    };
    $('print').onclick = function () { window.print(); };
    fit();
    window.scrollTo(0, 0);
  }

  function select(id, label, options) {
    return '<label>' + label + '<select id="' + id + '">' + options.map(function (o) { return '<option value="' + o[0] + '"' + (form[id] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
  }
  function renderForm() {
    app.className = '';
    const p = personality();
    const ready = photo && !busy && profile();
    app.innerHTML = '<section class="hero"><p class="eyebrow">17 bab dalam satu berkas</p><h1>Laporan Gaya</h1><p>Warna, wajah, rambut, perawatan, kacamata, pakaian, dan daftar belanja.</p></section>' +
      '<section class="card"><b>Foto wajah</b>' + window.Camera.buttons + '<label>Atau pilih dari galeri<input id="file" type="file" accept="image/*"></label>' +
      '<p class="note">Foto lurus dari depan dengan cahaya alami. Diproses di perangkat ini, tidak diunggah dan tidak disimpan.</p>' +
      (status ? '<p role="status"><b>' + status + '</b></p>' : '') + (photo && face ? '<img class="preview" src="' + portrait() + '" alt="Foto Anda">' : '') + '</section>' +
      '<section class="card form"><label>Nama<input id="name" type="text" maxlength="40" value="' + esc(form.name) + '"></label>' +
      select('gender', 'Panduan untuk', [['pria', 'Pria'], ['wanita', 'Wanita']]) +
      select('skin', 'Jenis kulit', [['berminyak', 'Berminyak'], ['kering', 'Kering'], ['kombinasi', 'Kombinasi'], ['sensitif', 'Sensitif']]) +
      select('tone', 'Undertone', [['auto', 'Otomatis dari foto'], ['hangat', 'Hangat'], ['netral', 'Netral'], ['sejuk', 'Sejuk']]) +
      select('shape', 'Bentuk wajah', [['auto', 'Otomatis dari foto']].concat(Object.keys(G.SHAPES).map(function (k) { return [k, G.SHAPES[k].name]; }))) +
      '<p class="note">' + (p ? 'Hasil tes kepribadian ' + p.type + ' akan disertakan.' : 'Tes kepribadian belum diisi; <a href="index.html">isi dulu</a> bila ingin disertakan.') + '</p>' +
      '<div class="actions"><button id="make"' + (ready ? '' : ' disabled') + '>Buat laporan</button></div></section>';
    window.Camera.bind(open);
    $('file').onchange = function (e) { open(e.target.files[0]); };
    $('name').oninput = function (e) { form.name = e.target.value; };
    ['gender', 'skin', 'tone', 'shape'].forEach(function (id) { $(id).onchange = function (e) { form[id] = e.target.value; renderForm(); }; });
    $('make').onclick = function () { window.Gate(renderReport, renderForm); };
  }

  window.addEventListener('resize', fit);
  renderForm();
})();
