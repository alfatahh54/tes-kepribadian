/* Ilustrasi dan ikon SVG buatan sendiri. */
(function () {
  const ICONS = {
    leaf: 'M5 19c0-9 6-14 15-14 0 9-5 14-13 14M5 21c2-6 6-9 10-11', star: 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.8 6.4 20l1.3-6.2L3 9.5l6.3-.7z',
    heart: 'M12 20S3 14.5 3 8.8C3 6 5 4 7.6 4c1.8 0 3.4 1 4.4 2.6C13 5 14.600 4 16.400 4 19 4 21 6 21 8.800 21 14.500 12 20 12 20z',
    chat: 'M4 5h16v11H10l-5 4v-4H4z', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.300 1 2.100h5c0-.8.400-1.600 1-2.100A6 6 0 0 0 12 3z',
    people: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 2.700-6 6-6s6 2 6 6M16 11a2.500 2.500 0 1 0 0-5M17 14c3 .3 5 2.300 5 6',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2', target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    check: 'M5 12.500l4.500 4.500L19 7', eye: 'M2 12s3.500-6 10-6 10 6 10 6-3.500 6-10 6S2 12 2 12zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
    book: 'M12 6c-2-1.500-5-2-9-1.500v14c4-.5 7 0 9 1.500 2-1.500 5-2 9-1.500v-14c-4-.5-7 0-9 1.500zM12 6v14',
    bolt: 'M13 2L5 14h6l-1 8 8-12h-6z', home: 'M3 11l9-7 9 7M6 10v10h12V10', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',
    scale: 'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', warn: 'M12 3l10 18H2zM12 10v5M12 18v.100'
  };
  function icon(name) {
    return '<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[name] + '"/></svg></span>';
  }

  const SKIN = '#f2c29b', HAIR = '#4a2f27', LEAF = '#6f9a76';
  function person(x, y, shirt, long, glasses) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      (long ? '<path d="M-27 -4C-34 -48 34 -48 27 -4L31 34Q0 46 -31 34Z" fill="' + HAIR + '"/>' : '') +
      '<path d="M-34 92C-34 40 -16 26 0 26S34 40 34 92Z" fill="' + shirt + '"/><rect x="-6" y="14" width="12" height="16" rx="5" fill="' + SKIN + '"/>' +
      '<circle r="22" fill="' + SKIN + '"/>' +
      (long ? '<path d="M-23 -2C-24 -30 24 -30 23 -2C10 -6 4 -16 -2 -18C-6 -10 -14 -4 -23 -2Z" fill="' + HAIR + '"/>'
            : '<g fill="' + HAIR + '"><circle cx="-15" cy="-14" r="10"/><circle cx="0" cy="-20" r="12"/><circle cx="15" cy="-14" r="10"/></g>') +
      '<g fill="#3a2a22"><circle cx="-8" cy="1" r="2.2"/><circle cx="8" cy="1" r="2.2"/></g>' +
      '<path d="M-7 9Q0 15 7 9" fill="none" stroke="#9a4b3c" stroke-width="2" stroke-linecap="round"/>' +
      '<g fill="#e8928055"><circle cx="-14" cy="7" r="4"/><circle cx="14" cy="7" r="4"/></g>' +
      (glasses ? '<g fill="none" stroke="#3a2a22" stroke-width="1.6"><circle cx="-8" cy="1" r="7"/><circle cx="8" cy="1" r="7"/><path d="M-1 1h2"/></g>' : '') + '</g>';
  }
  function plant(x, y, s) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><path d="M-14 0h28l-4 30h-20z" fill="#b9714f"/><g fill="' + LEAF + '"><ellipse cx="-12" cy="-18" rx="8" ry="20" transform="rotate(-32 -12 -18)"/><ellipse cx="12" cy="-18" rx="8" ry="20" transform="rotate(32 12 -18)"/><ellipse cy="-30" rx="9" ry="24"/></g></g>';
  }
  const PROPS = {
    book: '<path d="M150 150q20-10 38 0 18-10 38 0v-34q-20-10-38 0-18-10-38 0z" fill="#fff" stroke="#8a6a55" stroke-width="2"/>',
    laptop: '<path d="M158 112h60v38h-60z" fill="#c9ced6"/><path d="M148 150h80l-6 8h-68z" fill="#9aa1ab"/>',
    board: '<rect x="146" y="30" width="88" height="66" rx="4" fill="#fff" stroke="#b89773" stroke-width="3"/><g fill="#f3c65f"><rect x="156" y="42" width="18" height="16"/><rect x="182" y="62" width="18" height="16"/></g><rect x="208" y="42" width="18" height="16" fill="#8fb3d9"/>',
    table: '<ellipse cx="188" cy="150" rx="62" ry="9" fill="#a8764f"/><path d="M186 156h6v28h-6z" fill="#8a5f3d"/><rect x="164" y="132" width="14" height="15" rx="3" fill="#fff"/><rect x="200" y="132" width="14" height="15" rx="3" fill="#fff"/>',
    heart: '<path d="M188 58s-22-13-22-28c0-14 18-17 22-5 4-12 22-9 22 5 0 15-22 28-22 28z" fill="#e0707a"/>',
    home: '<path d="M150 82l42-32 42 32v52h-84z" fill="#f4e3c8"/><path d="M142 86l50-40 50 40" fill="none" stroke="#b9714f" stroke-width="8"/><rect x="182" y="104" width="20" height="30" fill="#8a5f3d"/>',
    coins: '<g fill="#e5b84c" stroke="#a9812a"><ellipse cx="190" cy="152" rx="22" ry="7"/><ellipse cx="190" cy="143" rx="22" ry="7"/><ellipse cx="190" cy="134" rx="22" ry="7"/></g>' + '<path d="M190 118v-24M190 104q-18-2-18-18 18 0 18 18q0-24 20-26 0 20-20 22" fill="#6f9a76" stroke="#4f7a58" stroke-width="2"/>',
    hill: '<path d="M60 184q80-90 200-30v30z" fill="#a9c79d"/><circle cx="206" cy="42" r="18" fill="#f6d57a"/><path d="M222 148v-40M222 108l30 10-30 10" fill="#e0707a" stroke="#8a5f3d" stroke-width="3"/>',
    calendar: '<rect x="152" y="40" width="74" height="76" rx="6" fill="#fff" stroke="#8a97a8" stroke-width="2"/><path d="M152 60h74" stroke="#e0707a" stroke-width="12"/><path d="M164 82l6 6 12-12M192 82h22M164 102h50" fill="none" stroke="#5d7d62" stroke-width="3"/>',
    moon: '<rect x="150" y="26" width="76" height="82" rx="38" fill="#34406b"/><path d="M196 44a18 18 0 1 0 14 28 15 15 0 0 1-14-28z" fill="#f6e29a"/>',
    friends: person(205, 92, '#d9a441', true, false)
  };
  // Satu atau dua tokoh di kiri dan benda sesuai tema di kanan.
  function scene(prop, tint, duo) {
    return '<svg class="art" viewBox="0 0 260 190" role="img" aria-label="Ilustrasi">' +
      '<path d="M20 120C10 50 70 6 140 14S258 60 248 124 190 190 110 184 28 170 20 120Z" fill="' + tint + '" opacity=".16"/>' +
      (prop === 'home' || prop === 'hill' ? PROPS[prop] : '') +
      person(duo ? 62 : 90, 94, tint, true, false) + (duo ? person(124, 90, '#5c7fb5', false, true) : '') +
      (prop !== 'home' && prop !== 'hill' ? PROPS[prop] : '') + plant(26, 156, 0.9) + '</svg>';
  }

  window.MbtiArt = { icon: icon, scene: scene };
})();
