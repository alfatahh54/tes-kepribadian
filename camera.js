/* Ambil foto dari kamera depan atau belakang. Gambar hanya diproses di perangkat. */
(function () {
  let box = null;
  let stream = null;
  let request = 0; // menandai permintaan kamera terbaru

  function stop() {
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
    stream = null;
  }
  function close() {
    request++;
    stop();
    if (box) box.remove();
    box = null;
  }

  function start(facing, onPhoto) {
    close();
    const mine = ++request;
    box = document.createElement('div');
    box.className = 'camera no-print';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Kamera');
    box.innerHTML = '<video autoplay playsinline muted></video><p role="status">Membuka kamera…</p><div class="actions">' +
      '<button data-a="shot" disabled>Ambil foto</button><button data-a="switch" class="secondary">Ganti kamera</button>' +
      '<button data-a="close" class="secondary">Tutup</button></div>';
    document.body.appendChild(box);

    const video = box.querySelector('video');
    const status = box.querySelector('p');
    const shot = box.querySelector('[data-a="shot"]');
    let mirror = facing === 'user';
    box.querySelector('[data-a="close"]').onclick = close;
    box.querySelector('[data-a="switch"]').onclick = function () {
      start(facing === 'user' ? 'environment' : 'user', onPhoto);
    };

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      status.textContent = 'Kamera tidak tersedia. Buka lewat HTTPS atau localhost, atau pilih foto dari file.';
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 960 } } })
      .then(function (s) {
        if (mine !== request) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        stream = s;
        // Perangkat bisa memberi kamera lain dari yang diminta (mis. laptop).
        const actual = s.getVideoTracks()[0].getSettings().facingMode;
        if (actual) mirror = actual === 'user';
        video.classList.toggle('mirror', mirror);
        video.onloadedmetadata = function () {
          shot.disabled = false;
          status.textContent = (facing === 'user' ? 'Kamera depan' : 'Kamera belakang') + ' diminta. Posisikan wajah lurus dan terang.';
        };
        video.srcObject = s;
      })
      .catch(function (e) {
        if (mine !== request) return;
        status.textContent = e.name === 'NotAllowedError'
          ? 'Izin kamera ditolak. Izinkan kamera di pengaturan browser, atau pilih foto dari file.'
          : 'Kamera tidak bisa dibuka. Pastikan tidak dipakai aplikasi lain, atau pilih foto dari file.';
      });

    shot.onclick = function () {
      const c = document.createElement('canvas');
      c.width = video.videoWidth;
      c.height = video.videoHeight;
      const g = c.getContext('2d');
      if (mirror) { g.translate(c.width, 0); g.scale(-1, 1); } // sama dengan pratinjau
      g.drawImage(video, 0, 0);
      c.toBlob(function (blob) {
        close();
        onPhoto(blob);
      }, 'image/png');
    };
  }

  window.addEventListener('pagehide', close);
  window.Camera = {
    buttons: '<div class="actions"><button data-cam="user">Kamera depan</button><button data-cam="environment">Kamera belakang</button></div>',
    bind: function (onPhoto) {
      Array.prototype.forEach.call(document.querySelectorAll('[data-cam]'), function (b) {
        b.onclick = function () { start(b.getAttribute('data-cam'), onPhoto); };
      });
    }
  };
})();
