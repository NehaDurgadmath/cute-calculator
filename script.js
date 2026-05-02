/* ============================================================
   cutecalc 🌸 — script.js
   Calculator logic · sounds · particles · topics · notes
   ============================================================ */

/* ══════════════════════════════════════════
   SECTION 1 — CONFIG & STATE
   ══════════════════════════════════════════ */

// ── Topic config ──
const TOPICS = {
  basic: {
    label:   'basic calculator',
    mode:    '🌸 basic',
    theme:   '',                    // no class = default pink
    note:    '🌸 my little notes',
    noteMode:'calculator notes',
    tips:    ['press AC to clear','use ⌫ to delete','% divides by 100','+/− flips sign','keyboard works too!'],
    quote:   '"math is just counting with style 🌸"',
    pills:   ['AC','%','÷','×','+','−','='],
  },
  finance: {
    label:   'finance calculator',
    mode:    '💰 finance',
    theme:   'theme-finance',
    note:    '💰 finance notes',
    noteMode:'income & expense notes',
    tips:    ['track income vs expenses','savings = income − expenses','use notes for budget','% for tax calculations','stay on top of bills!'],
    quote:   '"budget softly, save sweetly 💚"',
  },
  shopping: {
    label:   'shopping calculator',
    mode:    '🛍️ shopping',
    theme:   'theme-shopping',
    note:    '🛍️ shopping list',
    noteMode:'shopping notes',
    tips:    ['add up your cart total','use % for discounts','compare prices easily','budget before you shop','treat yourself wisely 💕'],
    quote:   '"shop cute, spend smart 🛍️"',
  },
  study: {
    label:   'study calculator',
    mode:    '📚 study',
    theme:   'theme-study',
    note:    '📚 study notes',
    noteMode:'formula notes',
    tips:    ['calculate your grades','use % for percentages','formula notes beside you','take breaks often 💙','you\'re doing amazing!'],
    quote:   '"study hard, dream bigger 📚"',
  },
  bills: {
    label:   'bills calculator',
    mode:    '🧾 bills',
    theme:   'theme-bills',
    note:    '🧾 bills tracker',
    noteMode:'bills notes',
    tips:    ['list all your bills','add them up easily','divide for split costs','use notes to track','pay on time 🧾'],
    quote:   '"bills paid = peace earned 🧾"',
  },
  savings: {
    label:   'savings calculator',
    mode:    '🐷 savings',
    theme:   'theme-savings',
    note:    '🐷 savings goals',
    noteMode:'savings notes',
    tips:    ['set a savings goal','track your progress','small amounts add up!','celebrate milestones 🐷','future you says thanks!'],
    quote:   '"every coin counts 🐷✨"',
  },
};

// ── Calculator state ──
let current   = '0';      // what's on screen right now
let stored    = null;     // stored number (before operator)
let operator  = null;     // current operator: + - * /
let justCalc  = false;    // did we just press equals?
let exprStr   = '';       // expression string for top display
let currentOp = null;     // reference to the active op button

// ── Audio ──
let clickAudio = null;
let equalAudio = null;

// ── Cute messages ──
const MESSAGES = {
  num:   ['go on... 🌸', 'yes girlie 💕', 'keep going ✨', 'nice number 🎀', 'i see you 🌷'],
  add:   ['adding sweetness 🍰', 'more is more 💕', 'together forever 🎀'],
  sub:   ['subtracting softly 🌿', 'a little less 🍃', 'taking it easy 🐻'],
  mul:   ['multiplying the love 💕', 'growing bigger 🌸', 'so much more ✨'],
  div:   ['sharing is caring 🐻', 'dividing sweetly 🌷', 'split it soft 🎀'],
  equal: ['yay! you got it 🌸', 'ta-da! ✨', 'there we go 💕', 'correct girlie! 🎀', 'math queen 👑'],
  clear: ['fresh start 🌸', 'clean slate 🐻', 'new beginning 💕'],
  back:  ['gone! 🌸', 'deleted 💕', 'poof! ✨'],
  error: ['oops! try again 😭', 'hmm, that didn\'t work 🎀', 'divide by zero? no babe 😩'],
  zero:  ['0 is a vibe 🌸', 'starting fresh? 💕'],
};

/* ══════════════════════════════════════════
   SECTION 2 — INIT
   ══════════════════════════════════════════ */

window.addEventListener('DOMContentLoaded', () => {
  // Preload audio (silently — won't error if files missing)
  loadAudio();

  // Start floating particles
  for (let i = 0; i < 6; i++) spawnParticle(true);
  setInterval(() => spawnParticle(false), 3000);

  // Notepad character counter
  const notepad = document.getElementById('notepad');
  notepad.addEventListener('input', () => {
    const len = notepad.value.length;
    document.getElementById('noteChars').textContent = `${len} / 500`;
    if (len > 480) notepad.style.borderColor = '#e08080';
    else notepad.style.borderColor = '';
  });

  // Set initial topic
  setTopic(document.querySelector('.pill.active'));
});

/* ══════════════════════════════════════════
   SECTION 3 — AUDIO
   ══════════════════════════════════════════ */

function loadAudio() {
  // ── WHERE TO PUT YOUR AUDIO FILES ──
  // Place your files here:
  //   assets/click.mp3   ← soft click sound
  //   assets/equal.mp3   ← success chime sound
  // If files are missing, app still works — just no sound.

  clickAudio = new Audio('assets/click.mp3');
  clickAudio.volume = 0.4;
  clickAudio.preload = 'auto';

  equalAudio = new Audio('assets/equal.mp3');
  equalAudio.volume = 0.6;
  equalAudio.preload = 'auto';
}

function playClick() {
  if (!clickAudio) return;
  // Restart from beginning so rapid clicks work
  clickAudio.currentTime = 0;
  clickAudio.play().catch(() => {
    // File missing = silent. That's fine!
    // To add sound: put click.mp3 in assets/ folder
  });
}

function playEqual() {
  if (!equalAudio) return;
  equalAudio.currentTime = 0;
  equalAudio.play().catch(() => {
    // File missing = use Web Audio API fallback
    playChimeFallback();
  });
}

// Fallback chime using Web Audio API (no file needed)
function playChimeFallback() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523, 659, 784, 1047]; // C E G C — happy chord
    notes.forEach((freq, i) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.12;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
      osc.start(start);
      osc.stop(start + 0.5);
    });
  } catch(e) { /* audio not supported */ }
}

function playClickFallback() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  } catch(e) {}
}

/* ══════════════════════════════════════════
   SECTION 4 — DISPLAY HELPERS
   ══════════════════════════════════════════ */

function updateDisplay(val) {
  const el = document.getElementById('display');
  let str = String(val);

  // Shorten very long numbers
  if (str.replace('-','').replace('.','').length > 10) {
    str = parseFloat(val).toPrecision(8);
    // Remove trailing zeros after decimal
    if (str.includes('.')) str = str.replace(/\.?0+$/, '');
  }

  el.textContent = str;
}

function updateExpr(str) {
  document.getElementById('expr').textContent = str || '\u00a0';
}

function setMsg(type) {
  const arr = MESSAGES[type] || MESSAGES.num;
  const msg = arr[Math.floor(Math.random() * arr.length)];
  const el = document.getElementById('calcMsg');
  el.textContent = msg;
  el.style.color = '';
}

function setErrorMsg() {
  const el = document.getElementById('calcMsg');
  el.textContent = MESSAGES.error[Math.floor(Math.random() * MESSAGES.error.length)];
  el.style.color = '#d4708e';
}

/* ══════════════════════════════════════════
   SECTION 5 — CALCULATOR LOGIC
   ══════════════════════════════════════════ */

function calcInput(digit) {
  playClick();
  playClickFallback();
  setMsg('num');

  if (justCalc) {
    // After equals, start fresh
    current  = digit;
    justCalc = false;
  } else if (current === '0') {
    current = digit;
  } else if (current.length < 13) {
    current += digit;
  }

  updateDisplay(current);
}

function calcDot() {
  playClick();
  playClickFallback();

  if (justCalc) {
    current  = '0.';
    justCalc = false;
  } else if (!current.includes('.')) {
    current += '.';
  }

  updateDisplay(current);
}

function calcOp(op) {
  playClick();
  playClickFallback();

  const opSymbols = { '+':'+', '-':'−', '*':'×', '/':'÷' };
  const msgTypes  = { '+':'add', '-':'sub', '*':'mul', '/':'div' };
  setMsg(msgTypes[op]);

  // If we already have a stored value and user hasn't pressed equals,
  // chain the calculation
  if (stored !== null && !justCalc) {
    performCalculation();
  }

  stored   = parseFloat(current);
  operator = op;
  justCalc = true;

  exprStr  = formatNum(stored) + ' ' + opSymbols[op];
  updateExpr(exprStr);

  // Highlight active op button
  clearOpHighlight();
  const btn = document.querySelector(`.btn-op[data-key="${op}"]`);
  if (btn) btn.classList.add('active');
  currentOp = btn;
}

function calcEqual() {
  playEqual();
  setMsg('equal');

  if (stored === null || operator === null) return;

  const opSymbols = { '+':'+', '-':'−', '*':'×', '/':'÷' };
  const a = stored;
  const b = parseFloat(current);

  // Division by zero check
  if (operator === '/' && b === 0) {
    updateDisplay('no 😭');
    setErrorMsg();
    shakeCalc();
    resetState();
    return;
  }

  const result = performCalculation();
  if (result === null) return;

  // Show full expression in top bar
  exprStr = `${formatNum(a)} ${opSymbols[operator]} ${formatNum(b)} =`;
  updateExpr(exprStr);

  current  = String(result);
  stored   = null;
  operator = null;
  justCalc = true;
  exprStr  = '';

  // Animation
  document.getElementById('calc').classList.remove('anim-success');
  void document.getElementById('calc').offsetWidth;
  document.getElementById('calc').classList.add('anim-success');
  setTimeout(() => document.getElementById('calc').classList.remove('anim-success'), 400);

  // Burst particles
  burstParticles();
  clearOpHighlight();
}

function performCalculation() {
  if (stored === null || operator === null) return null;

  const a = stored;
  const b = parseFloat(current);
  let result;

  if (operator === '/' && b === 0) {
    updateDisplay('no 😭');
    setErrorMsg();
    shakeCalc();
    resetState();
    return null;
  }

  switch (operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = a / b; break;
    default:  return null;
  }

  // Fix floating point weirdness (e.g. 0.1 + 0.2 = 0.3 not 0.30000000001)
  result = Math.round(result * 1e10) / 1e10;

  updateDisplay(result);
  current = String(result);
  stored  = result;
  return result;
}

function calcAC() {
  playClick();
  playClickFallback();
  setMsg('clear');
  resetState();
  current = '0';
  updateDisplay('0');
  updateExpr('');
  clearOpHighlight();
}

function calcBack() {
  playClick();
  playClickFallback();
  setMsg('back');

  if (justCalc) return; // don't backspace after equals

  if (current.length > 1) {
    current = current.slice(0, -1);
    // Clean up trailing minus or dot
    if (current === '-' || current === '.') current = '0';
  } else {
    current = '0';
  }
  updateDisplay(current);
}

function calcSign() {
  playClick();
  playClickFallback();

  if (current !== '0') {
    current = current.startsWith('-')
      ? current.slice(1)
      : '-' + current;
    updateDisplay(current);
  }
}

function calcPercent() {
  playClick();
  playClickFallback();

  const val = parseFloat(current) / 100;
  current = String(Math.round(val * 1e10) / 1e10);
  updateDisplay(current);
}

function resetState() {
  stored   = null;
  operator = null;
  justCalc = false;
  exprStr  = '';
}

function clearOpHighlight() {
  document.querySelectorAll('.btn-op').forEach(b => b.classList.remove('active'));
  currentOp = null;
}

function formatNum(n) {
  const s = String(n);
  return s.length > 10 ? parseFloat(n).toPrecision(6) : s;
}

/* ══════════════════════════════════════════
   SECTION 6 — ANIMATIONS
   ══════════════════════════════════════════ */

function shakeCalc() {
  const el = document.getElementById('calc');
  el.classList.remove('anim-shake');
  void el.offsetWidth; // force reflow
  el.classList.add('anim-shake');
  setTimeout(() => el.classList.remove('anim-shake'), 450);
}

/* ══════════════════════════════════════════
   SECTION 7 — FLOATING PARTICLES
   ══════════════════════════════════════════ */

const PARTICLE_EMOJIS = ['🌸','💕','✨','🎀','🌷','💖','⭐','🌼','💗','🦋','🌺','💫'];

function spawnParticle(immediate = false) {
  const container = document.getElementById('particles');
  const el = document.createElement('div');
  el.className = 'particle';
  el.textContent = PARTICLE_EMOJIS[Math.floor(Math.random() * PARTICLE_EMOJIS.length)];
  el.style.left     = (Math.random() * 95) + 'vw';
  el.style.fontSize = (10 + Math.random() * 14) + 'px';

  const duration = 12 + Math.random() * 14;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay   = immediate ? (Math.random() * duration) + 's' : '0s';

  container.appendChild(el);
  setTimeout(() => el.remove(), (duration + 2) * 1000);
}

function burstParticles() {
  // Spawn extra particles when equals is pressed
  for (let i = 0; i < 5; i++) {
    setTimeout(() => spawnParticle(false), i * 80);
  }
}

/* ══════════════════════════════════════════
   SECTION 8 — TOPICS / MODES
   ══════════════════════════════════════════ */

function setTopic(btn) {
  const topic = btn.dataset.topic;
  const cfg   = TOPICS[topic];
  if (!cfg) return;

  // Update active pill
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');

  // Update body theme class
  document.body.className = cfg.theme || '';

  // Update labels
  document.getElementById('calcSubtitle').textContent  = cfg.label;
  document.getElementById('displayMode').textContent   = cfg.mode;
  document.getElementById('noteTitle').textContent     = cfg.note;
  document.getElementById('noteMode').textContent      = cfg.noteMode;
  document.getElementById('decoQuote').textContent     = cfg.quote;

  // Update tips
  if (cfg.tips) {
    const list = document.getElementById('tipsList');
    list.innerHTML = cfg.tips.map(t => `<li>${t}</li>`).join('');
  }

  // Finance panel
  const financePanel = document.getElementById('financePanel');
  if (topic === 'finance') {
    financePanel.classList.remove('hidden');
  } else {
    financePanel.classList.add('hidden');
  }

  // Update notepad placeholder per topic
  const placeholders = {
    basic:    'write your cute little calculations here... 🌷\n\ne.g.\n☕ coffee    $4.50\n🍰 cake      $6.00\n──────────\ntotal =  $10.50',
    finance:  '💰 income vs expenses\n\nincome:   $___\nexpenses: $___\n──────────\nsavings:  $___\n\nnotes...',
    shopping: '🛍️ shopping list\n\n☐ item 1   $___\n☐ item 2   $___\n☐ item 3   $___\n──────────\ntotal:     $___',
    study:    '📚 study notes\n\nformula: ___\nresult:  ___\n\nremember:\n• ___\n• ___',
    bills:    '🧾 bills tracker\n\n⚡ electric   $___\n💧 water      $___\n📱 phone      $___\n──────────\ntotal:        $___',
    savings:  '🐷 savings goals\n\ngoal:      $___\nsaved:     $___\nleft:      $___\n\ndeadline:  ___',
  };

  document.getElementById('notepad').placeholder = placeholders[topic] || '';
}

/* ══════════════════════════════════════════
   SECTION 9 — NOTES PANEL
   ══════════════════════════════════════════ */

function clearNote() {
  if (confirm('clear all notes? 🌸')) {
    document.getElementById('notepad').value = '';
    document.getElementById('noteChars').textContent = '0 / 500';
  }
}

/* ══════════════════════════════════════════
   SECTION 10 — FINANCE CALCULATOR
   ══════════════════════════════════════════ */

function calcFinance() {
  const income  = parseFloat(document.getElementById('finIncome').value)  || 0;
  const expense = parseFloat(document.getElementById('finExpense').value) || 0;
  const savings = income - expense;

  const el = document.getElementById('finResult');

  if (income === 0 && expense === 0) {
    el.textContent = 'savings: —';
    el.style.color = '';
    return;
  }

  el.textContent = `savings: $${savings.toFixed(2)}`;
  el.style.color = savings >= 0 ? 'var(--mint-deep)' : '#d45050';
}

/* ══════════════════════════════════════════
   SECTION 11 — KEYBOARD SUPPORT
   ══════════════════════════════════════════ */

document.addEventListener('keydown', (e) => {
  // Don't hijack keyboard if user is typing in notepad or finance inputs
  if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;

  e.preventDefault();

  if ('0123456789'.includes(e.key)) {
    calcInput(e.key);
    flashBtn(`[data-key="${e.key}"]`);
  } else if (e.key === '.') {
    calcDot();
    flashBtn('[data-key="."]');
  } else if (e.key === '+') {
    calcOp('+');
    flashBtn('[data-key="+"]');
  } else if (e.key === '-') {
    calcOp('-');
    flashBtn('[data-key="-"]');
  } else if (e.key === '*') {
    calcOp('*');
    flashBtn('[data-key="*"]');
  } else if (e.key === '/') {
    calcOp('/');
    flashBtn('[data-key="/"]');
  } else if (e.key === 'Enter' || e.key === '=') {
    calcEqual();
    flashBtn('[data-key="="]');
  } else if (e.key === 'Escape') {
    calcAC();
    flashBtn('[data-key="AC"]');
  } else if (e.key === 'Backspace') {
    calcBack();
  }
});

// Briefly highlight the corresponding button when keyboard is used
function flashBtn(selector) {
  const btn = document.querySelector(`.btn${selector}`);
  if (!btn) return;
  btn.style.filter = 'brightness(0.85)';
  setTimeout(() => btn.style.filter = '', 150);
}
