/* Modul kacamata: klasifikasi bentuk wajah dan saran bingkai. */
(function (root) {
  const POINTS = [
    'Tengah garis rambut (puncak dahi)', 'Ujung bawah dagu',
    'Tepi dahi sebelah kiri foto', 'Tepi dahi sebelah kanan foto',
    'Tulang pipi paling lebar, kiri', 'Tulang pipi paling lebar, kanan',
    'Sudut rahang kiri', 'Sudut rahang kanan',
    'Tengah mata kiri', 'Tengah mata kanan'
  ];
  const FRAMES = { kotak: 'Kotak / persegi panjang', bulat: 'Bulat', oval: 'Oval', cateye: 'Cat-eye', aviator: 'Aviator', browline: 'Browline',
    wayfarer: 'Wayfarer', geometris: 'Geometris (heksagon)', besar: 'Oversized', setengah: 'Setengah bingkai' };
  const SHAPES = {
    oval: { name: 'Oval', why: 'Proporsi seimbang, sehingga banyak model cocok. Jaga lebar bingkai sebanding dengan lebar wajah.', best: ['kotak', 'aviator', 'browline'], avoid: 'Bingkai yang jauh lebih lebar dari wajah.' },
    bulat: { name: 'Bulat', why: 'Garis tegas dan bersudut memberi kesan wajah lebih panjang dan berstruktur.', best: ['kotak', 'browline', 'cateye'], avoid: 'Bingkai bulat kecil.' },
    persegi: { name: 'Persegi', why: 'Lengkungan melunakkan garis rahang yang tegas.', best: ['bulat', 'oval', 'aviator'], avoid: 'Bingkai kotak dengan sudut tajam.' },
    hati: { name: 'Hati', why: 'Bingkai ringan atau melebar di bawah menyeimbangkan dahi yang lebar.', best: ['oval', 'aviator', 'bulat'], avoid: 'Bingkai yang tebal dan penuh hiasan di bagian atas.' },
    lonjong: { name: 'Lonjong', why: 'Bingkai berlensa tinggi dan berkesan lebar membuat wajah tampak lebih proporsional.', best: ['bulat', 'browline', 'aviator'], avoid: 'Bingkai kecil dan sempit.' },
    berlian: { name: 'Berlian', why: 'Penekanan pada garis alis mengimbangi tulang pipi yang lebar.', best: ['cateye', 'oval', 'browline'], avoid: 'Bingkai sempit yang lebih kecil dari tulang pipi.' }
  };

  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function measure(p) {
    return { length: dist(p[0], p[1]), forehead: dist(p[2], p[3]), cheek: dist(p[4], p[5]), jaw: dist(p[6], p[7]) };
  }
  // Ambang perkiraan, belum dikalibrasi.
  function classify(m) {
    const ratio = m.length / Math.max(m.forehead, m.cheek, m.jaw);
    if (ratio >= 1.5) return 'lonjong';
    if (m.cheek >= m.forehead * 1.15 && m.cheek >= m.jaw * 1.25) return 'berlian';
    if (m.forehead >= m.jaw * 1.25) return 'hati';
    if (ratio < 1.3) return m.jaw / m.cheek >= 0.85 ? 'persegi' : 'bulat';
    return 'oval';
  }

  const api = { POINTS: POINTS, FRAMES: FRAMES, SHAPES: SHAPES, measure: measure, classify: classify };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Glasses = api;
})(this);
