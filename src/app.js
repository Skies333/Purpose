// campos de perfil/definições: guardamos a hora de cada alteração para a sincronização não apagar o que mudaste
const FIELDS = ['name', 'sex', 'height', 'aim', 'goal', 'level', 'mode', 'warm', 'cool', 'plans', 'custom', 'swaps', 'avatar'];
let SNAP = {};
function snapFields() { SNAP = {}; FIELDS.forEach(k => SNAP[k] = JSON.stringify(S[k] ?? null)); }
/* ===== Estado ===== */
const KEY = 'forjaCasa.v1';
const DEF_S = () => ({ name: '', history: [], weights: [], goal: 5, level: 'av', sound: true, voice: true, voiceEngine: 'device', mode: 'casa', loads: {}, best: {}, prs: 0, warm: true, cool: true, totals: { reps: {}, sec: {} }, unlocked: [] });
let S = DEF_S();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
S._f = S._f || {}; S.totals = S.totals || { reps: {}, sec: {} }; S.totals.reps = S.totals.reps || {}; S.totals.sec = S.totals.sec || {}; S.unlocked = S.unlocked || []; S.loads = S.loads || {}; S.best = S.best || {}; S.prog = S.prog || {}; S.hdel = S.hdel || []; S.prs = S.prs || 0; S.mode = S.mode || 'casa'; snapFields();
function save() {
  const now = Date.now(); S._t = now; S._f = S._f || {};
  FIELDS.forEach(k => { if (SNAP[k] !== undefined && JSON.stringify(S[k] ?? null) !== SNAP[k]) S._f[k] = now; });
  snapFields();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (typeof cloudQueue === 'function') cloudQueue();
  if (typeof pushQueue === 'function') pushQueue();
}

const $ = (s, r = document) => r.querySelector(s);
// 45 min · 1 h · 1 h 12 min
const fmtMin = m => { m = Math.round(m) || 0; if (m < 60) return m + ' min'; const h = Math.floor(m / 60), r = m % 60; return r ? `${h} h ${r} min` : `${h} h`; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dkey = d => { const z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
const today = () => dkey(new Date());

/* ===== Ícones ===== */
const IC = {
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  fire: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
  sound: '<path d="M5 10v4h3l4 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M5 10v4h3l4 4V6L8 10zM16 10l5 5M21 10l-5 5"/>',
  voice: '<path d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v3"/>',
  layers: '<path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9 17h6v3H9z"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>',
  leg: '<path d="M10 3v8l-3 9h4l2-6 2 6h4l-3-9V3z"/>',
  dumb: '<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12"/>',
  house: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l5-5-5-5M15 12H4"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  grip: '<circle cx="9" cy="6" r="1.4" fill="currentColor"/><circle cx="15" cy="6" r="1.4" fill="currentColor"/><circle cx="9" cy="12" r="1.4" fill="currentColor"/><circle cx="15" cy="12" r="1.4" fill="currentColor"/><circle cx="9" cy="18" r="1.4" fill="currentColor"/><circle cx="15" cy="18" r="1.4" fill="currentColor"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  dot: '<circle cx="12" cy="12" r="3"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
};
const ic = (n, c = '') => `<svg class="ic ${c}" data-i="${n}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* animação dos ícones ao tocar: cada tipo de ícone mexe à sua maneira */
document.addEventListener('pointerdown', e => {
  if (RM) return;
  const b = e.target.closest && e.target.closest('button, [data-card], .tg'); if (!b || b.closest('.nav')) return;
  const s = b.querySelector('svg.ic'); if (!s) return;
  s.classList.remove('ic-tap'); void s.getBoundingClientRect(); s.classList.add('ic-tap');
  setTimeout(() => s.classList.remove('ic-tap'), 600);
}, { passive: true });

/* ===== Modo casa / ginásio ===== */
const isGym = () => S.mode === 'gym';
const myWorkouts = () => WORKOUTS.filter(w => w.place === S.mode);
/* ===== Treinos criados por ti ===== */
function syncCustom() {
  for (let i = WORKOUTS.length - 1; i >= 0; i--) if (WORKOUTS[i].custom) { delete WMAP[WORKOUTS[i].id]; WORKOUTS.splice(i, 1); }
  (S.custom || []).forEach(c => {
    if (!c || !c.items || !c.items.length || !c.items.every(i => EX[i[0]])) return;
    const w = { ...c, custom: true, cat: 'Personalizado', rate: c.mode === 'sets' ? 6 : 8, desc: c.desc || Lg('Treino criado por ti com os exercícios da app.', 'Workout you created with the app\'s exercises.') };
    WORKOUTS.push(w); WMAP[w.id] = w;
  });
}
const myCats = () => isGym() ? CATS_GYM : CATS;
const PLAN_ORDER = [1, 2, 3, 4, 5, 6, 0];
// plano personalizado (guardado em S.plans[modo]); senão o plano de origem
/* plano sugerido conforme o número de treinos por semana (objetivo semanal) */
const planFreq = () => Math.min(6, Math.max(1, S.goal || 4));
function basePlan() {
  const src = (isGym() ? PLANS_GYM : PLANS)[planFreq()], out = {};
  PLAN_ORDER.forEach(d => { out[d] = src[d] || { w: null, focus: 'Descanso' }; });
  if ((S.goal || 0) >= 7 && !out[0].w) out[0] = { w: 'mobility', focus: 'Descanso ativo' };
  return out;
}
const myPlan = () => {
  const base = basePlan(), cust = S.plans && S.plans[S.mode];
  if (!cust) return base;
  const out = {}; PLAN_ORDER.forEach(d => { const c = cust[d] || {}; out[d] = { w: c.w && WMAP[c.w] ? c.w : null, extra: c.extra && WMAP[c.extra] ? c.extra : null, focus: c.w && WMAP[c.w] ? WMAP[c.w].cat : 'Descanso' }; });
  return out;
};
const planDay = d => { const pd = myPlan()[d]; return pd.w ? pd : { w: 'mobility', focus: 'Dia de descanso', rest: true }; };
const ZONE_FIG_GYM = { 'Corpo inteiro': 'deadlift', 'Parte de cima': 'barrow', 'Peito & Tríceps': 'bench', 'Costas & Bíceps': 'pulldown', 'Ombros & Braços': 'lateralraise', 'Pernas': 'legpress', 'Core': 'abwheel' };
const kitOf = w => { const k = [...new Set(w.items.flatMap(i => (EX[i[0]].kit || '').split(', ')).filter(Boolean))]; return k.length ? k.join(', ').replace(/^./, c => c.toUpperCase()) : 'Nenhum'; };
const hasLoad = id => EX[id].place === 'gym' && !BODYWEIGHT.includes(id);
/* ===== Progressão automática (dupla progressão) =====
   Cada exercício de força guarda em S.prog[id]: dt (reps/segundos a mais sobre a base do treino), st (etapa: 0 normal, 1 descida lenta, 2 variante difícil),
   sug (carga sugerida no ginásio), max (melhor marca nas séries até à falha), u (quando mudou).
   Regra: se fizeres o alvo em TODAS as séries, na próxima vez o alvo sobe. Ao chegar ao topo da faixa:
   em casa sobe-se de etapa (o alvo volta à base); no ginásio sobe a carga e o alvo volta à base. */
const progOf = id => S.prog[id] || {};
const isGymEx = id => EX[id].place === 'gym';
const loadInc = id => { const e = EX[id]; if (['bbsquat', 'deadlift', 'rdl', 'hipthrust', 'legpress'].includes(id)) return 5; return ['db', 'db1', 'db-front'].includes(e.hold) ? 2 : 2.5; };
function repTop(id, base, mode) {
  if (mode === 't') return base + Math.max(10, Math.round(base * .5 / 5) * 5);
  if (isGymEx(id)) return base + (base <= 6 ? 2 : base <= 10 ? 3 : 4);
  return base + Math.max(3, Math.round(base * .5));
}
const progTarget = (id, base) => base;
const STAGE_TXT = (id, st) => st === 1 ? 'Desce em 3 segundos em cada repetição' : st >= 2 ? (EX[id].harder || 'Versão mais difícil') : '';
/* sessões de core e mobilidade não levam aquecimento nem alongamento automáticos (são feitas a seguir ao treino ou em dias leves) */
/* que aquecimento usar: pela zona dos exercícios principais do treino */
function warmFor(w) {
  if (!w || w.cat === 'HIIT' || w.cat === 'Corpo inteiro') return WARMUPS.corpo;
  const g = w.items.map(i => EX[i[0]].group), legs = g.filter(x => ['Pernas', 'Glúteos'].includes(x)).length;
  const up = g.filter(x => ['Peito', 'Ombros', 'Tríceps', 'Costas', 'Bíceps', 'Braços'].includes(x)).length;
  return legs > up ? WARMUPS.pernas : up > legs ? WARMUPS.cima : WARMUPS.corpo;
}
const hk = h => h.id || [h.d, h.w, h.min, h.h ?? '', h.lv || h.lvl || ''].join('|');
const noExtras = w => w.cat === 'Core' || w.cat === 'Mobilidade' || w.id === 'tabata';
const loadStep = id => ['db', 'db-front'].includes(EX[id].hold) ? 1 : 2.5;
const kg = v => (Math.round(v * 10) / 10).toLocaleString(LOC);
function modeSwitch(compact) {
  return `<div class="mode ${compact ? 'compact' : ''}" role="tablist" aria-label="Onde vais treinar">
    <button role="tab" aria-selected="${!isGym()}" class="${isGym() ? '' : 'on'}" data-mode="casa">${ic('house')} Em casa</button>
    <button role="tab" aria-selected="${isGym()}" class="${isGym() ? 'on' : ''}" data-mode="gym">${ic('dumb')} Ginásio</button></div>`;
}

/* ===== Cálculos ===== */
const lvl = () => LEVELS.find(l => l.id === S.level) || LEVELS[1];
// repetições sempre em número par (19 → 20)
const evenR = n => typeof n === 'number' ? Math.max(2, n % 2 ? n + 1 : n) : n;
function scaled(item, L, home) {
  const [ex, mode, amt, side, sets, rest] = item;
  if (sets) {
    // em casa não há carga: o nível mexe nas séries e nas repetições; no ginásio só nas séries (a carga faz o resto)
    let a2 = amt;
    if (home && amt !== 'MÁX') { a2 = amt * L.k; a2 = mode === 't' ? Math.round(a2 / 5) * 5 : Math.round(a2); a2 = Math.max(mode === 't' ? 15 : 4, a2); }
    return { ex, mode, amt: a2, side, sets: Math.max(2, sets + L.dr), rest: rest ? Math.round(rest * L.rk / 5) * 5 : 0 };
  }
  if (amt === 'MÁX') return { ex, mode, amt, side };
  let v = amt * L.k;
  v = mode === 't' ? Math.round(v / 5) * 5 : Math.round(v);
  return { ex, mode, amt: Math.max(mode === 't' ? 15 : 5, v), side };
}
function plan(w, L = lvl()) {
  if (w.custom) L = { ...L, k: 1, dr: 0, rk: 1 };
  const rounds = Math.max(1, w.rounds + L.dr), rest = Math.round(w.rest * L.rk / 5) * 5, rr = Math.round(w.roundRest * L.rk / 5) * 5;
  const items = w.items.map(i => w.custom ? (i[4] ? { ex: i[0], mode: i[1], amt: i[2], side: i[3], sets: i[4], rest: i[5] || 0 } : { ex: i[0], mode: i[1], amt: i[2], side: i[3] }) : scaled(i, L, w.place !== 'gym'));
  const sw = (S.swaps || {})[w.id] || {};
  items.forEach(i => { const t = sw[i.ex]; if (t && EX[t.ex]) { i.orig = i.ex; i.ex = t.ex; if (t.m !== i.mode) { i.mode = t.m; i.amt = t.amt; } } });
  items.forEach(i => { if (i.mode === 'r') i.amt = evenR(i.amt); });
  items.forEach(i => {
    if (i.sets && !i.rest) i.rest = rest;
    if (i.sets && i.amt !== 'MÁX') { i.base = i.amt; i.amt = progTarget(i.ex, i.base, i.mode); i.top = repTop(i.ex, i.base, i.mode); i.st = 0; }
  });
  let sec = 0;
  if (w.mode === 'sets') {
    items.forEach(i => sec += i.sets * ((i.mode === 't' ? i.amt : (i.amt === 'MÁX' ? 10 : i.amt) * 3.5) * (i.side ? 2 : 1)) + (i.sets - 1) * i.rest);
    sec += rr * (items.length - 1);
  } else if (w.mode === 'tabata') {
    sec = items.length * (w.rounds * 20 + (w.rounds - 1) * w.rest) + rr * (items.length - 1);
  } else {
  items.forEach(i => sec += (i.mode === 't' ? i.amt : (i.amt === 'MÁX' ? 15 : i.amt) * 3.2) * (i.side ? 2 : 1));
  sec = sec * rounds + rest * (items.length - 1) * rounds + rr * (rounds - 1);
  }
  const extras = noExtras(w) ? 0 : (S.warm ? warmFor(w).items.reduce((s, x) => s + x[1], 0) : 0) + (S.cool ? COOLDOWN.reduce((s, x) => s + x[1], 0) : 0);
  const min = Math.round((sec + extras) / 60);
  const sets = items.reduce((s, i) => s + (i.sets || rounds), 0);
  const rs = items.filter(i => i.sets).map(i => i.rest), restTxt = rs.length && Math.min(...rs) !== Math.max(...rs) ? `${Math.min(...rs)}–${Math.max(...rs)} s` : `${rs.length ? rs[0] : rest} s`;
  const tabata = w.mode === 'tabata', R = tabata ? w.rounds : w.mode === 'sets' ? 1 : rounds;
  if (tabata) items.forEach(i => { i.amt = 20; i.tbx = w.rounds; });
  const meta = w.mode === 'sets' ? `${sets} séries` : tabata ? `${items.length} ${items.length === 1 ? 'bloco' : 'blocos'} de 8` : `${rounds} voltas`;
  return { rounds: R, rest: tabata ? w.rest : rest, rr, items, min, kcal: Math.round(min * w.rate), sets: tabata ? items.length * w.rounds : sets, gym: w.mode === 'sets', tabata, restTxt, meta };
}
/* "por perna" nas pernas e glúteos, "por lado" no resto (braços, core, mobilidade) */
const sideW = ex => ['Pernas', 'Glúteos'].includes(EX[ex].group) ? 'perna' : 'lado';
const amtTxt = i => i.tbx ? `${i.tbx} × 20 s` : i.sets ? `${i.sets} × ${i.amt === 'MÁX' ? 'máx.' : i.amt + (i.mode === 't' ? ' s' : '') + (i.side ? ' / ' + sideW(i.ex) : '')}${hasLoad(i.ex) && S.loads[i.ex] ? ` · ${kg(S.loads[i.ex])} kg` : ''}${i.st === 1 ? ' · descida lenta' : i.st >= 2 ? ' · versão difícil' : ''}` : i.mode === 't' ? `${i.amt} s${i.side ? ' / lado' : ''}` : (i.amt === 'MÁX' ? 'Máx. reps' : `${i.amt} reps${i.side ? ' / ' + sideW(i.ex) : ''}`);

/* dias de descanso e de mobilidade do plano não quebram a sequência (mas também não contam) */
function restOk(d) { const pd = myPlan()[d.getDay()]; const w = pd && pd.w ? WMAP[pd.w] : null; return !w || w.id === 'mobility' || w.cat === 'Mobilidade'; }
function streak() {
  if (!S.history.length) return 0;
  const days = new Set(S.history.map(h => h.d)), first = S.history.reduce((m, h) => h.d < m ? h.d : m, '9999');
  let n = 0; const d = new Date();
  if (!days.has(dkey(d))) d.setDate(d.getDate() - 1);
  while (dkey(d) >= first) {
    if (days.has(dkey(d))) n++; else if (!restOk(d)) break;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
function weekDays() { // segunda a domingo da semana atual
  const d = new Date(); const off = (d.getDay() + 6) % 7; d.setDate(d.getDate() - off);
  return Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() + i); return x; });
}

/* ===== Router ===== */
const ROUTES = ['inicio', 'treinos', 'plano', 'progresso', 'dicas', 'conta'];
let route = 'inicio', filterCat = 'Todos', libTab = 'treinos', medalsOpen = false, bmRange = 'w', bmSel = null;
// cada página guarda onde estavas (scroll) no próprio histórico; ao voltar atrás, regressas a esse ponto
let RESTORE_Y = null;
function go(r) { if (location.hash !== '#' + r) { try { history.replaceState({ ...(history.state || {}), y: window.scrollY }, ''); } catch (e) {} location.hash = r; } else render(true); }
window.addEventListener('hashchange', () => { planEdit = false; PDRAFT = null; const st = history.state; RESTORE_Y = st && typeof st.y === 'number' ? st.y : null; render(true); });

function render(anim) {
  syncCustom();
  const h = (location.hash || '').slice(1);
  const prev = route;
  route = ROUTES.includes(h) ? h : 'inicio';
  const main = $('#main');
  const y = window.scrollY;
  main.innerHTML = VIEWS[route]();
  main.querySelectorAll('[data-fig]').forEach(n => makeFigure(n, n.dataset.fig, { phase: +n.dataset.phase || 0 }));
  document.querySelectorAll('.nav [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === (route === 'conta' ? 'progresso' : route)));
  moveNavInd();
  if (anim) {
    animateIn(main);
    if (prev !== route) { const ry = RESTORE_Y; window.scrollTo(0, ry || 0); if (ry) requestAnimationFrame(() => window.scrollTo(0, ry)); }
    RESTORE_Y = null;
  } else window.scrollTo(0, y);
  if (route === 'dicas') calc();
  setupSegs();
}
/* trocar casa/ginásio, separadores e filtros sem a página inteira voltar a entrar:
   o que está acima do menu fica parado, só o conteúdo de baixo aparece suavemente */
function softRender(sel) {
  const main = $('#main'), sx = (main.querySelector('.chipbar') || {}).scrollLeft || 0;
  render(false);
  const cb = main.querySelector('.chipbar'); if (cb && sel === '.chipbar') cb.scrollLeft = sx;
  if (RM) return;
  const anchor = main.querySelector(sel); if (!anchor) return;
  let host = anchor; while (host.parentElement && host.parentElement !== main) host = host.parentElement;
  let after = false, k = 0;
  [...main.children].forEach(c => {
    if (c === host) { after = true; return; }
    if (!after) return;
    c.style.setProperty('--k', Math.min(k++, 6)); c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap');
  });
  const tools = host.querySelector('.chipwrap'); if (tools && sel !== '.chipbar') { tools.classList.remove('swap'); void tools.offsetWidth; tools.classList.add('swap'); }
}
/* ===== Logo purpose (o “o” é um anel de progresso) ===== */
function logo(mode = '') {
  return `<span class="logo ${mode}" role="img" aria-label="purpose"><span aria-hidden="true">purp</span><span class="logo-o" aria-hidden="true"><svg viewBox="0 0 100 100"><circle class="lo-t" cx="50" cy="50" r="39"></circle><circle class="lo-a" cx="50" cy="50" r="39" pathLength="100" transform="rotate(-90 50 50)"></circle></svg></span><span aria-hidden="true">se</span></span>`;
}
/* ===== Animações ===== */
const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function animateIn(root) {
  if (RM) return;
  [...root.children].forEach((c, i) => { c.style.setProperty('--i', Math.min(i, 10)); c.classList.remove('rise'); void c.offsetWidth; c.classList.add('rise'); });
  root.querySelectorAll('.grid,.hscroll,.list,.zones,.ach-grid,.tips,.stats,.chipbar,.calc-out,.dots,.facts').forEach(g =>
    [...g.children].forEach((c, j) => { c.style.setProperty('--j', Math.min(j, 14)); c.classList.add('pop-in'); }));
  root.querySelectorAll('.heat span').forEach((c, j) => c.style.setProperty('--j', j));
  root.querySelectorAll('.heat').forEach(hh => hh.classList.add('heat-in'));
  countUp(root);
}
function countUp(root) {
  root.querySelectorAll('[data-count]').forEach(n => {
    const end = +n.dataset.count; if (!end || RM) return;
    const t0 = performance.now(), dur = 900;
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      n.textContent = Math.round(end * e).toLocaleString(LOC); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function moveNavInd() {
  const ind = $('.nav-ind'), on = $('.nav [data-go].on'); if (!ind) return;
  if (!on) { ind.style.opacity = 0; return; }
  ind.style.opacity = 1; ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`;
  on.classList.remove('bounce'); void on.offsetWidth; on.classList.add('bounce');
}
window.addEventListener('resize', moveNavInd);
/* menus de opções (casa/ginásio, separadores, filtros, níveis): o realce desliza como na barra principal */
const SEG_SEL = '.mode,.seg,.utabs';
const segMem = {};
function setupSegs() {
  const count = {};
  document.querySelectorAll(SEG_SEL).forEach(g => {
    const scope = (g.closest('[id]') || {}).id || 'doc';
    const base = scope + '|' + route + '|' + g.className.split(' ')[0];
    count[base] = (count[base] || 0) + 1;
    const key = base + '|' + count[base];
    const on = g.querySelector(':scope > button.on');
    let ind = g.querySelector(':scope > .sg-ind');
    if (!ind) { ind = document.createElement('span'); ind.className = 'sg-ind'; ind.setAttribute('aria-hidden', 'true'); g.prepend(ind); g.classList.add('sg'); }
    if (!on || !on.offsetWidth) { ind.style.opacity = 0; return; }
    const line = g.classList.contains('utabs');
    const pos = { x: on.offsetLeft, w: on.offsetWidth, y: line ? on.offsetTop + on.offsetHeight - 2 : on.offsetTop, h: line ? 3 : on.offsetHeight };
    const place = p => { ind.style.width = p.w + 'px'; ind.style.height = p.h + 'px'; ind.style.transform = `translate(${p.x}px,${p.y}px)`; };
    ind.style.opacity = 1;
    if (!line) ind.style.borderRadius = getComputedStyle(on).borderRadius;
    const prev = segMem[key];
    const tgt = [pos.x, pos.y, pos.w, pos.h].join(',');
    if (ind.dataset.t === tgt) { segMem[key] = pos; return; }
    ind.dataset.t = tgt;
    if (prev && !RM && (prev.x !== pos.x || prev.y !== pos.y || prev.w !== pos.w)) {
      ind.classList.add('still'); place(prev); void ind.offsetWidth; ind.classList.remove('still'); place(pos);
      const ic = on.querySelector('.ic'); if (ic) { on.classList.remove('bounce'); void on.offsetWidth; on.classList.add('bounce'); }
    } else { ind.classList.add('still'); place(pos); void ind.offsetWidth; ind.classList.remove('still'); }
    segMem[key] = pos;
  });
}
document.addEventListener('click', e => { if (e.target.closest && e.target.closest(SEG_SEL)) setTimeout(setupSegs, 0); });
window.addEventListener('resize', () => { clearTimeout(setupSegs.t); setupSegs.t = setTimeout(setupSegs, 120); });
function animClose(el, cls, done) {
  if (RM) return done();
  el.classList.add(cls); setTimeout(() => { el.classList.remove(cls); done(); }, 220);
}
function confetti(o = {}) {
  if (RM) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const dpr = window.devicePixelRatio || 1, W = c.width = innerWidth * dpr, H = c.height = innerHeight * dpr, x = c.getContext('2d');
  const cols = o.cols || ['#d6f53d', '#f1f4e8', '#a8c92a', '#ffffff', '#eaff8a'];
  const ox = (o.x != null ? o.x : innerWidth / 2) * dpr, oy = (o.y != null ? o.y : innerHeight * .35) * dpr;
  const P = Array.from({ length: 140 }, () => ({ x: ox + (Math.random() - .5) * 60 * dpr, y: oy, vx: (Math.random() - .5) * 18 * dpr, vy: (-Math.random() * 16 - 6) * dpr,
    r: (4 + Math.random() * 5) * dpr, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[Math.floor(Math.random() * cols.length)] }));
  const t0 = performance.now();
  (function f(now) {
    x.clearRect(0, 0, W, H);
    for (const p of P) { p.vy += .45 * dpr; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }
    if (now - t0 < 3200) requestAnimationFrame(f); else c.remove();
  })(t0);
}

/* ===== Componentes ===== */
function wCard(w, i = 0, big = false) {
  const p = plan(w);
  return `<button class="wcard ${big ? 'big' : ''}" data-open="${w.id}">
    <div class="wfig" data-fig="${w.items[0][0]}" data-phase="${i * .37}"></div>
    <div class="wmeta"><span class="tag">${esc(w.cat)}</span><b>${esc(w.name)}</b><small>${fmtMin(p.min)} · ${w.items.length} ${w.items.length === 1 ? 'exercício' : 'exercícios'}</small></div>
  </button>`;
}
function exRow(id, sub, i = 0) {
  const e = EX[id];
  return `<button class="exrow" data-ex="${id}"><div class="exfig" data-fig="${id}" data-phase="${i * .29}"></div>
    <div><b>${esc(e.name)}</b><small>${esc(sub || e.muscles)}</small></div>${ic('next', 'chev')}</button>`;
}
function ring(v, max, size = 84) {
  const r = size / 2 - 7, c = 2 * Math.PI * r, f = Math.min(1, v / max);
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/>
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" style="--c:${c}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}

const ZONE_FIG = { 'Corpo inteiro': 'burpee', 'Parte de cima': 'pushup', 'Pernas': 'squat', 'Core': 'climbers', 'HIIT': 'jacks', 'Mobilidade': 'dog' };
/* ===== Definições ===== */
function remindBlock() {
  const r = S.remind || { on: false, time: '18:00' }, st = typeof pushStatus === 'function' ? pushStatus() : 'site';
  const note = {
    site: 'Os lembretes funcionam na app em <b>skies333.github.io/purpose</b>.',
    install: 'No iPhone, primeiro adiciona a purpose ao ecrã principal (Safari › Partilhar › Adicionar ao ecrã principal) e abre-a pelo ícone. Depois ativa aqui.',
    unsupported: 'Este navegador não suporta notificações. Experimenta o Chrome, o Edge ou a app no ecrã principal do iPhone.',
    denied: 'As notificações estão bloqueadas para a purpose. Ativa-as nas definições do aparelho (no iPhone: Definições › Notificações › purpose) e volta aqui.'
  }[st];
  if (note) return `<div class="card remind off"><div class="rm-h">${ic('bell')}<div><b>Lembrete de treino</b><small>${note}</small></div></div></div>`;
  return `<div class="card remind ${r.on ? 'on' : ''}" id="remind">
    <label class="tg plain"><input type="checkbox" id="tg-remind" ${r.on ? 'checked' : ''}><span class="sw"></span><div><b>Lembrete de treino</b><small>Nos dias com treino no teu plano, se ainda não treinaste.</small></div></label>
    ${r.on ? `<div class="rm-row"><label for="remind-time">Hora do lembrete</label><input type="time" id="remind-time" value="${r.time || '18:00'}"></div>` : ''}
    <p class="rm-msg" id="remind-msg">${r.on ? 'Ativo neste aparelho.' : ''}</p>
    ${r.on ? '<button class="btn ghost sm" data-ptest>Enviar notificação de teste</button>' : ''}
  </div>`;
}
function setStatus(id, txt) { const n = document.getElementById(id); if (n) n.textContent = txt; }
function refreshSettingsStatus() {
  setStatus('acc-rem-st', S.remind && S.remind.on ? `Ligado · ${S.remind.time || '18:00'}` : 'Desligado');
  setStatus('acc-voz-st', !S.sound && !S.voice ? 'Tudo desligado' : S.voice ? (coachSelected() ? 'Coach A' : 'Voz ligada') : 'Só sons');
  setStatus('acc-tr-st', [S.warm ? 'Aquecimento' : '', S.cool ? 'Alongamento' : ''].filter(Boolean).join(' + ') || 'Sem extras');
}
function redrawRemind(msg, ok) { refreshSettingsStatus(); const el = $('#remind'); if (!el) return; el.outerHTML = remindBlock(); const m = $('#remind-msg'); if (m && msg) { m.textContent = msg; m.className = 'rm-msg ' + (ok ? 'ok' : 'err'); } }
function openSettings() {
  const tg = (id, on, t, s) => `<label class="tg"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span class="sw"></span><div><b>${t}</b><small>${s}</small></div></label>`;
  const m = $('#modal');
  const rs = S.remind && S.remind.on ? `Ligado · ${S.remind.time || '18:00'}` : 'Desligado';
  const vs = !S.sound && !S.voice ? 'Tudo desligado' : S.voice ? (coachSelected() ? 'Coach A' : 'Voz ligada') : 'Só sons';
  const ts = [S.warm ? 'Aquecimento' : '', S.cool ? 'Alongamento' : ''].filter(Boolean).join(' + ') || 'Sem extras';
  const acc = (id, icon, title, status, body, open) => `<details class="acc" id="${id}" ${open ? 'open' : ''}><summary><span class="acc-ic">${ic(icon)}</span><span class="acc-t"><b>${title}</b><small id="${id}-st">${status}</small></span><span class="acc-ch">${ic('down')}</span></summary><div class="acc-body">${body}</div></details>`;
  m.innerHTML = `<div class="modal-in settings" role="dialog" aria-modal="true" aria-labelledby="st-t">
    <button class="icon-btn mclose" data-mclose aria-label="Fechar">${ic('x')}</button>
    <h2 id="st-t">Definições</h2>
    <div class="acc-list">
    ${acc('acc-rem', 'bell', 'Lembretes', rs, remindBlock())}
    ${acc('acc-voz', 'sound', 'Som e voz', vs, `<div class="toggles">
      ${tg('tg-sound', S.sound, 'Sons', 'Contagem 3-2-1 e som de fim de exercício')}
      ${tg('tg-voice', S.voice, 'Voz do treinador', 'Anuncia exercícios, descansos e recordes')}
    </div>
    <details class="acc sub"><summary><span class="acc-t"><b>Escolher a voz</b><small><span id="voice-title">${voiceSummary()}</span></small></span><span class="acc-ch">${ic('down')}</span></summary><div class="acc-body">${voiceCard()}</div></details>`)}
    ${acc('acc-tr', 'layers', 'Treino', ts, `<div class="toggles">
      ${tg('tg-warm', S.warm, 'Aquecimento automático', '2–3 min antes de cada treino, conforme a zona')}
      ${tg('tg-cool', S.cool, 'Alongamento final', '2 min no fim de cada treino')}
    </div>`)}
    ${acc('acc-lang', 'globe', 'Idioma', EN ? 'English' : 'Português', `<div class="seg lang-seg" role="radiogroup" aria-label="Idioma">${[['pt', 'Português'], ['en', 'English']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${LANG === k}" class="${LANG === k ? 'on' : ''}" data-lang="${k}">${l}</button>`).join('')}</div>`)}
    </div>
  </div>`;
  m.hidden = false; document.body.classList.add('mlock');
}
/* ===== Editar plano ===== */
let planEdit = false, PDRAFT = null;
function startPlanEdit() { const mp = myPlan(); PDRAFT = PLAN_ORDER.map(d => ({ w: mp[d].w || null, extra: mp[d].extra || null })); planEdit = true; render(true); }
function planEditor() {
  return `<div class="pe-head"><div><h3>Editar plano</h3><p class="muted small">Arrasta pelo ${'<span class="pe-gi">' + ic('grip') + '</span>'} para mudar o dia. Toca no treino para o trocar.</p></div></div>
  <div class="pe-list" id="pe-list">${PDRAFT.map((it, i) => { const d = PLAN_ORDER[i], w = it.w ? WMAP[it.w] : null, x = it.extra ? WMAP[it.extra] : null;
    return `<div class="pe-row" data-i="${i}">
      <span class="pday"><b>${DAYS[d].slice(0, 3)}</b></span>
      <div class="pe-card ${w ? '' : 'rest'}">
        <button class="pe-grip" data-grip="${i}" aria-label="Arrastar ${w ? esc(w.name) : 'descanso'}">${ic('grip')}</button>
        <button class="pe-pick" data-pick="${i}"><span class="eyebrow">${w ? esc(w.cat) : 'Descanso'}</span><b>${w ? esc(w.name) : 'Dia de descanso'}</b>${x ? `<small>+ ${esc(x.name)}</small>` : ''}<span class="pe-change">Trocar ›</span></button>
        <span class="pe-arrows"><button data-pmove="${i}:-1" aria-label="Subir" ${i === 0 ? 'disabled' : ''}>${ic('up')}</button><button data-pmove="${i}:1" aria-label="Descer" ${i === 6 ? 'disabled' : ''}>${ic('down')}</button></span>
      </div></div>`; }).join('')}</div>
  <div class="pe-actions"><button class="btn ghost" data-pcancel>Cancelar</button><button class="btn lime" data-psave>${ic('check')} Guardar plano</button></div>
  ${S.plans && S.plans[S.mode] ? '<button class="link danger pe-reset" data-preset>Repor o plano original</button>' : ''}`;
}
function planPicker(i) {
  const cur = PDRAFT[i], m = $('#modal'), list = myWorkouts().concat(isGym() ? [WMAP.mobility] : []);
  m.innerHTML = `<div class="modal-in" role="dialog" aria-modal="true" aria-label="Escolher treino">
    <button class="icon-btn mclose" data-mclose aria-label="Fechar">${ic('x')}</button>
    <h2>${DAYS[PLAN_ORDER[i]]}</h2><p class="muted">Escolhe o treino deste dia.</p>
    <div class="pk-list">${list.map(w => { const p = plan(w); return `<button class="pk ${cur.w === w.id ? 'on' : ''}" data-pset="${i}:${w.id}"><span class="pk-fig" data-fig="${w.items[0][0]}"></span><span class="pk-t"><b>${esc(w.name)}</b><small>${esc(w.cat)} · ${fmtMin(p.min)}</small></span>${cur.w === w.id ? ic('check') : ''}</button>`; }).join('')}
      <button class="pk ${!cur.w ? 'on' : ''}" data-pset="${i}:"><span class="pk-fig pk-rest">${ic('moon')}</span><span class="pk-t"><b>Dia de descanso</b><small>Sem treino marcado</small></span>${!cur.w ? ic('check') : ''}</button>
    </div>
    ${cur.extra ? `<button class="link danger" data-pnoextra="${i}">Tirar o treino extra (${esc(WMAP[cur.extra].name)})</button>` : ''}
  </div>`;
  m.hidden = false; document.body.classList.add('mlock'); m.querySelectorAll('[data-fig]').forEach(n => makeFigure(n, n.dataset.fig, { still: true, frame: 0 }));
}
function movePlan(from, to) {
  if (to < 0 || to > 6 || from === to) return;
  const it = PDRAFT.splice(from, 1)[0]; PDRAFT.splice(to, 0, it);
}
function redrawEditor() { const l = $('#main'); const y = window.scrollY; l.innerHTML = VIEWS.plano(); l.querySelectorAll('[data-fig]').forEach(n => makeFigure(n, n.dataset.fig)); window.scrollTo(0, y); }
// arrastar com o dedo ou o rato
document.addEventListener('pointerdown', ev => {
  const g = ev.target.closest('[data-grip]'); if (!g || !planEdit) return;
  ev.preventDefault();
  const rows = [...document.querySelectorAll('.pe-row')], from = +g.dataset.grip, row = rows[from], card = row.querySelector('.pe-card');
  const rects = rows.map(r => r.getBoundingClientRect()), step = rects.length > 1 ? rects[1].top - rects[0].top : rects[0].height;
  const y0 = ev.clientY; let to = from;
  card.classList.add('dragging'); document.body.classList.add('noselect');
  try { g.setPointerCapture(ev.pointerId); } catch (e) {}
  const move = e => {
    const dy = e.clientY - y0; card.style.transform = `translateY(${dy}px) scale(1.02)`;
    to = Math.max(0, Math.min(6, Math.round(from + dy / step)));
    rows.forEach((r, i) => { if (i === from) return; const c = r.querySelector('.pe-card'); let s = 0;
      if (from < to && i > from && i <= to) s = -step; if (from > to && i < from && i >= to) s = step;
      c.style.transform = s ? `translateY(${s}px)` : ''; });
  };
  const up = () => {
    g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up);
    document.body.classList.remove('noselect'); movePlan(from, to); redrawEditor();
    try { navigator.vibrate && navigator.vibrate(15); } catch (e) {}
  };
  g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
});
/* ===== Conta: avatar e estado ===== */
let PL_AIM = null, PL_SEX = null;
function avatar(sz, o) {
  const linked = typeof CL !== 'undefined' && CL.user && !CL.user.is_anonymous;
  return `<span class="avatar av-p ${linked ? 'linked' : ''}" style="width:${sz}px;height:${sz}px" aria-hidden="true">${avatarSvg(o).replace('viewBox="0 0 64 64"', 'viewBox="8 7 48 48"')}</span>`;
}
function accountLine() {
  if (typeof CL === 'undefined' || CL.unavailable) return 'Progresso guardado neste aparelho';
  if (CL.user && !CL.user.is_anonymous) return 'Ligada a ' + (CL.user.email || 'conta');
  return 'Ainda não ligada: o progresso só está neste aparelho';
}
/* ===== Medalhas & conquistas ===== */
function maxStreak() {
  const ds = [...new Set(S.history.map(h => h.d))].sort(); if (!ds.length) return 0;
  const set = new Set(ds); let best = 0, cur = 0;
  for (const t = new Date(ds[0] + 'T12:00'), end = ds[ds.length - 1]; dkey(t) <= end; t.setDate(t.getDate() + 1)) {
    if (set.has(dkey(t))) { cur++; best = Math.max(best, cur); } else if (!restOk(t)) cur = 0;
  }
  return best;
}
function perfectWeeks() {
  const wk = {};
  S.history.forEach(h => { const t = new Date(h.d + 'T12:00'); t.setDate(t.getDate() - (t.getDay() + 6) % 7); const k = dkey(t); (wk[k] = wk[k] || new Set()).add(h.d); });
  return Object.values(wk).filter(s => s.size >= S.goal).length;
}
const sumOf = (o, ids) => ids.reduce((s, k) => s + (o[k] || 0), 0);
function achievements() {
  const H = S.history, n = H.length, mins = H.reduce((s, h) => s + h.min, 0), ms = maxStreak();
  const R = S.totals.reps, T = S.totals.sec;
  const kinds = new Set(H.map(h => h.w));
  const A = [
    ['first', 'Primeiro passo', 'Termina o teu primeiro treino', 'star', n, 1],
    ['t10', 'Ritmo certo', 'Completa 10 treinos', 'check', n, 10],
    ['t50', 'Máquina', 'Completa 50 treinos', 'bolt', n, 50],
    ['t100', 'Centurião', 'Completa 100 treinos', 'trophy', n, 100],
    ['s3', 'Aquecer motores', '3 dias seguidos a treinar', 'fire', ms, 3],
    ['s7', 'Semana de ferro', '7 dias seguidos a treinar', 'fire', ms, 7],
    ['s30', 'Imparável', '30 dias seguidos a treinar', 'fire', ms, 30],
    ['wk', 'Semana perfeita', 'Cumpre o teu objetivo semanal', 'shield', perfectWeeks(), 1],
    ['wk4', 'Mês perfeito', 'Cumpre o objetivo semanal 4 vezes', 'shield', perfectWeeks(), 4],
    ['push1k', 'Mil flexões', '1000 flexões no total (todas as variantes)', 'bolt', sumOf(R, PUSH_EX), 1000],
    ['leg1k', 'Pernas de aço', '1000 reps de agachamentos e afundos', 'leg', sumOf(R, LEG_EX), 1000],
    ['legday', 'Nunca falho pernas', '10 treinos de pernas', 'leg', H.filter(h => WMAP[h.w] && WMAP[h.w].cat === 'Pernas').length, 10],
    ['plank', 'Core de pedra', '10 minutos de prancha no total', 'shield', Math.floor((T.plank || 0) / 60), 10],
    ['brutal', 'Modo Brutal', 'Termina um treino no nível Brutal', 'bolt', H.filter(h => h.lv === 'br').length, 1],
    ['all', 'Explorador', `Experimenta os ${WORKOUTS.filter(w => w.place === 'casa' && !w.custom).length} treinos em casa`, 'compass', [...kinds].filter(k => WMAP[k] && WMAP[k].place === 'casa').length, WORKOUTS.filter(w => w.place === 'casa').length],
    ['hours', '10 horas', 'Acumula 10 horas de treino', 'clock', Math.floor(mins / 60), 10],
    ['early', 'Madrugador', 'Treina antes das 8h', 'sun', H.filter(h => h.h !== undefined && h.h < 8).length, 1],
    ['gym1', S.sex === 'f' ? 'Bem-vinda ao ginásio' : 'Bem-vindo ao ginásio', 'Termina o primeiro treino no ginásio', 'dumb', H.filter(h => WMAP[h.w] && WMAP[h.w].place === 'gym').length, 1],
    ['gym25', 'Rato de ginásio', '25 treinos no ginásio', 'dumb', H.filter(h => WMAP[h.w] && WMAP[h.w].place === 'gym').length, 25],
    ['pr1', 'Recorde pessoal', 'Bate o teu recorde de carga num exercício', 'trophy', S.prs || 0, 1],
    ['pr10', 'Mais forte a cada semana', 'Bate 10 recordes de carga', 'trophy', S.prs || 0, 10],
    ['night', 'Coruja', 'Treina depois das 22h', 'moon', H.filter(h => h.h !== undefined && h.h >= 22).length, 1],
  ];
  return A.map(([id, name, desc, icn, cur, goal]) => ({ id, name, desc, ic: icn, cur: Math.min(cur, goal), goal, done: cur >= goal }));
}
function medal(a, sm) {
  return `<div class="medal ${a.done ? 'on' : ''} ${sm ? 'sm' : ''}"><svg viewBox="0 0 64 64" aria-hidden="true"><path class="m-hex" d="M32 3l25 14.5v29L32 61 7 46.5v-29z"/></svg>${ic(a.done ? a.ic : 'lock')}</div>`;
}

/* ===== Vistas ===== */
const VIEWS = {
  inicio() {
    const d = new Date(), hr = d.getHours();
    const hi = hr < 6 ? 'Boa noite' : hr < 13 ? 'Bom dia' : hr < 20 ? 'Boa tarde' : 'Boa noite';
    const pd = planDay(d.getDay()), w = WMAP[pd.w], p = plan(w), fx = pd.extra && WMAP[pd.extra], fa = fx ? `data-fin="${fx.id}"` : '';
    const done = S.history.some(h => h.d === today());
    const wk = weekDays(), set = new Set(S.history.map(h => h.d)), nWeek = wk.filter(x => set.has(dkey(x))).length;
    return `
    <div class="brandbar">${logo('loop')}<div class="bb-r bb-me"><button class="bb-acc" data-go="conta" aria-label="${Lg('Conta', 'Account')}">${avatar(46)}</button><button class="streak bb-fire ${streak() ? 'hot' : ''}" data-tostreak aria-label="Sequência: ${streak()} dias seguidos. Ver no progresso">${ic('fire')}<b data-count="${streak()}">${streak()}</b></button></div></div>
    <header class="top home"><div><h1>${hi}${S.name ? ', ' + esc(S.name) : ''}!</h1><p class="muted">Treina com propósito. Hoje é ${DAYS[d.getDay()].toLowerCase()}.</p></div></header>
    ${wrapBanner()}
    ${modeSwitch()}

    <section class="today" data-card data-open="${w.id}" ${fa} role="button" tabindex="0" aria-label="Ver detalhes de ${esc(w.name)}">
      <div class="today-fig" data-fig="${w.items[0][0]}"></div>
      <div class="today-txt">
        <span class="eyebrow shim">Treino de hoje · ${esc(pd.focus)}</span>
        <h2>${esc(w.name)}</h2>
        <div class="chips"><span>${ic('clock')} ${fmtMin(p.min + (fx ? plan(fx).min : 0))}</span><span>${ic('fire')} ~${p.kcal} kcal</span><span>${ic('layers')} ${p.meta}</span></div>
        ${done ? `<p class="done-note">${ic('check')} Já treinaste hoje. Boa!</p>` : ''}
        ${fx ? `<p class="p-fin">${ic(fx.cat === 'Core' ? 'layers' : 'fire')} Com ${esc(fx.name)} no fim</p>` : ''}
        <div class="row-btns"><button class="btn lime" data-start="${w.id}" ${fa}>${ic('play')} Começar</button></div>
      </div>
    </section>

    <section class="card week">
      <div class="week-l">${ring(nWeek, S.goal)}<div class="ring-n"><b data-count="${nWeek}">${nWeek}</b>/${S.goal}</div></div>
      <div class="week-r"><h3>Esta semana</h3><p class="muted">${nWeek >= S.goal ? 'Objetivo cumprido. Recupera bem.' : `Faltam ${S.goal - nWeek} treino${S.goal - nWeek > 1 ? 's' : ''} para o objetivo.`}</p>
</div>
      <div class="wdays">${wk.map((x, i) => { const k = dkey(x), on = set.has(k), now = k === today(); return `<div class="${on ? 'on' : ''}${now ? ' now' : ''}${k > today() ? ' fut' : ''}" style="--i:${i}"><i>${on ? ic('check') : ''}</i><small>${DAY3()[x.getDay()]}</small></div>`; }).join('')}</div>
    </section>

    ${(() => { const A = achievements(), got = A.filter(x => x.done), nextA = A.filter(x => !x.done).sort((x, y) => y.cur / y.goal - x.cur / x.goal)[0];
      return `<button class="card achcard" data-tomedals><div class="ach-medals">${(got.length ? got.slice(-3) : A.slice(0, 3)).map(x => medal(x, 1)).join('')}</div>
        <div class="ach-txt"><b>Conquistas ${got.length}/${A.length}</b>${nextA ? `<small>Próxima: ${esc(nextA.name)} · ${nextA.cur}/${nextA.goal}</small><div class="mini-bar"><i style="width:${nextA.cur / nextA.goal * 100}%"></i></div>` : '<small>Desbloqueaste todas. Lenda!</small>'}</div>${ic('next', 'chev')}</button>`; })()}

    <div class="sec-h"><h3>Escolhe a zona</h3><button class="link" data-go="treinos">Ver tudo</button></div>
    <div class="zones">${myCats().slice(1).map((c, i) => { const n = myWorkouts().filter(w => w.cat === c).length;
      return `<button class="zone" data-cat="${c}"><div class="zfig" data-fig="${(isGym() ? ZONE_FIG_GYM : ZONE_FIG)[c]}" data-phase="${i * .41}"></div><div class="ztxt"><b>${esc(c)}</b><small>${n} treino${n > 1 ? 's' : ''}</small></div><span class="zgo">${ic('next')}</span></button>`; }).join('')}</div>

    <div class="sec-h"><h3>Treinos populares</h3></div>
    <div class="hscroll">${(isGym() ? ['gpush', 'gpull', 'glegs', 'gfull', 'gupperA'] : ['push', 'pull', 'legs', 'fullA', 'hiit']).map((id, i) => wCard(WMAP[id], i)).join('')}</div>

    <button class="card tipcard" data-go="dicas"><div><span class="eyebrow">Ganhar massa</span><h3>Calcula a tua proteína diária</h3><p class="muted">Sem comida suficiente não há músculo. Vê quanto precisas.</p></div>${ic('next', 'chev')}</button>`;
  },

  treinos() {
    if (!myCats().includes(filterCat)) filterCat = 'Todos';
    const list = myWorkouts().filter(w => !w.custom && (filterCat === 'Todos' || w.cat === filterCat)), mine = myWorkouts().filter(w => w.custom);
    const exIds = Object.keys(EX).filter(k => isGym() ? EX[k].place === 'gym' : !EX[k].place);
    const GO = ['Peito', 'Ombros', 'Tríceps', 'Costas', 'Bíceps', 'Braços', 'Pernas', 'Glúteos', 'Core', 'Cardio', 'Mobilidade'];
    const groups = [...new Set(exIds.map(k => EX[k].group))].sort((x, y) => (GO.indexOf(x) + 99) % 99 - (GO.indexOf(y) + 99) % 99);
    return `
    <header class="top"><div><h1>Explorar</h1><p class="muted">${isGym() ? 'Barras, halteres e máquinas' : 'Zero equipamento, só o teu corpo'}</p></div></header>
    ${modeSwitch()}
    <div class="ex-tools">
      <div class="utabs" role="tablist">
        <button role="tab" aria-selected="${libTab === 'treinos'}" class="${libTab === 'treinos' ? 'on' : ''}" data-tab="treinos">Treinos <i>${myWorkouts().filter(w => !w.custom).length + mine.length}</i></button>
        <button role="tab" aria-selected="${libTab === 'ex'}" class="${libTab === 'ex' ? 'on' : ''}" data-tab="ex">Exercícios <i>${exIds.length}</i></button>
      </div>
      ${libTab === 'treinos' ? `<div class="chipwrap"><div class="chipbar">${myCats().map(c => { const n = c === 'Todos' ? myWorkouts().filter(w => !w.custom).length : myWorkouts().filter(w => w.cat === c).length;
        return `<button class="chip ${c === filterCat ? 'on' : ''}" data-filter="${c}">${esc(c)}<i>${n}</i></button>`; }).join('')}</div></div>` : ''}
    </div>
    ${libTab === 'treinos' ? `
      <div class="sec-h"><h3>Os meus treinos</h3>${mine.length ? `<span class="muted small">${mine.length}</span>` : ''}</div>
      ${mine.length ? `<div class="grid mine">${mine.map((w, i) => wCard(w, i)).join('')}</div>` : ''}
      <button class="cb-new" data-cbnew><span class="cb-plus">${ic('plus')}</span><span class="cb-txt"><b>Criar treino</b><small>Escolhe os exercícios, as reps e o formato</small></span>${ic('next')}</button>
      <div class="sec-h"><h3>${filterCat === 'Todos' ? 'Treinos da app' : esc(filterCat)}</h3></div>
      <div class="grid">${list.map((w, i) => wCard(w, i)).join('')}</div>`
    : groups.map(g => `<div class="sec-h"><h3>${esc(g)}</h3></div><div class="list">${exIds.filter(k => EX[k].group === g).map((k, i) => exRow(k, null, i)).join('')}</div>`).join('')}`;
  },

  plano() {
    const td = new Date().getDay();
    const order = [1, 2, 3, 4, 5, 6, 0];
    /* semana atual (segunda a domingo): o que já foi feito; recomeça sozinho todas as segundas */
    const mon = new Date(); mon.setHours(12, 0, 0, 0); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
    const wkDate = d => { const t = new Date(mon); t.setDate(mon.getDate() + order.indexOf(d)); return dkey(t); };
    /* cada treino feito conta para um dia do plano. Se faltaste a um dia e o fizeste depois (ex.: o de segunda na terça),
       esse dia aparece feito ("Feito na terça"). A sequência não muda: só conta o dia em que treinaste de facto. */
    const P = myPlan(), wk = S.history.filter(h => h.d >= wkDate(1) && h.d <= wkDate(0)), used = new Set(), done = {};
    const take = (d, h, late) => { used.add(h); done[d] = { h, late }; };
    const free = h => !used.has(h);
    const matches = (d, h) => P[d].w && (h.w === P[d].w || h.w === P[d].extra);
    order.forEach(d => { const h = wk.find(h => free(h) && h.d === wkDate(d) && h.w === P[d].w); if (h) take(d, h, false); });
    order.forEach(d => { if (done[d] || !P[d].w || wkDate(d) >= today()) return; const h = wk.find(h => free(h) && h.d > wkDate(d) && h.w === P[d].w); if (h) take(d, h, true); });
    order.forEach(d => { if (done[d]) return; const h = wk.find(h => free(h) && h.d === wkDate(d) && !matches(order.find(x => wkDate(x) === h.d), h)); if (h) take(d, h, false); });
    order.forEach(d => { if (done[d] || !P[d].w || wkDate(d) >= today()) return; const h = wk.find(h => free(h) && h.d > wkDate(d) && WMAP[h.w] && !noExtras(WMAP[h.w])); if (h) take(d, h, true); });
    order.forEach(d => { if (done[d]) return; const h = wk.find(h => h.d === wkDate(d)); if (h) done[d] = { h, late: false }; });
    const doneOn = d => done[d] ? [done[d].h] : [];
    const planned = order.filter(d => { const w = WMAP[myPlan()[d].w]; return w && w.id !== 'mobility' && w.cat !== 'Mobilidade'; }).length;
    const doneDays = order.filter(d => doneOn(d).length).length;
    const doneTag = d => { const x = done[d]; if (!x) return ''; const w = WMAP[x.h.w];
      const when = x.late ? ` ${['no domingo', 'na segunda', 'na terça', 'na quarta', 'na quinta', 'na sexta', 'no sábado'][new Date(x.h.d + 'T12:00').getDay()]}` : '';
      return `<span class="p-done${x.late ? ' late' : ''}">${ic('check')} Feito${when}${w && w.id !== (P[d].w || 'mobility') ? ' · ' + esc(w.name) : ''}</span>`; };
    return `
    <header class="top"><div><h1>Plano semanal</h1><p class="muted">${isGym() ? 'Plano de ginásio para ganhar massa e definir, ajustado a quantas vezes treinas.' : 'Plano em casa para ganhar massa e definir, ajustado a quantas vezes treinas.'}</p></div></header>
    ${modeSwitch()}
    ${planEdit ? '' : `<section class="card freq"><div class="sec-h in"><h3>Quantas vezes por semana?</h3></div>
      <div class="seg freq-seg" role="radiogroup" aria-label="Treinos por semana">${[2, 3, 4, 5, 6].map(n => `<button type="button" role="radio" aria-checked="${planFreq() === n}" class="${planFreq() === n ? 'on' : ''}" data-freq="${n}">${n}×</button>`).join('')}</div>
      <p class="muted small">${S.plans && S.plans[S.mode] ? 'Estás a usar um plano personalizado. Escolhe um número para voltar a um plano sugerido.' : (isGym() ? PLAN_WHY_GYM : PLAN_WHY)[Math.min(7, S.goal || 4)]}</p></section>`}
    ${planEdit ? planEditor() : `<div class="sec-h"><h3>A tua semana</h3><button class="btn ghost sm edit-plan" data-planedit>${ic('edit')} Editar plano</button></div>
    ${S.plans && S.plans[S.mode] ? '<p class="muted small plan-custom">Plano personalizado por ti.</p>' : ''}
    <div class="list plan">${order.map(d => {
      const pd = myPlan()[d], dn = doneOn(d).length ? 'done' : '';
      if (!pd.w) return `<div class="plan-row rest ${dn} ${d === td ? 'now' : ''}" data-card data-open="mobility" role="button" tabindex="0"><span class="pday"><b>${DAYS[d].slice(0, 3)}</b>${d === td ? '<i>Hoje</i>' : ''}</span><span class="pinfo"><span class="eyebrow">Descanso</span><b>Dia de descanso</b><small>Recupera. Se quiseres, faz a Mobilidade.</small>${doneTag(d)}</span><button class="round-btn ghost-rb" data-open="mobility" aria-label="Ver mobilidade">${ic('next')}</button></div>`;
      const w = WMAP[pd.w], p = plan(w), x = pd.extra ? WMAP[pd.extra] : null, xm = x ? plan(x).min : 0, fa = x ? `data-fin="${x.id}"` : '';
      return `<div class="plan-row ${dn} ${d === td ? 'now' : ''}">
        <button class="plan-open" data-open="${w.id}" ${fa} aria-label="Ver detalhes de ${esc(w.name)}">
          <span class="pday"><b>${DAYS[d].slice(0, 3)}</b>${d === td ? '<i>Hoje</i>' : ''}</span>
          <span class="pinfo"><span class="eyebrow">${esc(pd.focus)}</span><b>${esc(w.name)}</b><small>${fmtMin(p.min + xm)} · ${p.meta}</small>${x ? `<span class="p-fin">${ic(x.cat === 'Core' ? 'layers' : 'fire')} Com ${esc(x.name)} no fim</span>` : ''}${doneTag(d)}</span>
        </button>
        <button class="round-btn ghost-rb" data-open="${w.id}" ${fa} aria-label="Ver ${esc(w.name)}">${ic('next')}</button>
      </div>`;
    }).join('')}</div>`}
    <section class="card">
      <h3>Como progredir</h3>
      ${isGym() ? `<ol class="steps">
        <li><b>Intensidade certa.</b> Acaba cada série com 1–2 reps de reserva. Nos compostos pesados (supino, agachamento, peso morto) fica sempre com boa técnica; no isolamento podes ir até à falha.</li>
        <li><b>Dupla progressão.</b> Quando fizeres as reps todas em todas as séries, sobe 2,5 kg na barra ou 1–2 kg nos halteres e volta a construir as reps. A app guarda a carga de cada exercício.</li>
        <li><b>Semana leve a cada 6–8.</b> Mesmos exercícios com metade das séries e um pouco menos de carga. As articulações recuperam e voltas mais forte.</li>
        <li><b>Níveis.</b> Intermédio tira uma série a cada exercício, Brutal junta uma e encurta os descansos.</li>
      </ol>
      <p class="muted small">Para crescer: 1,6–2 g de proteína por kg de peso por dia, um ligeiro excedente calórico e 7–9 h de sono. Para definir, ligeiro défice e a mesma proteína.</p>` : `<ol class="steps">
        <li><b>Séries perto da falha.</b> Sem pesos, cada série tem de acabar a 1–3 reps de não conseguires mais. Se fazes 20 com facilidade, o exercício já é fácil demais.</li>
        <li><b>Sobe de variante, não só de reps.</b> Quando passares as reps indicadas em todas as séries, usa a versão "mais difícil" do exercício (ver em cada um). Ex.: flexões → declinadas → arqueiro.</li>
        <li><b>Abranda a descida.</b> 3–4 s a descer e 1 s de pausa em baixo tornam qualquer exercício muito mais duro, sem material.</li>
        <li><b>Semana leve a cada 6–8.</b> Metade das séries, mesmos exercícios. Depois sobe um nível: Intermédio → Avançado → Brutal.</li>
      </ol>
      <p class="muted small">Para crescer: 1,6–2 g de proteína por kg de peso por dia, um ligeiro excedente calórico e 7–9 h de sono. Para definir, ligeiro défice e a mesma proteína.</p>`}
    </section>`;
  },

  progresso() {
    const H = S.history, mins = H.reduce((a, h) => a + h.min, 0), kc = H.reduce((a, h) => a + h.kcal, 0);
    const set = {}; H.forEach(h => set[h.d] = (set[h.d] || 0) + 1);
    // heatmap 10 semanas
    const end = new Date(); const start = new Date(end); start.setDate(end.getDate() - ((end.getDay() + 6) % 7) - 63);
    let cells = '';
    for (let i = 0; i < 70; i++) { const x = new Date(start); x.setDate(start.getDate() + i); const k = dkey(x); const fut = x > end;
      cells += `<span class="${set[k] ? 'on' : ''} ${fut ? 'fut' : ''}" title="${k}${set[k] ? ' · treinou' : ''}"></span>`; }
    const W = S.weights.slice(-20);
    return `
    <header class="top pr-top"><div><h1>Progresso</h1><p class="muted">Constância vence motivação.</p></div><button class="pr-acc" data-go="conta" aria-label="${Lg('Conta', 'Account')}">${avatar(44)}</button></header>
    ${progCard()}
    <div class="sec-h"><h3>${Lg('Mais sobre ti', 'More about you')}</h3></div>
    ${moreRows()}
`;
  },

  conta() {
    PL_AIM = null; PL_SEX = null;
    return `
    <button class="link back-link" data-go="progresso">${ic('back')} Progresso</button>
    <header class="top acc-top"><div><h1>Conta</h1><p class="muted">O teu perfil, a sincronização e o histórico de treinos.</p></div><button class="icon-btn gear" data-settings aria-label="Definições">${ic('gear')}</button></header>
    <section class="card profile">
      <div class="pf-h"><button class="pf-av" data-avedit aria-label="${Lg('Mudar o boneco', 'Change avatar')}">${avatar(72)}<i>${ic('edit')}</i></button><div><b class="pf-name">${S.name ? esc(S.name) : 'O teu perfil'}</b><small class="muted">${accountLine()}</small></div></div>
      <form class="pf-form" id="name-f">
        <label class="fld" for="name-in"><span>Primeiro nome</span><input id="name-in" type="text" maxlength="20" autocomplete="given-name" placeholder="Ex.: Dinis" value="${esc(S.name || '')}"></label>
        <div class="fld"><span>Género</span><div class="seg pf-sex" role="radiogroup">${[['m', 'Masculino'], ['f', 'Feminino'], ['x', 'Não dizer']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${(S.sex || 'x') === k}" class="${(S.sex || 'x') === k ? 'on' : ''}" data-sex="${k}">${l}</button>`).join('')}</div></div>
        <div class="fld-row">
          <label class="fld" for="pf-kg"><span>Peso atual (kg)</span><input id="pf-kg" type="number" step="0.1" min="30" max="200" inputmode="decimal" placeholder="72,5" value="${S.weights.length ? S.weights[S.weights.length - 1].kg : ''}"></label>
          <label class="fld" for="pf-cm"><span>Altura (cm)</span><input id="pf-cm" type="number" step="1" min="120" max="230" inputmode="numeric" placeholder="178" value="${S.height || ''}"></label>
        </div>
        <div class="fld"><span>Objetivo</span><div class="seg pf-goal" role="radiogroup">${[['massa','Ganhar massa'],['definir','Definir'],['manter','Manter']].map(([k, l]) => `<button type="button" role="radio" aria-checked="${(S.aim || 'massa') === k}" class="${(S.aim || 'massa') === k ? 'on' : ''}" data-aim="${k}">${l}</button>`).join('')}</div></div>
        ${S.weights.length > 1 ? `<div class="pf-w">${sparkline(S.weights.slice(-20))}</div>` : ''}
        <button class="btn lime full" type="submit">Guardar perfil</button>
        <p class="muted small center" id="name-msg">Pesa-te 1× por semana, de manhã. Cada peso novo fica no gráfico. O género e o objetivo ajustam a calculadora de calorias.</p>
      </form>
    </section>
    ${(() => { const A = achievements().sort((x, y) => (y.done - x.done) || (y.cur / y.goal - x.cur / x.goal)), got = A.filter(x => x.done).length, N = 6;
      const cell = (x, i) => `<div class="ach ${x.done ? 'on' : ''}"${i >= N ? ` style="--k:${i - N}"` : ''}>${medal(x)}<b>${esc(x.name)}</b><small>${esc(x.desc)}</small>${x.done ? '<span class="ok">Conquistada</span>' : `<div class="mini-bar"><i style="width:${x.cur / x.goal * 100}%"></i></div><span class="pc">${x.cur}/${x.goal}</span>`}</div>`;
      return `<section class="card medals ${medalsOpen ? 'open' : ''}"><div class="sec-h in"><h3>Medalhas</h3><span class="muted small">${got} de ${A.length}</span></div>
        <div class="mbar"><i style="width:${got / A.length * 100}%"></i></div>
        <div class="ach-grid">${A.slice(0, N).map(cell).join('')}</div>
        <div class="ach-more" aria-hidden="${!medalsOpen}"><div class="ach-more-in"><div class="ach-grid">${A.slice(N).map((x, i) => cell(x, i + N)).join('')}</div></div></div>
        <button class="btn ghost full mtoggle" data-medals aria-expanded="${medalsOpen}">${medalsOpen ? 'Mostrar menos' : `Ver todas as medalhas <span class="mt-n">+${A.length - N}</span>`}<svg class="ic mchev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></section>`; })()}
    ${cloudCard()}
    ${(() => { const H = S.history.slice().reverse().slice(0, 50);
      const row = h => { const w = WMAP[h.w]; const dd = new Date(h.d + 'T12:00'); return `<div class="hrow"><div><b>${esc(w ? w.name : (h.wn || h.w))}</b><small>${dd.toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' })}${h.lvl ? ' · ' + esc(h.lvl) : ''}</small></div><span>${fmtMin(h.min)}</span><button class="icon-btn sm hdel" data-hdel="${esc(hk(h))}" aria-label="Apagar este treino">${ic('trash')}</button></div>`; };
      return `<section class="card"><div class="sec-h in"><h3>Histórico</h3><span class="muted small">${S.history.length} treino${S.history.length === 1 ? '' : 's'}</span></div>
      ${H.length ? `<div class="hist">${H.slice(0, 3).map(row).join('')}</div>
        ${H.length > 3 ? `<details class="acc hist-more"><summary><span class="acc-t"><b>Ver todo o histórico</b><small>mais ${H.length - 3} treino${H.length - 3 === 1 ? '' : 's'}</small></span><span class="acc-ch">${ic('down')}</span></summary><div class="acc-body"><div class="hist">${H.slice(3).map(row).join('')}</div>
          <button class="link danger" id="clear">${ic('trash')} Apagar histórico</button></div></details>` : `<button class="link danger" id="clear">${ic('trash')} Apagar histórico</button>`}`
      : `<p class="empty">Ainda não há treinos. O primeiro fica guardado aqui assim que o terminares.</p>`}
    </section>`; })()}
    ${typeof CL !== 'undefined' && CL.user && !CL.user.is_anonymous ? `<button class="btn ghost full signout" data-clout>${ic('logout')} Terminar sessão</button>` : ''}
    <p class="muted small center">purpose · treino em casa e no ginásio</p>`;
  },

  dicas() {
    const lastW = S.weights.length ? S.weights[S.weights.length - 1].kg : '';
    return `
    <header class="top"><div><h1>Dicas & nutrição</h1><p class="muted">O treino estimula o músculo. A comida e o sono constroem-no.</p></div></header>
    <section class="card calc">
      <h3>Calculadora · ${({ massa: 'ganhar massa', definir: 'definir', manter: 'manter o peso' })[S.aim || 'massa']}</h3>
      <form class="inline" id="cform"><label for="ckg" class="sr">Peso em kg</label><input id="ckg" type="number" step="0.5" min="35" max="200" value="${lastW || 70}" inputmode="decimal"><span>kg</span></form>
      <div class="calc-out" id="cout"></div>
      <p class="muted small">Estimativas para uma pessoa ativa. Muda o objetivo na tua conta (Progresso › A tua conta). Ajusta conforme a balança, a cada 3 semanas.</p>
    </section>
    <div class="tips">
      ${[
        ['Sobrecarga progressiva', 'Todas as semanas tenta fazer um pouco mais: +1–2 reps, descida mais lenta, menos descanso ou uma variante mais difícil. Sem pesos, é isto que faz crescer.'],
        ['Chega perto da falha', 'Para hipertrofia, as últimas 2–3 repetições de cada série devem custar a sério. Se acabas fresco, sobe o nível do treino.'],
        ['Proteína em todas as refeições', 'Ovos, frango, peru, atum, sardinha, iogurte grego, queijo fresco, leite, feijão, grão e lentilhas. Divide por 3–5 refeições.'],
        ['Come um pouco acima do que gastas', 'Um excedente pequeno (~250–300 kcal) ganha músculo com pouca gordura. Arroz, massa, batata, aveia, fruta e azeite ajudam a chegar lá.'],
        ['Dorme 7–9 horas', 'É a dormir que o músculo recupera e a hormona de crescimento sobe. Dormir mal estraga um plano perfeito.'],
        ['Aquece 5 minutos', 'Polichinelos, rotações de ombros e agachamentos leves antes de cada treino. Menos lesões, mais força.'],
        ['Técnica primeiro', 'Uma rep bem feita vale mais que três mal feitas. Abre um exercício para veres a animação e as dicas de execução.'],
        ['No ginásio: dupla progressão', 'Escolhe uma carga com que faças as reps com 1–2 de reserva. Quando completares todas as séries no topo das reps, sobe 2,5 kg. A app lembra-se da carga de cada exercício.'],
        ['Bebe água', 'Cerca de 35 ml por kg de peso por dia, mais nos dias de treino ou de calor.'],
      ].map(([t, d], i) => `<div class="tip"><span class="tip-n">${String(i + 1).padStart(2, '0')}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}
    </div>`;
  },
};

function sparkline(W) {
  const w = 300, h = 90, ks = W.map(x => x.kg), mn = Math.min(...ks) - .5, mx = Math.max(...ks) + .5;
  const X = i => 8 + i * (w - 16) / (W.length - 1), Y = v => h - 14 - (v - mn) / (mx - mn) * (h - 28);
  const pts = W.map((x, i) => `${X(i).toFixed(1)},${Y(x.kg).toFixed(1)}`).join(' ');
  const last = W[W.length - 1], diff = (last.kg - W[0].kg);
  return `<div class="spark-h"><b>${last.kg.toLocaleString(LOC)} kg</b><span class="${diff >= 0 ? 'up' : 'down'}">${diff >= 0 ? '+' : ''}${diff.toFixed(1).replace('.', ',')} kg desde ${new Date(W[0].d + 'T12:00').toLocaleDateString(LOC, { day: 'numeric', month: 'short' })}</span></div>
  <svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><line x1="0" x2="${w}" y1="${h - 14}" y2="${h - 14}" class="grid"/>
  <polygon points="8,${h - 14} ${pts} ${X(W.length - 1)},${h - 14}" class="area"/><polyline points="${pts}" class="lineg"/>
  <circle cx="${X(W.length - 1)}" cy="${Y(last.kg)}" r="4" class="dot"/></svg>`;
}

function calc() {
  const kg = parseFloat(($('#ckg') || {}).value); const out = $('#cout'); if (!out) return;
  if (!kg || kg < 35 || kg > 200) { out.innerHTML = '<p class="muted">Escreve o teu peso entre 35 e 200 kg.</p>'; return; }
  const adj = { massa: 300, definir: -350, manter: 0 }[S.aim || 'massa'];
  const prot = [Math.round(kg * 1.6), Math.round(kg * 2.2)], kc = Math.round(kg * ({ m: 33, f: 30 }[S.sex] || 31.5) / 50) * 50 + adj, water = (kg * .035).toFixed(1).replace('.', ',');
  out.innerHTML = `<div><small>Proteína / dia</small><b>${prot[0]}–${prot[1]} g</b></div><div><small>Calorias / dia</small><b>~${kc.toLocaleString(LOC)}</b></div><div><small>Água / dia</small><b>${water} L</b></div>`;
}

/* ===== Detalhe do treino ===== */
function openWorkout(id, fin) {
  const w = WMAP[id]; if (!w) return;
  const fw = fin && WMAP[fin] ? WMAP[fin] : null;
  const sheet = $('#sheet');
  const draw = () => {
    const p = plan(w);
    sheet.innerHTML = `<div class="sheet-in">
      <div class="hero"><div class="hero-fig" data-fig="${w.items[0][0]}"></div>
        <button class="icon-btn back" data-close aria-label="Voltar">${ic('back')}</button>
        <div class="hero-txt"><span class="tag">${esc(w.cat)}</span><h2>${esc(w.name)}</h2>
        <div class="chips"><span>${ic('clock')} ${fmtMin(p.min + (fw ? plan(fw).min : 0))}</span><span>${ic('fire')} ~${p.kcal} kcal</span><span>${ic('layers')} ${p.meta}</span></div></div></div>
      <div class="pad">
        ${w.custom ? `<div class="row-btns cb-own"><button class="btn ghost sm" data-cbedit="${w.id}">${ic('edit')} Editar</button><button class="btn ghost sm danger" data-cbdel="${w.id}">${ic('trash')} Apagar</button></div>` : ''}
        <h3>Sobre</h3><p class="muted">${esc(w.desc)}</p>
        ${w.custom ? '' : `<h3>Nível</h3>
        <div class="seg lv">${LEVELS.map(l => `<button class="${l.id === S.level ? 'on' : ''}" data-level="${l.id}">${l.label}</button>`).join('')}</div>`}
        <div class="facts"><div><small>${p.gym ? 'Entre séries' : 'Descanso'}</small><b>${p.gym ? p.restTxt : p.rest + ' s'}</b></div><div><small>${p.gym ? 'Entre exercícios' : p.tabata ? 'Entre blocos' : 'Entre voltas'}</small><b>${p.rr} s</b></div><div><small>Equipamento</small><b>${w.place === 'gym' ? 'Ginásio' : kitOf(w)}</b></div></div>
        ${noExtras(w) ? '' : `<div class="toggles">
          <label class="tg"><input type="checkbox" id="tg-warm" ${S.warm ? 'checked' : ''}><span class="sw"></span><div><b>Aquecimento</b><small>${(wu => `${wu.items.length} exercícios · ${(Math.round(wu.items.reduce((s, x) => s + x[1], 0) / 30) / 2).toLocaleString(LOC)} min · ${wu.nome}`)(warmFor(w))}</small></div></label>
          <label class="tg"><input type="checkbox" id="tg-cool" ${S.cool ? 'checked' : ''}><span class="sw"></span><div><b>Alongamento final</b><small>${COOLDOWN.length} exercícios · 2 min</small></div></label></div>`}
        <div class="sec-h"><h3>Exercícios</h3><span class="muted small">${p.gym ? `${p.items.length} exercícios · ${p.sets} séries` : p.tabata ? `${p.items.length} blocos · 8 × 20 s / 10 s` : `${p.items.length} exercícios × ${p.rounds} voltas`}</span></div>
        <div class="list tl">${p.items.map((it, i) => exRow(it.ex, (it.orig ? Lg('Trocado · ', 'Swapped · ') : '') + amtTxt(it), i)).join('')}</div>
        ${p.items.some(it => it.orig) ? `<div class="sw-note">${ic('swap')}<span>${Lg(`Trocaste ${p.items.filter(it => it.orig).length === 1 ? '1 exercício' : p.items.filter(it => it.orig).length + ' exercícios'} neste treino.`, `You swapped ${p.items.filter(it => it.orig).length} exercise(s) in this workout.`)}</span><button class="link" data-unswap="${w.id}">${Lg('Repor originais', 'Restore originals')}</button></div>` : ''}
        ${fw ? (() => { const q = plan(fw); return `<div class="sec-h fin-h"><h3>No fim: ${esc(fw.name)}</h3><span class="muted small">${fmtMin(q.min)} · ${q.meta}</span></div>
          <p class="muted small">Faz parte do treino de hoje: começa logo a seguir, sem sair do treino.</p>
          <div class="list tl">${q.items.map((it, i) => exRow(it.ex, amtTxt(it), p.items.length + i)).join('')}</div>`; })() : ''}
      </div>
      <div class="sticky"><button class="btn lime full" data-start="${w.id}" ${fw ? `data-fin="${fw.id}"` : ''}>${ic('play')} Começar treino</button></div></div>`;
    sheet.querySelectorAll('[data-fig]').forEach(n => makeFigure(n, n.dataset.fig, { phase: +n.dataset.phase || 0 }));
  };
  draw(); sheet._redraw = draw;
  sheet.hidden = false; document.body.classList.add('lock');
  if (!RM) { sheet.classList.remove('sheet-open'); void sheet.offsetWidth; sheet.classList.add('sheet-open'); animateIn($('.pad', sheet)); }
  sheet.scrollTop = 0;
}
/* ===== Mapa do corpo: as zonas que treinaste acendem ===== */
const BM_NAMES = { chest: 'Peito', shoulders: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', forearms: 'Antebraços', abs: 'Abdominais', obliques: 'Oblíquos',
  back: 'Costas', lowerback: 'Lombar', glutes: 'Glúteos', quads: 'Quadríceps', hamstrings: 'Posteriores da coxa', calves: 'Gémeos' };
// séries por semana para cada zona estar bem trabalhada (os músculos grandes pedem mais)
const BM_TARGET = { chest: 10, back: 10, shoulders: 8, biceps: 6, triceps: 6, forearms: 4, abs: 8, obliques: 4, lowerback: 4, glutes: 8, quads: 10, hamstrings: 6, calves: 4 };
const BM_ZONES = [['Parte de cima', ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'forearms']], ['Core', ['abs', 'obliques', 'lowerback']], ['Pernas', ['quads', 'glutes', 'hamstrings', 'calves']]];
const BM_GROUPS = {
  'Peito': { chest: 1, triceps: .35, shoulders: .3 }, 'Ombros': { shoulders: 1, back: .25, triceps: .2 }, 'Tríceps': { triceps: 1 },
  'Bíceps': { biceps: 1, forearms: .35 }, 'Braços': { biceps: .6, triceps: .6, forearms: .35 }, 'Costas': { back: 1, biceps: .35, lowerback: .3, forearms: .2 },
  'Core': { abs: 1, obliques: .6, lowerback: .3 }, 'Pernas': { quads: 1, glutes: .5, hamstrings: .5, calves: .3 }, 'Glúteos': { glutes: 1, hamstrings: .6, lowerback: .2 },
  'Cardio': { quads: .35, calves: .35, abs: .2, shoulders: .15 }
};
const BM_MAIN = [['chest', 'Peito'], ['back', 'Costas'], ['shoulders', 'Ombros'], ['quads', 'Pernas'], ['glutes', 'Glúteos'], ['abs', 'Core'], ['biceps', 'Bíceps'], ['triceps', 'Tríceps']];
function bodyLoad(days) {
  const from = new Date(); from.setHours(0, 0, 0, 0);
  if (days === 'w') from.setDate(from.getDate() - ((from.getDay() + 6) % 7)); else from.setDate(from.getDate() - 29);
  return loadBetween(dkey(from), '9999');
}
function loadBetween(k0, k1) {
  const load = {}; let n = 0;
  S.history.forEach(h => {
    if (h.d < k0 || h.d > k1) return; const w = WMAP[h.w]; if (!w) return; n++;
    const p = plan(w, LEVELS.find(l => l.id === h.lv) || lvl());
    p.items.forEach(i => { const g = BM_GROUPS[EX[i.ex] && EX[i.ex].group]; if (!g) return; const s = i.sets || p.rounds || 1;
      for (const r in g) load[r] = (load[r] || 0) + s * g[r]; });
  });
  return { load, n };
}
// figura: silhueta + músculos desenhados na metade esquerda e espelhados
const BM_SIL = 'M100 4C90 4 83 12 83 26C83 38 86 46 90 51L90 60C82 64 70 66 59 70C45 75 37 87 35 103C33 120 33 134 31 148C29 162 26 178 24 192C22 204 19 213 19 221C19 229 22 234 27 232C31 229 32 221 34 214C38 199 44 186 48 172C52 158 54 144 58 130L62 118C64 134 66 150 66 168C66 186 62 202 62 220C62 248 64 278 68 304C70 322 68 340 68 358C68 378 70 396 72 410C72 419 67 424 67 429C67 434 73 435 81 435C88 435 91 431 91 425C91 411 89 396 90 380C92 360 94 340 94 322C94 300 96 270 98 242L100 238Z';
const BM_ARM = { up: 'M45 121C39 133 38 148 41 158C45 163 51 162 54 156C58 144 58 130 55 122C51 117 47 117 45 121Z', fa: 'M40 166C34 180 30 195 29 207C31 213 37 214 40 210C46 196 50 182 53 168C49 162 43 162 40 166Z',
  delt: 'M59 73C46 77 39 90 38 106C39 114 43 117 46 117C50 105 58 96 70 90C72 82 67 75 59 73Z' };
const BM_SHAPES = {
  f: { back: ['M90 60C84 64 75 67 65 71C76 73 86 73 92 71Z'], shoulders: [BM_ARM.delt], chest: ['M98 77C88 77 77 77 71 85C65 95 64 107 70 115C78 121 90 121 98 117Z'],
    biceps: [BM_ARM.up], forearms: [BM_ARM.fa], obliques: ['M85 123C77 125 71 133 70 148C70 168 74 186 85 201Z', 'M69 118L76 122L69 127Z'],
    abs: [124, 142, 160].map(y => `M88 ${y + 3}Q88 ${y} 91 ${y}L95 ${y}Q98 ${y} 98 ${y + 3}L98 ${y + 13}Q98 ${y + 16} 95 ${y + 16}L91 ${y + 16}Q88 ${y + 16} 88 ${y + 13}Z`).concat(['M88 180L98 180L98 210Q91 206 88 198Z']),
    quads: ['M79 213C71 221 67 243 67 265C67 283 70 297 76 305C78 288 80 260 84 231Z', 'M97 216C89 213 85 223 85 239C83 261 81 289 81 305C87 311 94 309 96 297C98 279 98 249 97 216Z'],
    calves: ['M74 322C68 340 70 366 76 394L83 394C85 370 88 346 90 326C86 318 78 318 74 322Z'] },
  b: { back: ['M93 104C85 96 77 94 69 96C65 110 66 130 72 148C80 160 90 165 98 167L98 124Z', 'M100 52L92 56C84 64 74 70 62 76C74 80 84 88 92 100L100 116Z'],
    shoulders: [BM_ARM.delt], triceps: [BM_ARM.up], forearms: [BM_ARM.fa], lowerback: ['M98 170C92 168 88 170 86 172C86 186 88 197 92 205L98 205Z'],
    glutes: ['M99 208C86 204 75 209 71 223C69 238 74 250 86 252C94 252 99 246 99 236Z'],
    hamstrings: ['M84 256C76 256 70 264 70 282C70 296 74 306 80 310C82 290 84 272 86 258Z', 'M96 256C90 256 88 264 88 280C86 296 84 306 84 312C92 312 96 304 96 290Z'],
    calves: ['M76 318C66 334 66 356 72 372C76 378 82 376 84 366C85 348 85 332 82 318Z', 'M87 318C84 332 86 354 88 370C93 372 95 362 95 346C95 332 93 320 87 318Z'] }
};
const bmColor = p => p <= 0 ? '#323a27' : `color-mix(in srgb, var(--lime) ${Math.round(28 + Math.min(1, p) * 72)}%, #323a27)`;
function bodySvg(view, pct) {
  const half = Object.entries(BM_SHAPES[view]).map(([r, ps]) => ps.map(d => `<path d="${d}" class="m${pct[r] >= 1 ? ' full' : ''}${pct[r] > 0 ? ' lit' : ''}" data-bm="${r}" style="--c:${bmColor(pct[r] || 0)}"/><path d="${d}" class="sh"/>`).join('')).join('');
  const g = `<path class="sil" d="${BM_SIL}"/>${half}`;
  return `<svg viewBox="12 0 176 440" class="bm-svg" role="img" aria-label="${view === 'f' ? 'Frente' : 'Costas'}"><defs><linearGradient id="bmsh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient><linearGradient id="bmsil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262c1d"/><stop offset="1" stop-color="#191d13"/></linearGradient></defs><g>${g}</g><g transform="matrix(-1 0 0 1 200 0)">${g}</g></svg>`;
}
let bmAll = false, bmOpen = false;
function bodyMapCard(swap) {
  const { load, n } = bodyLoad(bmRange), W = bmRange === 'w', m = W ? 1 : 30 / 7;
  const tgt = r => Math.round(BM_TARGET[r] * m), pct = {};
  for (const r in BM_NAMES) pct[r] = (load[r] || 0) / tgt(r);
  const P = r => Math.min(100, Math.round(pct[r] * 100));
  const sum = rs => { const t = rs.reduce((s, r) => s + tgt(r), 0); return Math.round(rs.reduce((s, r) => s + Math.min(load[r] || 0, tgt(r)), 0) / t * 100); };
  const total = sum(Object.keys(BM_NAMES)), done = Object.keys(BM_NAMES).filter(r => pct[r] >= 1).length;
  const miss = BM_MAIN.filter(([r]) => !(load[r] > 0)).map(x => `<span>${x[1]}</span>`);
  const list = miss.join(', ').replace(/, ([^,]*)$/, Lg(' e ', ' and ') + '$1');
  const weak = Object.keys(BM_NAMES).filter(r => load[r] > 0 && pct[r] < .5).sort((x, y) => pct[x] - pct[y]).slice(0, 2);
  const msg = !n ? (W ? Lg('Ainda não treinaste esta semana. As zonas acendem à medida que treinas.', "You haven't trained this week. Areas light up as you train.") : Lg('Ainda não treinaste nos últimos 30 dias. As zonas acendem à medida que treinas.', "You haven't trained in the last 30 days. Areas light up as you train."))
    : miss.length ? `${W ? Lg('Por treinar esta semana:', 'Not trained this week:') : Lg('Por treinar nos últimos 30 dias:', 'Not trained in the last 30 days:')} <b>${list}</b>.`
    : weak.length ? `${Lg('Corpo todo trabalhado. Para equilibrar, dá mais atenção a', 'Whole body worked. To balance it, give more attention to')} <b>${weak.map(r => `<span>${BM_NAMES[r]}</span>`).join(Lg(' e ', ' and '))}</b>.`
    : Lg('Corpo todo trabalhado e equilibrado. Excelente!', 'Whole body worked and balanced. Excellent!');
  const sv = Math.floor(load[bmSel] || 0);
  const info = bmSel && BM_NAMES[bmSel] ? `<b>${BM_NAMES[bmSel]}</b><span class="bm-pct">${P(bmSel)}%</span><span>${Lg(`${sv} de ${tgt(bmSel)} séries`, `${sv} of ${tgt(bmSel)} sets`)}</span>` : `<span>${Lg('Toca num músculo para ver o detalhe', 'Tap a muscle to see the details')}</span>`;
  const R = 34, C = 2 * Math.PI * R;
  const bar = (label, p, sub, r) => `<div class="bm-row${r && r === bmSel ? ' on' : ''}"${r ? ` data-bmz="${r}"` : ''}><div class="bm-rh"><b>${label}</b><span>${sub ? `<small>${sub}</small>` : ''}<i>${p}%</i></span></div><div class="bm-bar"><i style="width:${p}%"></i></div></div>`;
  const mini = `<button class="bm-mini" data-bmopen aria-expanded="${bmOpen}"><span class="bm-mini-figs">${bodySvg('f', pct)}${bodySvg('b', pct)}</span>
      <span class="bm-mini-t"><b>Mapa do corpo</b><small>${Lg(`Equilíbrio ${total}% · ${done} de 13 músculos ${W ? 'esta semana' : 'no mês'}`, `Balance ${total}% · ${done} of 13 muscles ${W ? 'this week' : 'this month'}`)}</small>
      <span class="bm-bar"><i style="width:${total}%"></i></span></span>${ic('down', 'bm-ch')}</button>`;
  return `<section class="card bodymap${bmOpen ? ' open' : ''}${swap ? ' bm-swap' : ''}">${mini}<div class="bm-full"><div class="bm-full-in"><div class="sec-h in"><h3>Mapa do corpo</h3>
      <div class="bm-hr"><div class="bm-seg" role="tablist"><button type="button" class="${W ? 'on' : ''}" data-bmr="w">Semana</button><button type="button" class="${W ? '' : 'on'}" data-bmr="m">30 dias</button></div><button class="icon-btn sm bm-close" data-bmopen aria-label="Fechar">${ic('up')}</button></div></div>
    <div class="bm-sum"><svg class="bm-ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="${R}"/><circle class="v" cx="40" cy="40" r="${R}" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - total / 100)}"/></svg>
      <div class="bm-ring-n"><b>${total}%</b></div>
      <div class="bm-sum-t"><b>${Lg('Equilíbrio do corpo', 'Body balance')}</b><small>${Lg(`${done} de 13 músculos no objetivo ${W ? 'desta semana' : 'do mês'}`, `${done} of 13 muscles on target ${W ? 'this week' : 'this month'}`)}</small></div></div>
    <div class="bm-figs${bmSel ? ' has-sel' : ''}" data-sel="${bmSel || ''}"><figure>${bodySvg('f', pct)}<figcaption>Frente</figcaption></figure><figure>${bodySvg('b', pct)}<figcaption>Costas</figcaption></figure></div>
    <p class="bm-info">${info}</p>
    <div class="bm-leg"><span>0%</span><i></i><span>100%</span></div>
    <div class="bm-groups">${BM_ZONES.map(([z, rs]) => bar(z, sum(rs))).join('')}</div>
    <div class="bm-all${bmAll ? ' open' : ''}"><div class="bm-all-in">${Object.keys(BM_NAMES).sort((x, y) => pct[y] - pct[x]).map(r => bar(BM_NAMES[r], P(r), Lg(`${Math.floor(load[r] || 0)}/${tgt(r)} séries`, `${Math.floor(load[r] || 0)}/${tgt(r)} sets`), r)).join('')}</div></div>
    <button class="btn ghost full bm-more" data-bmall>${bmAll ? 'Mostrar menos' : 'Ver os 13 músculos'}</button>
    <p class="bm-msg">${msg}</p></div></div></section>`;
}
// troca só o conteúdo que mudou (sem substituir o cartão inteiro), para não piscar
function redrawBodyMap() {
  const c = $('.bodymap'); if (!c) return;
  const tmp = document.createElement('div'); tmp.innerHTML = bodyMapCard(true); const n = tmp.firstElementChild;
  ['.bm-mini', '.bm-sum', '.bm-figs', '.bm-info', '.bm-groups', '.bm-all-in', '.bm-msg', '.bm-seg', '.bm-more'].forEach(s => { const o = $(s, c), x = $(s, n); if (o && x) o.replaceWith(x); });
  c.classList.add('bm-swap');
}
document.addEventListener('click', ev => { const p = ev.target.closest && ev.target.closest('[data-bm], [data-bmz]'); if (!p) return; const k = p.dataset.bm || p.dataset.bmz; bmSel = bmSel === k ? null : k; redrawBodyMap(); });

/* ===== O teu mês: resumo em cartões, ao estilo dos resumos anuais das apps de música ===== */
const MONTHS = () => Lg(['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// fotos do Unsplash (licença Unsplash: uso livre, incluindo comercial)
const WRAP_IMG = {
  cover: '1637430308606-86576d8fef3c', work: '1761839258420-5c3e2f2e2a74', days: '1744060204728-f68e434a3edf', time: '1534268719362-ff07ab5133b3',
  fav: '1589579234096-25cb6b83e021', body: '1607914660217-754fdd90041d', weight: '1493690283958-32df2c86326e', vs: '1728486145245-d4cb0c9c3470', next: '1767611115570-92e679b820ed'
};
const wimg = k => `https://images.unsplash.com/photo-${WRAP_IMG[k]}?auto=format&fit=crop&w=900&h=1600&q=70`;
const mKey = (y, m) => `${y}-${String(m + 1).padStart(2, '0')}`;
function wrapMonths() { // meses com treinos, do mais recente para o mais antigo
  return [...new Set(S.history.map(h => h.d.slice(0, 7)))].sort().reverse();
}
function monthStats(key) {
  const [y, mo] = key.split('-').map(Number), m = mo - 1, days = new Date(y, m + 1, 0).getDate();
  const k0 = key + '-01', k1 = key + '-' + String(days).padStart(2, '0');
  const H = S.history.filter(h => h.d >= k0 && h.d <= k1);
  const pk = mKey(m ? y : y - 1, m ? m - 1 : 11), PH = S.history.filter(h => h.d.slice(0, 7) === pk);
  const sum = (A, f) => A.reduce((s, h) => s + (f(h) || 0), 0);
  const act = new Set(H.map(h => h.d));
  let best = 0, run = 0; for (let d = 1; d <= days; d++) { if (act.has(key + '-' + String(d).padStart(2, '0'))) best = Math.max(best, ++run); else run = 0; }
  const cnt = (A, f) => { const c = {}; A.forEach(x => { const k = f(x); if (k != null) c[k] = (c[k] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
  const wd = cnt(H, h => new Date(h.d + 'T12:00').getDay())[0];
  const hrs = H.filter(h => h.h != null), slot = cnt(hrs, h => h.h < 12 ? 'm' : h.h < 19 ? 't' : 'n')[0];
  const favW = cnt(H, h => WMAP[h.w] ? h.w : null)[0];
  // exercício mais feito: séries e repetições ou tempo somados
  const ex = {};
  H.forEach(h => { const w = WMAP[h.w]; if (!w) return; const p = plan(w, LEVELS.find(l => l.id === h.lv) || lvl());
    p.items.forEach(i => { const s = i.sets || p.rounds || 1, e = ex[i.ex] || (ex[i.ex] = { sets: 0, reps: 0, sec: 0 }); e.sets += s;
      if (i.mode === 't') e.sec += s * i.amt * (i.side ? 2 : 1); else e.reps += s * (typeof i.amt === 'number' ? i.amt : 10) * (i.side ? 2 : 1); }); });
  const favE = Object.entries(ex).sort((a, b) => b[1].sets - a[1].sets)[0];
  const { load } = loadBetween(k0, k1), mult = days / 7, pct = {};
  for (const r in BM_NAMES) pct[r] = (load[r] || 0) / (BM_TARGET[r] * mult);
  const top = Object.keys(BM_NAMES).sort((a, b) => (load[b] || 0) - (load[a] || 0))[0];
  const forgot = BM_MAIN.filter(([r]) => !(load[r] > 0)).map(x => x[1]);
  const W = (S.weights || []).filter(x => x.d >= k0 && x.d <= k1);
  return { y, m, key, days, H, n: H.length, min: sum(H, h => h.min), kcal: sum(H, h => h.kcal), pn: PH.length, pmin: sum(PH, h => h.min),
    act, best, wd, slot, wdc: [0, 1, 2, 3, 4, 5, 6].map(d => H.filter(h => new Date(h.d + 'T12:00').getDay() === d).length),
    slots: ['m', 't', 'n'].map(s => hrs.filter(h => (h.h < 12 ? 'm' : h.h < 19 ? 't' : 'n') === s).length), favW, favE, pct, top, topLoad: Math.round(load[top] || 0), forgot, w0: W[0], w1: W[W.length - 1] };
}
function wrapBanner() {
  const now = new Date(); if (now.getDate() > 10) return '';
  const pk = mKey(now.getMonth() ? now.getFullYear() : now.getFullYear() - 1, now.getMonth() ? now.getMonth() - 1 : 11);
  let seen = ''; try { seen = localStorage.getItem('purpose.wrap') || ''; } catch (e) {}
  if (seen === pk || !S.history.some(h => h.d.slice(0, 7) === pk)) return '';
  const mm = MONTHS()[+pk.slice(5) - 1];
  return `<button class="wrap-ban" data-wrap="${pk}" style="--img:url('${wimg('cover')}')"><span class="wb-t"><small>${Lg('Já está pronto', 'It\'s ready')}</small><b>${Lg('O teu ' + mm + ' em resumo', 'Your ' + mm + ' recap')}</b></span>${ic('next')}</button>`;
}
function wrapCard() {
  const ms = wrapMonths(); if (!ms.length) return '';
  const cur = mKey(new Date().getFullYear(), new Date().getMonth());
  return `<section class="card wrap-list"><div class="sec-h in"><h3>${Lg('O teu mês em resumo', 'Your month recap')}</h3></div>
    <div class="wl-row">${ms.slice(0, 12).map((k, i) => { const mm = MONTHS()[+k.slice(5) - 1];
      return `<button class="wl-item" data-wrap="${k}" style="--img:url('${wimg(Object.keys(WRAP_IMG)[i % 9])}')"><b>${cap(mm)}</b><small>${k === cur ? Lg('Até agora', 'So far') : k.slice(0, 4)}</small></button>`; }).join('')}</div></section>`;
}
let WR = null, WRAP_LAST = null;
/* ===== Resumo por período: semana, mês, ano ou tudo ===== */
let progPer = 'w';
function perRange(per, back = 0) { // devolve [início, fim, rótulo] do período (back = quantos períodos para trás)
  const t = new Date(); t.setHours(12, 0, 0, 0);
  if (per === 'w') { const a = new Date(t); a.setDate(t.getDate() - ((t.getDay() + 6) % 7) - 7 * back); const b = new Date(a); b.setDate(a.getDate() + 6); return [a, b]; }
  if (per === 'm') { const a = new Date(t.getFullYear(), t.getMonth() - back, 1, 12), b = new Date(t.getFullYear(), t.getMonth() - back + 1, 0, 12); return [a, b]; }
  if (per === 'y') return [new Date(t.getFullYear() - back, 0, 1, 12), new Date(t.getFullYear() - back, 11, 31, 12)];
  const f = S.history.length ? S.history.reduce((m, h) => h.d < m ? h.d : m, '9999') : dkey(t); return [new Date(f + 'T12:00'), t];
}
function perStats(a, b) {
  const k0 = dkey(a), k1 = dkey(b), H = S.history.filter(h => h.d >= k0 && h.d <= k1);
  return { H, n: H.length, min: H.reduce((s, h) => s + (h.min || 0), 0), kcal: H.reduce((s, h) => s + (h.kcal || 0), 0), days: new Set(H.map(h => h.d)).size };
}
function progCard() {
  return `<div class="pp-seg seg" role="tablist">${[['w', Lg('Semana', 'Week')], ['m', Lg('Mês', 'Month')], ['y', Lg('Ano', 'Year')]].map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === progPer}" class="${k === progPer ? 'on' : ''}" data-pper="${k}">${l}</button>`).join('')}</div>
    <div class="pp-body">${progBody()}</div>`;
}
const DAY3 = () => Lg(['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'], ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
// minutos planeados numa semana (soma dos treinos do plano), para servir de objetivo
function weekGoalMin() { const P = myPlan(); let m = 0; PLAN_ORDER.forEach(d => { const w = P[d] && P[d].w && WMAP[P[d].w]; if (w) m += plan(w).min; const x = P[d] && P[d].extra && WMAP[P[d].extra]; if (x) m += plan(x).min; }); return Math.max(30, Math.round(m / 10) * 10); }
function progBody() {
  const per = progPer, now = new Date(), [a, b] = perRange(per), st = perStats(a, b), today = dkey(now), M = MONTHS();
  const [pa, pb] = perRange(per, 1), el = Math.round((Math.min(+now, +b) - +a) / 864e5), pe = new Date(pa); pe.setDate(pa.getDate() + el);
  const pv = perStats(pa, pe < pb ? pe : pb), sumMin = (k0, k1) => S.history.filter(h => h.d >= k0 && h.d <= k1).reduce((s, h) => s + (h.min || 0), 0);
  // barras: dias da semana, semanas do mês ou meses do ano
  let cols = [];
  if (per === 'w') cols = Array.from({ length: 7 }, (_, i) => { const d = new Date(a); d.setDate(a.getDate() + i); const k = dkey(d); return { v: sumMin(k, k), l: DAYS_S[(i + 1) % 7], now: k === today, fut: k > today }; });
  else if (per === 'm') { let d = new Date(a); const out = []; while (d <= b) { const s0 = new Date(d), e0 = new Date(d); e0.setDate(e0.getDate() + (7 - ((e0.getDay() + 6) % 7)) - 1); if (e0 > b) e0.setTime(+b);
      const k0 = dkey(s0), k1 = dkey(e0); out.push({ v: sumMin(k0, k1), l: `${s0.getDate()}–${e0.getDate()}`, now: today >= k0 && today <= k1, fut: k0 > today }); d = new Date(e0); d.setDate(d.getDate() + 1); } cols = out; }
  else cols = Array.from({ length: 12 }, (_, i) => { const k = mKey(a.getFullYear(), i); return { v: S.history.filter(h => h.d.slice(0, 7) === k).reduce((s, h) => s + h.min, 0), l: M[i].charAt(0).toUpperCase(), now: i === now.getMonth(), fut: i > now.getMonth() }; });
  const mx = Math.max(1, ...cols.map(c => c.v)), Y = per === 'y', lab = v => Y ? (v >= 60 ? Math.round(v / 60) + 'h' : v ? v + 'm' : '') : (v || '');
  const dv = pv.min ? Math.round((st.min - pv.min) / pv.min * 100) : null;
  const pill = dv === null ? (st.min ? `<span class="pb-pill up">${Lg('novo', 'new')}</span>` : '') : `<span class="pb-pill ${dv > 0 ? 'up' : dv < 0 ? 'dn' : ''}">${dv > 0 ? '▲' : dv < 0 ? '▼' : '='}${dv ? ' ' + Math.abs(dv) + '%' : ''}</span>`;
  const big = Y ? `${Math.floor(st.min / 60).toLocaleString(LOC)}<span>h</span>${st.min % 60 ? `<span class="m2">${String(st.min % 60).padStart(2, '0')}</span>` : ''}` : `${st.min.toLocaleString(LOC)}<span>min</span>`;
  const T = { w: `${Lg('Esta semana', 'This week')} · ${a.getDate()}–${b.getDate()} ${M[b.getMonth()].slice(0, 3)}`, m: `${cap(M[a.getMonth()])} ${a.getFullYear()}`, y: `${Lg('Ano', 'Year')} ${a.getFullYear()}` }[per];
  // treinos feitos vs planeados no período
  const P = myPlan(), perWeek = PLAN_ORDER.filter(d => P[d] && P[d].w).length, days = Math.round((+b - +a) / 864e5) + 1, planned = Math.max(1, Math.round(perWeek * days / 7)), done = st.days, left = Math.max(0, planned - done);
  const leftTxt = left ? Lg(`Faltam ${left} ${{ w: 'esta semana', m: 'este mês', y: 'este ano' }[per]}`, `${left} left ${{ w: 'this week', m: 'this month', y: 'this year' }[per]}`) : Lg('Objetivo cumprido!', 'Goal reached!');
  // equilíbrio do corpo no período
  const { load } = loadBetween(dkey(a), dkey(b)), mult = Math.min(days, el + 1) / 7;
  const bal = Math.round(Object.keys(BM_NAMES).reduce((s, r) => s + Math.min(load[r] || 0, BM_TARGET[r] * mult), 0) / Object.keys(BM_NAMES).reduce((s, r) => s + BM_TARGET[r] * mult, 0) * 100);
  const miss = BM_MAIN.filter(([r]) => !(load[r] > 0)).map(x => x[1]);
  return `<section class="card pb-main"><div class="pb-h"><span class="eyebrow">${T}</span></div>
    <div class="pb-big"><b>${big}</b>${pill}</div>
    <div class="pb-bars" style="--n:${cols.length}">${cols.map((c, i) => `<div class="${c.now ? 'now' : ''}${c.fut ? ' fut' : ''}${c.v ? ' on' : ''}" style="--h:${c.v ? Math.max(8, c.v / mx * 100) : 4}%;--i:${i}"><i data-v="${lab(c.v)}"></i><small>${c.l}</small></div>`).join('')}</div></section>
    <div class="pb-two">
      <section class="card"><span class="eyebrow">${Lg('Treinos', 'Workouts')}</span><b>${done}<span> / ${planned}</span></b><small>${leftTxt}</small></section>
      <section class="card" data-bodysheet role="button" tabindex="0"><span class="eyebrow">${Lg('Equilíbrio do corpo', 'Body balance')}</span><b>${bal}%</b><small class="${miss.length ? 'warn' : ''}">${miss.length ? Lg('Falta: ', 'Missing: ') + miss.slice(0, 2).join(', ').toLowerCase() : Lg('Corpo todo trabalhado', 'Whole body worked')}</small></section>
    </div>`;
}
// "Mais sobre ti": linhas simples que abrem o resumo do mês e o mapa do corpo
function moreRows() {
  const { load } = bodyLoad('w'), pct = {}; for (const r in BM_NAMES) pct[r] = (load[r] || 0) / BM_TARGET[r];
  const bal = Math.round(Object.keys(BM_NAMES).reduce((s, r) => s + Math.min(load[r] || 0, BM_TARGET[r]), 0) / Object.values(BM_TARGET).reduce((x, y) => x + y, 0) * 100);
  const top = Object.keys(BM_NAMES).filter(r => load[r] > 0).sort((x, y) => pct[y] - pct[x])[0], miss = BM_MAIN.filter(([r]) => !(load[r] > 0)).map(x => x[1]);
  const R = 30, C = 2 * Math.PI * R;
  return `${wrapCard()}
    <section class="card bm-pv" data-bodysheet role="button" tabindex="0" aria-label="${Lg('Abrir o mapa do corpo', 'Open the body map')}">
      <div class="sec-h in"><h3>${Lg('Mapa do corpo', 'Body map')}</h3><span class="muted small">${Lg('Esta semana', 'This week')} ${ic('next', 'chev')}</span></div>
      <div class="bp-grid"><div class="bp-figs">${bodySvg('f', pct)}${bodySvg('b', pct)}</div>
        <div class="bp-info"><div class="bp-ring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="${R}"/><circle class="v" cx="36" cy="36" r="${R}" style="--c:${C};--o:${C * (1 - bal / 100)}"/></svg><b>${bal}%</b></div>
          <small>${Lg('Equilíbrio do corpo', 'Body balance')}</small>
          ${top ? `<div class="bp-l"><small>${Lg('Mais trabalhado', 'Most worked')}</small><b>${BM_NAMES[top]}</b></div>` : ''}
          ${miss.length ? `<div class="bp-l"><small>${Lg('Por treinar', 'Not trained')}</small><div class="bp-chips">${miss.slice(0, 3).map(m => `<span>${m}</span>`).join('')}</div></div>` : `<div class="bp-l"><b class="ok">${Lg('Corpo todo trabalhado', 'Whole body worked')}</b></div>`}</div></div>
    </section>`;
}

let AVD = null;
function openAvatar() {
  AVD = { ...avCfg() }; const sheet = $('#sheet');
  sheet.innerHTML = `<div class="sheet-in av-sheet"><div class="cb-head"><button class="icon-btn" data-close aria-label="${Lg('Voltar', 'Back')}">${ic('back')}</button><h2>${Lg('O teu boneco', 'Your avatar')}</h2></div><div class="pad av-body"></div></div>`;
  sheet.hidden = false; document.body.classList.add('lock');
  if (!RM) { sheet.classList.remove('sheet-open'); void sheet.offsetWidth; sheet.classList.add('sheet-open'); }
  drawAvatar();
}
function drawAvatar(pop) {
  const b = $('.av-body'); if (!b) return; const y = b.closest('#sheet').scrollTop;
  const nm = (k, v) => (AV_NAMES[k] && AV_NAMES[k][v]) ? Lg(...AV_NAMES[k][v]) : (AVO[k].indexOf(v) + 1) + ' / ' + AVO[k].length;
  const step = k => `<div class="av-row"><span>${Lg(...AV_LBL[k])}</span><div class="av-step"><button data-avstep="${k}" data-dir="-1" aria-label="${Lg('Anterior', 'Previous')}">${ic('back')}</button><b>${nm(k, AVD[k])}</b><button data-avstep="${k}" data-dir="1" aria-label="${Lg('Seguinte', 'Next')}">${ic('next')}</button></div></div>`;
  const sw = k => `<div class="av-row col"><span>${Lg(...AV_LBL[k])}</span><div class="av-sw">${AVO[k].map(c => `<button data-avset="${k}" data-v="${c}" class="${AVD[k] === c ? 'on' : ''}" style="--c:#${c}" aria-label="${c}"></button>`).join('')}</div></div>`;
  b.innerHTML = `<div class="av-hero"><div class="av-big ${pop && !RM ? 'av-pop' : ''}">${avatarSvg(AVD)}</div><button class="btn ghost av-shuf" data-avshuffle>${ic('refresh')}${Lg('Baralhar', 'Shuffle')}</button></div>
    <div class="card av-card">${step('hair')}${sw('hc')}${sw('skin')}${step('eyes')}${step('mouth')}${step('beard')}</div>
    <div class="card av-card">${step('outfit')}${sw('cloth')}${step('acc')}</div>
    <button class="btn lime full av-save" data-avsave>${Lg('Guardar', 'Save')}</button>
    <p class="av-credit">${Lg('Bonecos', 'Avatars')}: Personas by Draftbit · CC BY 4.0</p>`;
  b.closest('#sheet').scrollTop = y;
}
function openBodySheet() {
  bmOpen = true; const sheet = $('#sheet');
  sheet.innerHTML = `<div class="sheet-in body-sheet"><div class="cb-head"><button class="icon-btn" data-close aria-label="${Lg('Voltar', 'Back')}">${ic('back')}</button><h2>${Lg('Mapa do corpo', 'Body map')}</h2></div><div class="pad">${bodyMapCard()}</div></div>`;
  sheet.hidden = false; document.body.classList.add('lock');
  if (!RM) { sheet.classList.remove('sheet-open'); void sheet.offsetWidth; sheet.classList.add('sheet-open'); }
}

function openWrap(key) {
  const st = monthStats(key), M = MONTHS()[st.m], nm = S.name ? esc(S.name) : '';
  const cur = key === mKey(new Date().getFullYear(), new Date().getMonth());
  const DAYS_L = Lg(['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'], ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);
  const n = (v, cls = '') => `<b class="wr-n ${cls}" data-to="${v}">0</b>`;
  const hm = st.min >= 60 ? `${n(Math.floor(st.min / 60))}<i>h</i> ${n(st.min % 60)}<i>min</i>` : `${n(st.min)}<i>min</i>`;
  const delta = (a, b) => b ? Math.round((a - b) / b * 100) : null, dN = delta(st.n, st.pn);
  const C = [];
  C.push({ img: 'cover', html: `<span class="wr-eye">purpose · ${st.y}</span><h1 class="wr-big">${Lg(`O teu<br>${M}`, `Your<br>${M}`)}</h1><p>${nm ? nm + ', ' : ''}${Lg(cur ? 'eis como está a correr o teu mês.' : 'eis o que conquistaste este mês.', cur ? 'here is how your month is going.' : 'here is what you achieved this month.')}</p><small class="wr-tap">${Lg('Toca para avançar', 'Tap to continue')}</small>` });
  C.push({ img: 'work', html: `<span class="wr-eye">${Lg('Treinaste', 'You trained')}</span><div class="wr-stat">${n(st.n, 'xl')}<span>${Lg(st.n === 1 ? 'treino' : 'treinos', st.n === 1 ? 'workout' : 'workouts')}</span></div>
    <div class="wr-pair"><div><small>${Lg('Tempo a treinar', 'Time training')}</small><p class="wr-mid">${hm}</p></div><div><small>${Lg('Calorias', 'Calories')}</small><p class="wr-mid">~${n(st.kcal)}<i>kcal</i></p></div></div>
    ${dN !== null ? `<p class="wr-chip ${dN >= 0 ? 'up' : 'down'}">${dN >= 0 ? '▲' : '▼'} ${Math.abs(dN)}% ${Lg(`${dN >= 0 ? 'mais' : 'menos'} que em ${MONTHS()[st.m ? st.m - 1 : 11]}`, `${dN >= 0 ? 'more' : 'fewer'} than in ${MONTHS()[st.m ? st.m - 1 : 11]}`)}</p>` : ''}` });
  const first = new Date(st.y, st.m, 1).getDay(), off = (first + 6) % 7;
  const cal = Array.from({ length: off }, () => '<i class="e"></i>').concat(Array.from({ length: st.days }, (_, i) => `<i class="${st.act.has(st.key + '-' + String(i + 1).padStart(2, '0')) ? 'on' : ''}" style="--d:${i}"></i>`)).join('');
  C.push({ img: 'days', html: `<span class="wr-eye">${Lg('Dias ativos', 'Active days')}</span><div class="wr-stat">${n(st.act.size, 'xl')}<span>${Lg('de', 'of')} ${st.days} ${Lg('dias', 'days')}</span></div>
    <div class="wr-cal">${Lg(['S', 'T', 'Q', 'Q', 'S', 'S', 'D'], ['M', 'T', 'W', 'T', 'F', 'S', 'S']).map(x => `<em>${x}</em>`).join('')}${cal}</div>
    <p>${Lg(`A tua melhor sequência foi de <b>${st.best} ${st.best === 1 ? 'dia' : 'dias'}</b> seguidos.`, `Your best streak was <b>${st.best} ${st.best === 1 ? 'day' : 'days'}</b> in a row.`)}</p>` });
  if (st.wd) { const sl = st.slot && st.slot[0], tot = st.slots.reduce((x, y) => x + y, 0) || 1;
    const SL = { m: Lg(['de manhã', 'Madrugador'], ['in the morning', 'Early bird']), t: Lg(['à tarde', 'Ritmo de tarde'], ['in the afternoon', 'Afternoon flow']), n: Lg(['à noite', 'Coruja noturna'], ['at night', 'Night owl']) }[sl];
    // ilustração animada: sol para a manhã, sol entre nuvens para a tarde, lua com estrelas para a noite
    const ART = {
      m: `<svg viewBox="0 0 160 160" class="wr-art sun"><circle cx="80" cy="80" r="66" class="halo"/><g class="rays">${Array.from({ length: 12 }, (_, i) => `<rect x="77" y="6" width="6" height="22" rx="3" transform="rotate(${i * 30} 80 80)"/>`).join('')}</g><circle cx="80" cy="80" r="34" class="core"/></svg>`,
      t: `<svg viewBox="0 0 160 160" class="wr-art noon"><circle cx="92" cy="66" r="60" class="halo"/><circle cx="92" cy="66" r="30" class="core"/><path class="cloud" d="M36 118a22 22 0 0 1 6-43 30 30 0 0 1 56-6 24 24 0 0 1 30 25 20 20 0 0 1-4 40H48a20 20 0 0 1-12-16Z"/></svg>`,
      n: `<svg viewBox="0 0 160 160" class="wr-art moon"><circle cx="80" cy="80" r="66" class="halo"/>${[[28, 34, 3], [132, 40, 2.5], [124, 118, 3.5], [36, 122, 2], [20, 78, 2.5], [142, 84, 2]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="star" style="--i:${i}"/>`).join('')}<path class="core" d="M98 30a52 52 0 1 0 34 82A44 44 0 0 1 98 30Z"/></svg>`
    };
    const DS = Lg(['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], ['S', 'M', 'T', 'W', 'T', 'F', 'S']), order = [1, 2, 3, 4, 5, 6, 0], wmx = Math.max(1, ...st.wdc);
    C.push({ img: 'time', html: `<span class="wr-eye">${Lg('O teu ritmo', 'Your rhythm')}</span>${sl ? ART[sl] : ''}
      ${SL ? `<h2 class="wr-h wr-xl">${SL[1]}</h2><p>${Lg(`<b>${Math.round(st.slots[['m', 't', 'n'].indexOf(sl)] / tot * 100)}%</b> dos teus treinos foram ${SL[0]}.`, `<b>${Math.round(st.slots[['m', 't', 'n'].indexOf(sl)] / tot * 100)}%</b> of your workouts were ${SL[0]}.`)}</p>` : ''}
      <div class="wr-slots">${['m', 't', 'n'].map((k, i) => `<div class="${k === sl ? 'hi' : ''}" style="--w:${st.slots[i] / tot * 100}%;--i:${i}"><span>${[Lg('Manhã', 'Morning'), Lg('Tarde', 'Afternoon'), Lg('Noite', 'Night')][i]}</span><i><em></em></i><b>${Math.round(st.slots[i] / tot * 100)}%</b></div>`).join('')}</div>
      <div class="wr-week">${order.map((d, i) => `<div class="${d === +st.wd[0] ? 'hi' : ''}" style="--h:${Math.max(8, st.wdc[d] / wmx * 100)}%;--i:${i}"><i></i><small>${DS[d]}</small></div>`).join('')}</div>
      <p>${Lg('O teu dia preferido é', 'Your favourite day is')} <b>${DAYS_L[+st.wd[0]]}</b>.</p>` }); }
  if (st.favW || st.favE) { const w = st.favW && WMAP[st.favW[0]], e = st.favE && EX[st.favE[0]], ev = st.favE && st.favE[1];
    C.push({ img: 'fav', html: `<span class="wr-eye">${Lg('Os teus favoritos', 'Your favourites')}</span>
      ${w ? `<div class="wr-fav"><small>${Lg('Treino mais feito', 'Most done workout')}</small><h2 class="wr-h">${esc(w.name)}</h2><p>${st.favW[1]}× ${Lg('este mês', 'this month')}</p></div>` : ''}
      ${e ? `<div class="wr-fav"><div class="wr-fig" data-fig="${st.favE[0]}"></div><small>${Lg('Exercício mais feito', 'Most done exercise')}</small><h2 class="wr-h">${esc(e.name)}</h2><p>${ev.sets} ${Lg('séries', 'sets')}${ev.reps ? ` · ${ev.reps} reps` : ''}${ev.sec ? ` · ${fmtMin(Math.round(ev.sec / 60))}` : ''}</p></div>` : ''}` }); }
  const bal = Math.round(Object.keys(BM_NAMES).reduce((s, r) => s + Math.min(1, st.pct[r]) * BM_TARGET[r], 0) / Object.values(BM_TARGET).reduce((a, b) => a + b, 0) * 100);
  C.push({ img: 'body', html: `<span class="wr-eye">${Lg('O teu corpo', 'Your body')}</span><div class="wr-body">${bodySvg('f', st.pct)}${bodySvg('b', st.pct)}</div>
    <p>${Lg('Músculo mais trabalhado:', 'Most worked muscle:')} <b>${BM_NAMES[st.top]}</b> ${Lg(`(${st.topLoad} séries)`, `(${st.topLoad} sets)`)}</p>
    <p>${Lg('Equilíbrio do corpo:', 'Body balance:')} <b>${bal}%</b>${st.forgot.length ? Lg(` · ficou por treinar: <b>${st.forgot.join(', ')}</b>`, ` · not trained: <b>${st.forgot.join(', ')}</b>`) : ''}</p>` });
  if (st.w0 && st.w1 && st.w0 !== st.w1) { const dk = Math.round((st.w1.kg - st.w0.kg) * 10) / 10, good = (S.aim === 'massa') === (dk > 0) || Math.abs(dk) < .3;
    C.push({ img: 'weight', html: `<span class="wr-eye">${Lg('Peso', 'Weight')}</span><div class="wr-stat"><b class="wr-n xl">${dk > 0 ? '+' : ''}${kg(dk)}</b><span>kg</span></div>
      <p>${kg(st.w0.kg)} kg → <b>${kg(st.w1.kg)} kg</b></p><p>${good ? Lg('No caminho certo para o teu objetivo.', 'On track for your goal.') : Lg('Ajusta a alimentação nas Dicas para acertar o rumo.', 'Adjust your food in Tips to get back on track.')}</p>` }); }
  /* comparação com o mês anterior: várias métricas lado a lado + os últimos 6 meses */
  const pk = mKey(st.m ? st.y : st.y - 1, st.m ? st.m - 1 : 11), PM = MONTHS()[+pk.slice(5) - 1];
  if (st.pn) { const ps = monthStats(pk);
    const rows = [[Lg('Treinos', 'Workouts'), st.n, ps.n, v => v], [Lg('Tempo', 'Time'), st.min, ps.min, v => v >= 60 ? `${Math.floor(v / 60)}h${String(v % 60).padStart(2, '0')}` : v + 'min'], [Lg('Dias ativos', 'Active days'), st.act.size, ps.act.size, v => v],
      [Lg('Calorias', 'Calories'), st.kcal, ps.kcal, v => '~' + v.toLocaleString(LOC)], [Lg('Melhor sequência', 'Best streak'), st.best, ps.best, v => v + Lg(v === 1 ? ' dia' : ' dias', v === 1 ? ' day' : ' days')]];
    const up = rows.filter(r => r[1] > r[2]).length;
    const hist = Array.from({ length: 6 }, (_, i) => { const d = new Date(st.y, st.m - 5 + i, 1), k = mKey(d.getFullYear(), d.getMonth()); return { k, l: MONTHS()[d.getMonth()].slice(0, 3), n: S.history.filter(h => h.d.slice(0, 7) === k).length }; });
    const hx = Math.max(1, ...hist.map(h => h.n));
    C.push({ img: 'vs', html: `<span class="wr-eye">${cap(PM)} → ${cap(M)}</span>
      <h2 class="wr-h">${up >= 3 ? Lg('Mês mais forte', 'Stronger month') : up ? Lg('Quase lá', 'Almost there') : Lg('Mês mais leve', 'Lighter month')}</h2>
      <div class="wr-cmp">${rows.map(([l, a, b, f], i) => { const d = b ? Math.round((a - b) / b * 100) : a ? 100 : 0;
        return `<div class="wr-cr" style="--i:${i}"><span class="wl">${l}</span><span class="wp">${f(b)}</span><span class="wa">${ic('next')}</span><b class="wc">${f(a)}</b><em class="${a > b ? 'up' : a < b ? 'dn' : 'eq'}">${a === b ? '=' : (d > 0 ? '+' : '') + d + '%'}</em></div>`; }).join('')}</div>
      <div class="wr-hist">${hist.map((h, i) => `<div class="${h.k === st.key ? 'cur' : h.k === pk ? 'prev' : ''}" style="--h:${Math.max(6, h.n / hx * 100)}%;--i:${i}"><i data-n="${h.n || ''}"></i><small>${h.l}</small></div>`).join('')}</div>
      <p>${up >= 3 ? Lg(`Melhoraste em ${up} de 5 métricas. É assim que se evolui.`, `You improved in ${up} of 5 metrics. That is how you progress.`) : Lg('Um mês mais leve também conta. O importante é voltar.', 'A lighter month counts too. What matters is coming back.')}</p>` }); }
  const goalN = Math.max(st.n + 2, Math.min(S.goal || 3, 6) * 4);
  const tips = [st.forgot.length ? Lg(`Dá atenção a <b>${st.forgot[0]}</b>, que ficou de fora.`, `Give some attention to <b>${st.forgot[0]}</b>, which was left out.`) : Lg('Mantém o corpo todo equilibrado como até aqui.', 'Keep your whole body balanced like so far.'),
    Lg(`Tenta chegar aos <b>${goalN} treinos</b>.`, `Try to reach <b>${goalN} workouts</b>.`), st.best < 3 ? Lg('Junta 3 dias seguidos para ganhar ritmo.', 'String 3 days in a row to build momentum.') : Lg(`Bate a tua sequência de ${st.best} dias.`, `Beat your ${st.best}-day streak.`)];
  C.push({ img: 'next', html: `<span class="wr-eye">${cur ? Lg('Para o resto do mês', 'For the rest of the month') : Lg('Para', 'For') + ' ' + MONTHS()[(st.m + 1) % 12]}</span><h2 class="wr-h">${Lg('Os teus próximos passos', 'Your next steps')}</h2>
    <ol class="wr-tips">${tips.map(t => `<li><span>${t}</span></li>`).join('')}</ol>` });
  const allN = wrapMonths().map(k => S.history.filter(h => h.d.slice(0, 7) === k).length), record = st.n >= Math.max(...allN) && allN.length > 1;
  const cheer = record ? Lg('O teu melhor mês de sempre', 'Your best month ever') : st.n >= st.pn && st.pn ? Lg(`Superaste ${PM}`, `You beat ${PM}`) : Lg('Mais um mês no caminho certo', 'Another month on the right track');
  const fe = st.favE && EX[st.favE[0]], fw = st.favW && WMAP[st.favW[0]];
  const tiles = [[ic('fire'), st.n, Lg('treinos', 'workouts')], [ic('clock'), st.min >= 60 ? `${Math.floor(st.min / 60)}h<small>${String(st.min % 60).padStart(2, '0')}</small>` : st.min + '<small>min</small>', Lg('a treinar', 'training')], [ic('cal'), `${st.act.size}<small>/${st.days}</small>`, Lg('dias ativos', 'active days')],
    [ic('bolt'), '~' + st.kcal.toLocaleString(LOC), 'kcal'], [ic('trophy'), st.best, Lg('dias seguidos', 'days in a row')], [ic('layers'), `${bal}%`, Lg('equilíbrio', 'balance')]];
  C.push({ img: 'cover', fx: 'confetti', final: true, html: `<span class="wr-eye">${cap(M)} ${st.y}</span><h2 class="wr-h wr-cheer">${Lg('Parabéns', 'Well done')}${nm ? ', ' + nm : ''}!</h2><p class="wr-sub">${cheer}</p>
    <div class="wr-sum">${tiles.map(([i, v, l], j) => `<div style="--i:${j}">${i}<b>${v}</b><small>${l}</small></div>`).join('')}</div>
    <div class="wr-sum2">${fw ? `<div><small>${Lg('Treino favorito', 'Favourite workout')}</small><b>${esc(fw.name)}</b></div>` : ''}${fe ? `<div><small>${Lg('Exercício top', 'Top exercise')}</small><b>${esc(fe.name)}</b></div>` : ''}<div><small>${Lg('Músculo top', 'Top muscle')}</small><b>${BM_NAMES[st.top]}</b></div></div>
    <div class="wr-acts"><button class="btn lime" data-wrapshare>${ic('up')} ${Lg('Partilhar', 'Share')}</button><button class="btn wr-again" data-wrapgo="0">${ic('refresh')} ${Lg('Ver de novo', 'Replay')}</button></div>
` });
  WRAP_LAST = { st, M, cheer, tiles: [[st.n, Lg('treinos', 'workouts')], [fmtMin(st.min), Lg('a treinar', 'training')], [`${st.act.size}/${st.days}`, Lg('dias ativos', 'active days')], ['~' + st.kcal.toLocaleString(LOC), 'kcal'], [st.best, Lg('dias seguidos', 'days in a row')], [bal + '%', Lg('equilíbrio', 'balance')]],
    extra: [fw && [Lg('Treino favorito', 'Favourite workout'), fw.name], fe && [Lg('Exercício top', 'Top exercise'), fe.name], [Lg('Músculo top', 'Top muscle'), BM_NAMES[st.top]]].filter(Boolean) };
  try { if (!cur) localStorage.setItem('purpose.wrap', key); } catch (e) {}
  const el = $('#wrap') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'wrap', className: 'overlay' }));
  el.innerHTML = `<div class="wr" role="dialog" aria-modal="true" aria-label="${Lg('Resumo de', 'Recap of')} ${M}">
    <div class="wr-top"><div class="wr-prog">${C.map((_, i) => `<button class="wr-seg" data-wrapgo="${i}" aria-label="${Lg('Cartão', 'Card')} ${i + 1}"><span><i></i></span></button>`).join('')}</div>
    <div class="wr-tools"><button class="icon-btn wr-p" data-wrappause aria-label="${Lg('Pausar', 'Pause')}">${ic('pause')}</button><button class="icon-btn wr-x" data-wrapx aria-label="${Lg('Fechar', 'Close')}">${ic('x')}</button></div></div>
    ${C.map((c, i) => `<section class="wr-card" data-i="${i}" style="--kx:${[-3, 3, 0, -2, 2][i % 5]}%;--ky:${[2, -2, 3, -3, 0][i % 5]}%"><div class="wr-bg" style="--img:url('${wimg(c.img)}')"></div>
      <div class="wr-fx">${Array.from({ length: 14 }, (_, j) => `<i style="--x:${(j * 37) % 100}%;--s:${4 + (j * 7) % 9}px;--t:${6 + (j * 5) % 7}s;--dl:${-(j * 1.3) % 8}s"></i>`).join('')}</div>
      ${c.fx === 'confetti' ? `<div class="wr-conf">${Array.from({ length: 36 }, (_, j) => `<i style="--a:${j * 10}deg;--r:${120 + (j * 53) % 140}px;--c:${['var(--lime)', '#fff', '#9fb82a'][j % 3]};--rot:${(j * 47) % 360}deg"></i>`).join('')}</div>` : ''}
      <div class="wr-in">${c.html}</div></section>`).join('')}
    <button class="wr-nav prev" data-wrapnav="-1" aria-label="${Lg('Anterior', 'Previous')}"></button><button class="wr-nav next" data-wrapnav="1" aria-label="${Lg('Seguinte', 'Next')}"></button></div>`;
  el.hidden = false; document.body.classList.add('lock');
  el.querySelectorAll('[data-fig]').forEach(f => makeFigure(f, f.dataset.fig));
  WR = { el, i: -1, n: C.length, t: 0, dur: 6500, paused: false, last: performance.now() };
  wrapGo(0); WR.raf = requestAnimationFrame(wrapTick);
  // segurar o dedo pausa, como nas histórias
  const card = el.querySelector('.wr');
  card.addEventListener('pointerdown', ev => { if (WR && !ev.target.closest('.wr-tools')) WR.paused = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(e => card.addEventListener(e, () => { if (WR && !WR.hold) { WR.paused = false; WR.last = performance.now(); } }));
}
function wrapPause(on) {
  if (!WR) return; WR.hold = on; WR.paused = on; WR.last = performance.now();
  WR.el.querySelector('.wr').classList.toggle('paused', on);
  const b = WR.el.querySelector('.wr-p'); if (b) { b.innerHTML = ic(on ? 'play' : 'pause'); b.setAttribute('aria-label', on ? Lg('Continuar', 'Resume') : Lg('Pausar', 'Pause')); }
}
function wrapGo(i) {
  if (!WR) return; if (i >= WR.n) return closeWrap(); i = Math.max(0, i);
  const prev = WR.i; WR.i = i; WR.t = 0;
  WR.el.querySelector('.wr').classList.toggle('final', i === WR.n - 1);
  WR.el.querySelectorAll('.wr-card').forEach((c, j) => { c.classList.toggle('on', j === i); c.classList.toggle('off', j === prev && j !== i); c.classList.toggle('back', i < prev); });
  WR.el.querySelectorAll('.wr-prog span').forEach((s, j) => { s.firstChild.style.width = j < i ? '100%' : '0%'; });
  const c = WR.el.querySelector(`.wr-card[data-i="${i}"]`);
  c.querySelectorAll('.wr-n[data-to]').forEach(nb => { const to = +nb.dataset.to, t0 = performance.now();
    const st = now => { const k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3); nb.textContent = Math.round(to * e).toLocaleString(LOC); if (k < 1) requestAnimationFrame(st); };
    if (RM) nb.textContent = to.toLocaleString(LOC); else requestAnimationFrame(st); });
}
function wrapTick(now) {
  if (!WR) return;
  if (!WR.paused && !RM) { WR.t += now - WR.last; const bar = WR.el.querySelectorAll('.wr-prog span')[WR.i]; if (bar) bar.firstChild.style.width = Math.min(100, WR.t / WR.dur * 100) + '%';
    if (WR.t >= WR.dur) { if (WR.i < WR.n - 1) wrapGo(WR.i + 1); else WR.paused = true; } }
  WR.last = now; WR.raf = requestAnimationFrame(wrapTick);
}
async function wrapShare() {
  const D = WRAP_LAST; if (!D) return;
  const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  try { await document.fonts.ready; } catch (e) {}
  const DISP = '"Bricolage Grotesque", sans-serif', BODY = '"Plus Jakarta Sans", sans-serif', LIME = '#d6f53d';
  g.fillStyle = '#0b0d08'; g.fillRect(0, 0, W, H);
  await new Promise(res => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { const s = Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s; g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); res(); }; im.onerror = res; im.src = wimg('cover'); setTimeout(res, 4000); });
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(8,10,6,.78)'); gr.addColorStop(.5, 'rgba(8,10,6,.88)'); gr.addColorStop(1, 'rgba(8,10,6,.97)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  g.textAlign = 'center'; g.fillStyle = LIME; g.font = `800 34px ${BODY}`; g.fillText(`${cap(D.M).toUpperCase()} ${D.st.y}`.split('').join(String.fromCharCode(8202)), W / 2, 250);
  g.fillStyle = '#fff'; g.font = `800 112px ${DISP}`; g.fillText(Lg('Parabéns!', 'Well done!'), W / 2, 380);
  g.fillStyle = 'rgba(255,255,255,.8)'; g.font = `600 42px ${BODY}`; g.fillText(D.cheer, W / 2, 450);
  // números principais
  const cw = 440, ch = 200, gx = 40, x0 = (W - cw * 2 - gx) / 2;
  D.tiles.forEach(([v, l], i) => { const x = x0 + (i % 2) * (cw + gx), y = 530 + Math.floor(i / 2) * (ch + 28);
    g.fillStyle = 'rgba(255,255,255,.08)'; rr(x, y, cw, ch, 36); g.fill();
    g.fillStyle = i === 0 ? LIME : '#fff'; let fs = 92; do { g.font = `800 ${fs}px ${DISP}`; fs -= 4; } while (g.measureText(String(v)).width > cw - 50 && fs > 40); g.fillText(String(v), x + cw / 2, y + 112);
    g.fillStyle = 'rgba(255,255,255,.6)'; g.font = `700 32px ${BODY}`; g.fillText(l, x + cw / 2, y + 160); });
  let y = 530 + 3 * (ch + 28) + 16;
  D.extra.forEach(([l, v]) => { g.fillStyle = 'rgba(255,255,255,.08)'; rr(x0, y, cw * 2 + gx, 110, 30); g.fill();
    g.textAlign = 'left'; g.fillStyle = 'rgba(255,255,255,.6)'; g.font = `700 30px ${BODY}`; g.fillText(l, x0 + 40, y + 66); const lw = g.measureText(l).width;
    g.textAlign = 'right'; g.fillStyle = '#fff'; let fs = 40, t = v; g.font = `800 ${fs}px ${DISP}`;
    while (g.measureText(t).width > cw * 2 + gx - 120 - lw && fs > 28) { fs -= 2; g.font = `800 ${fs}px ${DISP}`; }
    while (g.measureText(t).width > cw * 2 + gx - 120 - lw && t.length > 4) t = t.slice(0, -2) + '…';
    g.fillText(t, x0 + cw * 2 + gx - 40, y + 68); g.textAlign = 'center'; y += 126; });
  // dias ativos do mês, em pontos
  const per = 16, sp = 50, dx0 = (W - (per - 1) * sp) / 2;
  for (let d = 0; d < D.st.days; d++) { const on = D.st.act.has(D.st.key + '-' + String(d + 1).padStart(2, '0'));
    g.beginPath(); g.arc(dx0 + (d % per) * sp, y + 40 + Math.floor(d / per) * sp, 17, 0, Math.PI * 2); g.fillStyle = on ? LIME : 'rgba(255,255,255,.14)'; g.fill(); }
  g.fillStyle = LIME; g.font = `800 64px ${DISP}`; g.fillText('purpose', W / 2, H - 120);
  g.fillStyle = 'rgba(255,255,255,.5)'; g.font = `600 30px ${BODY}`; g.fillText(Lg('Treina com propósito', 'Train with purpose'), W / 2, H - 70);
  let blob; try { blob = await new Promise(r => c.toBlob(r, 'image/png')); } catch (e) {}
  if (!blob) { c.toDataURL && (blob = await (await fetch(c.toDataURL())).blob()); }
  const file = new File([blob], `purpose-${D.st.key}.png`, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: 'purpose' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = file.name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  toast(Lg('Imagem guardada', 'Image saved'));
}
function closeWrap() { if (!WR) return; cancelAnimationFrame(WR.raf); WR.el.hidden = true; WR.el.innerHTML = ''; WR = null; document.body.classList.remove('lock'); if (route === 'inicio') render(); }

/* ===== Construtor de treinos ===== */
let CB = null;
/* ===== Trocar um exercício por outro parecido ===== */
// mesmo grupo muscular e que dê para fazer onde estás (em casa só exercícios sem máquinas)
function altsFor(ex, w) {
  const e = EX[ex]; if (!e) return [];
  const gym = (w && w.place === 'gym') || (!w && S.mode === 'gym');
  const ok = k => k !== ex && EX[k].group === e.group && (gym || !EX[k].place) && !WARM_ONLY.has(k);
  const ids = Object.keys(EX).filter(ok);
  // primeiro os do mesmo sítio (máquina no ginásio, peso do corpo em casa), depois os restantes
  return ids.sort((x, y) => ((EX[x].place || '') === (e.place || '') ? 0 : 1) - ((EX[y].place || '') === (e.place || '') ? 0 : 1));
}
const WARM_ONLY = new Set();
let SWAP = null;
function openSwap(idx) {
  const s = PL.steps[idx], from = s.ex, used = new Set(PL.steps.filter(x => x.k === 'work' && !x.phase).map(x => x.ex)), alts = altsFor(from, PL.w).filter(k => !used.has(k)).slice(0, 8), m = $('#modal');
  SWAP = { idx, from, keep: false };
  m.innerHTML = `<div class="modal-in picker swap" role="dialog" aria-modal="true" aria-label="Trocar exercício">
    <button class="icon-btn mclose" data-mclose aria-label="Fechar">${ic('x')}</button>
    <h2>Trocar exercício</h2>
    <p class="muted small sw-from">${Lg(`Em vez de <b>${esc(EX[from].name)}</b>, faz um destes. Trabalham a mesma zona.`, `Instead of <b>${esc(EX[from].name)}</b>, do one of these. They work the same area.`)}</p>
    <div class="pk-list">${alts.length ? alts.map((k, i) => `<button class="exrow pk-row" data-swapto="${k}"><div class="exfig" data-fig="${k}" data-phase="${i * .29}"></div>
      <div><b>${esc(EX[k].name)}</b><small>${esc(EX[k].muscles)}${EX[k].kit ? ' · ' + esc(EX[k].kit) : ''}</small></div>${ic('swap', 'chev')}</button>`).join('') : '<p class="empty">Não há outro exercício parecido para esta zona.</p>'}</div>
    <label class="sw-keep"><input type="checkbox" id="sw-keep"><span><b>Usar sempre neste treino</b><small>Da próxima vez já aparece trocado. Podes repor nos detalhes do treino.</small></span></label>
  </div>`;
  m.hidden = false; document.body.classList.add('mlock');
  m.querySelectorAll('[data-fig]').forEach(f => makeFigure(f, f.dataset.fig, { phase: +f.dataset.phase || 0 }));
}
function doSwap(to) {
  const { idx, from } = SWAP, keep = $('#sw-keep') && $('#sw-keep').checked, d = defItem(to), cur = PL.steps[idx], blk = cur.blk;
  // troca este exercício no resto do treino (as voltas ou séries que faltam), mantendo reps ou tempo quando dá
  PL.steps.forEach((s, i) => { if (i < idx || s.k !== 'work' || s.ex !== from || s.blk !== blk || s.phase) return;
    s.ex = to; if (s.mode !== d.m) { s.mode = d.m; s.amt = d.amt; s.dur = d.m === 't' ? d.amt : s.dur; } });
  if (keep && !cur.phase) { const id = blk ? PL.fw.id : PL.w.id; S.swaps = { ...(S.swaps || {}), [id]: { ...((S.swaps || {})[id] || {}), [cur.orig || from]: { ex: to, m: d.m, amt: d.amt } } }; save(); }
  SWAP = null; closeEx();
  if (PL.steps[PL.idx].k === 'work') enter(PL.idx); else drawPlayer();
  toastMsg(Lg(`Trocado por ${EX[to].name}`, `Swapped for ${EX[to].name}`));
}
function toastMsg(t) { if (typeof toast === 'function') toast(t); }
function defItem(ex) {
  const uses = WORKOUTS.filter(w => !w.custom && !/tabata|hiit/.test(w.id)).flatMap(w => w.items.filter(i => i[0] === ex));
  const it = uses.find(i => i[1] === 'r') || uses[0];
  if (it) return { ex, m: it[1], amt: typeof it[2] === 'number' ? (it[1] === 'r' ? evenR(it[2]) : it[2]) : 12, side: it[3] ? 1 : 0, sets: it[4] || 3, fresh: 1 };
  const t = ['Mobilidade'].includes(EX[ex].group) || /plank|hold|wallsit|stretch|pose/.test(ex);
  return { ex, m: t ? 't' : 'r', amt: t ? 30 : 12, side: 0, sets: 3, fresh: 1 };
}
function openBuilder(id) {
  const c = id && (S.custom || []).find(x => x.id === id);
  CB = c ? { id: c.id, name: c.name, mode: c.mode === 'sets' ? 'sets' : 'rounds', rounds: c.rounds || 3, rest: c.rest || 20, rr: c.roundRest || 60,
    items: c.items.map(i => ({ ex: i[0], m: i[1], amt: i[2], side: i[3] ? 1 : 0, sets: i[4] || 3 })) }
    : { name: '', mode: isGym() ? 'sets' : 'rounds', rounds: 3, rest: isGym() ? 90 : 20, rr: isGym() ? 120 : 60, items: [] };
  const sheet = $('#sheet'); sheet.hidden = false; document.body.classList.add('lock');
  drawBuilder(true);
  if (!RM) { sheet.classList.remove('sheet-open'); void sheet.offsetWidth; sheet.classList.add('sheet-open'); }
}
function drawBuilder(top) {
  const sheet = $('#sheet'), y = sheet.scrollTop, R = CB.mode === 'rounds';
  const seg = (key, vals, cur, fmt = v => v + ' s') => `<div class="seg cb-seg">${vals.map(v => `<button type="button" class="${v === cur ? 'on' : ''}" data-cbset="${key}:${v}">${fmt(v)}</button>`).join('')}</div>`;
  const stp = (i, k, v, lbl) => `<div class="cb-stp"><button class="ld-btn sm" data-cbinc="${i}:${k}:-1" aria-label="Menos">−</button><b>${v}</b><button class="ld-btn sm" data-cbinc="${i}:${k}:1" aria-label="Mais">+</button><small>${lbl}</small></div>`;
  const row = (it, i) => `<div class="cb-row${it.fresh ? ' new' : ''}"><div class="exfig" data-fig="${it.ex}" data-phase="${i * .3}"></div>
    <div class="cb-main"><b>${esc(EX[it.ex].name)}</b>
      <div class="cb-ctl"><div class="seg cb-mini"><button type="button" class="${it.m === 'r' ? 'on' : ''}" data-cbm="${i}:r">Reps</button><button type="button" class="${it.m === 't' ? 'on' : ''}" data-cbm="${i}:t">Tempo</button></div>
      ${stp(i, 'amt', it.amt, it.m === 't' ? 's' + (it.side ? ' / lado' : '') : 'reps' + (it.side ? ' / ' + sideW(it.ex) : ''))}${R ? '' : stp(i, 'sets', it.sets, 'séries')}</div></div>
    <div class="cb-side"><button class="icon-btn sm" data-cbmv="${i}:-1" aria-label="Subir" ${i ? '' : 'disabled'}>${ic('up')}</button><button class="icon-btn sm" data-cbmv="${i}:1" aria-label="Descer" ${i < CB.items.length - 1 ? '' : 'disabled'}>${ic('down')}</button><button class="icon-btn sm cb-rm" data-cbrm="${i}" aria-label="Tirar">${ic('trash')}</button></div></div>`;
  sheet.innerHTML = `<div class="sheet-in builder${top ? '' : ' still'}">
    <div class="cb-head"><button class="icon-btn" data-close aria-label="Voltar">${ic('back')}</button><h2>${CB.id ? 'Editar treino' : 'Criar treino'}</h2></div>
    <div class="pad">
      <label class="fld"><span>Nome do treino</span><input id="cb-name" maxlength="32" placeholder="Ex.: Braços de sábado" value="${esc(CB.name)}"></label>
      <h3>Formato</h3>
      <div class="seg cb-fmt"><button type="button" class="${R ? 'on' : ''}" data-cbmode="rounds">Circuito</button><button type="button" class="${R ? '' : 'on'}" data-cbmode="sets">Séries</button></div>
      <p class="muted small">${R ? 'Fazes todos os exercícios seguidos e repetes o circuito as voltas que escolheres.' : 'Fazes todas as séries de um exercício antes de passar ao seguinte, como no ginásio.'}</p>
      ${R ? `<div class="cb-opt"><span>Voltas</span>${stp(-1, 'rounds', CB.rounds, CB.rounds === 1 ? 'volta' : 'voltas')}</div>
        <div class="cb-opt col"><span>Descanso entre exercícios</span>${seg('rest', [10, 15, 20, 30, 45], CB.rest)}</div>
        <div class="cb-opt col"><span>Descanso entre voltas</span>${seg('rr', [30, 45, 60, 90, 120], CB.rr)}</div>`
      : `<div class="cb-opt col"><span>Descanso entre séries</span>${seg('rest', [30, 45, 60, 90, 120], CB.rest)}</div>
        <div class="cb-opt col"><span>Descanso entre exercícios</span>${seg('rr', [60, 90, 120, 150], CB.rr)}</div>`}
      <div class="sec-h"><h3>Exercícios</h3><span class="muted small">${CB.items.length}</span></div>
      <div class="cb-list">${CB.items.length ? CB.items.map(row).join('') : '<p class="empty">Ainda sem exercícios. Adiciona os que quiseres.</p>'}</div>
      <button class="btn ghost full cb-add" data-cbadd>${ic('plus')} Adicionar exercícios</button>
    </div>
    <div class="sticky"><button class="btn lime full" data-cbsave>${ic('check')} Guardar treino</button></div></div>`;
  sheet.querySelectorAll('[data-fig]').forEach(n => makeFigure(n, n.dataset.fig, { phase: +n.dataset.phase || 0 }));
  sheet.scrollTop = top ? 0 : y;
  CB.items.forEach(i => delete i.fresh);
}
function openPicker() {
  const ids = Object.keys(EX).filter(k => isGym() ? true : !EX[k].place).sort((x, y) => isGym() ? (EX[x].place === 'gym' ? 0 : 1) - (EX[y].place === 'gym' ? 0 : 1) : 0);
  const GO = ['Peito', 'Ombros', 'Tríceps', 'Costas', 'Bíceps', 'Braços', 'Pernas', 'Glúteos', 'Core', 'Cardio', 'Mobilidade'];
  const groups = [...new Set(ids.map(k => EX[k].group))].sort((x, y) => (GO.indexOf(x) + 99) % 99 - (GO.indexOf(y) + 99) % 99);
  const m = $('#modal'); let n = 0;
  m.innerHTML = `<div class="modal-in picker" role="dialog" aria-modal="true" aria-label="Escolher exercícios">
    <button class="icon-btn mclose" data-mclose aria-label="Fechar">${ic('x')}</button>
    <h2>Adicionar exercícios</h2>
    <input class="pk-search" id="pk-q" type="search" placeholder="Procurar exercício" autocomplete="off">
    <div class="pk-list">${groups.map(g => `<div class="pk-g" data-g="${esc(g)}"><h3>${esc(g)}</h3>${ids.filter(k => EX[k].group === g).map(k => `<button class="exrow pk-row${CB.items.some(x => x.ex === k) ? ' has' : ''}" data-cbpick="${k}" data-n="${esc(EX[k].name.toLowerCase())}"><div class="exfig" data-fig="${k}" data-phase="${(n++ % 7) * .29}"></div>
      <div><b>${esc(EX[k].name)}</b><small>${esc(EX[k].muscles)}</small></div><span class="pk-add"><i class="pk-n">${CB.items.filter(x => x.ex === k).length || ''}</i>${ic('plus')}</span></button>`).join('')}</div>`).join('')}</div>
    <button class="btn lime full pk-done" data-mclose>Feito</button></div>`;
  m.hidden = false; document.body.classList.add('mlock');
  m.querySelectorAll('[data-fig]').forEach(f => makeFigure(f, f.dataset.fig, { phase: +f.dataset.phase || 0 }));
}
function cbSave() {
  CB.name = ($('#cb-name') || {}).value ? $('#cb-name').value.trim() : CB.name.trim();
  if (!CB.name) { const n = $('#cb-name'); n && n.focus(); return toast(Lg('Dá um nome ao treino.', 'Give your workout a name.')); }
  if (!CB.items.length) return toast(Lg('Adiciona pelo menos um exercício.', 'Add at least one exercise.'));
  const R = CB.mode === 'rounds';
  const c = { id: CB.id || 'c' + Date.now().toString(36), name: CB.name, place: S.mode, mode: R ? undefined : 'sets', rounds: R ? CB.rounds : 1, rest: CB.rest, roundRest: CB.rr,
    items: CB.items.map(i => R ? [i.ex, i.m, i.amt, i.side] : [i.ex, i.m, i.amt, i.side, i.sets, CB.rest]), u: Date.now() };
  S.custom = [...(S.custom || []).filter(x => x.id !== c.id), c]; save(); syncCustom();
  closeSheet(true); render(); openWorkout(c.id);
}
function toast(t) {
  let el = document.querySelector('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = t; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
}
function closeSheet(instant) {
  const sh = $('#sheet'); if (sh.hidden) return;
  const done = () => { sh.hidden = true; sh.innerHTML = ''; if ($('#player').hidden) document.body.classList.remove('lock'); };
  instant ? done() : animClose(sh, 'sheet-close', done);
}

/* ===== Modal de exercício ===== */
function openEx(id) {
  const e = EX[id], m = $('#modal');
  m.innerHTML = `<div class="modal-in" role="dialog" aria-modal="true" aria-label="${esc(e.name)}">
    <button class="icon-btn mclose" data-mclose aria-label="Fechar">${ic('x')}</button>
    <div class="mfig" data-fig="${id}"></div>
    <span class="tag">${esc(e.group)}${e.place === 'gym' ? ' · Ginásio' : ''}</span><h2>${esc(e.name)}</h2><p class="muted">${esc(e.muscles)}</p>${e.kit ? `<p class="muted small ex-kit">Precisas de: ${esc(e.kit)}</p>` : ''}${e.warn ? `<p class="ex-warn">${ic('shield')}<span>${esc(e.warn)}</span></p>` : ''}
    ${hasLoad(id) && S.loads[id] ? `<div class="ex-load">${ic('dumb')}<span>Última carga <b>${kg(S.loads[id])} kg</b>${S.best[id] ? ` · recorde <b>${kg(S.best[id])} kg</b>` : ''}</span><button class="link danger sm-link" data-delbest="${id}">Apagar</button></div>` : ''}
    <h3>Como fazer</h3><ol class="cues">${e.cues.map(c => `<li>${esc(c)}</li>`).join('')}</ol>
    <div class="vars"><div><small>Mais fácil</small><p>${esc(e.easier)}</p></div><div class="hard"><small>Mais difícil</small><p>${esc(e.harder)}</p></div></div>
  </div>`;
  m.hidden = false; document.body.classList.add('mlock'); makeFigure($('.mfig', m), id);
}
function closeEx() { const m = $('#modal'); if (m.hidden) return; if (m.querySelector('.settings')) stopVoice(); if (typeof PL !== 'undefined' && PL && PL.autoPause) { PL.autoPause = false; PL.paused = false; PL.last = performance.now(); drawPlayer(); } document.body.classList.remove('mlock'); animClose(m, 'modal-close', () => { m.hidden = true; m.innerHTML = ''; }); }

/* ===== Player ===== */
let PL = null, AC = null, wakeLock = null;
function beep(f = 880, d = .12, v = .25) {
  if (!S.sound) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain();
    o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(v, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d);
    o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch (e) {}
}
// Som de fim de exercício: 3 notas a subir + vibração (diferente dos bips de contagem)
function tone(f, at, d, v, type) {
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(v, at + .015); g.gain.exponentialRampToValueAtTime(.0001, at + d);
  o.connect(g).connect(AC.destination); o.start(at); o.stop(at + d + .02);
}
function endChime() {
  try { navigator.vibrate && navigator.vibrate([220, 90, 220, 90, 400]); } catch (e) {}
  if (!S.sound) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime + .02;
    [[784, 0], [988, .13], [1318, .26]].forEach(([f, dt]) => { tone(f, t + dt, .22, .32, 'triangle'); tone(f * 2, t + dt, .18, .06, 'sine'); });
    tone(1568, t + .42, .7, .3, 'triangle'); tone(1975, t + .42, .7, .08, 'sine');
  } catch (e) {}
  if (PL) PL.chimeAt = performance.now();
}
/* Tempo-limite para exercícios por repetições */
const FAST = ['burpee', 'jumpsquat', 'jacks', 'highknees', 'climbers', 'calf', 'crunch'];
function repTime(s) {
  if (s.amt === 'MÁX') return EX[s.ex].place === 'gym' ? 45 : 50;
  const per = FAST.includes(s.ex) ? 2 : EX[s.ex].place === 'gym' ? 4 : 3;
  return Math.max(20, Math.ceil(s.amt * per * (s.side ? 2 : 1) / 5) * 5);
}
/* ===== Voz do treinador ===== */
let VOICES = [];
const coachSelected = () => !EN && S.voiceEngine === 'coach-a';
const voiceSummary = () => coachSelected() ? 'Coach A' : (pickVoice() ? esc(voiceLabel(pickVoice())) : 'Vozes do teu aparelho');
function stopVoice() {
  CoachA.stop();
  try { speechSynthesis.cancel(); } catch (e) {}
}
function coachSay(keys, force, onError) {
  if (!S.voice && !force) return;
  try { speechSynthesis.cancel(); } catch (e) {}
  return CoachA.play(keys, onError);
}
function coachMove(s) { return s ? ['moves:' + s.ex] : []; }
function coachTarget(s) {
  if (s.amt === 'MÁX') return ['targets:max'];
  const suffix = !s.side ? '' : s.mode === 't' ? '-side' : sideW(s.ex) === 'perna' ? '-leg' : '-side';
  const key = 'targets:' + s.mode + suffix + '-' + s.amt;
  return [Object.hasOwn(COACH_A_INDEX, key) ? key : 'cues:look'];
}
function coachStep(s, nx, i) {
  if (s.k === 'work') return [...(s.sets && s.set === s.sets - 1 ? ['cues:last-set'] : []), ...coachMove(s), ...coachTarget(s)];
  if (s.k === 'rest') {
    if (s.cool) return ['cues:cool'];
    if (s.set !== undefined && !s.exEnd) return ['cues:set-rest'];
    return [s.roundEnd ? 'cues:round-rest' : 'cues:rest', ...coachMove(nx)];
  }
  if (s.label === 'Aquecimento') return ['cues:warm'];
  return [i > 0 ? 'cues:warmed' : 'cues:ready', ...coachMove(nx)];
}
const trainSay = (clip, deviceLine) => coachSelected() ? coachSay(['cues:' + clip]) : say(deviceLine());
function scoreVoice(v) {
  const n = v.name.toLowerCase(), l = (v.lang || '').toLowerCase().replace('_', '-');
  let s = 0;
  if (l === (EN ? 'en-gb' : 'pt-pt')) s += 60; else if (l.startsWith(EN ? 'en' : 'pt')) s += 25; else return -999;
  if (/natural|neural|online/.test(n)) s += 45;
  if (/premium|enhanced|melhorad|aprimorad|siri/.test(n)) s += 40;
  if (/google/.test(n)) s += 20;
  if (/espeak|compact|robot/.test(n)) s -= 50;
  if (!v.localService) s += 5;
  return s;
}
function loadVoices() {
  try {
    const seen = new Set();
    VOICES = speechSynthesis.getVoices().filter(v => scoreVoice(v) > -999).sort((x, y) => scoreVoice(y) - scoreVoice(x))
      .filter(v => { const k = voiceLabel(v).toLowerCase() + '|' + (v.lang || '').toLowerCase().replace('_', '-'); if (seen.has(k)) return false; seen.add(k); return true; });
  } catch (e) { VOICES = []; }
  const sel = document.getElementById('vsel'); if (sel) sel.outerHTML = voiceSelect();
  const summary = document.getElementById('voice-title'); if (summary) summary.innerHTML = voiceSummary();
}
try { speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); } catch (e) {}
function pickVoice() {
  return VOICES.find(v => v.name === S.voiceName)
    || (S.voiceName && VOICES.find(v => voiceLabel(v) === voiceLabel({ name: S.voiceName }))) || VOICES[0];
}
const isNatural = v => v && /natural|neural|online|premium|enhanced|melhorad|aprimorad|siri|google/i.test(v.name);
function voiceLabel(v) {
  let n = v.name.replace(/\(.*?\)/g, '').replace(/^(Microsoft|Apple)\s+/i, '').split(' - ')[0].trim();
  if (/^google/i.test(v.name) || /^portugu[eê]s/i.test(n)) n = 'Google';
  n = n.replace(/\s*Online.*$/i, '').replace(/\s*(Neural|Natural)$/i, '').trim();
  return n || v.name;
}
function voiceSelect() {
  const selected = coachSelected(), cur = pickVoice();
  const coachRow = EN ? '' : `<div class="vrow ${selected ? 'on' : ''}">
    <button class="vpick" type="button" role="radio" aria-checked="${selected}" data-coach-pick>
      <span class="vradio">${ic('check')}</span>
      <span class="vinfo"><b>Coach A</b><span class="vtags"><i class="vflag">Portugal</i><i class="vnat">Treinador</i></span></span>
    </button>
    <button class="vprev" type="button" data-coach-preview aria-label="Ouvir amostra do Coach A">${ic('play')}</button>
  </div>`;
  const noVoices = VOICES.length ? '' : `<p class="muted small">O teu navegador não tem vozes em português. No Microsoft Edge ou no iPhone ficam muito melhores.</p>`;
  return `<div id="vsel" class="vlist" role="radiogroup" aria-label="Voz do treinador">${coachRow}${VOICES.map((v, i) => {
    const on = !selected && v === cur, br = /br/i.test(v.lang), name = esc(v.name);
    return `<div class="vrow ${on ? 'on' : ''}">
      <button class="vpick" role="radio" aria-checked="${on}" data-vpick="${name}">
        <span class="vradio">${ic('check')}</span>
        <span class="vinfo"><b>${esc(voiceLabel(v))}</b><span class="vtags"><i class="vflag">${br ? 'Brasil' : 'Portugal'}</i>${isNatural(v) ? '<i class="vnat">Natural</i>' : ''}${i === 0 ? '<i>Recomendada</i>' : ''}</span></span>
      </button>
      <button class="vprev" data-vprev="${name}" aria-label="Ouvir a voz ${esc(voiceLabel(v))}">${ic('play')}</button>
    </div>`; }).join('')}${noVoices}</div>`;
}
function voiceCard() {
  return `<section class="card voice-card"><div class="sec-h in"><h3>Voz do treinador</h3></div>
    ${voiceSelect()}
    ${EN ? '' : '<p class="muted small">O Coach A fala português de Portugal. Podes ouvir uma amostra ou escolher uma das vozes do aparelho.</p><p id="coach-status" class="muted small" role="status" hidden></p>'}
    <p class="muted small">As vozes vêm do teu dispositivo. As mais naturais: “Online (Natural)” no Microsoft Edge, ou no iPhone em Definições › Acessibilidade › Conteúdo falado › Vozes › Português (Portugal), descarregando uma voz “Melhorada”.</p></section>`;
}
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
function say(t, force) {
  if (!S.voice && !force) return;
  stopVoice();
  try {
    const u = new SpeechSynthesisUtterance(t), v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = LOC;
    const nat = isNatural(v);
    u.rate = nat ? 1.0 : 0.95; u.pitch = nat ? 1.0 : 1.08; u.volume = 1;
    speechSynthesis.speak(u);
  } catch (e) {}
}
// Frases do treinador
function amtSpeech(s) {
  if (EN) { if (s.mode === 't') return `${s.amt} seconds${s.side ? ' each side' : ''}`; if (s.amt === 'MÁX') return 'as many reps as you can'; return `${s.amt} reps${s.side ? ' per ' + (sideW(s.ex) === 'perna' ? 'leg' : 'side') : ''}`; }
  if (s.mode === 't') return `${s.amt} segundos${s.side ? ' de cada lado' : ''}`;
  if (s.amt === 'MÁX') return 'o máximo de repetições que conseguires';
  return `${s.amt} repetições${s.side ? ' por ' + sideW(s.ex) : ''}`;
}
function lineWork(s) {
  const n = EX[s.ex].name, a = amtSpeech(s);
  if (EN) {
    if (s.sets) {
      const ld = hasLoad(s.ex) && PL.loads[s.ex] ? ` with ${PL.loads[s.ex]} kilos` : '';
      if (s.set === 0) return pick([`${n}. ${s.sets} sets of ${a}${ld}. First set, let's go!`, `Now ${n}. First of ${s.sets} sets, ${a}${ld}.`]);
      if (s.set === s.sets - 1) return pick([`Last set of ${n}! Give it everything.`, `Last set! ${a}, all the way.`]);
      return pick([`Set ${s.set + 1} of ${s.sets}. ${a}. Come on!`, `Set ${s.set + 1}. Keep your form.`]);
    }
    if (s.r === PL.p.rounds - 1 && s.i === 0 && PL.p.rounds > 1) return pick([`Last round! Give it everything. ${n}, ${a}.`, `It's the last round, let's finish strong! ${n}, ${a}.`]);
    return pick([`Let's go! ${n}, ${a}.`, `Now, ${n}. ${a}. Come on!`, `${n}. ${a}. Push!`, `Here we go: ${n}, ${a}.`, `${n}, ${a}. Focus on your form.`]);
  }
  if (s.sets) {
    const ld = hasLoad(s.ex) && PL.loads[s.ex] ? ` com ${String(PL.loads[s.ex]).replace('.', ',')} quilos` : '';
    if (s.set === 0) return pick([`${n}. ${s.sets} séries de ${a}${ld}. Primeira série, bora!`, `Agora ${n}. Primeira de ${s.sets} séries, ${a}${ld}.`]);
    if (s.set === s.sets - 1) return pick([`Última série de ${n}! Dá tudo.`, `Última série! ${a}, até ao fim.`]);
    return pick([`Série ${s.set + 1} de ${s.sets}. ${a}. Força!`, `Série ${s.set + 1}. Mantém a técnica.`]);
  }
  const lastRound = s.r === PL.p.rounds - 1 && s.i === 0 && PL.p.rounds > 1;
  if (lastRound) return pick([`Última volta! Dá tudo. ${n}, ${a}.`, `É a última volta, vamos acabar em grande! ${n}, ${a}.`]);
  return pick([`Bora! ${n}, ${a}.`, `Agora, ${n}. ${a}. Vamos lá!`, `${n}. ${a}. Força!`, `Vamos a isso: ${n}, ${a}.`, `${n}, ${a}. Foca-te na técnica.`]);
}
function lineRest(s, nx) {
  const n = EX[nx.ex].name;
  if (EN) {
    if (s.set !== undefined && !s.exEnd) return pick([`Good set! Rest ${s.dur} seconds.`, `Well done. Recover, next is set ${s.set + 2}.`, `That's it! Breathe and get ready for the next set.`]);
    if (s.exEnd) return pick([`${EX[s.ex || PL.steps[PL.idx - 1].ex].name} done! Next up, ${n}. Set up your weight.`, `Exercise finished. Next is ${n}, adjust the weight.`]);
    if (s.roundEnd) return pick([`Round ${s.r + 1} done! Have some water. Next, ${n}.`, `Great round! Recover well. Then ${n}.`]);
    return pick([`Nice! Breathe. Next, ${n}.`, `Well done. Rest a little, then ${n}.`, `That's it! Now recover. Next: ${n}.`, `Good work. Deep breath, next up ${n}.`]);
  }
  if (s.set !== undefined && !s.exEnd) return pick([`Boa série! Descansa ${s.dur} segundos.`, `Muito bem. Recupera, a seguir é a série ${s.set + 2}.`, `Isso! Respira fundo e prepara a próxima série.`]);
  if (s.exEnd) return pick([`${EX[s.ex || PL.steps[PL.idx - 1].ex].name} feito! A seguir, ${n}. Prepara a carga.`, `Exercício terminado. Agora vem ${n}, ajusta o peso.`]);
  if (s.roundEnd) return pick([`Volta ${s.r + 1} feita! Bebe um pouco de água. A seguir, ${n}.`, `Grande volta! Recupera bem. Depois vem ${n}.`]);
  return pick([`Boa! Respira. A seguir, ${n}.`, `Muito bem. Descansa um pouco, depois vem ${n}.`, `Isso mesmo! Agora recupera. Próximo: ${n}.`, `Bom trabalho. Respira fundo, a seguir temos ${n}.`]);
}
/* passos de um bloco de treino: séries (ginásio/força), Tabata (cada exercício 8 × 20 s/10 s seguidos) ou circuito por voltas */
function blockSteps(p, tag) {
  const out = [];
  if (p.gym) p.items.forEach((it, i) => {
    for (let s = 0; s < it.sets; s++) {
      out.push({ k: 'work', ...it, ...tag, r: 0, i, set: s });
      const lastSet = s === it.sets - 1, lastEx = i === p.items.length - 1;
      if (!(lastSet && lastEx)) out.push({ k: 'rest', dur: lastSet ? Math.max(p.rr, it.rest) : it.rest, r: 0, i, set: s, exEnd: lastSet });
    }
  });
  else if (p.tabata) p.items.forEach((it, i) => {
    for (let r = 0; r < p.rounds; r++) {
      out.push({ k: 'work', ...it, ...tag, r, i, tb: 1, TB: p.items.length });
      const lastR = r === p.rounds - 1, lastEx = i === p.items.length - 1;
      if (!(lastR && lastEx)) out.push(lastR ? { k: 'rest', dur: p.rr, r, i, label: 'Próximo bloco', roundEnd: true } : { k: 'rest', dur: p.rest, r, i });
    }
  });
  else for (let r = 0; r < p.rounds; r++) p.items.forEach((it, i) => {
    out.push({ k: 'work', ...it, ...tag, r, i });
    const last = i === p.items.length - 1;
    if (!(last && r === p.rounds - 1)) out.push({ k: 'rest', dur: last ? p.rr : p.rest, r, i, roundEnd: last });
  });
  return out;
}
function startWorkout(id, fin) {
  const w = WMAP[id], L = lvl(), p = plan(w, L), fw = fin && WMAP[fin] && fin !== id ? WMAP[fin] : null;
  const extra = !noExtras(w);
  const steps = [];
  if (extra && S.warm) {
    steps.push({ k: 'ready', dur: 6, label: 'Aquecimento' });
    warmFor(w).items.forEach(([ex, s, side]) => steps.push({ k: 'work', ex, mode: 't', amt: side ? s / 2 : s, side: !!side, phase: 'warm' }));
    steps.push({ k: 'ready', dur: 12, label: 'Aquecido! Agora a sério', main: true });
  } else steps.push({ k: 'ready', dur: 10, main: true });
  blockSteps(p, {}).forEach(x => steps.push(x));
  /* parte final do treino de hoje (core ou cardio), seguida sem sair do treino */
  if (fw) {
    const q = plan(fw, L);
    steps.push({ k: 'rest', dur: 45, label: 'Agora: ' + fw.name });
    blockSteps(q, { blk: fw.name, R: q.rounds, N: q.items.length }).forEach(x => steps.push(x));
  }
  if (extra && S.cool) {
    steps.push({ k: 'rest', dur: 10, label: 'Treino feito! Vamos alongar', cool: true });
    COOLDOWN.forEach(([ex, s, side]) => steps.push({ k: 'work', ex, mode: 't', amt: side ? s / 2 : s, side: !!side, phase: 'cool' }));
  }
  PL = { w, fw, L, p, steps, idx: 0, left: 0, el: 0, paused: false, t0: Date.now(), last: performance.now(), workCount: steps.filter(s => s.k === 'work' && !s.phase).length, done: { reps: {}, sec: {} }, loads: {}, prs: [], log: {} };
  closeSheet(true);
  $('#player').hidden = false; document.body.classList.add('lock');
  requestWake();
  if (coachSelected() && S.voice) CoachA.prepare().catch(() => {});
  beep(660, .05, .01);
  enter(0);
  if (!PL.timer) PL.timer = setInterval(tick, 200);
}
function nextWorkIdx(from) { for (let i = from; i < PL.steps.length; i++) if (PL.steps[i].k === 'work') return i; return -1; }
function countDone() {
  const s = PL.steps[PL.idx]; if (!s || s.k !== 'work' || s.phase || s.counted) return; s.counted = 1;
  if (s.mode === 'r') {
    const got = s.got ?? (s.amt === 'MÁX' ? 12 : s.amt);
    PL.done.reps[s.ex] = (PL.done.reps[s.ex] || 0) + got * (s.side ? 2 : 1);
    if (s.sets) logSet(s, got);
  } else {
    const done = Math.round(s.amt * (s.side ? 2 : 1) - Math.max(0, PL.left)); PL.done.sec[s.ex] = (PL.done.sec[s.ex] || 0) + done;
    if (s.sets) logSet(s, Math.round(done / (s.side ? 2 : 1)));
  }
}
function logSet(s, got) {
  const L = PL.log[s.ex] = PL.log[s.ex] || { ex: s.ex, mode: s.mode, base: s.base, target: s.amt, top: s.top, sets: s.sets, got: [], load: null };
  L.got.push(got); if (hasLoad(s.ex)) L.load = curLoad(s.ex);
}
/* depois do treino: atualiza os alvos e devolve o que muda na próxima vez */
function applyProgress() {
  const out = [];
  for (const id in PL.log) {
    const L = PL.log[id], P = Object.assign({}, progOf(id)), name = EX[id].name, u = s => s + (L.mode === 't' ? ' s' : ' reps');
    if (L.target === 'MÁX') { const m = Math.max(...L.got); if (m > (P.max || 0)) { if (P.max) out.push({ id, up: 1, txt: `${name}: novo máximo, ${m} reps` }); P.max = m; } S.prog[id] = Object.assign(P, { u: Date.now() }); continue; }
    if (L.got.length < L.sets) continue;                       // treino incompleto neste exercício: não mexe
    const ok = L.got.every(g => g >= L.target);
    if (!ok) { out.push({ id, txt: `${name}: mantém ${u(L.target)} (fizeste ${L.got.join(', ')})` }); continue; }
    const step = L.mode === 't' ? 5 : isGymEx(id) || L.target < 15 ? 1 : 2;
    let next = L.target + step;
    if (next > L.top) {
      if (isGymEx(id)) {
        if (L.load) { P.sug = Math.round((L.load + loadInc(id)) * 4) / 4; P.dt = 0; out.push({ id, up: 2, txt: `${name}: sobe para ${kg(P.sug)} kg (${u(L.base)})` }); }
        else { P.dt = L.top - L.base; out.push({ id, up: 1, txt: `${name}: topo da faixa, regista a carga para subir` }); }
      } else if ((P.st || 0) < 2) {
        P.st = (P.st || 0) + 1; P.dt = 0;
        out.push({ id, up: 2, txt: `${name}: nova etapa! ${P.st === 1 ? 'Agora desce em 3 s' : 'Passa à versão difícil'}, ${u(L.base)}` });
      } else { P.dt = L.top - L.base; out.push({ id, up: 1, txt: `${name}: no máximo do programa, ${u(L.top)}` }); }
    } else { P.dt = next - L.base; if (isGymEx(id) && L.load) P.sug = L.load; out.push({ id, up: 1, txt: `${name}: ${u(next)}${isGymEx(id) && L.load ? ` com ${kg(L.load)} kg` : ''} (+${step})` }); }
    S.prog[id] = Object.assign(P, { u: Date.now() });
  }
  return out.sort((x, y) => (y.up || 0) - (x.up || 0));
}
function enter(i) {
  if (coachSelected()) CoachA.stop();
  if (PL.steps[PL.idx] && i > PL.idx) countDone();
  if (i >= PL.steps.length) return finish();
  PL.idx = i; const s = PL.steps[i];
  PL.left = s.k === 'work' ? (s.mode === 't' ? s.amt * (s.side ? 2 : 1) : Infinity) : s.dur; PL.el = 0; PL.beeped = {};
  drawPlayer();
  const nx = PL.steps[nextWorkIdx(i)];
  if (s.k === 'work') { const late = PL.chimeAt && performance.now() - PL.chimeAt < 1200; late ? setTimeout(() => beep(1046, .25), 900) : beep(1046, .25); if (coachSelected()) return coachSay(coachStep(s, nx, i)); say(s.phase ? (EN ? `${EX[s.ex].name}. ${s.amt * (s.side ? 2 : 1)} seconds${s.side ? ', switch sides halfway' : ''}. ${s.phase === 'warm' ? pick(['Easy, just warming up.', 'Light pace.', 'Loosen up.']) : pick(['Breathe deeply and relax.', 'Slowly, no forcing.', 'Let your body loosen.'])}` : `${EX[s.ex].name}. ${s.amt * (s.side ? 2 : 1)} segundos${s.side ? ', troca de lado a meio' : ''}. ${s.phase === 'warm' ? pick(['Com calma, só para aquecer.', 'Ritmo leve.', 'Solta o corpo.']) : pick(['Respira fundo e relaxa.', 'Devagar, sem forçar.', 'Deixa o corpo soltar.'])}`) : lineWork(s)); }
  else if (coachSelected()) return coachSay(coachStep(s, nx, i));
  else if (s.k === 'rest') { say(s.cool ? pick(Lg(['Treino feito, mandaste bem! Agora vamos alongar dois minutos.', 'Acabaste a parte dura! Bora alongar para recuperar melhor.'], ['Workout done, great job! Now two minutes of stretching.', "You finished the hard part! Let's stretch to recover better."])) : lineRest(s, nx)); }
  else if (s.label === 'Aquecimento') say(pick(Lg(['Olá! Vamos começar com dois minutos de aquecimento.', 'Bora treinar! Primeiro, um aquecimento rápido.'], ["Hi! Let's start with a two-minute warm-up.", "Let's train! First, a quick warm-up."])));
  else if (i > 0) say(pick(Lg([`Corpo quente, boa! Agora começa o treino a sério. Primeiro: ${EX[nx.ex].name}.`, `Aquecimento feito. Prepara-te para ${EX[nx.ex].name}.`], [`Warmed up, nice! Now the real workout starts. First: ${EX[nx.ex].name}.`, `Warm-up done. Get ready for ${EX[nx.ex].name}.`])));
  else say(pick(Lg([`Olá! Prepara-te, começamos com ${EX[nx.ex].name}.`, `Vamos treinar! Primeiro exercício: ${EX[nx.ex].name}. Põe-te em posição.`], [`Hi! Get ready, we start with ${EX[nx.ex].name}.`, `Let's train! First exercise: ${EX[nx.ex].name}. Get into position.`])));
}
function tick() {
  if (!PL) return; const now = performance.now(), dt = (now - PL.last) / 1000; PL.last = now;
  if (PL.paused) return;
  const s = PL.steps[PL.idx];
  PL.el += dt; PL.left -= dt; const c = Math.ceil(PL.left);
  if (c <= 3 && c > 0 && !PL.beeped[c]) { PL.beeped[c] = 1; beep(740, .1); }
  if (s.k === 'work' && s.mode === 't' && s.side && !PL.beeped.half && PL.left <= s.amt) { PL.beeped.half = 1; beep(880, .2); trainSay('switch', () => pick(Lg(['Troca de lado!', 'Agora o outro lado.'], ['Switch sides!', 'Now the other side.']))); }
  if (s.k === 'work' && !s.side && !s.phase) {
    const tot = s.mode === 't' ? s.amt : s.tdur;
    if (tot >= 30 && !PL.beeped.mid && PL.left <= tot / 2) { PL.beeped.mid = 1; trainSay('half', () => pick(Lg(['Metade feita, aguenta!', 'Já vais a meio, continua!', 'Boa, metade! Não pares.'], ['Halfway, hang in there!', "You're halfway, keep going!", "Nice, halfway! Don't stop."]))); }
    if (tot >= 25 && !PL.beeped.ten && PL.left <= 10.5) { PL.beeped.ten = 1; trainSay('ten', () => pick(Lg(['Últimos dez segundos!', 'Só mais dez, força!', 'Dez segundos, dá tudo!'], ['Last ten seconds!', 'Just ten more, push!', 'Ten seconds, give it all!']))); }
  }
  if (s.k === 'rest' && !s.cool && !PL.beeped.go && PL.left <= 5.5 && s.dur > 8) { PL.beeped.go = 1; trainSay('prepare', () => pick(Lg(['Prepara-te.', 'Em posição.', 'Vamos voltar.'], ['Get ready.', 'In position.', "Here we go again."]))); }
  if (PL.left <= 0) { if (s.k === 'work') { endChime(); commitLoad(); } enter(PL.idx + 1); return; }
  updT();
}
const fmt = s => { s = Math.max(0, Math.ceil(s)); return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : String(s); };
function updT() {
  const s = PL.steps[PL.idx], n = $('#pl-num'); if (!n) return;
  if (s.k === 'work' && s.mode === 'r') return;
  else { const v = fmt(PL.left); if (n.textContent !== v) { n.textContent = v; if (!RM) { n.classList.remove('tick'); void n.offsetWidth; n.classList.add('tick'); } } }
  const bar = $('#pl-ring'); if (bar) { const tot = s.k === 'work' ? (s.mode === 'r' ? s.tdur : s.amt * (s.side ? 2 : 1)) : s.dur; bar.style.setProperty('--p', Math.max(0, PL.left / tot)); }
}
function drawPlayer() {
  const P = PL, s = P.steps[P.idx], root = $('#player');
  const doneWork = P.steps.slice(0, P.idx).filter(x => x.k === 'work').length;
  const wi = s.k === 'work' ? s : P.steps[nextWorkIdx(P.idx)];
  const phase = wi && wi.phase;
  const sub = phase === 'warm' ? 'Aquecimento' : phase === 'cool' ? 'Alongamento final' : (wi && wi.blk ? wi.blk + ' · ' : '') + (wi && wi.sets ? `Exercício ${wi.i + 1}/${wi.N || P.p.items.length} · Série ${wi.set + 1}/${wi.sets}` : wi && wi.tb ? `Bloco ${wi.i + 1}/${wi.TB} · Ronda ${wi.r + 1}/8` : `Volta ${(wi ? wi.r : 0) + 1}/${wi && wi.R || P.p.rounds}`);
  const head = `<div class="pl-top"><button class="icon-btn" data-quit aria-label="Sair do treino">${ic('x')}</button>
      <div class="pl-title"><b>${esc(P.w.name)}</b><small>${sub} · ${P.L.label}</small></div>
      <div class="pl-tog"><button class="icon-btn ${S.voice ? '' : 'off'}" data-voice aria-label="Voz">${ic('voice')}</button><button class="icon-btn ${S.sound ? '' : 'off'}" data-sound aria-label="Som">${ic(S.sound ? 'sound' : 'mute')}</button></div></div>
    <div class="pl-prog">${P.steps.filter(x => x.k === 'work').map((x, i) => `<span class="${x.phase ? 'ph ' : ''}${i < doneWork ? 'd' : i === doneWork && s.k === 'work' ? 'c' : ''}"></span>`).join('')}</div>`;
  const skipPhase = phase ? `<button class="link skip" data-skipphase>${phase === 'warm' ? 'Saltar aquecimento' : 'Terminar já'}</button>` : '';
  let body;
  if (s.k === 'work') {
    const e = EX[s.ex];
    body = `<div class="pl-stage" data-fig="${s.ex}"></div>
      <div class="pl-info"><span class="eyebrow">${esc(e.muscles)}</span><div class="pl-name"><h2>${esc(e.name)}</h2><div class="pl-acts">${s.phase ? '' : `<button class="pl-how" data-swap="${P.idx}" aria-label="Trocar ${esc(e.name)} por outro parecido">${ic('swap')}<span>Trocar</span></button>`}<button class="pl-how" data-exinfo="${s.ex}" aria-label="Como fazer ${esc(e.name)}">${ic('info')}<span>Como fazer</span></button></div></div>
      ${s.mode === 't' ? `<div class="pl-big"><span id="pl-num">${fmt(P.left)}</span><small>segundos${s.side ? ' · troca a meio' : ''}</small></div>
         <div class="pl-bar" id="pl-ring" style="--p:1"><i></i></div>`
        : `<div class="pl-big"><span id="pl-num">${s.amt === 'MÁX' ? 'MÁX' : s.amt}</span><small>${s.amt === 'MÁX' ? 'reps até à falha' : 'repetições'}${s.side ? ' por ' + sideW(s.ex) : ''}</small></div>
         <small class="pl-hint">Quando acabares, carrega em <b>Feito</b>.</small>`}
      ${s.sets ? `<div class="setdots">${Array.from({ length: s.sets }, (_, j) => `<span class="${j < s.set ? 'd' : j === s.set ? 'c' : ''}"></span>`).join('')}<small>Série ${s.set + 1} de ${s.sets}</small></div>` : ''}
      ${s.st ? `<p class="pl-stage-tag">${ic('bolt')}<span>Etapa ${s.st + 1}: ${esc(STAGE_TXT(s.ex, s.st))}</span></p>` : ''}
      ${s.sets && hasLoad(s.ex) ? loadBox(s.ex) : ''}<ol class="pl-cues">${e.cues.map(c => `<li>${esc(c)}</li>`).join('')}</ol></div>
      <div class="pl-ctrl"><button class="btn ghost" data-prev>${ic('back')} Anterior</button>
        ${s.mode === 'r' ? `<button class="btn lime" data-next>${ic('check')} Feito</button>` : `<button class="btn lime" data-pause>${P.paused ? ic('play') + ' Retomar' : ic('pause') + ' Pausa'}</button>`}
      </div>${skipPhase || '<button class="link skip" data-skip>Passar exercício</button>'}`;
  } else {
    const n = P.steps[nextWorkIdx(P.idx)], e = EX[n.ex];
    body = `<div class="rest-box on-lime"><span class="eyebrow">${s.label || (s.k === 'ready' ? 'Prepara-te' : s.roundEnd ? 'Fim da volta ' + (s.r + 1) : s.exEnd ? 'Troca de exercício' : s.set !== undefined ? 'Descanso entre séries' : 'Descanso')}</span>
      <div class="rest-num" id="pl-num">${fmt(P.left)}</div>
      <div class="pl-bar dark" id="pl-ring" style="--p:1"><i></i></div>
      <div class="rest-btns"><button class="btn dark" data-add>+15 s</button><button class="btn dark" data-pause>${P.paused ? 'Retomar' : 'Pausa'}</button><button class="btn dark" data-next>Saltar</button></div></div>
      <div class="up-next"><div class="exfig" data-fig="${n.ex}"></div><div><small>A seguir</small><b>${esc(e.name)}</b><span>${amtTxt(n)}</span></div>
      <div class="un-acts">${n.phase ? '' : `<button class="link un-a" data-swap="${nextWorkIdx(P.idx)}">${ic('swap')}<span>Trocar</span></button>`}<button class="link un-a" data-exinfo="${n.ex}">${ic('info')}<span>Como fazer</span></button></div></div>${n.phase === 'warm' ? '<button class="link skip" data-skipphase>Saltar aquecimento</button>' : ''}`;
  }
  const same = root.dataset.step === String(P.idx); root.dataset.step = P.idx;
  root.innerHTML = `<div class="pl-in ${s.k} ${same ? '' : 'step-in'}">${head}${body}</div>`;
  root.querySelectorAll('[data-fig]').forEach(x => makeFigure(x, x.dataset.fig));
  updT();
}
function repBox(s) {
  if (s.got == null) s.got = s.amt === 'MÁX' ? (progOf(s.ex).max || 10) : s.amt;
  const last = progOf(s.ex).max;
  return `<div class="repbox"><span>Quantas fizeste?${s.amt === 'MÁX' && last ? ` <small>Recorde: ${last}</small>` : ''}</span>
    <div class="rb-ctl"><button class="ld-btn sm" data-rep="-1" aria-label="Menos uma">−</button><b id="rep-v">${s.got}</b><button class="ld-btn sm" data-rep="1" aria-label="Mais uma">+</button></div></div>`;
}
function curLoad(id) { return PL.loads[id] ?? S.loads[id] ?? null; }
function loadBox(id) {
  const v = curLoad(id), last = S.loads[id], best = S.best[id];
  return `<div class="loadbox"><button class="ld-btn" data-load="-1" aria-label="Menos carga">−</button>
    <div class="ld-v"><label class="sr" for="ld-val">Carga em kg</label><input id="ld-val" type="text" inputmode="decimal" autocomplete="off" placeholder="—" value="${v == null ? '' : kg(v)}"><span>kg</span>
      <small>${last ? `Última vez: ${kg(last)} kg${best ? ` · recorde ${kg(best)} kg` : ''}` : 'Escreve a carga que vais usar'}</small></div>
    <button class="ld-btn" data-load="1" aria-label="Mais carga">+</button></div>`;
}
function commitLoad() {
  const s = PL && PL.steps[PL.idx]; if (!s || s.k !== 'work' || !s.sets || !hasLoad(s.ex)) return;
  const v = curLoad(s.ex); if (v == null || !(v > 0)) return; PL.loads[s.ex] = v;
  const prevBest = S.best[s.ex];
  if (prevBest !== undefined && v > prevBest && !PL.prs.includes(s.ex)) { PL.prs.push(s.ex); S.prs++; beep(1318, .2); trainSay('record', () => pick(Lg([`Novo recorde em ${EX[s.ex].name}!`, `Recorde pessoal! ${String(v).replace('.', ',')} quilos.`], [`New record on ${EX[s.ex].name}!`, `Personal record! ${v} kilos.`]))); }
  if (prevBest === undefined || v > prevBest) S.best[s.ex] = v;
  S.loads[s.ex] = v; save();
}
function finish() {
  stopVoice();
  clearInterval(PL.timer);
  const min = Math.max(1, Math.round((Date.now() - PL.t0) / 60000)), kcal = Math.round(min * PL.w.rate);
  countDone();
  /* só conta se fizeste mesmo o treino: pelo menos 60 % dos exercícios principais (sem os passados à frente) */
  const main = PL.steps.filter(s => s.k === 'work' && !s.phase), did = main.filter(s => s.counted && !s.skipped).length;
  if (main.length && did / main.length < .6) {
    const w = PL.w; releaseWake(); PL = null;
    $('#player').innerHTML = `<div class="pl-in fin-no"><div class="fn-ic">${ic('x')}</div><h2>Treino não concluído</h2>
      <p class="muted">Fizeste ${did} de ${main.length} exercícios de ${esc(w.name)}. Para contar para a semana, a sequência e as medalhas, tens de fazer pelo menos ${Math.ceil(main.length * .6)}.</p>
      <button class="btn lime full" data-endclose>Fechar</button></div>`;
    return;
  }
  const progMsgs = [];
  for (const k in PL.done.reps) S.totals.reps[k] = (S.totals.reps[k] || 0) + PL.done.reps[k];
  for (const k in PL.done.sec) S.totals.sec[k] = (S.totals.sec[k] || 0) + PL.done.sec[k];
  S.history.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), d: today(), w: PL.w.id, wn: PL.w.custom ? PL.w.name : undefined, min, kcal, lvl: PL.L.label, lv: PL.L.id, h: new Date().getHours() });
  const fresh = achievements().filter(a => a.done && !S.unlocked.includes(a.id));
  fresh.forEach(a => S.unlocked.push(a.id)); save();
  beep(1046, .15); setTimeout(() => beep(1318, .3), 160); if (coachSelected()) coachSay(['cues:finish', ...(fresh.length ? ['cues:medal'] : [])]); else say(pick(Lg(['Treino terminado! Mandaste muito bem.', 'Acabou! Excelente trabalho hoje.', 'Parabéns, treino feito! Cada dia conta.'], ['Workout finished! You did great.', 'Done! Excellent work today.', 'Well done, workout complete! Every day counts.'])) + (fresh.length ? Lg(` E desbloqueaste ${fresh.length > 1 ? fresh.length + ' medalhas novas' : 'a medalha ' + fresh[0].name}!`, ` And you unlocked ${fresh.length > 1 ? fresh.length + ' new medals' : 'the ' + trS(fresh[0].name) + ' medal'}!`) : ''));
  const n = PL.workCount, prs = PL.prs, stk = streak(), wname = PL.w.name;
  const word = 'Parabéns!';
  const letters = [...word].map((ch, i) => `<span style="--l:${i}">${ch}</span>`).join('');
  const dstr = (s => s.charAt(0).toUpperCase() + s.slice(1))(new Date().toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' }));
  const stat = (v, lbl, pre = '') => `<div class="f-st"><b>${pre}<span data-to="${v}">${RM ? v : 0}</span></b><small>${lbl}</small></div>`;
  let k = 0; const nx = () => `style="--d:${k++}"`;
  $('#player').innerHTML = `<div class="fin2" role="dialog" aria-modal="true" aria-label="Treino concluído">
    <div class="f-in">
      <div class="f-top"><span class="f-eye">Treino concluído</span><span class="f-date">${esc(dstr)}</span></div>
      <div class="f-hero">
        <div class="f-ring" aria-hidden="true">
          <i class="f-pulse"></i><i class="f-pulse p2"></i>
          <svg viewBox="0 0 160 160"><circle class="trk" cx="80" cy="80" r="70"/><circle class="arc" cx="80" cy="80" r="70"/></svg>
          <div class="f-disk"><svg viewBox="0 0 48 48"><path d="M13 25l8 8 15-17"/></svg></div>
        </div>
        <h1 class="f-h" aria-label="${word}">${letters}</h1>
        <p class="f-sub f-up" ${nx()}>Terminaste <b>${esc(wname)}</b>.<br>A constância é o que te vai definir.</p>
      </div>
      <div class="f-stats f-up" ${nx()}>${stat(min, 'minutos')}${stat(n, n === 1 ? 'série' : 'séries')}${stat(kcal, 'kcal', '~')}</div>
      ${stk > 1 ? `<div class="f-chip f-up" ${nx()}>${ic('fire')}<span><b>${stk} dias seguidos</b> a treinar</span></div>` : ''}
      ${prs.length ? `<div class="f-chip f-up" ${nx()}>${ic('trophy')}<span><b>${prs.length > 1 ? prs.length + ' recordes novos' : 'Recorde novo'}</b> · ${prs.map(x => esc(EX[x].name) + ' ' + kg(S.best[x]) + ' kg').join(', ')}</span></div>` : ''}
      ${fresh.length ? `<div class="f-ach f-up" ${nx()}><span class="f-eye">${fresh.length > 1 ? 'Novas medalhas' : 'Nova medalha'}</span>${fresh.map(a => `<div class="na">${medal(a)}<div><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div></div>`).join('')}</div>` : ''}
      ${progMsgs.length ? `<div class="f-prog f-up" ${nx()}><span class="f-eye">Na próxima vez</span>${progMsgs.slice(0, 6).map(m => `<div class="fp-row ${m.up === 2 ? 'big' : m.up ? 'up' : ''}">${ic(m.up ? 'up' : 'dot')}<span>${esc(m.txt)}</span></div>`).join('')}</div>` : ''}
      <div class="f-foot f-up" ${nx()}><p>Agora: proteína nas próximas horas e 7–9 h de sono.</p><button class="btn dark full" data-endclose>Fechar</button></div>
    </div>
  </div>`;
  releaseWake(); PL = null;
  try { navigator.vibrate && navigator.vibrate([30, 60, 40]); } catch (e) {}
  if (!RM) {
    setTimeout(() => {
      const r = $('#player .f-ring'); const b = r && r.getBoundingClientRect();
      confetti({ cols: ['#141900', '#ffffff', '#3d4a00', '#f6ffd0'], x: b ? b.left + b.width / 2 : innerWidth / 2, y: b ? b.top + b.height / 2 : innerHeight * .35 });
    }, 1250);
    setTimeout(() => document.querySelectorAll('#player [data-to]').forEach(el => {
      const to = +el.dataset.to, t0 = performance.now(), D = 900;
      (function f(now) { const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(f); })(t0);
    }), 1350);
  }
}
/* ecrã sempre ligado durante o treino: Wake Lock API e, como reserva (iPhone mais antigo / app no ecrã principal), um vídeo mudo em ciclo */
const NOSLEEP_MP4 = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMvbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAll0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAHRbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABfG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAATxzdGJsAAAAvHN0c2QAAAAAAAAAAQAAAKxhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAAMmF2Y0MBZAAK/+EAF2dkAAqs2V7ARAAAAwAEAAADAAg8SJZYAQAEaO+Py/34+AAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAALSAAAC0gAAAAYc3R0cwAAAAAAAAABAAAAAgAAQAAAAAAUc3RzcwAAAAAAAAABAAAAAQAAABxzdHNjAAAAAAAAAAEAAAABAAAAAgAAAAEAAAAcc3RzegAAAAAAAAAAAAAAAgAAAsYAAAAMAAAAFHN0Y28AAAAAAAAAAQAAA18AAABidWR0YQAAAFptZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAAC1pbHN0AAAAJal0b28AAAAdZGF0YQAAAAEAAAAATGF2ZjYwLjE2LjEwMAAAAAhmcmVlAAAC2m1kYXQAAAKsBgX//6jcRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY0IHIzMTA4IDMxZTE5ZjkgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDIzIC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MSByZWY9MSBkZWJsb2NrPTE6MDowIGFuYWx5c2U9MHgzOjB4MTEzIG1lPWhleCBzdWJtZT0yIHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTAgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0wIDh4OGRjdD0xIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PTAgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MyBiX3B5cmFtaWQ9MiBiX2FkYXB0PTEgYl9iaWFzPTAgZGlyZWN0PTEgd2VpZ2h0Yj0xIG9wZW5fZ29wPTAgd2VpZ2h0cD0xIGtleWludD0yNTAga2V5aW50X21pbj0xIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9MTAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAAEmWIhAAW/+x/wlV/0QKRHm1/8QAAAAhBmiEYgr/+8A==';
let wakeVid = null;
function wakeVideo() {
  try {
    if (!wakeVid) {
      wakeVid = document.createElement('video');
      wakeVid.setAttribute('playsinline', ''); wakeVid.setAttribute('muted', ''); wakeVid.muted = true; wakeVid.loop = true;
      wakeVid.setAttribute('aria-hidden', 'true');
      wakeVid.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';
      wakeVid.src = NOSLEEP_MP4; document.body.appendChild(wakeVid);
    }
    const p = wakeVid.play(); p && p.catch && p.catch(() => {});
  } catch (e) {}
}
function requestWake() {
  if (!PL) return;
  let ok = false;
  try {
    if (navigator.wakeLock) {
      navigator.wakeLock.request('screen').then(l => {
        wakeLock = l; ok = true;
        if (wakeVid) wakeVid.pause();
        l.addEventListener && l.addEventListener('release', () => { if (wakeLock === l) wakeLock = null; });
      }).catch(() => wakeVideo());
      setTimeout(() => { if (!ok && PL) wakeVideo(); }, 1500);
    } else wakeVideo();
  } catch (e) { wakeVideo(); }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && PL && !wakeLock) requestWake(); });
function releaseWake() { try { wakeLock && wakeLock.release(); } catch (e) {} wakeLock = null; try { wakeVid && wakeVid.pause(); } catch (e) {} }
function quitPlayer() { if (PL) clearInterval(PL.timer); PL = null; stopVoice(); releaseWake(); $('#player').hidden = true; $('#player').innerHTML = ''; document.body.classList.remove('lock'); render(); }

function confirmBox(o) {
  const c = $('#confirm');
  c.innerHTML = `<div class="confirm-in ${o.danger ? 'danger' : ''}" role="alertdialog" aria-modal="true" aria-labelledby="cf-t" aria-describedby="cf-d">
    <div class="cf-icon">${ic(o.icon || 'x')}</div>
    <h3 id="cf-t">${esc(o.title)}</h3>
    <p id="cf-d">${esc(o.text)}</p>
    ${o.progress != null ? `<div class="cf-prog"><div class="cf-prog-h"><span>${esc(o.progLabel)}</span><b>${Math.round(o.progress * 100)}%</b></div><div class="mini-bar"><i style="width:${o.progress * 100}%"></i></div></div>` : ''}
    <div class="cf-btns"><button class="btn cf-yes" data-cyes>${esc(o.yes)}</button><button class="btn cf-no" data-cno>${esc(o.no || 'Cancelar')}</button></div>
  </div>`;
  c.hidden = false; c._yes = o.onYes; c._no = o.onNo; $('[data-cno]', c).focus();
}

/* ===== Eventos ===== */
/* ===== Voltar atrás com o gesto (e com o botão "atrás") =====
   Detalhes e janelas entram no histórico: voltar atrás fecha-os em vez de mudar de página.
   Na app instalada no ecrã principal o iPhone não tem gesto de voltar, por isso fazemos um: arrastar da margem esquerda. */
let ovIgnorePop = false, ovPopping = false;
['modal', 'sheet', 'wrap'].forEach(id => {
  const el = document.getElementById(id); if (!el) return;
  new MutationObserver(() => {
    const open = !el.hidden;
    if (open && el.dataset.ov !== '1') { el.dataset.ov = '1'; history.pushState({ ov: id }, ''); }
    else if (!open && el.dataset.ov === '1') {
      el.dataset.ov = '';
      if (ovPopping) ovPopping = false;
      else if (history.state && history.state.ov === id) { ovIgnorePop = true; history.back(); }
    }
  }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
});
window.addEventListener('popstate', () => {
  if (ovIgnorePop) { ovIgnorePop = false; return; }
  const m = $('#modal'), s = $('#sheet');
  if (WR) { ovPopping = true; closeWrap(); }
  else if (m && !m.hidden) { ovPopping = true; closeEx(); }
  else if (s && !s.hidden) { ovPopping = true; closeSheet(); }
});
const STANDALONE = navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
(() => {
  if (!STANDALONE) return;                        // no Safari normal o iPhone já tem o gesto
  let x0 = 0, y0 = 0, on = false, dx = 0;
  let t0 = 0;
  const canBack = () => $('#player').hidden && (WR || !$('#modal').hidden || !$('#sheet').hidden || route !== 'inicio');
  // começa junto à margem esquerda; conta um arrasto longo ou um gesto rápido, desde que seja mais horizontal do que vertical
  addEventListener('touchstart', e => { const t = e.touches[0]; if (t.clientX > 32 || !canBack()) return; on = true; x0 = t.clientX; y0 = t.clientY; dx = 0; t0 = performance.now(); }, { passive: true });
  addEventListener('touchmove', e => { if (!on) return; const t = e.touches[0]; dx = t.clientX - x0; if (Math.abs(t.clientY - y0) > Math.max(50, dx * .8)) on = false; }, { passive: true });
  addEventListener('touchend', () => { if (!on) return; on = false; const fast = dx > 35 && performance.now() - t0 < 250;
    if (dx >= 60 || fast) { if (history.length > 1) history.back(); else go('inicio'); } });
})();
document.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('[data-card]')) { ev.preventDefault(); ev.target.click(); } });
document.addEventListener('click', ev => {
  const t = ev.target.closest('button, [data-ex], [data-card], [data-bodysheet]'); if (!t) { if (ev.target.id === 'modal') closeEx(); return; }
  const d = t.dataset;
  if (d.go) return go(d.go);
  if (d.mode) { if (S.mode !== d.mode) { S.mode = d.mode; planEdit = false; PDRAFT = null; save(); softRender('.mode'); } return; }
  if (d.open) return openWorkout(d.open, d.fin);
  if (d.start) return startWorkout(d.start, d.fin);
  if (d.ex) return openEx(d.ex);
  if (d.swap !== undefined && PL) { if (!PL.paused) { PL.paused = true; PL.autoPause = true; drawPlayer(); } return openSwap(+d.swap); }
  if (d.swapto && SWAP) return doSwap(d.swapto);
  if (d.unswap) { const x = { ...(S.swaps || {}) }; delete x[d.unswap]; S.swaps = x; save(); const sh = $('#sheet'); if (sh._redraw) sh._redraw(); return; }
  if (d.wrap) return openWrap(d.wrap);
  if ('wrapx' in d) return closeWrap();
  if (d.wrapnav && WR) return wrapGo(WR.i + +d.wrapnav);
  if (d.wrapgo !== undefined && WR) return wrapGo(+d.wrapgo);
  if ('wrapshare' in d && WR) { wrapPause(true); return wrapShare(); }
  if ('wrappause' in d && WR) return wrapPause(!WR.hold);
  if (d.exinfo) { if (PL && !PL.paused) { PL.paused = true; PL.autoPause = true; drawPlayer(); } return openEx(d.exinfo); }
  if (d.cat !== undefined) { filterCat = d.cat; libTab = 'treinos'; return go('treinos'); }
  if (d.filter) { filterCat = d.filter; softRender('.chipbar'); const c = document.querySelector(`.chipbar [data-filter="${CSS.escape(d.filter)}"]`); if (c && !RM) c.classList.add('chip-pop'); return; }
  if (d.tab) { libTab = d.tab; return softRender('.utabs'); }
  if ('bmopen' in d) { bmOpen = !bmOpen; const c = $('.bodymap'); c.classList.toggle('open', bmOpen); c.classList.toggle('bm-swap', !bmOpen); if (bmOpen) setTimeout(() => c.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'nearest' }), 380); return; }
  if (d.pper) { if (progPer !== d.pper) { progPer = d.pper; const c = $('.pp-seg'); if (c) { c.querySelectorAll('[data-pper]').forEach(x => { x.classList.toggle('on', x.dataset.pper === progPer); x.setAttribute('aria-selected', x.dataset.pper === progPer); });
    const bd = $('.pp-body'); bd.innerHTML = progBody(); bd.querySelectorAll('[data-fig]').forEach(n => makeFigure(n, n.dataset.fig)); bd.classList.remove('pp-in'); void bd.offsetWidth; bd.classList.add('pp-in'); } } return; }
  if ('bodysheet' in d) return openBodySheet();
  if ('avedit' in d) return openAvatar();
  if (d.avstep && AVD) { const L = AVO[d.avstep]; AVD[d.avstep] = L[(L.indexOf(AVD[d.avstep]) + +d.dir + L.length) % L.length]; return drawAvatar(); }
  if (d.avset && AVD) { AVD[d.avset] = d.v; return drawAvatar(); }
  if ('avshuffle' in d && AVD) { AVD = avRandom(); return drawAvatar(true); }
  if ('avsave' in d && AVD) { S.avatar = { ...AVD }; save(); AVD = null; closeSheet(); render(); return toast(Lg('Boneco guardado', 'Avatar saved')); }
  if ('bmall' in d) { bmAll = !bmAll; const c = $('.bodymap'); $('.bm-all', c).classList.toggle('open', bmAll); t.textContent = bmAll ? Lg('Mostrar menos', 'Show less') : Lg('Ver os 13 músculos', 'See all 13 muscles'); return; }
  if (d.bmr) { if (bmRange !== d.bmr) { bmRange = d.bmr; redrawBodyMap(); } return; }
  if ('medals' in d) {
    medalsOpen = !medalsOpen; const sec = t.closest('.medals'); sec.classList.toggle('open', medalsOpen);
    t.setAttribute('aria-expanded', medalsOpen); sec.querySelector('.ach-more').setAttribute('aria-hidden', !medalsOpen);
    const n = sec.querySelectorAll('.ach-more .ach').length;
    t.innerHTML = (medalsOpen ? 'Mostrar menos' : `Ver todas as medalhas <span class="mt-n">+${n}</span>`) + '<svg class="ic mchev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    if (!medalsOpen) sec.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    return;
  }
  if (d.delbest) { const id = d.delbest; return confirmBox({ title: 'Apagar a carga guardada?', text: `A última carga e o recorde de ${EX[id].name} voltam a ficar vazios. Útil se ficou registado um valor errado.`, yes: 'Apagar', no: 'Cancelar', icon: 'trash', danger: true, onYes: () => { delete S.loads[id]; delete S.best[id]; save(); closeEx(); render(); } }); }
  if ('settings' in d) return openSettings();
  if ('ptest' in d) { const m = $('#remind-msg'); if (m) { m.textContent = 'A enviar…'; m.className = 'rm-msg'; } testPush().then(ok => { const mm = $('#remind-msg'); if (mm) { mm.textContent = ok ? 'Enviada. Deve aparecer daqui a uns segundos.' : 'Não foi possível enviar o teste.'; mm.className = 'rm-msg ' + (ok ? 'ok' : 'err'); } }); return; }
  if ('planedit' in d) return startPlanEdit();
  if ('pcancel' in d) { planEdit = false; PDRAFT = null; return render(true); }
  if ('psave' in d) { S.plans = Object.assign({}, S.plans || {}); const o = {}; PLAN_ORDER.forEach((day, i) => o[day] = { w: PDRAFT[i].w, extra: PDRAFT[i].extra }); S.plans[S.mode] = o; save(); planEdit = false; PDRAFT = null; render(true); return; }
  if ('preset' in d) return confirmBox({ title: 'Repor o plano original?', text: 'O teu plano personalizado deste modo é apagado e volta o plano sugerido pela app.', yes: 'Repor', no: 'Cancelar', icon: 'cal', danger: true, onYes: () => { S.plans = Object.assign({}, S.plans || {}); delete S.plans[S.mode]; save(); planEdit = false; PDRAFT = null; render(true); } });
  if (d.pick) return planPicker(+d.pick);
  if (d.pmove) { const [i, s] = d.pmove.split(':').map(Number); movePlan(i, i + s); return redrawEditor(); }
  if (d.pset !== undefined) { const [i, id] = d.pset.split(':'); PDRAFT[+i].w = id || null; if (!id) PDRAFT[+i].extra = null; closeEx(); return redrawEditor(); }
  if (d.pnoextra) { PDRAFT[+d.pnoextra].extra = null; closeEx(); return redrawEditor(); }
  if (d.sex) { PL_SEX = d.sex; document.querySelectorAll('.pf-sex button').forEach(b => { const on = b.dataset.sex === d.sex; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); return; }
  if (d.aim) { PL_AIM = d.aim; document.querySelectorAll('.pf-goal button').forEach(b => { const on = b.dataset.aim === d.aim; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); return; }
  if (d.level) { S.level = d.level; save(); return $('#sheet').hidden ? render() : $('#sheet')._redraw(); }
  if ('close' in d) return closeSheet();
  if (!EN && ('coachPick' in d || 'coachPreview' in d)) {
    if ('coachPick' in d) {
      S.voiceEngine = 'coach-a'; S.voice = true; save();
      const toggle = $('#tg-voice'); if (toggle) toggle.checked = true;
      const sel = $('#vsel'); if (sel) sel.outerHTML = voiceSelect();
      const summary = $('#voice-title'); if (summary) summary.innerHTML = voiceSummary();
      refreshSettingsStatus();
      const picked = $('[data-coach-pick]'); if (picked) picked.focus();
      CoachA.prepare().catch(() => {});
    }
    const status = $('#coach-status');
    if (status) { status.hidden = true; status.textContent = ''; }
    coachSay(['cues:preview'], true, () => {
      if (status && status.isConnected) { status.textContent = 'Não foi possível tocar a amostra. Verifica a ligação e toca novamente no botão de ouvir.'; status.hidden = false; }
    });
    return;
  }
  if (d.vpick !== undefined || d.vprev !== undefined) {
    const name = d.vpick ?? d.vprev, prevSel = S.voiceName;
    if (d.vpick !== undefined) {
      S.voiceName = name;
      if (!EN) S.voiceEngine = 'device';
      save();
      document.querySelectorAll('.vrow').forEach(r => { const b = r.querySelector('.vpick'), on = b.dataset.vpick === name; r.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
      const summary = $('#voice-title'); if (summary) summary.innerHTML = voiceSummary();
      refreshSettingsStatus();
    } else S.voiceName = name;
    document.querySelectorAll('.vprev').forEach(b => b.classList.toggle('playing', b.dataset.vprev === name));
    say(pick(Lg(['Olá! Sou o teu treinador. Bora treinar!', 'Flexões, quinze repetições. Força!', 'Última série, dá tudo!'], ["Hi! I'm your coach. Let's train!", 'Push-ups, fifteen reps. Come on!', 'Last set, give it everything!'])), true);
    if (d.vpick === undefined) S.voiceName = prevSel;
    setTimeout(() => document.querySelectorAll('.vprev.playing').forEach(b => b.classList.remove('playing')), 2200);
    return;
  }
  if ('mclose' in d) return closeEx();
  if (d.goal) { S.goal = Math.min(7, Math.max(1, S.goal + +d.goal)); save(); return render(); }
  if (d.freq) {
    const n = +d.freq, apply = () => { S.goal = n; if (S.plans) delete S.plans[S.mode]; save(); softRender('.freq-seg'); };
    if (S.plans && S.plans[S.mode]) return confirmBox({ title: `Usar o plano de ${n} dias?`, text: 'O teu plano personalizado deste modo é substituído pelo plano sugerido.', yes: 'Usar este plano', no: 'Cancelar', icon: 'cal', onYes: apply });
    if (n === planFreq() && S.goal === n) return;
    return apply();
  }
  if (d.hdel) { const h = S.history.find(x => hk(x) === d.hdel); if (!h) return;
    return confirmBox({ title: 'Apagar este treino?', text: `${WMAP[h.w] ? WMAP[h.w].name : h.w}, ${new Date(h.d + 'T12:00').toLocaleDateString(LOC, { day: 'numeric', month: 'long' })}. Deixa de contar para a semana, a sequência e as estatísticas.`, yes: 'Apagar', no: Lg('Manter', 'Keep'), icon: 'trash', danger: true,
      onYes: () => { S.hdel.push(d.hdel); S.history = S.history.filter(x => hk(x) !== d.hdel); save(); render(); } }); }
  if (d.lang) { if (d.lang !== LANG) { S.lang = d.lang; save(); setTimeout(() => location.reload(), 150); } return; }
  if ('cbnew' in d) return openBuilder();
  if (d.cbedit) { closeSheet(true); return openBuilder(d.cbedit); }
  if (d.cbdel) { const c = (S.custom || []).find(x => x.id === d.cbdel); if (!c) return;
    return confirmBox({ title: Lg('Apagar este treino?', 'Delete this workout?'), text: Lg(`"${c.name}" deixa de existir. Os treinos que já fizeste continuam no histórico.`, `"${c.name}" will be gone. Workouts you already did stay in your history.`), yes: Lg('Apagar', 'Delete'), no: Lg('Cancelar', 'Cancel'), icon: 'trash', danger: true,
      onYes: () => { S.custom = S.custom.filter(x => x.id !== c.id); save(); syncCustom(); closeSheet(true); render(); } }); }
  if (CB && !$('#sheet').hidden && $('#sheet .builder')) {
    const nm = $('#cb-name'); if (nm) CB.name = nm.value;
    if (d.cbmode) { CB.mode = d.cbmode; CB.rest = d.cbmode === 'sets' ? 90 : 20; CB.rr = d.cbmode === 'sets' ? 120 : 60; return drawBuilder(); }
    if (d.cbset) { const [k, v] = d.cbset.split(':'); CB[k] = +v; return drawBuilder(); }
    if (d.cbinc) { const [i, k, s] = d.cbinc.split(':'); const it = +i < 0 ? CB : CB.items[+i];
      if (k === 'rounds') it.rounds = Math.min(10, Math.max(1, it.rounds + +s));
      else if (k === 'sets') it.sets = Math.min(8, Math.max(1, it.sets + +s));
      else { const st = it.m === 't' ? 5 : 2; it.amt = Math.min(it.m === 't' ? 300 : 100, Math.max(it.m === 't' ? 10 : 2, (it.m === 'r' ? evenR(it.amt) : it.amt) + st * +s)); }
      return drawBuilder(); }
    if (d.cbm) { const [i, m] = d.cbm.split(':'); const it = CB.items[+i]; if (it.m !== m) { it.m = m; it.amt = m === 't' ? 30 : 12; } return drawBuilder(); }
    if (d.cbmv) { const [i, s] = d.cbmv.split(':').map(Number), j = i + s; if (j < 0 || j >= CB.items.length) return; [CB.items[i], CB.items[j]] = [CB.items[j], CB.items[i]]; return drawBuilder(); }
    if (d.cbrm !== undefined) { CB.items.splice(+d.cbrm, 1); return drawBuilder(); }
    if ('cbadd' in d) return openPicker();
    if ('cbsave' in d) return cbSave();
  }
  if (d.cbpick && CB) { CB.items.push(defItem(d.cbpick)); const n = t.querySelector('.pk-n'); if (n) n.textContent = CB.items.filter(x => x.ex === d.cbpick).length; t.classList.add('has'); t.classList.remove('pk-on'); void t.offsetWidth; t.classList.add('pk-on'); drawBuilder(); return; }
  if ('tomedals' in d) { go('conta'); setTimeout(() => { const c = document.querySelector('.medals'); if (c) c.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }, 350); return; }
  if ('tostreak' in d) {
    go('progresso');
    setTimeout(() => { const c = document.querySelector('.pb-main'); if (!c) return; c.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); if (!RM) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); } }, 350);
    return;
  }
  if (t.id === 'clear') return confirmBox({ title: 'Apagar o histórico?', text: `Vais perder ${S.history.length === 1 ? 'o treino registado' : 'os ' + S.history.length + ' treinos registados'}. As medalhas já conquistadas mantêm-se. Isto não dá para desfazer.`, yes: 'Apagar tudo', no: Lg('Manter', 'Keep'), icon: 'trash', danger: true, onYes: () => { S.hdel = [...new Set([...S.hdel, ...S.history.map(hk)])]; S.history = []; save(); render(true); } });
  if ('cno' in d) { const c = $('#confirm'), fn = c._no; c._no = null; return animClose(c, 'modal-close', () => { c.hidden = true; fn && fn(); }); }
  if ('cyes' in d) { const c = $('#confirm'); c.hidden = true; c._yes && c._yes(); return; }
  // player
  if ('quit' in d) {
    if (PL) { PL.wasPaused = PL.paused; PL.paused = true; if (coachSelected()) CoachA.stop(); }
    const tot = PL ? PL.steps.filter(x => x.k === 'work').length : 0, dn = PL ? PL.steps.slice(0, PL.idx).filter(x => x.k === 'work').length : 0;
    return confirmBox({ title: 'Desistir já?', text: 'Se saíres agora, este treino não conta para o histórico nem para as medalhas.', yes: 'Continuar a treinar', no: 'Sair do treino', icon: 'fire',
      progress: tot ? dn / tot : null, progLabel: `${dn} de ${tot} exercícios feitos`, onYes: () => { if (PL) PL.paused = !!PL.wasPaused; }, onNo: quitPlayer });
  }
  if ('endclose' in d) return quitPlayer();
  if (!PL) return;
  if ('skipphase' in d) { const ph = (PL.steps[PL.idx].phase) || (PL.steps[nextWorkIdx(PL.idx)] || {}).phase;
    if (ph === 'cool') return finish();
    const j = PL.steps.findIndex(x => x.main); return enter(j > 0 ? j : PL.idx + 1); }
  if (d.rep) { const s = PL.steps[PL.idx]; s.got = Math.max(0, (s.got || 0) + +d.rep); const n = $('#rep-v'); if (n) { n.textContent = s.got; if (!RM) { n.classList.remove('tick'); void n.offsetWidth; n.classList.add('tick'); } } return; }
  if (d.load) { const s = PL.steps[PL.idx]; const v = Math.max(0, (curLoad(s.ex) ?? 0) + +d.load * loadStep(s.ex)); PL.loads[s.ex] = v || null; const n = $('#ld-val'); if (n) { n.value = v ? kg(v) : ''; if (!RM) { n.classList.remove('tick'); void n.offsetWidth; n.classList.add('tick'); } } return; }
  if ('skip' in d) { PL.steps[PL.idx].counted = 1; PL.steps[PL.idx].skipped = 1; return enter(PL.idx + 1); }
  if ('next' in d) { const s = PL.steps[PL.idx]; if (s.k === 'work') endChime(); commitLoad(); return enter(PL.idx + 1); }
  if ('prev' in d) { let i = PL.idx - 1; while (i > 0 && PL.steps[i].k !== 'work') i--; return enter(Math.max(1, i)); }
  if ('pause' in d) { PL.paused = !PL.paused; if (coachSelected()) { if (PL.paused) CoachA.stop(); else if (S.voice) CoachA.prepare().catch(() => {}); } return drawPlayer(); }
  if ('add' in d) { PL.left += 15; PL.steps[PL.idx].dur += 15; return updT(); }
  if ('sound' in d) { S.sound = !S.sound; save(); return drawPlayer(); }
  if ('voice' in d) { S.voice = !S.voice; save(); if (!S.voice) stopVoice(); else if (coachSelected()) CoachA.prepare().catch(() => {}); return drawPlayer(); }
});
document.addEventListener('submit', ev => {
  ev.preventDefault();
  if (ev.target.id === 'name-f') {
    const v = $('#name-in').value.trim().split(/\s+/)[0] || '';
    S.name = v ? v.charAt(0).toUpperCase() + v.slice(1) : '';
    const kg = parseFloat(($('#pf-kg').value || '').replace(',', '.')), cm = parseInt($('#pf-cm').value, 10);
    const last = S.weights.length ? S.weights[S.weights.length - 1].kg : null;
    if (kg >= 30 && kg <= 200 && Math.round(kg * 10) / 10 !== last) { const k = today(); S.weights = S.weights.filter(w => w.d !== k); S.weights.push({ d: k, kg: Math.round(kg * 10) / 10 }); }
    S.height = cm >= 120 && cm <= 230 ? cm : (S.height || null);
    S.aim = PL_AIM || S.aim || 'massa'; S.sex = PL_SEX || S.sex || 'x';
    save(); render();
    const m = $('#name-msg'); if (m) { m.innerHTML = `Perfil guardado${S.name ? `, <b>${esc(S.name)}</b>` : ''}.`; m.classList.add('ok'); }
    return;
  }
});
document.addEventListener('change', ev => {
  if (ev.target.id === 'tg-remind') {
    const on = ev.target.checked; S.remind = Object.assign({ time: '18:00' }, S.remind || {});
    if (!on) { S.remind.on = false; save(); disablePush(); return redrawRemind('Lembretes desligados.', true); }
    const m = $('#remind-msg'); if (m) m.textContent = 'A ativar…';
    enablePush().then(res => {
      if (res === 'on') { S.remind.on = true; save(); redrawRemind(`Feito. Vais receber um lembrete às ${S.remind.time} nos dias de treino.`, true); }
      else { S.remind.on = false; save(); redrawRemind(res === 'denied' ? 'Não deste permissão para notificações. Ativa-as nas definições do aparelho.' : 'Não foi possível ativar. Tenta outra vez com internet.', false); }
    });
    return;
  }
  if (ev.target.id === 'remind-time') { S.remind = Object.assign({}, S.remind || {}, { time: ev.target.value || '18:00' }); save(); refreshSettingsStatus(); const m = $('#remind-msg'); if (m) { m.textContent = `Lembrete às ${S.remind.time}.`; m.className = 'rm-msg ok'; } return; }
  const TG = { 'tg-warm': 'warm', 'tg-cool': 'cool', 'tg-sound': 'sound', 'tg-voice': 'voice' };
  if (TG[ev.target.id]) { S[TG[ev.target.id]] = ev.target.checked; if (ev.target.id === 'tg-voice' && !S.voice) stopVoice(); save(); refreshSettingsStatus(); const sh = $('#sheet'); if (!sh.hidden && sh._redraw) { const y = sh.scrollTop; sh._redraw(); sh.scrollTop = y; } return; }
});
document.addEventListener('input', ev => {
  if (ev.target.id === 'pk-q') { const q = ev.target.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    document.querySelectorAll('.pk-g').forEach(g => { let any = 0; g.querySelectorAll('.pk-row').forEach(r => { const on = !q || r.dataset.n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q) || r.textContent.toLowerCase().includes(q); r.hidden = !on; any |= on; }); g.hidden = !any; }); return; }
  if (ev.target.id === 'cb-name' && CB) { CB.name = ev.target.value; return; }
  if (ev.target.id === 'ld-val' && PL) { const s = PL.steps[PL.idx]; const v = parseFloat(ev.target.value.replace(',', '.')); PL.loads[s.ex] = v > 0 && v < 1000 ? Math.round(v * 10) / 10 : null; return; } if (ev.target.id === 'ckg') calc(); });
document.addEventListener('keydown', ev => {
  if (ev.key !== 'Escape') return;
  if (WR) return closeWrap();
  if (!$('#confirm').hidden) { const c = $('#confirm'); c.hidden = true; if (c._no && c._yes && PL) c._yes(); } else if (!$('#modal').hidden) closeEx(); else if (!$('#sheet').hidden) closeSheet();
});

render(true);
// ecrã de abertura
(function () {
  const sp = document.getElementById('splash'); if (!sp) return;
  if (RM) { sp.remove(); return; }
  sp.innerHTML = logo('once');
  setTimeout(() => sp.classList.add('out'), 1700);
  setTimeout(() => sp.remove(), 2200);
})();
