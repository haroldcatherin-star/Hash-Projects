// Vestiaire : catalogue des habits, broderies, motifs, capes, monteras et teintes de peau.
// Les couleurs « rgb » sont en espace linéaire (comme dans les shaders) ; « hex » est en sRGB.
import { CORRIDAS } from './career.js';

export const SHOP = {
  traje: { label: 'Habit', items: [
    { id: 'grenat', name: 'Grenat', hex: '#7d0a17', price: 0 },
    { id: 'nuit', name: 'Bleu nuit', hex: '#14214d', price: 400 },
    { id: 'vert', name: 'Vert bouteille', hex: '#0e4029', price: 400 },
    { id: 'rose', name: 'Rose', hex: '#c2185b', price: 600 },
    { id: 'noir', name: 'Noir', hex: '#121116', price: 600 },
    { id: 'violet', name: 'Violet', hex: '#41155e', price: 700 },
    { id: 'turquoise', name: 'Turquoise', hex: '#0d6e78', price: 900 },
    { id: 'tabac', name: 'Tabac', hex: '#5b3418', price: 900 },
    { id: 'nacre', name: 'Blanc nacré', hex: '#ebe5d6', price: 1500, done: 'feria' },
  ] },
  bordado: { label: 'Broderie', items: [
    { id: 'or', name: 'Or', rgb: [0.72, 0.48, 0.12], metal: 1, rough: 0.38, price: 0 },
    { id: 'argent', name: 'Argent', rgb: [0.62, 0.63, 0.66], metal: 1, rough: 0.3, price: 500 },
    { id: 'cuivre', name: 'Cuivre', rgb: [0.72, 0.3, 0.14], metal: 1, rough: 0.4, price: 600 },
    { id: 'jais', name: 'Jais', rgb: [0.012, 0.012, 0.016], metal: 0.5, rough: 0.22, price: 700 },
  ] },
  motif: { label: 'Motif', items: [
    { id: 'arabesques', name: 'Arabesques', n: 0, price: 0 },
    { id: 'fleurs', name: 'Fleurs', n: 1, price: 600 },
    { id: 'losanges', name: 'Losanges', n: 3, price: 700 },
    { id: 'flammes', name: 'Flammes', n: 2, price: 900 },
  ] },
  cape: { label: 'Cape', items: [
    { id: 'classique', name: 'Classique', front: [0.62, 0.035, 0.16], back: [0.92, 0.62, 0.05], price: 0 },
    { id: 'sang', name: 'Sang et or', front: [0.42, 0.008, 0.012], back: [0.85, 0.52, 0.06], price: 500 },
    { id: 'azur', name: 'Azur', front: [0.03, 0.12, 0.48], back: [0.92, 0.78, 0.32], price: 800 },
    { id: 'nuit', name: 'Nuit', front: [0.018, 0.016, 0.022], back: [0.5, 0.015, 0.05], price: 900 },
    { id: 'doree', name: 'Dorée', front: [0.88, 0.6, 0.14], back: [0.95, 0.9, 0.78], price: 1500, clavel: 3 },
  ] },
  montera: { label: 'Montera', items: [
    { id: 'classique', name: 'Classique', trim: 0, price: 0 },
    { id: 'liseré', name: 'Liseré d’or', trim: 1, price: 500 },
    { id: 'pompons', name: 'Pompons dorés', trim: 2, price: 900 },
  ] },
  peau: { label: 'Visage', items: [
    { id: 'p1', name: 'Clair', hex: '#e8bf9c', price: 0 },
    { id: 'p2', name: 'Doré', hex: '#c9986c', price: 0 },
    { id: 'p3', name: 'Mat', hex: '#ab8a66', price: 0 },
    { id: 'p4', name: 'Brun', hex: '#8a5a37', price: 0 },
    { id: 'p5', name: 'Foncé', hex: '#5a3820', price: 0 },
  ] },
};
export const CATS = Object.keys(SHOP);
export const DEFAULT_LOOK = { traje: 'grenat', bordado: 'or', motif: 'arabesques', cape: 'classique', montera: 'classique', peau: 'p3' };

export const item = (cat, id) => SHOP[cat].items.find(i => i.id === id) || SHOP[cat].items[0];
export function owns(save, cat, id) {
  const it = item(cat, id);
  return (it.price === 0 && !it.clavel && !it.done) || (save.owned[cat] || []).includes(id);
}
// conditions en plus du prix : œillets d'or à donner, corrida à terminer
export function blocker(save, it) {
  if (it.done && !(save.best[it.done] && save.best[it.done].done)) return `Termine « ${CORRIDAS.find(c => c.id === it.done).name} »`;
  if (it.clavel && (save.items.clavel || 0) < it.clavel) return `Il faut ${it.clavel} œillets d’or`;
  if (save.money < it.price) return `Il te manque ${(it.price - save.money).toLocaleString('fr-FR')} pesetas`;
  return '';
}
export function buy(save, cat, it) {
  if (blocker(save, it)) return false;
  save.money -= it.price;
  if (it.clavel) save.items.clavel -= it.clavel;
  (save.owned[cat] = save.owned[cat] || []).push(it.id);
  return true;
}

// apparence complète à partir des choix
export function lookOf(sel) {
  const t = item('traje', sel.traje), b = item('bordado', sel.bordado), m = item('motif', sel.motif);
  const c = item('cape', sel.cape), mo = item('montera', sel.montera), p = item('peau', sel.peau);
  return {
    torero: { suit: t.hex, gold: b.rgb, metal: b.metal, rough: b.rough, motif: m.n, skin: p.hex, trim: mo.trim },
    cape: { front: c.front, back: c.back },
  };
}

// petit aperçu CSS des couleurs (linéaire → sRGB)
const srgb = v => Math.round(255 * Math.pow(Math.max(0, Math.min(1, v)), 1 / 2.2));
export const css = rgb => `rgb(${rgb.map(srgb).join(',')})`;

// surnoms de torero
const A = ['El Niño de', 'El Chico de', 'El Rubio de', 'El Moreno de', 'El Gitano de', 'El Maestro de'];
const B = ['Villaseca', 'Tierra Alta', 'Puerto Viejo', 'la Sierra', 'San Lorenzo', 'las Marismas', 'Triana', 'la Ribera'];
const C = ['El Novato', 'El Rayo', 'El Valiente', 'El Torbellino', 'El Pinturero', 'El Sereno', 'El Duende', 'Paquirrín', 'El Lucero'];
export function randomApodo() {
  const r = a => a[Math.floor(Math.random() * a.length)];
  return Math.random() < 0.55 ? `${r(A)} ${r(B)}` : r(C);
}
