// Carrière : calendrier des corridas, caractères des taureaux, objets lancés par la foule, sauvegarde.

// ---- caractères des taureaux (ils changent la façon de jouer)
export const TEMPERS = {
  noble: { label: 'Noble', desc: 'Charge droit et franchement', vmax: 0, prep: [1.9, 2.3], hook: 1.0, feint: 0, stubborn: false, rebound: 1 },
  vif: { label: 'Vif', desc: 'Très rapide, revient vite', vmax: 2.2, prep: [1.0, 1.5], hook: 1.05, feint: 0, stubborn: false, rebound: 1.5 },
  mefiant: { label: 'Méfiant', desc: 'Feinte avant de charger', vmax: 0.8, prep: [1.2, 2.8], hook: 1.15, feint: 0.55, stubborn: false, rebound: 1 },
  tetu: { label: 'Têtu', desc: 'Ne charge que si tu le provoques', vmax: 0.4, prep: [6.5, 8], hook: 1.0, feint: 0, stubborn: true, rebound: 0.8 },
  brave: { label: 'Brave', desc: 'Rapide, rusé, enchaîne les charges', vmax: 3.2, prep: [0.9, 1.4], hook: 1.4, feint: 0.25, stubborn: false, rebound: 1.8 },
};

const NAMES = ['Bailador', 'Lucero', 'Granadino', 'Caramelo', 'Jaranero', 'Mirlo', 'Tejón', 'Lagartijo', 'Barbero', 'Azulejo', 'Rumboso', 'Cantinero',
  'Faraón', 'Gitanillo', 'Ventarrón', 'Soñador', 'Relámpago', 'Platero', 'Cascabel', 'Trianero', 'Lunares', 'Pajarito', 'Moreno', 'Tormenta'];
const RANCHS = ['Los Olivares', 'El Encinar', 'La Dehesa Alta', 'Hermanos Ortega', 'Monte Rojo', 'Valdeflores', 'Las Marismas', 'El Pinarejo'];

// petit générateur pseudo-aléatoire reproductible : un taureau garde son nom d'une partie à l'autre
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) + 0x6d2b79f5 >>> 0) / 4294967296); }

// ---- calendrier
export const CORRIDAS = [
  { id: 'pueblo', name: 'Fête du village', place: 'San Lorenzo del Monte', month: 'Avril', tier: 1, fee: 120,
    bulls: ['noble', 'noble', 'noble'], speed: 0, intro: 'Ta première corrida. Des taureaux nobles, une foule bienveillante.' },
  { id: 'novillada', name: 'Novillada de printemps', place: 'Villaseca', month: 'Mai', tier: 1, fee: 180,
    bulls: ['noble', 'vif', 'noble'], speed: 0.4, intro: 'Un taureau vif t’attend : il revient très vite.' },
  { id: 'vendimia', name: 'Feria des vendanges', place: 'Tierra Alta', month: 'Juin', tier: 2, fee: 260,
    bulls: ['mefiant', 'noble', 'vif'], speed: 0.8, intro: 'Attention au méfiant : il feinte avant de charger.' },
  { id: 'sanjuan', name: 'Corrida de la Saint-Jean', place: 'Puerto Viejo', month: 'Juin', tier: 2, fee: 340,
    bulls: ['tetu', 'vif', 'mefiant'], speed: 1.2, intro: 'Un taureau têtu ouvre la course : provoque-le avec ta cape.' },
  { id: 'feria', name: 'Grande Feria', place: 'Real de la Sierra', month: 'Août', tier: 3, fee: 480,
    bulls: ['vif', 'mefiant', 'brave'], speed: 1.8, intro: 'La grande arène. La foule est exigeante.' },
  { id: 'leyenda', name: 'Corrida des Légendes', place: 'La Gran Plaza', month: 'Septembre', tier: 3, fee: 700,
    bulls: ['brave', 'brave', 'brave'], speed: 2.4, intro: 'Trois taureaux braves. Seuls les grands toreros en sortent en triomphe.' },
];

export function bullsOf(ci) {
  const c = CORRIDAS[ci], r = rng(ci * 7919 + 17);
  return c.bulls.map((t, i) => ({
    temper: t,
    name: NAMES[Math.floor(r() * NAMES.length)],
    ranch: RANCHS[Math.floor(r() * RANCHS.length)],
    kg: 460 + Math.round(r() * 120) + c.tier * 15,
    coat: (ci + i) % 4,
  }));
}
// taureau du défi sans fin (manche n)
export function endlessBull(n) {
  const r = rng(n * 104729 + 3);
  const order = ['noble', 'vif', 'mefiant', 'tetu', 'brave'];
  const t = n <= 1 ? 'noble' : order[Math.min(order.length - 1, Math.floor(r() * Math.min(order.length, 1 + n)))];
  return { temper: t, name: NAMES[Math.floor(r() * NAMES.length)], ranch: RANCHS[Math.floor(r() * RANCHS.length)], kg: 470 + Math.round(r() * 130), coat: (n - 1) % 4 };
}

// ---- objets lancés par la foule pendant le tour d'honneur
export const ITEMS = {
  rose: { label: 'Rose', plural: 'Roses', value: 10 },
  panuelo: { label: 'Foulard', plural: 'Foulards', value: 15 },
  abanico: { label: 'Éventail', plural: 'Éventails', value: 30 },
  sombrero: { label: 'Chapeau', plural: 'Chapeaux', value: 50 },
  clavel: { label: 'Œillet d’or', plural: 'Œillets d’or', value: 200, rare: true },
};

// verdict de la foule selon l'ovation à la fin du taureau
export const RESULTS = {
  triumph: { label: 'Triomphe', sub: 'Tour d’honneur !', rank: 3, throw: 22, vuelta: 14 },
  ovation: { label: 'Ovation', sub: 'La foule te salue', rank: 2, throw: 9, vuelta: 9 },
  palmas: { label: 'Applaudissements', sub: 'Quelques roses', rank: 1, throw: 4, vuelta: 6 },
  silence: { label: 'Silence', sub: 'La foule reste muette', rank: 0, throw: 0, vuelta: 0 },
  cogida: { label: 'Infirmerie', sub: 'Trop de coups de corne', rank: 0, throw: 0, vuelta: 0 },
};
export function resultFor(ovation) {
  return ovation >= 100 ? 'triumph' : ovation >= 60 ? 'ovation' : ovation >= 30 ? 'palmas' : 'silence';
}

// ---- sauvegarde (localStorage)
const KEY = 'ole.save.v1';
export function loadSave() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
  const base = { money: 0, unlocked: 1, best: {}, items: {}, bullsMet: [], corridas: 0, triumphs: 0, record: 0 };
  s = Object.assign(base, s || {});
  for (const k in ITEMS) s.items[k] = s.items[k] || 0;
  try { s.record = Math.max(s.record, Number(localStorage.getItem('ole.best')) || 0); } catch {}
  return s;
}
export function writeSave(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }
