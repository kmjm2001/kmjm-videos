/* KMJM Explains: "Turkey doesn't make you sleepy" (Christmas lunch does). Vertical, Cozy style. */
const K = COZY, PI = Math.PI, X = () => K.X;
K.config({ music: 'upbeat', musicVolume: .14, hud: false, brand: '#d94141' });
K.FACES.sleepy = { eye: .9, sq: .25, brow: -4, mouth: 'flat', ms: .6, lid: .82, pupil: .9 };

const RED = '#e0453a', GREEN = '#46b062', GOLD = '#ffd54a', CREAM = '#f3ead8';
let n = 0;
function at(i, word, m = 0) { for (const [w, a] of WT) if (a >= B[i] - .05 && a < B[i + 1] + .05 && w === word) { if (m-- === 0) return Math.max(0, a - B[i]); } return 0; }
const S = f => { const i = n++; const o = f((w, m) => at(i, w, m)); K.shot(Object.assign({ dur: (Math.round(B[i + 1] * 30) - Math.round(B[i] * 30)) / 30, caption: CAPS[i] }, o)); };

// ---------- props (drawn at a believable size; s = 1 is a ~45 cm roast) ----------
function plate(x, y, r, col = '#f6f2ea') {
  K.groundShadow(x, y + 4, r * 1.05, .28);
  K.shade(() => K.ell(x, y, r, r * .3), col, { size: r, lw: 4 });
  K.X.strokeStyle = 'rgba(160,140,120,.45)'; K.X.lineWidth = 3; K.ell(x, y - 2, r * .72, r * .2); K.X.stroke();
}
function turkey(x, y, s = 1, glow = 0) {
  K.withScale(x, y, s, () => {
    const Xc = K.X;
    plate(0, 0, 170, '#eee6da');
    // garnish ring
    const r = K.rng(4);
    for (let i = 0; i < 14; i++) { const a = PI * (i / 13), gx = Math.cos(a) * 140, gy = 10 - Math.sin(a) * 26; K.shade(() => K.circ(gx, gy - 4, 13 + r() * 5), i % 3 ? '#4f9a46' : '#c8323c', { size: 20, lw: 3 }); }
    // drumsticks
    for (const d of [-1, 1]) {
      K.limb([d * 112, -62, d * 150, -100], 16, '#f4ead8');
      K.shade(() => K.circ(d * 156, -106, 13), '#ffffff', { size: 16, lw: 3 });
      K.shade(() => K.ell(d * 92, -44, 56, 34, d * .55), '#b8622a', { size: 60, lw: 4.5, gloss: [d * 80, -58, 16, 7] });
    }
    // body
    K.shade(() => K.ell(0, -70, 122, 78), '#c9772e', { size: 130, lw: 5, gloss: [-38, -112, 42, 14] });
    Xc.strokeStyle = 'rgba(110,50,20,.45)'; Xc.lineWidth = 4; Xc.lineCap = 'round';
    for (let i = -1; i <= 1; i++) { Xc.beginPath(); Xc.arc(i * 40, -10, 70, -PI * .62, -PI * .38); Xc.stroke(); }
    if (glow > 0) K.glowAt(0, -70, 200, GOLD, .35 * glow);
  });
}
function drumstick(x, y, s = 1, rot = -.4) {
  K.withScale(x, y, s, () => { K.X.rotate(rot);
    K.limb([40, 0, 95, 0], 16, '#f4ead8'); K.shade(() => K.circ(102, -7, 11), '#fff', { size: 14, lw: 3 }); K.shade(() => K.circ(102, 7, 11), '#fff', { size: 14, lw: 3 });
    K.shade(() => K.ell(0, 0, 62, 40), '#c27a35', { size: 60, lw: 4.5, gloss: [-14, -18, 20, 8] });
  });
}
function steak(x, y, s = 1) {
  K.withScale(x, y, s, () => {
    const p = () => { const Xc = K.X; Xc.beginPath(); Xc.moveTo(-80, -10); Xc.bezierCurveTo(-90, -50, -20, -60, 20, -48); Xc.bezierCurveTo(80, -50, 95, -10, 70, 14); Xc.bezierCurveTo(40, 40, -60, 36, -80, -10); Xc.closePath(); };
    K.shade(p, '#efd7bd', { size: 80, lw: 4.5 });
    K.X.save(); K.X.scale(.86, .8); K.shade(p, '#8e3b2b', { size: 70, lw: 3, gloss: [-20, -30, 24, 8] }); K.X.restore();
    K.X.strokeStyle = 'rgba(40,15,10,.55)'; K.X.lineWidth = 6; K.X.lineCap = 'round';
    for (let i = -2; i <= 1; i++) { K.X.beginPath(); K.X.moveTo(i * 26 - 10, -30); K.X.lineTo(i * 26 + 20, 20); K.X.stroke(); }
  });
}
function slices(x, y, s = 1) {
  K.withScale(x, y, s, () => {
    for (let i = 0; i < 3; i++) K.shade(() => K.ell(-40 + i * 38, -8 - i * 6, 56, 26, -.2), i % 2 ? '#f1dcc0' : '#ead2b2', { size: 50, lw: 3.5 });
    K.shade(() => K.ell(60, 2, 34, 20), '#8a1f2c', { size: 30, lw: 3, gloss: [52, -6, 10, 4] });   // cranberry sauce
  });
}
function cheese(x, y, s = 1, rot = 0) {
  K.withScale(x, y, s, () => { const Xc = K.X; Xc.rotate(rot);
    K.shade(() => { Xc.beginPath(); Xc.moveTo(-110, 0); Xc.lineTo(110, 0); Xc.lineTo(110, -70); Xc.lineTo(-110, -40); Xc.closePath(); }, '#f2b630', { size: 90, lw: 5 });
    K.shade(() => { Xc.beginPath(); Xc.moveTo(-110, -40); Xc.lineTo(110, -70); Xc.lineTo(40, -110); Xc.closePath(); }, '#ffd862', { size: 90, lw: 5 });
    Xc.fillStyle = 'rgba(170,110,20,.55)';
    for (const [hx, hy, hr] of [[-60, -20, 11], [10, -30, 15], [70, -22, 9], [40, -52, 7]]) { K.ell(hx, hy, hr, hr * .8); Xc.fill(); }
  });
}
function ham(x, y, s = 1) {
  K.withScale(x, y, s, () => { plate(0, 0, 110);
    K.shade(() => K.ell(0, -48, 82, 56), '#d9786a', { size: 80, lw: 4.5, gloss: [-24, -80, 24, 9] });
    K.X.strokeStyle = 'rgba(150,60,30,.55)'; K.X.lineWidth = 3;
    for (let i = -3; i <= 3; i++) { K.X.beginPath(); K.X.moveTo(i * 22 - 20, -95); K.X.lineTo(i * 22 + 20, -5); K.X.stroke(); K.X.beginPath(); K.X.moveTo(i * 22 + 20, -95); K.X.lineTo(i * 22 - 20, -5); K.X.stroke(); }
    for (let i = 0; i < 5; i++) K.shade(() => K.circ(-50 + i * 25, -70 + (i % 2) * 30, 5), '#f0c040', { size: 6, lw: 2, rim: false });
  });
}
function pudding(x, y, s = 1) {
  K.withScale(x, y, s, () => { plate(0, 0, 90);
    K.shade(() => { K.X.beginPath(); K.X.arc(0, -10, 66, PI, 0); K.X.closePath(); }, '#5a2a1c', { size: 66, lw: 4.5, gloss: [-22, -50, 14, 6] });
    K.shade(() => { const Xc = K.X; Xc.beginPath(); Xc.moveTo(-60, -40); Xc.quadraticCurveTo(-30, -96, 0, -84); Xc.quadraticCurveTo(30, -96, 60, -40); Xc.quadraticCurveTo(40, -30, 30, -44); Xc.quadraticCurveTo(10, -30, 0, -46); Xc.quadraticCurveTo(-20, -30, -34, -44); Xc.quadraticCurveTo(-46, -30, -60, -40); Xc.closePath(); }, '#fff6e6', { size: 50, lw: 3.5 });
    K.shade(() => K.circ(-8, -92, 8), '#d92a3a', { size: 10, lw: 2.5 }); K.shade(() => K.circ(8, -92, 8), '#d92a3a', { size: 10, lw: 2.5 });
    K.shade(() => K.ell(-20, -100, 14, 6, -.5), '#3f9a46', { size: 10, lw: 2.5 }); K.shade(() => K.ell(22, -100, 14, 6, .5), '#3f9a46', { size: 10, lw: 2.5 });
  });
}
function potatoes(x, y, s = 1) {
  K.withScale(x, y, s, () => { K.shade(() => K.ell(0, -6, 80, 26), '#7a4b2a', { size: 60, lw: 4 });
    const r = K.rng(7); for (let i = 0; i < 6; i++) { const px = -48 + i * 19, py = -24 - (i % 2) * 16; K.shade(() => K.ell(px, py, 22, 17), '#e8b552', { size: 22, lw: 3, gloss: [px - 6, py - 7, 6, 3] }); }
  });
}
function glass(x, y, s = 1, fill = '#c8323c') {
  K.withScale(x, y, s, () => { const Xc = K.X;
    Xc.strokeStyle = K.ink || '#2b1d14'; Xc.lineWidth = 4; Xc.beginPath(); Xc.moveTo(0, 0); Xc.lineTo(0, -40); Xc.stroke(); K.ell(0, 0, 22, 6); Xc.stroke();
    K.shade(() => { Xc.beginPath(); Xc.moveTo(-26, -110); Xc.lineTo(26, -110); Xc.quadraticCurveTo(26, -40, 0, -40); Xc.quadraticCurveTo(-26, -40, -26, -110); Xc.closePath(); }, '#dfeef5', { size: 30, lw: 3.5, gloss: [-12, -92, 4, 12] });
    Xc.save(); Xc.beginPath(); Xc.moveTo(-24, -80); Xc.lineTo(24, -80); Xc.quadraticCurveTo(24, -42, 0, -42); Xc.quadraticCurveTo(-24, -42, -24, -80); Xc.fillStyle = K.rgba(fill, .8); Xc.fill(); Xc.restore();
  });
}
function cracker(x, y, s = 1, col = RED, rot = 0) {
  K.withScale(x, y, s, () => { K.X.rotate(rot);
    K.shade(() => K.rr(-60, -16, 120, 32, 10), col, { size: 30, lw: 3.5 });
    K.shade(() => K.rr(-84, -12, 26, 24, 6), col, { size: 20, lw: 3 }); K.shade(() => K.rr(58, -12, 26, 24, 6), col, { size: 20, lw: 3 });
    K.X.fillStyle = GOLD; K.X.fillRect(-30, -16, 8, 32); K.X.fillRect(22, -16, 8, 32);
  });
}
function counter(y, col = '#e9e1d2') {   // kitchen bench in front of Milo
  K.shade(() => K.rr(-700, y, 1400, 500, 6), '#b98a5a', { size: 300, lw: 5, rim: false });
  K.shade(() => K.rr(-720, y - 22, 1440, 34, 8), col, { size: 40, lw: 5 });
}
function tableSpread(cx, top, t) {   // lunch table seen from the front, cloth with drape
  const Xc = K.X;
  K.shade(() => K.rr(cx - 520, top, 1040, 120, 14), '#7a4a2c', { size: 120, lw: 5 });
  K.shade(() => { Xc.beginPath(); Xc.moveTo(cx - 540, top - 6); Xc.lineTo(cx + 540, top - 6); Xc.lineTo(cx + 560, top + 300); for (let i = 10; i >= 0; i--) Xc.quadraticCurveTo(cx - 560 + i * 112 + 56, top + 330, cx - 560 + i * 112, top + 300); Xc.closePath(); }, '#c8323c', { size: 260, lw: 5 });
  K.shade(() => K.rr(cx - 120, top - 6, 240, 300, 4), '#3f8f4a', { size: 120, lw: 4, rim: false });
  Xc.fillStyle = 'rgba(255,215,90,.8)'; for (let i = 0; i < 9; i++) { K.circ(cx - 480 + i * 120, top + 292, 7); Xc.fill(); }
}
function zzz(x, y, t, k = 1) {
  if (k <= .01) return; const Xc = K.X; Xc.save(); Xc.font = '800 46px Cap'; Xc.textAlign = 'center'; Xc.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; Xc.globalAlpha = k * Math.sin(u * PI); const s = .6 + u * .8; Xc.save(); Xc.translate(x + u * 70 + Math.sin(u * 6) * 10, y - u * 140); Xc.scale(s, s); Xc.lineWidth = 9; Xc.strokeStyle = '#1c1830'; Xc.strokeText('Z', 0, 0); Xc.fillStyle = '#bfe0ff'; Xc.fillText('Z', 0, 0); Xc.restore(); }
  Xc.restore();
}
function bigText(text, x, y, size, col, k = 1, sub) {
  if (k <= .01) return; const Xc = K.X; Xc.save(); Xc.translate(x, y); Xc.scale(k, k); Xc.textAlign = 'center'; Xc.textBaseline = 'middle'; Xc.lineJoin = 'round';
  Xc.font = `800 ${size}px Cap`; Xc.lineWidth = size * .22; Xc.strokeStyle = 'rgba(20,14,10,.92)'; Xc.strokeText(text, 0, 0); Xc.fillStyle = col; Xc.fillText(text, 0, 0); Xc.restore();
}
function bauble(x, y, r, col, t, ph = 0) {
  const sw = Math.sin(t * 2 + ph) * .08; const Xc = K.X; Xc.save(); Xc.translate(x, y); Xc.rotate(sw);
  Xc.strokeStyle = '#d8c48a'; Xc.lineWidth = 3; Xc.beginPath(); Xc.moveTo(0, -200); Xc.lineTo(0, -r); Xc.stroke();
  K.shade(() => K.rr(-r * .3, -r - 10, r * .6, 12, 3), '#d9b74a', { size: 10, lw: 2.5, rim: false });
  K.shade(() => K.circ(0, 0, r), col, { size: r, lw: 3.5, gloss: [-r * .35, -r * .35, r * .25, r * .14] }); Xc.restore();
}
function xmasTree(x, y, s, t) {
  K.withScale(x, y, s, () => { const Xc = K.X;
    K.shade(() => K.rr(-22, -60, 44, 60, 6), '#7a4a2c', { size: 40, lw: 4 });
    for (let i = 0; i < 3; i++) { const w = 170 - i * 45, yb = -60 - i * 110; K.shade(() => { Xc.beginPath(); Xc.moveTo(-w, yb); Xc.lineTo(w, yb); Xc.lineTo(0, yb - 190); Xc.closePath(); }, '#2f8a48', { size: 140, lw: 4.5 }); }
    const r = K.rng(11); for (let i = 0; i < 12; i++) { const yy = -90 - r() * 330, ww = (170 - (-60 - yy) * .38) * .7, xx = (r() * 2 - 1) * ww; K.glowAt(xx, yy, 26, i % 2 ? GOLD : '#ff6a6a', .35 + .25 * Math.sin(t * 4 + i)); K.circ(xx, yy, 7); Xc.fillStyle = i % 2 ? GOLD : '#ff6a6a'; Xc.fill(); }
    Xc.save(); Xc.translate(0, -470); Xc.fillStyle = GOLD; Xc.strokeStyle = '#2b1d14'; Xc.lineWidth = 4; Xc.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i % 2 ? 14 : 34; Xc.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } Xc.closePath(); Xc.fill(); Xc.stroke(); Xc.restore();
  });
}
function tryptophan(x, y, s, t, k = 1) {   // indole ring + side chain, as an icon
  if (k <= .01) return; K.withScale(x, y, s * k, () => { const Xc = K.X; Xc.rotate(Math.sin(t * 1.5) * .1);
    const hex = []; for (let i = 0; i < 6; i++) hex.push([Math.cos(PI / 6 + i * PI / 3) * 40 - 34, Math.sin(PI / 6 + i * PI / 3) * 40]);
    const pen = [hex[0], hex[5], [hex[5][0] + 38, hex[5][1] - 10], [hex[0][0] + 62, 0], [hex[0][0] + 38, hex[0][1] + 10]];
    Xc.lineWidth = 12; Xc.strokeStyle = '#1c1830'; Xc.lineJoin = 'round';
    const poly = (p) => { Xc.beginPath(); p.forEach(([a, b], i) => i ? Xc.lineTo(a, b) : Xc.moveTo(a, b)); Xc.closePath(); };
    poly(hex); Xc.stroke(); poly(pen); Xc.stroke(); Xc.beginPath(); Xc.moveTo(pen[2][0], pen[2][1]); Xc.lineTo(pen[2][0] + 30, pen[2][1] - 40); Xc.lineTo(pen[2][0] + 70, pen[2][1] - 40); Xc.stroke();
    Xc.lineWidth = 6; Xc.strokeStyle = '#7ef0c8'; poly(hex); Xc.stroke(); poly(pen); Xc.stroke(); Xc.beginPath(); Xc.moveTo(pen[2][0], pen[2][1]); Xc.lineTo(pen[2][0] + 30, pen[2][1] - 40); Xc.lineTo(pen[2][0] + 70, pen[2][1] - 40); Xc.stroke();
    for (const [a, b] of [...hex, ...pen.slice(2), [pen[2][0] + 70, pen[2][1] - 40]]) { K.circ(a, b, 7); Xc.fillStyle = '#ffffff'; Xc.fill(); }
    K.glowAt(0, 0, 120, '#7ef0c8', .25);
  });
}
// Milo close-up framing: feet at (MX, 0), camera at y -440, zoom 1.5
const MX = -15;
function close(t, k, x0 = 0, push = .05) { K.camera(x0, -440, 1.5 * (1 + push * K.smooth(k))); }

// ---------------- SHOTS ----------------

// 0 HOOK — Milo jumps back from a roast turkey; sign "TURKEY = SLEEPY?" gets crossed out on "not"
S(W => ({ sfx: [['pop', 0, .5], ['stamp', W('not')], ['whoosh', W('sleepy'), .5]],
  draw(t, k) {
    K.lighting('warm'); const sh = K.shake(t, W('not'), 8);
    K.camera(sh.x, -440 + sh.y, 1.5 * K.punch(t, W('not'), .06) * (1 + .04 * K.smooth(k)));
    K.kitchen(t);
    const tn = W('not'), s = K.ramp(t, tn, .25);
    const pose = t < tn ? { face: 'shock', armL: [1.65, .35], armR: [1.65, .35], lean: -.14, head: -.12, turn: .35, bend: -.18 }
                        : { face: 'sly', armR: [1.3, .1], handR: 'point', armL: [.5, 1.9], turn: .4, lean: .05, head: .08, look: .8 };
    const base = { face: 'shock', armL: [1.65, .35], armR: [1.65, .35], lean: -.14, head: -.12, turn: .35, bend: -.18 };
    K.milo(MX + 30, 0, 1, Object.assign(K.blend(base, pose, s), { face: pose.face, handR: pose.handR || 'open', handL: 'open', talk: true, seed: .2 }), t);
    counter(-235);
    turkey(125, -228, .5, 1 - K.ramp(t, tn, .3));
    zzz(40, -340, t, 1 - K.ramp(t, tn, .2));
    K.sign('TURKEY = SLEEPY?', -20, -605, 300, 60, { size: 26, bg: CREAM });
    K.cross(-20, -605, 44, K.pop(t, tn));
  } }));

// 1 CUTAWAY — the full Christmas lunch table; "CHRISTMAS LUNCH" tag pops
S(W => ({ sfx: [['ding', W('christmas')], ['pop', W('does')]],
  draw(t, k) {
    K.lighting('warm'); K.camera(-20, K.lerp(-430, -450, K.smooth(k)), K.lerp(1, 1.08, K.smooth(k)));
    K.room(t, { wall: '#7d3a33', floor: '#8a5a3a' });
    for (let i = 0; i < 5; i++) bauble(-300 + i * 150, -840 + (i % 2) * 50, 24, [RED, GOLD, GREEN, RED, GOLD][i], t, i);
    tableSpread(-20, -300, t);
    ham(-260, -330, .8); pudding(220, -330, .85); potatoes(-110, -310, .8); potatoes(100, -306, .7);
    glass(-380, -320, .9); glass(330, -318, .9, '#e8c56a');
    turkey(-10, -360, .75, .6);
    cracker(-170, -250, .8, GREEN, .15); cracker(170, -250, .8, RED, -.12);
    K.tag('CHRISTMAS LUNCH', -40, -700, K.pop(t, W('christmas')), GOLD, 40);
    K.tag('= THE NAP', -40, -610, K.pop(t, W('does')), '#ff9a8a', 34);
  } }));

// 2 MILO (lab, neon) — doubtful, hand to chin; "TRYPTOPHAN" sign pops with a molecule
S(W => ({ transition: 'whip', sfx: [['whoosh', 0, .6], ['pop', W('chemical')], ['ding', W('tryptophan')]],
  draw(t, k) {
    K.lighting('neon'); close(t, k, 0, .06);
    K.lab(t);
    const tc = W('tryptophan'), s = K.ramp(t, tc, .3);
    const thinkP = { armR: [1.2, 2.4], armL: [.35, 1.2], head: .12, lean: .04, turn: -.25 };
    const pointP = { armR: [2.3, .1], armL: [.35, 1.2], head: -.06, lean: -.03, turn: -.15 };
    K.milo(MX, 0, 1, Object.assign(K.blend(thinkP, pointP, s), { face: 'doubt', handR: s > .5 ? 'point' : 'mitten', look: s > .5 ? .3 : -.4, lookY: s > .5 ? -.8 : 0, talk: true, weight: .3, seed: .5 }), t);
    K.sign('THE USUAL SUSPECT', -20, -640, 300, 56, { size: 28, bg: '#2a2140', color: '#ff9ce0', k: K.pop(t, W('chemical')) });
    K.sign('TRYPTOPHAN', -20, -572, 300, 56, { size: 36, bg: '#7ef0c8', color: '#16202a', k: K.pop(t, tc) });
    tryptophan(120, -330, .55, t, K.pop(t, tc + .15));
  } }));

// 3 CUTAWAY — turkey, chicken, beef: tryptophan bars rise to the same height; "SAME!" stamp
S(W => ({ sfx: [['pop', .1], ['rise', W('chicken'), .5], ['pop', W('chicken')], ['pop', W('beef')], ['stamp', W('much')]],
  draw(t, k) {
    K.lighting('studio'); K.camera(-30, -440, K.lerp(1, 1.06, K.smooth(k)));
    K.kitchen(t);
    const Xc = K.X; Xc.fillStyle = 'rgba(25,20,35,.35)'; Xc.fillRect(-500, -1100, 1000, 1400);
    const cols = [-230, -30, 170], names = ['TURKEY', 'CHICKEN', 'BEEF'], t0s = [0, W('chicken'), W('beef')];
    // shelf
    K.shade(() => K.rr(-420, -260, 780, 40, 8), '#a8794c', { size: 60, lw: 5 });
    cols.forEach((cx, i) => {
      const g = K.ramp(t, t0s[i] + (i ? 0 : .1), .45), h = 240 * g;
      K.shade(() => K.rr(cx - 42, -440 - h, 84, h + 1, 8), ['#c9772e', '#e0a64a', '#a8453a'][i], { size: 80, lw: 4.5 });
      plate(cx, -270, 82);
      if (i === 0) slices(cx, -282, .85); else if (i === 1) drumstick(cx, -290, .8, -.3); else steak(cx, -290, .8);
      K.tag(names[i], cx, -190, K.pop(t, t0s[i] + (i ? 0 : .1)), CREAM, 26);
    });
    Xc.setLineDash([12, 10]); Xc.strokeStyle = 'rgba(255,213,74,.9)'; Xc.lineWidth = 5; const lk = K.ramp(t, W('much'), .3);
    Xc.beginPath(); Xc.moveTo(-300, -680); Xc.lineTo(-300 + 540 * lk, -680); Xc.stroke(); Xc.setLineDash([]);
    K.stamp('SAME AMOUNT', -30, -770, W('much'), t, { w: 420, h: 84, col: GOLD, rot: -.06 });
  } }));

// 4 MILO (stage, gold spotlight) — awe, holding up a giant cheddar wedge; "CHEDDAR: EVEN MORE" sign
S(W => ({ sfx: [['pop', W('cheese')], ['boom', W('more'), .7]],
  draw(t, k) {
    K.lighting('studio'); const sh = K.shake(t, W('more'), 9);
    K.camera(sh.x, -440 + sh.y, 1.5 * K.punch(t, W('more'), .07) * (1 + .04 * K.smooth(k)));
    K.stage(t, { tint: '#3a2a10', spotX: MX });
    const tm = W('more'), s = K.ramp(t, tm, .25), J = K.jumpArc(t, tm, 40);
    K.milo(MX, 0, 1, { face: t < tm ? 'awe' : 'excited', armL: [K.lerp(1.0, 1.35, s), K.lerp(1.3, 1.0, s)], armR: [K.lerp(1.0, 1.35, s), K.lerp(1.3, 1.0, s)], handL: 'open', handR: 'open', jump: J.jump, squash: J.squash, vy: J.vy, lean: -.05 * s, head: -.1 * s, talk: true, seed: .8 }, t);
    const cy = K.lerp(-228, -250, s) - J.jump, cr = K.spring(t, tm, -.15, 0, 2.2, .3);
    cheese(MX + 5, cy, .7, t < tm ? .05 : cr);
    K.glowAt(MX, cy - 40, 160, GOLD, .25 + .2 * s);
    K.sign('CHEDDAR CHEESE', -20, -640, 300, 56, { size: 30, bg: '#ffd862', k: K.pop(t, W('cheese')) });
    K.sign('EVEN MORE!', -20, -572, 300, 56, { size: 34, bg: RED, color: '#fff', k: K.pop(t, tm) });
  } }));

// 5 CUTAWAY — the number: about 250 mg per serving, counter ticks up over a plate of turkey
S(W => ({ sfx: [['click', .05, .5], ['tick', W('two')], ['tick', W('hundred')], ['tick', W('fifty')], ['ding', W('milligrams')]],
  draw(t, k) {
    K.lighting('day'); K.camera(-30, -440, K.lerp(1, 1.1, K.smooth(k)));
    K.office(t);
    const Xc = K.X; Xc.fillStyle = 'rgba(20,18,30,.28)'; Xc.fillRect(-500, -1100, 1000, 1400);
    K.shade(() => K.rr(-420, -250, 800, 60, 10), '#8a5a3a', { size: 80, lw: 5 });
    plate(-30, -262, 150); slices(-30, -282, 1.45);
    K.tag('ONE SERVING OF TURKEY', -30, -470, K.pop(t, W('serving')), CREAM, 30);
    const tw = W('two'), tg = W('milligrams'), v = Math.round(250 * K.smooth(K.clamp((t - tw) / Math.max(.3, tg - tw))));
    bigText('≈ ' + v + ' mg', -30, -660, 112, GOLD, K.pop(t, tw));
    K.tag('TRYPTOPHAN', -30, -560, K.pop(t, tg), '#7ef0c8', 30);
  } }));

// 6 MILO (cozy room, evening) — laughing shrug; "NOT ENOUGH" sign and a nearly empty sleep meter
S(W => ({ transition: 'whip', sfx: [['whoosh', 0, .6], ['pop', W('enough')], ['sad', W('out'), .5]],
  draw(t, k) {
    K.lighting('dusk'); close(t, k, 0, .05);
    K.room(t, { wall: '#3f5a6e' });
    const sg = K.act('shrug', t, { t0: W('enough') - .1, len: .3 });
    K.milo(MX, 0, 1, K.merge({ face: 'laugh', turn: -.2, lean: -.06, head: -.08, talk: true, seed: .1 }, sg), t);
    K.sign('NOT ENOUGH!', -20, -605, 300, 60, { size: 36, bg: CREAM, color: RED, k: K.pop(t, W('enough')) });
    const bk = K.pop(t, W('knock'));
    if (bk > .01) { K.battery(105, -330, .6 * bk, .12); K.tag('SLEEPY', 100, -268, bk, '#ff9a8a', 22); }
  } }));

// 7 CUTAWAY — the giant meal: food keeps dropping onto one plate; "REAL CULPRIT" stamp
S(W => ({ sfx: [['thud', .45, .5], ['thud', .8, .5], ['thud', 1.15, .5], ['thud', 1.5, .5], ['stamp', W('culprit')]],
  draw(t, k) {
    K.lighting('warm'); K.camera(-30, K.lerp(-430, -410, K.smooth(k)), K.lerp(1.02, 1.12, K.smooth(k)));
    K.kitchen(t);
    K.shade(() => K.rr(-460, -250, 880, 60, 10), '#c9b8a0', { size: 80, lw: 5 });
    plate(-30, -262, 210);
    const items = [[.15, -150, -300, 'pot'], [.5, 60, -300, 'ham'], [.85, -40, -350, 'turk'], [1.2, 120, -360, 'pud'], [1.55, -170, -360, 'pot2']];
    for (const [t0, x, y, kind] of items) {
      if (t < t0) continue; const b = K.ballistic(t, t0, { x, y: y - 520, vx: 0, vy: 0, floor: y, e: .25, mu: .9 });
      if (kind === 'pot' || kind === 'pot2') potatoes(b.x, b.y, .9); else if (kind === 'ham') ham(b.x, b.y + 20, .75);
      else if (kind === 'turk') turkey(b.x, b.y + 10, .6); else pudding(b.x, b.y + 20, .7);
    }
    K.stamp('THE REAL CULPRIT', -30, -720, W('culprit'), t, { w: 460, h: 90, col: RED, rot: -.08 });
    K.tag('THE GIANT MEAL', -30, -620, K.pop(t, W('giant')), GOLD, 32);
  } }));

// 8 CUTAWAY — body switch flips from GO to REST & DIGEST
S(W => ({ sfx: [['whoosh', 0, .4], ['click', W('switches') + .1], ['ding', W('digest')]],
  draw(t, k) {
    K.lighting('night'); K.camera(-30, -440, K.lerp(1, 1.07, K.smooth(k)));
    K.newsroom(t);
    const Xc = K.X, ts = W('switches') + .1, f = t < ts ? 0 : K.spring(t, ts, 0, 1, 3, .4);
    K.shade(() => K.rr(-230, -720, 400, 520, 34), '#39415a', { size: 300, lw: 6 });
    K.shade(() => K.rr(-170, -660, 280, 400, 24), '#1d2233', { size: 200, lw: 4, rim: false });
    // lever
    const ang = K.lerp(-.75, .75, f), px = -30, py = -460;
    Xc.save(); Xc.translate(px, py); Xc.rotate(ang); K.limb([0, 0, 0, -150], 26, '#c9ced8'); K.shade(() => K.circ(0, -160, 34), f > .5 ? '#6fb8ff' : '#58d070', { size: 40, lw: 4.5, gloss: [-10, -172, 10, 6] }); Xc.restore();
    K.shade(() => K.circ(px, py, 40), '#596080', { size: 40, lw: 4.5 });
    K.glowAt(px, py - 120, 260, f > .5 ? '#6fb8ff' : '#58d070', .3);
    K.tag('GO MODE', -30, -790, 1, f > .5 ? 'rgba(160,170,190,.7)' : '#7dff9a', 30);
    K.tag('REST & DIGEST', -30, -150 - 10, K.pop(t, ts) * .15 + .85, f > .5 ? '#9ad4ff' : 'rgba(160,170,190,.7)', 34);
    if (f > .5) K.glowAt(-30, -160, 220, '#6fb8ff', .25 * K.ramp(t, ts, .4));
    K.tag('YOUR BODY', -30, -230, K.pop(t, .05), CREAM, 24);
  } }));

// 9 MILO (room, night lamp) — carbs and drinks pile on: gulp, slump, then "down you go": trips to the floor, Zzz
S(W => ({ sfx: [['pop', W('carbs')], ['pop', W('drinks')], ['sad', W('down') - .1, .5], ['thud', W('down') + .7, .6]],
  draw(t, k) {
    K.lighting('night'); close(t, k, 0, .03);
    K.room(t, { night: true, wall: '#2e3550' });
    K.colorLight(150, -560, 420, '#ffcf7a', .35);
    const td = W('down'), sl = K.ramp(t, W('drinks'), .6);
    const tr = t > td ? K.act('trip', t, { t0: td, dir: -1 }) : {};
    const face = t < W('drinks') ? 'gulp' : (t < td + .8 ? 'bored' : 'sleepy');
    K.milo(MX + (tr.dx || 0), 0, 1, K.merge({ face, slump: .5 * sl, lean: .05 * sl, head: .15 * sl, armL: [.1, .1], armR: [.1, .1], talk: true, sweat: t < W('drinks') ? t * 1.4 : 0, seed: .4 }, tr), t);
    K.sign('+ CARBS', -20, -640, 300, 56, { size: 32, bg: '#ffd862', k: K.pop(t, W('carbs')) });
    K.sign('+ DRINKS', -20, -572, 300, 56, { size: 32, bg: '#ff9a8a', k: K.pop(t, W('drinks')) });
    zzz(70, -420, t, K.ramp(t, td + .8, .3));
  } }));

// 10 MILO (outdoor dusk, Aussie summer Christmas) — sly then grin, YES or NO signs, iris-out at the end
S(W => ({ transition: 'whip', sfx: [['whoosh', 0, .6], ['pop', W('nap')], ['pop', W('yes')], ['ding', W('comment')]],
  draw(t, k, ) {
    K.lighting('dusk'); close(t, k, 0, .05);
    K.outdoor(t, { mood: 'dusk' });
    xmasTree(200, 30, .9, t);
    const ty = W('yes'), tc = W('comment'), s = K.ramp(t, ty, .3), pc = K.ramp(t, tc, .3);
    const lean = { face: 'sly', armL: [.5, 1.9], armR: [1.1, 2.3], bend: .12, head: .08, turn: -.1 };
    const open = { face: 'grin', armL: [1.4, .3], armR: [1.4, .3], bend: 0, head: -.04, turn: 0 };
    const pt = { face: 'excited', armL: [.3, .5], armR: [1.55, .05], bend: .05, head: 0, turn: .05 };
    let p = K.blend(lean, open, s); if (pc > 0) p = K.blend(p, pt, pc);
    K.milo(MX, 0, 1, Object.assign(p, { face: pc > .5 ? 'excited' : (s > .5 ? 'grin' : 'sly'), handL: 'open', handR: pc > .5 ? 'point' : 'open', talk: true, seed: .9 }), t);
    K.sign('DID YOU NAP?', -20, -640, 300, 56, { size: 32, bg: CREAM, k: K.pop(t, W('nap')) });
    const yk = K.pop(t, ty);
    if (yk > .01) { K.sign('YES', -95, -572, 140, 56, { size: 34, bg: GREEN, color: '#fff', k: yk }); K.sign('NO', 55, -572, 140, 56, { size: 34, bg: RED, color: '#fff', k: K.pop(t, W('no')) }); }
    // iris-out drawn over the last 0.7 s
    const dur = B[n] - B[n - 1], ir = K.ramp(t, dur - .75, .7);
    if (ir > 0) { K.screen(); const Xc = K.X, R = Math.hypot(K.W, K.H) * .62 * (1 - K.smooth(ir)); Xc.fillStyle = '#0d0a12'; Xc.beginPath(); Xc.rect(0, 0, K.W, K.H); Xc.arc(K.W / 2, K.H * .4, Math.max(0, R), 0, PI * 2, true); Xc.fill('evenodd'); }
  } }));
