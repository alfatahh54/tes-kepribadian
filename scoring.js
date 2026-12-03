/* Perhitungan skor. Jawaban bernilai -2 (sangat tidak setuju) s.d. 2 (sangat setuju). */
(function (root) {
  function score(answers, data) {
    if (answers.length !== data.QUESTIONS.length ||
        answers.some(function (v) { return [-2, -1, 0, 1, 2].indexOf(v) === -1; })) {
      throw new Error('Jawaban belum lengkap atau tidak valid');
    }
    const dims = data.DIMENSIONS.map(function (d) {
      let total = 0;
      let max = 0;
      data.QUESTIONS.forEach(function (q, i) {
        if (q.dim !== d.key) return;
        total += q.pole === d.a ? answers[i] : -answers[i];
        max += 2;
      });
      const pctA = Math.round(((total + max) / (2 * max)) * 100);
      // Seri (50:50) memakai huruf kedua (I, N, F, P) dan ditandai di laporan.
      const letter = total > 0 ? d.a : d.b;
      return { dim: d, letter: letter, pctA: pctA, pctB: 100 - pctA, tie: total === 0 };
    });
    return { type: dims.map(function (x) { return x.letter; }).join(''), dims: dims };
  }

  // Tipe alternatif: balik huruf pada dimensi yang selisihnya tipis (<= 55:45).
  function alternatives(result) {
    return result.dims
      .map(function (x, i) {
        if (Math.abs(x.pctA - 50) > 5) return null;
        const other = x.letter === x.dim.a ? x.dim.b : x.dim.a;
        return result.type.slice(0, i) + other + result.type.slice(i + 1);
      })
      .filter(Boolean);
  }

  const api = { score: score, alternatives: alternatives };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Scoring = api;
})(this);
