/* ============================================================================
   VERSION + « QUOI DE NEUF »
   Numérotation MAJEUR.MINEUR(.CORRECTIF) :
   - MAJEUR  : grand changement (l'app change de nature, refonte complète)
   - MINEUR  : nouvelle fonctionnalité ou amélioration visible
   - CORRECTIF (optionnel) : petite correction, ex. 2.4.1
   À chaque mise en ligne : ajouter une entrée EN HAUT de la liste.
   ============================================================================ */
(function(){
"use strict";
var VERSIONS = [
    { v:"2.7.1", date:"2026-12-22", title:"Planning à l'heure par défaut", items:[
        "Avec le module Révisions, les jours de Séances sont détaillés heure par heure (la vue Heures remplace la vue 1 / 4 semaines).",
        "Les séances de révision générées évitent maintenant les events qui ont une heure (cours de conduite, soirées…)." ] },
    { v:"2.7", date:"2026-12-22", title:"Planning à l'heure", items:[
        "Avec le module Révisions activé, Séances a une vue « Heures » : un agenda de la semaine heure par heure.",
        "Clique sur un créneau vide pour créer une séance à cette heure. Clique sur une séance pour la modifier, ▶ pour lancer le focus, ✓ pour la valider.",
        "Les events peuvent avoir une heure de début et de fin (cours de conduite, rendez-vous…) : ils s'affichent dans la grille.",
        "Les séances de révision prennent la couleur de leur matière." ] },
    { v:"2.6", date:"2026-12-22", title:"Module Révisions", items:[
        "Nouveau module Révisions, à activer dans Personnaliser : matières, chapitres et dates d'examen.",
        "Un statut par chapitre (À faire, En cours, Fait) et un lien pour réviser le chapitre avec l'IA.",
        "« Préparer mon planning » ajoute tes séances de révision jusqu'aux examens : tard les jours de cours, plus le week-end et pendant les reading days.",
        "Les heures faites se comptent depuis tes séances et ton focus.",
        "« Top matière » regroupe les séances d'une même matière (« Maths — TD 3 » et « Maths — DM » comptent ensemble)." ] },
    { v:"2.5", date:"2026-12-07", title:"Widget flottant", items:[
        "Bouton « Widget flottant » dans Focus (ou touche W) : le rond du chrono dans une petite fenêtre toujours au-dessus des autres.",
        "Redimensionne-la en tirant sur ses bords : le rond suit.",
        "Clique sur le rond pour démarrer ou mettre en pause." ] },
    { v:"2.4", date:"2026-12-07", title:"Numéro de version", items:[
        "Le numéro de version est affiché en bas de l'app.",
        "« Quoi de neuf » liste ce qui a changé à chaque version.",
        "Un point signale une nouvelle version que tu n'as pas encore vue." ] },
    { v:"2.3", date:"2026-12-07", title:"Temps réel des séances", items:[
        "Si tu arrêtes en plein bloc de focus, les minutes déjà faites comptent.",
        "À l'arrêt d'une session liée, l'app propose de valider la séance.",
        "Les cartes de séance affichent le focus fait sur le temps prévu (ex. 1 h 15 / 3 h).",
        "Les heures « faites » comptent le temps de focus réel." ] },
    { v:"2.2", date:"2026-12-07", title:"Séances liées au focus", items:[
        "Bouton ▶ sur les séances pour lancer le focus dessus.",
        "Menu « Séance liée » dans la session lock in.",
        "« Générer mes timers » ne démarre plus le chrono tout seul." ] },
    { v:"2.1", date:"2026-12-07", title:"Mode Lock in", items:[
        "Bouton Lock in : liste d'habitudes à part, DA noire et orange.",
        "Notes et Carnet masqués, bandeau avec ta série de jours." ] },
    { v:"2.0", date:"2026-11-11", title:"Fonsai", items:[
        "Hash Projects devient Fonsai : vraie app installable et utilisable hors ligne.",
        "Île zen 3D et briques, synchro du compte, nouvelle identité." ] },
    { v:"1.x", date:"2026-11-09", title:"Hash Projects", items:[
        "Les premières versions : tâches, habitudes, notes, séances, carnet, focus et personnalisation." ] }
];
var CUR = VERSIONS[0].v, SEEN = "hashprojects_seenversion_v1";
var $ = function(id){ return document.getElementById(id); };
var MOIS = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
function dateTxt(s){ var p = s.split("-"); return (+p[2])+" "+MOIS[+p[1]-1]+" "+p[0]; }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]; }); }
function seen(){ try { return localStorage.getItem(SEEN); } catch(e) { return CUR; } }

window.fonsaiVersion = CUR;
$("ver-num").textContent = "Fonsai " + CUR;
$("ver-dot").hidden = seen() === CUR;

function open(){
    $("ver-body").innerHTML = VERSIONS.map(function(x, i){
        return '<section class="ver-item'+(i === 0 ? " cur" : "")+'"><div class="ver-h"><b>'+esc(x.v)+'</b><span>'+esc(x.title)+'</span><small>'+dateTxt(x.date)+'</small></div>'+
            '<ul>'+x.items.map(function(t){ return "<li>"+esc(t)+"</li>"; }).join("")+'</ul></section>';
    }).join("");
    $("ver-overlay").hidden = false;
    try { localStorage.setItem(SEEN, CUR); } catch(e) {}
    $("ver-dot").hidden = true;
}
function close(){ $("ver-overlay").hidden = true; }
$("ver-btn").addEventListener("click", open);
$("ver-close").addEventListener("click", close);
$("ver-overlay").addEventListener("click", function(e){ if (e.target === this) close(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !$("ver-overlay").hidden) close(); });

// nouvelle version depuis la dernière visite : petit message (pas au tout premier lancement)
var last = seen();
if (last && last !== CUR) setTimeout(function(){ if (window.showToast) window.showToast("Fonsai " + CUR + " : clique sur « Quoi de neuf » en bas"); }, 1200);
else if (!last) { try { localStorage.setItem(SEEN, CUR); } catch(e) {} $("ver-dot").hidden = true; }
})();
