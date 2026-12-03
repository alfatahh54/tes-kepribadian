/* Materi tambahan untuk laporan lengkap. */
(function (root) {
  const GROUPS = {
    NT: { name: 'Analis', color: '#7c4dcc' },
    NF: { name: 'Diplomat', color: '#1f8a5f' },
    SJ: { name: 'Penjaga', color: '#2567c4' },
    SP: { name: 'Penjelajah', color: '#b5650a' }
  };
  function group(type) {
    return GROUPS[type[1] === 'N' ? 'N' + type[2] : 'S' + type[3]];
  }

  const LETTERS = {
    E: { desc: 'Energi Anda tumbuh lewat interaksi. Anda cenderung berpikir sambil berbicara dan cepat terlibat.', work: 'Cari peran dengan kolaborasi rutin.', other: 'Dengan rekan Introver: kirim bahan lebih dulu dan beri jeda untuk berpikir.' },
    I: { desc: 'Energi Anda pulih dalam ketenangan. Anda cenderung mengolah pikiran dulu sebelum berbicara.', work: 'Sediakan blok waktu fokus tanpa gangguan.', other: 'Dengan rekan Ekstrover: sampaikan pikiran Anda lebih awal, walau belum sempurna.' },
    S: { desc: 'Anda berpijak pada fakta, detail, dan pengalaman nyata.', work: 'Anda unggul saat tujuan dan contohnya konkret.', other: 'Dengan rekan Intuitif: dengarkan gambaran besarnya sebelum menanyakan detail.' },
    N: { desc: 'Anda menangkap pola, makna, dan kemungkinan di masa depan.', work: 'Anda unggul saat ada ruang untuk ide dan arah baru.', other: 'Dengan rekan Sensing: sertakan contoh, data, dan langkah konkret.' },
    T: { desc: 'Anda memutuskan dengan menimbang logika, konsistensi, dan sebab-akibat.', work: 'Gunakan kriteria objektif, lalu cek dampaknya pada orang.', other: 'Dengan rekan Feeling: akui upaya mereka sebelum memberi kritik.' },
    F: { desc: 'Anda memutuskan dengan menimbang nilai pribadi dan dampaknya pada orang.', work: 'Anda termotivasi bila pekerjaan terasa bermakna.', other: 'Dengan rekan Thinking: sampaikan alasan dan data, dan jangan anggap kritik sebagai serangan.' },
    J: { desc: 'Anda menyukai rencana, kepastian, dan tugas yang tuntas.', work: 'Susun jadwal, tetapi sisakan ruang untuk perubahan.', other: 'Dengan rekan Perceiving: sepakati tenggat, biarkan caranya fleksibel.' },
    P: { desc: 'Anda menyukai keluwesan, spontanitas, dan pilihan yang terbuka.', work: 'Pecah tugas besar menjadi tenggat kecil.', other: 'Dengan rekan Judging: beri kabar perkembangan sebelum diminta.' }
  };

  const MORE = {"E": ["Belajar lewat diskusi dan praktik bersama.", "Menguji pilihan dengan membicarakannya.", "Dalam rapat, beri orang lain giliran lebih dulu."], "I": ["Belajar lewat membaca dan refleksi mandiri.", "Menimbang sendiri sebelum menyampaikan.", "Sampaikan minimal satu pendapat di tiap rapat."], "S": ["Mulai dari contoh nyata lalu berlatih.", "Mengandalkan bukti dan pengalaman.", "Luangkan waktu membayangkan tiga skenario ke depan."], "N": ["Mulai dari konsep besar dan keterkaitannya.", "Melihat pola dan peluang.", "Periksa fakta dan detail sebelum menyimpulkan."], "T": ["Bertanya \"mengapa\" dan menguji logikanya.", "Memakai kriteria objektif.", "Tanyakan dampak keputusan pada orang yang terlibat."], "F": ["Lebih terlibat bila materi terasa bermakna.", "Menimbang nilai dan perasaan.", "Tulis kriteria objektif sebelum memutuskan."], "J": ["Belajar dengan jadwal dan target.", "Cenderung cepat menetapkan.", "Tunda sebentar untuk mencari satu opsi lain."], "P": ["Belajar dengan eksplorasi bebas.", "Menahan keputusan sambil mengumpulkan info.", "Tetapkan batas waktu untuk memutuskan."]};

  const FUNCTIONS = {
    Se: 'Peka pada situasi nyata saat ini dan sigap bertindak', Si: 'Mengandalkan ingatan, pengalaman, dan detail yang teruji',
    Ne: 'Menjelajahi banyak kemungkinan dan menghubungkan ide', Ni: 'Melihat pola mendalam dan arah jangka panjang',
    Te: 'Mengatur orang dan sumber daya demi hasil', Ti: 'Membangun kerangka logika yang presisi',
    Fe: 'Menjaga keharmonisan dan kebutuhan kelompok', Fi: 'Berpegang pada nilai pribadi dan keaslian'
  };
  // Urutan: dominan, pendukung, tersier, inferior.
  function stack(type) {
    const e = type[0] === 'E', s = type[1], t = type[2], judging = type[3] === 'J';
    const flip = { S: 'N', N: 'S', T: 'F', F: 'T' };
    // J mengekstrovertkan fungsi keputusan (T/F), P mengekstrovertkan fungsi persepsi (S/N).
    const extro = judging ? t : s;
    const intro = judging ? s : t;
    const dom = e ? extro : intro;
    const aux = e ? intro : extro;
    const d = e ? 'e' : 'i', o = e ? 'i' : 'e';
    return [dom + d, aux + o, flip[aux] + d, flip[dom] + o];
  }

  // [komunikasi, kepemimpinan, pemicu stres, cara pulih, jurusan, keterampilan]
  const RAW = {
    ISTJ: ['Lugas, faktual, dan runtut.', 'Memimpin lewat konsistensi dan contoh.', 'Aturan berubah mendadak tanpa alasan.', 'Rutinitas tenang dan menuntaskan daftar tugas.', 'Akuntansi, Teknik Industri, Hukum, Administrasi Publik', 'Excel lanjutan, audit, manajemen risiko'],
    ISFJ: ['Lembut, penuh perhatian, dan konkret.', 'Memimpin dengan melayani tim.', 'Konflik dan usaha yang tidak dihargai.', 'Waktu tenang bersama orang terdekat.', 'Keperawatan, Pendidikan, Gizi, Ilmu Perpustakaan', 'Komunikasi asertif, administrasi, pelayanan'],
    INFJ: ['Reflektif, bermakna, dan empatik.', 'Memimpin lewat visi dan pendampingan.', 'Konflik nilai dan terlalu banyak tuntutan sosial.', 'Menyendiri, menulis, dan berada di alam.', 'Psikologi, Sastra, Komunikasi, Pendidikan', 'Mendengarkan aktif, menulis, riset kualitatif'],
    INTJ: ['Ringkas, strategis, dan langsung ke inti.', 'Memimpin lewat strategi dan standar tinggi.', 'Ketidakefisienan dan keputusan tanpa logika.', 'Waktu sendiri untuk menyusun ulang rencana.', 'Ilmu Komputer, Teknik, Ekonomi, Matematika', 'Pemikiran sistem, analisis data, negosiasi'],
    ISTP: ['Singkat, praktis, dan tenang.', 'Memimpin saat krisis dengan aksi nyata.', 'Pengawasan berlebihan dan rapat panjang.', 'Aktivitas fisik atau mengutak-atik sesuatu.', 'Teknik Mesin, Teknik Elektro, Teknologi Informasi, Penerbangan', 'Pemecahan masalah, otomasi, sertifikasi teknis'],
    ISFP: ['Hangat, tidak memaksa, dan jujur.', 'Memimpin dengan teladan yang luwes.', 'Tekanan keras dan nilai yang dilanggar.', 'Berkarya, musik, dan suasana yang indah.', 'Desain, Seni, Tata Boga, Fisioterapi', 'Portofolio, perangkat desain, komunikasi klien'],
    INFP: ['Tulus, imajinatif, dan hati-hati.', 'Memimpin lewat nilai dan kepercayaan.', 'Kritik tajam dan pekerjaan tanpa makna.', 'Waktu pribadi untuk membaca atau berkarya.', 'Sastra, Psikologi, Desain Komunikasi Visual, Sosiologi', 'Menulis, storytelling, manajemen waktu'],
    INTP: ['Presisi, konseptual, dan penuh pertanyaan.', 'Memimpin lewat keahlian dan gagasan.', 'Tuntutan emosional dan aturan yang tidak logis.', 'Eksplorasi minat tanpa tenggat.', 'Ilmu Komputer, Matematika, Fisika, Filsafat', 'Pemrograman, statistik, menjelaskan dengan sederhana'],
    ESTP: ['Energik, to the point, dan persuasif.', 'Memimpin dari depan dengan keberanian.', 'Kebosanan dan teori berkepanjangan.', 'Olahraga dan tantangan baru.', 'Bisnis, Manajemen, Ilmu Keolahragaan, Teknik Sipil', 'Negosiasi, perencanaan keuangan, manajemen risiko'],
    ESFP: ['Ceria, ekspresif, dan akrab.', 'Memimpin dengan membangun semangat.', 'Isolasi dan suasana kaku.', 'Berkumpul, bergerak, dan bersenang-senang.', 'Komunikasi, Pariwisata, Perhotelan, Seni Pertunjukan', 'Public speaking, pembuatan konten, perencanaan acara'],
    ENFP: ['Antusias, bercerita, dan terbuka.', 'Memimpin lewat inspirasi.', 'Rutinitas dan pembatasan ide.', 'Obrolan bermakna dan proyek baru.', 'Komunikasi, Pemasaran, Psikologi, Jurnalistik', 'Fokus dan prioritas, pemasaran digital, fasilitasi'],
    ENTP: ['Cepat, jenaka, dan suka menguji ide.', 'Memimpin lewat inovasi dan debat terbuka.', 'Birokrasi dan pekerjaan berulang.', 'Diskusi ide dan eksperimen.', 'Bisnis, Hukum, Teknik, Komunikasi', 'Eksekusi proyek, presentasi, validasi produk'],
    ESTJ: ['Tegas, jelas, dan berorientasi tindakan.', 'Memimpin dengan struktur dan akuntabilitas.', 'Kekacauan dan komitmen yang dilanggar.', 'Olahraga terjadwal dan menata ulang prioritas.', 'Manajemen, Akuntansi, Hukum, Teknik Industri', 'Manajemen proyek, delegasi, empati dalam umpan balik'],
    ESFJ: ['Ramah, suportif, dan memperhatikan perasaan.', 'Memimpin dengan merangkul semua orang.', 'Penolakan dan ketegangan dalam tim.', 'Berbagi cerita dengan orang yang dipercaya.', 'Pendidikan, Keperawatan, Manajemen SDM, Perhotelan', 'Mediasi, pengelolaan relasi, menetapkan batasan'],
    ENFJ: ['Persuasif, hangat, dan terarah.', 'Memimpin dengan membimbing dan memotivasi.', 'Disharmoni dan merasa gagal membantu.', 'Waktu untuk diri sendiri dan refleksi.', 'Psikologi, Pendidikan, Hubungan Masyarakat, Manajemen SDM', 'Coaching, public speaking, pengambilan keputusan objektif'],
    ENTJ: ['Percaya diri, strategis, dan langsung.', 'Memimpin dengan visi dan keputusan cepat.', 'Kelambanan dan hilangnya kendali.', 'Jeda terencana dan aktivitas fisik.', 'Manajemen, Ekonomi, Hukum, Teknik', 'Kepemimpinan, analisis keuangan, mendengarkan aktif']
  };

  const DETAIL = {};
  Object.keys(RAW).forEach(function (k) {
    const r = RAW[k];
    DETAIL[k] = { communication: r[0], leadership: r[1], stress: r[2], recovery: r[3], majors: r[4].split(', '), skills: r[5].split(', ') };
  });

  function strength(pct) {
    const p = Math.max(pct, 100 - pct);
    return p <= 55 ? 'Seimbang' : p <= 65 ? 'Ringan' : p <= 80 ? 'Jelas' : 'Sangat kuat';
  }

  const api = { group: group, LETTERS: LETTERS, MORE: MORE, FUNCTIONS: FUNCTIONS, stack: stack, DETAIL: DETAIL, strength: strength };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Insights = api;
})(this);
