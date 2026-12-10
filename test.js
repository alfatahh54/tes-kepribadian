// Jalankan: node test.js
const assert = require('assert');
const data = require('./data');
const { score, alternatives } = require('./scoring');

assert.strictEqual(data.QUESTIONS.length, 40);
data.DIMENSIONS.forEach(d => {
  [d.a, d.b].forEach(p =>
    assert.strictEqual(data.QUESTIONS.filter(q => q.dim === d.key && q.pole === p).length, 5, d.key + p));
});

// Semua 16 tipe bisa dihasilkan dan punya profil lengkap.
for (let m = 0; m < 16; m++) {
  const want = data.DIMENSIONS.map((d, i) => (m >> i) & 1 ? d.b : d.a).join('');
  const answers = data.QUESTIONS.map(q => want.includes(q.pole) ? 2 : -2);
  assert.strictEqual(score(answers, data).type, want);
  const t = data.TYPES[want];
  assert.ok(t && t.name && t.summary && t.env && t.c.length === 5, want);
}

const neutral = score(data.QUESTIONS.map(() => 0), data);
assert.strictEqual(neutral.type, 'INFP');
assert.ok(neutral.dims.every(x => x.tie && x.pctA === 50));
assert.strictEqual(alternatives(neutral).length, 4);
assert.throws(() => score(data.QUESTIONS.map(() => null), data));

console.log('Semua tes lulus');

// Materi laporan lengkap untuk ke-16 tipe.
const I = require('./insights');
Object.keys(data.TYPES).forEach(k => {
  const d = I.DETAIL[k];
  assert.ok(d && d.recovery && d.majors.length && d.skills.length && I.group(k), k);
  assert.ok(I.stack(k).every(f => I.FUNCTIONS[f]), k);
});
assert.deepStrictEqual(I.stack('INTJ'), ['Ni', 'Te', 'Fi', 'Se']);
assert.deepStrictEqual(I.stack('ENFP'), ['Ne', 'Fi', 'Te', 'Si']);
assert.deepStrictEqual(I.stack('ISTP'), ['Ti', 'Se', 'Ni', 'Fe']);
assert.deepStrictEqual(I.stack('ESFJ'), ['Fe', 'Si', 'Ne', 'Ti']);
console.log('Materi laporan lengkap');

const careers = require('./careers');
Object.keys(data.TYPES).forEach(k => data.TYPES[k].c.forEach(c =>
  assert.ok(careers[c[0]] && careers[c[0]].length === 3, 'rincian karier: ' + c[0])));
'EISNTFJP'.split('').forEach(l => assert.strictEqual(I.MORE[l].length, 3, l));
console.log('Rincian karier lengkap');

const color = require('./color');
assert.ok(Math.abs(color.toLab([255, 255, 255]).L - 100) < 0.1);
assert.strictEqual(color.analyze([224, 180, 130]).key, 'hangat');
assert.strictEqual(color.analyze([220, 165, 160]).key, 'sejuk');
assert.strictEqual(color.analyze([200, 150, 125]).key, 'netral');
assert.strictEqual(color.analyze([90, 60, 45]).depth.name, 'Dalam (gelap)');
assert.ok(color.isSkin(200, 150, 120) && color.isSkin(110, 75, 55));
assert.ok(!color.isSkin(30, 90, 200) && !color.isSkin(255, 255, 255));
Object.keys(color.TONES).forEach(k => color.outfits(color.TONES[k]).forEach(o => assert.ok(o.colors.every(Boolean))));
console.log('Cek warna lulus');

Object.keys(data.TYPES).forEach(k => assert.ok(color.STYLES[I.group(k).name], 'gaya ' + k));
console.log('Gabungan gaya lulus');

const G = require('./glasses');
const face = (length, forehead, cheek, jaw) => G.classify({ length, forehead, cheek, jaw });
assert.strictEqual(face(160, 90, 100, 80), 'lonjong');
assert.strictEqual(face(135, 85, 100, 75), 'berlian');
assert.strictEqual(face(135, 100, 102, 75), 'hati');
assert.strictEqual(face(120, 95, 100, 90), 'persegi');
assert.strictEqual(face(120, 90, 100, 80), 'bulat');
assert.strictEqual(face(140, 90, 100, 82), 'oval');
Object.values(G.SHAPES).forEach(s => assert.ok(s.best.every(k => G.FRAMES[k])));
console.log('Kacamata lulus');

const SD = require('./style-data');
const W = require('./garments');
Object.values(SD.GENDER).forEach(g => {
  Object.keys(G.SHAPES).forEach(k => assert.strictEqual(g.hair[k].length, 6, k));
  Object.values(g.outfits).forEach(rows => rows.forEach(o => o.slice(1).forEach(s => assert.ok(W.SHAPES[s], s))));
  g.capsule.forEach(c => assert.ok(W.SHAPES[c[1]], c[1]));
});
SD.TRAVEL.forEach(t => assert.ok(W.SHAPES[t[2]] && W.SHAPES[t[3]]));
Object.keys(color.STYLES).forEach(k => assert.ok(SD.SCENT[k], k));
Object.keys(color.TONES).forEach(k => assert.ok(SD.SEASONS[k].length === 3 && SD.NEUTRALS[k] && SD.METALS[k]));
console.log('Materi Laporan Gaya lulus');
Object.keys(G.FRAMES).forEach(k => assert.ok(G.SIZES[k], 'ukuran ' + k));
console.log('Model pasaran lulus');

const MB = require('./mbti-data');
const keys = a => Object.keys(MB.L[a]).sort().join();
[['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']].forEach(p => assert.strictEqual(keys(p[0]), keys(p[1]), p.join('/')));
Object.keys(data.TYPES).forEach(k => assert.ok(MB.GROUPS[k[1] === 'N' ? 'N' + k[2] : 'S' + k[3]], k));
console.log('Materi laporan 22 halaman lulus');
