/* Rincian karier: [tugas harian, keterampilan, langkah awal]. */
(function (root) {
  const C = {
 "Akuntan / Auditor": [
  "Menyusun dan memeriksa laporan keuangan, memastikan kepatuhan pajak dan standar",
  "Akuntansi, spreadsheet, ketelitian",
  "Latih pembukuan usaha kecil dan pelajari sertifikasi akuntansi"
 ],
 "Analis Data": [
  "Membersihkan data, membuat dasbor, menjelaskan temuan ke tim",
  "SQL, spreadsheet, statistik dasar",
  "Analisis satu set data terbuka dan buat dasbornya"
 ],
 "Manajer Operasional": [
  "Mengawasi proses harian, anggaran, dan kinerja tim",
  "Perencanaan, pemecahan masalah, koordinasi",
  "Petakan dan perbaiki satu alur kerja di organisasi Anda"
 ],
 "Quality Assurance": [
  "Menyusun skenario uji, mencatat cacat, memverifikasi perbaikan",
  "Ketelitian, dokumentasi, dasar pengujian",
  "Uji sebuah aplikasi dan tulis laporan bug yang jelas"
 ],
 "Aparatur Sipil / Administrasi Publik": [
  "Mengelola layanan, dokumen, dan program publik",
  "Administrasi, regulasi, komunikasi tertulis",
  "Pelajari formasi dan syarat seleksi instansi yang diminati"
 ],
 "Perawat": [
  "Memantau pasien, memberi tindakan perawatan, mencatat kondisi",
  "Ilmu keperawatan, empati, ketahanan fisik",
  "Pelajari jalur pendidikan dan izin praktik keperawatan"
 ],
 "Guru Sekolah Dasar": [
  "Mengajar, menyiapkan materi, memantau perkembangan murid",
  "Pedagogi, kesabaran, komunikasi",
  "Jadi relawan mengajar"
 ],
 "Staf HR / Personalia": [
  "Rekrutmen, administrasi karyawan, hubungan kerja",
  "Komunikasi, aturan ketenagakerjaan, administrasi",
  "Magang di bagian rekrutmen"
 ],
 "Pustakawan / Arsiparis": [
  "Mengatalogkan koleksi, menjaga arsip, membantu pencarian informasi",
  "Klasifikasi, sistem informasi, ketelitian",
  "Bantu menata arsip atau perpustakaan komunitas"
 ],
 "Customer Success": [
  "Mendampingi pelanggan memakai produk dan menangani kendala",
  "Komunikasi, penguasaan produk, empati",
  "Coba peran layanan pelanggan"
 ],
 "Psikolog / Konselor": [
  "Melakukan asesmen dan sesi pendampingan",
  "Mendengarkan aktif, psikologi, etika profesi",
  "Pelajari syarat pendidikan dan izin praktik, yang cukup panjang"
 ],
 "Penulis": [
  "Riset, menulis, menyunting, mengirim naskah",
  "Menulis, disiplin, riset",
  "Terbitkan tulisan secara rutin"
 ],
 "UX Researcher": [
  "Mewawancarai pengguna, menguji prototipe, merangkum temuan",
  "Metode riset, analisis, presentasi",
  "Lakukan uji kegunaan kecil dan dokumentasikan"
 ],
 "Pengembang Pelatihan (L&D)": [
  "Menganalisis kebutuhan dan merancang program belajar",
  "Desain instruksional, fasilitasi",
  "Susun dan bawakan satu sesi pelatihan"
 ],
 "Manajer Program Sosial": [
  "Merancang program, mengelola mitra dan dana, melaporkan dampak",
  "Manajemen proyek, komunikasi, evaluasi",
  "Jadi relawan koordinator program"
 ],
 "Software Architect": [
  "Menentukan struktur sistem dan standar teknis",
  "Pemrograman, desain sistem, komunikasi teknis",
  "Mulai sebagai developer; peran ini butuh pengalaman bertahun-tahun"
 ],
 "Data Scientist": [
  "Membangun model, menguji hipotesis, menyampaikan hasil",
  "Python, statistik, pembelajaran mesin",
  "Kerjakan proyek prediksi sederhana"
 ],
 "Konsultan Strategi": [
  "Menganalisis masalah klien dan menyusun rekomendasi",
  "Analisis, presentasi, riset pasar",
  "Ikuti kompetisi studi kasus"
 ],
 "Peneliti / Ilmuwan": [
  "Merancang studi, mengolah data, menulis publikasi",
  "Metodologi, analisis, menulis ilmiah",
  "Bantu proyek riset dosen atau lembaga"
 ],
 "Analis Investasi": [
  "Menilai perusahaan dan menyusun rekomendasi investasi",
  "Keuangan, pemodelan, spreadsheet",
  "Buat analisis satu perusahaan terbuka"
 ],
 "Teknisi / Insinyur Mesin": [
  "Merancang, merawat, dan memperbaiki peralatan",
  "Mekanika, gambar teknik, CAD",
  "Kerjakan proyek rakitan dan pelajari CAD"
 ],
 "DevOps / Network Engineer": [
  "Mengelola server dan jaringan, otomasi, menangani gangguan",
  "Linux, jaringan, skrip",
  "Bangun server latihan sendiri"
 ],
 "Pilot": [
  "Menerbangkan pesawat dan mengikuti prosedur keselamatan",
  "Navigasi, konsentrasi, bahasa Inggris",
  "Cek syarat medis, biaya, dan sekolah penerbangan"
 ],
 "Analis Forensik": [
  "Mengumpulkan dan menganalisis bukti",
  "Metode ilmiah, ketelitian, dokumentasi",
  "Pilih cabang forensik lalu cek pendidikan yang disyaratkan"
 ],
 "Spesialis Keamanan Siber": [
  "Memantau ancaman, menilai celah, merespons insiden",
  "Jaringan, sistem operasi, analisis",
  "Berlatih di lab legal atau lomba CTF"
 ],
 "Desainer Grafis": [
  "Membuat materi visual sesuai arahan",
  "Tipografi, komposisi, perangkat desain",
  "Susun portofolio berisi lima karya"
 ],
 "Fotografer / Videografer": [
  "Memotret, merekam, dan menyunting",
  "Pencahayaan, komposisi, penyuntingan",
  "Dokumentasikan acara teman"
 ],
 "Chef / Pastry": [
  "Menyiapkan menu, menjaga mutu dan kebersihan dapur",
  "Teknik memasak, kreativitas, stamina",
  "Ikuti kursus atau magang dapur"
 ],
 "Fisioterapis": [
  "Memeriksa gerak pasien dan memandu terapi",
  "Anatomi, komunikasi, ketelatenan",
  "Pelajari jalur pendidikan dan izin praktik"
 ],
 "Desainer Interior": [
  "Merancang tata ruang dan memilih material",
  "Sketsa, perangkat 3D, komunikasi klien",
  "Rancang ulang satu ruangan sebagai portofolio"
 ],
 "Content Writer / Copywriter": [
  "Menulis artikel, naskah iklan, dan konten",
  "Menulis, SEO, memahami audiens",
  "Buat portofolio tulisan"
 ],
 "Konselor": [
  "Mendampingi klien menghadapi persoalan",
  "Mendengarkan aktif, etika, empati",
  "Pelajari kualifikasi yang disyaratkan"
 ],
 "UI/UX Designer": [
  "Riset pengguna, wireframe, prototipe",
  "Perangkat desain, riset, kegunaan",
  "Rancang ulang satu aplikasi sebagai studi kasus"
 ],
 "Penerjemah / Editor": [
  "Menerjemahkan dan menyunting naskah",
  "Dua bahasa, tata bahasa, ketelitian",
  "Ambil proyek terjemahan kecil"
 ],
 "Pekerja Organisasi Nirlaba": [
  "Menjalankan program dan berhubungan dengan penerima manfaat",
  "Komunikasi, pelaporan, penggalangan dana",
  "Jadi relawan"
 ],
 "Programmer / Software Engineer": [
  "Menulis, menguji, dan memelihara kode",
  "Pemrograman, algoritma, Git",
  "Bangun aplikasi kecil sampai selesai"
 ],
 "Peneliti": [
  "Merumuskan pertanyaan, mengumpulkan data, menulis hasil",
  "Metodologi, analisis, menulis",
  "Bantu proyek riset"
 ],
 "System Analyst": [
  "Menggali kebutuhan dan memodelkan sistem",
  "Pemodelan, basis data, komunikasi",
  "Dokumentasikan alur sebuah sistem nyata"
 ],
 "Ahli Matematika / Statistik": [
  "Memodelkan masalah dan menganalisis data",
  "Statistik, R atau Python, logika",
  "Kerjakan analisis data dan tulis laporannya"
 ],
 "Dosen": [
  "Mengajar, meneliti, dan mengabdi pada masyarakat",
  "Keahlian bidang, menulis ilmiah, mengajar",
  "Rencanakan studi pascasarjana"
 ],
 "Sales / Business Development": [
  "Mencari prospek, presentasi, negosiasi",
  "Persuasi, ketekunan, pencatatan prospek",
  "Jual satu produk kecil"
 ],
 "Wirausaha": [
  "Mengelola produk, pelanggan, dan arus kas",
  "Penjualan, keuangan dasar, ketahanan",
  "Uji ide dengan modal kecil"
 ],
 "Manajer Lapangan / Proyek": [
  "Mengawasi pekerjaan di lokasi dan menangani kendala",
  "Koordinasi, keselamatan kerja, keputusan cepat",
  "Jadi koordinator lapangan sebuah kegiatan"
 ],
 "Petugas Tanggap Darurat": [
  "Merespons kejadian dan memberi pertolongan",
  "Pertolongan pertama, fisik, ketenangan",
  "Ikuti pelatihan pertolongan pertama"
 ],
 "Pelatih Olahraga": [
  "Menyusun latihan dan membimbing atlet",
  "Ilmu olahraga, motivasi",
  "Ambil lisensi kepelatihan dasar"
 ],
 "Event Organizer": [
  "Merencanakan acara, vendor, dan jalannya hari-H",
  "Koordinasi, anggaran, negosiasi",
  "Gabung panitia acara"
 ],
 "Public Relations": [
  "Menyusun pesan dan menjaga hubungan dengan media",
  "Menulis, relasi, penanganan krisis",
  "Kelola publikasi sebuah kegiatan"
 ],
 "MC / Presenter": [
  "Membawakan acara atau siaran",
  "Public speaking, improvisasi",
  "Rekam demo dan ambil acara kecil"
 ],
 "Pemandu Wisata": [
  "Memandu tamu dan menjelaskan destinasi",
  "Bahasa, bercerita, pelayanan",
  "Cek syarat sertifikasi pemandu"
 ],
 "Content Creator": [
  "Merancang, merekam, menyunting, membaca performa konten",
  "Bercerita, penyuntingan, konsistensi",
  "Terbitkan konten rutin selama sebulan"
 ],
 "Marketing / Brand Strategist": [
  "Riset audiens, menyusun kampanye, mengukur hasil",
  "Pemasaran, analisis, komunikasi",
  "Jalankan kampanye kecil untuk usaha lokal"
 ],
 "Jurnalis": [
  "Meliput, mewawancarai, memverifikasi, menulis",
  "Menulis, verifikasi, etika pers",
  "Menulis untuk media kampus atau komunitas"
 ],
 "Trainer / Fasilitator": [
  "Merancang dan memandu pelatihan",
  "Public speaking, desain materi",
  "Bawakan lokakarya kecil"
 ],
 "Product Manager": [
  "Menentukan prioritas produk bersama tim teknis dan bisnis",
  "Riset pengguna, prioritas, komunikasi",
  "Tulis dokumen kebutuhan untuk satu fitur"
 ],
 "Creative Director": [
  "Mengarahkan konsep dan mutu karya tim",
  "Konsep, kepemimpinan, selera visual",
  "Mulai dari peran kreatif; ini posisi senior"
 ],
 "Founder Startup": [
  "Memvalidasi produk, membangun tim, mencari pendanaan",
  "Penjualan, produk, ketahanan",
  "Wawancarai sepuluh calon pelanggan"
 ],
 "Konsultan Bisnis": [
  "Mendiagnosis masalah usaha dan memberi saran",
  "Analisis, keuangan, presentasi",
  "Bantu satu UMKM"
 ],
 "Pengacara": [
  "Menganalisis perkara, menyusun dokumen, mewakili klien",
  "Hukum, argumentasi, menulis",
  "Pelajari jalur pendidikan dan ujian profesi advokat"
 ],
 "Creative Technologist": [
  "Membuat prototipe yang memadukan teknologi dan kreativitas",
  "Pemrograman, desain, eksperimen",
  "Buat karya interaktif"
 ],
 "Manajer Proyek": [
  "Mengatur jadwal, risiko, dan tim",
  "Perencanaan, komunikasi, risiko",
  "Pimpin proyek kecil dengan jadwal tertulis"
 ],
 "Manajer Keuangan": [
  "Menyusun anggaran dan mengawasi arus kas",
  "Keuangan, analisis, kepatuhan",
  "Mulai sebagai staf keuangan"
 ],
 "Supervisor Produksi": [
  "Mengawasi lini, target, dan mutu",
  "Koordinasi, keselamatan kerja",
  "Magang di pabrik atau bagian produksi"
 ],
 "Perwira Militer / Polisi": [
  "Memimpin satuan dan menjalankan tugas keamanan",
  "Disiplin, fisik, kepemimpinan",
  "Cek syarat usia, fisik, dan jadwal seleksi"
 ],
 "Manajer Cabang": [
  "Mengelola target, tim, dan layanan cabang",
  "Penjualan, operasional, kepemimpinan",
  "Mulai dari program management trainee"
 ],
 "HR / People Partner": [
  "Mendampingi pimpinan soal tim dan kinerja",
  "Komunikasi, mediasi, ketenagakerjaan",
  "Mulai sebagai staf HR"
 ],
 "Guru": [
  "Mengajar, menilai, dan membimbing",
  "Pedagogi, penguasaan materi",
  "Mengajar les atau jadi relawan"
 ],
 "Tenaga Kesehatan": [
  "Melayani pasien sesuai profesi",
  "Ilmu kesehatan, empati, ketelitian",
  "Pilih profesi spesifik dan cek syarat izinnya"
 ],
 "Account Manager": [
  "Merawat hubungan klien dan memastikan kebutuhan terpenuhi",
  "Relasi, negosiasi, organisasi",
  "Coba peran penjualan atau layanan klien"
 ],
 "Hospitality / Perhotelan": [
  "Melayani tamu dan menjaga standar layanan",
  "Pelayanan, bahasa, ketahanan",
  "Magang di hotel"
 ],
 "Manajer Pengembangan SDM": [
  "Merancang pengembangan talenta dan jalur karier",
  "Pelatihan, strategi, coaching",
  "Mulai dari bagian pelatihan"
 ],
 "Coach / Konselor Karier": [
  "Membantu klien menetapkan tujuan karier",
  "Bertanya, mendengarkan, wawasan pasar kerja",
  "Ikuti pelatihan coaching"
 ],
 "Public Relations Manager": [
  "Memimpin strategi komunikasi dan reputasi",
  "Strategi, menulis, krisis",
  "Mulai sebagai staf humas"
 ],
 "Pendidik / Dosen": [
  "Mengajar dan membimbing pelajar",
  "Keahlian bidang, presentasi",
  "Jadi asisten pengajar"
 ],
 "Community Manager": [
  "Menghidupkan komunitas dan menampung masukan",
  "Komunikasi, moderasi, acara",
  "Kelola grup atau kegiatan komunitas"
 ],
 "Direktur / Eksekutif": [
  "Menetapkan arah, anggaran, dan tim pimpinan",
  "Strategi, keuangan, kepemimpinan",
  "Ambil tanggung jawab memimpin tim; ini tujuan jangka panjang"
 ],
 "Konsultan Manajemen": [
  "Memperbaiki strategi dan proses organisasi klien",
  "Analisis, presentasi, pemodelan",
  "Latihan studi kasus"
 ],
 "Manajer Produk Senior": [
  "Menetapkan peta jalan dan memimpin keputusan produk",
  "Strategi produk, data, pengaruh",
  "Mulai sebagai associate product manager"
 ],
 "Pengacara Korporat": [
  "Menyusun kontrak dan memberi nasihat bisnis",
  "Hukum bisnis, negosiasi, ketelitian",
  "Magang di firma hukum"
 ]
};
  if (typeof module !== 'undefined') module.exports = C;
  else root.CAREERS = C;
})(this);
