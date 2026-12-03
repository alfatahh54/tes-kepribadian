/* Data tes: pertanyaan, dimensi, dan profil 16 tipe. */
(function (root) {
  const DIMENSIONS = [
    { key: 'EI', a: 'E', b: 'I', aName: 'Ekstrover', bName: 'Introver', title: 'Sumber energi' },
    { key: 'SN', a: 'S', b: 'N', aName: 'Sensing', bName: 'Intuition', title: 'Cara menyerap informasi' },
    { key: 'TF', a: 'T', b: 'F', aName: 'Thinking', bName: 'Feeling', title: 'Cara mengambil keputusan' },
    { key: 'JP', a: 'J', b: 'P', aName: 'Judging', bName: 'Perceiving', title: 'Gaya menjalani hidup' }
  ];

  // [pernyataan, kutub yang didukung bila "setuju"]
  const RAW = {
    EI: [
      ['Saya merasa bersemangat setelah menghabiskan waktu bersama banyak orang.', 'E'],
      ['Saya butuh waktu sendiri untuk memulihkan tenaga setelah acara ramai.', 'I'],
      ['Saya mudah memulai percakapan dengan orang yang baru dikenal.', 'E'],
      ['Saya lebih suka memikirkan sesuatu matang-matang sebelum mengucapkannya.', 'I'],
      ['Saya sering berpikir sambil berbicara.', 'E'],
      ['Saya lebih nyaman mengobrol berdua daripada dalam kelompok besar.', 'I'],
      ['Saya senang menjadi pusat perhatian dalam suatu kegiatan.', 'E'],
      ['Saya lebih produktif saat bekerja sendiri di tempat yang tenang.', 'I'],
      ['Akhir pekan ideal saya diisi dengan bertemu teman atau menghadiri acara.', 'E'],
      ['Orang perlu waktu cukup lama untuk benar-benar mengenal saya.', 'I']
    ],
    SN: [
      ['Saya lebih percaya pada fakta dan pengalaman nyata daripada firasat.', 'S'],
      ['Saya sering membayangkan berbagai kemungkinan di masa depan.', 'N'],
      ['Saya teliti memperhatikan detail yang sering dilewatkan orang.', 'S'],
      ['Saya tertarik pada makna tersembunyi dan pola di balik suatu kejadian.', 'N'],
      ['Saya lebih suka petunjuk yang konkret dan langkah demi langkah.', 'S'],
      ['Saya senang membahas ide atau teori yang abstrak.', 'N'],
      ['Saya lebih suka memakai cara yang sudah terbukti berhasil.', 'S'],
      ['Saya cepat bosan dengan rutinitas dan ingin mencoba pendekatan baru.', 'N'],
      ['Saya lebih fokus pada apa yang terjadi sekarang daripada apa yang mungkin terjadi.', 'S'],
      ['Saya biasanya melihat gambaran besar sebelum rinciannya.', 'N']
    ],
    TF: [
      ['Saat mengambil keputusan, logika lebih penting bagi saya daripada perasaan.', 'T'],
      ['Saya mempertimbangkan dampak keputusan terhadap perasaan orang lain.', 'F'],
      ['Saya lebih memilih jujur apa adanya meskipun terdengar kurang enak.', 'T'],
      ['Menjaga keharmonisan dalam kelompok sangat penting bagi saya.', 'F'],
      ['Saya senang menganalisis kelemahan dalam sebuah argumen.', 'T'],
      ['Saya mudah ikut merasakan apa yang dirasakan orang lain.', 'F'],
      ['Aturan sebaiknya diterapkan sama untuk semua orang tanpa pengecualian.', 'T'],
      ['Saya mengambil keputusan berdasarkan nilai pribadi yang saya yakini.', 'F'],
      ['Saat teman bercerita masalah, saya langsung menawarkan solusi.', 'T'],
      ['Saya terbiasa memberi pujian dan dukungan kepada orang di sekitar saya.', 'F']
    ],
    JP: [
      ['Saya suka membuat rencana dan jadwal sebelum mengerjakan sesuatu.', 'J'],
      ['Saya lebih suka membiarkan pilihan tetap terbuka daripada segera memutuskan.', 'P'],
      ['Saya menyelesaikan tugas jauh sebelum tenggat waktu.', 'J'],
      ['Saya sering bekerja paling baik saat mendekati tenggat waktu.', 'P'],
      ['Meja dan barang-barang saya biasanya tertata rapi.', 'J'],
      ['Saya menikmati perubahan rencana yang mendadak.', 'P'],
      ['Saya merasa lega setelah sebuah keputusan ditetapkan.', 'J'],
      ['Saya sering mengerjakan beberapa hal sekaligus sesuai suasana hati.', 'P'],
      ['Daftar tugas membantu saya menjalani hari.', 'J'],
      ['Saat bepergian, saya lebih suka spontan daripada mengikuti agenda.', 'P']
    ]
  };

  // Selang-seling antar dimensi agar pola jawaban tidak mudah ditebak.
  const QUESTIONS = [];
  for (let i = 0; i < 10; i++) {
    DIMENSIONS.forEach(function (d) {
      QUESTIONS.push({ dim: d.key, text: RAW[d.key][i][0], pole: RAW[d.key][i][1] });
    });
  }

  // c: [karier, alasan]
  const TYPES = {
    ISTJ: { name: 'Sang Pengatur', summary: 'Teliti, bertanggung jawab, dan dapat diandalkan. Menyukai fakta, aturan yang jelas, dan hasil yang terukur.',
      strengths: ['Disiplin dan konsisten', 'Teliti terhadap detail', 'Menepati komitmen'],
      weaknesses: ['Bisa kaku terhadap perubahan', 'Cenderung kurang mengekspresikan apresiasi'],
      env: 'Terstruktur, stabil, dengan peran dan tanggung jawab yang jelas.',
      c: [['Akuntan / Auditor', 'Membutuhkan ketelitian dan kepatuhan pada standar'], ['Analis Data', 'Bekerja dengan fakta dan angka secara sistematis'], ['Manajer Operasional', 'Menjaga proses berjalan tertib'], ['Quality Assurance', 'Memeriksa detail secara konsisten'], ['Aparatur Sipil / Administrasi Publik', 'Prosedur jelas dan stabil']] },
    ISFJ: { name: 'Sang Pelindung', summary: 'Hangat, telaten, dan setia. Senang membantu secara nyata dan memperhatikan kebutuhan orang lain.',
      strengths: ['Peduli dan sabar', 'Ingatan baik terhadap detail', 'Pekerja keras'],
      weaknesses: ['Sulit menolak permintaan', 'Sering memendam kebutuhan sendiri'],
      env: 'Suportif, tenang, dan menghargai kerja sama.',
      c: [['Perawat', 'Memadukan kepedulian dan ketelitian'], ['Guru Sekolah Dasar', 'Membimbing dengan sabar'], ['Staf HR / Personalia', 'Memperhatikan kebutuhan karyawan'], ['Pustakawan / Arsiparis', 'Rapi dan melayani'], ['Customer Success', 'Membantu pelanggan secara konsisten']] },
    INFJ: { name: 'Sang Pembimbing', summary: 'Visioner, idealis, dan peka. Mencari makna dan ingin memberi dampak positif bagi orang lain.',
      strengths: ['Empati mendalam', 'Berwawasan jauh ke depan', 'Berprinsip'],
      weaknesses: ['Perfeksionis', 'Rentan kelelahan emosional'],
      env: 'Bermakna, memberi ruang refleksi, selaras dengan nilai pribadi.',
      c: [['Psikolog / Konselor', 'Memahami orang secara mendalam'], ['Penulis', 'Menyalurkan gagasan dan makna'], ['UX Researcher', 'Menggali kebutuhan pengguna'], ['Pengembang Pelatihan (L&D)', 'Membantu orang bertumbuh'], ['Manajer Program Sosial', 'Dampak nyata dan visi jangka panjang']] },
    INTJ: { name: 'Sang Perancang', summary: 'Strategis, mandiri, dan berorientasi pada perbaikan. Senang merancang sistem jangka panjang.',
      strengths: ['Berpikir strategis', 'Mandiri', 'Standar tinggi'],
      weaknesses: ['Bisa terlihat dingin atau terlalu kritis', 'Kurang sabar pada ketidakefisienan'],
      env: 'Otonomi tinggi, menantang secara intelektual, berbasis kompetensi.',
      c: [['Software Architect', 'Merancang sistem kompleks'], ['Data Scientist', 'Analisis mendalam untuk keputusan'], ['Konsultan Strategi', 'Memecahkan masalah jangka panjang'], ['Peneliti / Ilmuwan', 'Eksplorasi teori secara mandiri'], ['Analis Investasi', 'Pemodelan dan proyeksi']] },
    ISTP: { name: 'Sang Pengrajin', summary: 'Praktis, tenang, dan cekatan. Senang membongkar cara kerja sesuatu dan memecahkan masalah langsung.',
      strengths: ['Tenang dalam krisis', 'Terampil secara teknis', 'Adaptif'],
      weaknesses: ['Mudah bosan', 'Enggan berkomitmen jangka panjang'],
      env: 'Fleksibel, praktik langsung, minim birokrasi.',
      c: [['Teknisi / Insinyur Mesin', 'Pemecahan masalah praktis'], ['DevOps / Network Engineer', 'Mengatasi gangguan sistem'], ['Pilot', 'Keputusan cepat dan teknis'], ['Analis Forensik', 'Investigasi berbasis bukti'], ['Spesialis Keamanan Siber', 'Menganalisis celah secara langsung']] },
    ISFP: { name: 'Sang Seniman', summary: 'Lembut, kreatif, dan menikmati momen. Mengekspresikan nilai melalui karya dan tindakan.',
      strengths: ['Peka estetika', 'Luwes', 'Tulus'],
      weaknesses: ['Menghindari konflik', 'Kurang suka perencanaan jangka panjang'],
      env: 'Bebas berkreasi, ramah, tidak terlalu kompetitif.',
      c: [['Desainer Grafis', 'Menyalurkan kepekaan visual'], ['Fotografer / Videografer', 'Menangkap momen'], ['Chef / Pastry', 'Kreativitas yang praktis'], ['Fisioterapis', 'Membantu orang secara langsung'], ['Desainer Interior', 'Estetika dan kenyamanan']] },
    INFP: { name: 'Sang Idealis', summary: 'Reflektif, imajinatif, dan berpegang pada nilai. Ingin pekerjaan yang terasa autentik.',
      strengths: ['Kreatif', 'Empatik', 'Setia pada nilai'],
      weaknesses: ['Terlalu idealis', 'Sensitif terhadap kritik'],
      env: 'Fleksibel, bermakna, menghargai keunikan individu.',
      c: [['Content Writer / Copywriter', 'Mengolah kata dan cerita'], ['Konselor', 'Mendampingi dengan empati'], ['UI/UX Designer', 'Kreatif dan berpusat pada manusia'], ['Penerjemah / Editor', 'Kepekaan terhadap bahasa'], ['Pekerja Organisasi Nirlaba', 'Selaras dengan nilai']] },
    INTP: { name: 'Sang Pemikir', summary: 'Analitis, penuh rasa ingin tahu, dan logis. Senang memahami prinsip di balik segala hal.',
      strengths: ['Analisis tajam', 'Orisinal', 'Objektif'],
      weaknesses: ['Sering menunda penyelesaian', 'Penjelasan bisa terlalu rumit'],
      env: 'Bebas bereksplorasi, berfokus pada pemecahan masalah.',
      c: [['Programmer / Software Engineer', 'Logika dan pemecahan masalah'], ['Peneliti', 'Mendalami teori'], ['System Analyst', 'Memahami dan memodelkan sistem'], ['Ahli Matematika / Statistik', 'Abstraksi dan presisi'], ['Dosen', 'Mengembangkan pengetahuan']] },
    ESTP: { name: 'Sang Penggerak', summary: 'Energik, realistis, dan berani. Belajar sambil bertindak dan sigap membaca situasi.',
      strengths: ['Cepat bertindak', 'Persuasif', 'Realistis'],
      weaknesses: ['Impulsif', 'Kurang sabar pada teori'],
      env: 'Dinamis, banyak interaksi, hasil cepat terlihat.',
      c: [['Sales / Business Development', 'Negosiasi dan target nyata'], ['Wirausaha', 'Berani mengambil peluang'], ['Manajer Lapangan / Proyek', 'Sigap menangani situasi'], ['Petugas Tanggap Darurat', 'Keputusan cepat'], ['Pelatih Olahraga', 'Aktif dan interaktif']] },
    ESFP: { name: 'Sang Penghibur', summary: 'Ceria, spontan, dan ramah. Membawa energi positif dan menikmati kerja bersama orang.',
      strengths: ['Mudah bergaul', 'Antusias', 'Praktis'],
      weaknesses: ['Mudah teralihkan', 'Menghindari perencanaan'],
      env: 'Hidup, kolaboratif, bervariasi.',
      c: [['Event Organizer', 'Dinamis dan berpusat pada orang'], ['Public Relations', 'Membangun hubungan'], ['MC / Presenter', 'Nyaman tampil'], ['Pemandu Wisata', 'Interaksi dan pengalaman'], ['Content Creator', 'Ekspresif dan spontan']] },
    ENFP: { name: 'Sang Inspirator', summary: 'Antusias, kreatif, dan melihat potensi di mana-mana. Pandai memantik semangat orang lain.',
      strengths: ['Penuh ide', 'Komunikatif', 'Optimis'],
      weaknesses: ['Sulit fokus hingga tuntas', 'Mudah terbebani banyak minat'],
      env: 'Kreatif, kolaboratif, bebas dari rutinitas kaku.',
      c: [['Marketing / Brand Strategist', 'Ide dan komunikasi'], ['Jurnalis', 'Eksplorasi topik dan orang'], ['Trainer / Fasilitator', 'Menginspirasi peserta'], ['Product Manager', 'Menghubungkan ide dan orang'], ['Creative Director', 'Mengembangkan konsep']] },
    ENTP: { name: 'Sang Inovator', summary: 'Cerdik, suka berdebat, dan menyukai tantangan baru. Pandai menemukan peluang.',
      strengths: ['Inovatif', 'Cepat belajar', 'Argumentatif dan lincah'],
      weaknesses: ['Bosan pada pelaksanaan rutin', 'Debat bisa terasa konfrontatif'],
      env: 'Penuh tantangan, terbuka pada eksperimen.',
      c: [['Founder Startup', 'Menciptakan peluang baru'], ['Konsultan Bisnis', 'Masalah yang beragam'], ['Product Manager', 'Inovasi dan negosiasi'], ['Pengacara', 'Membangun argumen'], ['Creative Technologist', 'Eksperimen ide']] },
    ESTJ: { name: 'Sang Pemimpin Lapangan', summary: 'Tegas, terorganisir, dan berorientasi hasil. Senang menata orang dan proses.',
      strengths: ['Kepemimpinan jelas', 'Efisien', 'Bertanggung jawab'],
      weaknesses: ['Bisa terlalu mendominasi', 'Kurang fleksibel'],
      env: 'Terorganisir, hierarki jelas, target terukur.',
      c: [['Manajer Proyek', 'Mengatur orang dan jadwal'], ['Manajer Keuangan', 'Keputusan logis dan terukur'], ['Supervisor Produksi', 'Menjaga standar'], ['Perwira Militer / Polisi', 'Struktur dan ketegasan'], ['Manajer Cabang', 'Mengelola operasional']] },
    ESFJ: { name: 'Sang Perangkul', summary: 'Ramah, kooperatif, dan peduli. Pandai menciptakan suasana yang harmonis.',
      strengths: ['Hangat', 'Terorganisir', 'Kerja sama kuat'],
      weaknesses: ['Terlalu mencari persetujuan', 'Sensitif terhadap konflik'],
      env: 'Kolaboratif, apresiatif, banyak interaksi.',
      c: [['HR / People Partner', 'Menjaga hubungan kerja'], ['Guru', 'Membimbing secara terstruktur'], ['Tenaga Kesehatan', 'Melayani dengan peduli'], ['Account Manager', 'Merawat relasi klien'], ['Hospitality / Perhotelan', 'Pelayanan hangat']] },
    ENFJ: { name: 'Sang Mentor', summary: 'Karismatik, empatik, dan pandai mengarahkan. Termotivasi membantu orang bertumbuh.',
      strengths: ['Komunikator andal', 'Memotivasi tim', 'Peka'],
      weaknesses: ['Terlalu memikirkan orang lain', 'Sulit menerima penolakan'],
      env: 'Berorientasi pada manusia dan tujuan bersama.',
      c: [['Manajer Pengembangan SDM', 'Menumbuhkan talenta'], ['Coach / Konselor Karier', 'Mendampingi orang'], ['Public Relations Manager', 'Komunikasi strategis'], ['Pendidik / Dosen', 'Menginspirasi'], ['Community Manager', 'Menggerakkan komunitas']] },
    ENTJ: { name: 'Sang Komandan', summary: 'Percaya diri, strategis, dan tegas. Senang memimpin perubahan menuju tujuan besar.',
      strengths: ['Visioner', 'Tegas', 'Efisien mengelola sumber daya'],
      weaknesses: ['Bisa terkesan keras', 'Kurang sabar'],
      env: 'Kompetitif, menantang, memberi peluang memimpin.',
      c: [['Direktur / Eksekutif', 'Memimpin arah organisasi'], ['Konsultan Manajemen', 'Strategi dan efisiensi'], ['Wirausaha', 'Membangun dari visi'], ['Manajer Produk Senior', 'Memutuskan prioritas'], ['Pengacara Korporat', 'Analisis dan ketegasan']] }
  };

  const data = { DIMENSIONS: DIMENSIONS, QUESTIONS: QUESTIONS, TYPES: TYPES };
  if (typeof module !== 'undefined') module.exports = data;
  else root.DATA = data;
})(this);
