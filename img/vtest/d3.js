const D = {};
const all = JSON.parse(localStorage.getItem('__hsD') || '{}');
all.basketball[1] = all.basketball[1].split('1.3, 0, 0, hand').join('2.3, 0, 0, hand');
D.frog = [2.8, `const info = RIG();
const pad: any = await external_create_shape({ shape: 'ellipse', size: { width: 300, height: 70 }, position: P(FB.x, FB.y + 6), fill_color: H('#5BBF6A'), stroke: { color: ink, width: 6 }, name: 'pad' });
await external_reorder_layer({ layer_id: pad.layer_id, position: 'behind', sibling_layer_id: BODY });
await kf(pad.layer_id, 'scale', [{ frame: 0, value: P(0, 0), easing: POP }, { frame: 6, value: P(100, 100) }, { frame: 76, value: P(100, 100), easing: IN }, { frame: 84, value: P(0, 0) }]);
await pose([[0], [6, 0, 0, 110, 90], [14, -70, -110, 94, 108, -8, 0, OUT], [22, -70, -20, 108, 92, 0, 0, IN], [26, -70, -20, 100, 100], [32, -70, -20, 110, 90], [40, 0, -120, 94, 108, 8, 0, OUT], [48, 0, 0, 110, 90, 0, 0, IN], [54], [58, 0, 0, 102, 98, 0, 6], [66, 0, 0, 104, 96, 0, 0], [72, 0, -30, 98, 104, 0, 0, OUT], [78, 0, 0, 104, 96, 0, 0, IN], [84]]);
for (const f of [22, 48]) await RING(P(FB.x + (f < 30 ? -70 : 0), FB.y), f, 240, '#8FD3FF', 7, 0.3);
const fx = 470, fy = 250;
const fp: any[] = []; for (let i = 0; i <= 10; i++) fp.push({ frame: i * 5.6, value: P(fx + Math.sin(i * 1.7) * 40, fy + Math.cos(i * 2.3) * 30), easing: L });
const mouth = P(HC.x, HC.y - 30);
fp.push({ frame: 62, value: mouth, easing: L });
const fb = await shape('M0 -9 C5 -9 9 -5 9 0 C9 5 5 9 0 9 C-5 9 -9 5 -9 0 C-9 -5 -5 -9 0 -9 Z', 1.4, 0, 0, P(fx, fy), '#1C2024', 2, 'fly');
const w1 = await shape('M0 0 C-4 -16 -18 -16 -14 -4 Z', 1.4, 0, 0, P(fx, fy), '#E8F6FF', 3, 'wing');
const w2 = await shape('M0 0 C4 -16 18 -16 14 -4 Z', 1.4, 0, 0, P(fx, fy), '#E8F6FF', 3, 'wing');
for (const id of [fb, w1, w2]) { await kf(id, 'position', fp); await kf(id, 'opacity', [{ frame: 0, value: 100 }, { frame: 61, value: 100, easing: L }, { frame: 63, value: 0 }]); }
for (const id of [w1, w2]) { const k: any[] = []; for (let f = 0; f < 60; f += 2) k.push({ frame: f, value: P(100, f % 4 ? 40 : 100), easing: L }); await kf(id, 'scale', k); }
const dx = fx + Math.sin(10 * 1.7) * 40 - mouth.x, dy = fy + Math.cos(10 * 2.3) * 30 - mouth.y;
const tg = await shape('M0 0 L' + dx.toFixed(1) + ' ' + dy.toFixed(1), 1, 0, 0, mouth, null, 16, 'tongue', '#FF7EB6');
await kf(tg, 'trim_end', [{ frame: 0, value: 0 }, { frame: 56, value: 0, easing: OUT }, { frame: 59, value: 100, easing: IN }, { frame: 64, value: 0 }]);
await say('RIBBIT!', headTop(-40), 44, 2.15, 2.8, '#5BBF6A', '#FFFFFF');
await burst('heart', headTop(30), 5, 66, ['#FF7EB6', '#E5484D'], 1.6, 120, 0.6);
return JSON.stringify(info);`];
D.ghost = [3.0, `const info = RIG();
await pose([[0], [10, 0, -40, 100, 100, -4], [22, 30, -80, 100, 100, 4], [34, -30, -60, 100, 100, -4], [46, 0, -90, 100, 100, 0], [52, 0, -90, 124, 118, 0, 0, OUT], [60, 0, -70, 100, 100], [72, 0, 0, 100, 100, 0, 0, IN], [78, 0, 0, 104, 96], [90]]);
await fade([[0, 100], [12, 40], [46, 40], [50, 100], [90, 100]]);
const GH = 'M-20 20 L-20 -4 C-20 -18 -10 -26 0 -26 C10 -26 20 -18 20 -4 L20 20 L13 13 L7 20 L0 13 L-7 20 L-13 13 Z';
const EY = 'M0 -4 C2 -4 4 -2 4 0 C4 2 2 4 0 4 C-2 4 -4 2 -4 0 C-4 -2 -2 -4 0 -4 Z';
for (const [i, [ax, ay, bx, by]] of [[60, 700, 120, 160], [560, 640, 470, 120], [40, 400, 220, 60], [580, 380, 380, 40]].entries()) {
  const g = await shape(GH, 2, 0, 0, P(ax, ay), '#FFFFFF', 5, 'mini ghost'); await flyAB(g, P(ax, ay), P(bx, by), (4 + i * 8) / 30, 1.7, i % 2 ? 12 : -12, 60, 110);
  for (const ex of [-9, 9]) { const e = await shape(EY, 2, 0, 0, P(ax + ex * 2, ay - 8), '#1C2024', 1, 'eye'); await flyAB(e, P(ax + ex * 2, ay - 8), P(bx + ex * 2, by - 8), (4 + i * 8) / 30, 1.7, i % 2 ? 12 : -12, 60, 110); }
}
await say('BOO!', headTop(-60), 60, 1.7, 2.7, '#FFFFFF', '#7A5AF8');
await RING(P(HC.x, HC.y - 100), 52, 360, '#B388FF', 9, 0.9);
await burst('spark', P(HC.x, HC.y - 120), 8, 52, ['#B388FF', '#FFFFFF'], 2.2, 200, 0.6);
return JSON.stringify(info);`];
D.ninja = [2.8, `const info = RIG();
await pose([[0], [8, 0, 0, 110, 90], [12, 0, -20, 96, 106], [14, 0, -20, 96, 106], [29, 0, -320, 100, 100], [38, 0, 0, 112, 88, 0, 0, IN], [44, 0, 0, 96, 104], [50], [58, 0, 0, 100, 100, -5, -6], [66, 0, 0, 100, 100, 4, 4], [74], [84]]);
await fade([[0, 100], [12, 100], [14, 0], [29, 0], [30, 100]]);
await burst('puff', P(300, CY), 12, 11, ['#C9CED6', '#FFFFFF', '#9AA3AE'], 2.6, 170, 0.9, 0, 30);
await burst('puff', feetP(), 6, 38, ['#C9CED6', '#FFFFFF'], 1.6, 140, 0.6);
await say('POOF!', P(150, 190), 46, 0.4, 1.2, '#FFFFFF', '#1C2024', 1);
const SH = 'M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z';
for (const [i, y, f] of [[0, 330, 44], [1, 470, 50], [2, 260, 56]] as number[][]) { const id = await shape(SH, 1.6, 0, 0, P(-40, y), '#B0B8C4', 5, 'shuriken'); await kf(id, 'position', [{ frame: f, value: P(-40, y + 40), easing: L }, { frame: f + 14, value: P(660, y - 40) }]); await kf(id, 'rotation', [{ frame: f, value: 0, easing: L }, { frame: f + 14, value: 900 }]); await showFor(id, f, f + 14); }
await say('SHING!', P(450, 170), 42, 1.5, 2.5, '#1C2024', '#FFFFFF');
await speed(560, [330, 470, 260], 44, 70, 1, 120);
return JSON.stringify(info);`];
D.pilot = [3.0, `const info = RIG();
const PL = 'M-34 -2 L34 -16 L-6 16 L-8 2 Z';
const path = [[-40, 640, -18], [150, 470, -26], [300, 320, -32], [440, 220, -20], [530, 130, -80], [470, 40, -170], [360, 70, -250], [380, 180, -330], [480, 220, -370], [660, 170, -380]];
const pk2: any[] = [], rk: any[] = [];
path.forEach(([x, y, r], i) => { pk2.push({ frame: 4 + i * 6.5, value: P(x, y), easing: L }); rk.push({ frame: 4 + i * 6.5, value: r, easing: L }); });
const pl = await shape(PL, 2, 0, 0, P(-40, 640), '#FFFFFF', 5, 'plane'); await kf(pl, 'position', pk2); await kf(pl, 'rotation', rk);
const fold = await shape('M-34 -2 L-8 2', 2, 0, 0, P(-40, 640), null, 4, 'fold', '#9AA3AE'); await kf(fold, 'position', pk2); await kf(fold, 'rotation', rk);
for (const [i, [x, y, k]] of [[80, 160, 3], [520, 330, 2.4], [140, 720, 2.6], [500, 760, 2.2]].entries()) { const c = await pk('puff', k, P(x, y), '#FFFFFF', 5); await kf(c, 'position', [{ frame: 0, value: P(x + 40, y), easing: L }, { frame: 90, value: P(x - 60, y) }]); await kf(c, 'scale', [{ frame: 0, value: P(0, 0), easing: POP }, { frame: 6 + i * 3, value: P(100, 100) }, { frame: 80, value: P(100, 100), easing: IN }, { frame: 88, value: P(0, 0) }]); }
await pose([[0], [12, 0, 0, 100, 100, -3, -8], [26, 0, 0, 100, 100, 3, 8], [40, 0, -10, 100, 102, 0, -6], [54, 0, 0, 100, 100, 3, 6], [62, 0, 0, 108, 92], [68, 0, -80, 96, 106, 0, 0, OUT], [76, 0, 0, 106, 94, 0, 0, IN], [82], [90]]);
await say('WHEEE!', P(150, 180), 44, 1.95, 2.9, '#5B9BD5', '#FFFFFF', 1);
await burst('star', P(480, 220), 7, 60, ['#F5C443', '#FFFFFF'], 1.6, 130, 0.6);
return JSON.stringify(info);`];
D.professor = [2.8, `const info = RIG();
await pose([[0], [8, 0, 0, 100, 100, 0, 8], [18, 0, 0, 100, 100, 0, -8], [26, 0, 0, 100, 100, 0, 6], [32, 0, 0, 108, 92, 0, 0], [40, 0, -90, 96, 106, 0, 0, OUT], [50, 0, 0, 106, 94, 0, 0, IN], [56], [64, 0, 0, 100, 100, 0, 5], [72, 0, 0, 100, 100, 0, -4], [84]]);
for (const [i, [t, x, y]] of [['a+b', 130, 260], ['x=7', 470, 300], ['3.14', 110, 440], ['2+2', 490, 470]].entries()) { const tx: any = await external_create_text({ text: t, position: P(x, y), font_size: 30, font_family: 'Fredoka', font_variant: 'Bold', fill_color: H(['#5B9BD5', '#30A46C', '#B388FF', '#F28C28'][i]), align: 'center', name: 'math' }); await kf(tx.layer_id, 'position', [{ frame: i * 4, value: P(x, y + 20), easing: L }, { frame: 34, value: P(x, y - 30) }]); await popIO(tx.layer_id, (i * 4) / 30, 1.1, 100); }
for (const [i, d] of [[0, 30], [1, 55], [2, 80]].entries()) { const id = await pk('dot', 1 + i * 0.3, P(HC.x + 70 + i * 26, HC.y - 190 - i * 34), '#FFFFFF', 4); await popIO(id, (4 + i * 6) / 30, 0.95, 100); }
const at = headTop(-30);
const glow: any = await external_create_shape({ shape: 'ellipse', size: { width: 200, height: 200 }, position: at, fill_color: H('#F5C443'), name: 'glow' });
await external_reorder_layer({ layer_id: glow.layer_id, position: 'behind', sibling_layer_id: BODY }); await popIO(glow.layer_id, 1.0, 2.6, 120); await kf(glow.layer_id, 'opacity', [{ frame: 0, value: 40 }]);
const BU = 'M0 -40 C22 -40 36 -24 36 -4 C36 12 24 20 20 32 L-20 32 C-24 20 -36 12 -36 -4 C-36 -24 -22 -40 0 -40 Z';
const b1 = await shape(BU, 1.5, 0, 0, at, '#FFE27A', 6, 'bulb');
const b2 = await shape('M-17 36 L17 36 L17 54 L-17 54 Z', 1.5, 0, 0, at, '#9AA3AE', 6, 'base');
for (const id of [b1, b2]) { await popIO(id, 1.0, 2.6, 125); await kf(id, 'rotation', [{ frame: 30, value: -14, easing: POP }, { frame: 40, value: 0 }]); }
await burst('spark', at, 8, 32, ['#F5C443', '#FFFFFF'], 2.2, 140, 0.6);
await say('EUREKA!', P(150, 180), 42, 1.25, 2.6, '#FFFFFF', '#30A46C', 1);
return JSON.stringify(info);`];
Object.assign(all, D); localStorage.setItem('__hsD', JSON.stringify(all)); Object.keys(all).length
