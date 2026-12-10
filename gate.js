/*
 * Kunci laporan dengan satu kode akses tetap.
 * Catatan: pemeriksaan berjalan di browser, jadi hanya menahan pengguna biasa, bukan pengamanan yang kuat.
 * Ganti kode: jalankan  node set-code.js KODE-BARU
 */
(function () {
  const HASH = '1fe4b5e47e13c299cba103ffc1b0ec3da411ef348962e73d24d3961701b71e90';
  const KEY = 'akses-laporan';

  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buffer) {
      return Array.prototype.map.call(new Uint8Array(buffer), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  function unlocked() {
    try { return sessionStorage.getItem(KEY) === HASH; } catch (e) { return false; }
  }

  // Jalankan open() setelah kode benar. Sekali benar, berlaku sampai tab ditutup.
  function gate(open, back) {
    if (unlocked()) return open();
    const app = document.getElementById('app');
    app.className = '';
    app.innerHTML = '<form class="gate" id="gate"><h2>Masukkan kode akses</h2><p>Kode diperlukan untuk melihat dan mengunduh laporan.</p>' +
      '<input id="code" type="password" autocomplete="off" maxlength="40" aria-label="Kode akses" required>' +
      '<p id="gate-error" role="alert"></p><button>Buka laporan</button><p><a href="#" id="gate-back">&larr; Kembali</a></p></form>';
    const input = document.getElementById('code');
    const error = document.getElementById('gate-error');
    input.focus();
    document.getElementById('gate-back').onclick = function (e) { e.preventDefault(); back(); };
    document.getElementById('gate').onsubmit = function (e) {
      e.preventDefault();
      if (!window.crypto || !crypto.subtle) {
        error.textContent = 'Buka halaman ini lewat HTTPS atau localhost.';
        return;
      }
      sha256(input.value.trim().toUpperCase()).then(function (hash) {
        if (hash !== HASH) {
          error.textContent = 'Kode salah. Coba lagi.';
          input.select();
          return;
        }
        try { sessionStorage.setItem(KEY, HASH); } catch (err) { /* kode diminta lagi lain kali */ }
        open();
      });
    };
  }

  window.Gate = gate;
})();
