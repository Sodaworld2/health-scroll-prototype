const D = {};
D.racer = [2.8, `const info = RIG();
await pose([[0], [8, 0, 0, 110, 92, -4], [14, -30, 0, 104, 96, -8, 0, OUT], [22, 60, 0, 100, 100, 6], [30, -40, 0, 104, 96, -6], [38, 40, 0, 100, 100, 4], [46, 0, 0, 108, 92, 0], [52, 0, -60, 96, 106, 0, 0, OUT], [60, 0, 0, 106, 94, 0, 0, IN], [66], [84]]);
await speed(560, [330, 430, 530, 630, 720], 10, 46, 1, 140);
for (let i = 0; i < 8; i++) { const a = P(FB.x + (i % 2 ? 80 : -80), FB.y - 10); const id = await pk('puff', 1.4 + (i % 3) * .4, a, i % 2 ? '#C9CED6' : '#FFFFFF', 5); await flyAB(id, a, P(a.x - 160 - i * 10, a.y - 40 - (i % 3) * 30), (10 + i * 4) / 30, 0.7, 0, 40, 150); }
const FL = 'M0 0 L60 0 L60 40 L0 40 Z';
for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const id = await shape('M0 0 L10 0 L10 10 L0 10 Z', 1, 0, 0, P(420 + c * 10, 130 + r * 10), (r + c) % 2 ? '#1C2024' : '#FFFFFF', 0.5, 'check'); await kf(id, 'scale', [{ frame: 0, value: P(0, 0) }, { frame: 44, value: P(0, 0), easing: POP }, { frame: 52, value: P(100, 100) }, { frame: 78, value: P(100, 100), easing: IN }, { frame: 84, value: P(0, 0) }]); }
const pole = await shape('M0 0 L0 110', 1, 0, 0, P(416, 126), null, 6, 'pole', '#1C2024');
await kf(pole, 'scale', [{ frame: 0, value: P(0, 0) }, { frame: 44, value: P(0, 0), easing: POP }, { frame: 52, value: P(100, 100) }, { frame: 78, value: P(100, 100), easing: IN }, { frame: 84, value: P(0, 0) }]);
await say('VROOM!', P(150, 190), 46, 0.3, 1.5, '#E5484D', '#FFFFFF', 1);
await burst('conf', P(450, 150), 12, 52, ['#E5484D', '#F5C443', '#FFFFFF', '#1C2024'], 1.4, 170, 0.8);
await say('1ST!', headTop(-30), 50, 1.75, 2.7, '#F5C443');
return JSON.stringify(info);`];
D.runner = [2.8, `const info = RIG();
const ps: any[] = [[0]]; for (let i = 0; i < 10; i++) ps.push([4 + i * 4, i % 2 ? 6 : -6, i % 2 ? 0 : -26, i % 2 ? 106 : 96, i % 2 ? 94 : 106, i % 2 ? 5 : -5, 0, L]);
ps.push([46, 0, 0, 108, 92], [54, 0, -90, 96, 106, 0, 0, OUT], [62, 0, 0, 106, 94, 0, 0, IN], [68], [84]); await pose(ps);
await speed(40, [340, 440, 540, 640], 4, 46, -1, 130); await speed(560, [380, 500, 610], 6, 46, 1, 110);
for (let i = 0; i < 6; i++) { const a = P(FB.x + (i % 2 ? 50 : -50), FB.y - 6); const id = await pk('puff', 1.2, a, '#E8D9C0', 4); await flyAB(id, a, P(a.x + (i % 2 ? 90 : -90), a.y - 30), (6 + i * 6) / 30, 0.5, 0, 40, 130); }
for (let i = 0; i < 3; i++) { const id = await shape('M0 -10 Q7 0 7 4 C7 8 3.9 11 0 11 C-3.9 11 -7 8 -7 4 Q-7 0 0 -10 Z', 2, 0, 0, P(HC.x + (i - 1) * 70, HC.y - 200), '#8FD3FF', 4, 'sweat'); await flyAB(id, P(HC.x + (i - 1) * 70, HC.y - 200), P(HC.x + (i - 1) * 150, HC.y - 140), (14 + i * 8) / 30, 0.6, 0, 70, 110); }
const tape = await shape('M-150 0 L150 0', 1, 0, 0, P(300, CY - 40), null, 12, 'tape', '#E5484D');
await kf(tape, 'trim_end', [{ frame: 0, value: 0 }, { frame: 44, value: 0, easing: OUT }, { frame: 50, value: 100 }]); await kf(tape, 'opacity', [{ frame: 0, value: 100 }, { frame: 56, value: 100, easing: L }, { frame: 60, value: 0 }]);
await say('NEW PB!', headTop(-30), 46, 1.75, 2.75, '#30A46C', '#FFFFFF');
await burst('star', headTop(40), 7, 56, ['#F5C443', '#FFFFFF'], 1.8, 170, 0.7);
return JSON.stringify(info);`];
D.santa = [3.0, `const info = RIG();
await pose([[0], [8, 0, 0, 100, 100, 0, -6], [16, 0, 0, 100, 100, 0, 6], [24, 0, 0, 100, 100, 0, -6], [32, 0, 0, 108, 92], [40, 0, -70, 96, 106, 0, 0, OUT], [48, 0, 0, 106, 94, 0, 0, IN], [54], [64, 0, 0, 104, 96, 0, 0], [70], [90]]);
const GB = 'M-20 -14 L20 -14 L20 20 L-20 20 Z';
const cols = [['#E5484D', '#F5C443'], ['#30A46C', '#E5484D'], ['#5B9BD5', '#FFFFFF'], ['#B388FF', '#F5C443'], ['#F5C443', '#E5484D'], ['#FF7EB6', '#FFFFFF']];
for (let i = 0; i < 6; i++) { const a = P(300, CY - 120), b = P(80 + i * 88, 640 + (i % 2) * 60); const f0 = 38 + i * 3; const box = await shape(GB, 1.6, 0, 0, a, cols[i][0], 5, 'gift'); const rib = await shape('M-5 -14 L5 -14 L5 20 L-5 20 Z', 1.6, 0, 0, a, cols[i][1], 3, 'ribbon'); for (const id of [box, rib]) { await arc(id, a, b, -260 - (i % 3) * 40, f0, f0 + 20, i % 2 ? 180 : -180); await kf(id, 'opacity', [{ frame: 0, value: 0 }, { frame: f0 - 1, value: 0, easing: L }, { frame: f0, value: 100, easing: L }, { frame: 80, value: 100, easing: L }, { frame: 88, value: 0 }]); } }
await rain('star', 14, 0, 90, ['#FFFFFF'], 0.9, 40, 560, -20, 900, 90);
await say('HO HO HO!', headTop(-40), 42, 0.2, 1.4, '#E5484D', '#FFFFFF');
await say('MERRY!', P(150, 200), 40, 1.7, 2.9, '#30A46C', '#FFFFFF', 1);
return JSON.stringify(info);`];
D.snowboarder = [2.8, `const info = RIG();
await pose([[0], [8, 0, 0, 112, 88], [16, 0, -200, 94, 106, 0, 0, OUT], [22, 0, -250, -100, 100, 0, 0], [28, 0, -250, 100, 100, 0, 0], [34, 0, -200, -100, 100], [40, 0, 0, 100, 100, 0, 0, IN], [44, 0, 0, 114, 86], [52, 0, 0, 100, 100, -6], [60, 0, 0, 100, 100, 6], [68], [84]]);
const feet = P(FB.x, FB.y - 6);
for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1; const a = P(feet.x + s * 40, feet.y - 6); const id = await pk('dot', 1.2 + (i % 3) * .5, a, '#FFFFFF', 3); await flyAB(id, a, P(a.x + s * (90 + i * 12), a.y - 60 - (i % 4) * 30), (40 + (i % 4)) / 30, 0.7, 0, 60, 120); }
await RING(feet, 40, 320, '#FFFFFF', 9);
const FLK = 'M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z';
for (let i = 0; i < 10; i++) { const x = 50 + i * 55, y0 = -20 - (i % 3) * 60; const id = await shape(FLK, 1.4, 0, 0, P(x, y0), '#FFFFFF', 3, 'flake'); await kf(id, 'position', [{ frame: 0, value: P(x, y0), easing: L }, { frame: 84, value: P(x + 30, 900) }]); await kf(id, 'rotation', [{ frame: 0, value: 0, easing: L }, { frame: 84, value: 360 }]); }
await say('SHRED!', headTop(-40), 48, 1.5, 2.6, '#5B9BD5', '#FFFFFF');
await burst('spark', headTop(60), 6, 26, ['#FFFFFF', '#8FD3FF'], 2, 160, 0.6);
return JSON.stringify(info);`];
D.superhero = [3.0, `const info = RIG();
await pose([[0], [8, 0, 0, 112, 88], [20, 0, -520, 90, 112, 0, 0, OUT], [34, 0, -520, 90, 112], [44, 0, 0, 100, 100, 0, 0, IN], [46, 0, 0, 120, 80], [54, 0, 0, 100, 100], [62, 0, -40, 98, 104, 0, 0, OUT], [68, 0, 0, 104, 96, 0, 0, IN], [74], [90]]);
for (let i = 0; i < 4; i++) { const x = 260 + i * 27; const l: any = await external_create_shape({ shape: 'rectangle', size: { width: 8, height: 120 }, roundness: 4, position: P(x, FB.y), fill_color: H('#FFFFFF'), stroke: { color: ink, width: 3 }, name: 'whoosh' }); await kf(l.layer_id, 'position', [{ frame: 8, value: P(x, FB.y - 60), easing: OUT }, { frame: 22, value: P(x, FB.y + 40) }, { frame: 36, value: P(x, 80), easing: IN }, { frame: 44, value: P(x, FB.y - 160) }]); await kf(l.layer_id, 'opacity', [{ frame: 0, value: 0 }, { frame: 8, value: 100, easing: L }, { frame: 20, value: 0, easing: L }, { frame: 36, value: 0, easing: L }, { frame: 38, value: 100, easing: L }, { frame: 46, value: 0 }]); }
const feet = P(FB.x, FB.y - 6);
await RING(feet, 44, 420, '#F5C443', 12); await RING(feet, 47, 320, '#FFFFFF', 8);
const bm = await pk('boom', 6, feet, '#F5C443', 7); await popIO(bm, 44 / 30, 54 / 30, 110);
for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1; const a = P(feet.x + s * 40, feet.y - 10); const id = await pk('dot', 1.6, a, '#A0703D', 3); await flyAB(id, a, P(a.x + s * (100 + i * 14), a.y - 80 - (i % 3) * 40), 44 / 30, 0.7, 0, 80, 100); }
await say('POW!', P(150, 200), 58, 1.5, 2.6, '#E5484D', '#FFFFFF', 1);
await burst('star', headTop(40), 8, 50, ['#F5C443', '#FFFFFF'], 1.9, 200, 0.8);
return JSON.stringify(info);`];
D.surfer = [3.0, `const info = RIG();
const WV = 'M-320 0 C-260 -40 -200 -40 -140 0 C-80 40 -20 40 40 0 C100 -40 160 -40 220 0 C260 26 300 30 340 20 L340 140 L-320 140 Z';
const w1 = await shape(WV, 1, 0, 0, P(300, FB.y + 30), '#5B9BD5', 6, 'wave');
const w2 = await shape(WV, 1, 0, 0, P(300, FB.y + 60), '#8FD3FF', 6, 'wave');
for (const [id, dir] of [[w1, 1], [w2, -1]] as any[]) { await kf(id, 'position', [{ frame: 0, value: P(300 - dir * 60, FB.y + (dir > 0 ? 30 : 60)), easing: INOUT }, { frame: 45, value: P(300 + dir * 60, FB.y + (dir > 0 ? 20 : 50)), easing: INOUT }, { frame: 90, value: P(300 - dir * 60, FB.y + (dir > 0 ? 30 : 60)) }]); await kf(id, 'opacity', [{ frame: 0, value: 0 }, { frame: 6, value: 100, easing: L }, { frame: 80, value: 100, easing: L }, { frame: 90, value: 0 }]); }
await pose([[0], [10, 0, -10, 100, 100, -6], [22, 20, 6, 104, 96, 6], [34, -20, -14, 100, 100, -6], [44, 0, 0, 108, 92, 0], [52, 0, -100, 96, 106, -10, 0, OUT], [62, 0, 0, 106, 94, 0, 0, IN], [70, 0, 0, 100, 100, 5], [78, 0, 0, 100, 100, -4], [90]]);
for (let i = 0; i < 12; i++) { const a = P(FB.x + (i % 2 ? 90 : -90), FB.y + 10); const id = await pk('dot', 1.2 + (i % 3) * .4, a, i % 3 ? '#FFFFFF' : '#8FD3FF', 3); await arc(id, a, P(a.x + (i % 2 ? 1 : -1) * (60 + i * 12), a.y + 30), -120 - (i % 4) * 30, 60, 76, 0); await showFor(id, 60, 76); }
await say('WOO!', headTop(-40), 52, 1.75, 2.85, '#30A46C', '#FFFFFF');
const sun: any = await external_create_shape({ shape: 'ellipse', size: { width: 110, height: 110 }, position: P(500, 140), fill_color: H('#F5C443'), stroke: { color: ink, width: 6 }, name: 'sun' });
await popIO(sun.layer_id, 0.1, 2.8, 110);
return JSON.stringify(info);`];
D.swimmer = [2.8, `const info = RIG();
const WV = 'M-320 0 C-280 -20 -240 -20 -200 0 C-160 20 -120 20 -80 0 C-40 -20 0 -20 40 0 C80 20 120 20 160 0 C200 -20 240 -20 280 0 C300 10 320 12 340 10 L340 200 L-320 200 Z';
const wt = await shape(WV, 1, 0, 0, P(300, FB.y - 120), '#5B9BD5', 6, 'water');
await kf(wt, 'opacity', [{ frame: 0, value: 0 }, { frame: 8, value: 75, easing: L }, { frame: 74, value: 75, easing: L }, { frame: 84, value: 0 }]);
await kf(wt, 'position', [{ frame: 0, value: P(260, FB.y - 120), easing: INOUT }, { frame: 42, value: P(340, FB.y - 120), easing: INOUT }, { frame: 84, value: P(260, FB.y - 120) }]);
await pose([[0], [8, 0, 0, 108, 92], [16, 0, -120, 94, 106, 0, 0, OUT], [26, 0, 40, 100, 100, 0, 0, IN], [36, 0, 20, 100, 100, -5], [46, 0, 40, 100, 100, 5], [56, 0, 20, 100, 100, -5], [64, 0, 0, 104, 96, 0, 0], [72, 0, -40, 98, 104, 0, 0, OUT], [78, 0, 0, 104, 96, 0, 0, IN], [84]]);
const sp = P(FB.x, FB.y - 120);
for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1; const id = await shape('M0 -10 Q7 0 7 4 C7 8 3.9 11 0 11 C-3.9 11 -7 8 -7 4 Q-7 0 0 -10 Z', 1.8 + (i % 3) * .4, 0, 0, sp, '#8FD3FF', 4, 'drop'); await arc(id, sp, P(sp.x + s * (60 + i * 14), sp.y + 40), -160 - (i % 4) * 40, 26, 44, 0); await showFor(id, 26, 44); }
await RING(sp, 26, 360, '#FFFFFF', 9, 0.3);
for (let i = 0; i < 8; i++) { const a = P(180 + i * 34, FB.y - 60); const id = await shape('M0 -9 C5 -9 9 -5 9 0 C9 5 5 9 0 9 C-5 9 -9 5 -9 0 C-9 -5 -5 -9 0 -9 Z', 1.2 + (i % 3) * .4, 0, 0, a, '#E8F6FF', 3, 'bubble'); await flyAB(id, a, P(a.x + (i % 2 ? 20 : -20), a.y - 300), (30 + i * 4) / 30, 1.1, 0, 60, 120); }
await say('SPLASH!', P(150, 200), 44, 0.85, 2.0, '#5B9BD5', '#FFFFFF', 1);
await say('GOLD!', headTop(-40), 44, 2.1, 2.8, '#F5C443');
return JSON.stringify(info);`];
D.yoga = [3.2, `const info = RIG();
await pose([[0], [12, 0, -10, 100, 100], [30, 0, -150, 100, 100, 0, 0, INOUT], [44, 0, -130, 100, 100], [58, 0, -150, 100, 100], [72, 0, -130, 100, 100], [86, 0, 0, 100, 100, 0, 0, INOUT], [96]]);
const c = P(HC.x, HC.y - 40);
for (let i = 0; i < 3; i++) { const r: any = await external_create_shape({ shape: 'ellipse', size: { width: 260 + i * 90, height: 260 + i * 90 }, position: P(300, CY - 40), fill_color: 'none', stroke: { color: H(['#B388FF', '#7CE3B2', '#F5C443'][i]), width: 6 }, name: 'aura' }); await external_reorder_layer({ layer_id: r.layer_id, position: 'behind', sibling_layer_id: BODY }); await kf(r.layer_id, 'position', [{ frame: 12, value: P(300, CY - 20), easing: INOUT }, { frame: 30, value: P(300, CY - 170), easing: INOUT }, { frame: 72, value: P(300, CY - 150), easing: INOUT }, { frame: 86, value: P(300, CY - 20) }]); await kf(r.layer_id, 'scale', [{ frame: 0, value: P(0, 0) }, { frame: 14 + i * 5, value: P(0, 0), easing: OUT }, { frame: 30 + i * 5, value: P(100, 100), easing: INOUT }, { frame: 58, value: P(110, 110), easing: INOUT }, { frame: 80, value: P(100, 100), easing: IN }, { frame: 90, value: P(0, 0) }]); await kf(r.layer_id, 'opacity', [{ frame: 0, value: 80 }]); }
for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r = 190 + (i % 3) * 30; const id = await shape('M0 -10 Q9 -4 0 12 Q-9 -4 0 -10 Z', 2, 0, 0, P(300, 360), i % 2 ? '#FFB7C5' : '#FF7EB6', 3, 'petal'); const k: any[] = []; for (let f = 20; f <= 80; f += 10) { const t = a + (f - 20) / 30; k.push({ frame: f, value: P(300 + Math.cos(t) * r, CY - 150 + Math.sin(t) * r * .6), easing: L }); } await kf(id, 'position', k); await kf(id, 'rotation', [{ frame: 20, value: 0, easing: L }, { frame: 80, value: 360 }]); await showFor(id, 22, 82); }
const om: any = await external_create_text({ text: 'ommm...', position: P(470, 170), font_size: 40, font_family: 'Fredoka', font_variant: 'Bold', fill_color: H('#7A5AF8'), align: 'center', name: 'om' });
await popIO(om.layer_id, 1.0, 2.7, 110); await kf(om.layer_id, 'position', [{ frame: 30, value: P(470, 180), easing: INOUT }, { frame: 80, value: P(470, 140) }]);
await burst('spark', P(300, CY - 200), 8, 30, ['#FFFFFF', '#F5C443'], 2, 220, 0.7);
await say('ZEN!', P(150, 200), 44, 2.4, 3.15, '#7CE3B2', '#1C2024', 1);
return JSON.stringify(info);`];
const all = JSON.parse(localStorage.getItem('__hsD') || '{}'); Object.assign(all, D); localStorage.setItem('__hsD', JSON.stringify(all)); Object.keys(all).length
