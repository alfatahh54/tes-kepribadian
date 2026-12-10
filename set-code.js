// Ganti kode akses laporan: node set-code.js KODE-BARU
const fs = require('fs');
const path = require('path');
const code = (process.argv[2] || '').trim().toUpperCase();
if (code.length < 6) {
  console.error('Kode minimal 6 karakter. Contoh: node set-code.js PETA-2026');
  process.exit(1);
}
const file = path.join(__dirname, 'gate.js');
const hash = require('crypto').createHash('sha256').update(code).digest('hex');
fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/const HASH = '[0-9a-f]{64}';/, "const HASH = '" + hash + "';"));
console.log('Kode akses diganti.');
