/* Laporan Kepribadian 22 halaman, disusun dari hasil tes di browser ini. */
(function () {
  const D = window.DATA, I = window.Insights, M = window.MbtiData, A = window.MbtiArt;
  const app = document.getElementById('app');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem('tes-kepribadian-v1'));
      return { name: s.name || '', date: s.date || '', result: window.Scoring.score(s.answers, D) };
    } catch (e) { return null; }
  }

  // Materi dari modul lain memakai sapaan "Anda"; laporan ini memakai "kamu".
  function casual(s) {
    return s.replace(/(^|[.:?]\s+)Anda\b/g, '$1Kamu').replace(/\bAnda\b/g, 'kamu');
  }

  /* ---------- Blok tampilan ---------- */
  function sec(title, intro, body, iconName) {
    return '<section class="sec">' + (iconName ? A.icon(iconName) : '') + '<div><h3>' + title + '</h3>' + (intro ? '<p>' + intro + '</p>' : '') + (body || '') + '</div></section>';
  }
  function tiles(items, icons, n) {
    return '<div class="tiles t' + (n || items.length) + '">' + items.map(function (t, i) { return '<div class="tile">' + A.icon(icons[i % icons.length]) + '<span>' + t + '</span></div>'; }).join('') + '</div>';
  }
  function steps(items) { return '<ol class="steps">' + items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>'; }
  function flow(items) { return '<div class="flow">' + items.map(function (t, i) { return '<div><b>' + (i + 1) + '</b><span>' + t + '</span></div>'; }).join('') + '</div>'; }
  function checks(items, one) { return '<ul class="checks' + (one ? ' one' : '') + '">' + items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'; }
  function two(a, b) { return '<div class="two">' + a + b + '</div>'; }
  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* ---------- Matriks kecocokan ---------- */
  function relation(me, other) {
    const score = (me[1] === other[1] ? 2 : 0) + (me[2] === other[2] ? 2 : 0) + (me[3] === other[3] ? 1 : 0);
    return score >= 4 ? 'alami' : score >= 2 ? 'seimbang' : 'tumbuh';
  }
  // Sebutkan perbedaan yang ada (paling banyak dua) agar catatan tiap tipe tidak sama.
  function note(me, other) {
    const tips = [];
    if (me[1] !== other[1]) tips.push(other[1] === 'S' ? 'mulai dari fakta' : 'beri ruang untuk ide besar');
    if (me[2] !== other[2]) tips.push(other[2] === 'T' ? 'sampaikan alasan dengan lugas' : 'akui perasaan dulu');
    if (me[3] !== other[3]) tips.push(other[3] === 'J' ? 'sepakati tenggat' : 'biarkan caranya lentur');
    if (me[0] !== other[0] && tips.length < 2) tips.push(other[0] === 'E' ? 'sediakan waktu mengobrol' : 'beri waktu untuk berpikir');
    return tips.length ? tips.slice(0, 2).join(', ') : 'sangat mirip, saling ingatkan titik buta';
  }

  /* ---------- 22 halaman ---------- */
  function build(data) {
    const r = data.result, type = r.type, t = D.TYPES[type], d = I.DETAIL[type];
    const letters = {};
    Object.keys(I.LETTERS).forEach(function (k) {
      const x = I.LETTERS[k];
      letters[k] = { desc: casual(x.desc), work: casual(x.work), other: casual(x.other) };
    });
    const E = M.L[type[0]], S = M.L[type[1]], T = M.L[type[2]], J = M.L[type[3]];
    const gkey = type[1] === 'N' ? 'N' + type[2] : 'S' + type[3];
    const G = M.GROUPS[gkey], group = I.group(type);
    const name = data.name.trim() || 'Kamu';
    const pages = [];
    function page(title, prop, intro, body, duo) { pages.push({ title: title, prop: prop, intro: intro, body: body, duo: duo }); }

    const bars = r.dims.map(function (x) {
      const left = x.letter === x.dim.a, win = left ? x.pctA : x.pctB;
      const names = { E: 'Extraversion', I: 'Introversion', S: 'Sensing', N: 'Intuition', T: 'Thinking', F: 'Feeling', J: 'Judging', P: 'Perceiving' };
      return '<div class="barrow"><span class="' + (left ? 'win' : '') + '">' + names[x.dim.a] + '<b>' + x.pctA + '%</b></span><div class="bar' + (left ? '' : ' right') + '"><i style="width:' + win + '%"></i></div><span class="' + (left ? '' : 'win') + '">' + names[x.dim.b] + '<b>' + x.pctB + '%</b></span></div>';
    }).join('');

    page(esc(name) + '<br>' + type, 'book', '<b class="lead">Laporan Kepribadianmu</b>Laporan ini membantumu melihat cara kamu bekerja, berhubungan, memutuskan, dan bertumbuh. Isinya bahan refleksi, bukan diagnosis.',
      sec('Kekuatan Utama', t.summary, tiles(t.strengths, ['target', 'bulb', 'star']), 'star') +
      sec('Kamu dalam 4 Dimensi', 'Dari jawaban tesmu' + (data.date ? ' pada ' + esc(data.date) : '') + '.', bars) +
      sec('Di Dalam Laporanmu', '', tiles(['Cara pikiranmu', 'Emosi dan stres', 'Komunikasi', 'Hubungan dan keluarga', 'Karier dan memimpin', 'Rencana 30 hari'], ['bulb', 'heart', 'chat', 'people', 'target', 'calendar'], 6)));

    page('Teori di Balik<br>Laporan Ini', 'friends', 'Laporan ini memakai kerangka 16 tipe yang berakar dari pemikiran Carl Jung. Tujuannya membantu mengenali pola, bukan memberi label.',
      sec('Dari Mana Asalnya', 'Carl Jung menulis tentang perbedaan cara orang mengarahkan energi dan mengambil keputusan.', tiles(['Jung menerbitkan <i>Psychological Types</i> pada 1921', 'Gagasannya kemudian disusun menjadi empat pasang preferensi', 'Setiap orang memakai kedua sisi, satu sisi biasanya lebih nyaman'], ['book', 'scale', 'people'])) +
      sec('Empat Pasang Preferensi', '', tiles(['<b>E atau I</b><br>dari mana kamu mengisi energi', '<b>S atau N</b><br>informasi apa yang pertama kamu perhatikan', '<b>T atau F</b><br>apa yang paling kamu timbang', '<b>J atau P</b><br>bagaimana kamu mengatur waktu'], ['bolt', 'search', 'heart', 'calendar'], 4)) +
      sec('Cara Membaca Bar', 'Panjang bar menunjukkan seberapa condong jawabanmu, bukan ukuran kemampuan.', tiles(['Bar panjang: kecenderungan terlihat jelas', 'Bar mendekati tengah: cukup seimbang', 'Kedua sisi tetap bisa dilatih'], ['target', 'scale', 'leaf'])) +
      sec('Keterbatasannya', 'Tes ini buatan sendiri, belum diuji validitas dan keandalannya, dan bukan instrumen MBTI&reg; resmi. Hasil bisa berubah bila diulang. Jangan dipakai untuk diagnosis atau seleksi karyawan.', ''), true);

    page('Sekilas<br>Tentang Kamu', 'hill', 'Gambaran cara kamu mengisi energi, menangkap informasi, memutuskan, dan mengatur waktu. <b class="lead">Tipe: ' + type + ' · ' + t.name + '</b>',
      sec('Inti Tipe ' + type, t.summary, tiles(t.strengths, ['leaf', 'bulb', 'people'])) +
      sec('Empat Huruf ' + type, '', tiles(r.dims.map(function (x) { return '<b class="big">' + x.letter + '</b>' + letters[x.letter].desc; }), ['bolt', 'search', 'scale', 'calendar'], 4)) +
      sec('Titik Tengah yang Dibutuhkan', 'Saat satu pola terlalu dominan, kamu bisa melewatkan hal yang menentukan hasil.', tiles([J.loosen, S.share, T.grow], ['leaf', 'target', 'chat'])) +
      sec('Cara Membaca', 'Pakai halaman berikutnya sebagai cermin, bukan kotak. Ambil yang terasa tepat dan uji dalam keseharian.', '', 'eye'));

    page('Cara Pikiranmu<br>Bekerja', 'board', 'Dari informasi yang kamu tangkap sampai keputusan yang kamu jalankan.',
      two(sec('Caramu Menangkap Informasi', S.attend, steps(S.attendSteps), 'search'), sec('Caramu Membaca Pola', S.pattern, steps(S.patternSteps), 'target')) +
      two(sec('Caramu Memutuskan', T.decide, steps(T.decideSteps), 'scale'), sec('Cara Kamu Bekerja', J.work, steps(J.workSteps), 'calendar')) +
      sec('Urutan Fungsi Kognitif', 'Menurut teori tipe, empat cara berpikir ini dipakai dengan urutan berikut.', flow(I.stack(type).map(function (f) { return '<b>' + f + '</b><br>' + I.FUNCTIONS[f]; })), 'bulb'));

    page('Kekuatan dan<br>Titik Buta', 'board', 'Kekuatan yang sama bisa menjadi titik buta bila dipakai berlebihan.',
      sec('Kekuatan', t.summary, tiles(t.strengths.concat([T.comm[0]]), ['star', 'bulb', 'target', 'chat'], 4), 'leaf') +
      sec('Titik Buta', 'Perhatikan saat pola ini muncul.', tiles(t.weaknesses.concat(J.risk.slice(0, 2)), ['warn', 'eye', 'clock', 'scale'], 4), 'eye') +
      sec('Kondisi Terbaikmu', t.env, tiles(r.dims.slice(0, 3).map(function (x) { return letters[x.letter].work; }), ['people', 'target', 'leaf']), 'star') +
      sec('Latihan Menyeimbangkan', 'Kebiasaan kecil yang menjaga kekuatanmu tetap sehat.', tiles([J.loosen, T.grow, E.boundary[0], S.patternSteps[2]], ['clock', 'chat', 'calendar', 'bulb'], 4), 'check'), true);

    page('Emosi, Stres,<br>dan Pemulihan', 'moon', 'Mengenali tanda stres sejak awal membantumu pulih sebelum benar-benar menutup diri.',
      sec('Tanda Stres', 'Saat energi dan kendali menipis, ini yang bisa muncul.', tiles(E.drain.slice(0, 2).concat([J.risk[1]]), ['chat', 'warn', 'bolt']), 'warn') +
      sec('Pemicu Umum', d.stress, tiles(t.weaknesses.concat([J.risk[2], T.friction[1]]), ['eye', 'clock', 'people', 'bolt'], 4), 'bolt') +
      sec('Tangga Pemulihan', d.recovery, flow(['Tenangkan tubuh: minum, tarik napas, jeda', E.rest[0], E.rest[1], 'Ceritakan pada satu orang tepercaya']), 'leaf') +
      sec('Meminta Bantuan', 'Sampaikan singkat apa yang kamu butuhkan.', checks(['“Aku butuh waktu sebentar, nanti kita bicara.”', '“Aku butuh didengar dulu, belum perlu solusi.”', '“Bisa bantu aku pada bagian ini saja?”'], true), 'chat') +
      '<p class="note">Bila stres berat atau berlangsung lama, hubungi psikolog atau tenaga kesehatan.</p>');

    page('Energi, Istirahat,<br>dan Ritme Harian', 'book', 'Kamu ' + E.about + '.',
      two(sec('Sumber Energimu', '', tiles(E.sources, ['book', 'leaf', 'people'], 1)), sec('Tanda Energi Menipis', '', tiles(E.drain, ['warn', 'bulb', 'chat', 'clock'], 2))) +
      two(sec('Ritme Harian yang Pas', 'Beberapa jangkar sederhana.', steps(J.rhythm)), sec('Istirahat yang Mengisi', '', checks(E.rest, true))) +
      sec('Jaga Dasarnya', 'Energi juga bergantung pada hal yang sederhana.', tiles(['Tidur dengan jam yang teratur', 'Bergerak setiap hari', 'Makan dan minum cukup', 'Jeda dari layar'], ['clock', 'bolt', 'leaf', 'eye'], 4)));

    page('Cara<br>Berkomunikasi', 'table', d.communication + ' Pesanmu paling sampai bila disertai kata yang jelas.',
      sec('Kekuatan Komunikasimu', E.speak, tiles(T.comm, ['heart', 'chat', 'target']), 'chat') +
      sec('Pola Pesan yang Membantu', '', flow(['Mulai dari maksud utama dalam satu kalimat', 'Beri satu contoh konkret', 'Cek pemahaman lawan bicara', 'Tutup dengan langkah berikutnya']), 'target') +
      sec('Titik Gesekan', 'Salah paham sering muncul dari kebiasaan ini.', tiles(T.friction, ['chat', 'bolt', 'heart', 'warn'], 4), 'warn') +
      sec('Dengan Gaya yang Berbeda', '', checks(r.dims.map(function (x) { return letters[x.letter].other; }), true), 'people') +
      sec('Kalimat untuk Memperbaiki', '', checks([T.repair, 'Bagian mana yang membuatmu kecewa?', 'Boleh kita bahas lagi setelah tenang?', 'Terima kasih sudah mau mendengarkan.']), 'check'), true);

    page('Konflik dan<br>Perubahan', 'table', 'Keduanya lebih ringan bila dibicarakan lebih awal.',
      sec('Caramu Merespons Konflik', T.decide, tiles(T.conflict, ['chat', 'heart', 'clock']), 'chat') +
      sec('Saat Rencana Berubah', 'Gabungan cara melihat dan mengaturmu.', tiles(S.change.concat(J.change).slice(0, 4), ['bulb', 'target', 'clock', 'people'], 4), 'calendar') +
      sec('Langkah Meredakan Ketegangan', '', flow(['Beri nama perasaanmu dengan jujur', 'Pilih satu isu untuk dibahas', 'Dengarkan sudut pandang lawan bicara', 'Sepakati satu langkah kecil']), 'leaf') +
      sec('Kebiasaan Sehat Saat Berbeda Pendapat', '', checks(['Bahas masalah selagi masih kecil', 'Pisahkan kritik dari harga diri', 'Ambil jeda saat emosi tinggi', 'Kembali bicara pada waktu yang dijanjikan']), 'check'), true);

    page('Hubungan<br>Romantis', 'heart', 'Entah sedang sendiri, mendekati seseorang, atau sudah menikah, kedekatan tumbuh saat kebutuhan diucapkan.',
      sec('Yang Kamu Butuhkan', '', tiles(G.need, ['heart', 'leaf', 'target']), 'heart') +
      sec('Caramu Menunjukkan Sayang', '', tiles(T.care.concat([S.parent[0]]), ['chat', 'star', 'home']), 'star') +
      sec('Di Setiap Tahap', '', tiles(['Sendiri: kenali nilai yang tidak bisa ditawar', 'Mulai dekat: perhatikan konsistensi, bukan janji besar', 'Berpacaran: bicarakan harapan dengan jelas', 'Menikah: bagi peran dengan adil dan tinjau berkala'], ['eye', 'search', 'chat', 'home'], 4), 'calendar') +
      sec('Saat Ada Konflik', '', flow(['Tanyakan: ingin didengar atau dibantu?', 'Sebut masalah spesifik tanpa mengungkit lama', 'Ambil jeda dengan waktu kembali yang jelas', 'Rangkum kesepakatan']), 'scale') +
      sec('Kebiasaan yang Menjaga', '', checks(['Ucapkan apresiasi langsung', 'Sampaikan kebutuhan sebelum menumpuk', 'Sisihkan waktu berdua', J.loosen]), 'check'), true);

    const all = Object.keys(D.TYPES);
    const kinds = { alami: 'Alur Alami', seimbang: 'Potensi Seimbang', tumbuh: 'Tantangan Bertumbuh' };
    page('Matriks<br>Kecocokan', 'friends', 'Ini bukan ramalan atau peringkat, hanya peta sederhana: seberapa banyak cara pandang kalian yang mirip.',
      '<div class="matrix">' + all.map(function (k) { return '<div class="m ' + (k === type ? 'me' : relation(type, k)) + '">' + k + (k === type ? '<small>KAMU</small>' : '') + '</div>'; }).join('') + '</div>' +
      '<div class="three">' + Object.keys(kinds).map(function (key) {
        const list = all.filter(function (k) { return k !== type && relation(type, k) === key; });
        return '<div class="col ' + key + '"><h3>' + kinds[key] + '</h3>' + list.map(function (k) { return '<p><b>' + k + '</b> ' + note(type, k) + '</p>'; }).join('') + '</div>';
      }).join('') + '</div>' +
      sec('Membangun Kerja Sama', 'Hubungan baik bisa terjadi antartipe apa pun.', steps(['Tentukan tujuan percakapan sejak awal', 'Tanyakan kebutuhan struktur dan ruang masing-masing', 'Gunakan contoh konkret saat harapan berbeda', 'Jadwalkan obrolan singkat setelah keputusan penting']), 'people'), true);

    page('Pernikahan, Mertua,<br>dan Keluarga Besar', 'home', 'Hubungan terasa lebih aman saat harapan dan batasan dibicarakan dengan jelas. Lewati bagian yang tidak sesuai keadaanmu.',
      sec('Dalam Pernikahan', 'Nilai yang sering kamu bawa: ' + G.value + '.', tiles(T.care.concat([G.need[1]]), ['heart', 'chat', 'home']), 'home') +
      sec('Dengan Mertua dan Ipar', '', tiles([S.parent[0], E.family[1], E.boundary[1], 'Tidak menanggung semua harapan sendirian'], ['star', 'people', 'clock', 'leaf'], 4), 'people') +
      sec('Saat Ada Gesekan Keluarga', 'Jadilah satu tim dengan pasangan sebelum bicara dengan keluarga besar.', flow(['Bicarakan dulu berdua', 'Pisahkan fakta dari perasaan', 'Sampaikan batas dengan hangat', 'Tentukan siapa yang menyampaikan']), 'scale') +
      sec('Kebiasaan yang Menjaga', '', checks(['Jadwalkan waktu berdua secara rutin', 'Sepakati batas kunjungan', 'Ucapkan terima kasih pada pasangan', 'Rayakan tradisi kecil kalian sendiri']), 'check'), true);

    page('Keluarga dan<br>Orang Tua', 'home', 'Sebagai anak, saudara, atau bagian keluarga besar, kepedulianmu terasa saat disertai kata yang hangat.',
      sec('Peranmu di Keluarga', '', tiles(E.family, ['people', 'chat', 'leaf']), 'people') +
      sec('Bersama Orang Tua', '', tiles([T.care[0], 'Memberi kabar secara rutin', 'Mendengarkan cerita mereka', 'Menjelaskan pilihan hidup dengan tenang'], ['heart', 'chat', 'clock', 'bulb'], 4), 'heart') +
      sec('Pola Lama yang Bisa Diubah', '', tiles(T.friction.slice(0, 2).concat(J.risk.slice(0, 2)), ['warn', 'bolt', 'clock', 'eye'], 4), 'warn') +
      sec('Kebiasaan yang Menghangatkan', '', checks(['Jadwalkan telepon rutin', 'Tanyakan perasaan sebelum memberi saran', 'Bagi tugas keluarga dengan saudara', 'Akui saat kamu butuh waktu sendiri']), 'check'), true);

    page('Kamu sebagai<br>Orang Tua', 'moon', 'Jika sudah atau kelak menjadi orang tua, kehangatanmu makin sehat saat kamu juga merawat diri.',
      sec('Gaya Mengasuhmu', '', tiles(S.parent.concat(J.parent), ['star', 'bulb', 'home', 'leaf'], 4), 'leaf') +
      sec('Kekuatanmu', t.summary, tiles(t.strengths, ['heart', 'target', 'star']), 'star') +
      sec('Yang Perlu Diwaspadai', '', tiles(G.parentRisk, ['target', 'heart', 'warn', 'scale'], 4), 'warn') +
      sec('Kebiasaan yang Menguatkan', '', checks(['Buat tiga aturan rumah yang sederhana', 'Bagi tugas mengasuh', 'Sisihkan waktu istirahat', 'Ambil jeda sebelum menegur', 'Dengarkan sampai selesai', 'Minta maaf bila keliru']), 'check'), true);

    page('Pertemanan dan<br>Kehidupan Sosial', 'friends', 'Pertemanan terasa bermakna saat kedekatan dijaga dengan konsisten.',
      sec('Gaya Berteman', '', tiles(E.social, ['chat', 'people', 'heart']), 'people') +
      two(sec('Energi Sosialmu', 'Kamu ' + E.about + '.', checks(E.sources, true), 'bolt'), sec('Batasan yang Sehat', 'Agar tetap hangat tanpa kehabisan tenaga.', checks(E.boundary, true), 'scale')) +
      sec('Yang Kamu Bawa untuk Teman', '', tiles(T.comm, ['star', 'heart', 'bulb']), 'star') +
      sec('Cara Menjaga Kedekatan', '', checks(['Kirim kabar singkat secara rutin', 'Tepati janji bertemu', 'Ingat momen penting teman', 'Dengarkan sampai cerita selesai']), 'check'), true);

    page('Karier dan<br>Pekerjaan', 'laptop', 'Bekerja, berwirausaha, atau masih mencari arah, kamu berkembang di tempat yang menghargai ' + G.value + '.',
      two(sec('Masalah yang Berarti', '', checks(G.problem, true), 'target'), sec('Lingkungan Kerja', t.env, checks(r.dims.slice(0, 2).map(function (x) { return letters[x.letter].work; }), true), 'people')) +
      sec('Karier yang Disarankan', '', '<table>' + t.c.map(function (c) { return '<tr><td><b>' + c[0] + '</b></td><td>' + c[1] + '</td></tr>'; }).join('') + '</table>', 'star') +
      two(sec('Langkah Sesuai Keadaanmu', '', checks(['Bekerja: ambil satu tugas yang memakai kekuatanmu', 'Punya usaha: tulis langkah satu proses utama', 'Mencari kerja: utamakan peran dengan harapan jelas', 'Masih belajar: coba magang atau proyek kecil'], true), 'calendar'), sec('Keterampilan yang Diasah', '', checks(d.skills, true), 'book')));

    page('Bekerja Bersama<br>Orang Lain', 'table', 'Kerja sama terasa paling baik saat kontribusimu jelas dan pembagian tugasnya adil.',
      two(sec('Kontribusimu di Tim', '', checks(G.team, true), 'people'), sec('Yang Kamu Butuhkan', '', checks(G.wants, true), 'heart')) +
      sec('Pola Gesekan', '', tiles(T.friction, ['chat', 'bolt', 'eye', 'warn'], 4), 'bolt') +
      sec('Dengan Rekan yang Berbeda', '', checks(r.dims.map(function (x) { return letters[x.letter].other; }), true), 'scale') +
      sec('Kebiasaan Tim', '', checks(['Tulis keputusan rapat dalam tiga poin', 'Tentukan siapa melakukan apa', 'Biarkan orang lain menuntaskan tugasnya', 'Tindak lanjuti di akhir minggu']), 'check'), true);

    page('Kepemimpinan<br>dan Pengaruh', 'board', d.leadership + ' Pengaruhmu menguat saat arah dijelaskan.',
      two(sec('Gaya Pengaruhmu', E.lead, checks(t.strengths, true), 'star'), sec('Cara Menetapkan Arah', '', steps(['Jelaskan masalah dan tujuannya', 'Minta masukan tim', 'Tetapkan peran dan tenggat', 'Tinjau kemajuan secara rutin']), 'target')) +
      sec('Risiko Kepemimpinan', '', tiles(t.weaknesses.concat([T.friction[2], J.risk[3]]), ['warn', 'chat', 'eye', 'clock'], 4), 'warn') +
      sec('Memberi Umpan Balik', T.grow, flow(['Sebut perilaku yang spesifik', 'Jelaskan dampaknya', 'Dengarkan penjelasan', 'Sepakati langkah berikutnya']), 'chat') +
      sec('Latihan Memimpin', '', checks(['Pilih satu prioritas tim per bulan', 'Akui kontribusi tiap anggota', 'Tulis rencana dalam satu halaman', 'Delegasikan satu tugas penuh']), 'check'), true);

    page('Uang dan<br>Keputusan', 'coins', 'Rencana keuangan yang baik tetap memberi ruang untuk menikmati hidup.',
      sec('Cara Kamu Memandang Uang', 'Kecenderungan yang bisa kamu cek sendiri.', tiles(S.money.concat([J.money[0]]), ['target', 'bulb', 'scale', 'calendar'], 4), 'scale') +
      sec('Cara Kamu Mengambil Keputusan', T.decide, steps(T.decideSteps), 'search') +
      sec('Yang Perlu Diwaspadai', '', tiles(J.risk, ['clock', 'warn', 'bolt', 'eye'], 4), 'warn') +
      sec('Langkah Memutuskan dengan Tenang', '', flow(['Tulis tujuan keuangan yang jelas', J.money[1], 'Diskusikan keputusan besar dengan orang dekat', 'Sisihkan dana untuk hal yang kamu nikmati']), 'check') +
      '<p class="note">Ini bahan refleksi, bukan nasihat keuangan.</p>');

    page('Belajar dan<br>Bertumbuh', 'laptop', 'Sebagai pelajar atau orang yang terus belajar di tempat kerja, cocokkan cara belajar dengan caramu menangkap informasi.',
      sec('Cara Kamu Belajar', S.attend, tiles(S.learn, ['book', 'bulb', 'target']), 'bulb') +
      sec('Metode yang Efektif', '', tiles(S.method, ['book', 'search', 'people', 'calendar'], 4), 'book') +
      sec('Risiko Fokus', '', tiles(J.risk.slice(0, 2).concat(t.weaknesses), ['clock', 'search', 'warn', 'eye'], 4), 'warn') +
      sec('Sistem Belajar', 'Sistem sederhana lebih mudah dipertahankan.', steps(J.study), 'calendar') +
      sec('Jurusan atau Bidang yang Relevan', '', checks(d.majors), 'target'), true);

    page('Bertumbuh Tanpa<br>Kehilangan Diri', 'hill', 'Bertumbuh bukan berarti mengubah siapa dirimu, melainkan menambah pilihan respons.',
      two(sec('Yang Tetap Dijaga', 'Kualitas yang menjadi kekuatanmu.', checks(t.strengths.concat([T.comm[0]]), true), 'leaf'), sec('Perluas Pilihan', 'Satu langkah kecil setiap kali.', steps([J.loosen, T.grow, S.patternSteps[2], E.boundary[2]]), 'target')) +
      two(sec('Yang Bisa Dilepas', 'Hal yang menguras energi tanpa memberi arti.', steps(J.risk), 'warn'), sec('Kompas Pribadi', 'Apakah pilihan ini sejalan dengan nilaimu, cukup jelas untuk dijalankan, dan menyisakan ruang bagi dirimu?', '<p class="quote">Pilih yang bermakna, lalu tuntaskan dengan sabar.</p>', 'eye')) +
      sec('Pertanyaan Refleksi', '', checks(['Kapan terakhir kali aku merasa menjadi diriku sendiri?', 'Bagian mana dari laporan ini yang tidak cocok?', 'Kebiasaan apa yang ingin kucoba bulan ini?', 'Siapa yang bisa memberiku umpan balik jujur?'], true), 'chat'));

    const weeks = [
      ['Minggu 1: Amati', ['Catat satu situasi yang menguras energimu', 'Perhatikan tanda stres pertama', 'Tulis kebutuhan di baliknya', 'Amati apa yang memulihkanmu']],
      ['Minggu 2: Latih', [J.loosen, T.grow, 'Minta bantuan untuk satu tugas', E.boundary[0]]],
      ['Minggu 3: Perluas', ['Sampaikan satu kebutuhan sebelum kelelahan', S.patternSteps[3], 'Minta umpan balik dari satu orang', 'Lakukan satu percakapan yang tertunda']],
      ['Minggu 4: Gabungkan', ['Pilih dua kebiasaan yang paling membantu', 'Tinjau beban kerjamu', 'Sesuaikan yang terlalu kaku atau longgar', 'Rayakan kemajuan sekecil apa pun']]
    ];
    page('Rencana<br>30 Hari', 'calendar', 'Amati pola, coba satu perubahan kecil, perluas, lalu nilai hasilnya. Pilih langkah yang realistis.',
      '<div class="two">' + weeks.slice(0, 2).map(function (w) { return sec(w[0], '', steps(w[1])); }).join('') + '</div>' +
      '<div class="two">' + weeks.slice(2).map(function (w) { return sec(w[0], '', steps(w[1])); }).join('') + '</div>' +
      sec('Tinjauan 30 Hari', 'Tujuannya bukan memberi nilai pada diri, melainkan menemukan kebiasaan yang layak diteruskan.', '<ul class="boxes"><li>Aku lebih cepat menyadari tanda stres</li><li>Aku lebih mudah meminta kejelasan atau bantuan</li><li>Aku menyampaikan perasaan lebih awal</li><li>Aku sudah memilih satu kebiasaan untuk bulan depan</li></ul>', 'check'), true);

    return pages.map(function (p, i) {
      return '<article class="page' + (i === 0 ? ' cover' : '') + '" style="--c:' + group.color + '"><header><b>Peta Diri</b><span>Kenali dirimu.<br>Jadi versi terbaikmu.</span></header>' +
        '<div class="top"><div><h2>' + p.title + '</h2><p>' + p.intro + '</p></div>' + A.scene(p.prop, group.color, p.duo) + '</div>' +
        '<div class="body">' + p.body + '</div><footer><span><b>Peta Diri</b> · Laporan Kepribadian · ' + type + '</span><span>' + (i + 1) + ' / ' + pages.length + '</span></footer></article>';
    }).join('') + '';
  }

  function fit() {
    const doc = document.getElementById('doc');
    if (doc) doc.style.zoom = Math.min(1, (window.innerWidth - 16) / 794);
  }
  const data = load();
  if (!data) {
    app.innerHTML = '<section class="empty"><h1>Laporan belum tersedia</h1><p>Selesaikan 40 pernyataan tes kepribadian lebih dulu.</p><p><a href="index.html">Mulai tes &rarr;</a></p></section>';
    return;
  }
  function show() {
    app.innerHTML = '<div class="toolbar no-print"><a href="index.html">&larr; Kembali ke hasil</a><button id="print">Cetak / Simpan PDF</button><button id="save">Unduh file</button></div><div id="doc">' + build(data) +
      '<p class="legal">Terinspirasi teori tipe Jung. Tidak berafiliasi dengan pemilik merek MBTI&reg; atau Myers-Briggs&reg;.</p></div>';
    document.getElementById('print').onclick = function () { window.print(); };
    document.getElementById('save').onclick = function () {
      window.Download({ name: 'laporan-' + data.result.type + ' ' + data.name, title: 'Laporan Kepribadian ' + data.result.type, styles: ['mbti.css'] });
    };
    window.addEventListener('resize', fit);
    fit();
  }
  window.Gate(show, function () { location.href = 'index.html'; });
})();
