/* =====================================================================
   Modules ajoutés le 17/12/2026 : Interro adaptée + Planning (kanban)
   Aucune IA dans l'application : l'interro choisit parmi les questions
   déjà rédigées (fiches, cours vus en classe, tests ciblés des copies),
   en donnant plus de poids aux erreurs, aux cours récents et aux contrôles.
   ===================================================================== */

/* ---------- Emploi du temps (2026-2027, sans nom de professeur ni salle) ---------- */
// j : 1 = lundi … 5 = vendredi ; sem : "" toutes les semaines, "A" ou "B"
const EDT_DEFAUT = [
  [1, "08:30", "09:25", "Histoire-géographie-EMC"], [1, "09:30", "10:25", "Mathématiques"], [1, "10:45", "12:40", "EPS"], [1, "14:10", "15:05", "Anglais"], [1, "16:25", "17:15", "Italien"],
  [2, "08:30", "09:25", "Italien", "A"], [2, "08:30", "09:25", "Histoire-géographie-EMC", "B"], [2, "09:30", "10:25", "Éducation musicale"], [2, "10:45", "11:40", "Anglais"], [2, "11:45", "12:40", "Mathématiques"], [2, "14:10", "15:05", "Français"], [2, "15:25", "16:20", "Français"],
  [3, "08:30", "09:25", "SVT"], [3, "09:30", "10:25", "Physique-chimie"], [3, "10:45", "11:40", "Histoire-géographie-EMC"], [3, "11:45", "12:40", "EPS"],
  [4, "08:30", "09:25", "Histoire-géographie-EMC", "A"], [4, "10:45", "11:40", "Français"], [4, "14:10", "15:05", "Français"], [4, "15:25", "16:20", "Technologie"],
  [5, "08:30", "09:25", "SVT", "A"], [5, "08:30", "09:25", "Histoire-géographie-EMC", "B"], [5, "09:30", "10:25", "Physique-chimie", "A"], [5, "09:30", "10:25", "Technologie", "B"], [5, "10:45", "11:40", "Mathématiques"], [5, "11:45", "12:40", "Mathématiques", "A"], [5, "14:10", "15:05", "Italien"], [5, "15:25", "16:20", "Anglais"], [5, "16:25", "17:15", "Arts plastiques"]
].map(([j, d, f, m, sem]) => ({ j, d, f, m, sem: sem || "" }));
function edt() { const p = lireProgresLocal("edt"); return Array.isArray(p?.cours) && p.cours.length ? p.cours : EDT_DEFAUT; }

// Vacances zone C 2026-2027 (dernier jour de classe exclu → reprise) et jours sans classe
const VACANCES = [["2026-12-19", "2027-01-04", "Vacances de Noël"], ["2027-02-06", "2027-02-22", "Vacances d'hiver"], ["2027-04-03", "2027-04-19", "Vacances de printemps"], ["2027-07-03", "2027-09-01", "Vacances d'été"]];
const SANS_CLASSE = ["2027-05-06", "2027-05-07", "2027-05-17"]; // Ascension + pont, lundi de Pentecôte
const ABREV = { "Français": "Fr", "Mathématiques": "Maths", "Physique-chimie": "PC", "SVT": "SVT", "Technologie": "Techno", "Histoire-géographie-EMC": "HG", "Anglais": "Ang", "Italien": "Ita" };
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

/* ---------- Dates ---------- */
function isoJ(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function deIso(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function plusJ(s, n) { const d = deIso(s); d.setDate(d.getDate() + n); return isoJ(d); }
function lundiDe(s) { const d = deIso(s); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return isoJ(d); }
function aujourdhui() { return isoJ(new Date()); }
function jourCourt(s) { const d = deIso(s); const j = JOURS[d.getDay()]; return j[0].toUpperCase() + j.slice(1) + " " + d.getDate() + " " + d.toLocaleDateString("fr-FR", { month: "short" }); }
function vacancesDe(s) { return VACANCES.find(([a, b]) => s >= a && s < b) || null; }
function aClasse(s) { const k = deIso(s).getDay(); return k >= 1 && k <= 5 && !vacancesDe(s) && !SANS_CLASSE.includes(s); }

/* ---------- Données du planning ---------- */
function planning() { return lireProgresLocal("planning") || { controles: [], statuts: {}, perso: [], interros: {} }; }
async function majPlanning(fn) { const p = JSON.parse(JSON.stringify(planning())); fn(p); p.controles ||= []; p.statuts ||= {}; p.perso ||= []; p.interros ||= {}; await saveProgres("planning", p); render(); }
function typeSemaine(lundi) {
  const p = planning(); if (!p.refLundi || !p.refType) return null;
  const n = Math.round((deIso(lundi) - deIso(p.refLundi)) / 604800000);
  return (Math.abs(n) % 2 === 0) === (p.refType === "A") ? "A" : "B";
}
function coursDuJour(s) {
  if (!aClasse(s)) return [];
  const t = typeSemaine(lundiDe(s)), j = deIso(s).getDay();
  return edt().filter(c => c.j === j && (!c.sem || !t || c.sem === t)).sort((a, b) => a.d.localeCompare(b.d));
}
function matieresDuJour(s) { return [...new Set(coursDuJour(s).map(c => c.m).filter(m => MATIERES.includes(m)))]; }

/* ---------- Mémoire des réponses et points faibles ---------- */
function mesRevsToutes() { return S.revs.filter(r => r.eleveId === sid()); }
function matiereDe(r) { return r.matiere || COMP[r.competence]?.mat || (String(r.chapitre || "").split(":")[0]) || null; }
function historiqueQuestions() {
  // clé "revId#i" → { vu, faux, juste, dernier }
  const H = {}, note = (k, ok, at) => { const x = H[k] ||= { vu: 0, faux: 0, juste: 0, dernier: null }; x.vu++; ok ? x.juste++ : x.faux++; x.dernier = ok; x.at = at; };
  const pref = sid() + "_";
  for (const p of S.progress) {
    if (!p.id?.startsWith(pref) || !p.answers) continue;
    const rid = p.id.slice(pref.length);
    if (rid.startsWith("adapt-")) {
      const def = planning().interros?.[rid.slice(6)];
      if (def) Object.entries(p.answers).forEach(([i, a]) => { const k = def.sources?.[i]; if (k && a) note(k, !!a.ok, p.updatedAt); });
    } else Object.entries(p.answers).forEach(([i, a]) => { if (a) note(rid + "#" + i, !!a.ok, p.updatedAt); });
  }
  return H;
}
function niveauxCompetences() {
  // moyenne sur 3 de chaque compétence, toutes matières (copies + tests)
  const st = {}, add = (c, v) => { if (!c || v == null || isNaN(v)) return; const x = st[c] ||= { s: 0, n: 0 }; x.s += v; x.n++; };
  for (const e of S.evals.filter(e => e.eleveId === sid())) for (const q of e.questions || []) if (typeof q.maitrise === "number") add(q.competence, q.maitrise);
  for (const r of S.results.filter(r => r.eleveId === sid() && r.total)) add(r.competence, r.score / r.total * 3);
  const out = {}; for (const c in st) out[c] = st[c].s / st[c].n; return out;
}
function chapitresFaibles() {
  // chapitres travaillés dont le dernier test est sous 60 % ou cités dans une copie avec des erreurs
  const res = {}; const revs = mesRevsToutes();
  for (const r of S.results.filter(r => r.eleveId === sid() && r.total)) {
    const rev = revs.find(x => x.id === r.revisionId); if (!rev?.chapitre) continue;
    const prev = res[rev.chapitre]; if (!prev || String(r.date) > prev.date) res[rev.chapitre] = { date: String(r.date), taux: r.score / r.total };
  }
  const faibles = new Set(Object.entries(res).filter(([, v]) => v.taux < 0.6).map(([k]) => k));
  for (const e of S.evals.filter(e => e.eleveId === sid())) if (e.chapitre && (e.questions || []).some(q => typeof q.maitrise === "number" && q.maitrise <= 1)) faibles.add(e.chapitre);
  return faibles;
}
function controlesAVenir(jours = 10) { const a = aujourdhui(), b = plusJ(a, jours); return (planning().controles || []).filter(c => c.date >= a && c.date <= b); }

/* ---------- Banque de questions ---------- */
function banqueQuestions() {
  const out = [], cours = mesCours();
  for (const r of mesRevsToutes()) {
    if (r.type === "annale") continue;
    const m = matiereDe(r), base = { matiere: m, chapitre: r.chapitre || null, comp: r.competence, titre: r.titre };
    (r.contenu?.questions || []).forEach((q, i) => out.push({ ...base, q, cle: r.id + "#" + i, origine: r.type === "chapitre" ? "fiche" : "perso" }));
    (r.contenu?.enClasse || []).forEach((b, bi) => (b.questions || []).forEach((q, i) => out.push({ ...base, q, cle: r.id + "_classe" + bi + "#" + i, origine: "classe", cours: b.titre || null, dateCours: b.date || null })));
  }
  out.push(...questionsBanque(mesRevsToutes()));
  // chapitres dont un cours photographié est en attente (pas encore de questions) : on renforce leur fiche
  const recents = new Set(cours.filter(c => c.chapitre && coursRecent(c.createdAt)).map(c => c.chapitre));
  out.forEach(x => { if (x.chapitre && recents.has(x.chapitre)) x.coursRecent = true; });
  return out.filter(x => x.q && x.q.q);
}
// Les cours du 1er trimestre ont été photographiés d'un coup : leur date est celle de la photo, pas de la leçon.
const FIN_RATTRAPAGE = "2026-12-22";
function coursRecent(date) { return !!date && date > FIN_RATTRAPAGE && (Date.now() - new Date(date)) < 21 * 864e5; }
function chapitresVus() {
  // un chapitre compte comme vu s'il y a un cours, une copie ou un test fait dessus
  const vus = new Set();
  for (const r of mesRevsToutes()) if (r.chapitre && r.type !== "annale" && ((r.contenu?.enClasse || []).length || r.type === "quiz" || r.type === "fiche")) vus.add(r.chapitre);
  for (const e of S.evals.filter(e => e.eleveId === sid())) if (e.chapitre) vus.add(e.chapitre);
  for (const c of mesCours()) if (c.chapitre) vus.add(c.chapitre);
  for (const c of planning().controles || []) if (c.chapitre) vus.add(c.chapitre);
  for (const r of S.results.filter(r => r.eleveId === sid())) { const rev = S.revs.find(x => x.id === r.revisionId); if (rev?.chapitre) vus.add(rev.chapitre); }
  return vus;
}
function choisirQuestions({ matiere = null, chapitre = null, n = 10 } = {}) {
  const H = historiqueQuestions(), niv = niveauxCompetences(), faibles = chapitresFaibles(), ctl = controlesAVenir(10);
  const demain = matieresDuJour(plusJ(aujourdhui(), 1));
  let pool = banqueQuestions();
  if (matiere) pool = pool.filter(x => x.matiere === matiere);
  if (!chapitre) { const vus = chapitresVus(), p1 = pool.filter(x => vus.has(x.chapitre)); if (p1.length) pool = p1; }
  if (chapitre) { const p2 = pool.filter(x => x.chapitre === chapitre); if (p2.length >= Math.min(n, 4)) pool = p2; }
  const cand = pool.map(x => {
    const h = H[x.cle]; let w = 1; const why = [];
    if (x.origine === "classe") { w += 2.5; why.push("classe"); if (coursRecent(x.dateCours)) w += 1.5; }
    if (x.coursRecent) { w += 1.2; why.push("classe"); }
    if (x.origine === "perso") { w += 1.5; why.push("copie"); }
    if (x.origine === "banque" && !h) { w += 1.5; why.push("nouvelle"); }
    if (!h) w += 1; else if (h.dernier === false) { w += 4; why.push("erreur"); } else w = Math.max(0.15, w - 0.6 * h.juste + 0.8 * h.faux);
    const nc = niv[x.comp]; if (nc != null && nc < 1.5) { w += 2; why.push("faible"); } else if (nc != null && nc < 2.2) w += 0.8;
    if (x.chapitre && faibles.has(x.chapitre)) { w += 2; why.push("faible"); }
    if (ctl.some(c => c.chapitre && c.chapitre === x.chapitre)) { w += 4; why.push("controle"); } else if (ctl.some(c => c.matiere === x.matiere)) { w += 1.2; why.push("controle"); }
    if (!matiere && demain.includes(x.matiere)) w += 0.8;
    return { ...x, w, why };
  });
  const pris = [], parRev = {};
  while (pris.length < n && cand.length) {
    const tot = cand.reduce((s, c) => s + c.w, 0); let r = Math.random() * tot, k = 0;
    for (; k < cand.length - 1; k++) { r -= cand[k].w; if (r <= 0) break; }
    const c = cand.splice(k, 1)[0], rev = c.cle.split("#")[0];
    if ((parRev[rev] || 0) >= 4 && cand.some(x => !x.cle.startsWith(rev + "#"))) continue;
    parRev[rev] = (parRev[rev] || 0) + 1; pris.push(c);
  }
  return pris;
}

/* ---------- Écran Interro adaptée (Réviser → Interro adaptée) ---------- */
function ouvrirInterro(cfg) { S.interroCfg = { matiere: null, chapitre: null, n: 10, ...cfg }; S.revMode = "interro"; try { localStorage.setItem("cr.revmode", "interro"); } catch (_) {} go("reviser"); }
function cleInterro(cfg) { return aujourdhui().replace(/-/g, "") + "-" + [cfg.matiere ? ABREV[cfg.matiere] : "tout", cfg.chapitre ? cfg.chapitre.split(":")[1] : "", cfg.n].filter(Boolean).join("-").replace(/[^A-Za-z0-9-]/g, ""); }
const VERSION_TIRAGE = 3;
function interroCommencee(key) {
  const id = sid() + "_adapt-" + key;
  if (Object.keys(S.progress.find(p => p.id === id)?.answers || {}).length) return true;
  try { return Object.keys(JSON.parse(localStorage.getItem("cr.p." + id) || "null")?.answers || {}).length > 0; } catch (_) { return false; }
}
// D'où vient la question : matière, puis cours ou chapitre
function sourceQuestion(x) { return [ABREV[x.matiere] || x.matiere, x.cours || x.titre].filter(Boolean).join(" · "); }
function viewInterro(s, modes) {
  const cfg = S.interroCfg ||= { matiere: null, chapitre: null, n: 10 };
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Révision personnalisée"), h("h2", null, "Interro adaptée")), modes),
    h("p", { class: "muted" }, "Les questions sont choisies pour toi : d'abord les cours vus en classe, les questions ratées, tes points faibles et les contrôles qui arrivent."));
  const selM = h("select", { "aria-label": "Matière" }, h("option", { value: "" }, "Toutes les matières"), MATIERES.map(m => h("option", { value: m, selected: cfg.matiere === m }, m)));
  const selC = h("select", { "aria-label": "Chapitre" }, h("option", { value: "" }, "Tous les chapitres"), (cfg.matiere ? chapitresDe(cfg.matiere) : []).map(([v, l]) => h("option", { value: v, selected: cfg.chapitre === v }, l)));
  const selN = h("select", { "aria-label": "Nombre de questions" }, [5, 10, 15].map(k => h("option", { value: k, selected: cfg.n === k }, k + " questions")));
  selM.onchange = () => { cfg.matiere = selM.value || null; cfg.chapitre = null; render(); };
  selC.onchange = () => { cfg.chapitre = selC.value || null; render(); };
  selN.onchange = () => { cfg.n = Number(selN.value); render(); };
  const reglages = h("div", { class: "card" }, h("div", { class: "form-row" }, selM, selC, selN));

  const p = planning(), key = cleInterro(cfg);
  let def = p.interros?.[key];
  // interro tirée avec les anciennes règles et pas commencée : on la retire au sort
  if (def && def.v !== VERSION_TIRAGE && !interroCommencee(key)) def = null;
  const corps = h("div", { class: "card" });
  if (!def) {
    const qs = choisirQuestions(cfg);
    if (!qs.length) { corps.append(h("p", { class: "muted" }, "Pas encore de questions pour ce choix. Les fiches et les cours vus en classe en ajouteront.")); return [head, reglages, corps]; }
    def = { v: VERSION_TIRAGE, sources: qs.map(x => x.cle), why: qs.map(x => x.why[0] || ""), matiere: cfg.matiere, chapitre: cfg.chapitre, comp: plusFrequent(qs.map(x => x.comp)), createdAt: new Date().toISOString() };
    // on garde les 40 dernières interros
    majPlanningSilencieux(pl => { pl.interros[key] = def; const ks = Object.keys(pl.interros).sort(); while (ks.length > 40) delete pl.interros[ks.shift()]; });
  }
  const banque = Object.fromEntries(banqueQuestions().map(x => [x.cle, x]));
  const qs = def.sources.map(k => banque[k]).filter(Boolean);
  const comptes = def.why.reduce((o, w) => (w && (o[w] = (o[w] || 0) + 1), o), {});
  const libel = { classe: "vu en classe", erreur: "déjà raté", faible: "point faible", controle: "pour le contrôle", copie: "erreur de copie", nouvelle: "nouvelle" };
  corps.append(h("div", { class: "head" }, h("h3", null, (cfg.matiere || "Toutes matières") + (cfg.chapitre ? " · " + cfg.chapitre.split(":")[1] : "") + ` · ${qs.length} questions`),
    h("button", { class: "btn small", type: "button", onclick: () => majPlanning(pl => { delete pl.interros[key]; }) }, "Autres questions")),
    h("div", { class: "pourquoi" }, Object.entries(comptes).map(([w, n]) => h("span", { class: "chip c2" }, `${n} ${libel[w] || w}`))),
    h("div", { class: "muted", style: "font-size:.85rem" }, qs.map((x, i) => (i ? " · " : "") + (i + 1) + ". " + (ABREV[x.matiere] || x.matiere) + (x.chapitre ? " " + x.chapitre.split(":")[1] : "")).join("")),
    renderQuiz({ id: "adapt-" + key, competence: def.comp, contenu: { questions: qs.map(x => ({ ...x.q, matiere: x.matiere, source: sourceQuestion(x) })) } }));
  return [head, reglages, corps];
}
function plusFrequent(a) { const c = {}; a.forEach(x => x && (c[x] = (c[x] || 0) + 1)); return Object.entries(c).sort((x, y) => y[1] - x[1])[0]?.[0] || null; }
function majPlanningSilencieux(fn) { const p = JSON.parse(JSON.stringify(planning())); p.controles ||= []; p.statuts ||= {}; p.perso ||= []; p.interros ||= {}; fn(p); saveProgres("planning", p); }

/* ---------- Génération des cartes de la semaine ---------- */
function pointsFaibles(nb = 2) {
  const niv = niveauxCompetences();
  const l = Object.entries(niv).filter(([c]) => COMP[c]).sort((a, b) => a[1] - b[1]).slice(0, nb).map(([c, v]) => ({ comp: c, niv: v }));
  return l;
}
function cartesSemaine(lundi) {
  const cartes = [], fin = plusJ(lundi, 7), num = Math.round(deIso(lundi) / 604800000);
  const add = c => cartes.push(c);
  const faibles = pointsFaibles(2);
  for (let k = 0; k < 7; k++) {
    const d = plusJ(lundi, k), jw = deIso(d).getDay(), vac = vacancesDe(d), demain = plusJ(d, 1);
    const matsDemain = matieresDuJour(demain);
    if (matsDemain.length) add({ id: "prep_" + d, date: d, type: "prep", titre: "Préparer les cours de " + JOURS[deIso(demain).getDay()], mats: matsDemain, duree: 15, texte: "Pour chaque matière : 5 questions sur ce que tu fais en ce moment." });
    if (aClasse(d)) {
      if (jw === 1 || jw === 3) add({ id: "dict_" + d, date: d, type: "dictee", titre: "Dictée du jour", duree: 15, texte: "Ta dictée conseillée, choisie selon tes fautes." });
      if (jw === 2 || jw === 4) add({ id: "interro_" + d, date: d, type: "interro", titre: "Interro adaptée", duree: 10, texte: "10 questions : cours vus en classe et erreurs à retravailler." });
      if (jw === 3) add({ id: "faible1_" + d, date: d, type: "faible", comp: faibles[0]?.comp, titre: "Point faible : " + (COMP[faibles[0]?.comp]?.label || "lire le sens profond d'un texte"), duree: 25, texte: "Mercredi après-midi : une fiche et son test sur ton point le plus fragile." });
      if (jw === 5) add({ id: "photos_" + d, date: d, type: "photos", titre: "Photographier les cours de la semaine", duree: 5, texte: "Les nouveaux chapitres : les questions de l'interro viendront de tes cours." });
    } else if (jw === 6) {
      const tour = ["Français", "Mathématiques", "Histoire-géographie-EMC", ["Physique-chimie", "SVT", "Technologie"][Math.abs(num) % 3]][Math.abs(num) % 4];
      add({ id: "brevet_" + d, date: d, type: "brevet", matiere: tour, titre: "Sujet du brevet : " + tour, duree: 45, texte: vac ? "Pendant les vacances : un sujet complet, au calme." : "Un sujet en conditions réelles, puis la correction." });
      add({ id: "faible2_" + d, date: d, type: "faible", comp: faibles[1]?.comp || faibles[0]?.comp, titre: "Point faible : " + (COMP[faibles[1]?.comp || faibles[0]?.comp]?.label || "accords et participe passé"), duree: 20, texte: "Une fiche ciblée et son test." });
    } else if (jw === 0) {
      add({ id: "bilan_" + d, date: d, type: "interro", titre: "Interro bilan de la semaine", duree: 15, n: 15, texte: "15 questions sur tout ce qui a été vu." });
    } else if (vac) {
      if (jw === 2 || jw === 4) add({ id: "vac_interro_" + d, date: d, type: "interro", titre: "Interro adaptée (vacances)", duree: 10, texte: "Pour garder le rythme sans y passer la journée." });
      if (jw === 3) add({ id: "vac_dict_" + d, date: d, type: "dictee", titre: "Dictée (vacances)", duree: 15 });
    }
  }
  // Contrôles annoncés : J-3 relire, J-2 interro ciblée, J-1 test de la fiche, J+3 photographier la copie
  for (const c of planning().controles || []) {
    const lab = "Contrôle de " + c.matiere + (c.titre ? " (" + c.titre + ")" : "") + " " + jourCourt(c.date);
    [[-3, "relire", "Relire la fiche et le cours", 20], [-2, "interro", "Interro ciblée", 15], [-1, "test", "Dernier tour : test de la fiche", 15], [3, "copie", "Photographier la copie corrigée", 5]].forEach(([dj, t, titre, duree]) => {
      const d = plusJ(c.date, dj); if (d < lundi || d >= fin) return;
      add({ id: `ctl_${c.id}_${t}`, date: d, type: "ctl-" + t, ctl: c, titre, sous: lab, duree });
    });
    if (c.date >= lundi && c.date < fin) add({ id: `ctl_${c.id}_jour`, date: c.date, type: "ctl-jour", ctl: c, titre: "Contrôle de " + c.matiere + (c.titre ? " (" + c.titre + ")" : ""), sous: "Le jour J : relis seulement « L'essentiel ».", duree: 0 });
  }
  if (typeof cartesPrepaSemaine === "function") cartesPrepaSemaine(lundi).forEach(add);
  if (typeof cartesPixSemaine === "function") cartesPixSemaine(lundi).forEach(add);
  for (const x of planning().perso || []) if (x.date >= lundi && x.date < fin) add({ ...x, type: "perso" });
  if (typeof cartesConversation === "function") cartesConversation(lundi).forEach(add);
  cartes.sort((a, b) => a.date.localeCompare(b.date) || ordreType(a) - ordreType(b));
  return typeof ajouterRecres === "function" ? ajouterRecres(cartes) : cartes;
}
function ordreType(c) { return ["ctl-jour", "ctl-test", "ctl-interro", "ctl-relire", "prep", "interro", "dictee", "faible", "brevet", "prepa", "pix", "pix-interro", "pix-memo", "ia", "conv", "photos", "ctl-copie", "perso"].indexOf(c.type); }

/* Ouvre une fiche, un test ou un sujet enregistré (liens des tâches du planning, 30/12/2026) */
function ouvrirRevision(id) {
  const r = (S.revs || []).find(x => x.id === id && x.eleveId === sid());
  if (!r) { alert("Ce contenu n'est pas encore chargé : rouvre l'application."); return; }
  const m = r.matiere || COMP[r.competence]?.mat || "Français";
  S.matiere = m; try { localStorage.setItem("cr.matiere", m); } catch (_) {}
  if (r.type === "annale") { S.revMode = "brevet"; go("reviser", r.id); return; }
  S.revMode = "perso"; try { localStorage.setItem("cr.revmode", "perso"); } catch (_) {}
  openRev = r.id; go("reviser", r.competence);
}
function ouvrirFiche(chapitre) { const [m] = chapitre.split(":"); S.matiere = m; try { localStorage.setItem("cr.matiere", m); } catch (_) {} S.revMode = "prog"; go("reviser", chapitre); }
function actionsCarte(c) {
  const b = (t, fn, cls = "btn small") => h("button", { class: cls, type: "button", onclick: fn }, t);
  switch (c.type) {
    case "prep": return c.mats.map(m => b(ABREV[m] || m, () => ouvrirInterro({ matiere: m, n: 5 })));
    case "interro": return [b("Commencer", () => ouvrirInterro({ n: c.n || 10 }), "btn small primary")];
    case "dictee": return [b("Ouvrir les dictées", () => go("dictee"), "btn small primary")];
    case "faible": return [b("Ouvrir", () => { if (c.comp && COMP[c.comp]) { S.matiere = COMP[c.comp].mat; S.revMode = "perso"; go("reviser", c.comp); } else ouvrirFiche("Français:F8"); }, "btn small primary")];
    case "brevet": return [b("Ouvrir les sujets", () => { S.matiere = c.matiere; S.revMode = "brevet"; go("reviser"); }, "btn small primary")];
    case "photos": return [b("Mes cours", () => go("cours"), "btn small primary")];
    case "ctl-relire": return [c.ctl.chapitre ? b("Ouvrir la fiche", () => ouvrirFiche(c.ctl.chapitre), "btn small primary") : b("Mes cours", () => go("cours"))];
    case "ctl-interro": return [b("Commencer", () => ouvrirInterro({ matiere: c.ctl.matiere, chapitre: c.ctl.chapitre || null, n: 10 }), "btn small primary")];
    case "ctl-test": return [c.ctl.chapitre ? b("Test de la fiche", () => ouvrirFiche(c.ctl.chapitre), "btn small primary") : b("Interro", () => ouvrirInterro({ matiere: c.ctl.matiere, n: 15 }), "btn small primary")];
    case "ctl-copie": return [b("Ajouter la copie", () => go("ajout"), "btn small primary")];
    case "prepa": return [b("Ouvrir", () => go("prepa", c.genre + ":" + c.doc), "btn small primary")];
    case "pix": case "ia": return [b("Ouvrir la fiche", () => go("numerique", c.doc), "btn small primary")];
    case "pix-interro": return [b("Commencer", () => { S.interroPix = null; S.interroPixN = c.n || 10; go("numerique", "interro"); }, "btn small primary")];
    case "pix-memo": return [b("Fiche mémo", () => go("numerique", "memo"), "btn small primary")];
    case "recre": return [b("Jouer", () => { PARTIE = null; go("recre", c.jeu); }, "btn small primary")];
    case "conv": return [b("Commencer", () => ouvrirConversation(c.langue, c.scene), "btn small primary")];
    case "perso": return (c.liens || []).map((l, i) => b(l.t, () => l.interro ? ouvrirInterro({ matiere: l.interro, n: l.n || 10 }) : ouvrirRevision(l.id), i ? "btn small" : "btn small primary"));
    default: return [];
  }
}

/* ---------- Écran Planning (kanban) ---------- */
function viewPlanning() {
  const today = aujourdhui();
  const lundi = S.planLundi ||= lundiDe(today);
  const p = planning(), t = typeSemaine(lundi), vac = vacancesDe(lundi) || vacancesDe(plusJ(lundi, 4));
  const cartes = cartesSemaine(lundi);
  // cartes Prépa / Pix / IA : cochées automatiquement quand le travail est enregistré
  const auto = new Set(cartes.filter(c => typeof c.auto === "function" && c.auto()).map(c => c.id));
  const st = id => p.statuts?.[id]?.s || (auto.has(id) ? "fait" : "afaire");
  const bouger = (c, s) => majPlanning(pl => { pl.statuts[c.id] = { s, at: new Date().toISOString() }; });

  const nav = h("div", { class: "form-row plan-nav" },
    h("button", { class: "btn small", type: "button", "aria-label": "Semaine précédente", onclick: () => { S.planLundi = plusJ(lundi, -7); render(); } }, "‹"),
    h("b", null, "Semaine du " + deIso(lundi).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })),
    h("button", { class: "btn small", type: "button", "aria-label": "Semaine suivante", onclick: () => { S.planLundi = plusJ(lundi, 7); render(); } }, "›"),
    lundi !== lundiDe(today) ? h("button", { class: "link", type: "button", onclick: () => { S.planLundi = lundiDe(today); render(); } }, "Cette semaine") : null,
    vac ? h("span", { class: "chip c1" }, vac[2]) : h("button", { class: "chip " + (t ? "c3" : "cn"), type: "button", title: "Changer A / B", onclick: () => majPlanning(pl => { pl.refLundi = lundi; pl.refType = t === "A" ? "B" : "A"; }) }, t ? "Semaine " + t + " (changer)" : "Semaine A ou B ? Touche pour choisir"));

  const total = cartes.length, faits = cartes.filter(c => st(c.id) === "fait").length;
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Organisation"), h("h2", null, "Mon planning de révisions")),
    h("div", { class: "dict-prog", style: "min-width:180px" }, h("div", { class: "dict-track" }, h("div", { class: "dict-fill", style: `width:${total ? faits / total * 100 : 0}%` })), h("span", { class: "muted" }, `${faits}/${total} fait${faits > 1 ? "s" : ""}`))),
    h("p", { class: "muted" }, "Construit à partir de ton emploi du temps : chaque soir, tu prépares les cours du lendemain. Les contrôles annoncés ajoutent leurs propres révisions. La Prépa (1 h par semaine) et le programme Pix y sont aussi : leurs cartes se cochent toutes seules quand le travail est fait. Entre deux révisions, une carte « Récré » propose un défi de logique."), nav);

  const carte = c => {
    const s = st(c.id), retard = s !== "fait" && c.date < today && c.type !== "ctl-jour";
    return h("div", { class: "kcard" + (c.date === today ? " today" : "") + (c.type.startsWith("ctl") ? " ctl" : c.type === "recre" ? " recre" : "") + (s === "fait" ? " done" : "") },
      h("div", { class: "kmeta" }, h("span", null, c.date === today ? "Aujourd'hui" : jourCourt(c.date)), c.duree ? h("span", null, c.duree + " min") : null, retard ? h("span", { class: "chip c0" }, "en retard") : null),
      h("b", null, c.titre), c.sous ? h("span", { class: "muted", style: "font-size:.85rem" }, c.sous) : null,
      c.texte ? h("span", { class: "muted", style: "font-size:.85rem" }, c.texte) : null,
      s !== "fait" ? h("div", { class: "kact" }, ...actionsCarte(c)) : null,
      h("div", { class: "kmove" },
        s === "afaire" ? h("button", { class: "link", type: "button", onclick: () => bouger(c, "encours") }, "Je commence →") : null,
        s !== "fait" ? h("button", { class: "link", type: "button", onclick: () => bouger(c, "fait") }, "✓ Fait") : h("button", { class: "link", type: "button", onclick: () => bouger(c, "afaire") }, "↩ À refaire"),
        c.type === "perso" && S.role === "parent" ? h("button", { class: "link", type: "button", onclick: () => majPlanning(pl => { pl.perso = pl.perso.filter(x => x.id !== c.id); }) }, "Supprimer") : null));
  };
  const col = (titre, liste, vide) => h("div", { class: "kcol" }, h("div", { class: "khead" }, h("span", null, titre), h("span", { class: "chip cn" }, String(liste.length))),
    ...(liste.length ? liste.map(carte) : [h("p", { class: "muted", style: "font-size:.88rem" }, vide)]));
  const hier = plusJ(today, -1);
  const afaireTout = cartes.filter(c => st(c.id) === "afaire");
  const oubliees = afaireTout.filter(c => c.date < hier && c.type !== "ctl-copie");
  const afaire = afaireTout.filter(c => !oubliees.includes(c));
  const board = h("div", { class: "kanban" },
    col("À faire aujourd'hui", afaire.filter(c => c.date <= today), oubliees.length ? "Rien pour aujourd'hui." : "Rien pour aujourd'hui."),
    col("Cette semaine", afaire.filter(c => c.date > today), "Rien d'autre cette semaine."),
    col("En cours", cartes.filter(c => st(c.id) === "encours"), "Touche « Je commence » sur une carte."),
    col("Fait", cartes.filter(c => st(c.id) === "fait"), "Pas encore de carte terminée."));

  const note = oubliees.length && lundi === lundiDe(today) ? h("p", { class: "muted", style: "font-size:.85rem" }, `${oubliees.length} carte${oubliees.length > 1 ? "s" : ""} des jours précédents ne ${oubliees.length > 1 ? "sont" : "est"} plus affichée${oubliees.length > 1 ? "s" : ""} : pas de rattrapage, on repart d'aujourd'hui.`) : null;
  return [head, board, note, formControle(), formTache(), emploiDuTemps(lundi)].filter(Boolean);
}
function formControle() {
  const selM = h("select", { "aria-label": "Matière du contrôle" }, MATIERES.map(m => h("option", { value: m }, m)));
  const selC = h("select", { "aria-label": "Chapitre du contrôle" });
  const remplir = () => selC.replaceChildren(h("option", { value: "" }, "Chapitre : je ne sais pas"), ...chapitresDe(selM.value).map(([v, l]) => h("option", { value: v }, l)));
  selM.onchange = remplir; remplir();
  const date = h("input", { type: "date", "aria-label": "Date du contrôle", min: aujourdhui() });
  const titre = h("input", { type: "text", placeholder: "Précision (facultatif) : « évaluation sur Pythagore »", "aria-label": "Précision", autocomplete: "off" });
  const msg = h("span", { class: "muted" });
  const liste = (planning().controles || []).filter(c => c.date >= plusJ(aujourdhui(), -7)).sort((a, b) => a.date.localeCompare(b.date));
  return h("details", { class: "card" }, h("summary", { class: "link" }, `Annoncer un contrôle (${liste.length} prévu${liste.length > 1 ? "s" : ""})`),
    h("p", { class: "muted", style: "font-size:.88rem" }, "Le planning ajoute tout seul : relecture 3 jours avant, interro ciblée 2 jours avant, test la veille, puis la photo de la copie corrigée."),
    h("div", { class: "form-row" }, selM, selC), h("div", { class: "form-row" }, date, titre),
    h("div", { class: "form-row" }, h("button", { class: "btn small primary", type: "button", onclick: () => {
      if (!date.value) { msg.textContent = "Choisis la date du contrôle."; return; }
      majPlanning(pl => pl.controles.push({ id: Math.random().toString(36).slice(2, 9), matiere: selM.value, chapitre: selC.value || null, date: date.value, titre: titre.value.trim().slice(0, 80) }));
    } }, "Ajouter le contrôle"), msg),
    liste.length ? h("ul", { class: "ul" }, liste.map(c => h("li", null, `${jourCourt(c.date)} · ${c.matiere}${c.chapitre ? " · " + c.chapitre.split(":")[1] : ""}${c.titre ? " · " + c.titre : ""} `,
      h("button", { class: "link", type: "button", onclick: () => majPlanning(pl => { pl.controles = pl.controles.filter(x => x.id !== c.id); }) }, "Retirer")))) : null);
}
function formTache() {
  const titre = h("input", { type: "text", placeholder: "Ex. : exposé d'anglais à finir", "aria-label": "Tâche", autocomplete: "off" });
  const date = h("input", { type: "date", "aria-label": "Jour", value: aujourdhui() });
  return h("details", { class: "card" }, h("summary", { class: "link" }, "Ajouter une tâche (devoir, exposé…)"),
    h("div", { class: "form-row" }, titre, date, h("button", { class: "btn small primary", type: "button", onclick: () => { const t = titre.value.trim(); if (!t || !date.value) return; majPlanning(pl => pl.perso.push({ id: "perso_" + Math.random().toString(36).slice(2, 9), titre: t.slice(0, 80), date: date.value })); } }, "Ajouter")));
}
function emploiDuTemps(lundi) {
  const t = typeSemaine(lundi), jours = [1, 2, 3, 4, 5];
  return h("details", { class: "card" }, h("summary", { class: "link" }, "Mon emploi du temps" + (t ? " · semaine " + t : "")),
    h("div", { class: "edt" }, jours.map(j => h("div", { class: "edt-j" }, h("b", null, JOURS[j]),
      edt().filter(c => c.j === j && (!c.sem || !t || c.sem === t)).sort((a, b) => a.d.localeCompare(b.d)).map(c => h("div", { class: "edt-c" + (MATIERES.includes(c.m) ? "" : " autre") }, h("span", { class: "muted" }, c.d.replace(":", "h")), " ", c.m === "Histoire-géographie-EMC" ? "Histoire-géo" : c.m, c.sem && !t ? h("span", { class: "chip cn" }, c.sem) : null))))));
}
