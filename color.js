/* Cek warna & gaya berdasarkan warna kulit. */
(function (root) {
  const TONES = {
    hangat: { name: 'Hangat (warm)', metal: 'Emas, kuningan, tembaga',
      best: [['Terakota', '#c0603f'], ['Mustard', '#c99a1e'], ['Zaitun', '#6b7236'], ['Cokelat karamel', '#9a5b2c'], ['Krem', '#f1e3c2'], ['Merah bata', '#a8382c'], ['Teal hangat', '#1f7a70'], ['Koral', '#e8795a']],
      avoid: [['Pink kebiruan', '#d94f9a'], ['Abu es', '#c9d3de'], ['Biru es', '#cfe4f7']] },
    sejuk: { name: 'Sejuk (cool)', metal: 'Perak, platinum, emas putih',
      best: [['Navy', '#1f2f5c'], ['Biru royal', '#2f55b8'], ['Zamrud', '#0f7a5a'], ['Ungu plum', '#6e2f6b'], ['Merah ceri', '#b01e48'], ['Abu arang', '#454a55'], ['Putih bersih', '#ffffff'], ['Pink mawar', '#d56a91']],
      avoid: [['Oranye', '#e8801c'], ['Mustard', '#c99a1e'], ['Cokelat kekuningan', '#a67c35']] },
    netral: { name: 'Netral', metal: 'Emas, perak, atau rose gold',
      best: [['Dusty pink', '#c98b8f'], ['Sage', '#8ea48a'], ['Teal', '#1d6f78'], ['Navy', '#26365e'], ['Taupe', '#8d7b6c'], ['Putih gading', '#f6f1e4'], ['Merah anggur', '#7d2438'], ['Biru denim', '#4a6fa0']],
      avoid: [['Kuning neon', '#e6ff1f'], ['Oranye neon', '#ff6a13']] }
  };

  const DEPTH = [
    { name: 'Terang', tip: 'Warna sedang hingga tua memberi kontras. Bila memakai pastel, tambahkan aksen yang lebih gelap.' },
    { name: 'Sedang (sawo matang)', tip: 'Warna kaya dan pekat biasanya menonjolkan kulit. Warna yang mirip warna kulit bisa diberi aksen terang.' },
    { name: 'Dalam (gelap)', tip: 'Warna cerah, permata, dan putih memberi kontras yang kuat. Warna gelap kusam bisa dipadukan dengan aksen cerah.' }
  ];

  // sRGB (0-255) -> CIELAB (D65).
  function toLab(rgb) {
    const c = rgb.map(function (v) {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    const f = function (t) { return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; };
    const x = f((0.4124 * c[0] + 0.3576 * c[1] + 0.1805 * c[2]) / 0.95047);
    const y = f(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
    const z = f((0.0193 * c[0] + 0.1192 * c[1] + 0.9505 * c[2]) / 1.08883);
    return { L: 116 * y - 16, a: 500 * (x - y), b: 200 * (y - z) };
  }

  // Penyaring kasar piksel kulit (ruang warna YCbCr).
  function isSkin(r, g, b) {
    const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
    const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
    return cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173;
  }

  // Ambang perkiraan: sudut rona kulit besar = kekuningan (hangat), kecil = kemerahan (sejuk).
  function analyze(rgb) {
    const lab = toLab(rgb);
    const hue = Math.atan2(lab.b, lab.a) * 180 / Math.PI;
    const key = hue >= 60 ? 'hangat' : hue <= 50 ? 'sejuk' : 'netral';
    const depth = lab.L >= 65 ? 0 : lab.L >= 45 ? 1 : 2;
    return { key: key, tone: TONES[key], depth: DEPTH[depth], hue: hue, L: lab.L };
  }

  // Padanan busana: warna diambil dari palet "best".
  function outfits(tone) {
    const b = tone.best;
    const pick = function (title, i, j) { return { title: title, colors: [b[i], b[j]] }; };
    if (tone === TONES.hangat) return [pick('Formal / wawancara', 3, 4), pick('Kerja harian', 2, 4), pick('Santai', 0, 6)];
    if (tone === TONES.sejuk) return [pick('Formal / wawancara', 0, 6), pick('Kerja harian', 5, 1), pick('Santai', 2, 6)];
    return [pick('Formal / wawancara', 3, 5), pick('Kerja harian', 4, 5), pick('Santai', 1, 7)];
  }

  // Gaya berdasarkan kelompok tipe; warna tetap dari analisis kulit.
  const STYLES = {
    Analis: { style: 'Minimalis dan terstruktur', items: 'Potongan tegas, warna polos, sedikit aksesori.' },
    Diplomat: { style: 'Lembut dan ekspresif', items: 'Bahan yang jatuh, lapisan ringan, satu aksesori bermakna.' },
    Penjaga: { style: 'Klasik dan rapi', items: 'Kemeja, blazer, dan potongan yang tidak lekang waktu.' },
    Penjelajah: { style: 'Kasual dan dinamis', items: 'Pakaian nyaman untuk bergerak dengan satu aksen warna berani.' }
  };
  const SAVED = 'cek-warna-hasil-v1';

  // Hanya undertone dan tingkat kedalaman yang disimpan, bukan foto.
  function saveResult(x) {
    try {
      if (x) localStorage.setItem(SAVED, JSON.stringify({ key: x.key, depth: DEPTH.indexOf(x.depth) }));
      else localStorage.removeItem(SAVED);
    } catch (e) { /* abaikan */ }
  }
  function loadResult() {
    try {
      const s = JSON.parse(localStorage.getItem(SAVED));
      if (s && TONES[s.key] && DEPTH[s.depth]) return { key: s.key, tone: TONES[s.key], depth: DEPTH[s.depth] };
    } catch (e) { /* abaikan */ }
    return null;
  }

  const api = { STYLES: STYLES, saveResult: saveResult, loadResult: loadResult, TONES: TONES, toLab: toLab, isSkin: isSkin, analyze: analyze, outfits: outfits };
  if (typeof module !== 'undefined') module.exports = api;
  else root.ColorStyle = api;
})(this);
