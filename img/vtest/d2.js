const D = {};
const BALL = 'M0 -26 C14.3 -26 26 -14.3 26 0 C26 14.3 14.3 26 0 26 C-14.3 26 -26 14.3 -26 0 C-26 -14.3 -14.3 -26 0 -26 Z';
D.basketball = [3.0, `const info = RIG();
const hx = 490, hy = 200;
const pp = [{ frame: 0, value: P(0, 0) }, { frame: 18, value: P(0, 0), easing: POP }, { frame: 26, value: P(100, 100) }, { frame: 80, value: P(100, 100), easing: IN }, { frame: 88, value: P(0, 0) }];
const bb: any = await external_create_shape({ shape: 'rectangle', size: { width: 140, height: 96 }, roundness: 10, position: P(hx + 12, hy - 52), fill_color: H('#FFFFFF'), stroke: { color: ink, width: 6 }, name: 'backboard' });
const sq: any = await external_create_shape({ shape: 'rectangle', size: { width: 54, height: 36 }, roundness: 4, position: P(hx + 12, hy - 40), fill_color: H('#FFFFFF'), stroke: { color: H('#E5484D'), width: 5 }, name: 'square' });
const n1 = await shape('M-34 0 L-24 50 L24 50 L34 0', 1, 0, 0, P(hx, hy + 6), null, 4, 'net', '#FFFFFF');
const n2 = await shape('M-12 0 L-8 50', 1, 0, 0, P(hx - 6, hy + 6), null, 4, 'net', '#FFFFFF');
const n3 = await shape('M12 0 L8 50', 1, 0, 0, P(hx + 6, hy + 6), null, 4, 'net', '#FFFFFF');
const rim: any = await external_create_shape({ shape: 'ellipse', size: { width: 84, height: 20 }, position: P(hx, hy), fill_color: 'none', stroke: { color: H('#F28C28'), width: 9 }, name: 'rim' });
for (const id of [bb.layer_id, sq.layer_id, n1, n2, n3, rim.layer_id]) await kf(id, 'scale', pp);
await kf(n1, 'scale', [{ frame: 0, value: P(0, 0) }, { frame: 18, value: P(0, 0), easing: POP }, { frame: 26, value: P(100, 100) }, { frame: 52, value: P(100, 100), easing: OUT }, { frame: 56, value: P(90, 125), easing: OUT }, { frame: 62, value: P(100, 100) }, { frame: 80, value: P(100, 100), easing: IN }, { frame: 88, value: P(0, 0) }]);
const hand = C(92, 56), fl = P(hand.x, FB.y - 26);
const pos: any[] = [];
for (let i = 0; i < 3; i++) pos.push({ frame: i * 10, value: hand, easing: IN }, { frame: i * 10 + 5, value: fl, easing: OUT });
pos.push({ frame: 30, value: hand, easing: INOUT }, { frame: 36, value: P(HC.x + 30, HC.y - 150), easing: L }, { frame: 44, value: P((HC.x + hx) / 2, 70), easing: L }, { frame: 52, value: P(hx, hy - 20), easing: L }, { frame: 58, value: P(hx, hy + 40), easing: IN }, { frame: 68, value: P(hx - 10, FB.y - 26) });
const parts: any[] = [[BALL, '#F28C28', 5, 'ball'], ['M-26 0 L26 0', null, 4, 'seam'], ['M0 -26 L0 26', null, 4, 'seam']];
for (const [d, c, sw, nm] of parts) { const id = c ? await shape(d, 1.3, 0, 0, hand, c, sw, nm) : await shape(d, 1.3, 0, 0, hand, null, sw, nm, '#1C2024'); await kf(id, 'position', pos); await kf(id, 'rotation', [{ frame: 30, value: 0, easing: L }, { frame: 58, value: 540 }]); await kf(id, 'scale', [{ frame: 0, value: P(0, 0), easing: POP }, { frame: 4, value: P(100, 100) }]); await kf(id, 'opacity', [{ frame: 0, value: 100 }, { frame: 70, value: 100, easing: L }, { frame: 78, value: 0 }]); }
await pose([[0], [5, 0, 0, 104, 96], [10], [15, 0, 0, 104, 96], [20], [25, 0, 0, 104, 96], [30, 0, 0, 108, 92], [38, 0, -120, 96, 106, 0, -4, OUT], [48, 0, 0, 106, 94, 0, 0, IN], [54], [62, 0, -60, 98, 104, 0, 4, OUT], [70, 0, 0, 104, 96, 0, 0, IN], [76], [90]]);
await say('SWISH!', P(hx - 110, hy - 150), 42, 1.85, 2.85, '#F28C28', '#FFFFFF', 1);
await burst('conf', P(hx, hy + 20), 14, 56, ['#E5484D', '#F5C443', '#30A46C', '#5B9BD5', '#FF7EB6'], 1.5, 190, 0.9, 360);
await RING(P(hx, hy), 54, 160, '#F5C443', 7, 0.3);
return JSON.stringify(info);`.replace('BALL,', JSON.stringify(BALL).replace(/"/g, "'") + ',')];
D.bodybuilder = [2.8, `const info = RIG();
const glow: any = await external_create_shape({ shape: 'ellipse', size: { width: 420, height: 420 }, position: P(300, CY - 20), fill_color: H('#F5C443'), name: 'glow' });
await external_reorder_layer({ layer_id: glow.layer_id, position: 'behind', sibling_layer_id: BODY });
await kf(glow.layer_id, 'scale', [{ frame: 0, value: P(60, 60) }, ...[10, 26, 42].map((f) => ({ frame: f, value: P(105, 105), easing: OUT })), { frame: 60, value: P(120, 120) }]);
await kf(glow.layer_id, 'opacity', [{ frame: 0, value: 0 }, { frame: 10, value: 45, easing: L }, { frame: 18, value: 15, easing: L }, { frame: 26, value: 45, easing: L }, { frame: 34, value: 15, easing: L }, { frame: 42, value: 50, easing: L }, { frame: 70, value: 0 }]);
await pose([[0], [6, 0, 0, 110, 90], [10, 0, -10, 112, 104, 0, 0, OUT], [18, 0, 0, 104, 96], [22, 0, 0, 110, 90], [26, 0, -10, 116, 106, 0, 0, OUT], [34, 0, 0, 104, 96], [38, 0, 0, 112, 88], [44, 0, -24, 122, 110, 0, 0, OUT], [60, 0, -24, 122, 110], [68, 0, 0, 100, 100, 0, 0, IN], [74, 0, 0, 104, 96], [84]]);
for (const [f, side] of [[10, -1], [26, 1], [44, -1], [44, 1]] as number[][]) { const at = C(side < 0 ? 4 : 96, 40); const id = await pk('spark', 2.8, at, '#FFFFFF', 4); await popIO(id, f / 30, (f + 12) / 30, 120); await kf(id, 'rotation', [{ frame: f, value: 0, easing: OUT }, { frame: f + 12, value: 90 }]); await burst('dot', at, 5, f, ['#F5C443'], 1, 70, 0.4); }
for (let i = 0; i < 3; i++) { const t: any = await external_create_text({ text: '+100 STR', position: P(300 + (i - 1) * 150, 300), font_size: 30, font_family: 'Fredoka', font_variant: 'Bold', fill_color: H(['#30A46C', '#F5C443', '#E5484D'][i]), align: 'center', name: 'str' }); const f0 = 12 + i * 16; await kf(t.layer_id, 'position', [{ frame: f0, value: P(300 + (i - 1) * 150, 330), easing: OUT }, { frame: f0 + 30, value: P(300 + (i - 1) * 150, 200) }]); await popIO(t.layer_id, f0 / 30, (f0 + 28) / 30, 110); }
await say('BEAST MODE!', headTop(-30), 38, 1.5, 2.6, '#F5C443');
await rain('star', 8, 44, 80, ['#F5C443', '#FFFFFF'], 1.3, 80, 520, -20, 860, 180);
return JSON.stringify(info);`];
D.detective = [3.0, `const info = RIG();
const MG = 'M0 -34 C18.8 -34 34 -18.8 34 0 C34 18.8 18.8 34 0 34 C-18.8 34 -34 18.8 -34 0 C-34 -18.8 -18.8 -34 0 -34 Z';
const mpos = [{ frame: 0, value: C(110, 70), easing: INOUT }, { frame: 16, value: C(80, 30), easing: INOUT }, { frame: 32, value: C(20, 45), easing: INOUT }, { frame: 48, value: C(50, 82), easing: INOUT }, { frame: 62, value: C(52, 38), easing: INOUT }];
const lens = await shape(MG, 1.6, 0, 0, C(110, 70), '#BFE6FF', 8, 'lens');
const hdl = await shape('M24 24 L58 58', 1.6, 0, 0, C(110, 70), null, 14, 'handle', '#8B5A2B');
const shine = await shape('M-16 -12 Q-12 -20 -2 -22', 1.6, 0, 0, C(110, 70), null, 6, 'shine', '#FFFFFF');
for (const id of [lens, hdl, shine]) { await kf(id, 'position', mpos); await kf(id, 'scale', [{ frame: 0, value: P(0, 0), easing: POP }, { frame: 6, value: P(100, 100) }, { frame: 62, value: P(100, 100), easing: OUT }, { frame: 68, value: P(160, 160), easing: IN }, { frame: 76, value: P(0, 0) }]); }
await kf(lens, 'opacity', [{ frame: 0, value: 85 }]);
await pose([[0], [16, 0, 0, 100, 100, 3, 6], [32, 0, 0, 100, 100, -3, -6], [48, 0, 6, 104, 96, 0, 4], [56, 0, 0, 100, 100, 0, 0], [62, 0, -40, 96, 106, 0, 0, OUT], [70, 0, 0, 104, 96, 0, 0, IN], [78], [90]]);
const PR = 'M0 -12 C7 -12 9 -4 8 4 C7 12 -7 12 -8 4 C-9 -4 -7 -12 0 -12 Z';
for (let i = 0; i < 6; i++) { const at = P(60 + i * 90, FB.y + 40 + (i % 2) * 22); const id = await shape(PR, 1.6, 0, 0, at, '#6B4A2E', 3, 'print'); await kf(id, 'rotation', [{ frame: 0, value: 90 }]); await popIO(id, (4 + i * 6) / 30, 2.6, 100); }
const q: any = await external_create_text({ text: '?', position: P(HC.x + 110, HC.y - 150), font_size: 110, font_family: 'Fredoka', font_variant: 'Bold', fill_color: H('#F5C443'), align: 'center', name: 'q' });
await popIO(q.layer_id, 0.3, 1.8, 120); await kf(q.layer_id, 'rotation', [{ frame: 9, value: -12, easing: INOUT }, { frame: 24, value: 12, easing: INOUT }, { frame: 40, value: -12, easing: INOUT }, { frame: 54, value: 0 }]);
const ex: any = await external_create_text({ text: '!', position: P(HC.x + 110, HC.y - 150), font_size: 130, font_family: 'Fredoka', font_variant: 'Bold', fill_color: H('#E5484D'), align: 'center', name: 'ex' });
await popIO(ex.layer_id, 1.9, 2.9, 130);
await say('AHA!', P(150, 190), 46, 2.0, 2.9, '#FFFFFF', '#1C2024', 1);
await burst('spark', C(52, 38), 8, 62, ['#FFFFFF', '#F5C443'], 2, 160, 0.6);
return JSON.stringify(info);`];
D.dino = [2.8, `const info = RIG();
const ps: any[] = [[0], [8, 0, 0, 110, 90], [14, 0, -20, 100, 108, 0, -8, OUT]];
for (let i = 0; i < 8; i++) ps.push([18 + i * 3, i % 2 ? 7 : -7, -20, 102, 106, i % 2 ? 2 : -2, 0, L]);
ps.push([44, 0, 0, 104, 96, 0, 0, IN], [52], [60, 0, -50, 96, 106, 0, 0, OUT], [68, 0, 0, 104, 96, 0, 0, IN], [76], [84]);
await pose(ps);
const mouth = P(HC.x, HC.y - 70);
for (let i = 0; i < 4; i++) await RING(mouth, 16 + i * 6, 260 + i * 60, i % 2 ? '#7CE3B2' : '#FFFFFF', 9, 0.8);
await say('RAWR!', headTop(-40), 58, 0.5, 1.7, '#30A46C', '#FFFFFF');
for (let i = 0; i < 4; i++) { const at = C(i < 2 ? -18 : 118, 30 + (i % 2) * 30); const id = await pk('bolt', 2.2, at, '#F5C443', 4); await popIO(id, (18 + i * 4) / 30, (34 + i * 4) / 30, 110); }
await rain('dot', 10, 16, 50, ['#A0703D', '#6B4A2E'], 1.4, 60, 540, -20, 400, 0);
const feet = P(FB.x, FB.y - 6);
for (const sx of [-1, 1]) for (const [k, d] of [[1.7, 0], [1.2, 4]] as number[][]) { const a = P(feet.x + sx * (70 + d * 8), feet.y - 10); const id = await pk('puff', k, a, '#FFFFFF', 5); await flyAB(id, a, P(a.x + sx * 100, a.y - 30), (16 + d) / 30, 0.8, 0, 40, 140); }
await RING(feet, 68, 300, '#FFFFFF', 8);
await burst('leaf', headTop(80), 0, 0, ['#30A46C'], 1, 1);
return JSON.stringify(info);`.replace("await burst('leaf', headTop(80), 0, 0, ['#30A46C'], 1, 1);\n", '')];
const all = JSON.parse(localStorage.getItem('__hsD') || '{}'); Object.assign(all, D); localStorage.setItem('__hsD', JSON.stringify(all)); Object.keys(all).length
