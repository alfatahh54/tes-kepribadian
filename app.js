/* Antarmuka: beranda -> pertanyaan (satu per layar) -> laporan bertab. */
(function () {
  const D = window.DATA;
  const I = window.Insights;
  const app = document.getElementById('app');
  const KEY = 'tes-kepribadian-v1';
  const N = D.QUESTIONS.length;
  const OPTIONS = [[-2, 'Sangat tidak setuju'], [-1, 'Tidak setuju'], [0, 'Netral'], [1, 'Setuju'], [2, 'Sangat setuju']];
  const TABS = [['ringkasan', 'Ringkasan'], ['kepribadian', 'Kepribadian'], ['kerja', 'Gaya kerja'], ['karier', 'Karier'], ['rencana', 'Rencana aksi'], ['tipe', '16 Tipe']];

  let state = load();
  let tab = 'ringkasan';
  let timer = null;

  function fresh() {
    return { name: '', answers: D.QUESTIONS.map(function () { return null; }), index: 0, view: 'home', date: null, picks: [], done: [] };
  }
  function load() {
    const base = fresh();
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.answers && s.answers.length === N) {
        Object.keys(base).forEach(function (k) { if (s[k] !== undefined) base[k] = s[k]; });
      }
    } catch (e) { /* penyimpanan tidak tersedia atau rusak */ }
    return base;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ }
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  function each(selector, fn) { Array.prototype.forEach.call(document.querySelectorAll(selector), fn); }
  function list(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }
  function chips(items) {
    return '<div class="chips">' + items.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>';
  }
  function card(title, body, cls) {
    return '<section class="card ' + (cls || '') + '"><h3>' + title + '</h3>' + body + '</section>';
  }
  function answered() {
    return state.answers.filter(function (a) { return a !== null; }).length;
  }
  function go(view) {
    clearTimeout(timer);
    timer = null;
    state.view = view;
    save();
    render();
    window.scrollTo(0, 0);
  }
  function reset() {
    if (answered() && !window.confirm('Hapus semua jawaban dan mulai dari awal?')) return;
    state = fresh();
    tab = 'ringkasan';
    go('home');
  }
  function accent(color) {
    document.documentElement.style.setProperty('--accent', color || '#5b4bd6');
  }

  /* ---------- Beranda ---------- */
  function renderHome() {
    const n = answered();
    app.innerHTML =
      '<section class="hero"><p class="eyebrow">Kenali diri, rancang karier</p><h1>Tes Kepribadian &amp; Karier</h1>' +
      '<p>' + N + ' pernyataan, sekitar 7 menit. Temukan satu dari 16 tipe beserta laporan karier lengkapnya.</p></section>' +
      '<div class="grid four">' + D.DIMENSIONS.map(function (d) {
        return '<div class="card mini"><b>' + d.a + ' / ' + d.b + '</b><span>' + d.title + '</span></div>';
      }).join('') + '</div>' +
      '<section class="card"><label for="name">Nama Anda (untuk laporan)</label>' +
      '<input id="name" type="text" maxlength="60" value="' + esc(state.name) + '" placeholder="Tulis nama di sini">' +
      '<div class="actions"><button id="start">' + (n === N ? 'Lihat laporan' : n ? 'Lanjutkan (' + n + '/' + N + ')' : 'Mulai tes') + '</button>' +
      (n ? '<button id="reset" class="secondary">Ulang dari awal</button>' : '') + '</div>' +
      '<p class="note">Jawab apa adanya. Tidak ada jawaban benar atau salah. Data hanya disimpan di browser ini.</p></section>';
    $('name').oninput = function (e) { state.name = e.target.value; save(); };
    $('start').onclick = function () { if (n === N) finish(); else go('test'); };
    if (n) $('reset').onclick = reset;
  }

  /* ---------- Pertanyaan ---------- */
  function renderTest() {
    const i = state.index;
    const q = D.QUESTIONS[i];
    const pct = Math.round(answered() / N * 100);
    app.innerHTML =
      '<div class="progress-head"><span>Pernyataan ' + (i + 1) + ' dari ' + N + '</span><span>' + pct + '% selesai</span></div>' +
      '<div class="track"><i style="width:' + pct + '%"></i></div>' +
      '<section class="card question slide"><h2>' + esc(q.text) + '</h2><div class="options">' +
      OPTIONS.map(function (o, k) {
        const on = state.answers[i] === o[0];
        return '<button class="option' + (on ? ' on' : '') + '" data-v="' + o[0] + '" aria-pressed="' + on + '"><kbd>' + (k + 1) + '</kbd>' + o[1] + '</button>';
      }).join('') + '</div></section>' +
      '<div class="actions between"><button id="back" class="secondary">&larr; Kembali</button>' +
      '<button id="next"' + (state.answers[i] === null ? ' disabled' : '') + '>' + (i === N - 1 ? 'Lihat laporan' : 'Berikutnya &rarr;') + '</button></div>' +
      '<p class="note center">Tombol 1&ndash;5 untuk menjawab, panah kiri/kanan untuk berpindah.</p>';
    each('.option', function (b) { b.onclick = function () { answer(Number(b.getAttribute('data-v'))); }; });
    $('back').onclick = back;
    $('next').onclick = next;
  }
  function answer(v) {
    if (timer) return; // cegah klik ganda melompati pertanyaan
    state.answers[state.index] = v;
    save();
    each('.option', function (b) {
      const on = Number(b.getAttribute('data-v')) === v;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $('next').disabled = false;
    timer = setTimeout(function () { timer = null; next(); }, 280);
  }
  function back() {
    if (state.index === 0) return go('home');
    state.index--;
    go('test');
  }
  function next() {
    if (state.answers[state.index] === null) return;
    if (state.index < N - 1) { state.index++; return go('test'); }
    const missing = state.answers.indexOf(null);
    if (missing !== -1) { state.index = missing; return go('test'); }
    finish();
  }
  function finish() {
    if (!state.date) state.date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    tab = 'ringkasan';
    go('report');
  }

  document.onkeydown = function (e) {
    if (state.view !== 'test' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key >= '1' && e.key <= '5') answer(OPTIONS[Number(e.key) - 1][0]);
    else if (e.key === 'ArrowLeft') back();
    else if (e.key === 'ArrowRight' && !timer) next();
  };

  /* ---------- Laporan ---------- */
  function radar(r) {
    // Delapan kutub; panjang jari-jari = persentase kutub.
    const poles = [];
    r.dims.forEach(function (x, k) { poles[k] = [x.dim.a, x.pctA]; poles[k + 4] = [x.dim.b, x.pctB]; });
    function pt(k, radius) {
      const a = Math.PI * 2 * k / 8 - Math.PI / 2;
      return (150 + Math.cos(a) * radius).toFixed(1) + ',' + (150 + Math.sin(a) * radius).toFixed(1);
    }
    const rings = [25, 50, 75, 100].map(function (p) {
      return '<polygon class="ring" points="' + poles.map(function (_, k) { return pt(k, p * 1.1); }).join(' ') + '"/>';
    }).join('');
    const labels = poles.map(function (p, k) {
      const xy = pt(k, 130).split(',');
      return '<text x="' + xy[0] + '" y="' + xy[1] + '">' + p[0] + ' ' + p[1] + '</text>';
    }).join('');
    return '<svg class="radar" viewBox="0 0 300 300" role="img" aria-label="Grafik radar delapan preferensi">' + rings +
      '<polygon class="shape" points="' + poles.map(function (p, k) { return pt(k, p[1] * 1.1); }).join(' ') + '"/>' + labels + '</svg>';
  }

  function bars(r) {
    return r.dims.map(function (x) {
      const aWins = x.letter === x.dim.a;
      const pct = aWins ? x.pctA : x.pctB;
      return '<div class="dim"><div class="dim-head"><strong>' + x.dim.title + '</strong><span class="chip">' + I.strength(x.pctA) + '</span></div>' +
        '<div class="ends"><span>' + x.dim.aName + ' ' + x.pctA + '%</span><span>' + x.pctB + '% ' + x.dim.bName + '</span></div>' +
        '<div class="bar' + (aWins ? '' : ' right') + '"><i style="width:' + pct + '%"></i></div>' +
        (x.tie ? '<p class="note">Seimbang 50:50. Huruf ' + x.letter + ' dipakai sebagai pilihan bawaan.</p>' : '') + '</div>';
    }).join('');
  }

  function styleCard(type) {
    const C = window.ColorStyle;
    const x = C.loadResult();
    const s = C.STYLES[I.group(type).name];
    const intro = '<p><b>' + s.style + '.</b> ' + s.items + '</p>';
    if (!x) return card('Gaya Anda', intro + '<p class="no-print"><a href="warna.html">Cek warna dari foto untuk melengkapi palet &rarr;</a></p>', 'long');
    return card('Gaya &amp; warna Anda', intro + '<p>Undertone ' + x.tone.name + ', kulit ' + x.depth.name + '. Aksesori: ' + x.tone.metal + '.</p>' +
      C.outfits(x.tone).map(function (o) {
        return '<h4>' + o.title + '</h4><div class="swatches">' + o.colors.map(function (c) {
          return '<div class="swatch"><i style="background:' + c[1] + '"></i><span>' + c[0] + '</span></div>';
        }).join('') + '</div>';
      }).join('') + '<p class="note">Warna berasal dari analisis foto, gaya dari tipe kepribadian. Keduanya saran, bukan aturan.</p>' +
      '<p class="no-print"><a href="warna.html">Ulangi cek warna</a></p>', 'long');
  }

  function panels(r) {
    const type = r.type;
    const t = D.TYPES[type];
    const d = I.DETAIL[type];
    const alts = window.Scoring.alternatives(r);
    const roles = ['Dominan', 'Pendukung', 'Tersier', 'Inferior'];
    const p = {};

    p.ringkasan =
      '<div class="grid two">' + card('Peta preferensi', radar(r)) + card('Skor per dimensi', bars(r)) + '</div>' +
      (alts.length ? card('Hasil yang berdekatan', '<p>Ada selisih tipis, jadi baca juga:</p>' + chips(alts.map(function (a) { return a + ' · ' + D.TYPES[a].name; }))) : '') +
      '<div class="grid two">' + card('Kekuatan utama', list(t.strengths), 'good') + card('Perlu diwaspadai', list(t.weaknesses), 'warnbox') + '</div>' + styleCard(type);

    p.kepribadian =
      card('Gambaran diri', '<p>' + t.summary + '</p>') +
      '<div class="grid two">' + r.dims.map(function (x) {
        const name = x.letter === x.dim.a ? x.dim.aName : x.dim.bName;
        return card(x.letter + ' · ' + name, '<p>' + I.LETTERS[x.letter].desc + '</p>');
      }).join('') + '</div>' +
      card('Fungsi kognitif', '<p class="note">Menurut teori tipe, empat cara berpikir ini dipakai dengan urutan berikut.</p><ol>' +
        I.stack(type).map(function (f, k) { return '<li><b>' + roles[k] + ' (' + f + ')</b>: ' + I.FUNCTIONS[f] + '.</li>'; }).join('') + '</ol>');

    function perLetter(k) { return list(r.dims.map(function (x) { return I.MORE[x.letter][k]; })); }
    p.kepribadian += '<div class="grid two">' + card('Gaya belajar', perLetter(0)) + card('Cara mengambil keputusan', perLetter(1)) + '</div>' +
      card('Latihan pengembangan diri', perLetter(2));

    p.kerja =
      '<div class="grid two">' + card('Komunikasi', '<p>' + d.communication + '</p>') + card('Kepemimpinan', '<p>' + d.leadership + '</p>') +
      card('Pemicu stres', '<p>' + d.stress + '</p>', 'warnbox') + card('Cara memulihkan diri', '<p>' + d.recovery + '</p>', 'good') + '</div>' +
      card('Lingkungan kerja ideal', '<p>' + t.env + '</p>' + list(r.dims.map(function (x) { return I.LETTERS[x.letter].work; }))) +
      card('Bekerja dengan tipe yang berbeda', list(r.dims.map(function (x) { return I.LETTERS[x.letter].other; })));

    p.karier =
      card('Karier yang disarankan', '<p class="note no-print">Pilih yang menarik minat Anda. Pilihan akan masuk ke rencana aksi.</p><div class="careers">' +
        t.c.map(function (c, k) {
          const on = state.picks.indexOf(c[0]) !== -1;
          return '<button class="career' + (on ? ' on' : '') + '" data-k="' + k + '" aria-pressed="' + on + '"><b>' + c[0] + '</b><span>' + c[1] + '</span><em>' + (on ? '★ Dipilih' : '☆ Pilih') + '</em></button>';
        }).join('') + '</div>') +
      card('Rincian tiap karier', '<p class="note no-print">Klik nama karier untuk membuka rinciannya.</p>' + t.c.map(function (c) {
        const x = window.CAREERS[c[0]];
        return '<details><summary>' + c[0] + '</summary><p><b>Tugas harian:</b> ' + x[0] + '.</p><p><b>Keterampilan:</b> ' + x[1] + '.</p><p><b>Langkah awal:</b> ' + x[2] + '.</p></details>';
      }).join(''), 'long') +
      '<div class="grid two">' + card('Jurusan atau bidang studi relevan', chips(d.majors)) + card('Keterampilan yang layak diasah', chips(d.skills)) + '</div>' +
      card('Cara menilai sebuah lowongan', list([
        'Apakah tugas hariannya memakai kekuatan Anda: ' + t.strengths.join(', ').toLowerCase() + '?',
        'Apakah suasananya sesuai: ' + t.env.toLowerCase(),
        'Seberapa sering Anda akan menghadapi pemicu stres ini: ' + d.stress.toLowerCase()
      ]));

    const picks = state.picks.length ? state.picks : t.c.slice(0, 3).map(function (c) { return c[0]; });
    const steps = [
      ['30 hari pertama: eksplorasi', 'Pelajari tugas harian dan syarat untuk ' + picks.join(', ') + '.'],
      ['30 hari pertama: eksplorasi', 'Wawancarai minimal dua orang yang bekerja di bidang tersebut.'],
      ['Hari 31–60: mengasah', 'Mulai belajar: ' + d.skills[0] + '.'],
      ['Hari 31–60: mengasah', 'Latih satu hal yang perlu diwaspadai: ' + t.weaknesses[0].toLowerCase() + '.'],
      ['Hari 61–90: mencoba', 'Kerjakan satu proyek kecil, magang, atau kerja sukarela di bidang pilihan.'],
      ['Hari 61–90: mencoba', 'Evaluasi: pekerjaan mana yang memberi energi, mana yang menguras?']
    ];
    p.rencana =
      card('Rencana aksi 90 hari', (state.picks.length ? '' : '<p class="note">Belum ada karier yang dipilih, jadi dipakai tiga teratas.</p>') +
        steps.map(function (s, k) {
          const on = state.done.indexOf(k) !== -1;
          return (k % 2 === 0 ? '<h4>' + s[0] + '</h4>' : '') +
            '<label class="check"><input type="checkbox" data-k="' + k + '"' + (on ? ' checked' : '') + '><span>' + esc(s[1]) + '</span></label>';
        }).join('')) +
      card('Pertanyaan refleksi', list(['Kapan terakhir kali Anda lupa waktu saat bekerja?', 'Bagian mana dari laporan ini yang tidak terasa seperti Anda?', 'Nilai apa yang tidak mau Anda korbankan dalam pekerjaan?']));

    p.tipe =
      card('Jelajahi 16 tipe', '<div class="types">' + Object.keys(D.TYPES).map(function (k) {
        return '<button class="typebtn' + (k === type ? ' on' : '') + '" data-t="' + k + '" style="--c:' + I.group(k).color + '"><b>' + k + '</b><span>' + D.TYPES[k].name + '</span></button>';
      }).join('') + '</div><div id="peek" aria-live="polite"></div>');
    return p;
  }

  function renderReport() {
    const r = window.Scoring.score(state.answers, D);
    const t = D.TYPES[r.type];
    const g = I.group(r.type);
    accent(g.color);
    const p = panels(r);
    app.innerHTML =
      '<section class="hero result"><p class="eyebrow">Laporan Kepribadian &amp; Karier · Kelompok ' + g.name + '</p>' +
      '<p class="type">' + r.type + '</p><h1>' + t.name + '</h1><p>' + t.summary + '</p>' +
      '<p class="meta">' + (state.name.trim() ? esc(state.name.trim()) + ' · ' : '') + esc(state.date || '-') + '</p></section>' +
      '<p class="center no-print"><a class="fullreport" href="laporan-mbti.html">Buka laporan lengkap 22 halaman &rarr;</a></p>' +
      '<nav class="tabs no-print" role="tablist">' + TABS.map(function (x) {
        return '<button role="tab" data-tab="' + x[0] + '" aria-selected="' + (x[0] === tab) + '">' + x[1] + '</button>';
      }).join('') + '</nav>' +
      TABS.map(function (x) {
        return '<div class="panel' + (x[0] === tab ? ' active' : '') + (x[0] === 'tipe' ? ' no-print' : '') + '" role="tabpanel" data-panel="' + x[0] + '"><h2 class="print-only">' + x[1] + '</h2>' + p[x[0]] + '</div>';
      }).join('') +
      '<p class="note">Ini tes tidak resmi yang terinspirasi dari tipologi MBTI, bukan instrumen MBTI&reg; resmi, dan belum diuji validitasnya. Gunakan sebagai bahan refleksi, bukan dasar tunggal keputusan karier atau seleksi karyawan.</p>' +
      '<div class="actions no-print"><button id="print">Cetak / Simpan PDF</button><button id="again" class="secondary">Tes ulang</button></div>';

    each('[data-tab]', function (b) {
      b.onclick = function () {
        tab = b.getAttribute('data-tab');
        each('[data-tab]', function (x) { x.setAttribute('aria-selected', String(x === b)); });
        each('.panel', function (x) { x.classList.toggle('active', x.getAttribute('data-panel') === tab); });
      };
    });
    each('.career', function (b) {
      b.onclick = function () {
        const name = t.c[Number(b.getAttribute('data-k'))][0];
        const at = state.picks.indexOf(name);
        if (at === -1) state.picks.push(name); else state.picks.splice(at, 1);
        state.done = [];
        save();
        const y = window.scrollY;
        app.classList.add('still'); // render ulang tanpa memutar animasi lagi
        renderReport();
        window.scrollTo(0, y);
      };
    });
    each('.check input', function (c) {
      c.onchange = function () {
        const k = Number(c.getAttribute('data-k'));
        state.done = state.done.filter(function (x) { return x !== k; });
        if (c.checked) state.done.push(k);
        save();
      };
    });
    each('.typebtn', function (b) {
      b.onclick = function () {
        const k = b.getAttribute('data-t');
        const x = D.TYPES[k];
        $('peek').innerHTML = '<h4>' + k + ' · ' + x.name + '</h4><p>' + x.summary + '</p>' + chips(x.c.map(function (c) { return c[0]; }));
      };
    });
    // Semua rincian ikut tercetak, termasuk saat mencetak lewat Ctrl+P.
    window.onbeforeprint = function () { each('details', function (x) { x.open = true; }); };
    $('print').onclick = function () { window.print(); };
    $('again').onclick = reset;
  }

  function render() {
    app.classList.remove('still');
    accent();
    if (state.view === 'test') renderTest();
    else if (state.view === 'report' && answered() === N) renderReport();
    else renderHome();
  }

  render();
})();
