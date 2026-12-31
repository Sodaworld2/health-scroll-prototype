// Health Scroll drawn icons instead of emojis (2026-12-31). The user asked for no emojis anywhere in the app.
// Every emoji that shows up on screen (built screens, toasts, Capi's speech bubbles) is swapped for a small
// hand-drawn SVG in the app's style: #1C2024 outline, flat fill, a white highlight. Emojis without a drawing are
// removed. Plain text marks (✓ ★ ✕ ➜ ♪) are typography and stay.
(() => {
  const O = '#1C2024', sw = 'stroke="' + O + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  const hl = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>`;
  const heart = (c) => svg(`<path d="M12 20.5 C5 15.5 2.5 12 2.5 8.6 A4.6 4.6 0 0 1 12 6.6 A4.6 4.6 0 0 1 21.5 8.6 C21.5 12 19 15.5 12 20.5Z" fill="${c}" ${sw}/>${hl('M6 8.2 Q6.3 6.4 8 6')}`);
  const face = (mouth, extra = '') => svg(`<circle cx="12" cy="12" r="9.3" fill="#FFD45A" ${sw}/><circle cx="8.8" cy="10" r="1.2" fill="${O}"/><circle cx="15.2" cy="10" r="1.2" fill="${O}"/>${mouth}${extra}${hl('M6.5 8 Q7.5 5.6 10 5')}`);
  const happy = face(`<path d="M8 14 Q12 18 16 14" fill="none" ${sw}/>`);
  const sad = face(`<path d="M8.4 16.4 Q12 13.4 15.6 16.4" fill="none" ${sw}/>`, `<path d="M16.6 12.6 q1 2 0 2.6 q-1-.6 0-2.6Z" fill="#7FD3F7" stroke="${O}" stroke-width="1"/>`);
  const meh = face(`<path d="M8.6 15.4 H15.4" fill="none" ${sw}/>`);
  const hand = svg(`<path d="M7 13 V6.5 a1.4 1.4 0 0 1 2.8 0 V11 V4.8 a1.4 1.4 0 0 1 2.8 0 V11 V5.6 a1.4 1.4 0 0 1 2.8 0 V11.5 V8 a1.4 1.4 0 0 1 2.8 0 V14 C18.2 18.5 15.6 21 12.2 21 C9.4 21 8 19.6 6.4 17.2 L4.2 13.6 a1.5 1.5 0 0 1 2.6-1.5Z" fill="#F7C99A" ${sw}/>`);
  const note = svg(`<path d="M9 17.5 V5.5 L19 3.5 V15.5" fill="none" ${sw}/><ellipse cx="6.7" cy="17.6" rx="2.6" ry="2.1" fill="#B78CF0" ${sw}/><ellipse cx="16.7" cy="15.6" rx="2.6" ry="2.1" fill="#B78CF0" ${sw}/>`);
  const book = svg(`<path d="M3 5.5 Q7.5 4 12 6.5 V20 Q7.5 17.5 3 19Z" fill="#7FD3F7" ${sw}/><path d="M21 5.5 Q16.5 4 12 6.5 V20 Q16.5 17.5 21 19Z" fill="#FFFFFF" ${sw}/>${hl('M5 8 Q7.5 7.3 10 8.4')}`);
  const sprout = svg(`<path d="M12 21 V12" fill="none" ${sw}/><path d="M12 13 C12 8 8 6 3.5 6.5 C3.5 11 6.5 13.5 12 13Z" fill="#7BCB5A" ${sw}/><path d="M12 11 C12 6.5 15.5 3.8 20.5 4.2 C20.5 8.8 17 11.4 12 11Z" fill="#9BDE72" ${sw}/>`);
  const drop = svg(`<path d="M12 2.8 C16 8 18.5 11.4 18.5 14.6 A6.5 6.5 0 0 1 5.5 14.6 C5.5 11.4 8 8 12 2.8Z" fill="#7FD3F7" ${sw}/>${hl('M8.6 14 Q8.8 11.6 10.4 10')}`);
  const flame = svg(`<path d="M12 21.2 C7.2 21.2 4.6 18.2 4.6 14.6 C4.6 10.6 8 8.8 8.6 4.2 C11.6 6 12.4 8.6 12.2 10.8 C13.6 9.8 14.2 8.4 14.2 7 C17.4 9.4 19.4 12 19.4 14.8 C19.4 18.4 16.6 21.2 12 21.2Z" fill="#FF8A3D" ${sw}/><path d="M12 21 C9.8 21 8.6 19.6 8.6 17.8 C8.6 15.6 10.6 14.6 11.2 12.6 C13.8 14 15.4 15.8 15.4 17.8 C15.4 19.6 14.2 21 12 21Z" fill="#FFD45A" ${sw}/>`);
  const star = svg(`<path d="M12 2.8 L14.7 8.6 L21 9.3 L16.3 13.6 L17.6 19.9 L12 16.7 L6.4 19.9 L7.7 13.6 L3 9.3 L9.3 8.6Z" fill="#FFD45A" ${sw}/>${hl('M9 10.3 L10.4 9.8')}`);
  const sparkle = svg(`<path d="M10 3 Q11 9 16.5 10 Q11 11 10 17 Q9 11 3.5 10 Q9 9 10 3Z" fill="#FFD45A" ${sw}/><path d="M18 14 Q18.5 17 21 17.5 Q18.5 18 18 21 Q17.5 18 15 17.5 Q17.5 17 18 14Z" fill="#FFF3B0" ${sw}/>`);
  const crown = svg(`<path d="M3.5 18 L2.8 7.5 L8 11.5 L12 4.5 L16 11.5 L21.2 7.5 L20.5 18Z" fill="#F5C443" ${sw}/><path d="M3.5 18 H20.5 V20.5 H3.5Z" fill="#E0A82E" ${sw}/>${hl('M6 15 L5.7 11.5')}`);
  const gem = svg(`<path d="M7 4 H17 L21 9 L12 20.5 L3 9Z" fill="#9EE6F5" ${sw}/><path d="M3 9 H21 M9.5 4.3 L8 9 L12 20 L16 9 L14.5 4.3" fill="none" stroke="${O}" stroke-width="1" opacity=".55"/>${hl('M6.5 8 L8 5.6')}`);
  const party = svg(`<path d="M3.5 20.5 L8.5 7.5 L16.5 15.5Z" fill="#FF8AB8" ${sw}/><path d="M6 14 L10 17.5 M7.4 10.6 L13.4 15.8" fill="none" stroke="#FFD45A" stroke-width="1.6"/><circle cx="15.5" cy="5" r="1.3" fill="#7FD3F7" ${sw}/><circle cx="20" cy="10" r="1.3" fill="#FFD45A" ${sw}/><path d="M12 6 Q13.5 3.5 12.5 2 M17.5 12 Q20 10.8 21.5 12.4" fill="none" ${sw}/>`);
  const sun = svg(`<circle cx="12" cy="12" r="4.8" fill="#FFD45A" ${sw}/><path d="M12 2.5 V4.6 M12 19.4 V21.5 M2.5 12 H4.6 M19.4 12 H21.5 M5.3 5.3 L6.8 6.8 M17.2 17.2 L18.7 18.7 M5.3 18.7 L6.8 17.2 M17.2 6.8 L18.7 5.3" fill="none" ${sw}/>`);
  const camera = svg(`<path d="M3 8.5 Q3 7 4.5 7 H7.5 L9 4.8 H15 L16.5 7 H19.5 Q21 7 21 8.5 V18 Q21 19.5 19.5 19.5 H4.5 Q3 19.5 3 18Z" fill="#B9C2CC" ${sw}/><circle cx="12" cy="13" r="4" fill="#7FD3F7" ${sw}/>${hl('M10.2 12 Q10.6 10.8 11.8 10.6')}`);
  const lock = svg(`<path d="M7.5 10.5 V7.5 a4.5 4.5 0 0 1 9 0 V10.5" fill="none" ${sw}/><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.4" fill="#F5C443" ${sw}/><circle cx="12" cy="15.2" r="1.5" fill="${O}"/>`);
  const eyes = svg(`<ellipse cx="7.8" cy="12" rx="4.2" ry="5.8" fill="#fff" ${sw}/><ellipse cx="16.2" cy="12" rx="4.2" ry="5.8" fill="#fff" ${sw}/><circle cx="8.8" cy="12.8" r="2" fill="${O}"/><circle cx="17.2" cy="12.8" r="2" fill="${O}"/>`);
  const people = svg(`<circle cx="8" cy="7.5" r="3" fill="#F7C99A" ${sw}/><circle cx="16.5" cy="7.5" r="3" fill="#F7C99A" ${sw}/><path d="M2.5 20 Q2.5 12.5 8 12.5 Q13.5 12.5 13.5 20Z" fill="#7FD3F7" ${sw}/><path d="M11 20 Q11 12.5 16.5 12.5 Q22 12.5 22 20Z" fill="#FF8AB8" ${sw}/>`);
  const pencil = svg(`<path d="M4 20 L5 15.5 L15.5 5 a2.1 2.1 0 0 1 3 3 L8 18.5Z" fill="#FFD45A" ${sw}/><path d="M4 20 L5 15.5 L8 18.5Z" fill="#F7C99A" ${sw}/><path d="M13.8 6.7 L16.8 9.7" fill="none" ${sw}/>`);
  const shoe = svg(`<path d="M2.8 16.5 V9.8 Q2.8 8.5 4.2 8.6 L8 9 Q9 11.5 11.5 11.5 L17 12.6 Q21.3 13.6 21.3 16.5 V17.6 H2.8Z" fill="#7FD3F7" ${sw}/><path d="M2.8 17.6 H21.3 V19.5 H2.8Z" fill="#fff" ${sw}/><path d="M9.5 12.5 L10.6 10.6 M12 13 L13.1 11.2" fill="none" ${sw}/>`);
  const bricks = svg(`<rect x="2.8" y="5" width="18.4" height="14" rx="1.4" fill="#E7744E" ${sw}/><path d="M2.8 9.7 H21.2 M2.8 14.3 H21.2 M9 5 V9.7 M15 9.7 V14.3 M9 14.3 V19" fill="none" ${sw}/>`);
  const icecream = svg(`<path d="M7.5 11.5 L12 21.5 L16.5 11.5Z" fill="#E9B26E" ${sw}/><path d="M6.4 11.6 Q5 6.8 8.4 5.4 Q9.6 2.4 12.5 3 Q16.4 2.8 16.6 6.4 Q19.2 8.2 17.6 11.6Z" fill="#FFB3CF" ${sw}/>${hl('M8.4 8 Q9 6.5 10.6 6')}`);
  const bag = svg(`<path d="M8.5 7.5 V5.5 Q8.5 4 10 4 H14 Q15.5 4 15.5 5.5 V7.5" fill="none" ${sw}/><rect x="3" y="7.5" width="18" height="12.5" rx="2" fill="#A87A4E" ${sw}/><path d="M3 12.5 H21" fill="none" ${sw}/>`);
  const wind = svg(`<path d="M3 9 H14 A2.8 2.8 0 1 0 11.4 5.2 M3 13 H18 A2.8 2.8 0 1 1 15.4 16.8 M3 17 H9" fill="none" stroke="#7FB7D6" stroke-width="2.2" stroke-linecap="round"/>`);
  const leg = svg(`<path d="M9 2.8 H14.5 L14 12 L16.5 18 H20.5 Q21.5 18 21.5 19.6 V21 H11.5 L9.6 13.5Z" fill="#F7C99A" ${sw}/>`);
  const flower = svg(`<g fill="#FF9EC4" ${sw}><circle cx="12" cy="6.5" r="3.4"/><circle cx="17.2" cy="10.3" r="3.4"/><circle cx="15.2" cy="16.4" r="3.4"/><circle cx="8.8" cy="16.4" r="3.4"/><circle cx="6.8" cy="10.3" r="3.4"/></g><circle cx="12" cy="11.8" r="2.7" fill="#FFD45A" ${sw}/>`);
  const moon = svg(`<path d="M15.5 3.3 A8.8 8.8 0 1 0 20.7 15.5 A7 7 0 0 1 15.5 3.3Z" fill="#FFE07A" ${sw}/>`);
  const hourglass = svg(`<path d="M6 3 H18 M6 21 H18" fill="none" ${sw}/><path d="M7 3 Q7 9 12 12 Q7 15 7 21 H17 Q17 15 12 12 Q17 9 17 3Z" fill="#fff" ${sw}/><path d="M9 19.5 Q12 16 15 19.5Z M9.4 6.5 H14.6 Q13.5 9 12 10 Q10.5 9 9.4 6.5Z" fill="#F5C443"/>`);
  const phone = svg(`<rect x="6" y="2.8" width="12" height="18.4" rx="2.6" fill="#B9C2CC" ${sw}/><rect x="7.8" y="5" width="8.4" height="12.4" rx="1" fill="#7FD3F7" stroke="${O}" stroke-width="1"/><circle cx="12" cy="19.2" r=".9" fill="${O}"/>`);
  const palette = svg(`<path d="M12 3 C6.5 3 2.8 6.8 2.8 11.6 C2.8 16.6 6.8 20.8 11.6 20.8 C13.4 20.8 13.6 19 12.6 17.8 C11.4 16.4 12.4 14.6 14.2 14.6 H16.6 C19.4 14.6 21.2 12.8 21.2 10.4 C21.2 6.2 17.2 3 12 3Z" fill="#F4E2C6" ${sw}/><circle cx="7.4" cy="11.6" r="1.6" fill="#FF6B6B" ${sw}/><circle cx="9.6" cy="7.2" r="1.6" fill="#FFD45A" ${sw}/><circle cx="14.6" cy="6.8" r="1.6" fill="#7BCB5A" ${sw}/><circle cx="17.6" cy="10" r="1.6" fill="#7FD3F7" ${sw}/>`);
  const trash = svg(`<path d="M4 6.5 H20 M9.5 6.5 V4.5 H14.5 V6.5" fill="none" ${sw}/><path d="M5.6 6.5 L6.8 20.5 H17.2 L18.4 6.5Z" fill="#B9C2CC" ${sw}/><path d="M10 10 V17 M14 10 V17" fill="none" ${sw}/>`);
  const duck = svg(`<path d="M4 13 Q4 19.5 11.5 19.5 Q19.5 19.5 20 13.5 Q16.5 15 14.5 12 Q16.5 9.6 15 6.8 Q13 4.2 10 5.4 Q7.4 6.6 8.4 10.4 Q6 10.6 4 13Z" fill="#FFD45A" ${sw}/><path d="M14.8 8 L18.6 8.6 L15.4 10.2Z" fill="#FF8A3D" ${sw}/><circle cx="12.4" cy="7.8" r="1" fill="${O}"/>`);
  const gamepad = svg(`<path d="M7 7.5 H17 Q21.5 7.5 21.6 13 Q21.8 18.5 18.6 18.5 Q16.8 18.5 15.6 16 H8.4 Q7.2 18.5 5.4 18.5 Q2.2 18.5 2.4 13 Q2.5 7.5 7 7.5Z" fill="#B78CF0" ${sw}/><path d="M7.6 10.8 V14.4 M5.8 12.6 H9.4" fill="none" ${sw}/><circle cx="15.6" cy="11.4" r="1.1" fill="${O}"/><circle cx="17.8" cy="13.6" r="1.1" fill="${O}"/>`);
  const gift = svg(`<rect x="3.5" y="9" width="17" height="11.5" rx="1.4" fill="#FF8AB8" ${sw}/><rect x="2.5" y="6.5" width="19" height="4" rx="1" fill="#FF6B9E" ${sw}/><path d="M12 6.5 V20.5" fill="none" stroke="#FFD45A" stroke-width="2.4"/><path d="M12 6.5 Q8 2 6.6 4.6 Q6 6.5 12 6.5 Q16 2 17.4 4.6 Q18 6.5 12 6.5Z" fill="#FFD45A" ${sw}/>`);
  const glove = svg(`<path d="M6.5 13 V8.5 Q6.5 3.5 12.5 3.5 Q19 3.5 19 9.5 V13 Q19 16 16.5 17 V19.5 H8.5 V17 Q6.5 16 6.5 13Z" fill="#FF6B6B" ${sw}/><path d="M6.5 11 Q3.5 10.5 3.8 13 Q4.2 15.2 7 14.5" fill="#FF6B6B" ${sw}/><path d="M8.5 19.5 H16.5 V21.2 H8.5Z" fill="#fff" ${sw}/>${hl('M9.5 7.5 Q10.5 5.8 12.5 5.6')}`);
  const target = svg(`<circle cx="12" cy="12" r="9" fill="#fff" ${sw}/><circle cx="12" cy="12" r="6" fill="#FF6B6B" ${sw}/><circle cx="12" cy="12" r="2.8" fill="#fff" ${sw}/><circle cx="12" cy="12" r="1" fill="${O}"/>`);
  const coin = svg(`<circle cx="12" cy="12" r="9" fill="#F5C443" ${sw}/><circle cx="12" cy="12" r="6" fill="none" stroke="#C98E1D" stroke-width="1.4"/><path d="M12 8.6 V15.4" stroke="#C98E1D" stroke-width="1.8" stroke-linecap="round"/>${hl('M7 9.4 Q8 7.4 10 6.8')}`);
  const hammer = svg(`<path d="M11.5 10.5 L19.8 18.8 a1.6 1.6 0 0 1-2.3 2.3 L9.2 12.8" fill="#C89A6A" ${sw}/><path d="M4 9 L9.5 3.5 L14.5 6.5 L12.5 8.5 L13.5 9.5 L10 13 L9 12 L7 14Z" fill="#B9C2CC" ${sw}/>`);
  const broom = svg(`<path d="M18.5 3 L12 11" fill="none" stroke="#A87A4E" stroke-width="2.4" stroke-linecap="round"/><path d="M10 9.5 L14.5 13 L11 21 Q6 20 3 16Z" fill="#F5C443" ${sw}/><path d="M6 17.5 L9.5 13.8 M8.6 19.6 L11.4 15.4" fill="none" ${sw}/>`);
  const buoy = svg(`<circle cx="12" cy="12" r="8.8" fill="#FF6B6B" ${sw}/><circle cx="12" cy="12" r="4" fill="#fff" ${sw}/><path d="M5.8 5.8 L9.2 9.2 M14.8 14.8 L18.2 18.2 M18.2 5.8 L14.8 9.2 M9.2 14.8 L5.8 18.2" stroke="#fff" stroke-width="3.2"/><circle cx="12" cy="12" r="8.8" fill="none" ${sw}/><circle cx="12" cy="12" r="4" fill="none" ${sw}/>`);
  const ball = svg(`<circle cx="12" cy="12" r="9" fill="#FF9A4A" ${sw}/><path d="M3 12 H21 M12 3 V21 M5.6 5.6 Q10 12 5.6 18.4 M18.4 5.6 Q14 12 18.4 18.4" fill="none" stroke="${O}" stroke-width="1.2"/>`);
  const bolt = svg(`<path d="M13.5 2.5 L4.8 13.6 H11.2 L10 21.5 L19.2 10.2 H12.8Z" fill="#FFD45A" ${sw}/>`);
  const medal = (c) => svg(`<path d="M7 2.8 L10.2 9.6 M17 2.8 L13.8 9.6" fill="none" stroke="#7FB7D6" stroke-width="3"/><circle cx="12" cy="14.8" r="6.2" fill="${c}" ${sw}/><path d="M12 11.6 L13 13.8 L15.3 14 L13.6 15.5 L14.1 17.8 L12 16.6 L9.9 17.8 L10.4 15.5 L8.7 14 L11 13.8Z" fill="#fff" opacity=".8"/>`);
  const trophy = svg(`<path d="M7 3.5 H17 V9.5 A5 5 0 0 1 7 9.5Z" fill="#F5C443" ${sw}/><path d="M7 5.5 H4 Q4 10 7.6 10.6 M17 5.5 H20 Q20 10 16.4 10.6" fill="none" ${sw}/><path d="M10.5 14.2 H13.5 L14 17 H10Z" fill="#E0A82E" ${sw}/><rect x="7.5" y="17" width="9" height="3.5" rx="1" fill="#A87A4E" ${sw}/>`);
  const flag = svg(`<path d="M5 21.5 V3" fill="none" ${sw}/><path d="M5 3.8 H19 L16.5 8.3 L19 12.8 H5Z" fill="#fff" ${sw}/><path d="M8.5 3.8 H12 V8.3 H8.5Z M12 8.3 H15.5 V12.8 H12Z M5 8.3 H8.5 V12.8 H5Z" fill="${O}"/>`);
  const bell = svg(`<path d="M12 3 Q17.5 3 17.5 9.5 V14 L19.5 17 H4.5 L6.5 14 V9.5 Q6.5 3 12 3Z" fill="#F5C443" ${sw}/><path d="M9.6 19.2 a2.4 2.4 0 0 0 4.8 0" fill="none" ${sw}/>`);
  const house = svg(`<path d="M3 11.5 L12 3.5 L21 11.5" fill="none" ${sw}/><path d="M5.5 10 V20.5 H18.5 V10" fill="#FFF3DC" ${sw}/><rect x="10" y="14" width="4" height="6.5" fill="#E7744E" ${sw}/>`);
  const plate = svg(`<circle cx="12" cy="12.5" r="8.5" fill="#fff" ${sw}/><circle cx="12" cy="12.5" r="5" fill="#F4E2C6" ${sw}/><path d="M2 4 V9 M4 4 V9 M3 9 V20" fill="none" stroke="${O}" stroke-width="1.3" stroke-linecap="round"/><path d="M21.5 4 Q19.5 6 19.5 9.5 H21.5 V20" fill="none" stroke="${O}" stroke-width="1.3" stroke-linecap="round"/>`);
  const refresh = svg(`<path d="M19.5 10 A7.8 7.8 0 0 0 5.4 7.2 M4.5 14 A7.8 7.8 0 0 0 18.6 16.8" fill="none" stroke="#2E6B2F" stroke-width="2" stroke-linecap="round"/><path d="M5 3 V7.6 H9.6 M19 21 V16.4 H14.4" fill="none" stroke="#2E6B2F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  const snow = svg(`<path d="M12 2.5 V21.5 M3.8 7.2 L20.2 16.8 M3.8 16.8 L20.2 7.2 M9.5 3.8 L12 6 L14.5 3.8 M9.5 20.2 L12 18 L14.5 20.2" fill="none" stroke="#5DB3DA" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`);
  const rocket = svg(`<path d="M12 2.5 Q17 6.5 17 13 L14.5 16.5 H9.5 L7 13 Q7 6.5 12 2.5Z" fill="#fff" ${sw}/><circle cx="12" cy="9.5" r="2" fill="#7FD3F7" ${sw}/><path d="M7 13 L4 17 L8.5 16.5 M17 13 L20 17 L15.5 16.5" fill="#FF6B6B" ${sw}/><path d="M10 16.5 Q12 21.8 14 16.5Z" fill="#FF8A3D" ${sw}/>`);
  const check = svg(`<circle cx="12" cy="12" r="9" fill="#7BCB5A" ${sw}/><path d="M7.6 12.4 L10.6 15.2 L16.4 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`);
  const nophone = svg(`<rect x="6" y="2.8" width="12" height="18.4" rx="2.6" fill="#B9C2CC" ${sw}/><circle cx="12" cy="12" r="8.6" fill="none" stroke="#E5484D" stroke-width="2.4"/><path d="M6 6 L18 18" stroke="#E5484D" stroke-width="2.4" stroke-linecap="round"/>`);
  const muscle = svg(`<path d="M3.5 17 Q3 10.5 6.8 7.5 L8.6 4 Q10.8 3 12 4.4 L10.6 8.4 Q14.6 6.8 17.6 9.4 Q21.2 12.6 19.4 16.6 Q17.4 20.6 11 20 Q5.2 19.6 3.5 17Z" fill="#F7C99A" ${sw}/><path d="M11.2 12.4 Q13.6 11.6 15.6 13" fill="none" ${sw}/>${hl('M14.5 9.5 Q16.8 10 18 12')}`);
  const sweat = svg(`<path d="M8 3 C10.5 6.5 12 8.6 12 10.6 a4 4 0 0 1-8 0 C4 8.6 5.5 6.5 8 3Z M16.5 10 C18.5 12.8 19.6 14.4 19.6 16 a3.1 3.1 0 0 1-6.2 0 C13.4 14.4 14.5 12.8 16.5 10Z" fill="#7FD3F7" ${sw}/>`);
  const brokenHeart = svg(`<path d="M12 20.5 C5 15.5 2.5 12 2.5 8.6 A4.6 4.6 0 0 1 12 6.6 L10.4 10.6 L13 13 L11.4 16.6 M12 6.6 A4.6 4.6 0 0 1 21.5 8.6 C21.5 12 19 15.5 12 20.5" fill="#FF6B6B" ${sw}/>`);
  const memo = svg(`<path d="M5.5 3 H14.5 L18.5 7 V21 H5.5Z" fill="#fff" ${sw}/><path d="M14.5 3 V7 H18.5" fill="none" ${sw}/><path d="M8.5 11 H15.5 M8.5 14 H15.5 M8.5 17 H13" fill="none" stroke="${O}" stroke-width="1.2" stroke-linecap="round"/>`);
  const thumbs = svg(`<path d="M7.5 10.5 L11 3.8 Q13.4 3.8 13 6.6 L12.4 9.6 H18.2 Q20.4 9.8 20 12 L18.6 18.4 Q18.2 20.2 16.4 20.2 H7.5Z" fill="#F7C99A" ${sw}/><rect x="3" y="10" width="4.5" height="10.5" rx="1" fill="#7FD3F7" ${sw}/>`);
  const clock = svg(`<circle cx="12" cy="13" r="8" fill="#fff" ${sw}/><path d="M12 8.6 V13 L15 15" fill="none" ${sw}/><path d="M9.5 2.8 H14.5 M12 2.8 V5" fill="none" ${sw}/>`);

  const MAP = {
    '✅': check, '💪': muscle, '⭐': star, '🌟': star, '👑': crown, '✨': sparkle, '💎': gem, '🔥': flame,
    '👋': hand, '✋': hand, '🙌': hand, '🙆': hand, '✌': hand, '👉': hand, '👇': hand, '👆': hand, '👍': thumbs, '🤝': people,
    '🎉': party, '🎊': party, '🥳': party, '🎈': party, '☀': sun, '🌞': sun, '🏖': sun, '📸': camera, '🎥': camera,
    '🔒': lock, '🔐': lock, '👀': eyes, '👯': people, '💧': drop, '💦': sweat, '✏': pencil, '📝': memo, '📄': memo,
    '👟': shoe, '🏃': shoe, '🦵': leg, '🧱': bricks, '🍦': icecream, '🍨': icecream, '🍡': icecream,
    '❤': heart('#FF6B6B'), '💛': heart('#FFD45A'), '💚': heart('#7BCB5A'), '💔': brokenHeart, '💼': bag,
    '📖': book, '📚': book, '🌱': sprout, '🌿': sprout, '🍃': sprout, '🪴': sprout,
    '🎸': note, '🎵': note, '🎶': note, '🎹': note, '🥁': note, '🎤': note, '🔊': note, '💨': wind,
    '🌸': flower, '🌈': flower, '🦋': flower, '🌙': moon, '😴': moon, '💤': moon, '⏳': hourglass, '⏱': clock, '🕰': clock,
    '📵': nophone, '📱': phone, '🎨': palette, '🗑': trash, '🦆': duck, '🕹': gamepad, '🎮': gamepad, '👾': gamepad,
    '🎂': gift, '🎁': gift, '🥊': glove, '🎯': target, '🪙': coin, '💰': coin, '👷': hammer, '🔨': hammer, '🧹': broom, '🛟': buoy,
    '🏀': ball, '⚽': ball, '⚡': bolt, '🥇': medal('#F5C443'), '🥈': medal('#D7DDE3'), '🥉': medal('#D9965B'), '🏆': trophy, '🏁': flag,
    '🔔': bell, '🏠': house, '🏰': house, '🍽': plate, '🍅': plate, '🔄': refresh, '❄': snow, '🧊': snow, '🥶': snow, '🚀': rocket, '💡': sparkle,
    '😄': happy, '😁': happy, '😉': happy, '🙂': happy, '😜': happy, '😏': happy, '🙃': happy, '😅': happy,
    '🥺': sad, '😢': sad, '😱': sad, '😬': meh, '😤': meh,
  };
  // any pictograph emoji (+ variation selector / skin tone / zero-width joins / flags)
  const RE = /(?:[\u{1F1E6}-\u{1F1FF}]{2}|(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{231A}-\u{23FF}\u{2934}\u{2935}\u{3030}\u{303D}\u{1F000}-\u{1F2FF}])(?:️|[\u{1F3FB}-\u{1F3FF}])?(?:‍(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}])️?)*)/gu;
  const KEEP = new Set(['✓', '✔', '✕', '✖', '★', '☆', '➜', '♪', '☐', '☑', '⬆', '⬇', '➕', '✱']);
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'TITLE', 'NOSCRIPT']);
  const base = (e) => e.replace(/[️‍]|[\u{1F3FB}-\u{1F3FF}]/gu, '').slice(0, 2).replace(/[\uD800-\uDBFF]$/, '') ;
  function fix(node) {
    const t = node.nodeValue; if (!t || !RE.test(t)) return; RE.lastIndex = 0;
    const p = node.parentNode; if (!p || SKIP.has(p.nodeName) || p.closest?.('svg, [contenteditable]')) return;
    const frag = document.createDocumentFragment(); let last = 0, m, changed = false;
    while ((m = RE.exec(t))) {
      const e = m[0], first = [...e][0]; if (KEEP.has(first)) continue;
      changed = true; frag.append(t.slice(last, m.index)); last = m.index + e.length;
      const icon = MAP[first] || MAP[base(e)];
      if (icon) { const s = document.createElement('span'); s.className = 'ei'; s.innerHTML = icon; frag.append(s); }
    }
    if (!changed) return;
    let rest = t.slice(last); frag.append(rest);
    // a removed emoji can leave a double space or a lonely space at the end
    p.replaceChild(frag, node);
  }
  function walk(root) {
    if (root.nodeType === 3) return fix(root);
    if (root.nodeType !== 1 || SKIP.has(root.nodeName) || root.closest?.('svg')) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = []; let n; while ((n = w.nextNode())) list.push(n); list.forEach(fix);
  }
  const css = document.createElement('style');
  css.textContent = '.ei{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.22em;line-height:0;margin:0 .04em}.ei svg{width:100%;height:100%;display:block;overflow:visible}';
  document.head.appendChild(css);
  const start = () => { walk(document.body); new MutationObserver((ms) => { for (const m of ms) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(walk); } }).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  window.emojiIcon = (e) => MAP[[...e][0]] || '';
})();
