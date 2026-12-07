/* ============================================================================
   MODE LOCK IN — une liste d'habitudes à part, une DA sombre et intense,
   les onglets qui distraient masqués et une série de jours en mode Lock in.
   L'état vit dans habitState.lockin (synchronisé avec les habitudes) :
   { on:bool, days:{ "AAAA-MM-JJ":true }, seeded:bool }
   ============================================================================ */
(function(){
"use strict";
var HIDDEN = ["notes", "carnet"];          // onglets masqués en mode Lock in
var SEED = [                                // proposées au premier passage, modifiables
    { name:"Réveil avant 7h", category:"Discipline" },
    { name:"Téléphone dans une autre pièce pendant le travail", category:"Discipline" },
    { name:"2 sessions focus minimum", category:"Académique" },
    { name:"Sport / bouger 30 min", category:"Santé" },
    { name:"Coucher avant 23h", category:"Santé" }
];
var $ = function(id){ return document.getElementById(id); };

function st(){
    if (!habitState.lockin || typeof habitState.lockin !== "object") habitState.lockin = { on:false, days:{} };
    if (!habitState.lockin.days) habitState.lockin.days = {};
    return habitState.lockin;
}
// jours d'affilée en Lock in (aujourd'hui pas encore compté → on part d'hier)
function streak(){
    var days = st().days, d = todayStr(), n = 0;
    if (!days[d]) d = addDays(d, -1);
    while (days[d]) { n++; d = addDays(d, -1); }
    return n;
}
function markToday(){
    var s = st(), t = todayStr();
    if (s.on && !s.days[t]) { s.days[t] = true; saveHabits(); }
}
function currentModule(){ var b = document.querySelector(".module-btn.active"); return b ? b.dataset.module : "home"; }

function apply(){
    var s = st(), on = !!s.on, root = document.documentElement;
    if (on) root.setAttribute("data-lockin", ""); else root.removeAttribute("data-lockin");
    var btn = $("lockinBtn");
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "Lock in : ON" : "Lock in";
    btn.title = on ? "Revenir au mode normal" : "Activer le mode Lock in";
    $("lockinBar").hidden = !on;
    if (on) {
        var n = streak();
        $("lockinStreak").textContent = n <= 1 ? "Jour 1. Pas d'excuses." : n + " jours d'affilée";
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = on ? "#000000" : "#1E3A2B";
    if (on && HIDDEN.indexOf(currentModule()) >= 0 && typeof switchModule === "function") switchModule("home");
}
function rerender(){
    try { renderHabitsModule(); } catch(e) {}
    try { if (window.renderHome) window.renderHome(); } catch(e) {}
}
function toggle(){
    var s = st();
    s.on = !s.on;
    if (s.on && !s.seeded) {
        var t = todayStr();
        SEED.forEach(function(h){ habitState.habits.push({ id:uid(), name:h.name, category:h.category, createdAt:t, active:true, lockin:true }); });
        s.seeded = true;
    }
    if (s.on) s.days[todayStr()] = true;
    saveHabits();
    if (typeof setHabitFilter === "function") setHabitFilter("all");
    apply(); rerender();
    showToast(s.on ? "Mode Lock in activé. On y va." : "Retour au mode normal");
}

window.lockinApply = function(){ markToday(); apply(); };
$("lockinBtn").addEventListener("click", toggle);
$("lockinOff").addEventListener("click", toggle);
// si l'app reste ouverte après minuit, le nouveau jour compte aussi
document.addEventListener("visibilitychange", function(){ if (!document.hidden) window.lockinApply(); });

window.lockinApply();
rerender();
window.addEventListener("DOMContentLoaded", apply);   // après le choix de la page d'ouverture
})();
