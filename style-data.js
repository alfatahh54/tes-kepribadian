/* Materi Laporan Gaya. Saran umum, bukan hasil uji ilmiah atau saran medis. */
(function (root) {
  const SEASONS = {
    hangat: ['Light Spring', 'Warm Autumn', 'Deep Autumn'],
    netral: ['Soft Spring', 'Soft Autumn', 'Deep Autumn'],
    sejuk: ['Light Summer', 'Cool Summer', 'Deep Winter']
  };
  const NEUTRALS = {
    hangat: [['Ivory hangat', '#e9ddc5'], ['Espresso', '#342821'], ['Taupe hangat', '#8c7663'], ['Navy hangat', '#293b3c']],
    netral: [['Putih gading', '#f2ede2'], ['Arang', '#3a3838'], ['Taupe', '#8d7b6c'], ['Navy', '#26365e']],
    sejuk: [['Putih bersih', '#ffffff'], ['Hitam', '#17171c'], ['Abu sejuk', '#8b909b'], ['Navy', '#1f2f5c']]
  };
  const METALS = {
    hangat: [['Emas satin', '#c9a24a'], ['Emas antik', '#a8832f'], ['Perunggu', '#9c6b43']],
    netral: [['Rose gold', '#c58d7a'], ['Emas muda', '#d3bb82'], ['Perak hangat', '#bdb6a8']],
    sejuk: [['Perak', '#c3c8ce'], ['Platinum', '#d8dbdd'], ['Baja gelap', '#6f747b']]
  };

  // Bagian yang berbeda antara pilihan pria dan wanita.
  const GENDER = {
    pria: {
      hairTitle: 'Rambut & Janggut',
      hair: {
        oval: ['Crew cut', 'Ivy league', 'Textured crop', 'Side part klasik', 'Middle part', 'Panjang natural'],
        bulat: ['Quiff', 'Pompadour rendah', 'Side part tinggi', 'Faux hawk lembut', 'Undercut bervolume', 'Textured crop tinggi'],
        persegi: ['Crew cut', 'Buzz cut', 'Side part klasik', 'Slick back', 'Textured crop', 'Ivy league'],
        hati: ['Fringe samping', 'Textured crop', 'Side part rendah', 'Middle part', 'Panjang sedang', 'Ivy league'],
        lonjong: ['Crew cut', 'Fringe depan', 'Caesar', 'Side part rendah', 'Textured crop berponi', 'Buzz cut panjang'],
        berlian: ['Fringe bertekstur', 'Side part', 'Panjang sedang', 'Textured crop', 'Quiff ringan', 'Middle part']
      },
      facial: ['Bercukur bersih: segar dan rapi.', 'Stubble 1–3 mm: memberi definisi rahang.', 'Janggut pendek terbentuk: rapikan garis pipi dan leher.'],
      script: 'Tolong potong dengan samping taper, bagian atas disisakan cukup untuk ditata, dan garis leher dirapikan.',
      grooming: [['Sehari-hari', 'Pembersih wajah, pelembap ringan, tabir surya. Rambut dengan matte clay.'], ['Ke kantor', 'Tambahkan perapian alis dan lip balm. Cukur atau rapikan janggut.'], ['Acara khusus', 'Potong rambut beberapa hari sebelumnya, tata dengan clay dan sedikit hair spray.']],
      outfits: {
        daily: [['Polo kasual', 'polo', 'pants', 'sneaker'], ['Kemeja linen', 'shirt', 'pants', 'loafer'], ['Sweater ringan', 'sweater', 'pants', 'sneaker'], ['Overshirt santai', 'jacket', 'pants', 'sneaker']],
        work: [['Kantor harian', 'shirt', 'pants', 'loafer'], ['Meeting klien', 'blazer', 'pants', 'loafer'], ['Kasual kreatif', 'polo', 'pants', 'sneaker'], ['Makan malam', 'shirt', 'pants', 'loafer']],
        event: [['Formal bisnis', 'blazer', 'pants', 'loafer'], ['Black tie', 'blazer', 'pants', 'loafer'], ['Kondangan batik', 'batik', 'pants', 'loafer'], ['Dinner spesial', 'blazer', 'pants', 'loafer']]
      },
      capsule: [['Kemeja linen', 'shirt'], ['Polo katun', 'polo'], ['Kaos polos', 'tee'], ['Sweater rajut', 'sweater'], ['Overshirt', 'jacket'], ['Blazer ringan', 'blazer'], ['Kemeja batik', 'batik'], ['Chino terang', 'pants'], ['Chino gelap', 'pants'], ['Jeans gelap', 'pants'], ['Celana pendek', 'shorts'], ['Sneakers', 'sneaker'], ['Loafers', 'loafer'], ['Tas kerja', 'bag'], ['Jam tangan', 'watch'], ['Ikat pinggang', 'belt']]
    },
    wanita: {
      hairTitle: 'Rambut & Riasan',
      hair: {
        oval: ['Lob sebahu', 'Layer panjang', 'Bob klasik', 'Curtain bangs', 'Pixie lembut', 'Gelombang natural'],
        bulat: ['Layer panjang', 'Lob asimetris', 'Belahan samping', 'Volume di puncak', 'Pixie berponi samping', 'Kuncir tinggi'],
        persegi: ['Gelombang lembut', 'Layer membingkai wajah', 'Lob bergelombang', 'Curtain bangs', 'Poni samping', 'Sanggul longgar'],
        hati: ['Bob sedagu', 'Lob bergelombang', 'Poni samping', 'Curtain bangs', 'Layer bawah bervolume', 'Kuncir rendah'],
        lonjong: ['Bob dengan poni', 'Gelombang samping', 'Lob bervolume', 'Poni penuh', 'Layer sebahu', 'Keriting longgar'],
        berlian: ['Bob sedagu', 'Curtain bangs', 'Layer panjang', 'Poni samping', 'Lob lurus', 'Kuncir rendah bervolume']
      },
      facial: ['Natural: tinted sunscreen, alis disisir, lip balm berwarna.', 'Kantor: bedak tipis, blush lembut, lipstik senada palet.', 'Acara: riasan mata lebih tegas atau bibir lebih berani, pilih salah satu.'],
      script: 'Tolong buat potongan dengan layer yang membingkai wajah, mudah ditata, dan panjangnya sesuai pilihan saya.',
      grooming: [['Sehari-hari', 'Pembersih wajah, pelembap, tabir surya, lip balm.'], ['Ke kantor', 'Alis dirapikan, bedak tipis, blush dan lipstik netral hangat atau sejuk sesuai palet.'], ['Acara khusus', 'Tata rambut, tonjolkan mata atau bibir, siapkan produk untuk touch up.']],
      outfits: {
        daily: [['Kaos dan jeans', 'tee', 'pants', 'sneaker'], ['Blus linen', 'blouse', 'skirt', 'flat'], ['Rajut ringan', 'sweater', 'pants', 'flat'], ['Outer santai', 'jacket', 'pants', 'sneaker']],
        work: [['Kantor harian', 'blouse', 'pants', 'flat'], ['Meeting klien', 'blazer', 'skirt', 'heel'], ['Kasual kreatif', 'sweater', 'skirt', 'sneaker'], ['Makan malam', 'blouse', 'skirt', 'heel']],
        event: [['Formal bisnis', 'blazer', 'pants', 'heel'], ['Gaun malam', 'blouse', 'longskirt', 'heel'], ['Kondangan batik', 'batik', 'longskirt', 'heel'], ['Dinner spesial', 'blouse', 'skirt', 'heel']]
      },
      capsule: [['Blus', 'blouse'], ['Kemeja linen', 'shirt'], ['Kaos polos', 'tee'], ['Rajut', 'sweater'], ['Outer', 'jacket'], ['Blazer', 'blazer'], ['Atasan batik', 'batik'], ['Celana lurus', 'pants'], ['Jeans', 'pants'], ['Rok midi', 'skirt'], ['Rok panjang', 'longskirt'], ['Sneakers', 'sneaker'], ['Flat shoes', 'flat'], ['Heels', 'heel'], ['Tas kerja', 'bag'], ['Jam tangan', 'watch']]
    }
  };

  const SKIN = {
    berminyak: { name: 'cenderung berminyak', cleanser: 'Gel cleanser lembut', moist: 'Pelembap gel ringan', extra: ['Niacinamide', 'Salicylic acid', 'Zinc PCA', 'Green tea'], avoid: ['Scrub kasar', 'Krim yang sangat berat', 'Terlalu sering eksfoliasi'] },
    kering: { name: 'cenderung kering', cleanser: 'Pembersih krim tanpa busa berlebih', moist: 'Pelembap krim', extra: ['Hyaluronic acid', 'Ceramide', 'Panthenol', 'Squalane'], avoid: ['Air terlalu panas', 'Toner beralkohol tinggi', 'Sering mencuci wajah dengan sabun keras'] },
    kombinasi: { name: 'kombinasi', cleanser: 'Pembersih lembut berbusa ringan', moist: 'Losion ringan, lebih tebal di area kering', extra: ['Niacinamide', 'Hyaluronic acid', 'Centella', 'Ceramide'], avoid: ['Produk keras di seluruh wajah', 'Eksfoliasi berlebihan', 'Mengganti banyak produk sekaligus'] },
    sensitif: { name: 'cenderung sensitif', cleanser: 'Pembersih tanpa pewangi', moist: 'Pelembap tanpa pewangi', extra: ['Centella', 'Panthenol', 'Ceramide', 'Oat'], avoid: ['Pewangi', 'Eksfolian kuat', 'Mencoba produk baru tanpa uji tempel'] }
  };

  // Arah parfum per kelompok tipe; tanpa tes kepribadian dipakai "Umum".
  const SCENT = {
    Umum: ['Fresh Tea & Soft Woods', ['Bergamot', 'Lemon', 'Teh hijau'], ['Lavender', 'Kapulaga', 'Daun violet'], ['Cedar', 'Sandalwood', 'Amber']],
    Analis: ['Clean Woody', ['Bergamot', 'Grapefruit', 'Lada merah muda'], ['Sage', 'Iris', 'Geranium'], ['Vetiver', 'Cedar', 'Musk']],
    Diplomat: ['Soft Floral Green', ['Pir', 'Mandarin', 'Daun hijau'], ['Melati', 'Teh putih', 'Peony'], ['White musk', 'Sandalwood', 'Amber']],
    Penjaga: ['Classic Citrus Aromatic', ['Lemon', 'Bergamot', 'Neroli'], ['Lavender', 'Rosemary', 'Pala'], ['Oakmoss', 'Cedar', 'Tonka']],
    Penjelajah: ['Fresh Aquatic Citrus', ['Jeruk nipis', 'Mint', 'Yuzu'], ['Aroma laut', 'Jahe', 'Basil'], ['Driftwood', 'Musk', 'Amber ringan']]
  };

  const TRAVEL = [
    ['Musim semi', '10–18°C', 'jacket', 'pants', ['Atasan lengan panjang', 'Jaket tahan air ringan', 'Celana panjang', 'Sepatu nyaman'], '2–3 lapis'],
    ['Musim panas', '25–32°C', 'tee', 'shorts', ['Katun atau linen', 'Celana atau rok ringan', 'Topi dan kacamata hitam', 'Sepatu berpori'], '1–2 lapis'],
    ['Musim gugur', '8–16°C', 'sweater', 'pants', ['Sweater rajut', 'Jaket tahan angin', 'Celana panjang', 'Boots atau sneakers'], '2–3 lapis'],
    ['Musim dingin', '-5–5°C', 'coat', 'pants', ['Baselayer thermal', 'Fleece atau sweater', 'Jaket insulasi', 'Syal, sarung tangan, boots'], '3 lapis atau lebih']
  ];

  const SHAPE_NOTES = {
    oval: 'Panjang sedikit lebih besar dari lebar dengan kontur seimbang.',
    bulat: 'Panjang dan lebar hampir sama dengan rahang lembut.',
    persegi: 'Dahi, pipi, dan rahang hampir sama lebar dengan sudut tegas.',
    hati: 'Dahi lebih lebar dan menyempit ke dagu.',
    lonjong: 'Wajah terlihat jelas lebih panjang daripada lebarnya.',
    berlian: 'Tulang pipi menjadi bagian terlebar.'
  };
  const COLLAR = {
    oval: 'Hampir semua kerah cocok; pilih kerah sedang.', bulat: 'V-neck dan kerah runcing memberi kesan memanjang.',
    persegi: 'Kerah bulat atau lembut mengimbangi rahang tegas.', hati: 'Kerah bulat atau boat neck mengisi area bawah wajah.',
    lonjong: 'Crew neck dan kerah lebar memberi kesan lebih lebar.', berlian: 'Kerah lebar atau scoop neck menyeimbangkan pipi.'
  };

  const api = { SEASONS: SEASONS, NEUTRALS: NEUTRALS, METALS: METALS, GENDER: GENDER, SKIN: SKIN, SCENT: SCENT, TRAVEL: TRAVEL, SHAPE_NOTES: SHAPE_NOTES, COLLAR: COLLAR };
  if (typeof module !== 'undefined') module.exports = api;
  else root.StyleData = api;
})(this);
