/* Zeus & Sakura — hand-drawn cartoon art, all SVG, no image files. */
const O = '#4a2a1c'; // warm brown line, like hand-inked cels

// A "cloud" of circles/ellipses drawn with one merged outline (cartoon fluff).
function cloud(shapes, fill, sw = 2.2, stroke = O, extra = '') {
  const sh = (s, st) => s[0] === 'e'
    ? `<ellipse cx="${s[1]}" cy="${s[2]}" rx="${s[3]}" ry="${s[4]}" ${st}/>`
    : `<circle cx="${s[0]}" cy="${s[1]}" r="${s[2]}" ${st}/>`;
  return `<g ${extra}>${shapes.map(s => sh(s, `fill="${fill}" stroke="${stroke}" stroke-width="${sw * 2}"`)).join('')}${shapes.map(s => sh(s, `fill="${fill}"`)).join('')}</g>`;
}

// blend two hex colours (t: 0..1)
function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

/* ---------------- ZEUS: a brown parti poodle with multicolour spots ---------------- */
function zeus(o = {}) {
  const { x = 0, y = 0, s = 1, flip = false, hat = false, cape = false, bubbles = false, puppy = false,
    run = false, shades = false, collar = true, collarColor = '#d62f45',
    eyePatch = true, tap = true, cls = 'bob', shadow = true, gray = 0, spots = true, bow = '', crown = false } = o;
  // Parti coat: brown base with cream, dark-chocolate and apricot spots (pups pass one `patch` colour).
  // `gray` (0..1) turns him from young brown to distinguished silver.
  const g = Math.max(0, Math.min(1, gray));
  const coat = o.coat || mix('#9b6644', '#b4b0ac', g), shade = o.shade || mix('#7f5234', '#8e8a86', g);
  const sp = o.patch ? [o.patch, o.patch, o.patch, o.patch, o.patch, o.patch]
    : ['#f3e2c7', '#5c3520', '#e0a86a', '#f3e2c7', '#5c3520', '#e0a86a'].map((c, i) => mix(c, ['#eeedeb', '#6f6b68', '#cfcac4'][i % 3], g));
  const earC = o.patch || mix('#5c3520', '#7a7672', g);
  const eyeC = o.patch ? o.patch : mix('#f3e2c7', '#f1f0ee', g);
  const grizzle = g > 0 ? `<g opacity="${(g * .9).toFixed(2)}"><ellipse cx="120" cy="-164" rx="24" ry="13" fill="#eeedeb"/><path d="M84 -203 q 6 -6 14 -2 M108 -154 q 6 6 14 4 M128 -156 l6 8 M120 -158 l2 9" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>` : '';

  const leg = (lx, c, k) => `<g class="${run ? k : ''}"><rect x="${lx - 11}" y="-82" width="22" height="66" rx="9" fill="${c}" stroke="${O}" stroke-width="2.2"/>${cloud([[lx, -16, 15], [lx - 9, -9, 10], [lx + 9, -9, 10]], c)}</g>`;

  const capeSvg = cape ? `<g class="flutter"><path d="M48 -150 C 5 -165 -60 -150 -125 -70 Q -108 -58 -92 -72 Q -78 -52 -60 -68 Q -44 -52 -28 -70 C 0 -100 30 -122 62 -136 Z" fill="url(#capeG)" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-40 -110 l14 -2 -8 14 12 -1 -22 24 6 -18 -11 1z" fill="#ffd23f"/></g>` : '';

  // tail: darker chocolate (pups pass a solid colour)
  const tailC = o.patch ? o.patch : mix('#4a2a17', '#6f6b68', g), tailStick = o.patch ? coat : mix('#5c3520', '#7a7672', g);
  const tail = `<g class="wag"><path d="M-68 -118 Q -95 -135 -100 -165" stroke="${O}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-68 -118 Q -95 -135 -100 -165" stroke="${tailStick}" stroke-width="7" fill="none" stroke-linecap="round"/>${cloud([[-102, -176, 18], [-116, -183, 12], [-89, -188, 12], [-104, -196, 13]], tailC)}</g>`;

  const legs = leg(-55, shade, 'legA') + leg(-27, shade, 'legB') + leg(30, coat, 'legB') + leg(58, coat, 'legA');
  const body = cloud([[-62, -104, 32], [-32, -124, 36], [4, -126, 36], [38, -114, 34], [50, -88, 28], [-48, -78, 30], [-12, -78, 34], [24, -80, 30], [-80, -114, 22]], coat);
  // fur shading (belly shadow, back highlight) and spots
  const fur = `<ellipse cx="-8" cy="-72" rx="58" ry="16" fill="#3a1f12" opacity=".18"/><ellipse cx="-10" cy="-138" rx="46" ry="12" fill="#fff" opacity=".14"/>
    ${spots ? [[-36, -108, 19], [-12, -90, 11], [16, -120, 14], [-60, -88, 9], [36, -96, 10], [-20, -136, 8]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${sp[i]}"/>`).join('') : ''}`;

  const head = cloud([[48, -136, 26], [60, -154, 24], ['e', 112, -168, 32, 19], [78, -180, 32], [64, -210, 17], [82, -219, 20], [99, -208, 15], [52, -196, 13]], coat);
  const topSpot = `${spots ? `<circle cx="80" cy="-222" r="11" fill="${sp[1]}" opacity=".9"/>` : ''}${bow ? `<g transform="translate(80 -236) rotate(-12)"><path d="M0 0 L-18 -10 L-18 10Z M0 0 L18 -10 L18 10Z" fill="${bow}" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/><circle r="5" fill="${bow}" stroke="${O}" stroke-width="1.8"/></g>` : ''}<ellipse cx="100" cy="-160" rx="22" ry="8" fill="#3a1f12" opacity=".15"/>`;
  const eyeR = puppy ? [9.5, 11.5] : [8, 10];
  const face = `
    ${eyePatch ? `<ellipse cx="89" cy="-185" rx="16" ry="13" fill="${eyeC}"/>` : ''}
    <g class="blink"><ellipse cx="90" cy="-182" rx="${eyeR[0]}" ry="${eyeR[1]}" fill="#2a160c"/><circle cx="92" cy="-182" r="${eyeR[0] * .55}" fill="#5b3415"/><circle cx="93.5" cy="-186.5" r="3.3" fill="#fff"/><circle cx="87" cy="-177" r="1.5" fill="#fff"/>
      <path d="M80 -189 Q 90 -195 100 -188" stroke="#2a160c" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
    <path d="M80 -201 Q 90 -207 101 -200" stroke="${O}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <circle cx="106" cy="-164" r="7" fill="url(#blushG)"/>
    ${grizzle}<ellipse cx="142" cy="-171" rx="8" ry="6" fill="#20130d"/><ellipse cx="144" cy="-173" rx="2.6" ry="1.6" fill="#fff" opacity=".8"/>
    <path d="M117 -157 Q 128 -148 139 -158" stroke="${O}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M124 -153 q 2 14 9 12 q 6 -2 2 -13z" fill="#e8687f" stroke="${O}" stroke-width="1.6"/>
    ${shades ? `<g><rect x="74" y="-194" width="34" height="20" rx="8" fill="#111"/><rect x="108" y="-188" width="12" height="4" fill="#111"/><path d="M79 -189 l10 0" stroke="#6ad" stroke-width="3" stroke-linecap="round"/></g>` : ''}`;
  const ear = cloud([[60, -176, 15], [56, -158, 16], [57, -143, 13]], earC, 2.2, O, 'class="earflop"');
  const coll = collar ? `<path d="M36 -123 Q 56 -105 80 -129" stroke="${O}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M36 -123 Q 56 -105 80 -129" stroke="${collarColor}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="58" cy="-104" r="8.5" fill="url(#goldG)" stroke="${O}" stroke-width="1.8"/><path d="M60 -111 l-5 7 4 0 -3 7 7 -9 -4 0 3 -5z" fill="${O}"/>` : '';
  const hatSvg = hat ? `<g transform="rotate(-14 82 -226)"><polygon points="62,-226 104,-226 83,-292" fill="#7b5cff" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/><path d="M69 -246 L97 -246 M75 -266 L91 -266" stroke="#ffd23f" stroke-width="6"/><polygon points="83,-292 104,-226 92,-226" fill="#3a1f12" opacity=".18"/><circle cx="83" cy="-294" r="9" fill="#ff6f91" stroke="${O}" stroke-width="1.8"/></g>` : '';
  const crownSvg = crown ? `<g transform="translate(82 -230) rotate(-8)"><path d="M-22 0 L-26 -30 L-11 -16 L0 -36 L11 -16 L26 -30 L22 0Z" fill="url(#goldG)" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><rect x="-22" y="-4" width="44" height="7" rx="2" fill="url(#goldG)" stroke="${O}" stroke-width="1.6"/><circle cy="-12" r="4.5" fill="#e63946"/><circle cx="-13" cy="-8" r="3" fill="#4cc9f0"/><circle cx="13" cy="-8" r="3" fill="#06d6a0"/></g>` : '';
  const bub = bubbles ? [[66, -234, 11], [88, -244, 14], [108, -230, 9], [56, -220, 8], [120, -214, 7]].map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#eefaff" stroke="#8ecae6" stroke-width="2"/><circle cx="${b[0] - b[2] / 3}" cy="${b[1] - b[2] / 3}" r="${b[2] / 4}" fill="#fff"/>`).join('') : '';

  const headGroup = puppy ? `<g transform="translate(70 -150) scale(1.25) translate(-70 150)">${head}${topSpot}${ear}${face}${hatSvg}${bub}</g>` : `${head}${topSpot}${ear}${face}${coll}${hatSvg}${crownSvg}${bub}`;
  const sh = shadow ? `<ellipse cx="0" cy="-4" rx="95" ry="12" fill="#2a160c" opacity=".22" filter="url(#soft)"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${sh}<g class="zeus ${tap ? 'tap' : ''}"><g class="${cls}">${capeSvg}${tail}${legs}${body}${fur}${headGroup}${puppy && collar ? coll : ''}</g></g></g>`;
}

/* ---------------- SAKURA (aka Mom): host of The Zeus Show ----------------
   High curly updo, spiral curls framing her face, soft mauve smile, gold heart necklace.
   outfit: 'famu' (orange & green college gear) | 'corporate' (navy suit) | 'black' (all-black fit) */
function sakura(o = {}) {
  const { x = 0, y = 0, s = 1, flip = false, pose = 'stand', outfit = 'famu', shades = false, cls = 'bob2', shadow = true } = o;
  const skin = 'url(#skinG)', skinFlat = '#c68c60', shadeSkin = '#8e5835', hair = 'url(#hairG)', hairLine = '#1c110b', curl = '#2a1810';
  const OUT = {
    famu: { top: '#f47a20', trim: '#0b6b3a', sleeve: '#f47a20', cuff: '#0b6b3a' },
    corporate: { top: '#2b3a55', trim: '#1f2a40', sleeve: '#2b3a55', cuff: '#fff' },
    black: { top: '#151515', trim: '#0b0b0b', sleeve: '#141414', cuff: '#d4af37' },
  }[outfit];

  const arm = (sx, sy, mx, my, ex, ey, k = '') => {
    const d = `M${sx} ${sy} L ${mx} ${my} L ${ex} ${ey}`;
    return `<g class="${k}"><path d="${d}" stroke="${O}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${OUT.sleeve}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".14" transform="translate(-2 -1)"/><circle cx="${ex}" cy="${ey}" r="6.5" fill="${OUT.cuff}" stroke="${O}" stroke-width="1.5"/><ellipse cx="${ex + (ex - mx) * .06}" cy="${ey + (ey - my) * .08}" rx="7" ry="8" fill="${skinFlat}" stroke="${O}" stroke-width="1.8"/></g>`;
  };
  const P = {
    stand: [[-28, -206, -44, -168, -42, -128], [28, -206, 44, -168, 42, -128]],
    wave: [[-28, -206, -44, -168, -42, -128], [28, -206, 56, -180, 64, -250, 'waveArm']],
    cheer: [[-28, -206, -66, -238, -56, -300, 'cheerL'], [28, -206, 66, -238, 56, -300, 'cheerR']],
    hip: [[-28, -206, -58, -176, -30, -146], [28, -206, 44, -168, 42, -128]],
  }[pose] || [];
  const arms = P.map(a => arm(...a)).join('');

  // ---- clothes
  const shoe = (c, heel) => `<path d="M-30 -4 q 0 -14 14 -14 q 8 0 10 8 l0 6z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M30 -4 q 0 -14 -14 -14 q -8 0 -10 8 l0 6z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>${heel ? `<path d="M-28 -4 v6 M28 -4 v6" stroke="${O}" stroke-width="3"/>` : ''}`;
  const necklace = `<path d="M-11 -230 Q 0 -214 11 -230" stroke="url(#goldG)" stroke-width="1.3" fill="none"/><path d="M0 -216 c -3 -4 -7 0 0 5 c 7 -5 3 -9 0 -5z" fill="url(#goldG)" stroke="#a87b12" stroke-width=".6"/>`;
  let clothes = '';
  if (outfit === 'famu') {
    clothes = `<path d="M-30 -132 L-28 -14 L-4 -14 L0 -100 L4 -14 L28 -14 L30 -132Z" fill="${OUT.trim}" stroke="${O}" stroke-width="2"/>
      <path d="M-28 -24 h24 M4 -24 h24" stroke="#f47a20" stroke-width="4"/>${shoe('#fff6ee')}<path d="M-27 -8 h20 M27 -8 h-20" stroke="#f47a20" stroke-width="3"/>
      <path d="M-28 -214 Q -38 -170 -34 -128 L34 -128 Q 38 -170 28 -214 Q 0 -222 -28 -214Z" fill="${OUT.top}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="-34" y="-138" width="68" height="10" rx="3" fill="${OUT.trim}" stroke="${O}" stroke-width="1.6"/>
      <path d="M-18 -214 Q 0 -196 18 -214" stroke="${OUT.trim}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-6 -206 l-2 18 M6 -206 l2 18" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
      <text x="0" y="-160" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="17" fill="${OUT.trim}" stroke="#fff" stroke-width="2.5" paint-order="stroke">FAMU</text>
      <path d="M12 -214 Q 30 -170 34 -132 L 24 -132 Q 22 -170 8 -212Z" fill="#2a160c" opacity=".15"/>`;
  } else if (outfit === 'corporate') {
    clothes = `<path d="M-18 -74 L-20 -12 h12 L-4 -74Z M4 -74 L8 -12 h12 L18 -74Z" fill="${skinFlat}" stroke="${O}" stroke-width="2"/>${shoe('#1b1b1b', true)}
      <path d="M-32 -124 L-27 -70 L27 -70 L32 -124Z" fill="${OUT.trim}" stroke="${O}" stroke-width="2"/><path d="M0 -84 v14" stroke="${O}" stroke-width="1.5"/>
      <path d="M-14 -216 L0 -176 L14 -216Z" fill="${skinFlat}"/>
      <path d="M-30 -214 Q -40 -170 -34 -116 L34 -116 Q 40 -170 30 -214 Q 0 -222 -30 -214Z" fill="${OUT.top}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-14 -216 L0 -176 L14 -216 L10 -216 L0 -190 L-10 -216Z" fill="#fff"/>
      <path d="M-15 -216 L-2 -172 L-18 -156 L-24 -206Z M15 -216 L2 -172 L18 -156 L24 -206Z" fill="#22304a" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="0" cy="-150" r="2.6" fill="#d9a21b"/><circle cx="0" cy="-134" r="2.6" fill="#d9a21b"/>
      <path d="M-26 -150 h10 M16 -150 h10" stroke="#fff" stroke-width="1" opacity=".4"/>
      <path d="M12 -214 Q 32 -170 34 -116 L 24 -116 Q 22 -170 8 -212Z" fill="#000" opacity=".18"/>`;
  } else {
    // black-tie: off-the-shoulder black satin mermaid gown, leg slit, gold belt, sparkle, gold heels
    clothes = `<path d="M-30 -216 Q 0 -232 30 -216 L 31 -204 L -31 -204Z" fill="${skinFlat}" stroke="${O}" stroke-width="1.6"/>
      <path d="M8 -64 L 20 -2 L 2 -2 Z" fill="${skinFlat}" stroke="${O}" stroke-width="1.6"/>
      <path d="M2 -2 q 6 -8 16 -6 l 4 6z" fill="#d4af37" stroke="${O}" stroke-width="1.4"/><path d="M-14 0 q 6 -6 14 -4" stroke="#d4af37" stroke-width="3" fill="none"/>
      <path d="M-31 -210 Q -14 -200 0 -208 Q 14 -200 31 -210 Q 32 -180 22 -150 Q 32 -122 28 -92 Q 22 -62 24 -44 Q 36 -18 54 -1 Q 30 4 8 -2 L 8 -64 L 20 -2 L 2 -2 Q -30 4 -54 -1 Q -36 -18 -24 -44 Q -22 -62 -28 -92 Q -32 -122 -22 -150 Q -32 -180 -31 -210Z" fill="url(#gownG)" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-24 -196 Q -28 -170 -18 -150 Q -26 -120 -22 -92 Q -18 -64 -20 -44 Q -28 -22 -42 -6" stroke="#fff" stroke-width="3" opacity=".22" fill="none" stroke-linecap="round"/>
      <path d="M16 -196 Q 20 -172 14 -152" stroke="#fff" stroke-width="2" opacity=".14" fill="none" stroke-linecap="round"/>
      <path d="M-22 -150 Q 0 -144 22 -150" stroke="url(#goldG)" stroke-width="3.2" fill="none"/><circle cx="0" cy="-147" r="3.4" fill="url(#goldG)" stroke="#a87b12" stroke-width=".8"/>
      ${[[-14, -186], [10, -176], [-6, -128], [14, -112], [-18, -100], [-10, -60], [-30, -22], [30, -16], [-4, -34], [18, -136]].map((p, k) => `<circle class="twinkle" style="animation-delay:${(k * .37).toFixed(2)}s" cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#fff" opacity=".8"/>`).join('')}
      <path d="M-31 -210 Q -36 -204 -40 -200 M31 -210 Q 36 -204 40 -200" stroke="#0b0b0b" stroke-width="6" stroke-linecap="round"/>`;
  }

  // ---- hair: sleek pulled-back top, high curly updo, spiral curls framing the face
  const bun = `<g class="hairSway">${cloud([[0, -348, 30], [-24, -340, 20], [24, -340, 20], [-14, -366, 20], [14, -368, 20], [0, -380, 17], [-30, -356, 14], [30, -358, 14]], hair, 1.8, hairLine)}
    ${[[-18, -366, 7], [8, -378, 6], [22, -350, 7], [-28, -346, 6], [4, -352, 6], [-6, -334, 5], [16, -334, 5]].map(c => `<path d="M${c[0] - c[2]} ${c[1]} a ${c[2]} ${c[2]} 0 1 1 ${c[2] * 1.4} ${c[2] * .9}" stroke="#7a5038" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}</g>`;
  // gown look: hair down, long voluminous curls past the shoulders
  const down = outfit === 'black';
  const backPts = [[0, -314, 32], [-28, -306, 22], [28, -306, 22]];
  for (let k = 0; k < 9; k++) { const yy = -300 + k * 17, sp = 40 + Math.min(k, 5) * 2 - Math.max(0, k - 6) * 5, r = 15 - Math.max(0, k - 5) * 1.4; backPts.push([-sp, yy, r], [sp, yy, r], [-sp + 14, yy + 6, r * .8], [sp - 14, yy + 6, r * .8]); }
  const hairDown = `<g class="hairSway">${cloud(backPts, hair, 1.8, hairLine)}
    ${backPts.filter((p, k) => k > 2 && k % 3 === 0).map(c => `<path d="M${c[0] - 6} ${c[1]} a 6 6 0 1 1 8.4 5.4" stroke="#7a5038" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".75"/>`).join('')}</g>`;
  const tendril = (d, w = 3.4) => `<path d="${d}" stroke="${curl}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#7a5038" stroke-width="1" fill="none" stroke-linecap="round" opacity=".6" transform="translate(-.8 -.6)"/>`;
  const curls = `<g class="hairSway">
    ${tendril('M-33 -292 C -44 -280 -34 -268 -43 -256 C -52 -244 -38 -234 -47 -222 C -55 -211 -44 -200 -50 -190 C -55 -182 -48 -176 -44 -181')}
    ${tendril('M-30 -284 C -38 -272 -30 -262 -36 -250 C -42 -240 -32 -230 -38 -220 C -42 -212 -36 -206 -33 -210', 2.6)}
    ${tendril('M33 -292 C 44 -280 34 -268 43 -256 C 52 -244 38 -234 47 -222 C 55 -211 44 -200 50 -190 C 55 -182 48 -176 44 -181')}
    ${tendril('M30 -284 C 38 -272 30 -262 36 -250 C 42 -240 32 -230 38 -220 C 42 -212 36 -206 33 -210', 2.6)}
    ${tendril('M-4 -318 C -22 -314 -24 -300 -30 -290 C -36 -280 -30 -270 -36 -262 C -40 -256 -34 -252 -32 -256', 3.6)}</g>`;

  const curlsDown = `<g class="hairSway">
    ${tendril('M-34 -296 C -48 -280 -36 -266 -46 -250 C -56 -236 -42 -224 -50 -208 C -58 -194 -46 -182 -52 -168 C -56 -158 -48 -152 -44 -158', 4.2)}
    ${tendril('M-31 -286 C -40 -272 -32 -260 -38 -246 C -44 -234 -34 -224 -40 -212 C -44 -204 -38 -198 -35 -202', 3)}
    ${tendril('M-6 -320 C -26 -314 -28 -298 -34 -288 C -40 -278 -34 -268 -40 -260', 3.8)}</g>`;
  const head = `<path d="M-9 -240 L-10 -212 L10 -212 L9 -240Z" fill="${skinFlat}" stroke="${O}" stroke-width="2"/><path d="M-9 -234 Q 0 -228 9 -234 L9 -226 Q 0 -222 -9 -226Z" fill="${shadeSkin}" opacity=".4"/>
    <path d="M-35 -282 Q -36 -244 -14 -232 Q 0 -225 14 -232 Q 36 -244 35 -282 Q 34 -316 0 -316 Q -34 -316 -35 -282Z" fill="${skin}" stroke="${O}" stroke-width="2.2"/>
    <path d="M24 -300 Q 36 -280 30 -250 Q 22 -236 12 -232 Q 30 -250 24 -300Z" fill="${shadeSkin}" opacity=".14"/>
    <circle cx="-36" cy="-258" r="2.6" fill="#fff" stroke="#c9c9c9" stroke-width=".8"/><circle cx="36" cy="-258" r="2.6" fill="#fff" stroke="#c9c9c9" stroke-width=".8"/>
    <path d="M-36 -280 Q -40 -324 0 -326 Q 40 -324 36 -280 Q 30 -306 0 -310 Q -30 -306 -36 -280Z" fill="${hair}" stroke="${hairLine}" stroke-width="1.6"/>
    <path d="M-22 -312 Q 0 -320 22 -312 M-14 -318 Q 0 -322 14 -318" stroke="#7a5038" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>
    <path d="M-27 -287 Q -17 -297 -5 -290 Q -16 -293 -27 -287Z" fill="${hairLine}" stroke="${hairLine}" stroke-width="1.6" stroke-linejoin="round"/><path d="M27 -287 Q 17 -297 5 -290 Q 16 -293 27 -287Z" fill="${hairLine}" stroke="${hairLine}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-23 -280 Q -15 -286 -6 -281 M23 -280 Q 15 -286 6 -281" stroke="${shadeSkin}" stroke-width="1" fill="none" opacity=".45"/>
    <g transform="translate(0 -272) scale(1.2) translate(0 272)"><g class="blink">
      <path d="M-25 -272 Q -15 -281 -4 -273 Q -14 -265 -25 -272Z" fill="#fff8f0"/><path d="M25 -272 Q 15 -281 4 -273 Q 14 -265 25 -272Z" fill="#fff8f0"/>
      <circle cx="-13" cy="-272.5" r="4.4" fill="#3a2214"/><circle cx="15" cy="-272.5" r="4.4" fill="#3a2214"/>
      <circle cx="-13" cy="-272.5" r="2.2" fill="#0d0705"/><circle cx="15" cy="-272.5" r="2.2" fill="#0d0705"/>
      <circle cx="-11.6" cy="-274.2" r="1.3" fill="#fff"/><circle cx="16.4" cy="-274.2" r="1.3" fill="#fff"/>
      <path d="M-26 -271 Q -15 -282 -3 -273" stroke="${hairLine}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M26 -271 Q 15 -282 3 -273" stroke="${hairLine}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M-26 -271 l-3 -2 M-23.5 -275 l-2.4 -2.8 M26 -271 l3 -2 M23.5 -275 l2.4 -2.8" stroke="${hairLine}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M-23 -268.5 Q -14 -265 -6 -269 M23 -268.5 Q 14 -265 6 -269" stroke="${hairLine}" stroke-width=".9" fill="none" opacity=".6"/>
    </g></g>
    <path d="M-1 -266 Q -2 -257 -5 -253 Q 0 -250 5 -253" stroke="${shadeSkin}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="-22" cy="-255" r="10" fill="url(#blushG)"/><circle cx="22" cy="-255" r="10" fill="url(#blushG)"/>
    <path d="M-15 -244.5 Q -7 -250.5 0 -247.5 Q 7 -250.5 15 -244.5 Q 0 -242 -15 -244.5Z" fill="#8c5560" stroke="${O}" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M-15 -244.5 Q 0 -232 15 -244.5 Q 0 -242 -15 -244.5Z" fill="#a56a74" stroke="${O}" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M-5 -238.5 Q 0 -237 5 -238.5" stroke="#fff" stroke-width="1.3" opacity=".45" fill="none" stroke-linecap="round"/>
    <path d="M-15 -244.5 q -2 -.5 -3 -2.5 M15 -244.5 q 2 -.5 3 -2.5" stroke="${shadeSkin}" stroke-width="1" fill="none" opacity=".6" stroke-linecap="round"/>
    ${shades ? `<g><path d="M-31 -280 h26 q 2 0 2 3 l-2 9 q -2 7 -11 7 q -10 0 -14 -8 l-2 -8 q -1 -3 1 -3z M31 -280 h-26 q -2 0 -2 3 l2 9 q 2 7 11 7 q 10 0 14 -8 l2 -8 q 1 -3 -1 -3z" fill="#0d0d0d" stroke="#000" stroke-width="1.2"/><path d="M-5 -278 Q 0 -281 5 -278" stroke="#0d0d0d" stroke-width="2.4" fill="none"/><path d="M-26 -277 l6 8 M24 -277 l-6 8" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/></g>` : ''}`;
  const sh = shadow ? `<ellipse cx="0" cy="-3" rx="70" ry="10" fill="#2a160c" opacity=".22" filter="url(#soft)"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${sh}<g class="sakura"><g class="${cls}">${down ? hairDown : bun}${clothes}${arms}${head}${outfit === 'famu' ? '' : necklace}${down ? curlsDown : curls}</g></g></g>`;
}

/* ---------------- FAMILY: a general cartoon person for the character select screen ----------------
   skin: base colour; h: height (1 = Sakura); w: build width; hair: { style, color }; top / bottom / shoes: outfit pieces */
const SKIN = { brown: ['#8a5a3b', '#6b4129'], lightBrown: ['#c68c60', '#8e5835'], light: ['#e3b089', '#b57c56'], white: ['#f1c7a3', '#c98e6c'] };
function person(o = {}) {
  const { x = 0, y = 0, s = 1, h = 1, w = 1, skin = 'brown', hair = {}, beard = '', cap = '', glasses = false, lashes = false,
    top = { type: 'tee', color: '#fff' }, bottom = { type: 'jeans' }, shoes = { type: 'sneakers', color: '#fff', accent: '#e63946' },
    pose = 'stand', cls = 'bob2', silhouette = false, kid = false, bow = '', earrings = false, lipstick = '', blush = null, older = false, tool = '', stubble = '' } = o;
  let [sk, sh] = SKIN[skin] || SKIN.brown;
  const hairC = hair.color || '#1c120d';
  const W = v => (v * w).toFixed(1);
  // ---- legs & shoes
  const longPants = bottom.type !== 'dress';
  const pantsC = bottom.color || { jeans: '#3f5f8f', khakis: '#c8b48a', joggers: '#4a4a55' }[bottom.type] || '#3f5f8f';
  let legs = longPants
    ? `<path d="M${W(-30)} -132 L${W(-27)} -14 L${W(-4)} -14 L0 -100 L${W(4)} -14 L${W(27)} -14 L${W(30)} -132Z" fill="${pantsC}" stroke="${O}" stroke-width="2"/>
       ${bottom.type === 'jeans' ? `<path d="M${W(-16)} -120 L${W(-15)} -16 M${W(16)} -120 L${W(15)} -16" stroke="#7f9cc6" stroke-width="1.4" opacity=".7"/><path d="M${W(-30)} -126 h${W(60)}" stroke="#2c4568" stroke-width="2"/>` : ''}
       ${bottom.type === 'joggers' ? `<path d="M${W(-27)} -22 h${W(23)} M${W(4)} -22 h${W(23)}" stroke="#2c2c33" stroke-width="5"/><path d="M${W(-24)} -124 v28" stroke="#fff" stroke-width="2" opacity=".5"/>` : ''}
       ${bottom.type === 'khakis' ? `<path d="M0 -128 v24" stroke="${O}" stroke-width="1.2" opacity=".5"/>` : ''}`
    : `<path d="M-17 -64 L-19 -12 h12 L-4 -64Z M4 -64 L7 -12 h12 L17 -64Z" fill="${sk}" stroke="${O}" stroke-width="2"/>`;
  const sneaker = c => `<path d="M${W(-32)} -2 q 0 -16 16 -16 q 9 0 11 9 l0 7z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M${W(32)} -2 q 0 -16 -16 -16 q -9 0 -11 9 l0 7z" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
  let feet = '';
  if (shoes.type === 'sneakers') feet = sneaker(shoes.color || '#fff') + `<path d="M${W(-29)} -7 h${W(22)} M${W(29)} -7 h${W(-22)}" stroke="${shoes.accent || '#e63946'}" stroke-width="3"/><path d="M${W(-32)} -2 h${W(26)} M${W(32)} -2 h${W(-26)}" stroke="#ddd" stroke-width="2.4"/>`;
  else if (shoes.type === 'sandals') feet = `<path d="M-26 -1 q 0 -10 12 -10 q 7 0 8 7 l0 4z M26 -1 q 0 -10 -12 -10 q -7 0 -8 7 l0 4z" fill="${sk}" stroke="${O}" stroke-width="1.8"/><path d="M-26 -1 h21 M26 -1 h-21" stroke="#8a5a2b" stroke-width="3"/><path d="M-20 -9 l8 6 M20 -9 l-8 6" stroke="${shoes.color || '#c98b4f'}" stroke-width="3"/>`;
  else feet = sneaker(shoes.color || '#5a3a22');
  // ---- top
  const tc = top.color || '#fff', ta = top.accent || '#fff';
  const torso = (wide = 1, hem = -128) => `M${W(-30 * wide)} -214 Q ${W(-37 * wide)} -170 ${W(-33 * wide)} ${hem} L ${W(33 * wide)} ${hem} Q ${W(37 * wide)} -170 ${W(30 * wide)} -214 Q 0 -222 ${W(-30 * wide)} -214Z`;
  const longSleeve = ['hoodie', 'jersey'].includes(top.type) ? false : false;
  let shirt = '', sleeveC = sk, cuff = sk, shortSleeve = true;
  if (top.type === 'jersey') {
    shirt = `<path d="${torso(1.06, -122)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-12 -216 L0 -198 L12 -216" fill="none" stroke="${ta}" stroke-width="4"/>
      <text x="0" y="-150" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="${ta}" stroke="#fff" stroke-width="2" paint-order="stroke">${esc2(top.text || '1')}</text>`;
    sleeveC = tc; cuff = ta;
  } else if (top.type === 'hoodie') {
    shirt = `<path d="M${W(-22)} -222 Q 0 -206 ${W(22)} -222 Q ${W(26)} -236 0 -236 Q ${W(-26)} -236 ${W(-22)} -222Z" fill="${tc}" stroke="${O}" stroke-width="2"/>
      <path d="${torso(1.14, -116)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${W(-22)} -150 h${W(44)} l${W(4)} 24 h${W(-52)}z" fill="#000" opacity=".12"/>
      <path d="M-6 -212 v22 M6 -212 v22" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
      <text x="0" y="-160" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="13" fill="${ta}">${esc2(top.text || '')}</text>`;
    sleeveC = tc; cuff = tc; shortSleeve = false;
  } else if (top.type === 'polo') {
    shirt = `<path d="${torso(1, -124)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-14 -218 L-4 -204 L0 -214 L4 -204 L14 -218" fill="${ta}" stroke="${O}" stroke-width="1.5"/><path d="M0 -212 v24" stroke="${O}" stroke-width="1.2" opacity=".6"/><circle cx="0" cy="-200" r="1.6" fill="${O}"/><circle cx="0" cy="-192" r="1.6" fill="${O}"/>`;
    sleeveC = tc;
  } else if (top.type === 'rocktee') {
    shirt = `<path d="${torso(1, -124)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-4 -196 l-12 24 h10 l-6 22 l18 -28 h-10 l8 -18z" fill="#ffd23f" stroke="${O}" stroke-width="1"/>
      ${[[-20, -190], [18, -186], [16, -152]].map(([a, b]) => `<path d="M${a} ${b - 5} l1.5 4 4 .5 -3 3 1 4 -3.5 -2 -3.5 2 1 -4 -3 -3 4 -.5z" fill="#ff4d6d"/>`).join('')}
      <text x="0" y="-136" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="11" fill="#fff" letter-spacing="1">ROCK 80s</text>`;
    sleeveC = tc;
  } else if (top.type === 'blouse') {
    shirt = `<path d="${torso(1, -124)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-16 -216 Q -8 -198 0 -196 Q 8 -198 16 -216" fill="none" stroke="${ta}" stroke-width="3"/>
      <path d="M-18 -214 q 4 5 0 9 q 4 5 0 9 M18 -214 q -4 5 0 9 q -4 5 0 9" stroke="#fff" stroke-width="2.4" fill="none" opacity=".9"/>
      <path d="M0 -168 c -5 -8 -15 -2 0 10 c 15 -12 5 -18 0 -10z" fill="${ta}"/>
      <path d="M${W(-33)} -130 Q 0 -122 ${W(33)} -130" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
    sleeveC = tc;
  } else if (top.type === 'casualtee') {
    shirt = `<path d="${torso(1, -124)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-13 -216 Q 0 -206 13 -216" stroke="#000" stroke-width="2" fill="none" opacity=".25"/>
      <g transform="translate(12 -178)"><rect x="-10" y="-6.5" width="20" height="13" rx="2" fill="${ta}" stroke="${O}" stroke-width="1"/><circle cx="-4.5" cy="-1" r="2.2" fill="${tc}"/><circle cx="4.5" cy="-1" r="2.2" fill="${tc}"/><rect x="-6" y="3" width="12" height="2" fill="${tc}" opacity=".6"/></g>`;
    sleeveC = tc;
  } else if (top.type === 'sweater') {
    shirt = `<path d="${torso(1.04, -118)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${W(-33)} -126 h${W(66)}" stroke="${ta}" stroke-width="7" opacity=".9"/><path d="M-14 -216 Q 0 -206 14 -216" stroke="${ta}" stroke-width="5" fill="none"/>
      ${[[-14, -176], [12, -160], [-4, -146]].map(([p, q]) => `<path d="M${p} ${q - 6} v12 M${p - 5} ${q - 3} l10 6 M${p - 5} ${q + 3} l10 -6" stroke="#fff" stroke-width="1.6" opacity=".85"/>`).join('')}`;
    sleeveC = tc; cuff = ta; shortSleeve = false;
  } else if (top.type === 'dress') {
    shirt = `<path d="M-24 -212 Q -30 -170 -26 -140 Q -50 -100 -58 -62 Q 0 -50 58 -62 Q 50 -100 26 -140 Q 30 -170 24 -212 Q 0 -206 -24 -212Z" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M-26 -142 Q 0 -134 26 -142" stroke="${ta}" stroke-width="5" fill="none"/>
      ${[[-30, -100], [0, -110], [28, -96], [-14, -78], [16, -74], [-40, -70], [42, -72], [-8, -180], [10, -170]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.2" fill="${ta}" opacity=".9"/>`).join('')}
      <path d="M-20 -212 L-24 -226 M20 -212 L24 -226" stroke="${tc}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    shirt = `<path d="${torso(1, -124)}" fill="${tc}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
      ${top.text ? `<text x="0" y="-162" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="14" fill="${ta}">${esc2(top.text)}</text>` : ''}`;
  }
  const shade = `<path d="M${W(12)} -214 Q ${W(30)} -170 ${W(32)} -126 L ${W(24)} -126 Q ${W(22)} -170 ${W(8)} -212Z" fill="#000" opacity=".12"/>`;
  // ---- arms
  const ax = 28 * w * (top.type === 'hoodie' ? 1.12 : 1);
  const P = { stand: [[-ax, -206, -ax - 16, -168, -ax - 14, -128], [ax, -206, ax + 16, -168, ax + 14, -128]],
    wave: [[-ax, -206, -ax - 16, -168, -ax - 14, -128], [ax, -206, ax + 28 * w, -178, ax + 36 * w, -248, 'waveArm']],
    hips: [[-ax, -206, -ax - 30, -176, -ax + 2, -146], [ax, -206, ax + 30, -176, ax - 2, -146]],
    hug: [[-ax, -206, -ax - 16, -168, -ax - 14, -128], [ax, -206, ax + 40, -180, ax + 56, -168]] }[pose] || [];
  const arms = P.map(([sx, sy, mx, my, ex, ey, k]) => {
    const d = `M${sx} ${sy} L ${mx} ${my} L ${ex} ${ey}`;
    const ux = sx + (mx - sx) * .62, uy = sy + (my - sy) * .62;
    const sleeve = shortSleeve && top.type !== 'dress' ? `<path d="M${sx} ${sy} L ${ux} ${uy}" stroke="${O}" stroke-width="${17 * w}" stroke-linecap="round"/><path d="M${sx} ${sy} L ${ux} ${uy}" stroke="${tc}" stroke-width="${13 * w}" stroke-linecap="round"/>${top.type === 'jersey' ? `<path d="M${ux - 6} ${uy} l12 0" stroke="${ta}" stroke-width="3"/>` : ''}` : '';
    const armC = shortSleeve ? sk : sleeveC;
    const toolSvg = tool === 'hammer' && k === 'waveArm' ? `<g transform="translate(${ex} ${ey}) rotate(-20)"><rect x="-3" y="-4" width="6" height="40" rx="2" fill="#a0662f" stroke="${O}" stroke-width="1.6"/><path d="M-16 -14 h26 l6 4 v8 h-32z" fill="#8e939b" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-16 -14 l-6 -4 v14 l6 2z" fill="#6b7078" stroke="${O}" stroke-width="1.4"/></g>` : '';
    return `<g class="${k || ''}">${toolSvg ? '' : ''}<path d="${d}" stroke="${O}" stroke-width="${15 * w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${armC}" stroke-width="${11 * w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${sleeve}<ellipse cx="${ex}" cy="${ey}" rx="7.5" ry="8.5" fill="${sk}" stroke="${O}" stroke-width="1.8"/>${toolSvg}</g>`;
  }).join('');
  // ---- hair (back layer)
  let hairBack = '', hairFront = '';
  const hs = hair.style;
  if (hs === 'long') hairBack = `<path d="M-38 -296 Q -46 -240 -48 -170 Q -30 -160 -24 -176 L 24 -176 Q 30 -160 48 -170 Q 46 -240 38 -296 Q 0 -330 -38 -296Z" fill="${hairC}" stroke="${O}" stroke-width="1.6"/><path d="M-40 -260 Q -44 -220 -42 -180 M40 -260 Q 44 -220 42 -180" stroke="#fff" stroke-width="2" opacity=".18"/>`;
  if (hs === 'wavy') hairBack = `<path d="M0 -324 C -50 -324 -60 -292 -58 -262 C -56 -236 -68 -214 -60 -192 C -54 -172 -64 -158 -56 -146 L 56 -146 C 64 -158 54 -172 60 -192 C 68 -214 56 -236 58 -262 C 60 -292 50 -324 0 -324Z" fill="${hairC}" stroke="${O}" stroke-width="1.6"/>`;
  if (hs === 'long' || hs === 'wavy') hairFront = `<path d="M-37 -274 Q -44 -326 4 -324 Q 44 -320 37 -272 Q 30 -298 10 -304 Q -12 -300 -37 -274Z" fill="${hairC}"/>`;
  if (hs === 'short') hairFront = `<path d="M-36 -276 Q -38 -322 0 -324 Q 38 -322 36 -276 Q 34 -300 0 -304 Q -34 -300 -36 -276Z" fill="${hairC}"/><path d="M-36 -276 v-10 M36 -276 v-10" stroke="${hairC}" stroke-width="4"/>`;
  if (hs === 'sleek') hairFront = `<path d="M-37 -272 Q -42 -330 2 -330 Q 44 -328 37 -270 Q 34 -306 4 -312 Q -30 -306 -37 -272Z" fill="${hairC}" stroke="${O}" stroke-width="1.2"/><path d="M-26 -312 Q 0 -322 26 -310 M-20 -318 Q 4 -326 24 -318" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/><path d="M-37 -280 q -3 10 0 16 M37 -280 q 3 10 0 16" stroke="${hair.temple || hairC}" stroke-width="5" stroke-linecap="round"/>`;
  if (hs === 'tidy') hairFront = `<path d="M-37 -274 Q -40 -326 4 -326 Q 42 -324 37 -274 Q 30 -302 -2 -306 Q -10 -300 -14 -310 Q -24 -298 -37 -274Z" fill="${hairC}" stroke="${O}" stroke-width="1.2"/><path d="M-14 -312 L -10 -300" stroke="${O}" stroke-width="1" opacity=".5"/>`;
  if (hs === 'curly') {
    hairBack = cloud([[0, -312, 34], [-30, -298, 24], [30, -298, 24], [-40, -272, 18], [40, -272, 18], [-38, -248, 14], [38, -248, 14], [-18, -330, 20], [18, -330, 20]], hairC, 1.6);
    hairFront = `${[[-28, -298], [-14, -308], [0, -311], [14, -308], [28, -298]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="8" fill="${hairC}"/>`).join('')}${[[-30, -310], [24, -324], [-6, -336], [40, -280]].map(([a, b]) => `<path d="M${a - 5} ${b} a 5 5 0 1 1 7 4" stroke="#8a5a3a" stroke-width="1.6" fill="none" opacity=".8"/>`).join('')}`;
  }
  if (hs === 'santa') {
    hairBack = cloud([[-38, -276, 13], [38, -276, 13], [-40, -258, 11], [40, -258, 11]], hairC, 1.4);
    hairFront = `<path d="M-34 -286 Q -30 -318 0 -318 Q 30 -318 34 -286 Q 26 -304 0 -306 Q -26 -304 -34 -286Z" fill="${hairC}" stroke="${O}" stroke-width="1"/>`;
  }
  if (hs === 'crop') hairFront = `<path d="M-35 -282 Q -36 -320 0 -320 Q 36 -320 35 -282 Q 30 -304 0 -306 Q -30 -304 -35 -282Z" fill="${hairC}"/>`;
  // ---- head
  const head = `<path d="M-9 -240 L-10 -212 L10 -212 L9 -240Z" fill="${sk}" stroke="${O}" stroke-width="2"/>
    <circle cx="-36" cy="-268" r="7" fill="${sk}" stroke="${O}" stroke-width="1.8"/><circle cx="36" cy="-268" r="7" fill="${sk}" stroke="${O}" stroke-width="1.8"/>
    <path d="M-35 -282 Q -36 -244 -14 -232 Q 0 -225 14 -232 Q 36 -244 35 -282 Q 34 -316 0 -316 Q -34 -316 -35 -282Z" fill="${sk}" stroke="${O}" stroke-width="2.2"/>
    <path d="M24 -300 Q 36 -280 30 -250 Q 22 -236 12 -232 Q 30 -250 24 -300Z" fill="${sh}" opacity=".18"/>`;
  const face = `<path d="M-25 -287 Q -16 -294 -5 -289 M5 -289 Q 16 -294 25 -287" stroke="${hair.brow || hairC}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <g class="blink"><ellipse cx="-14" cy="-272" rx="6.5" ry="7.5" fill="#fff8f0"/><ellipse cx="14" cy="-272" rx="6.5" ry="7.5" fill="#fff8f0"/>
      <circle cx="-13" cy="-271.5" r="4.2" fill="${o.eyes || '#3a2214'}"/><circle cx="15" cy="-271.5" r="4.2" fill="${o.eyes || '#3a2214'}"/><circle cx="-13" cy="-271.5" r="2.1" fill="#0d0705"/><circle cx="15" cy="-271.5" r="2.1" fill="#0d0705"/>
      <circle cx="-11.6" cy="-273.2" r="1.3" fill="#fff"/><circle cx="16.4" cy="-273.2" r="1.3" fill="#fff"/>
      <path d="M-21 -275 Q -14 -281 -7 -276 M7 -276 Q 14 -281 21 -275" stroke="${O}" stroke-width="${lashes ? 2.8 : 1.8}" fill="none" stroke-linecap="round"/>
      ${lashes ? `<path d="M-21 -275 l-3.5 -2.5 M21 -275 l3.5 -2.5" stroke="${O}" stroke-width="1.6" stroke-linecap="round"/>` : ''}</g>
    <path d="M-1 -266 Q -2 -257 -5 -253 Q 0 -250 5 -253" stroke="${sh}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="-22" cy="-255" r="9" fill="url(#blushG)" opacity="${blush ?? (lashes ? 1 : .5)}"/><circle cx="22" cy="-255" r="9" fill="url(#blushG)" opacity="${blush ?? (lashes ? 1 : .5)}"/>
    ${older ? `<path d="M-27 -270 l-5 -2 M-27 -267 l-5 1 M27 -270 l5 -2 M27 -267 l5 1 M-12 -300 Q 0 -303 12 -300 M-9 -296 Q 0 -298 9 -296" stroke="${sh}" stroke-width="1.1" fill="none" opacity=".7" stroke-linecap="round"/><path d="M-17 -252 Q -21 -244 -18 -238 M17 -252 Q 21 -244 18 -238" stroke="${sh}" stroke-width="1.2" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-30 -262 Q -28 -240 -12 -230 M30 -262 Q 28 -240 12 -230" stroke="${sh}" stroke-width="3" fill="none" opacity=".18"/>` : ''}
    ${o.bigBeard ? '' : `<path d="M-14 -246 Q 0 -228 14 -246 Q 0 -242 -14 -246Z" fill="#7a2433" stroke="${O}" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M-11.5 -245.2 Q 0 -242.5 11.5 -245.2 L 9.5 -241 Q 0 -239 -9.5 -241Z" fill="#fff"/>`}
    ${earrings ? `<circle cx="-37" cy="-259" r="3.6" fill="none" stroke="url(#goldG)" stroke-width="1.8"/><circle cx="37" cy="-259" r="3.6" fill="none" stroke="url(#goldG)" stroke-width="1.8"/>` : ''}
    ${lashes ? `<path d="M-14 -246 Q -6 -249.5 0 -247.5 Q 6 -249.5 14 -246" stroke="${lipstick || '#b8566a'}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}`;
  const beardSvg = o.bigBeard ? `<path d="M-37 -272 Q -44 -224 -24 -200 Q -10 -186 0 -184 Q 10 -186 24 -200 Q 44 -224 37 -272 Q 30 -250 16 -244 Q 0 -238 -16 -244 Q -30 -250 -37 -272Z" fill="${o.bigBeard}" stroke="${O}" stroke-width="1.6"/>
    ${[[-24, -222], [0, -204], [22, -224], [-10, -232], [12, -214]].map(([p, q]) => `<path d="M${p - 4} ${q} q 4 4 8 0" stroke="#d9d4ce" stroke-width="1.4" fill="none"/>`).join('')}
    <path d="M-22 -252 Q -11 -246 0 -250 Q 11 -246 22 -252 Q 16 -240 0 -243 Q -16 -240 -22 -252Z" fill="${o.bigBeard}" stroke="${O}" stroke-width="1.2"/><path d="M-9 -238 Q 0 -232 9 -238" stroke="#7a2433" stroke-width="3" fill="none" stroke-linecap="round"/>` : beard ? `<path d="M-35 -268 Q -36 -238 -14 -226 Q 0 -219 14 -226 Q 36 -238 35 -268 Q 30 -246 18 -240 Q 0 -232 -18 -240 Q -30 -246 -35 -268Z" fill="${beard}" stroke="${O}" stroke-width="1.4"/>
    <path d="M-16 -250 Q 0 -256 16 -250 Q 14 -246 0 -248 Q -14 -246 -16 -250Z" fill="${beard}"/><path d="M-12 -244 Q 0 -236 12 -244" stroke="#7a2433" stroke-width="3" fill="none" stroke-linecap="round"/>` : '';
  const stubbleSvg = stubble ? `<path d="M-34 -266 Q -35 -240 -14 -229 Q 0 -223 14 -229 Q 35 -240 34 -266 Q 28 -246 16 -241 Q 0 -236 -16 -241 Q -28 -246 -34 -266Z" fill="${stubble}" opacity=".32"/><path d="M-15 -250 Q 0 -255 15 -250 Q 0 -247 -15 -250Z" fill="${stubble}" opacity=".38"/>${Array.from({ length: 26 }, (_, i) => { const t = i / 25, px = -30 + 60 * t, py = -244 + 12 * Math.sin(Math.PI * t); return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r=".8" fill="${stubble}" opacity=".45"/>`; }).join('')}` : '';
  const glassesSvg = glasses ? `<g fill="none" stroke="#2a2a2a" stroke-width="2.2"><circle cx="-14" cy="-272" r="10.5"/><circle cx="14" cy="-272" r="10.5"/><path d="M-3.5 -273 Q 0 -276 3.5 -273 M-24.5 -274 L-35 -277 M24.5 -274 L35 -277"/></g><path d="M-19 -278 l5 -3 M9 -278 l5 -3" stroke="#fff" stroke-width="1.6" opacity=".7"/>` : '';
  const capSvg = cap ? `<path d="M-38 -290 Q -40 -338 0 -338 Q 40 -338 38 -290Z" fill="${cap}" stroke="${O}" stroke-width="2"/><path d="M-14 -336 Q -20 -312 -20 -292 M14 -336 Q 20 -312 20 -292" stroke="#000" stroke-width="1.2" fill="none" opacity=".18"/><circle cx="0" cy="-337" r="3" fill="${cap}" stroke="${O}" stroke-width="1"/>
    <path d="M-40 -293 Q 0 -300 40 -293 Q 46 -284 30 -280 Q 0 -273 -30 -280 Q -46 -284 -40 -293Z" fill="${cap}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M-30 -281 Q 0 -275 30 -281 Q 0 -278 -30 -281Z" fill="#000" opacity=".25"/><path d="M-28 -290 Q 0 -295 28 -290" stroke="#fff" stroke-width="1.6" opacity=".45" fill="none" stroke-linecap="round"/>` : '';
  const bowSvg = bow ? `<g transform="translate(24 -326) rotate(15)"><path d="M0 0 L-16 -10 L-16 10Z M0 0 L16 -10 L16 10Z" fill="${bow}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/><circle r="4.5" fill="${bow}" stroke="${O}" stroke-width="1.6"/></g>` : '';
  const headGroup = `${head}${hairFront}${stubbleSvg}${beardSvg}${face}${glassesSvg}${capSvg}${bowSvg}`;
  let body = `${hairBack}${legs}${feet}${shirt}${top.type !== 'dress' ? shade : ''}${arms}${headGroup}`;
  if (kid) body = `${legs}${feet}${shirt}${arms}<g transform="translate(0 -236) scale(1.32) translate(0 236)">${hairBack}${headGroup}</g>`;
  if (silhouette) body = `<g fill="#2a1a4a" stroke="#ffd23f" stroke-width="2"><path d="M-30 -214 Q -37 -170 -33 -128 L -27 -14 L -4 -14 L 0 -100 L 4 -14 L 27 -14 L 33 -128 Q 37 -170 30 -214 Q 0 -222 -30 -214Z"/><path d="M-9 -240 L-10 -212 L10 -212 L9 -240Z"/><path d="M-35 -282 Q -36 -244 -14 -232 Q 0 -225 14 -232 Q 36 -244 35 -282 Q 34 -316 0 -316 Q -34 -316 -35 -282Z"/></g><text x="0" y="-252" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="46" fill="#ffd23f">?</text>`;
  return `<g transform="translate(${x} ${y}) scale(${(s * h).toFixed(3)})"><g class="${cls}">${body}</g></g>`;
}
function esc2(t) { return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* The family, as they appear on the character select screen */
const FAMILY = {
  grandma: o => person({ skin: 'brown', h: .9, blush: .25, hair: { style: 'long', color: '#1c120d' }, cap: '#ffd84a', lashes: true, earrings: true, lipstick: '#c2477a', top: { type: 'blouse', color: '#ffd84a', accent: '#f0b400' }, bottom: { type: 'jeans' }, shoes: { type: 'sneakers', color: '#fff', accent: '#f0b400' }, pose: 'wave', ...o }),
  pawpaw: o => person({ skin: 'lightBrown', h: 1.1, w: 1.3, hair: { style: 'crop', color: '#3a3330', brow: '#8f8984' }, beard: '#b9b4ae', top: { type: 'jersey', color: '#1f4d2f', accent: '#ffb612', text: '1' }, bottom: { type: 'jeans' }, shoes: { type: 'sneakers', color: '#fff', accent: '#1f4d2f' }, pose: 'hips', ...o }),
  swizz: o => person({ skin: 'lightBrown', h: 1.1, beard: '#1a110c', hair: { style: 'short', color: '#140c09' }, top: { type: 'hoodie', color: '#2b2b33', accent: '#ffd23f', text: 'FRESH' }, bottom: { type: 'joggers' }, shoes: { type: 'sneakers', color: '#fff', accent: '#ff6f91' }, pose: 'hug', ...o }),
  sangee: o => person({ skin: 'lightBrown', h: .97, hair: { style: 'wavy', color: '#2a1810' }, lashes: true, top: { type: 'dress', color: '#ffd166', accent: '#fff' }, bottom: { type: 'dress' }, shoes: { type: 'sandals', color: '#c98b4f' }, pose: 'wave', ...o }),
  terry: o => person({ skin: 'brown', h: 1.05, stubble: '#1a1412', blush: .2, hair: { style: 'sleek', color: '#1e1816', temple: '#8f8984', brow: '#2e2826' }, glasses: true, top: { type: 'polo', color: '#2f6f9f', accent: '#fff' }, bottom: { type: 'khakis' }, shoes: { type: 'loafers', color: '#5a3a22' }, pose: 'stand', ...o }),
  halil: o => person({ skin: 'white', h: 1.05, beard: '#8f857c', blush: .25, hair: { style: 'tidy', color: '#8a7f75', brow: '#6e645b' }, eyes: '#4a6a8a', top: { type: 'casualtee', color: '#33506e', accent: '#ffd23f' }, bottom: { type: 'jeans', color: '#2f3f5f' }, shoes: { type: 'sneakers', color: '#f4f4f4', accent: '#1b1b1f' }, pose: 'wave', ...o }),
  david: o => person({ skin: 'brown', h: 1.1, w: 1.55, tool: 'hammer', hair: { style: 'santa', color: '#f4f1ec', brow: '#e8e3dc' }, bigBeard: '#f4f1ec', glasses: true, top: { type: 'sweater', color: '#b3242f', accent: '#f4f1ec' }, bottom: { type: 'khakis', color: '#3b3b45' }, shoes: { type: 'loafers', color: '#3a2618' }, pose: 'wave', ...o }),
  evie: o => person({ kid: true, h: .62, skin: 'light', hair: { style: 'curly', color: '#3b2416' }, bow: '#ff5fa2', lashes: true, top: { type: 'dress', color: '#ff9cc8', accent: '#fff' }, bottom: { type: 'dress' }, shoes: { type: 'sneakers', color: '#ff5fa2', accent: '#fff' }, pose: 'wave', ...o }),
};

/* ---------------- scenery & props ---------------- */
const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="600" fill="url(#${id})"/>`;
const puff = (x, y, s = 1, c = '#fff', k = 'drift') => `<g class="${k}" filter="url(#soft)"><g transform="translate(${x} ${y}) scale(${s})">${cloud([[0, 0, 26], [28, -10, 30], [58, 0, 24], [28, 10, 24]], c, 0, c)}</g></g>`;
const spark = (x, y, s = 1, c = '#fff', d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="twinkle" style="animation-delay:${d}s" d="M0 -14 Q 2 -2 14 0 Q 2 2 0 14 Q -2 2 -14 0 Q -2 -2 0 -14Z" fill="${c}"/></g>`;
const heart = (x, y, s = 1, d = 0, c = '#ff4d6d') => `<g transform="translate(${x} ${y}) scale(${s})"><path class="floatUp" style="animation-delay:${d}s" d="M0 6 C -14 -6 -12 -18 -4 -18 C 0 -18 0 -14 0 -12 C 0 -14 0 -18 4 -18 C 12 -18 14 -6 0 6Z" fill="${c}" stroke="${O}" stroke-width="1.4"/></g>`;
const burst = (x, y, text, c = '#ffd23f', rot = -8, size = 1) => {
  let pts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r = i % 2 ? 46 : 70; pts.push(`${(Math.cos(a) * r * 1.5).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`); }
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${size})"><g class="pop"><polygon points="${pts.join(' ')}" fill="${c}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><text x="0" y="12" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="#fff" stroke="${O}" stroke-width="2.8" paint-order="stroke">${text}</text></g></g>`;
};
const oak = (x, y, s = 1, moss = true, blur = true) => `<g transform="translate(${x} ${y}) scale(${s})" ${blur ? 'filter="url(#soft)"' : ''}>
  <path d="M-22 0 Q -14 -90 -30 -170 Q 0 -150 10 -175 Q 14 -90 26 0Z" fill="#7a4e2d" stroke="${O}" stroke-width="2.2"/>
  <path d="M-10 -120 Q -60 -150 -110 -150 M8 -130 Q 60 -165 110 -150" stroke="#7a4e2d" stroke-width="14" stroke-linecap="round" fill="none"/>
  <g class="sway">${cloud([[-110, -190, 50], [-60, -220, 62], [0, -240, 70], [62, -220, 60], [115, -190, 48], [-40, -175, 46], [40, -175, 46]], '#4f8a3c')}
  ${cloud([[-80, -215, 30], [-20, -250, 36], [40, -240, 32], [90, -205, 26]], '#6aa84f', 0, '#6aa84f')}
  ${moss ? [-120, -85, -50, -10, 30, 70, 110].map((m, i) => `<path class="sway" style="animation-delay:${i * .3}s" d="M${m} -160 q 6 20 -2 38 q 8 16 0 34 q 6 12 2 22" stroke="#a7b8a0" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('') : ''}</g></g>`;
const palm = (x, y, s = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" filter="url(#soft)">
  <path d="M-12 0 Q -10 -120 26 -230 L 40 -226 Q 10 -120 12 0Z" fill="#b07a45" stroke="${O}" stroke-width="2.2"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${-10 + i * 4.5} ${-25 - i * 26} q 12 -5 22 0" stroke="${O}" stroke-width="1.7" fill="none"/>`).join('')}
  <g class="swayPalm">${[[-130, -190], [-95, -270], [20, -300], [130, -270], [150, -200], [-40, -300]].map(f => `<path d="M33 -230 Q ${(33 + f[0]) / 2} ${f[1] - 40} ${f[0]} ${f[1]} Q ${(33 + f[0]) / 2 + 10} ${f[1] - 10} 33 -222Z" fill="#2fa36b" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`).join('')}
  <circle cx="24" cy="-218" r="11" fill="#7a4e2d" stroke="${O}" stroke-width="1.7"/><circle cx="44" cy="-214" r="11" fill="#7a4e2d" stroke="${O}" stroke-width="1.7"/></g></g>`;
const butterfly = (x, y, c = '#ff9f1c', d = 0) => `<g transform="translate(${x} ${y})"><g class="flit" style="animation-delay:${d}s"><ellipse cx="-7" cy="0" rx="8" ry="11" fill="${c}" stroke="${O}" stroke-width="1.4"/><ellipse cx="7" cy="0" rx="8" ry="11" fill="${c}" stroke="${O}" stroke-width="1.4"/><rect x="-1.5" y="-9" width="3" height="18" rx="1.5" fill="${O}"/></g></g>`;
const couch = (x, y, c = '#2ec4b6') => `<g transform="translate(${x} ${y})"><rect x="-150" y="-120" width="300" height="80" rx="30" fill="${c}" stroke="${O}" stroke-width="2.8"/><rect x="-170" y="-70" width="340" height="60" rx="22" fill="${c}" stroke="${O}" stroke-width="2.8"/><rect x="-185" y="-100" width="45" height="95" rx="20" fill="${c}" stroke="${O}" stroke-width="2.8"/><rect x="140" y="-100" width="45" height="95" rx="20" fill="${c}" stroke="${O}" stroke-width="2.8"/><path d="M0 -68 v55" stroke="${O}" stroke-width="2.2"/><rect x="-160" y="-10" width="14" height="14" fill="${O}"/><rect x="146" y="-10" width="14" height="14" fill="${O}"/></g>`;
const room = (id, wall, floor) => `${sky(id, wall, wall)}<rect y="470" width="800" height="130" fill="${floor}"/><path d="M0 470 H800" stroke="${O}" stroke-width="2.8"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 100} 470 L ${i * 130 - 120} 600" stroke="${O}" stroke-opacity=".15" stroke-width="3"/>`).join('')}`;
const windowFrame = (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="10" fill="#bde0fe" stroke="${O}" stroke-width="3.3"/><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg><path d="M${w / 2} 0 V${h} M0 ${h / 2} H${w}" stroke="${O}" stroke-width="3.3"/><rect x="-10" y="${h - 6}" width="${w + 20}" height="14" rx="5" fill="#fff" stroke="${O}" stroke-width="2.2"/></g>`;
const squirrel = (x, y, s = 1, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="jitter">
  <path d="M-10 -10 Q -60 -20 -50 -70 Q -40 -110 -10 -90 Q -40 -70 -20 -40Z" fill="#8d8d99" stroke="${O}" stroke-width="2.2"/>
  ${cloud([[0, -20, 20], [12, -48, 16]], '#a3a3b0')}
  <path d="M4 -64 l-4 -14 10 8z M18 -62 l2 -14 6 12z" fill="#a3a3b0" stroke="${O}" stroke-width="1.7"/>
  <rect x="-4" y="-56" width="34" height="11" rx="5" fill="#111"/><circle cx="6" cy="-50.5" r="3" fill="#fff"/><circle cx="20" cy="-50.5" r="3" fill="#fff"/>
  <path d="M14 -38 q 6 5 12 0" stroke="${O}" stroke-width="1.4" fill="none"/><path d="M-1 -58 l9 3 M28 -58 l-9 3" stroke="${O}" stroke-width="1.7"/></g></g>`;
const iguana = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="iguana">
  <path d="M-150 0 Q -100 -10 -60 -6" stroke="${O}" stroke-width="7.7" fill="none" stroke-linecap="round"/><path d="M-150 0 Q -100 -10 -60 -6" stroke="#5cb85c" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="0" cy="-18" rx="70" ry="24" fill="#5cb85c" stroke="${O}" stroke-width="2.2"/>
  ${[-50, -30, -10, 10, 30].map(sx => `<path d="M${sx} -40 l8 -16 8 16" fill="#3e8e41" stroke="${O}" stroke-width="1.7" stroke-linejoin="round"/>`).join('')}
  <path d="M-40 -4 l-8 16 M40 -4 l8 16" stroke="${O}" stroke-width="3.9" stroke-linecap="round"/>
  <ellipse cx="78" cy="-30" rx="32" ry="20" fill="#5cb85c" stroke="${O}" stroke-width="2.2"/>
  <path d="M70 -12 q 10 18 -2 22 q -8 -10 2 -22" fill="#ff8c42" stroke="${O}" stroke-width="1.7"/>
  <path d="M74 -38 q 8 -6 16 0" stroke="${O}" stroke-width="2.2" fill="none"/><ellipse cx="82" cy="-35" rx="6" ry="3" fill="#ffd23f"/>
  <path d="M96 -24 q 8 2 12 -2" stroke="${O}" stroke-width="1.7" fill="none"/>
  <g transform="translate(70 -52)"><path d="M-18 0 L-22 -24 L-9 -12 L0 -30 L9 -12 L22 -24 L18 0Z" fill="#ffd23f" stroke="${O}" stroke-width="1.9" stroke-linejoin="round"/><circle cy="-8" r="3.5" fill="#e63946"/></g></g></g>`;
const box = (x, y, w, h, label = '', open = false) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#d9a066" stroke="${O}" stroke-width="2.8"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h * .12}" fill="#c98b4f"/>${open ? `<path d="M${-w / 2} ${-h} l-28 -26 l${w * .45} 0 l14 26z M${w / 2} ${-h} l28 -26 l${-w * .45} 0 l-14 26z" fill="#e8b07a" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>` : `<rect x="-14" y="${-h}" width="28" height="${h * .35}" fill="#c9a36b" opacity=".8"/>`}${label ? `<text y="${-h / 2 + 8}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${Math.min(22, w / 7)}" fill="${O}">${label}</text>` : ''}</g>`;
const balloon = (x, y, c, d = 0) => `<g transform="translate(${x} ${y})"><g class="balloon" style="animation-delay:${d}s"><path d="M0 40 q 8 30 -4 70" stroke="${O}" stroke-width="1.4" fill="none"/><ellipse cx="0" cy="0" rx="28" ry="36" fill="${c}" stroke="${O}" stroke-width="2.2"/><path d="M-5 36 l5 8 5 -8z" fill="${c}" stroke="${O}" stroke-width="1.7"/><ellipse cx="-9" cy="-12" rx="6" ry="10" fill="#fff" opacity=".5"/></g></g>`;
const firework = (x, y, c, d = 0) => `<g transform="translate(${x} ${y})"><g class="firework" style="animation-delay:${d}s">${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<path d="M${Math.cos(a) * 14} ${Math.sin(a) * 14} L${Math.cos(a) * 52} ${Math.sin(a) * 52}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${Math.cos(a) * 60}" cy="${Math.sin(a) * 60}" r="4" fill="${c}"/>`; }).join('')}</g></g>`;
const confetti = (n, seed = 1, area = [0, 0, 800, 380]) => { let r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280; const cs = ['#ff6f91', '#ffd23f', '#7b5cff', '#2ec4b6', '#ff9f1c', '#4cc9f0']; return Array.from({ length: n }, () => `<rect class="confetti" style="animation-delay:${(-rnd() * 6).toFixed(2)}s;animation-duration:${(4 + rnd() * 4).toFixed(2)}s" x="${(area[0] + rnd() * area[2]).toFixed(0)}" y="${(area[1] + rnd() * area[3]).toFixed(0)}" width="10" height="6" rx="2" fill="${cs[Math.floor(rnd() * cs.length)]}"/>`).join(''); };
const leash = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.max(y1, y2) + 40} ${x2} ${y2}" stroke="#e63946" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const pup = (x, y, s, coat, patch, flip = false, extra = {}) => zeus({ x, y, s, flip, puppy: true, coat, shade: coat, patch, eyePatch: false, collar: false, tap: false, ...extra });
