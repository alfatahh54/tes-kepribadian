/* Deteksi titik wajah dengan MediaPipe (dijalankan di perangkat). */
(function () {
  // Urutannya sama dengan Glasses.POINTS.
  const LANDMARKS = [10, 152, 54, 284, 234, 454, 172, 397, 468, 473];
  let detector = null;

  function load() {
    if (!detector) {
      const base = new URL('vendor/mediapipe/', document.baseURI).href;
      detector = import(base + 'vision_bundle.mjs').then(function (v) {
        return v.FilesetResolver.forVisionTasks(base + 'wasm').then(function (files) {
          return v.FaceLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: base + 'face_landmarker.task' }, runningMode: 'IMAGE', numFaces: 2 });
        });
      });
      detector.catch(function () { detector = null; });
    }
    return detector;
  }

  function points(face, width, height) {
    const list = LANDMARKS.map(function (i) { return { x: face[i].x * width, y: face[i].y * height }; });
    // Titik teratas model berada di bawah garis rambut, jadi diperpanjang sedikit (perkiraan).
    const top = list[0], chin = list[1];
    list[0] = { x: top.x + (top.x - chin.x) * 0.1, y: top.y + (top.y - chin.y) * 0.1 };
    return list;
  }

  window.Face = { load: load, points: points };
})();
