/* Unduh laporan sebagai satu file HTML mandiri (bisa dibuka tanpa server dan internet). */
(function () {
  function css(file) {
    return fetch(file).then(function (r) {
      if (!r.ok) throw new Error(file);
      return r.text();
    }).catch(function () {
      // Cadangan bila halaman dibuka langsung dari file: baca aturan yang sudah dimuat.
      const sheet = Array.prototype.filter.call(document.styleSheets, function (s) { return s.href && s.href.split('/').pop() === file; })[0];
      return Array.prototype.map.call(sheet.cssRules, function (r) { return r.cssText; }).join('\n');
    });
  }

  function download(options) {
    return Promise.all(options.styles.map(css)).then(function (texts) {
      const doc = document.getElementById('doc').cloneNode(true);
      doc.style.zoom = '';
      const html = '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=826">' +
        '<title>' + options.title + '</title><style>' + texts.join('\n') + '</style></head><body><main class="' + (options.mainClass || '') + '">' +
        doc.outerHTML + '</main></body></html>';
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      link.download = options.name.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') + '.html';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    }).catch(function () {
      window.alert('Laporan tidak bisa diunduh di browser ini. Gunakan "Cetak / Simpan PDF".');
    });
  }

  window.Download = download;
})();
