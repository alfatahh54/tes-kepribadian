/* Materi Laporan Kepribadian, disusun per huruf dan per kelompok tipe. Bahan refleksi, bukan diagnosis. */
(function (root) {
  const L = {
    E: {
      about: 'mendapat energi dari interaksi dan kegiatan di luar diri',
      sources: ['Obrolan dan diskusi yang hidup', 'Kegiatan bersama orang lain', 'Mencoba tempat dan pengalaman baru'],
      drain: ['Gelisah saat terlalu lama sendiri', 'Sulit memulai tugas yang sunyi', 'Mencari distraksi di layar', 'Suasana hati terasa datar'],
      rest: ['Berjalan santai bersama teman', 'Olahraga kelompok', 'Menelepon orang yang dipercaya', 'Kegiatan komunitas ringan'],
      social: ['Mudah membuka percakapan', 'Mengenalkan teman satu sama lain', 'Menghidupkan suasana'],
      boundary: ['Sisihkan satu malam tanpa janji', 'Tidak semua undangan harus diterima', 'Beri jeda sebelum menjawab ajakan', 'Jaga waktu tidur'],
      speak: 'Berpikir sambil berbicara; beri tahu orang lain bila yang kamu ucapkan masih berupa ide.',
      family: ['Mengajak keluarga berkegiatan', 'Menjadi pencair suasana', 'Perlu didengar saat bercerita'],
      lead: 'Terlihat, aktif mengajak bicara, dan cepat menggerakkan orang.'
    },
    I: {
      about: 'mengisi energi lewat ketenangan dan pengolahan di dalam diri',
      sources: ['Waktu sendiri tanpa gangguan', 'Membaca atau mendalami satu topik', 'Obrolan dalam dengan satu orang'],
      drain: ['Mudah kesal saat diajak bicara', 'Menunda membalas pesan', 'Sulit fokus pada hal penting', 'Ingin menghilang sejenak'],
      rest: ['Berjalan sendiri tanpa tujuan', 'Membaca pilihanmu sendiri', 'Mengerjakan hobi yang tenang', 'Satu malam tanpa janji sosial'],
      social: ['Setia pada lingkaran kecil', 'Pendengar yang sabar', 'Mengingat cerita teman'],
      boundary: ['Katakan kapan kamu butuh sendiri', 'Pilih acara yang paling berarti', 'Pulang sebelum benar-benar lelah', 'Tidak harus selalu membalas saat itu juga'],
      speak: 'Mengolah dulu sebelum berbicara; sampaikan bahwa kamu butuh waktu, bukan tidak peduli.',
      family: ['Menjadi tempat bercerita yang tenang', 'Membantu tanpa banyak sorotan', 'Perlu ruang pribadi di rumah'],
      lead: 'Memimpin dengan tenang lewat persiapan, keahlian, dan contoh.'
    },
    S: {
      attend: 'Kamu cenderung memperhatikan fakta, detail, dan hal yang bisa langsung dipakai.',
      attendSteps: ['Mulai dari apa yang benar-benar terjadi', 'Catat detail yang memengaruhi keputusan', 'Minta contoh bila penjelasan terlalu umum', 'Bandingkan sumber yang berbeda'],
      pattern: 'Kamu membaca pola dengan membandingkannya dengan pengalaman nyata.',
      patternSteps: ['Cari kejadian yang benar-benar berulang', 'Tanyakan apakah konteksnya berbeda sekarang', 'Bayangkan satu kemungkinan yang belum pernah dicoba', 'Uji lewat percobaan kecil'],
      learn: ['Contoh nyata sebelum teori', 'Latihan langsung bertahap', 'Panduan yang jelas'],
      method: ['Soal dan studi kasus', 'Catatan berurutan', 'Praktik dengan tangan', 'Mengulang secara berkala'],
      money: ['Menyukai angka yang pasti', 'Membeli sesuai kebutuhan nyata', 'Percaya pada cara yang terbukti'],
      change: ['Ingin alasan yang konkret', 'Butuh contoh bagaimana caranya', 'Menjaga hal yang masih berfungsi'],
      parent: ['Hadir lewat bantuan nyata', 'Mengajarkan keterampilan sehari-hari'],
      share: 'Dengan orang yang intuitif: dengarkan gambaran besarnya sebelum menanyakan rincian.'
    },
    N: {
      attend: 'Kamu cenderung menangkap makna, hubungan antargagasan, dan kemungkinan.',
      attendSteps: ['Tangkap gambaran besarnya', 'Tulis dugaan yang muncul', 'Cek fakta yang mendukung dan membantah', 'Pilih satu rincian untuk ditindaklanjuti'],
      pattern: 'Kamu cepat melihat pola dan arah, kadang sebelum datanya lengkap.',
      patternSteps: ['Beri nama pola yang kamu lihat', 'Bedakan fakta dari tafsiran', 'Tanyakan apa yang bisa membuatmu keliru', 'Uji dengan percobaan kecil'],
      learn: ['Konsep besar lebih dulu', 'Menghubungkan antartopik', 'Ruang untuk bertanya mengapa'],
      method: ['Peta pikiran', 'Menjelaskan ulang dengan kata sendiri', 'Proyek terbuka', 'Diskusi gagasan'],
      money: ['Memikirkan peluang jangka panjang', 'Tertarik pada hal yang baru', 'Kadang melewatkan rincian kecil'],
      change: ['Melihat peluang baru', 'Cepat menyusun alternatif', 'Perlu tahu arah akhirnya'],
      parent: ['Memantik rasa ingin tahu', 'Membuka percakapan tentang makna'],
      share: 'Dengan orang yang praktis: sertakan contoh, angka, dan langkah pertama.'
    },
    T: {
      decide: 'Saat memilih, kamu menimbang logika, konsistensi, dan akibatnya.',
      decideSteps: ['Kumpulkan fakta yang relevan', 'Tentukan kriteria sebelum membandingkan', 'Tanyakan siapa yang terdampak', 'Pilih langkah yang bisa ditinjau ulang', 'Beri batas waktu'],
      comm: ['Menjelaskan alasan dengan jernih', 'Jujur dan langsung', 'Fokus pada penyelesaian'],
      friction: ['Terdengar mengkritik padahal ingin membantu', 'Langsung memberi solusi', 'Melewatkan sisi perasaan', 'Berdebat untuk menguji ide'],
      conflict: ['Mencari akar masalah', 'Ingin keputusan yang adil', 'Perlu fakta sebelum minta maaf'],
      care: ['Menunjukkan sayang lewat solusi nyata', 'Memberi saran yang jujur'],
      repair: 'Aku paham ini mengganggumu. Boleh ceritakan dampaknya buatmu?',
      grow: 'Akui perasaan orang lain sebelum memberi penilaian.'
    },
    F: {
      decide: 'Saat memilih, kamu menimbang nilai pribadi dan dampaknya pada orang.',
      decideSteps: ['Sebutkan nilai yang ingin dijaga', 'Kumpulkan fakta, bukan hanya kesan', 'Pikirkan siapa yang terdampak', 'Tulis untung ruginya', 'Putuskan tanpa menunggu semua orang setuju'],
      comm: ['Mendengarkan dengan empati', 'Memilih kata dengan hati-hati', 'Membuat orang merasa diterima'],
      friction: ['Menahan keberatan sampai menumpuk', 'Mengambil kritik secara pribadi', 'Berharap dipahami tanpa bicara', 'Mengiyakan demi suasana'],
      conflict: ['Mencari jalan tengah', 'Terluka saat nilai diabaikan', 'Butuh waktu mengolah emosi'],
      care: ['Menunjukkan sayang lewat perhatian', 'Mengingat hal yang penting bagi orang lain'],
      repair: 'Aku ingin jujur tentang satu hal, karena hubungan ini penting buatku.',
      grow: 'Sampaikan keberatan selagi masih kecil, dengan kalimat yang jelas.'
    },
    J: {
      work: 'Kamu bekerja dengan urutan yang jelas dan senang menuntaskan.',
      workSteps: ['Tentukan hasil akhir dan langkah pertama', 'Selesaikan satu bagian sebelum pindah', 'Pakai daftar periksa', 'Sisakan waktu sebelum tenggat', 'Tutup hari dengan prioritas besok'],
      rhythm: ['Pagi: kerjakan tugas tersulit', 'Siang: kumpulkan rapat di satu waktu', 'Sore: rapikan daftar besok', 'Malam: berhenti pada jam yang tetap'],
      risk: ['Terlalu cepat menutup pilihan', 'Tegang saat rencana berubah', 'Sulit beristirahat sebelum selesai', 'Mengatur cara kerja orang lain'],
      change: ['Perlu pemberitahuan lebih awal', 'Menyusun ulang jadwal'],
      money: ['Membuat anggaran', 'Menabung dengan jadwal'],
      parent: ['Rutinitas yang membuat anak merasa aman', 'Aturan yang konsisten'],
      study: ['Jadwalkan sesi belajar tetap', 'Pecah materi menjadi target mingguan', 'Tinjau kemajuan tiap akhir pekan', 'Beri ruang untuk eksplorasi'],
      loosen: 'Sisakan satu bagian hari tanpa rencana.'
    },
    P: {
      work: 'Kamu bekerja luwes, mengikuti informasi baru dan momentum.',
      workSteps: ['Tulis satu tujuan utama hari ini', 'Mulai dari bagian yang paling menarik', 'Pasang pengingat tenggat lebih awal', 'Batasi pekerjaan yang dibuka bersamaan', 'Sisihkan waktu khusus untuk menuntaskan'],
      rhythm: ['Pagi: pilih satu hal terpenting', 'Siang: manfaatkan saat energimu naik', 'Sore: tuntaskan yang tertunda', 'Malam: catat ide agar bisa tidur'],
      risk: ['Menunda keputusan', 'Memulai terlalu banyak hal', 'Tergesa di dekat tenggat', 'Lupa mengabari perkembangan'],
      change: ['Cepat menyesuaikan diri', 'Menikmati cara yang baru'],
      money: ['Membeli secara spontan', 'Perlu tabungan otomatis'],
      parent: ['Suasana rumah yang hangat dan lentur', 'Memberi anak ruang mencoba'],
      study: ['Belajar 25 menit lalu istirahat', 'Ganti-ganti metode agar tidak bosan', 'Buat tenggat bersama teman', 'Selesaikan satu topik sebelum lompat'],
      loosen: 'Tetapkan satu janji pada diri sendiri dan tepati.'
    }
  };

  const GROUPS = {
    NT: { need: ['Kejujuran dan percakapan yang berisi', 'Ruang untuk mandiri', 'Pasangan yang mau bertumbuh'], team: ['Memetakan masalah dan strategi', 'Menguji asumsi', 'Merancang sistem yang lebih baik'], wants: ['Otonomi', 'Standar yang jelas', 'Diskusi tanpa baper', 'Tantangan berarti'], problem: ['Merancang ulang proses yang tidak efisien', 'Menjawab pertanyaan yang rumit', 'Menyusun rencana jangka panjang'], value: 'kompetensi dan kemajuan', parentRisk: ['Terlalu menuntut', 'Menjelaskan saat anak ingin dipeluk', 'Sulit menunjukkan perasaan', 'Kurang sabar pada pengulangan'] },
    NF: { need: ['Kedekatan yang tulus', 'Merasa dipahami', 'Tujuan hidup yang sejalan'], team: ['Menyatukan orang di sekitar tujuan', 'Melihat potensi anggota', 'Menjaga semangat saat tim lelah'], wants: ['Kepercayaan', 'Keterbukaan', 'Apresiasi', 'Makna dalam pekerjaan'], problem: ['Membantu orang bertumbuh', 'Menyampaikan gagasan yang bermakna', 'Memperbaiki pengalaman manusia'], value: 'makna dan keaslian', parentRisk: ['Harapan yang terlalu ideal', 'Menyerap emosi anak terlalu dalam', 'Sulit bersikap tegas', 'Lupa merawat diri'] },
    SJ: { need: ['Komitmen yang terlihat', 'Rasa aman dan konsistensi', 'Pembagian peran yang adil'], team: ['Menjaga proses berjalan', 'Mengingat detail dan kesepakatan', 'Menuntaskan tanggung jawab'], wants: ['Peran yang jelas', 'Janji yang ditepati', 'Prosedur yang masuk akal', 'Pengakuan atas ketekunan'], problem: ['Merapikan proses yang berantakan', 'Menjaga mutu layanan dan data', 'Memastikan janji terpenuhi'], value: 'tanggung jawab dan keandalan', parentRisk: ['Terlalu mengatur', 'Khawatir berlebihan', 'Mengulang nasihat', 'Sulit menerima cara anak yang berbeda'] },
    SP: { need: ['Kebebasan dan kepercayaan', 'Pengalaman bersama', 'Hubungan yang tidak kaku'], team: ['Bertindak cepat saat ada masalah', 'Mencari cara praktis', 'Menjaga suasana tetap ringan'], wants: ['Ruang gerak', 'Hasil yang nyata', 'Sedikit rapat', 'Rekan yang santai tetapi sigap'], problem: ['Menangani situasi mendesak', 'Membuat sesuatu yang bisa dilihat', 'Mencari solusi di lapangan'], value: 'kebebasan dan hasil nyata', parentRisk: ['Aturan yang berubah-ubah', 'Menghindari obrolan berat', 'Kurang merencanakan', 'Cepat bosan dengan rutinitas'] }
  };

  const api = { L: L, GROUPS: GROUPS };
  if (typeof module !== 'undefined') module.exports = api;
  else root.MbtiData = api;
})(this);
