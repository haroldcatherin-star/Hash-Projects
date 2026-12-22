/* ============================================================================
   MODULE : RÉVISIONS — matières, chapitres, dates d'examen et planning de révision
   prérempli dans les Séances. Module perso : caché tant que « Révisions » n'est pas
   activé dans Personnaliser (préférence `revisions`).
   Données : hashprojects_revisions_v1 (synchronisé avec le compte, module optionnel).
   Les heures faites se lisent dans les Séances (même base) : une séance « Maths — … »
   compte pour Maths. Le planning généré ajoute des séances marquées gen:"rv".
   ============================================================================ */
(function(){
"use strict";
var KEY = "hashprojects_revisions_v1";
var AI_URL = "https://claude.ai/artifact/T3iv88gbA4hWxnZsWF2Bu6";
var SUBJ=[{"id":"maths","name":"Maths","color":"#7c9cff","free":false},{"id":"chimie","name":"Chimie","color":"#ff8a6b","free":false},{"id":"physique","name":"Physique","color":"#b48cff","free":false},{"id":"cs","name":"CS","color":"#4fd1c5","free":false},{"id":"philo","name":"Philo","color":"#e0b458","free":true}];
var CH=[{"id":"m1","s":"maths","t":"Logic, sets & functions"},{"id":"m2","s":"maths","t":"The real numbers ℝ"},{"id":"m3","s":"maths","t":"Complex numbers ℂ"},{"id":"m4","s":"maths","t":"Discrete mathematics"},{"id":"m5","s":"maths","t":"Finite probability"},{"id":"m6","s":"maths","t":"Sequences (and series)"},{"id":"m7","s":"maths","t":"Regularity of functions"},{"id":"m8","s":"maths","t":"Integration in ℝ"},{"id":"m9","s":"maths","t":"Linear algebra: an introduction"},{"id":"m10","s":"maths","t":"Ordinary differential equations"},{"id":"c1","s":"chimie","t":"The atom, light & Bohr model"},{"id":"c2","s":"chimie","t":"Quantum model of the atom"},{"id":"c3","s":"chimie","t":"Electron configurations & periodic trends"},{"id":"c4","s":"chimie","t":"Bonding: Lewis structures"},{"id":"c5","s":"chimie","t":"VSEPR & hybridisation"},{"id":"c6","s":"chimie","t":"Molecular orbital theory"},{"id":"c7","s":"chimie","t":"Thermo 1: Systems, energy & state functions"},{"id":"c8","s":"chimie","t":"Thermo 2: First principle & enthalpies"},{"id":"c9","s":"chimie","t":"Thermo 3: Second principle & entropy"},{"id":"c10","s":"chimie","t":"Thermo 4: Free enthalpy & equilibrium"},{"id":"c11","s":"chimie","t":"Thermo 5: Global entropy, Gibbs energy & vapor pressure"},{"id":"c12","s":"chimie","t":"Thermo 6: Phase equilibria & phase diagrams"},{"id":"p1","s":"physique","t":"Kinematics","prov":1},{"id":"p2","s":"physique","t":"Newton’s laws & dynamics","prov":1},{"id":"p3","s":"physique","t":"Work, energy & power","prov":1},{"id":"p4","s":"physique","t":"Oscillators","prov":1},{"id":"p5","s":"physique","t":"Electric conduction & dipoles"},{"id":"p6","s":"physique","t":"Circuits: Kirchhoff, associations, superposition"},{"id":"p8","s":"physique","t":"Power, Thévenin & Norton"},{"id":"p9","s":"physique","t":"Transients: 1st order (RC, RL)"},{"id":"p10","s":"physique","t":"Transients: 2nd order (RLC)"},{"id":"p7","s":"physique","t":"AC mode (régime sinusoïdal)"},{"id":"s1","s":"cs","t":"Boolean algebra & binary"},{"id":"s2","s":"cs","t":"Working in a computer environment"},{"id":"s3","s":"cs","t":"Python basics & collections"},{"id":"s4","s":"cs","t":"Lists, sets & dictionaries"},{"id":"s5","s":"cs","t":"Introduction to algorithms"},{"id":"s6","s":"cs","t":"Functions"},{"id":"s7","s":"cs","t":"Functions, built-ins & modules"},{"id":"s8","s":"cs","t":"Object-oriented programming"}];
var VAC=[["2026-12-18","maths",14,17],["2026-12-19","physique",10,13],["2026-12-19","philo",14,15],["2026-12-20","chimie",10,13],["2026-12-21","cs",9,12],["2026-12-21","philo",17,18],["2026-12-22","maths",13,16],["2026-12-23","physique",14,16],["2026-12-23","chimie",18,20],["2026-12-24","cs",9,11],["2026-12-26","maths",10,13],["2026-12-27","physique",10,13],["2026-12-27","philo",18,19],["2026-12-28","chimie",11,13],["2026-12-28","cs",14,16],["2026-12-29","maths",11,13],["2026-12-29","physique",14,16],["2026-12-30","chimie",9,12],["2026-12-30","physique",14,17],["2026-12-31","philo",11,13],["2027-01-02","cs",10,13],["2027-01-02","maths",14,16]];

var ALIAS = { maths:["maths","math","mathématiques","maths 1","math 1"], chimie:["chimie","chem","chemistry","thermo","chimie 1"],
              physique:["physique","pc","physics","elec","physique 1"], cs:["cs","info","informatique","comp science"], philo:["philo","philosophie"] };
var SUB = {}; SUBJ.forEach(function(s){ SUB[s.id] = s; });
var DEF = { status:{}, exams:{ maths:"2027-01-11", chimie:"2027-01-13", physique:"2027-01-12", cs:"2027-01-14", philo:"2027-01-15" },
    cfg:{ classEnd:"2026-12-18", classResume:"2027-01-04", readFrom:"2027-01-07", endClass:{1:15,2:17,3:19,4:12,5:17},
          cap:{ cours:2, libre:5, read:6 }, target:{ maths:28, physique:28, chimie:22, cs:22, philo:8 }, xmasOff:true, planStart:"2026-12-12" },
    lastGen:null };
var R;
function norm(d){ d = (d && typeof d === "object") ? d : {}; var r = JSON.parse(JSON.stringify(DEF));
    r.status = Object.assign({}, d.status || {}); r.exams = Object.assign(r.exams, d.exams || {});
    var c = d.cfg || {}; Object.keys(r.cfg).forEach(function(k){ if (c[k] !== undefined) r.cfg[k] = (typeof r.cfg[k] === "object") ? Object.assign(r.cfg[k], c[k]) : c[k]; });
    r.lastGen = d.lastGen || null; return r; }
try { R = norm(JSON.parse(localStorage.getItem(KEY) || "null")); } catch(e) { R = norm(null); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(R)); } catch(e) {} }

var $ = function(id){ return document.getElementById(id); };
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]; }); }
function ymd(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function parse(s){ var p = s.split("-"); return new Date(+p[0], +p[1]-1, +p[2]); }
function addD(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate()+n); }
function today(){ var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
function hm(h){ return String(Math.floor(h)).padStart(2,"0")+":"+String(Math.round((h%1)*60)).padStart(2,"0"); }
function fromHM(s){ if (!s) return null; var p = String(s).split(":"); return +p[0] + (+p[1]||0)/60; }
function hrs(x){ return (Math.round(x*2)/2).toString().replace(".",",")+" h"; }
var MO = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."], DJ = ["dim.","lun.","mar.","mer.","jeu.","ven.","sam."];
function fmt(d){ return DJ[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()]; }
var STL = { todo:"À faire", doing:"En cours", ok:"Fait" };

/* ---------- lien avec les Séances ---------- */
function sessions(){ var p = window.plannerExportState ? window.plannerExportState() : { sessions:[] }; return p.sessions || []; }
function subjOf(name){ var k = String(name||"").split(/\s+[—–-]\s+|\s*:\s*|\s*\(/)[0].trim().toLowerCase();
    for (var id in ALIAS) if (ALIAS[id].indexOf(k) >= 0) return id; return null; }
function worked(s){ return s.focusMin > 0 ? s.focusMin : (s.status === "done" ? (s.duration||0) : 0); }
function hoursDone(sid, from){ return sessions().reduce(function(a, s){ if (s.kind === "pause" || s.date < (from || R.cfg.planStart)) return a;
    var id = subjOf(s.name); return (!sid || id === sid) ? a + worked(s)/60 : a; }, 0); }
function nextChapters(sid){ var cs = CH.filter(function(c){ return c.s === sid; });
    var doing = cs.filter(function(c){ return R.status[c.id] === "doing"; }), todo = cs.filter(function(c){ return (R.status[c.id]||"todo") === "todo"; });
    todo.sort(function(a, b){ return (a.prov?1:0) - (b.prov?1:0); }); return doing.concat(todo); }
function chLabel(c){ var i = CH.filter(function(x){ return x.s === c.s; }).indexOf(c) + 1; return "Ch. "+i+" : "+c.t; }

/* ---------- type de journée ---------- */
function exams(){ return SUBJ.map(function(s){ return R.exams[s.id]; }).sort(); }
function hasVac(k){ return VAC.some(function(v){ return v[0] === k; }); }
function dayType(d){ var k = ymd(d), c = R.cfg, ex = exams();
    if (SUBJ.some(function(s){ return R.exams[s.id] === k; })) return "exam";
    if (c.xmasOff && ["12-24","12-25","12-31","01-01"].indexOf(k.slice(5)) >= 0 && !hasVac(k)) return "off";
    if (k >= c.readFrom && k <= ex[ex.length-1]) return "read";
    if (k > c.classEnd && k < c.classResume) return "vac";
    if (d.getDay() === 0 || d.getDay() === 6) return "libre";
    return "cours"; }
var TYPEL = { cours:"jour de cours", libre:"week-end", vac:"vacances", read:"reading day", exam:"examen", off:"repos" };
function windows(d){ var t = dayType(d);
    if (t === "cours"){ var st = Math.max(+R.cfg.endClass[d.getDay()] + 1, 14); return [[st,19],[20,22]].filter(function(w){ return w[1]-w[0] >= .5; }); }
    if (t === "libre" || t === "vac") return [[9.5,12.5],[14,19]];
    if (t === "read") return [[9,12.5],[14,19],[20,21.5]];
    if (t === "exam") return [[17,19]];
    return []; }
function capOf(d){ var t = dayType(d), c = R.cfg.cap;
    if (t === "cours") return +c.cours + (+R.cfg.endClass[d.getDay()] <= 13 ? 1 : 0);
    if (t === "libre" || t === "vac") return +c.libre; if (t === "read") return +c.read; if (t === "exam") return 2; return 0; }
function freeSegs(ws, busy){ var segs = ws.map(function(w){ return [w[0], w[1]]; });
    busy.forEach(function(b){ var n = []; segs.forEach(function(s){ if (b.b <= s[0] || b.a >= s[1]) { n.push(s); return; } if (b.a > s[0]) n.push([s[0], b.a]); if (b.b < s[1]) n.push([b.b, s[1]]); }); segs = n; });
    return segs.filter(function(s){ return s[1]-s[0] >= 1; }); }

/* ---------- génération du planning ---------- */
function buildPlan(){ var t0 = today(), k0 = ymd(t0), now = new Date(), nowH = Math.ceil((now.getHours()+now.getMinutes()/60)*2)/2;
    var ex = exams(), last = parse(ex[ex.length-1]);
    var evs = (window.plannerExportState ? (window.plannerExportState().events || []) : []);
    var all = sessions(), mine = all.filter(function(s){ return s.gen !== "rv" && s.kind !== "pause"; });
    var Rm = {}; SUBJ.forEach(function(s){ Rm[s.id] = (+R.cfg.target[s.id]||0) - hoursDone(s.id); });
    // séances déjà prévues à la main pour une matière : elles comptent
    mine.forEach(function(s){ if (s.status !== "done" && s.date >= k0){ var id = subjOf(s.name); if (id) Rm[id] -= (s.duration||0)/60; } });
    var queue = {}; SUBJ.forEach(function(s){ queue[s.id] = nextChapters(s.id); });
    var qi = {}; function chapFor(sid){ var q = queue[sid]; if (!q.length) return null; var i = qi[sid] || 0; qi[sid] = i + 1; return q[Math.floor(i/1) % q.length]; }
    var out = [];
    function add(k, sid, a, b){ var c = chapFor(sid); out.push({ date:k, time:hm(a), duration:Math.round((b-a)*60), sid:sid,
        name: SUB[sid].name + " — " + (c ? chLabel(c) : "Révisions") }); Rm[sid] -= (b-a); }
    for (var d = t0; d <= last; d = addD(d, 1)){
        var k = ymd(d), t = dayType(d);
        var busy = mine.filter(function(s){ return s.date === k && s.time; }).map(function(s){ var a = fromHM(s.time); return { a:a, b:a + (s.duration||60)/60 }; });
        evs.forEach(function(e){ if (e.time && k >= e.start && k <= (e.end||e.start)){ var a = fromHM(e.time), b = e.endTime ? fromHM(e.endTime) : a + 1; busy.push({ a:a, b:b > a ? b : a + 1 }); } });
        if (k === k0) busy.push({ a:0, b:nowH });
        if (hasVac(k) && t !== "exam"){
            VAC.filter(function(v){ return v[0] === k; }).forEach(function(v){ freeSegs([[v[2], v[3]]], busy).forEach(function(sg){ add(k, v[1], sg[0], sg[1]); }); });
            continue; }
        var cap = capOf(d) - mine.filter(function(s){ return s.date === k; }).reduce(function(a, s){ return a + (s.duration||0)/60; }, 0);
        if (t === "cours"){ var e = +R.cfg.endClass[d.getDay()]; if (e > 8) busy.push({ a:8, b:e }); }
        var used = {};
        freeSegs(windows(d), busy).forEach(function(sg){ var a = sg[0];
            while (cap >= 1 && sg[1] - a >= 1){
                var c = SUBJ.filter(function(s){ return R.exams[s.id] > k && Rm[s.id] > .4; });
                if (!c.length) break;
                c.sort(function(x, y){ function sc(s){ var dl = Math.max(1, (parse(R.exams[s.id]) - d)/864e5); return Rm[s.id]/dl * (used[s.id] ? .35 : 1); } return sc(y) - sc(x); });
                var sid = c[0].id, len = Math.min(2, Math.ceil(Rm[sid] - 1e-6), Math.floor(cap + 1e-6), Math.floor(sg[1] - a + 1e-6));
                if (len < 1) break;
                add(k, sid, a, a + len); cap -= len; used[sid] = 1; a += len; } }); }
    var left = 0; SUBJ.forEach(function(s){ if (Rm[s.id] > 0) left += Rm[s.id]; });
    return { list: out, left: left }; }
function applyPlan(){ var P = buildPlan(), k0 = ymd(today());
    if (!window.plannerReplaceGenerated){ toast("Séances indisponibles"); return; }
    var r = window.plannerReplaceGenerated("rv", k0, P.list);
    R.lastGen = { at: new Date().toISOString(), n: r.added, left: Math.round(P.left) }; save(); render();
    toast(r.added + " séances de révision prévues jusqu'aux examens"); }
function clearPlan(){ if (!window.plannerReplaceGenerated) return; var r = window.plannerReplaceGenerated("rv", ymd(today()), []);
    R.lastGen = null; save(); render(); toast(r.removed + " séances retirées"); }
function toast(m){ if (window.showToast) window.showToast(m); }

/* ---------- vue ---------- */
var open = null;
function render(){ var root = $("rv-root"); if (!root) return;
    var t0 = today(), ex = exams(), first = parse(ex[0]), J = Math.max(0, Math.round((first - t0)/864e5));
    var mon = addD(t0, -((t0.getDay()+6)%7)), wk = hoursDone(null, ymd(mon)), done = hoursDone(), tot = SUBJ.reduce(function(a, s){ return a + (+R.cfg.target[s.id]||0); }, 0);
    var gen = sessions().filter(function(s){ return s.gen === "rv" && s.status !== "done" && s.date >= ymd(t0); });
    var h = '<div class="rv-top panel"><div class="rv-j"><strong>J-'+J+'</strong><span>avant le premier examen, '+esc(fmt(first))+'</span></div>'+
        '<div class="rv-stats"><div><strong>'+hrs(wk)+'</strong><span>cette semaine</span></div><div><strong>'+hrs(done)+'</strong><span>sur '+hrs(tot)+' visées</span></div><div><strong>'+gen.length+'</strong><span>séances prévues</span></div></div></div>';
    h += '<section class="panel rv-plan"><div class="section-title"><h2>Planning de révision</h2><span class="count">aujourd\'hui : '+esc(TYPEL[dayType(t0)])+'</span></div>'+
        '<p class="rv-hint">Je place tes heures de révision dans tes Séances, jusqu\'aux examens : tard les jours de cours, plus chargé le week-end et pendant les reading days, et tes créneaux de vacances tels quels. Tu les déplaces, modifies ou valides ensuite comme n\'importe quelle séance.</p>'+
        '<div class="rv-actions"><button type="button" id="rv-gen">'+(gen.length ? "Recalculer mon planning" : "Préparer mon planning")+'</button>'+
        (gen.length ? '<button type="button" class="btn-ghost" id="rv-clear">Retirer les séances prévues</button>' : '')+
        '<button type="button" class="btn-ghost" id="rv-see">Voir dans Séances</button></div>'+
        (R.lastGen && R.lastGen.left >= 1 ? '<p class="rv-warn">'+R.lastGen.left+' h ne rentrent pas avant les examens : augmente tes heures max par jour ou baisse un objectif dans les réglages ci-dessous.</p>' : '')+
        '</section>';
    h += '<div class="rv-grid">' + SUBJ.map(function(s){ var cs = CH.filter(function(c){ return c.s === s.id; }), ok = cs.filter(function(c){ return R.status[c.id] === "ok"; }).length,
            hd = hoursDone(s.id), tg = +R.cfg.target[s.id] || 0, isOpen = open === s.id;
        return '<section class="panel rv-sub" style="--sc:'+s.color+'"><button type="button" class="rv-subhead" data-open="'+s.id+'" aria-expanded="'+isOpen+'">'+
            '<span class="rv-dot"></span><span class="rv-name">'+esc(s.name)+'</span><span class="count">'+(cs.length ? ok+'/'+cs.length+' chap. · ' : '')+hrs(hd)+' / '+hrs(tg)+'</span></button>'+
            '<div class="progress"><div style="width:'+Math.min(100, tg ? 100*hd/tg : 0)+'%;background:var(--sc)"></div></div>'+
            '<div class="rv-exam">Examen : '+esc(fmt(parse(R.exams[s.id])))+'</div>'+
            (isOpen ? '<div class="rv-chaps">'+(cs.map(function(c, i){ var st = R.status[c.id] || "todo";
                return '<div class="rv-ch'+(st === "ok" ? " ok" : "")+'"><div class="rv-cht"><span>Ch. '+(i+1)+'</span> '+esc(c.t)+(c.prov ? ' <em>provisoire</em>' : '')+'</div>'+
                    '<div class="rv-seg" role="group" aria-label="Statut">'+["todo","doing","ok"].map(function(v){ return '<button type="button" data-st="'+c.id+'" data-v="'+v+'" aria-pressed="'+(st===v)+'">'+STL[v]+'</button>'; }).join("")+'</div>'+
                    '<a class="rv-ai" href="'+AI_URL+'#ch-'+c.id+'" target="_blank" rel="noopener">Réviser avec l\'IA</a></div>'; }).join("") || '<div class="hm-empty">Pas encore de chapitres pour cette matière.</div>')+'</div>' : '')+
            '</section>'; }).join("") + '</div>';
    var c = R.cfg, JR = ["","Lun","Mar","Mer","Jeu","Ven"];
    h += '<details class="panel rv-set"><summary>Réglages des révisions</summary><form id="rv-form">'+
        '<h3>Dates des examens</h3><div class="rv-f">'+SUBJ.map(function(s){ return '<label>'+esc(s.name)+'<input type="date" data-ex="'+s.id+'" value="'+esc(R.exams[s.id])+'"></label>'; }).join("")+'</div>'+
        '<h3>Calendrier</h3><div class="rv-f"><label>Dernier jour de cours<input type="date" id="rv-ce" value="'+esc(c.classEnd)+'"></label><label>Reprise des cours<input type="date" id="rv-cr" value="'+esc(c.classResume)+'"></label><label>Début des reading days<input type="date" id="rv-rf" value="'+esc(c.readFrom)+'"></label></div>'+
        '<h3>Fin des cours (heure)</h3><div class="rv-f">'+[1,2,3,4,5].map(function(i){ return '<label>'+JR[i]+'<input type="number" min="8" max="21" step="0.5" data-ec="'+i+'" value="'+esc(c.endClass[i])+'"></label>'; }).join("")+'</div>'+
        '<h3>Heures max de révision par jour</h3><div class="rv-f"><label>Jour de cours<input type="number" min="0" max="12" step="1" data-cap="cours" value="'+esc(c.cap.cours)+'"></label><label>Week-end, vacances<input type="number" min="0" max="12" step="1" data-cap="libre" value="'+esc(c.cap.libre)+'"></label><label>Reading day<input type="number" min="0" max="12" step="1" data-cap="read" value="'+esc(c.cap.read)+'"></label></div>'+
        '<h3>Objectif d\'heures d\'ici les examens</h3><div class="rv-f">'+SUBJ.map(function(s){ return '<label>'+esc(s.name)+'<input type="number" min="0" max="200" data-tg="'+s.id+'" value="'+esc(c.target[s.id])+'"></label>'; }).join("")+'</div>'+
        '<label class="rv-line"><input type="checkbox" id="rv-xo" '+(c.xmasOff ? "checked" : "")+'> Pas de révisions les 24, 25, 31 décembre et 1er janvier</label>'+
        '<button type="submit">Enregistrer</button></form></details>';
    root.innerHTML = h;
    $("rv-gen").onclick = applyPlan; var cl = $("rv-clear"); if (cl) cl.onclick = clearPlan;
    $("rv-see").onclick = function(){ if (typeof switchModule === "function") switchModule("sessions"); };
    root.querySelectorAll("[data-open]").forEach(function(b){ b.onclick = function(){ open = open === b.dataset.open ? null : b.dataset.open; render(); }; });
    root.querySelectorAll("[data-st]").forEach(function(b){ b.onclick = function(){ R.status[b.dataset.st] = b.dataset.v; save(); render(); }; });
    $("rv-form").onsubmit = function(e){ e.preventDefault();
        root.querySelectorAll("[data-ex]").forEach(function(i){ if (i.value) R.exams[i.dataset.ex] = i.value; });
        root.querySelectorAll("[data-ec]").forEach(function(i){ c.endClass[i.dataset.ec] = Math.max(8, Math.min(21, +i.value || 17)); });
        root.querySelectorAll("[data-cap]").forEach(function(i){ c.cap[i.dataset.cap] = Math.max(0, Math.min(12, +i.value || 0)); });
        root.querySelectorAll("[data-tg]").forEach(function(i){ c.target[i.dataset.tg] = Math.max(0, +i.value || 0); });
        [["rv-ce","classEnd"],["rv-cr","classResume"],["rv-rf","readFrom"]].forEach(function(p){ var v = $(p[0]).value; if (v) c[p[1]] = v; });
        c.xmasOff = $("rv-xo").checked; save(); toast("Réglages enregistrés. Recalcule ton planning pour les appliquer."); render(); };
}

window.revisionsRender = render;
window.revisionsSubjectColor = function(name){ var id = subjOf(name); return id ? SUB[id].color : null; };
window.revisionsExportState = function(){ return R; };
window.revisionsImport = function(d){ R = norm(d); save(); render(); };
render();
})();
