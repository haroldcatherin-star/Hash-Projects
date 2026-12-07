/* ============================================================================
   WIDGET FLOTTANT — le rond du chrono dans une fenêtre toujours au premier plan
   (Document Picture-in-Picture : Chrome / Edge sur ordinateur).
   La fenêtre se redimensionne à la souris ; sa taille est mémorisée.
   ============================================================================ */
(function(){
"use strict";
var SIZE_KEY = "hashprojects_widget_size_v1";
var $ = function(id){ return document.getElementById(id); };
var btn = $("fo-widget"), pip = null;
var R = 44, C = 2*Math.PI*R;

function fmt(s){ s = Math.max(0, Math.ceil(s)); var h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60;
    return (h ? h+":"+String(m).padStart(2,"0") : String(m).padStart(2,"0"))+":"+String(x).padStart(2,"0"); }
function toast(m){ if (window.showToast) window.showToast(m); }
function colors(){
    var cs = getComputedStyle($("module-focus"));
    return { accent:cs.getPropertyValue("--accent").trim() || "#2a6049", fg:cs.getPropertyValue("--fg").trim() || "#fff",
             line:cs.getPropertyValue("--line").trim() || "#333", bg:getComputedStyle(document.body).backgroundColor || "#000" };
}

function build(w){
    var d = w.document;
    d.title = "Fonsai · Focus";
    d.head.innerHTML = '<meta charset="utf-8"><style>'+
        'html,body{margin:0;height:100%;overflow:hidden;user-select:none;font-family:-apple-system,"Segoe UI Variable Display","Segoe UI",Inter,Roboto,sans-serif}'+
        'body{display:grid;place-items:center;cursor:pointer}'+
        '.w{position:relative;width:min(96vw,96vh);height:min(96vw,96vh)}'+
        'svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}'+
        '#ring{transition:stroke .4s}'+
        '.t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}'+
        '#time{font-size:min(19vw,19vh);font-weight:600;letter-spacing:-.02em;line-height:1}'+
        '#lab{font-size:min(7vw,7vh);opacity:.6;margin-top:min(2vw,2vh)}'+
        '</style>';
    d.body.innerHTML = '<div class="w" title="Clic : démarrer / pause"><svg viewBox="0 0 100 100">'+
        '<circle id="track" cx="50" cy="50" r="'+R+'" fill="none" stroke-width="6"/>'+
        '<circle id="ring" cx="50" cy="50" r="'+R+'" fill="none" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+C+'"/></svg>'+
        '<div class="t"><div id="time">--:--</div><div id="lab"></div></div></div>';
    d.body.addEventListener("click", function(){ if (window.focusToggle) window.focusToggle(); tick(); });
}

var last = "";
function tick(){
    if (!pip) return;
    if (window.focusCheck) window.focusCheck();       // fin du bloc à l'heure, même onglet en arrière-plan
    var L = window.focusLive ? window.focusLive() : null; if (!L) return;
    var d = pip.document, c = colors();
    d.body.style.background = c.bg; d.body.style.color = c.fg;
    d.getElementById("track").setAttribute("stroke", c.line);
    var ring = d.getElementById("ring");
    ring.setAttribute("stroke", c.accent);
    ring.setAttribute("stroke-dashoffset", String(C*(1 - (L.total ? L.left/L.total : 0))));
    var t = fmt(L.left), lab = L.running ? L.label : (L.left < L.total ? "En pause" : L.label);
    if (t+lab !== last){ last = t+lab; d.getElementById("time").textContent = t; d.getElementById("lab").textContent = lab; }
}

async function open(){
    if (pip){ pip.close(); return; }
    if (!("documentPictureInPicture" in window)){
        toast("Widget dispo dans Chrome ou Edge sur ordinateur.");
        return;
    }
    var size = { width:220, height:220 };
    try { var s = JSON.parse(localStorage.getItem(SIZE_KEY) || "null"); if (s && s.width >= 80) size = s; } catch(e) {}
    try { pip = await window.documentPictureInPicture.requestWindow(size); }
    catch(e){ toast("Impossible d'ouvrir le widget."); return; }
    build(pip); last = ""; tick();
    var iv = pip.setInterval(tick, 250);              // la mini-fenêtre est visible : son minuteur n'est pas ralenti
    btn.setAttribute("aria-pressed", "true"); btn.textContent = "⧉ Fermer le widget";
    pip.addEventListener("pagehide", function(){
        try { localStorage.setItem(SIZE_KEY, JSON.stringify({ width:pip.innerWidth, height:pip.innerHeight })); } catch(e) {}
        clearInterval(iv); pip = null;
        btn.setAttribute("aria-pressed", "false"); btn.textContent = "⧉ Widget flottant";
    });
}
window.focusWidget = open;
btn.addEventListener("click", open);
})();
