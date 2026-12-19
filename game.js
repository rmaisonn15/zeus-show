/* For the Love of Zeus — a family game show. Zeus grays a little with every question. */
const QUESTIONS = [
  { cat: 'Original Name', q: 'What was Zeus’s original name before he officially became the King of the Gods?', a: ['Sir Fluffington the Third', 'Nickel', 'Dog Boy (Uncle David’s suggestion)', 'Zazu Senior'], c: 1 },
  { cat: 'Favorite Uncle', q: 'Who is Zeus’s favorite uncle?', a: ['Uncle Luke', 'Uncle Terry', 'Uncle Sam', 'Uncle Orvil… (never mind, we do not know that man)'], c: 1 },
  { cat: 'Favorite Treat', q: 'If Zeus could only eat one snack for the rest of his life, what is his absolute favorite treat?', a: ['McDonald’s Fries of Doom', 'Whatever Zazu is eating at that exact moment', 'Dentastix', 'Uncle David’s brisket'], c: 2 },
  { cat: 'Spirit Animal', q: 'Which animal was Zeus most often compared to?', a: ['An intimidating lion', 'An angry bull', 'A ferocious grizzly bear', 'A vicious snake'], c: 2 },
  { cat: 'Bite Victims', q: 'Zeus has been known to hand out a few love nips — who on this list is NOT one of his bite victims?', a: ['Auntie Cher', 'Uncle Swizz', 'Mommy’s Raggedy Ass Ex… Not the Last One, the One Before', 'Grandma'], c: 3 },
  { cat: 'Favorite Cousin', q: 'Who is Zeus’s favorite cousin?', a: ['One of Uncle Sean’s 7 kids', 'Scooby Doo', 'Evie (she doesn’t even know it)', 'Brielle and Aria'], c: 2 },
  { cat: 'Favorite Activity', q: 'When Zeus is ready to unwind, what is his all-time favorite activity?', a: ['Napping in complete silence', 'Taking out the trash, because he is such a hard worker', 'Drafting his revenge plan against Mr. Darcy and Heathcliff', 'Completing variance reports'], c: 0 },
  { cat: 'Famous Haircut', q: 'What is the name of Zeus’s famous haircut?', a: ['The Dominican blowout', 'A fade', 'A mohawk', 'A zero'], c: 0 },
  { cat: 'Nicknames', q: 'A legend has many titles — which of the following is NOT one of Zeus’s real nicknames?', a: ['Zootie', 'Lil Zuzu', 'Papo', 'Zutakins'], c: 1 },
  { cat: 'Mortal Enemy', q: 'Zeus acts sweet, until this arch-nemesis enters the picture:', a: ['Zazu, the second she gets near his bowl', 'White men on bikes or scooters (no fault there)', 'Anyone who attempts to come at his mom', 'Heathcliff, Mr. Darcy, and Atticus'], c: 2 },
  { cat: 'Favorite Sleeping Spot', q: 'When it’s finally time to recharge, where are you most likely to find Zeus fast asleep?', a: ['In Zazu’s tiny bed, with Zazu evicted', 'On the bed next to a parent', 'Sunbathing on the balcony', 'On top of a pile of clean laundry'], c: 1 },
  { cat: 'Signature Move', q: 'What is Zeus’s go-to move when he wants your undivided attention right now?', a: ['The dramatic side-eye and huff', 'Sending Zazu in as a decoy', 'Sitting completely still and staring into your soul', 'Tap dancing with his happy feet'], c: 3 },
  { cat: 'Grandpa Bala', shades: true, q: 'Grandpa Bala has his very own name for his grandpup. What does Grandpa Bala call him?', a: ['Big Z', 'Sir Barks-a-Lot', 'Zeus Deuce', 'Zeusy Goosey'], c: 2 },
  { cat: 'Most Annoying Habit', shades: true, q: 'Even the King of the Gods has a habit that tests everyone’s patience — what is the most annoying thing about Zeus?', a: ['Barking at the doorbell on TV', 'Devising an escape plan to get around the gate and framing Zazu for it', 'Playing the Grandma game', 'Tattling on Zazu for things he did'], c: 2 },
  { cat: 'Signature Superpower', shades: true, q: 'What can Zeus do that no one else can?', a: ['Capture your heart instantly', 'Get his grandma to do what he wants', 'The earthquake', 'Bark in three different octaves'], c: 0 },
  { cat: 'Bonus: Birthday', bonus: true, q: 'When is Zeus’s birthday?', a: ['All year round', 'April 2', 'October 13', 'February 10'], c: 3 },
  { cat: 'Bonus: In One Word', bonus: true, q: 'Which word best describes Zeus?', a: ['Sophisticated', 'Fancy', 'Royalty', 'Regal'], c: 3 },
];
// Funny reactions: a random one from each pool, plus a line about that question
const CHEERS = [ // Zeus, your host, reacting to a right answer
  'Correct! Cue the happy feet. I’m tap dancing over here.',
  'Ding ding ding! Somebody give this person a Dentastix.',
  'Correct! I’m adding you to my will.',
  'Yes! You may now sleep on the bed next to a parent.',
  'Nailed it. Two paws up from your host.',
  'Correct! Even Grandpa Bala is impressed, and he’s seen it all.',
  'Look at you! I approve, and I approve of almost no one.',
  'Correct! Zazu is jealous of how smart you are.',
  'Right answer! I will not be biting you today.',
  'Correct! The studio audience goes wild. (It’s just Zazu. She’s going wild.)',
];
const JEERS = [ // Zeus, your host, reacting to a wrong answer
  'Oof. You’re getting the dramatic side-eye and huff.',
  'Nope! I’m adding you to the list with Mr. Darcy and Heathcliff.',
  'Wrong! I’m pretending I don’t know you.',
  'Incorrect. Somewhere, a Dentastix just lost its crunch.',
  'Nope. I’m framing Zazu for that answer.',
  'Wrong! Even the Raggedy Ass Ex would have known that one.',
  'Bzzt! I’m going back to napping in complete silence.',
  'Not it! Zazu is laughing at you in toy poodle.',
  'Wrong! I just went a little grayer, and that one’s on you.',
  'Incorrect. Grandpa Bala is shaking his head slowly.',
];
const QUIPS = [ // same order as QUESTIONS: [after a right answer, after a wrong answer]
  ['Nickel was just my rookie name. Kings get upgrades.', 'It was Nickel. Pay attention, it’s worth at least five cents.'],
  ['Uncle Terry, the people’s champion.', 'It’s Uncle Terry. And for the record, nobody knows Uncle Orvil.'],
  ['Dentastix: fresh breath, zero regrets.', 'It’s Dentastix. The McDonald’s Fries of Doom are a cheat day, not a lifestyle.'],
  ['That’s me: a ferocious grizzly bear in a poodle costume.', 'A ferocious grizzly bear. The curls are just my disguise.'],
  ['Grandma is the one person I never bite. I know who buys the Dentastix.', 'I have never bitten Grandma. Grandma is protected by law.'],
  ['Evie! She doesn’t even know it, but now everybody does.', 'It’s Evie. Shh, don’t tell her. She still doesn’t know.'],
  ['Complete silence. Not a peep. Not a doorbell. Not a Zazu.', 'Napping in complete silence. Taking out the trash is beneath a god.'],
  ['The Dominican blowout: bouncy, glossy, iconic. Like me.', 'It’s the Dominican blowout. A fade? On these curls? Never.'],
  ['Lil Zuzu? Never heard of her.', 'Lil Zuzu is made up. Zootie, Papo and Zutakins are my real government names.'],
  ['Come at my mom and you will meet the god of thunder.', 'My real enemy is anyone who comes at my mom. The bike guys get a pass.'],
  ['Right next to a parent, snoring like I pay the mortgage.', 'On the bed next to a parent. The balcony is for daytime tanning only.'],
  ['Tap, tap, tap. You will look at me now.', 'It’s the happy-feet tap dance. Nobody resists the tap dance.'],
  ['Zeus Deuce! Grandpa Bala would be proud.', 'Grandpa Bala calls me Zeus Deuce. Write it down.'],
  ['The Grandma game is undefeated, and so am I.', 'It’s the Grandma game. The escape plan is just a side hustle.'],
  ['One look and your heart belongs to me. Sorry, it’s the law.', 'I capture your heart instantly. Grandma control is a close second.'],
  ['February 10, a national holiday in this house.', 'February 10. Mark your calendar, there will be cake.'],
  ['Regal. Obviously. Look at this posture.', 'The answer is regal. Fancy is for amateurs.'],
];
let lastLine = '';
const pickLine = list => { let t; do { t = list[Math.floor(Math.random() * list.length)]; } while (t === lastLine && list.length > 1); lastLine = t; return t; };
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const MAIN = QUESTIONS.filter(q => !q.bonus).length, BONUS = QUESTIONS.length - MAIN;
const RANKS = [
  [17, 'Certified Zeus Scholar', 'Perfect score! You may now approach the throne.'],
  [13, 'Inner Circle', 'You clearly have bed-next-to-a-parent privileges.'],
  [10, 'Trusted Treat Dispenser', 'I approve. Mostly. Bring Dentastix.'],
  [6, 'Casual Fan', 'You know me a little. I’m still deciding about you.'],
  [0, 'Potential Bite Victim', 'I’m side-eyeing you. Study up and try again.'],
];

const SUPABASE_URL = 'https://qhgdkbkngfmurjkhemor.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFoZ2RrYmtuZ2ZtdXJqa2hlbW9yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwMTg0MTMsImV4cCI6MjExMjU5NDQxM30.S-wM9OQL-ru85R_3RBy4X4YG_spYeYT4Ip8ySM_GsWw'; // public key: can only read and add leaderboard scores

const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json' };
const stage = document.getElementById('stage');
const panel = document.getElementById('panel');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let nb0 = '', streak = 0, lastStage = null, i = 0, score = 0, answered = false, mood = 'idle', timerSecs = 0, timerId = null;

const outfitFor = n => n < 4 ? 'famu' : n < 8 ? 'corporate' : 'black';
const shadesFor = n => !!(QUESTIONS[n] && QUESTIONS[n].shades);
const grayFor = n => n / QUESTIONS.length; // 0 at the start, fully silver after the last question
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { } } };

/* ---------------- Sound effects (made in the browser, no audio files) ---------------- */
const Sound = {
  ctx: null, muted: store.get('zeusMuted') === '1',
  ac() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      // iPhone: play through the speaker even when the ring/silent switch is on
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { }
      this.ctx = new C();
    }
    // 'suspended' (autoplay rules) or 'interrupted' (iPhone call, app switch): wake it back up
    if (this.ctx.state !== 'running' && !(typeof htPlaying !== 'undefined' && songBus && !htPlaying)) this.ctx.resume().catch(() => { });
    return this.ctx;
  },
  tone(f, t0, dur, type = 'triangle', vol = .25, f2 = null) {
    const c = this.ac(); if (!c || this.muted) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  },
  noise(t0, dur, vol = .2, filt = 'bandpass', freq = 1200) {
    const c = this.ac(); if (!c || this.muted) return; const n = c.sampleRate * dur, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let k = 0; k < n; k++) d[k] = (Math.random() * 2 - 1) * (1 - k / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + t0;
    s.buffer = b; f.type = filt; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start(t);
  },
  ding() { this.tone(988, 0, .35, 'sine', .3); this.tone(1319, .12, .6, 'sine', .3); this.tone(1976, .12, .5, 'sine', .08); },
  buzz() { this.tone(150, 0, .55, 'sawtooth', .18); this.tone(155, 0, .55, 'square', .08); },
  bark() { [0, .2].forEach(t => { this.tone(520, t, .13, 'square', .12, 230); this.noise(t, .1, .25, 'bandpass', 900); }); },
  tick() { this.tone(1500, 0, .05, 'square', .06); },
  drumroll() { for (let k = 0; k < 34; k++) this.noise(k * .05, .06, .08 + k * .006, 'bandpass', 380); },
  fanfare() { this.noise(0, 1.4, .25, 'highpass', 5000); [523, 659, 784, 1047].forEach((f, k) => this.tone(f, k * .12, .5, 'triangle', .22)); this.tone(1047, .5, 1.1, 'triangle', .22); this.tone(1319, .5, 1.1, 'sine', .1); },
  chime(t0 = 0) { [1319, 1568, 1976, 2637].forEach((f, k) => { this.tone(f, t0 + k * .28, 2.2, 'sine', .08); }); this.tone(659, t0, 3, 'sine', .07); },
  lullaby() { [[523, 0], [659, .45], [784, .9], [1047, 1.35], [988, 2.0], [784, 2.45], [880, 2.9], [784, 3.6], [659, 4.3], [784, 5.0], [523, 5.8]].forEach(([f, t]) => { this.tone(f, t, 1.4, 'sine', .14); this.tone(f * 2, t, .6, 'sine', .03); }); },
  start() { [392, 523, 659].forEach((f, k) => this.tone(f, k * .1, .3, 'triangle', .2)); },
};
function muteButton() {
  const b = document.createElement('button'); b.className = 'mute'; b.setAttribute('aria-label', 'Sound on or off');
  const paint = () => { b.textContent = Sound.muted ? '🔇' : '🔊'; b.setAttribute('aria-pressed', String(!Sound.muted)); };
  b.onclick = e => { e.stopPropagation(); Sound.muted = !Sound.muted; store.set('zeusMuted', Sound.muted ? '1' : '0'); paint(); if (songBus) songBus.gain.value = Sound.muted ? 0 : .7; if (!Sound.muted) Sound.ding(); };
  paint(); stage.appendChild(b);
}

/* ---------------- The stage ---------------- */
// Pup emotes: how Zeus and Zazu react during the show
const EMOTES = {
  idle:    { zeus: 'bob',     zazu: 'bob2',    zeusE: '',   zazuE: '' },
  think:   { zeus: 'tilt',    zazu: 'bob2',    zeusE: '❓', zazuE: '👀' },
  happy:   { zeus: 'dance',   zazu: 'dance2',  zeusE: '❤️', zazuE: '✨' },
  streak:  { zeus: 'zoomies', zazu: 'hop',     zeusE: '🔥', zazuE: '🎉' },
  sad:     { zeus: 'droop',   zazu: 'giggle',  zeusE: '😒', zazuE: '😂' },
  nervous: { zeus: 'shiver',  zazu: 'bob2',    zeusE: '💦', zazuE: '😬' },
};
const bubble = (x, y, e, flip) => e ? `<g transform="translate(${x} ${y})"><g class="emote"><path d="M-26 -22 H26 Q36 -22 36 -12 V10 Q36 20 26 20 H${flip ? -4 : 10} L${flip ? -14 : 0} 32 L${flip ? -12 : 2} 20 H-26 Q-36 20 -36 10 V-12 Q-36 -22 -26 -22Z" fill="#fff" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/><text y="10" text-anchor="middle" font-size="26" font-family="Fredoka, sans-serif" font-weight="700" fill="#7b5cff">${e}</text></g></g>` : '';
function podLabel() {
  const L = P().pod;
  return L.length === 1 ? `<text y="-38" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="#fff">${L[0]}</text>`
    : L.map((t, k) => `<text y="${-48 + k * 24}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${t.length > 8 ? 17 : 20}" fill="#fff">${t}</text>`).join('');
}
function drawStage(gray, opts = {}) {
  lastStage = [gray, opts];
  const em = EMOTES[mood] || EMOTES.idle;
  const { noHost = false, hat = false, crown = false, burst = '', burstColor = '#ffd23f', sakuraPose = 'stand', outfit = 'famu', dogShades = false, carpet = false } = opts;
  const bulbs = Array.from({ length: 17 }, (_, k) => `<circle class="twinkle" style="animation-delay:${(k % 4) * .25}s" cx="${70 + k * 41}" cy="34" r="8" fill="#ffe680"/>`).join('');
  const redCarpet = carpet ? `<path d="M330 520 L 360 392 H 480 L 520 520Z" fill="#b3122e"/><path d="M330 520 L 360 392 M520 520 L 480 392" stroke="#ffd23f" stroke-width="4"/>
    ${[[250, 470], [600, 470]].map(p => `<g><rect x="${p[0] - 5}" y="${p[1] - 70}" width="10" height="70" fill="url(#goldG)" stroke="${O}" stroke-width="1.6"/><circle cx="${p[0]}" cy="${p[1] - 74}" r="9" fill="url(#goldG)" stroke="${O}" stroke-width="1.6"/></g>`).join('')}
    <path d="M250 400 Q 290 440 330 410 M600 400 Q 560 440 520 410" stroke="#8a0f24" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${[[200, 150], [700, 120], [560, 90], [110, 260], [740, 300], [300, 110], [660, 230]].map((p, k) => `<g transform="translate(${p[0]} ${p[1]})"><g class="flash" style="animation-delay:${(k * .43).toFixed(2)}s"><circle r="26" fill="#fff" opacity=".85"/><path d="M0 -48 L6 -6 L48 0 L6 6 L0 48 L-6 6 L-48 0 L-6 -6Z" fill="#fff"/></g></g>`).join('')}` : '';
  stage.innerHTML = `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zeus on the game show stage">
    <defs><linearGradient id="curt" x1="0" x2="1"><stop offset="0" stop-color="#7a0f22"/><stop offset=".5" stop-color="#c0223b"/><stop offset="1" stop-color="#7a0f22"/></linearGradient>
      <radialGradient id="spot" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#fff6d6" stop-opacity=".75"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f5c"/><stop offset="1" stop-color="#1a0d2e"/></linearGradient></defs>
    <rect width="800" height="520" fill="#21123a"/>
    <g filter="url(#soft)">${Array.from({ length: 9 }, (_, k) => `<path d="M${k * 100 - 20} 0 Q ${k * 100 + 30} 200 ${k * 100 - 10} 400" stroke="#2f1b52" stroke-width="40" fill="none"/>`).join('')}</g>
    <rect y="390" width="800" height="130" fill="url(#floor)"/><path d="M0 390 H800" stroke="#ffd23f" stroke-width="3" opacity=".6"/>
    <g class="spotL"><polygon points="300,0 340,0 520,460 140,460" fill="url(#spot)"/></g>
    <g class="spotR"><polygon points="460,0 500,0 660,460 280,460" fill="url(#spot)" opacity=".6"/></g>
    <ellipse cx="420" cy="470" rx="200" ry="26" fill="#fff6d6" opacity=".18"/>
    ${redCarpet}
    <path d="M0 0 H130 Q 110 200 150 420 Q 70 440 0 430Z" fill="url(#curt)"/><path d="M800 0 H670 Q 690 200 650 420 Q 730 440 800 430Z" fill="url(#curt)"/>
    <path d="M0 0 H800 V60 Q 700 90 600 60 Q 500 90 400 60 Q 300 90 200 60 Q 100 90 0 60Z" fill="url(#curt)"/>
    <rect x="40" y="18" width="720" height="34" rx="17" fill="#3b1f12" opacity=".55"/>${bulbs}
    ${noHost ? '' : `<g transform="translate(150 470)"><path d="M-70 0 L-58 -120 H58 L70 0Z" fill="#7b5cff" stroke="${O}" stroke-width="2.2"/><rect x="-66" y="-132" width="132" height="18" rx="6" fill="#ffd23f" stroke="${O}" stroke-width="2"/><text y="-72" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="15" fill="#ffd23f" letter-spacing="1">CONTESTANT</text>${podLabel()}</g>
    ${player === 0 ? sakura({ x: 150, y: 380, s: .7, pose: sakuraPose, outfit, shades: outfit === 'black', shadow: false }) : P().draw(150, 380, .58)}`}
    <g transform="translate(${noHost ? -95 : 0} 0)">
    ${zeus({ x: 415, y: 470, s: .66, gray, hat, crown, shades: dogShades, cls: em.zeus })}
    ${zeus({ x: 610, y: 470, s: .36, flip: true, shades: dogShades, coat: '#cf7d3c', shade: '#b0612b', patch: '#b8652c', spots: false, eyePatch: false, collar: true, collarColor: '#ff5fa2', bow: '#ff6f91', cls: em.zazu })}
    <text x="618" y="360" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="18" fill="#ffd23f">Zazu</text>
    <text x="468" y="256" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="14" fill="#fff" letter-spacing="1" stroke="#21123a" stroke-width="3" paint-order="stroke">YOUR HOST</text>
    <text x="468" y="282" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="26" fill="#ffd23f" stroke="#21123a" stroke-width="4" paint-order="stroke">Zeus</text>
    <g><path d="M512 470 v-76" stroke="#2a2a2a" stroke-width="4"/><path d="M498 470 h28" stroke="#2a2a2a" stroke-width="5" stroke-linecap="round"/><path d="M512 396 L 503 380" stroke="#2a2a2a" stroke-width="3.5"/>
      <g transform="translate(500 372) rotate(-35)"><rect x="-6" y="-4" width="12" height="20" rx="4" fill="url(#goldG)" stroke="${O}" stroke-width="1.5"/><ellipse cx="0" cy="-6" rx="9" ry="9" fill="#bdbdbd" stroke="${O}" stroke-width="1.5"/><path d="M-6 -9 h12 M-7 -5 h14 M-6 -1 h12" stroke="#7a7a7a" stroke-width="1"/></g></g>
    </g>
    ${noHost ? `<g transform="translate(400 150)">
      <rect x="-250" y="-62" width="500" height="124" rx="20" fill="#7a0f22" stroke="#ffd23f" stroke-width="5"/>
      <rect x="-236" y="-48" width="472" height="96" rx="12" fill="#2a0c3e" stroke="#ffd23f" stroke-width="2" opacity=".95"/>
      ${Array.from({ length: 22 }, (_, k) => `<circle class="twinkle" style="animation-delay:${(k % 3) * .3}s" cx="${-228 + k * 21.7}" cy="-55" r="5" fill="#ffe680"/><circle class="twinkle" style="animation-delay:${((k + 1) % 3) * .3}s" cx="${-228 + k * 21.7}" cy="55" r="5" fill="#ffe680"/>`).join('')}
      ${Array.from({ length: 4 }, (_, k) => `<circle class="twinkle" style="animation-delay:${(k % 3) * .3}s" cx="-243" cy="${-33 + k * 22}" r="5" fill="#ffe680"/><circle class="twinkle" style="animation-delay:${((k + 2) % 3) * .3}s" cx="243" cy="${-33 + k * 22}" r="5" fill="#ffe680"/>`).join('')}
      <text y="-12" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="22" fill="#ff9be8" letter-spacing="4">FOR THE LOVE OF</text>
      <text y="36" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="50" fill="#ffd23f" stroke="#ff4fd8" stroke-width="1.5" letter-spacing="6" class="neon">ZEUS</text>
      ${[[-130, 20, -18], [130, 20, 18]].map(([px, py, r]) => `<g transform="translate(${px} ${py}) rotate(${r})" class="neon"><ellipse cx="0" cy="6" rx="11" ry="9" fill="#ff4fd8"/><ellipse cx="-11" cy="-8" rx="4.5" ry="5.5" fill="#ff4fd8"/><ellipse cx="-4" cy="-14" rx="4.5" ry="5.5" fill="#ff4fd8"/><ellipse cx="4" cy="-14" rx="4.5" ry="5.5" fill="#ff4fd8"/><ellipse cx="11" cy="-8" rx="4.5" ry="5.5" fill="#ff4fd8"/></g>`).join('')}
      <path d="M-120 62 v30 M120 62 v30" stroke="#2a2a2a" stroke-width="4"/>
    </g>` : ''}
    ${noHost ? '' : bubble(368, 304, em.zeusE) + bubble(668, 392, em.zazuE, true)}
    ${mood === 'happy' || mood === 'streak' ? confetti(26, 5, [80, 60, 640, 300]) + heart(560, 230, 1.4, 0) + heart(610, 200, 1, .8) : ''}
    ${burst ? `<g transform="translate(620 150) rotate(8) scale(.85)"><g class="pop"><polygon points="${Array.from({ length: 24 }, (_, k) => { const a = k / 24 * Math.PI * 2, r = k % 2 ? 46 : 70; return `${(Math.cos(a) * r * 1.6).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ')}" fill="${burstColor}" stroke="${O}" stroke-width="3"/><text y="11" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="32" fill="#fff" stroke="${O}" stroke-width="4" paint-order="stroke">${burst}</text></g></g>` : ''}
  </svg>
  <div class="meter" aria-label="Silver Fox Meter"><span>Silver Fox Meter</span><div class="bar"><i style="width:${Math.round(gray * 100)}%"></i></div></div>`;
  muteButton();
}

/* ---------------- Character select ---------------- */
const CHARACTERS = [
  { id: 'sakura', pod: ['MOM'], addr: 'Mom', brk: 'Mom’s backstage getting changed', playable: true, name: 'Sakura', tag: 'Zeus’s Mom · Today’s Contestant',
    bio: 'A part-time superhero, all-the-time fine, and the greatest pup mom of all time. Hailing from Miami and educated on the highest of the seven hills, Sakura is the woman Zeus would take on the whole world for. Today she faces her toughest opponent yet: seventeen questions about her own son.',
    move: 'Making up more than 1,000 nicknames for Zeus in a day. He answers to every single one, as long as a treat is involved.', stats: [100, 100, 0],
    draw: (x, y, s) => sakura({ x, y, s, pose: 'wave', outfit: 'famu', shadow: false }) },
  { id: 'grandparents', pod: ['GRANDMA','& PAW PAW'], addr: 'Grandma and Paw Paw', brk: 'Grandma and Paw Paw stepped out to percolate', playable: true, name: 'Grandma & Paw Paw', tag: 'Zeus’s Grandparents',
    bio: 'Grandma is simply the best grandma in the world: beautiful smile, signature ball cap, the bearer of belly rubs and treats, and Zeus’s favorite playmate. And just like Will Smith, Paw Paw is a legend too: built like a linebacker, repping the green and gold, and the Ace to Zeus’s Deuce. Day or night, you can find both of them percolating.',
    move: 'Unbiteable: Grandma is the one person Zeus never nipped, and Paw Paw doesn’t get bit because he does not play that.', stats: [95, 95, 5],
    draw: (x, y, s) => FAMILY.grandma({ x: x - 52 * s, y, s }) + FAMILY.pawpaw({ x: x + 58 * s, y, s }) },
  { id: 'swizz-sangee', pod: ['SWIZZ','& SANGEE'], addr: 'Uncle Swizz and Aunt Sangee', brk: 'Uncle Swizz and Aunt Sangee are backstage finessing the snack table', playable: true, name: 'Uncle Swizz & Aunt Sangee', tag: 'Zeus’s Uncle & Aunt',
    bio: 'Uncle Swizz is the family swag champ, and he always rides for his nephew. Aunt Sangee is the aunt who always forgets about Zeus… but it’s all love. Together, these light brights bring the fun and joy wherever they go.',
    move: 'Jooking and Finessing: they get away with anything. Nobody has ever caught them, and nobody ever will.', stats: [80, 85, 90],
    draw: (x, y, s) => FAMILY.swizz({ x: x - 50 * s, y, s }) + FAMILY.sangee({ x: x + 52 * s, y, s }) },
  { id: 'david-evie', pod: ['DAVID','& EVIE'], addr: 'Uncle David and Evie', brk: 'Uncle David’s building something backstage and Evie’s supervising', playable: true, name: 'Uncle David & Evie', tag: 'Zeus’s Uncle & Favorite Cousin',
    bio: 'Part Santa Claus, part Grinch, all heart (most days). Uncle David is the keeper of the brisket, the man with a tool for every job, and the one who once tried to name Zeus “Dog Boy.” Evie is five years old, all curls and pink, with a bow for every occasion. As the princess of the family, she was always in competition with Zeus over who was the cutest. She’s lovable, she loves to make you work, and she’s Zeus’s favorite cousin… even if she doesn’t know it.',
    move: 'Build It & Mind Control: give Uncle David a hammer and a free afternoon, and Zeus wakes up to a brand-new doghouse with a deck. One look from Evie’s big eyes, and the whole family is suddenly fetching her snacks.', stats: [80, 98, 12],
    draw: (x, y, s) => FAMILY.evie({ x: x - 78 * s, y, s: s * 1.2 }) + FAMILY.david({ x: x + 50 * s, y, s }) },
  { id: 'terry-halil', pod: ['TERRY','& HALIL'], addr: 'Uncle Terry and Uncle Halil', brk: 'Uncle Terry and Uncle Halil are backstage queuing up the ’80s hits', playable: true, name: 'Uncle Terry & Uncle Halil', tag: 'Zeus’s Royal Uncles',
    bio: 'Royalty, just like Zeus himself, and two of the best uncles a pup could ask for. Uncle Terry keeps it sharp with his round glasses and sleek hair, and Uncle Halil brings the British charm and the ’80s hits.',
    move: 'Royal Wisdom: they know everything about everything, and they have the kindest hearts in the kingdom.', stats: [78, 100, 25],
    draw: (x, y, s) => FAMILY.terry({ x: x - 50 * s, y, s }) + FAMILY.halil({ x: x + 52 * s, y, s }) },
];
const STAT_NAMES = ['Treat Power', 'Zeus Approval', 'Bite Risk'];
let selIdx = 0, player = 0;
const P = () => CHARACTERS[player];
function selectScreen() {
  stopTimer(); stopHalftime(); selIdx = 0;
  panel.innerHTML = `<p class="kicker">Player select</p><h1 class="sel-title">Choose your player</h1>
    <div class="cards" id="cards" role="listbox" aria-label="Characters">${CHARACTERS.map((c, k) => `<button class="card${c.playable ? '' : ' locked'}" role="option" data-k="${k}" aria-label="${esc(c.name)}${c.playable ? '' : ', locked'}">
      <svg viewBox="${c.id.includes('-') || c.id === 'grandparents' ? '-150 -420 300 430' : '-95 -410 190 420'}" aria-hidden="true">${c.draw(0, 0, 1)}</svg>
      <span class="cname">${esc(c.name)}</span>${k === 0 ? '<span class="ctag play">PLAYER 1</span>' : ''}</button>`).join('')}</div>
    <div class="bio" id="bio"></div>
    <button class="big" id="playBtn"></button>`;
  panel.querySelectorAll('.card').forEach(b => b.onclick = () => pickChar(+b.dataset.k));
  document.getElementById('playBtn').onclick = () => { if (CHARACTERS[selIdx].playable) { player = selIdx; Sound.fanfare(); ask(); } };
  window.scrollTo(0, 0);
  pickChar(0, true);
}
function pickChar(k, quiet) {
  selIdx = (k + CHARACTERS.length) % CHARACTERS.length;
  const c = CHARACTERS[selIdx];
  if (!quiet) { Sound.tick(); if (c.playable) Sound.ding(); }
  panel.querySelectorAll('.card').forEach((b, n) => { b.classList.toggle('on', n === selIdx); b.setAttribute('aria-selected', String(n === selIdx)); const t = b.querySelector('.ctag.play'); if (n === selIdx && !t) b.insertAdjacentHTML('beforeend', '<span class="ctag play">PLAYER 1</span>'); else if (n !== selIdx && t) t.remove(); });
  const duo = c.id === 'grandparents' || c.id.includes('-');
  stage.innerHTML = `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(c.name)} on the player select screen">
    <defs><linearGradient id="arc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a2e"/><stop offset="1" stop-color="#3a1466"/></linearGradient>
      <radialGradient id="pad"><stop offset="0" stop-color="#ffd23f" stop-opacity=".55"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs>
    <rect width="800" height="520" fill="url(#arc)"/>
    ${[[60, 70], [180, 40], [320, 90], [520, 50], [660, 80], [750, 140], [110, 170], [700, 30]].map((s, n) => spark(s[0], s[1], .45, '#fff', n * .35)).join('')}
    <g stroke="#ff4fd8" stroke-width="2" opacity=".55">${Array.from({ length: 13 }, (_, n) => `<path d="M${400 + (n - 6) * 40} 330 L ${400 + (n - 6) * 160} 520"/>`).join('')}${[340, 362, 392, 432, 482].map(yy => `<path d="M0 ${yy} H800"/>`).join('')}</g>
    <rect y="0" width="800" height="330" fill="url(#arc)" opacity=".0"/>
    <ellipse cx="400" cy="472" rx="${duo ? 210 : 150}" ry="30" fill="url(#pad)"/><ellipse cx="400" cy="472" rx="${duo ? 190 : 130}" ry="22" fill="none" stroke="#ffd23f" stroke-width="3" opacity=".8"/>
    <text x="400" y="52" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="30" fill="#ffd23f" stroke="#140a2e" stroke-width="5" paint-order="stroke" letter-spacing="3">PLAYER SELECT</text>
    <g class="sel-pop">${c.draw(400, 474, duo ? .95 : .92)}</g>
    <g transform="translate(400 505)"><rect x="-150" y="-20" width="300" height="34" rx="17" fill="${c.playable ? '#ff4fd8' : '#4a3a6a'}" stroke="#fff" stroke-width="2"/><text y="4" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="19" fill="#fff">${esc(c.name.toUpperCase())}</text></g>
    ${c.playable ? '' : `<g transform="translate(690 110)"><rect x="-74" y="-22" width="148" height="44" rx="22" fill="#140a2e" stroke="#ffd23f" stroke-width="2.5"/><text y="7" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="19" fill="#ffd23f">🔒 LOCKED</text></g>`}
  </svg>`;
  muteButton();
  document.getElementById('bio').innerHTML = `<h2 class="bio-name">${esc(c.name)}</h2><p class="bio-tag">${esc(c.tag)}</p><p class="bio-text">${esc(c.bio)}</p>
    <p class="bio-move"><b>Super power:</b> ${esc(c.move)}</p>
    <div class="stats">${STAT_NAMES.map((n, i) => `<div class="stat"><span>${n}</span><div class="sbar"><i style="width:${c.stats[i]}%"></i></div><b>${c.stats[i]}</b></div>`).join('')}</div>`;
  const pb = document.getElementById('playBtn');
  pb.disabled = !c.playable; pb.textContent = c.playable ? `▶ Play as ${c.name}` : '🔒 Coming soon';
}

/* ---------------- Game flow ---------------- */
function intro() {
  stopHalftime();
  i = 0; score = 0; streak = 0; mood = 'idle'; stopTimer();
  timerSecs = +(store.get('zeusTimer') || 0);
  drawStage(0, { noHost: true });
  panel.innerHTML = `<p class="kicker">Live from Fort Lauderdale</p><h1>For the Love of Zeus</h1>
    <p class="lead">Welcome to the show! I’m your host, Zeus, King of the Gods, here with my little sister Zazu. Fifteen questions plus two bonus rounds. Let’s find out how well you <em>really</em> know me.</p>
    <p class="note">Heads up: with every question, you’ll see me grow. I start out young and brown, and I get a little grayer each round.</p>
    <div class="timerpick" role="radiogroup" aria-label="Countdown timer"><span>Countdown timer:</span>${[[0, 'Off'], [15, '15 sec'], [20, '20 sec']].map(([v, l]) => `<button role="radio" data-t="${v}" aria-checked="${v === timerSecs}">${l}</button>`).join('')}</div>
    <button class="big" id="go">Start the show 🎤</button>
    <p class="keys">Hosting on a TV? Press A–D (or 1–4) to answer and Enter for the next question. Tap 🔊 to turn sound on or off.</p>`;
  panel.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    timerSecs = +b.dataset.t; store.set('zeusTimer', String(timerSecs));
    panel.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-checked', String(x === b)));
  });
  document.getElementById('go').onclick = () => { Sound.start(); selectScreen(); };
}

function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
function startTimer() {
  stopTimer(); if (!timerSecs) return;
  const end = Date.now() + timerSecs * 1000, bar = document.getElementById('tbar'), lab = document.getElementById('tlab');
  let lastSec = timerSecs;
  timerId = setInterval(() => {
    const left = Math.max(0, end - Date.now()), sec = Math.ceil(left / 1000);
    bar.style.width = (left / (timerSecs * 1000) * 100) + '%'; lab.textContent = sec + 's';
    bar.parentElement.classList.toggle('low', sec <= 5);
    if (sec !== lastSec && sec <= 5 && sec > 0) Sound.tick();
    if (sec <= 5 && sec > 0 && mood === 'think' && lastStage) { mood = 'nervous'; drawStage(...lastStage); }
    lastSec = sec;
    if (left <= 0) { stopTimer(); pick(-1); }
  }, 100);
}

function ask() {
  answered = false; mood = 'think';
  const Q = QUESTIONS[i];
  drawStage(grayFor(i), { outfit: outfitFor(i), dogShades: shadesFor(i), sakuraPose: i >= 4 && i < 8 ? 'hip' : 'stand' });
  panel.innerHTML = `<div class="top"><span class="qnum">${Q.bonus ? `Bonus round ${i - MAIN + 1} of ${BONUS}` : `Question ${i + 1} of ${MAIN}`}</span><span class="score">Score: <b>${score}</b></span></div>
    ${timerSecs ? `<div class="timer"><div class="track"><i id="tbar"></i></div><span id="tlab">${timerSecs}s</span></div>` : ''}
    <div class="cat${Q.bonus ? ' bonus' : ''}">${esc(Q.cat)}</div><h2>${esc(Q.q)}</h2>
    <div class="opts">${Q.a.map((t, k) => `<button class="opt" data-k="${k}"><b>${LETTERS[k]}</b><span>${esc(t)}</span></button>`).join('')}</div>
    <div id="after"></div>`;
  panel.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
  panel.scrollTop = 0; window.scrollTo(0, 0);
  startTimer();
}

function pick(k) {
  if (answered) return; answered = true; stopTimer();
  const Q = QUESTIONS[i], right = k === Q.c, timedOut = k === -1;
  streak = right ? streak + 1 : 0;
  if (right) { score++; Sound.ding(); setTimeout(() => Sound.bark(), 450); } else Sound.buzz();
  mood = right ? (streak >= 3 ? 'streak' : 'happy') : 'sad';
  panel.querySelectorAll('.opt').forEach(b => {
    const n = +b.dataset.k; b.disabled = true;
    if (n === Q.c) b.classList.add('right'); else if (n === k) b.classList.add('wrong'); else b.classList.add('dim');
  });
  panel.querySelector('.score b').textContent = score;
  const look = { outfit: outfitFor(i), dogShades: shadesFor(i) };
  drawStage(grayFor(i + 1), right ? { ...look, burst: 'CORRECT!', burstColor: '#06d6a0', sakuraPose: 'cheer' } : { ...look, burst: timedOut ? 'TIME!' : 'NOPE!', burstColor: '#ff4d6d', sakuraPose: i >= 4 && i < 8 ? 'hip' : 'stand' });
  const last = i === QUESTIONS.length - 1;
  document.getElementById('after').innerHTML = `<p class="verdict ${right ? 'yes' : 'no'}">${timedOut ? 'Time’s up! I got bored and wandered off to nap.' : esc(pickLine(right ? CHEERS : JEERS))}</p>
    ${right ? '' : `<p class="answer">The answer was <b>${LETTERS[Q.c]}) ${esc(Q.a[Q.c])}</b>.</p>`}
    <p class="quip">🐾 ${esc(QUIPS[i][right ? 0 : 1])}</p>
    <button class="big" id="next">${last ? 'See your results 🏆' : 'Next question ➜'}</button>`;
  if (i + 1 === HALFTIME_AFTER) nb0 = '🎉 Halftime show ➜';
  const nb = document.getElementById('next'); if (nb0) { nb.textContent = nb0; nb0 = ''; } nb.onclick = () => { i++; last ? drumroll() : i === HALFTIME_AFTER ? halftime() : ask(); }; nb.focus({ preventScroll: true });
}

/* ---------------- Halftime show: real photos of Zeus ---------------- */
const HALFTIME_AFTER = 8; // plays after question 8, while Mom changes outfits
const HALFTIME = [ // to add a video later: { video: 'videos/clip.mp4', cap: '…' }
  { src: 'photos/01.jpg', alt: 'Zeus in a blue bandana', cap: 'Bandana on. Ready for my close-up.' },
  { src: 'photos/02.jpg', alt: 'Zeus sitting in the driver’s seat of a car', cap: 'Valet? No thanks. I’ll drive myself.' },
  { src: 'photos/03.jpg', alt: 'Zeus glowing purple on an orange rug', cap: 'My album cover era. Coming soon to all streaming platforms.' },
  { src: 'photos/04.jpg', alt: 'Zeus beside an “I love you so much” card', cap: 'I love you… so much. Yes, I mean you.' },
  { src: 'photos/05.jpg', alt: 'Zeus napping on the couch', cap: 'Napping in complete silence. Please hold all applause.' },
  { src: 'photos/06.jpg', alt: 'Zeus sprawled across the pillows', cap: 'Professional napper. Currently off the clock.' },
  { src: 'photos/07.jpg', alt: 'Zeus asleep on a pile of laundry', cap: 'Clean laundry? You mean my second bed.' },
  { src: 'photos/08.jpg', alt: 'Zeus sharing the bed with Pops the cat', cap: 'Me and Pops. Keep your friends close and your cats closer.' },
  { src: 'photos/09.jpg', alt: 'Zeus sitting in an open suitcase', cap: 'Pack me first. I’m not asking.' },
  { src: 'photos/10.jpg', alt: 'Zeus and Zazu on the couch', cap: 'Me and my little sister Zazu. She gets the sunny spot… this time.' },
  { src: 'photos/11.jpg', alt: 'Zeus cuddling Zazu', cap: 'Big brother duty: always on.' },
  { src: 'photos/12.jpg', alt: 'Zeus and Zazu in the back seat of a car', cap: 'Road trip with Zazu. I call the window.' },
  { src: 'photos/13.jpg', alt: 'Zeus in a Christmas scarf with his tongue out', cap: 'Holiday photoshoot, look one: tongue out. My signature.' },
  { src: 'photos/14.jpg', alt: 'Zeus posing in front of the Christmas tree', cap: 'Look two: regal. As established.' },
  { src: 'photos/15.jpg', alt: 'Zeus with his paws crossed in a Christmas scarf', cap: 'Final look: paws crossed, heart captured. That’s a wrap!' },
];
/* ---------------- Halftime song: "The Zeus Is Loose" (original, made in the browser) ---------------- */
// Each line lasts one 2-bar phrase (8 beats at 120 bpm = 4 seconds).
const SONG_TITLE = 'The Zeus Is Loose';
const BEAT = 0.5;
const PHRASES = {
  A: [['E4', 1], ['E4', 1], ['G4', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['D4', 1], ['C4', 1]],
  B: [['E4', 1], ['E4', 1], ['G4', 1], ['A4', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['G4', 1]],
  C: [['C5', 1], ['C5', 1], ['A4', .5], ['A4', .5], ['C5', 1], ['D5', 1.5], ['C5', .5], ['A4', 1], ['G4', 1]],
  D: [['F4', 1], ['A4', 1], ['C5', 1], ['D5', 1], ['E5', 1], ['D5', 1], ['C5', 2]],
  E: [['A4', .5], ['A4', .5], ['A4', .5], ['G4', .5], ['A4', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['R', 1], ['E5', 1]],
  F: [['G4', 1], ['A4', 1], ['B4', 1], ['C5', 1], ['D5', 1], ['E5', 1], ['D5', 1], ['G4', 1]],
  T: [['C5', 1], ['C5', 1], ['A4', 1], ['C5', 1], ['G5', 2], ['E5', 2]],
  X: [],
};
const CHORUS = [['Zeus! Zeus! The Zeus is loose!', 'C', 'C', 'F'], ['Zootie, Papo, Zeus Deuce!', 'D', 'G', 'C'], ['Bark like thunder, heart of gold,', 'C', 'C', 'F'], ['Best little pup you could ever hold!', 'D', 'G', 'C']];
const SONG = [ // [lyric, melody phrase, chord for bar 1, chord for bar 2]
  ['♪ Hit it, Zazu!', 'X', 'C', 'G'],
  ['Curly hair, Dominican blowout,', 'A', 'C', 'Am'],
  ['Tap-tap feet till you hear him out,', 'B', 'F', 'G'],
  ['Dentastix for breakfast, a nap by noon,', 'A', 'C', 'Am'],
  ['King of the Gods in the living room!', 'B', 'F', 'G'],
  ...CHORUS,
  ['Zazu’s on the couch, he lets her stay,', 'A', 'C', 'Am'],
  ['Then frames her for the mess he made today!', 'B', 'F', 'G'],
  ['Plays the Grandma game and he wins every time,', 'A', 'C', 'Am'],
  ['Sleeps right next to Mom like the world is fine.', 'B', 'F', 'G'],
  ...CHORUS,
  ['Who guards the house when the mailbox moves? (Zeus!)', 'E', 'Am', 'F'],
  ['Who protects his mom from the bike-riding dudes? (Zeus!)', 'E', 'C', 'G'],
  ['Who’s got the crown and the regal pose? (Zeus!)', 'E', 'Am', 'F'],
  ['Everybody knows! Everybody knows!', 'F', 'G', 'G'],
  ...CHORUS,
  ['Zeus! Zeus! Forever our Zeus!', 'T', 'C', 'C'],
];
const LINE = 8 * BEAT, SONG_LEN = SONG.length * LINE + 2;
const NOTE = n => { const m = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[n[0]] + (n[1] === '#' ? 1 : 0), o = +n[n.length - 1]; return 440 * Math.pow(2, (m + 12 * (o + 1) - 69) / 12); };
// Pop / R&B production: Rhodes-style 7th chords, 808 bass, syncopated kick, claps on 2 & 4, swung hats, a "vocal" synth lead.
const CHORDS = { C: ['C2', ['C4', 'E4', 'G4', 'B4']], Am: ['A1', ['A3', 'C4', 'E4', 'G4']], F: ['F1', ['F3', 'A3', 'C4', 'E4']], G: ['G1', ['G3', 'B3', 'D4', 'F4']] };

function songOut(c, bus) { const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.connect(bus); return comp; }
function scheduleSong(c, bus, t0, from = 0, to = SONG.length, out = songOut(c, bus)) {
  const env = (node, t, a, peak, d) => { const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); node.connect(g); return g; };
  const osc = (type, f, t, d, vol, a = .01, f2 = null) => { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + Math.min(d, .25)); env(o, t, a, vol, d).connect(out); o.start(t); o.stop(t + d + .05); return o; };
  const nb = c.createBuffer(1, c.sampleRate * .4, c.sampleRate), nd = nb.getChannelData(0); for (let k = 0; k < nd.length; k++) nd[k] = Math.random() * 2 - 1;
  const noise = (t, d, vol, type, freq, q = 1) => { const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = nb; f.type = type; f.frequency.value = freq; f.Q.value = q; s.connect(f); env(f, t, .002, vol, d).connect(out); s.start(t); s.stop(t + d + .02); };
  const kick = t => { osc('sine', 150, t, .32, .9, .003, 42); noise(t, .02, .2, 'lowpass', 2500); };
  const clap = (t, v = .45) => { [0, .011, .022].forEach(o => noise(t + o, .03, v * .7, 'bandpass', 1400, 1.2)); noise(t + .03, .22, v, 'bandpass', 1200, .8); };
  const hat = (t, v) => noise(t, .035, v, 'highpass', 8500);
  const rhodes = (n, t, d, v) => { const f = NOTE(n); osc('sine', f, t, d, v, .008); osc('sine', f * 1.003, t, d * .8, v * .5, .008); osc('triangle', f * 2, t, .25, v * .25, .004); };
  const bass808 = (n, t, d, v = .55) => { const f = NOTE(n); osc('sine', f * 1.06, t, d, v, .005, f); osc('triangle', f * 2, t, Math.min(d, .25), v * .18, .005); };
  const lead = (f, t, d, bright) => { // breathy "vocal" synth with vibrato
    const o = c.createOscillator(), o2 = c.createOscillator(), lp = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain();
    o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.setValueAtTime(f * .985, t); o.frequency.exponentialRampToValueAtTime(f, t + .06); o2.frequency.setValueAtTime(f * 2, t);
    lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .012, t + Math.min(d, .4)); lfo.connect(lg); lg.connect(o.frequency);
    lp.type = 'lowpass'; lp.frequency.value = bright ? 2600 : 1700; lp.Q.value = 2;
    o.connect(lp); const g2 = c.createGain(); g2.gain.value = .12; o2.connect(g2).connect(lp);
    env(lp, t, .035, bright ? .16 : .13, d).connect(out);
    [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + d + .05); });
  };
  SONG.forEach(([, ph, c1, c2], li) => {
    if (li < from || li >= to) return;
    const ls = t0 + li * LINE, chorus = 'CDT'.includes(ph), intro = ph === 'X';
    [c1, c2].forEach((ch, bar) => {
      const bs = ls + bar * 4 * BEAT, [root, voicing] = CHORDS[ch];
      // keys: syncopated Rhodes hits (1, and-of-2, 4)
      [[0, 1.4], [1.5, 1.2], [3, .9]].forEach(([b, d]) => voicing.forEach(n => rhodes(n, bs + b * BEAT, d, chorus ? .05 : .045)));
      if (intro) { hat(bs + 2 * BEAT, .05); return; }
      // drums
      [0, 1.75, 2.5].forEach(b => kick(bs + b * BEAT));
      [1, 3].forEach(b => clap(bs + b * BEAT, chorus ? .55 : .42));
      for (let e = 0; e < 8; e++) { const sw = e % 2 ? .08 : 0; hat(bs + (e / 2 + sw) * BEAT, e % 2 ? .05 : .085); }
      if (bar === 1) [3.5, 3.667, 3.833].forEach(b => hat(bs + b * BEAT, .06));            // little hi-hat roll
      // 808 bass: root on 1, octave pop on and-of-2, pickup on 4
      const oct = root.replace(/\d/, d => +d + 1);
      bass808(root, bs, 1.4); bass808(oct, bs + 1.5 * BEAT, .45, .35); bass808(root, bs + 3 * BEAT, .8, .45);
    });
    let t = ls;
    PHRASES[ph].forEach(([n, d]) => { if (n !== 'R') lead(NOTE(n), t, d * BEAT * .95, chorus); t += d * BEAT; });
    if (chorus) { let t2 = ls; PHRASES[ph].forEach(([n, d]) => { if (n !== 'R') osc('sine', NOTE(n) * 2, t2, d * BEAT * .8, .03, .02); t2 += d * BEAT; }); } // sparkle double
  });
  if (to < SONG.length) return;
  const end = t0 + SONG.length * LINE;
  ['C4', 'E4', 'G4', 'B4', 'D5'].forEach(n => rhodes(n, end, 2.6, .06)); bass808('C2', end, 2.2); clap(end, .5); noise(end, 1.6, .18, 'highpass', 6000);
}

let songNext = 0, songOutNode = null, htIdx = 0, htTick = null, htPlaying = true, htBase = 0, htBaseT = 0, songBus = null, songT0 = 0, fbStart = 0, fbPaused = 0, fbAt = 0;
const SLIDE = () => (SONG_LEN - 2) / HALFTIME.length;
function songClock() { return ((htPlaying ? performance.now() : fbAt) - fbStart - fbPaused) / 1000; } // photos run on the wall clock
function feedSong() { // schedule the music a couple of seconds ahead, one line at a time (light on phones)
  const c = Sound.ctx; if (!songBus || !c || c.state !== 'running') return;
  while (songNext < SONG.length && songT0 + songNext * LINE < c.currentTime + 2) { const last = songNext === SONG.length - 1; scheduleSong(c, songBus, songT0, songNext, last ? SONG.length : songNext + 1, songOutNode); songNext++; }
}
function stopHalftime() {
  clearInterval(htTick); htTick = null;
  if (songBus) { try { songBus.gain.setValueAtTime(0, Sound.ctx.currentTime); songBus.disconnect(); } catch { } songBus = null; }
  if (Sound.ctx && Sound.ctx.state === 'suspended') Sound.ctx.resume();
}
function halftime() {
  stopTimer(); stopHalftime(); htIdx = 0; htPlaying = true; htBase = 0; htBaseT = 0;
  stage.innerHTML = `<div class="ht" role="img" aria-label="Halftime slideshow of photos of Zeus">
      <div class="ht-bg" id="htbg"></div>
      <div class="ht-frame" id="htframe"></div>
      <div class="ht-badge">🎉 HALFTIME SHOW</div><div class="ht-sponsor">presented by Dentastix</div>
      <div class="ht-cap" id="htcap"></div>
    </div>`;
  muteButton();
  panel.innerHTML = `<p class="kicker">Halftime</p><h1>The Halftime Show</h1>
    <p class="lead">${P().brk}, so let’s take a look back at some of my greatest moments.</p>
    <p class="ht-now" id="htnow" aria-live="polite"></p>
    <div class="ht-ctrl"><button class="small" id="htprev" aria-label="Previous photo">◀</button><button class="small" id="htplay" aria-label="Pause the show">❚❚</button><button class="small" id="htnext" aria-label="Next photo">▶</button><span id="htcount"></span></div>
    <button class="big" id="next">Skip to the second half ➜</button>`;
  document.getElementById('htprev').onclick = () => htJump(htIdx - 1);
  document.getElementById('htnext').onclick = () => htJump(htIdx + 1);
  document.getElementById('htplay').onclick = htToggle;
  document.getElementById('next').onclick = () => { stopHalftime(); ask(); };
  window.scrollTo(0, 0);
  HALFTIME.forEach(p => { if (p.src) { const im = new Image(); im.src = p.src; } });
  htShow(0); startSong();
}
function startSong() {
  const c = Sound.ac();
  fbStart = performance.now(); fbPaused = 0;
  if (c) {
    songBus = c.createGain(); songBus.gain.value = Sound.muted ? 0 : .7; songBus.connect(c.destination);
    songOutNode = songOut(c, songBus); songT0 = c.currentTime + .15; songNext = 0; feedSong();
    if (c.state !== 'running') { // the browser hasn't allowed sound yet: lyrics and photos still run, offer a tap to start the music
      songBus.disconnect(); songBus = null;
      const k = document.querySelector('.ht-ctrl');
      if (k && !k.querySelector('.music-btn')) { const b = document.createElement('button'); b.className = 'small music-btn'; b.textContent = '🔊 Start the music'; b.onclick = () => { Sound.ac(); halftime(); }; k.appendChild(b); }
    }
  }
  clearInterval(htTick); htTick = setInterval(htUpdate, 100); htUpdate();
}
function htToggle() {
  htPlaying = !htPlaying;
  if (songBus && Sound.ctx) { htPlaying ? Sound.ctx.resume() : Sound.ctx.suspend(); }
  if (htPlaying) fbPaused += performance.now() - fbAt; else fbAt = performance.now();
  const b = document.getElementById('htplay'); b.textContent = htPlaying ? '❚❚' : '▶'; b.setAttribute('aria-label', htPlaying ? 'Pause the show' : 'Play the show');
}
function htJump(k) { htBase = Math.max(0, Math.min(HALFTIME.length - 1, k)); htBaseT = songClock(); htShow(htBase); }
function htUpdate() {
  const t = songClock(); if (!document.getElementById('htframe')) return;
  feedSong();
  const k = Math.min(HALFTIME.length - 1, htBase + Math.floor(Math.max(0, t - htBaseT) / SLIDE()));
  if (k !== htIdx) htShow(k);
  if (t > SONG_LEN) { clearInterval(htTick); htTick = null; document.getElementById('next').textContent = 'Start the second half ➜'; }
}
function htShow(k) {
  htIdx = k;
  const p = HALFTIME[htIdx], frame = document.getElementById('htframe'); if (!frame) return;
  frame.innerHTML = p.video
    ? `<video src="${esc(p.video)}" playsinline muted autoplay loop></video><button class="ht-sound" type="button">🔊 Tap for sound</button>`
    : `<img src="${esc(p.src)}" alt="${esc(p.alt || '')}">`;
  const v = frame.querySelector('video'), sb = frame.querySelector('.ht-sound');
  if (sb) sb.onclick = () => { if (htPlaying) htToggle(); v.muted = false; v.currentTime = 0; v.play(); sb.remove(); };
  document.getElementById('htbg').style.backgroundImage = p.src ? `url("${p.src}")` : 'none';
  document.getElementById('htcap').textContent = p.cap;
  const hn = document.getElementById('htnow'); if (hn) hn.textContent = `🐾 ${p.cap}`;
  document.getElementById('htcount').textContent = `Photo ${htIdx + 1} of ${HALFTIME.length}`;
}

function drumroll() {
  mood = 'idle';
  drawStage(1, { outfit: 'black', sakuraPose: 'stand' });
  panel.innerHTML = `<p class="kicker">The moment of truth</p><h1 class="roll">And your final score is…</h1><p class="drums" aria-hidden="true">🥁 🥁 🥁</p>`;
  Sound.drumroll();
  setTimeout(() => { Sound.fanfare(); finale(); }, 1900);
}

function finale() {
  mood = 'happy';
  const [, title, line] = RANKS.find(r => score >= r[0]);
  drawStage(1, { outfit: 'black', crown: true, dogShades: true, carpet: true, burst: `${score}/${QUESTIONS.length}`, burstColor: '#7b5cff', sakuraPose: 'cheer' });
  panel.innerHTML = `<p class="kicker">Final results</p><h1>${score} out of ${QUESTIONS.length}</h1>
    <p class="rank">👑 ${esc(title)}</p><p class="lead">${esc(line)}</p>
    <p class="note">Seventeen questions later, I’m officially a silver fox. Distinguished. Dignified. Still terrified of the vacuum.</p>
    <div class="board"><h3>🏆 Leaderboard</h3>
      <form id="scoreForm"><label for="pname">Put your name on the board</label><div class="row"><input id="pname" maxlength="30" placeholder="Your name" required autocomplete="nickname"><button type="submit" class="small">Post my score</button></div><p id="postStatus" role="status"></p></form>
      <ol id="leaders"><li class="muted">Loading the leaderboard…</li></ol></div>
    <div class="row-btns"><button class="big" id="share">Share my score 📣</button><button class="big alt" id="again">Play again 🔁</button></div>
    <button class="big farewell-btn" id="farewell">One last thing… 🌅</button>
    <p id="shareStatus" role="status"></p>`;
  document.getElementById('again').onclick = intro;
  document.getElementById('share').onclick = () => share(title);
  document.getElementById('scoreForm').onsubmit = postScore;
  document.getElementById('farewell').onclick = tribute;
  window.scrollTo(0, 0);
  loadLeaders();
}

/* ---------------- Tribute: In Loving Memory of Zeus ---------------- */
// Edit this message to make it your own.
const TRIBUTE = {
  title: 'In Loving Memory of Zeus',
  subtitle: 'King of the Gods · Party Poodle of Miami · Forever our good boy',
  dates: 'February 10, 2012 – December 19, 2025',
  message: 'Hey Papo, you are truly missed. From your ferocious bark to the way you would cry for me to tuck you into bed. Every moment with you was filled with love, excitement, and a good nap. Please continue to protect us the same way you always have. You were great to all of us but exceptional to your mom. Know that every day she thinks of you and is appreciative to have called you her son. Until we meet again. Thanks for being my favorite pup.',
  signoff: 'Love, Dad (Ricardo)',
  dedication: 'Made for Sakura, in loving memory of Zeus',
};

function tribute() {
  stopTimer(); mood = 'idle';
  const sunsetSky = `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1b4f"/><stop offset=".45" stop-color="#b8487a"/><stop offset=".75" stop-color="#ff9a6b"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
      <radialGradient id="faceFade" gradientUnits="userSpaceOnUse" cx="540" cy="150" r="128"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
      <mask id="faceMask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="520"><rect width="800" height="520" fill="url(#faceFade)"/></mask>
      <radialGradient id="sunglow"><stop offset="0" stop-color="#fff2c4"/><stop offset=".5" stop-color="#ffcf7a" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>`;
  const skyline = [[40, 300, 60], [110, 270, 50], [170, 290, 70], [250, 250, 45], [300, 280, 60], [520, 260, 55], [580, 290, 70], [660, 250, 50], [720, 280, 60]]
    .map(b => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${340 - b[1]}" fill="#5a2d5e" opacity=".55"/>`).join('');
  stage.innerHTML = `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zeus turns young again and trots off into a Miami sunset">
    ${sunsetSky}<rect width="800" height="520" fill="url(#dusk)"/>
    ${[[90, 60], [220, 40], [380, 30], [520, 55], [680, 35], [760, 90]].map((s, k) => spark(s[0], s[1], .45, '#fff', k * .5)).join('')}
    <circle cx="560" cy="300" r="140" fill="url(#sunglow)"/><circle cx="560" cy="300" r="62" fill="#ffe3a3"/>
    <g filter="url(#soft)">${skyline}${puff(80, 150, 1.1, '#ffd6e0')}${puff(470, 120, 1.3, '#ffe0d2')}${puff(640, 180, .9, '#ffd6e0')}</g>
    <rect y="338" width="800" height="70" fill="#7a3f7a" opacity=".55"/><rect y="338" width="800" height="70" fill="#ffb08a" opacity=".25"/>
    <path d="M520 345 h80 M500 360 h120 M530 378 h60" stroke="#ffe3a3" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <rect y="405" width="800" height="115" fill="#e9b98a"/><path d="M0 405 H800" stroke="${O}" stroke-width="2" opacity=".4"/>
    ${palm(40, 470, .6)}${palm(770, 480, .7, true)}
    ${sakura({ x: 140, y: 470, s: .62, pose: 'stand', outfit: 'black', shadow: true, cls: 'bob2' })}
    ${zeus({ x: 250, y: 478, s: .34, flip: false, coat: '#cf7d3c', shade: '#b0612b', patch: '#b8652c', spots: false, eyePatch: false, collar: true, collarColor: '#ff5fa2', bow: '#ff6f91', cls: 'bob2' })}
    <g class="ascend">
      <g class="oldZeus">${zeus({ x: 420, y: 478, s: .62, gray: 1, cls: 'bob', tap: false })}</g>
      <g class="youngZeus">${zeus({ x: 420, y: 478, s: .62, gray: 0, cls: 'bob', tap: false })}</g>
      <g class="glow">${[[440, 360], [520, 340], [470, 300], [560, 380], [400, 330]].map((p, k) => spark(p[0], p[1], .8, '#fff8d6', k * .3)).join('')}</g>
    </g>
    <g class="skyFace">
      <circle cx="525" cy="158" r="135" fill="url(#sunglow)" opacity=".8"/>
      <g mask="url(#faceMask)" opacity=".72">${zeus({ x: 383, y: 455, s: 1.65, gray: 0, cls: 'skyBob', tap: false, shadow: false, collar: false })}</g>
      ${[[395, 95], [655, 105], [410, 230], [640, 230], [525, 40]].map((p, k) => spark(p[0], p[1], .7, '#fff8d6', k * .4)).join('')}
    </g>
    <g class="pawtrail">${[[500, 398], [516, 380], [530, 362], [542, 345], [552, 330], [560, 316]].map((p, k) => `<g transform="translate(${p[0]} ${p[1]}) rotate(40) scale(${(1 - k * .12).toFixed(2)})" style="animation-delay:${(6.5 + k * .5).toFixed(2)}s" class="paw"><circle r="5" fill="#fff" opacity=".85"/><circle cx="-6" cy="-7" r="2.5" fill="#fff" opacity=".85"/><circle cx="0" cy="-9" r="2.5" fill="#fff" opacity=".85"/><circle cx="6" cy="-7" r="2.5" fill="#fff" opacity=".85"/></g>`).join('')}</g>
  </svg>`;
  muteButton();
  Sound.lullaby(); Sound.chime(10.6);
  panel.innerHTML = `<div class="memorial">
      <p class="host-signoff">“That’s our show. Thanks for playing with me, ${P().addr}.”<span>— Zeus, your host</span></p>
      <h1 class="mem-title">${esc(TRIBUTE.title)}</h1>
      ${TRIBUTE.dates ? `<p class="mem-dates">${esc(TRIBUTE.dates)}</p>` : ''}
      <p class="mem-sub">${esc(TRIBUTE.subtitle)}</p>
      ${TRIBUTE.message ? `<blockquote>${esc(TRIBUTE.message)}${TRIBUTE.signoff ? `<cite>${esc(TRIBUTE.signoff)}</cite>` : ''}</blockquote>` : ''}
      <p class="mem-zazu">🐾 Zazu says she’ll keep his spot on the bed warm.</p>
      ${TRIBUTE.dedication ? `<p class="mem-dedication">${esc(TRIBUTE.dedication)}</p>` : ''}
    </div>
    <div class="board memwall"><h3>🌈 Share a memory of Zeus</h3>
      <form id="memForm"><label for="mname">Your name</label><input id="mname" maxlength="40" required autocomplete="nickname">
        <label for="mtext">Your favorite memory</label><textarea id="mtext" maxlength="500" rows="3" required placeholder="The time Zeus…"></textarea>
        <button type="submit" class="small">Add to the memory wall</button><p id="memStatus" role="status"></p></form>
      <ul id="memories"><li class="muted">Loading memories…</li></ul></div>
    <div class="row-btns"><button class="big alt" id="replayBye">Watch again 🌅</button><button class="big" id="again2">Play again 🔁</button></div>`;
  document.getElementById('memForm').onsubmit = postMemory;
  document.getElementById('replayBye').onclick = tribute;
  document.getElementById('again2').onclick = intro;
  panel.scrollTop = 0; window.scrollTo(0, 0);
  loadMemories();
}

async function loadMemories() {
  const ul = document.getElementById('memories'); if (!ul) return;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/zeus_memories?select=name,memory,created_at&order=created_at.desc&limit=100`, { headers });
    if (!r.ok) throw new Error(r.status);
    const rows = await r.json();
    ul.innerHTML = rows.length ? rows.map(x => `<li><p>${esc(x.memory)}</p><span>— ${esc(x.name)}</span></li>`).join('')
      : '<li class="muted">No memories yet. Be the first to share one.</li>';
  } catch { ul.innerHTML = '<li class="muted">The memory wall opens on the live website.</li>'; }
}
async function postMemory(e) {
  e.preventDefault();
  const f = e.target, st = document.getElementById('memStatus');
  const name = document.getElementById('mname').value.trim(), memory = document.getElementById('mtext').value.trim();
  if (!name || !memory) return;
  f.querySelector('button').disabled = true; st.textContent = 'Saving…';
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/zeus_memories`, { method: 'POST', headers: { ...headers, Prefer: 'return=minimal' }, body: JSON.stringify({ name, memory }) });
    if (!r.ok) throw new Error(r.status);
    f.reset(); st.textContent = 'Thank you. Your memory is on the wall. 💛'; loadMemories();
  } catch { st.textContent = 'Couldn’t save that here. It works on the live website.'; }
  f.querySelector('button').disabled = false;
}

/* ---------------- Leaderboard (Supabase) ---------------- */
async function loadLeaders(mine) {
  const ol = document.getElementById('leaders'); if (!ol) return;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/zeus_show_scores?select=id,name,score&order=score.desc,created_at.asc&limit=10`, { headers });
    if (!r.ok) throw new Error(r.status);
    const rows = await r.json();
    ol.innerHTML = rows.length ? rows.map(x => `<li class="${x.id === mine ? 'me' : ''}"><span>${esc(x.name)}</span><b>${x.score}/${QUESTIONS.length}</b></li>`).join('')
      : '<li class="muted">No scores yet. Be the first legend on the board!</li>';
  } catch { ol.innerHTML = '<li class="muted">The leaderboard opens once the show is on its real website.</li>'; }
}
async function postScore(e) {
  e.preventDefault();
  const f = e.target, st = document.getElementById('postStatus'), name = document.getElementById('pname').value.trim();
  if (!name) return;
  f.querySelector('button').disabled = true; st.textContent = 'Posting…';
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/zeus_show_scores?select=id`, { method: 'POST', headers: { ...headers, Prefer: 'return=representation' }, body: JSON.stringify({ name, score }) });
    if (!r.ok) throw new Error(r.status);
    const [row] = await r.json();
    st.textContent = 'You’re on the board! I’m mildly impressed.'; f.querySelector('input').disabled = true;
    loadLeaders(row && row.id);
  } catch { st.textContent = 'Couldn’t post your score here. It works on the real website.'; f.querySelector('button').disabled = false; }
}

/* ---------------- Share ---------------- */
async function share(title) {
  const st = document.getElementById('shareStatus');
  const onWeb = /^https?:$/.test(location.protocol) && !/claude(usercontent)?\./.test(location.hostname);
  const text = `I scored ${score}/${QUESTIONS.length} on For the Love of Zeus and I'm officially "${title}"! 🐩👑 Think you know Zeus better than me?`;
  const url = onWeb ? location.origin + location.pathname : '';
  try { if (navigator.share) { await navigator.share({ title: 'For the Love of Zeus', text, url: url || undefined }); st.textContent = 'Shared! Zeus is now famous.'; return; } } catch (err) { if (err && err.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url ? `${text} ${url}` : text); st.textContent = 'Copied! Paste it in a text or group chat.'; return; } catch { }
  st.innerHTML = `Copy this and send it:<textarea readonly rows="3">${esc(url ? `${text} ${url}` : text)}</textarea>`;
}

/* ---------------- Keys & taps ---------------- */
document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea')) return;
  if (document.getElementById('cards')) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { pickChar(selIdx + 1); e.preventDefault(); return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { pickChar(selIdx - 1); e.preventDefault(); return; }
    if (e.key === 'Enter' && document.activeElement && !document.activeElement.classList.contains('card')) { document.getElementById('playBtn').click(); return; }
  }
  if (document.getElementById('htframe') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { htJump(htIdx + (e.key === 'ArrowRight' ? 1 : -1)); return; }
  const key = e.key.toUpperCase();
  const k = 'ABCDE'.indexOf(key) >= 0 ? 'ABCDE'.indexOf(key) : '12345'.indexOf(key);
  if (k >= 0 && document.querySelector(`.opt[data-k="${k}"]:not(:disabled)`) && !answered) pick(k);
  if (e.key === 'Enter' && answered && document.getElementById('next') && document.activeElement !== document.getElementById('next')) document.getElementById('next').click();
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && Sound.ctx && Sound.ctx.state !== 'running' && !(songBus && !htPlaying)) Sound.ctx.resume().catch(() => { }); });
stage.addEventListener('click', e => { const z = e.target.closest('.tap'); if (z) { z.classList.remove('boing'); void z.getBBox(); z.classList.add('boing'); Sound.bark(); } });

// Preview shortcut: add #halftime to the link to jump straight to the halftime show
if (location.hash === '#halftime') { intro(); i = HALFTIME_AFTER; answered = true; halftime(); } else intro();
