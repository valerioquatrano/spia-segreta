/* Le 36 figure del cilindro (elenco di EIN-4195), in cartone 3D: modelli veri dove ci sono, forme semplici per il resto.
   FIGURE.tabella[riga 0..5][segno 0..5] = nome; FIGURE.fai(nome, THREE, modello) = gruppo 3D. */
window.FIGURE = (() => {
  const tabella = [
    ['luna', 'chiave', 'gatto', 'porta', 'barca', 'orso'],
    ['cappello', 'occhiali', 'ombrello', 'scogli', 'su', 'giu'],
    ['destra', 'vortice', 'isola', 'ghiaccio', 'maschera', 'sinistra'],
    ['teschio', 'nave', 'faro', 'fiocco', 'relitto', 'stella'],
    ['vulcano', 'molo', 'bandierina', 'radio', 'bussola', 'lucchetto'],
    ['lettera', 'ancora', 'corona', 'cannocchiale', 'fiamma', 'orologio']];
  let T, M;
  const mat = c => new T.MeshStandardMaterial({ color: c, roughness: .6, metalness: .05 });
  function pz(g, geo, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const m = new T.Mesh(geo, mat(c)); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; }
  const box = (g, w, h, d, c, ...p) => pz(g, new T.BoxGeometry(w, h, d), c, ...p);
  const cil = (g, a, b, h, c, x, y, z, rx, ry, rz, n = 20) => pz(g, new T.CylinderGeometry(a, b, h, n), c, x, y, z, rx, ry, rz);
  const palla = (g, r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = pz(g, new T.SphereGeometry(r, 20, 14), c, x, y, z); m.scale.set(sx, sy, sz); return m; };
  const cono = (g, r, h, c, x, y, z, rx, ry, rz, n = 20) => pz(g, new T.ConeGeometry(r, h, n), c, x, y, z, rx, ry, rz);
  const anello = (g, r, t, c, x, y, z, rx, ry, rz, arco = Math.PI * 2) => pz(g, new T.TorusGeometry(r, t, 10, 30, arco), c, x, y, z, rx, ry, rz);
  function piatta(g, punti, c, sp = .35, buco) {
    const s = new T.Shape(); punti.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
    if (buco) for (const b of buco) { const h = new T.Path(); h.absarc(b[0], b[1], b[2], 0, 7); s.holes.push(h); }
    const geo = new T.ExtrudeGeometry(s, { depth: sp, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }); geo.translate(0, 0, -sp / 2);
    return pz(g, geo, c);
  }
  const GIALLO = 0xffc61a, ROSSO = 0xe23b32, BLU = 0x2f7fe0, VERDE = 0x2fae4e, LEGNO = 0x9a5b2c, SCURO = 0x2c2c2c, BIANCO = 0xf6f4ee, GRIGIO = 0x8d96a3, ARANCIO = 0xf58a1f, VIOLA = 0x8a4fd0;
  const FRECCIA = [[-.35, -1], [.35, -1], [.35, .05], [.9, .05], [0, 1.1], [-.9, .05], [-.35, .05]];
  const freccia = (g, a) => { const m = piatta(g, FRECCIA, VERDE); m.rotation.z = a; };
  const stella = (r1, r2, n) => Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * 6.283 + 1.571, r = i % 2 ? r2 : r1; return [Math.cos(a) * r, Math.sin(a) * r]; });

  const F = {
    luna(g) { const p = []; for (let i = 0; i <= 20; i++) { const a = 1.1 + i / 20 * 4.1; p.push([Math.cos(a), Math.sin(a)]); } for (let i = 20; i >= 0; i--) { const a = 1.1 + i / 20 * 4.1; p.push([Math.cos(a) * .62 + .34, Math.sin(a) * .86 + .02]); } piatta(g, p, GIALLO); },
    chiave(g) { anello(g, .5, .19, GIALLO, -.75, 0, 0); box(g, 1.55, .28, .28, GIALLO, .5, 0, 0); box(g, .24, .5, .28, GIALLO, 1.15, -.34, 0); box(g, .24, .35, .28, GIALLO, .75, -.27, 0); },
    gatto(g) { palla(g, .85, ARANCIO, 0, 0, 0, 1, .9, .8); cono(g, .32, .6, ARANCIO, -.55, .75, 0, 0, 0, .35, 4); cono(g, .32, .6, ARANCIO, .55, .75, 0, 0, 0, -.35, 4); palla(g, .14, SCURO, -.32, .12, .66); palla(g, .14, SCURO, .32, .12, .66); palla(g, .1, ROSSO, 0, -.16, .72); box(g, .7, .04, .04, SCURO, -.55, -.22, .66, 0, 0, .15); box(g, .7, .04, .04, SCURO, .55, -.22, .66, 0, 0, -.15); },
    porta(g) { box(g, 1.3, 2, .2, LEGNO); box(g, .18, 2.3, .3, 0x5a3416, -.76, .08, 0); box(g, .18, 2.3, .3, 0x5a3416, .76, .08, 0); box(g, 1.7, .2, .3, 0x5a3416, 0, 1.14, 0); palla(g, .13, GIALLO, .38, -.05, .2); },
    barca(g) { g.add(M('ship-pirate-small', 0xff4b3a)); },
    orso(g) { palla(g, .85, LEGNO, 0, 0, 0, 1, 1, .8); palla(g, .33, LEGNO, -.66, .68, 0); palla(g, .33, LEGNO, .66, .68, 0); palla(g, .4, 0xe0b27a, 0, -.3, .55, 1, .8, .7); palla(g, .13, SCURO, -.3, .18, .66); palla(g, .13, SCURO, .3, .18, .66); palla(g, .14, SCURO, 0, -.17, .84); },
    cappello(g) { cil(g, 1.25, 1.25, .16, SCURO, 0, -.55, 0); cil(g, .72, .78, 1.3, SCURO, 0, .15, 0); cil(g, .8, .8, .28, ROSSO, 0, -.3, 0); },
    occhiali(g) { anello(g, .52, .13, GIALLO, -.66, 0, 0); anello(g, .52, .13, GIALLO, .66, 0, 0); box(g, .34, .14, .14, GIALLO, 0, .12, 0); const l = c => { const m = cil(g, .5, .5, .05, 0x9fdcff, c, 0, 0, Math.PI / 2); m.material.transparent = true; m.material.opacity = .55; }; l(-.66); l(.66); },
    ombrello(g) { pz(g, new T.SphereGeometry(1.15, 8, 8, 0, 6.283, 0, 1.35), VIOLA, 0, -.15, 0).material.side = T.DoubleSide; cil(g, .07, .07, 1.9, LEGNO, 0, -.2, 0); anello(g, .24, .08, LEGNO, .24, -1.15, 0, 0, 0, Math.PI, Math.PI); palla(g, .1, GIALLO, 0, 1.03, 0); },
    scogli(g) { g.add(M('rocks-b')); },
    su(g) { freccia(g, 0); }, giu(g) { freccia(g, Math.PI); }, destra(g) { freccia(g, -Math.PI / 2); }, sinistra(g) { freccia(g, Math.PI / 2); },
    vortice(g) { const p = []; for (let i = 0; i <= 90; i++) { const t = i / 90 * 15, r = .12 + i / 90 * 1.05; p.push(new T.Vector3(Math.cos(t) * r, Math.sin(t) * r, 0)); } pz(g, new T.TubeGeometry(new T.CatmullRomCurve3(p), 200, .13, 8), BLU); },
    isola(g) { const a = M('patch-sand-foliage'); g.add(a); const p = M('palm-detailed-straight'); p.position.y = .1; p.scale.multiplyScalar(1.1); g.add(p); },
    ghiaccio(g) { const c = (r, x, y, z, a) => { const m = pz(g, new T.OctahedronGeometry(r), 0xa9e4ff, x, y, z, 0, a, a / 3); m.scale.y = 1.55; m.material.flatShading = true; }; c(.75, 0, .2, 0, .4); c(.45, -.75, -.3, .2, 1.1); c(.5, .75, -.25, .1, -.5); box(g, 2.3, .22, 1, 0xdff5ff, 0, -1, 0); },
    maschera(g) { piatta(g, [[-1.3, .35], [-.7, .72], [0, .42], [.7, .72], [1.3, .35], [1.05, -.4], [.45, -.55], [0, -.15], [-.45, -.55], [-1.05, -.4]], 0xff4fa0, .25, [[-.56, .1, .26], [.56, .1, .26]]); cono(g, .2, .9, VIOLA, 1.2, .85, 0, 0, 0, -.5); },
    teschio(g) { palla(g, .85, BIANCO, 0, .2, 0); box(g, .9, .55, .9, BIANCO, 0, -.58, 0); palla(g, .24, SCURO, -.33, .12, .72); palla(g, .24, SCURO, .33, .12, .72); cono(g, .12, .2, SCURO, 0, -.22, .86, 0, 0, Math.PI, 3); for (const x of [-.22, 0, .22]) box(g, .05, .32, .06, SCURO, x, -.68, .46); },
    nave(g) { g.add(M('ship-pirate-medium')); },
    faro(g) { cil(g, .42, .62, .55, ROSSO, 0, -.9, 0); cil(g, .34, .42, .55, BIANCO, 0, -.35, 0); cil(g, .28, .34, .55, ROSSO, 0, .2, 0); cil(g, .3, .3, .38, GIALLO, 0, .68, 0); cono(g, .45, .42, SCURO, 0, 1.08, 0); box(g, 1.6, .2, 1.2, GRIGIO, 0, -1.27, 0); },
    fiocco(g) { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; box(g, .18, 2.3, .18, 0x6fd0ff, 0, 0, 0, 0, 0, a); for (const s of [-1, 1]) for (const d of [-1, 1]) box(g, .14, .5, .14, 0x6fd0ff, -Math.sin(a) * s * .75 + Math.cos(a) * d * .18, Math.cos(a) * s * .75 + Math.sin(a) * d * .18, 0, 0, 0, a - d * s * .8); } },
    relitto(g) { g.add(M('ship-wreck')); },
    stella(g) { piatta(g, stella(1.15, .5, 5), GIALLO); },
    vulcano(g) { cil(g, .42, 1.25, 1.35, 0x6b4236, 0, -.3, 0, 0, 0, 0, 9); cil(g, .44, .44, .12, ARANCIO, 0, .4, 0, 0, 0, 0, 9); cono(g, .25, .75, ROSSO, 0, .8, 0); palla(g, .17, ARANCIO, -.45, .9, 0); palla(g, .14, GIALLO, .42, 1.1, 0); },
    molo(g) { const m = M('structure-platform-dock', 0x9aa6b5); g.add(m); },
    bandierina(g) { cil(g, .08, .08, 2.3, LEGNO, -.8, 0, 0); piatta(g, [[-.75, 1.1], [1.1, .6], [-.75, .05]], ROSSO, .12); palla(g, .14, GIALLO, -.8, 1.2, 0); },
    radio(g) { box(g, 1.9, 1.2, .5, VERDE, 0, -.2, 0); cil(g, .34, .34, .12, SCURO, -.45, -.2, .28, Math.PI / 2); box(g, .6, .14, .08, BIANCO, .42, .12, .28); palla(g, .14, GIALLO, .42, -.4, .28); cil(g, .04, .04, 1.1, SCURO, .6, .85, 0, 0, 0, -.3); palla(g, .1, ROSSO, .76, 1.38, 0); },
    bussola(g) { cil(g, 1.1, 1.1, .3, 0xd9a02b, 0, 0, 0, Math.PI / 2); cil(g, .9, .9, .34, BIANCO, 0, 0, 0, Math.PI / 2); cono(g, .22, .75, ROSSO, -.2, .34, .25, 0, 0, .52, 4); cono(g, .22, .75, BLU, .2, -.34, .25, 0, 0, .52 + Math.PI, 4); },
    lucchetto(g) { box(g, 1.5, 1.15, .5, GIALLO, 0, -.4, 0); anello(g, .48, .15, GRIGIO, 0, .25, 0, 0, 0, 0, Math.PI); box(g, .3, .4, .1, GRIGIO, -.48, .2, 0); box(g, .3, .4, .1, GRIGIO, .48, .2, 0); palla(g, .17, SCURO, 0, -.3, .27); box(g, .12, .34, .06, SCURO, 0, -.55, .27); },
    lettera(g) { box(g, 2.1, 1.35, .2, BIANCO); box(g, 1.3, .08, .08, GRIGIO, -.48, .2, .13, 0, 0, -.55); box(g, 1.3, .08, .08, GRIGIO, .48, .2, .13, 0, 0, .55); palla(g, .24, ROSSO, 0, -.12, .12, 1, 1, .4); },
    ancora(g) { anello(g, .27, .11, GRIGIO, 0, 1, 0); box(g, .22, 1.9, .22, 0x55606e, 0, -.05, 0); box(g, 1.1, .18, .18, 0x55606e, 0, .5, 0); anello(g, .8, .14, 0x55606e, 0, -.2, 0, 0, 0, Math.PI, Math.PI); cono(g, .22, .4, 0x55606e, -.8, -.02, 0, 0, 0, .4, 3); cono(g, .22, .4, 0x55606e, .8, -.02, 0, 0, 0, -.4, 3); },
    corona(g) { piatta(g, [[-1.1, -.6], [1.1, -.6], [1.25, .7], [.55, .1], [0, .95], [-.55, .1], [-1.25, .7]], GIALLO, .4); palla(g, .18, ROSSO, 0, -.3, .26); palla(g, .14, BLU, -.62, -.3, .26); palla(g, .14, VERDE, .62, -.3, .26); },
    cannocchiale(g) { const a = .45; const t = (r, l, x, c) => cil(g, r, r, l, c, x * Math.cos(a), x * Math.sin(a), 0, 0, 0, Math.PI / 2 + a); t(.24, .9, -.7, LEGNO); t(.34, .8, .1, LEGNO); t(.42, .7, .8, LEGNO); t(.46, .16, -.25, GIALLO); t(.48, .2, 1.15, GIALLO); },
    fiamma(g) { piatta(g, [[0, 1.3], [.35, .55], [.7, .75], [.85, -.2], [.5, -.85], [0, -1], [-.5, -.85], [-.85, -.2], [-.6, .5], [-.3, .25]], ARANCIO, .3); const m = piatta(g, [[0, .5], [.35, -.2], [.25, -.65], [0, -.78], [-.3, -.6], [-.35, -.15]], GIALLO, .2); m.position.z = .25; },
    orologio(g) { anello(g, 1, .16, ROSSO, 0, 0, 0); cil(g, .95, .95, .2, BIANCO, 0, 0, 0, Math.PI / 2); box(g, .13, .7, .08, SCURO, 0, .3, .16); box(g, .5, .13, .08, SCURO, .22, 0, .16); for (let i = 0; i < 4; i++) box(g, .1, .18, .06, SCURO, Math.sin(i * 1.571) * .75, Math.cos(i * 1.571) * .75, .14, 0, 0, -i * 1.571); palla(g, .2, ROSSO, -.6, 1.05, 0); palla(g, .2, ROSSO, .6, 1.05, 0); }
  };
  /* inclinazione da cui si guarda la figura nella foto */
  const giro = { barca: 1.2, nave: 1.2, relitto: 1.0, scogli: .4, isola: .4, molo: .7, vulcano: .2, faro: .2, porta: -.4, cappello: .3 };
  const fai = (nome, THREE, modello) => { T = THREE; M = modello; const g = new T.Group(); F[nome](g); return g; };
  return { tabella, giro, fai };
})();
