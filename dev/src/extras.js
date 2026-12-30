/* =====================================================================
   Modules ajoutés le 16/12/2026 : Dictées, Mes cours (photos), Annales
   ===================================================================== */

/* ---------- Outils communs ---------- */
function sid() { return S.studentId; }
function stopVoix() { try { speechSynthesis.cancel(); } catch (_) {} }
const _goBase = go;
go = function (view, param = null) { stopVoix(); return _goBase(view, param); };
function lienExt(url, txt) { return h("a", { href: url, target: "_blank", rel: "noopener noreferrer" }, txt); }
function profilDoc(suffixe) { return S.progress.find(p => p.id === sid() + "_" + suffixe) || null; }
async function saveProgres(suffixe, data) {
  const id = sid() + "_" + suffixe, obj = { ...data, eleveId: sid(), updatedAt: new Date().toISOString() };
  const i = S.progress.findIndex(p => p.id === id);
  if (i >= 0) S.progress[i] = { ...obj, id }; else S.progress.push({ ...obj, id });
  try { localStorage.setItem("cr.p." + id, JSON.stringify(obj)); } catch (_) {}
  try { await S.db.doc("progres/" + id).set(obj); return true; } catch (_) { return false; }
}
function lireProgresLocal(suffixe) {
  const id = sid() + "_" + suffixe, distant = profilDoc(suffixe);
  let local = null; try { local = JSON.parse(localStorage.getItem("cr.p." + id) || "null"); } catch (_) {}
  if (local && (!distant || String(local.updatedAt) > String(distant.updatedAt || ""))) return local;
  return distant;
}

/* =====================================================================
   1. DICTÉES
   ===================================================================== */
const CATS = {
  accords: { label: "Accords (pluriel, féminin, sujet-verbe)", tip: "Repère le mot qui commande l'accord : le nom pour l'adjectif et le déterminant, le sujet pour le verbe. Pose la question « Qui est-ce qui… ? ».", fiche: "F4" },
  pp: { label: "Participe passé", tip: "Avec l'auxiliaire être : accord avec le sujet. Avec l'auxiliaire avoir : accord avec le COD (complément d'objet direct), seulement s'il est placé avant le verbe. Remplace par « mordre / mordu » pour choisir -er ou -é.", fiche: "F4" },
  homo: { label: "Homophones (a/à, ces/ses, on/ont…)", tip: "Remplace le mot par un autre pour tester : a → avait, son → leur, on → il, ces → ce, ou → ou bien.", fiche: "F4" },
  conj: { label: "Conjugaison (é/er/ait, terminaisons)", tip: "Identifie le temps et la personne, puis vérifie la terminaison : -ais/-ait/-aient à l'imparfait, -ai au passé simple avec je.", fiche: "F3" },
  usage: { label: "Orthographe des mots", tip: "Ce sont des mots à mémoriser. Cherche un mot de la même famille (dent → dentiste, temps → temporel) et relis la liste de tes mots pièges.", fiche: "F5" },
  accents: { label: "Accents", tip: "Prononce le mot lentement : é fermé, è ouvert. L'accent circonflexe remplace souvent un s ancien (forêt → forestier).", fiche: "F5" },
  ponct: { label: "Ponctuation et majuscules", tip: "Écoute bien les signes dictés. Majuscule après un point et aux noms propres.", fiche: "F15" },
  oubli: { label: "Mots oubliés ou en trop", tip: "Relis ta dictée en suivant le texte avec ton doigt pendant la relecture : chaque mot entendu doit être écrit une fois.", fiche: "F15" }
};
const NIVEAUX = ["", "Découverte", "Vers le brevet", "Brevet", "Brevet +", "Expert"];
const HOMO = [
  ["a", "à", "as"], ["et", "est", "es", "ai", "ait"], ["son", "sont"], ["on", "ont", "on n'"], ["ces", "ses", "c'est", "s'est", "sait", "sais"],
  ["ce", "se", "ceux"], ["ou", "où"], ["la", "là", "l'a", "l'as"], ["leur", "leurs"], ["quel", "quelle", "quels", "quelles", "qu'elle", "qu'elles"],
  ["peu", "peut", "peux"], ["mais", "mes", "mets", "met", "m'est"], ["sans", "s'en", "c'en", "cent", "sang"], ["ni", "n'y"], ["si", "s'y", "ci"],
  ["dans", "d'en"], ["notre", "nôtre"], ["votre", "vôtre"], ["du", "dû"], ["sur", "sûr"], ["quand", "quant", "qu'en"], ["prêt", "près"],
  ["tout", "tous", "toute", "toutes"], ["plutôt", "plus tôt"], ["davantage", "d'avantage"], ["quoique", "quoi que"], ["voir", "voire"]
];
const PONCT = { ",": "virgule", ";": "point-virgule", ":": "deux-points", ".": "point", "!": "point d'exclamation", "?": "point d'interrogation" };
const TOK_RE = /[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+(?:['-][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+)*'?|[.,;:!?]/g;

function normDict(s) {
  return String(s || "").replace(/[’ʼ`]/g, "'").replace(/…/g, ".").replace(/\.{2,}/g, ".").replace(/[«»“”"]/g, " ").replace(/(^|\s)[—–-]\s/g, " ").replace(/ /g, " ");
}
function tokens(s) { return normDict(s).match(TOK_RE) || []; }
function sansAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function estPonct(t) { return t != null && /^[.,;:!?]$/.test(t); }

/* Alignement mot à mot (distance d'édition) */
function aligner(ref, tap) {
  const n = ref.length, m = tap.length, D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 0; i <= n; i++) D[i][0] = i;
  for (let j = 0; j <= m; j++) D[0][j] = j;
  const cout = (a, b) => a === b ? 0 : (estPonct(a) !== estPonct(b) ? 1.6 : (sansAccent(a.toLowerCase()) === sansAccent(b.toLowerCase()) ? 0.4 : 1));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cout(ref[i - 1], tap[j - 1]));
  const ops = []; let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + cout(ref[i - 1], tap[j - 1])) { ops.push({ t: ref[i - 1] === tap[j - 1] ? "ok" : "sub", ref: ref[i - 1], tap: tap[j - 1], ri: i - 1 }); i--; j--; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.push({ t: "del", ref: ref[i - 1], tap: null, ri: i - 1 }); i--; }
    else { ops.push({ t: "ins", ref: null, tap: tap[j - 1], ri: i }); j--; }
  }
  return ops.reverse();
}
function classer(op, pieges) {
  const r = op.ref, t = op.tap;
  if (estPonct(r) || estPonct(t)) return "ponct";
  if (op.t === "del" || op.t === "ins") return "oubli";
  if (r.toLowerCase() === t.toLowerCase()) return "ponct";
  const p = pieges[r.toLowerCase()];
  if (p && CATS[p.cat]) return p.cat;
  const a = r.toLowerCase(), b = t.toLowerCase();
  if (sansAccent(a) === sansAccent(b)) return "accents";
  if (HOMO.some(g => g.includes(a) && g.includes(b))) return "homo";
  let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++;
  const fa = a.slice(k), fb = b.slice(k);
  if (k >= 3 && fa.length <= 4 && fb.length <= 4) {
    if (/^(s|x|e|es|nt|ent|t)?$/.test(fa) && /^(s|x|e|es|nt|ent|t)?$/.test(fb)) return "accords";
    const verbe = /(er|é|ée|és|ées|ez|ai|ais|ait|aient|ions|iez|a|as|ât|èrent|irent|urent|it|is|ît|ut|us|ût|ra|rai|ras|rons|rez|ront|rais|rait|raient|ent|ons|ont)$/;
    if (verbe.test(a) || verbe.test(b)) return "conj";
  }
  return "usage";
}
function poidsFaute(op, cat) { return cat === "ponct" ? 0.25 : 0.5; }
function phraseDe(texte, mot) {
  const phrases = normDict(texte).split(/(?<=[.!?])\s+/);
  const re = new RegExp("(^|[^\\p{L}'])" + mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\p{L}])", "iu");
  return (phrases.find(p => re.test(p)) || "").trim();
}
function corrigerDictee(d, tape) {
  const ref = tokens(d.texte), tap = tokens(tape), pieges = {};
  (d.pieges || []).forEach(p => { if (p && p.mot) pieges[String(p.mot).toLowerCase()] = p; });
  const ops = aligner(ref, tap);
  let points = 0; const cats = {}, fautes = [];
  ops.forEach(op => {
    if (op.t === "ok") return;
    const cat = classer(op, pieges); op.cat = cat;
    points += poidsFaute(op, cat); cats[cat] = (cats[cat] || 0) + 1;
    fautes.push(op);
  });
  const note = Math.max(0, Math.round((10 - points) * 4) / 4);
  return { ops, note, cats, fautes, mots: ref.filter(t => !estPonct(t)).length, motsTapes: tap.filter(t => !estPonct(t)).length };
}

/* Voix de synthèse */
let VOIX = null;
function voixFrListe() {
  const vs = ((window.speechSynthesis && speechSynthesis.getVoices()) || []).filter(v => /^fr/i.test(v.lang));
  // Les voix « naturelles » ou en ligne sont plus fluides que les voix de base
  const score = v => (/natural|neural|online|premium|enhanced|amélioré/i.test(v.name) ? 4 : 0) + (v.lang === "fr-FR" ? 2 : 0) + (/google/i.test(v.name) ? 1 : 0) + (v.localService === false ? 1 : 0);
  return vs.sort((a, b) => score(b) - score(a));
}
function voixFr() {
  if (VOIX) return VOIX;
  const vs = voixFrListe(); let nom = null; try { nom = localStorage.getItem("cr.voix"); } catch (_) {}
  VOIX = (nom && vs.find(v => v.name === nom)) || vs[0] || null;
  return VOIX;
}
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { VOIX = null; voixFr(); };
function dire(txt, vitesse = 0.85) {
  return new Promise(res => {
    if (!window.speechSynthesis) return res(false);
    const u = new SpeechSynthesisUtterance(txt); u.lang = "fr-FR"; u.rate = vitesse; const v = voixFr(); if (v) u.voice = v;
    u.onend = () => res(true); u.onerror = () => res(false); speechSynthesis.speak(u);
  });
}
const pause = ms => new Promise(r => setTimeout(r, ms));
function lireReglage(k, def) { try { return localStorage.getItem(k) || def; } catch (_) { return def; } }
function ecrireReglage(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
/* Découpe en groupes de souffle : à chaque signe de ponctuation, puis, si le passage est long,
   avant un mot qui ouvre un groupe (« qui », « dans », « et »…), jamais entre un déterminant et son nom. */
const COUPE_FORTE = /^(et|ou|mais|car|donc|ni|comme|quand|si|puis|pour|dans|sur|sous|par|avec|sans|devant|après|avant|vers|chez|depuis|contre|lorsqu.*|puisqu.*|jusqu.*|parce|que|qu'.*|qui|dont|où)$/i;
const COUPE_FAIBLE = /^(de|du|des|d'.*|à|au|aux|en)$/i;
const MOT_LIE = /^(le|la|les|un|une|des|du|de|au|aux|à|en|ce|cet|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|et|ou|mais|que|qui|dont|où|dans|sur|sous|par|avec|sans|pour|comme|si|plus|très|tout|toute|tous|toutes|ne|se|me|te|je|tu|il|elle|on|nous|vous|ils|elles|y|a|ai|as|ont|est|sont|était|étaient|avait|avaient|quelque|chaque|aucun|aucune|parce|jusqu'à)$/i;
function couperPassage(mots) {
  const n = mots.length; if (n <= 8) return [mots.join(" ")];
  const best = [0], prec = [0];
  for (let i = 1; i <= n; i++) {
    best[i] = Infinity;
    for (let j = Math.max(0, i - 9); j <= i - 3; j++) {
      if (best[j] === Infinity) continue;
      let c = best[j] + Math.pow(i - j - 6, 2) * 0.4;
      if (i < n) c += (COUPE_FORTE.test(mots[i]) ? 0 : COUPE_FAIBLE.test(mots[i]) ? 2 : 5) + (MOT_LIE.test(mots[i - 1]) ? 12 : 0);
      if (c < best[i]) { best[i] = c; prec[i] = j; }
    }
  }
  const out = []; for (let i = n; i > 0; i = prec[i]) out.unshift(mots.slice(prec[i], i).join(" "));
  return out;
}
function groupes(texte) {
  const out = [], mots = normDict(texte).replace(/\s+([.,;:!?])/g, "$1").replace(/\s+/g, " ").trim().split(" "); let cur = [];
  mots.forEach(w => { cur.push(w); if (/[.,;:!?]$/.test(w)) { out.push(...couperPassage(cur)); cur = []; } });
  if (cur.length) out.push(...couperPassage(cur));
  // Réunit les passages très courts d'une même phrase
  const nb = g => g.split(" ").length;
  return out.reduce((a, g) => { const p = a[a.length - 1]; if (p && /[,;:]$/.test(p) && (nb(g) <= 2 || nb(p) <= 2) && nb(p) + nb(g) <= 7) a[a.length - 1] = p + " " + g; else a.push(g); return a; }, []);
}
async function direGroupe(g, vitesse, ok = () => true) {
  for (const bout of g.split(/(?<=[,;:.!?])\s+/)) {
    const m = bout.match(/^(.*?)\s*([,;:.!?])$/), corps = m ? m[1] : bout, signe = m ? m[2] : "";
    if (!ok()) return; await dire(corps + (signe && ".!?".includes(signe) ? signe : ""), vitesse);
    if (signe && ok()) { await pause(350); if (ok()) await dire(PONCT[signe], vitesse); }
  }
}
function aDicter(groupe) {
  return groupe.replace(/\s*([,;:.!?])/g, (m, p) => ", " + PONCT[p] + ",").replace(/,\s*$/, "");
}

/* Profil de dictée : niveau, historique, mots pièges */
function profilDictee() {
  const p = lireProgresLocal("dictees") || {};
  return { niveau: p.niveau || 2, historique: p.historique || [], pieges: p.pieges || [] };
}
function poidsFaiblesses(prof) {
  const der = prof.historique.slice(-5), w = {};
  Object.keys(CATS).forEach(c => w[c] = 0);
  der.forEach(hh => Object.entries(hh.cats || {}).forEach(([c, n]) => { w[c] = (w[c] || 0) + n / der.length; }));
  return w;
}
function mesDictees() { return (S.dictees || []).filter(d => d.eleveId === sid() && d.texte).sort((a, b) => (a.niveau || 0) - (b.niveau || 0) || String(a.titre).localeCompare(String(b.titre))); }
function dicteeConseillee(prof) {
  const ds = mesDictees(); if (!ds.length) return null;
  const w = poidsFaiblesses(prof), recents = new Set(prof.historique.slice(-6).map(x => x.id)), faites = new Set(prof.historique.map(x => x.id));
  let best = null, bs = -1e9;
  ds.forEach(d => {
    const ecart = Math.abs((d.niveau || 3) - prof.niveau); if (ecart > 1) return;
    let sc = (d.notions || []).reduce((a, c) => a + (w[c] || 0), 0) - ecart * 0.8 + (faites.has(d.id) ? 0 : 1.5) - (recents.has(d.id) ? 5 : 0);
    if (sc > bs) { bs = sc; best = d; }
  });
  return best || ds.find(d => !faites.has(d.id)) || ds[0];
}
function raisonConseil(d, prof) {
  const w = poidsFaiblesses(prof);
  const cibles = (d.notions || []).filter(c => w[c] > 0).sort((a, b) => w[b] - w[a]).slice(0, 2).map(c => CATS[c].label.split(" (")[0].toLowerCase());
  if (!prof.historique.length) return "Pour commencer : une dictée de niveau " + NIVEAUX[d.niveau || 2] + ".";
  return cibles.length ? "Elle travaille tes points faibles : " + cibles.join(" et ") + "." : "Elle est à ton niveau et tu ne l'as pas encore faite.";
}
async function enregistrerDictee(d, res, tape) {
  const prof = profilDictee();
  const entree = { id: d.id, titre: d.titre, date: new Date().toISOString(), note: res.note, fautes: res.fautes.length, mots: res.mots, cats: res.cats, niveau: d.niveau || 3 };
  prof.historique.push(entree);
  if (prof.historique.length > 120) prof.historique = prof.historique.slice(-120);
  const avant = prof.niveau;
  if (res.note >= 8.5 && (d.niveau || 3) >= prof.niveau) prof.niveau = Math.min(5, prof.niveau + 1);
  else if (res.note < 5) prof.niveau = Math.max(1, prof.niveau - 1);
  // Mots pièges
  res.fautes.forEach(op => {
    if (!op.ref || estPonct(op.ref) || op.cat === "ponct" || op.t === "ins") return;
    const k = op.ref.toLowerCase(), ex = prof.pieges.find(p => p.mot.toLowerCase() === k);
    const pg = (d.pieges || []).find(p => String(p.mot).toLowerCase() === k);
    if (ex) { ex.n = (ex.n || 1) + 1; ex.ok = 0; ex.ecrit = op.tap || ex.ecrit; ex.date = entree.date; }
    else prof.pieges.push({ mot: op.ref, ecrit: op.tap || "(oublié)", cat: op.cat, phrase: phraseDe(d.texte, op.ref), explication: pg ? pg.explication : "", n: 1, ok: 0, date: entree.date });
  });
  prof.pieges = prof.pieges.filter(p => (p.ok || 0) < 2).slice(-60);
  await saveProgres("dictees", prof);
  try { await S.db.collection("resultats").add({ eleveId: sid(), competence: "ECR-DICT", revisionId: "dictee:" + d.id, score: res.note, total: 10, date: entree.date }); } catch (_) {}
  try { await saveProgres("dd_" + d.id, { texte: tape, corrige: true, note: res.note }); } catch (_) {}
  return { avant, apres: prof.niveau };
}

/* ---------- Vues Dictées ---------- */
function viewDictee() {
  const prof = profilDictee();
  const mode = S.param && String(S.param).startsWith("d:") ? "seance" : (S.param || "jour");
  const seg = h("div", { class: "seg" }, [["jour", "Dictée conseillée"], ["toutes", "Toutes les dictées"], ["progres", "Mes progrès"], ["pieges", "Mes mots pièges"]].map(([k, l]) =>
    h("button", { type: "button", "aria-pressed": String(mode === k), onclick: () => go("dictee", k) }, l)));
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Français · niveau ${prof.niveau} (${NIVEAUX[prof.niveau]})`), h("h2", null, "Dictées")), seg));
  if (!window.speechSynthesis) head.append(h("p", { class: "notice err" }, "Cet appareil ne sait pas lire à voix haute. Ouvre l'application dans Chrome sur la tablette."));
  if (!mesDictees().length) return [head, h("div", { class: "empty" }, h("h3", null, "Pas encore de dictée"), h("p", null, "Les dictées seront ajoutées avec Claude par ton parent."))];
  if (mode === "seance") { const d = mesDictees().find(x => x.id === S.param.slice(2)); if (d) return [head, seanceDictee(d, prof)]; }
  if (mode === "toutes") return [head, listeDictees(prof)];
  if (mode === "progres") return [head, ...progresDictees(prof)];
  if (mode === "pieges") return [head, revisionPieges(prof)];
  const d = dicteeConseillee(prof);
  return [head, h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ta dictée du jour"), h("h3", null, d.titre),
    h("p", { class: "muted" }, `${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""} · niveau ${d.niveau} (${NIVEAUX[d.niveau]}) · ${tokens(d.texte).filter(t => !estPonct(t)).length} mots`),
    h("p", null, raisonConseil(d, prof)),
    h("div", { class: "form-row" }, h("button", { class: "btn primary big", type: "button", onclick: () => go("dictee", "d:" + d.id) }, "Commencer la dictée"),
      prof.pieges.length ? h("button", { class: "btn", type: "button", onclick: () => go("dictee", "pieges") }, `Échauffement : ${prof.pieges.length} mot${prof.pieges.length > 1 ? "s" : ""} piège${prof.pieges.length > 1 ? "s" : ""}`) : null)),
    h("div", { class: "card" }, h("h3", null, "Comment ça marche"), h("ol", { class: "ul" },
      h("li", null, "Écoute d'abord le texte en entier, sans écrire."),
      h("li", null, "Lance la dictée : chaque groupe de mots est lu deux fois, puis la ponctuation est annoncée. « ⏪ 10 s » revient en arrière, « ↺ Répéter » relit le groupe. Tu peux choisir la voix, la vitesse et le temps pour écrire."),
      h("li", null, "Écoute la relecture finale et corrige ta copie."),
      h("li", null, "Touche « Corriger » : note sur 10 comme au brevet (−0,5 par faute, −0,25 pour la ponctuation), fautes expliquées, et la prochaine dictée s'adapte à tes erreurs.")),
      h("p", { class: "muted", style: "font-size:.88rem" }, "Astuce : désactive la correction automatique du clavier de la tablette (Paramètres → Clavier), sinon elle corrige à ta place."))];
}
function listeDictees(prof) {
  const best = {}; prof.historique.forEach(x => { best[x.id] = Math.max(best[x.id] ?? -1, x.note); });
  return h("div", { class: "grid g2" }, mesDictees().map(d => h("button", { class: "card row-btn", type: "button", style: "text-align:left;display:flex;flex-direction:column;gap:6px", onclick: () => go("dictee", "d:" + d.id) },
    h("span", { class: "eyebrow" }, `Niveau ${d.niveau} · ${NIVEAUX[d.niveau]}`), h("b", null, d.titre),
    h("span", { class: "muted" }, `${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""}`),
    d.theme ? h("span", { class: "muted", style: "font-size:.85rem" }, `Thème du programme : ${d.theme}`) : null,
    h("span", { class: "muted", style: "font-size:.85rem" }, (d.notions || []).map(c => (CATS[c] || {}).label?.split(" (")[0]).filter(Boolean).join(" · ")),
    best[d.id] != null ? h("span", { class: "chip " + (best[d.id] >= 8 ? "c3" : best[d.id] >= 5 ? "c2" : "c0") }, `Meilleure note : ${fmt(best[d.id])} / 10`) : h("span", { class: "chip cn" }, "Pas encore faite"))));
}
function seanceDictee(d, prof) {
  const sauv = lireProgresLocal("dd_" + d.id);
  const ta = h("textarea", { class: "dict-ta", rows: 12, autocomplete: "off", autocorrect: "off", autocapitalize: "sentences", spellcheck: "false", placeholder: "Écris ici ce que tu entends…", "aria-label": "Ta dictée" });
  if (sauv && sauv.texte && !sauv.corrige) ta.value = sauv.texte;
  const etat = h("p", { class: "save muted" }, sauv && sauv.texte && !sauv.corrige ? "Tu reprends ta dictée là où tu t'étais arrêté." : "");
  let tmr = null;
  ta.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(async () => { const ok = await saveProgres("dd_" + d.id, { texte: ta.value, corrige: false }); etat.textContent = ok ? "Enregistré automatiquement" : "Hors connexion : ta dictée est gardée sur cet appareil."; }, 3000); });
  const gs = Array.isArray(d.groupes) && d.groupes.length ? d.groupes : groupes(d.texte); let idx = 0, enCours = false, run = 0;
  let vitesse = Number(lireReglage("cr.vitesse", "0.9")), attente = Number(lireReglage("cr.attente", "1"));
  const debut = []; // heure de début de lecture de chaque groupe
  const pos = h("span", { class: "num" }, `Groupe 1 / ${gs.length}`);
  const bar = h("div", { class: "dict-fill", style: "width:0%" });
  const majPos = () => { pos.textContent = `Groupe ${Math.min(idx + 1, gs.length)} / ${gs.length}`; bar.style.width = (idx / gs.length * 100) + "%"; };
  async function lireGroupe(i, ok) { debut[i] = Date.now(); await direGroupe(gs[i], vitesse, ok); if (!ok()) return; await pause(900); if (ok()) await direGroupe(gs[i], vitesse, ok); }
  function arreter(txt = "Reprendre") { run++; enCours = false; stopVoix(); btnGo.textContent = idx >= gs.length ? "Dictée terminée" : txt; majPos(); }
  async function lancer() {
    const mon = ++run, ok = () => mon === run; enCours = true; btnGo.textContent = "⏸ Pause"; ta.focus({ preventScroll: true });
    while (ok() && idx < gs.length) {
      majPos(); await lireGroupe(idx, ok);
      if (!ok()) return;
      await pause((1200 + gs[idx].split(" ").length * 1100) * attente);
      if (ok()) idx++;
    }
    if (ok()) { enCours = false; btnGo.textContent = "Dictée terminée"; majPos(); }
  }
  function sauter(sec) {
    const enLecture = enCours; arreter();
    if (sec < 0) { // revenir au groupe qui était lu il y a 10 secondes
      const cible = Date.now() + sec * 1000; let j = idx;
      while (j > 0 && (debut[j] == null || debut[j] > cible)) j--;
      if (j === idx && idx > 0 && (debut[idx] == null || Date.now() - debut[idx] < 3000)) j = idx - 1;
      idx = Math.max(0, j);
    } else idx = Math.min(gs.length - 1, idx + 1);
    majPos(); if (enLecture || sec) lancer();
  }
  const btnGo = h("button", { class: "btn primary", type: "button", onclick: () => { if (enCours) arreter(); else { if (idx >= gs.length) idx = 0; lancer(); } } }, "▶ Lancer la dictée");
  const choixVoix = h("select", { "aria-label": "Voix", onchange: e => { try { localStorage.setItem("cr.voix", e.target.value); } catch (_) {} VOIX = null; arreter(); dire("Voici la voix choisie pour la dictée.", vitesse); } });
  const remplirVoix = () => { const vs = voixFrListe(), cur = voixFr(); choixVoix.replaceChildren(...(vs.length ? vs.map(v => h("option", { value: v.name, selected: cur && v.name === cur.name }, v.name.replace(/\s*\(.*\)$/, "") + (v.localService === false ? " (en ligne)" : ""))) : [h("option", null, "Voix de l'appareil")])); };
  remplirVoix(); if (window.speechSynthesis) speechSynthesis.addEventListener?.("voiceschanged", remplirVoix);
  const ctrl = h("div", { class: "form-row dict-ctrl" },
    h("button", { class: "btn", type: "button", onclick: () => { arreter(); dire(d.texte.replace(/\s+/g, " "), Math.min(1, vitesse + 0.05)); } }, "1. Écouter le texte en entier"),
    h("button", { class: "btn", type: "button", title: "Reculer de 10 secondes (Ctrl + ←)", onclick: () => sauter(-10) }, "⏪ 10 s"),
    btnGo,
    h("button", { class: "btn", type: "button", title: "Avancer au groupe suivant (Ctrl + →)", onclick: () => sauter(10) }, "10 s ⏩"),
    h("button", { class: "btn small", type: "button", title: "Répéter le groupe (Ctrl + ↓)", onclick: () => { arreter(); const mon = run; lireGroupe(Math.min(idx, gs.length - 1), () => mon === run); } }, "↺ Répéter"),
    h("button", { class: "btn", type: "button", onclick: () => { arreter(); const mon = run; (async () => { for (const g of gs) { if (mon !== run) return; await direGroupe(g, Math.min(1, vitesse + 0.05), () => mon === run); await pause(250); } })(); } }, "3. Relecture finale"));
  const reglages = h("div", { class: "form-row dict-ctrl" },
    h("label", { class: "muted" }, "Vitesse ", h("select", { "aria-label": "Vitesse", onchange: e => { vitesse = Number(e.target.value); ecrireReglage("cr.vitesse", e.target.value); } }, [["0.75", "Lente"], ["0.9", "Normale"], ["1", "Rapide"]].map(([v, l]) => h("option", { value: v, selected: Number(v) === vitesse }, l)))),
    h("label", { class: "muted" }, "Temps pour écrire ", h("select", { "aria-label": "Temps pour écrire", onchange: e => { attente = Number(e.target.value); ecrireReglage("cr.attente", e.target.value); } }, [["0.7", "Court"], ["1", "Normal"], ["1.5", "Long"], ["2", "Très long"]].map(([v, l]) => h("option", { value: v, selected: Number(v) === attente }, l)))),
    h("label", { class: "muted" }, "Voix ", choixVoix));
  // Texte pour le parent : il lit lui-même, puis cache le texte
  const texteParent = h("div", { class: "blk doc", hidden: true },
    h("span", { class: "eyebrow" }, "Texte de la dictée · pour le parent"),
    h("p", { class: "muted", style: "font-size:.85rem" }, "Lis d'abord le texte en entier. Dicte ensuite en t'arrêtant à chaque barre bleue, deux fois par groupe, en annonçant la ponctuation. Cache le texte avant que Raphaël écrive."),
    h("p", { class: "dict-texte" }, gs.flatMap((g, i) => (i ? [h("span", { class: "dict-barre", "aria-hidden": "true" }, " / ")] : []).concat(g.replace(/\s*([;:!?])/g, "\u00a0$1")))));
  const btnTexte = h("button", { class: "btn small", type: "button", onclick: () => {
    if (texteParent.hidden) { if (!confirm("Afficher le texte de la dictée ? Raphaël ne doit pas le voir pendant qu'il écrit.")) return; arreter(); texteParent.hidden = false; ta.hidden = true; btnTexte.textContent = "🙈 Cacher le texte"; }
    else { texteParent.hidden = true; ta.hidden = false; btnTexte.textContent = "👁 Afficher le texte (parent)"; ta.focus(); }
  } }, "👁 Afficher le texte (parent)");
  // Raccourcis du clavier (clavier Bluetooth)
  const touches = e => {
    if (!document.body.contains(ta)) { document.removeEventListener("keydown", touches); return; }
    if (e.key === "Escape") { e.preventDefault(); btnGo.click(); }
    else if (e.ctrlKey && !e.shiftKey && e.key === "ArrowLeft") { e.preventDefault(); sauter(-10); }
    else if (e.ctrlKey && !e.shiftKey && e.key === "ArrowRight") { e.preventDefault(); sauter(10); }
    else if (e.ctrlKey && e.key === "ArrowDown") { e.preventDefault(); ctrl.querySelector("button[title^='Répéter']").click(); }
  };
  document.addEventListener("keydown", touches);
  const aideClavier = h("p", { class: "muted", style: "font-size:.85rem" }, "Avec un clavier : Échap = lecture / pause · Ctrl + ← = reculer de 10 s · Ctrl + → = groupe suivant · Ctrl + ↓ = répéter.");
  const resBox = h("div");
  const btnCorr = h("button", { class: "btn primary big", type: "button", onclick: async () => {
    if (tokens(ta.value).filter(t => !estPonct(t)).length < Math.min(15, gs.length)) { resBox.replaceChildren(h("p", { class: "notice err" }, "Écris d'abord toute la dictée avant de la corriger.")); return; }
    arreter(); btnCorr.disabled = true;
    const res = corrigerDictee(d, ta.value);
    const niv = await enregistrerDictee(d, res, ta.value);
    resBox.replaceChildren(resultatDictee(d, res, niv)); resBox.scrollIntoView({ behavior: "smooth", block: "start" });
  } }, "Corriger ma dictée");
  return h("div", { style: "display:flex;flex-direction:column;gap:14px" },
    h("div", { class: "card" }, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Niveau ${d.niveau} · ${NIVEAUX[d.niveau]}`), h("h3", null, d.titre),
      h("p", { class: "muted" }, `D'après ${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""}`)),
      h("button", { class: "link", type: "button", onclick: () => go("dictee", "toutes") }, "← Toutes les dictées")),
      d.contexte ? h("p", { class: "muted" }, d.contexte) : null, (d.motsDonnes || []).length ? h("p", null, h("b", null, "Mots donnés au tableau : "), d.motsDonnes.join(", ")) : null,
      h("div", { class: "dict-prog" }, h("div", { class: "dict-track" }, bar), pos), ctrl, reglages, aideClavier,
      S.role === "parent" ? h("div", null, btnTexte) : null, texteParent, ta, etat, h("div", null, btnCorr)),
    resBox);
}
function rendreDiff(ops) {
  const out = h("p", { class: "dict-diff" });
  ops.forEach((op, k) => {
    const mot = op.ref || op.tap, sep = k && !estPonct(mot) ? " " : "";
    if (sep) out.append(sep);
    if (op.t === "ok") out.append(op.ref);
    else if (op.t === "sub") out.append(h("s", { class: "ko" }, op.tap), h("b", { class: "okw" }, op.ref));
    else if (op.t === "del") out.append(h("b", { class: "okw miss" }, op.ref));
    else out.append(h("s", { class: "ko" }, op.tap));
  });
  return out;
}
function resultatDictee(d, res, niv) {
  const coul = res.note >= 8 ? "c3" : res.note >= 5 ? "c2" : "c0";
  const parCat = {}; res.fautes.forEach(op => (parCat[op.cat] = parCat[op.cat] || []).push(op));
  const pieges = {}; (d.pieges || []).forEach(p => pieges[String(p.mot).toLowerCase()] = p);
  return h("div", { class: "card" },
    h("div", { class: "grid g3" },
      h("div", { class: "stat" }, h("span", { class: "eyebrow" }, "Ta note"), h("span", { class: "big" }, fmt(res.note), h("small", null, " / 10"))),
      h("div", { class: "stat" }, h("span", { class: "eyebrow" }, "Fautes"), h("span", { class: "big" }, res.fautes.length, h("small", null, ` sur ${res.mots} mots`))),
      h("div", { class: "stat" }, h("span", { class: "eyebrow" }, "Ton niveau"), h("span", { class: "big" }, niv.apres, h("small", null, niv.apres > niv.avant ? " ↑ bravo !" : niv.apres < niv.avant ? " ↓ on consolide" : " = stable")))),
    h("span", { class: "chip " + coul }, res.note >= 8 ? "Très bien" : res.note >= 5 ? "En progrès" : "À retravailler"),
    h("h4", null, "Ta copie corrigée"),
    rendreDiff(res.ops),
    h("div", { class: "legend muted" }, h("span", null, h("s", { class: "ko" }, "mot"), " ce que tu as écrit"), " · ", h("span", null, h("b", { class: "okw" }, "mot"), " la bonne forme ou le mot oublié")),
    Object.keys(parCat).length ? h("h4", null, "Tes fautes, classées") : h("p", null, "Aucune faute : dictée parfaite !"),
    ...Object.entries(parCat).sort((a, b) => b[1].length - a[1].length).map(([c, ops]) => h("div", { class: "q" },
      h("b", null, `${CATS[c].label} · ${ops.length}`),
      h("ul", { class: "ul" }, ops.slice(0, 8).map(op => h("li", null, op.t === "del" ? h("span", null, "oublié : ", h("b", null, op.ref)) : op.t === "ins" ? h("span", null, "en trop : ", h("s", null, op.tap)) : h("span", null, h("s", null, op.tap), " → ", h("b", null, op.ref)),
        pieges[(op.ref || "").toLowerCase()]?.explication ? h("span", { class: "muted" }, " — " + pieges[op.ref.toLowerCase()].explication) : null))),
      h("p", { class: "muted", style: "font-size:.9rem" }, "Méthode : " + CATS[c].tip))),
    (d.pieges || []).length ? h("details", null, h("summary", { class: "link" }, "Tous les pièges de cette dictée, expliqués"), h("ul", { class: "ul" }, d.pieges.map(p => h("li", null, h("b", null, p.mot), " : ", p.explication || "")))) : null,
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: () => go("dictee", "jour") }, "Dictée suivante conseillée"),
      h("button", { class: "btn", type: "button", onclick: () => go("dictee", "progres") }, "Voir mes progrès")));
}
function progresDictees(prof) {
  const hst = prof.historique;
  if (!hst.length) return [h("div", { class: "empty" }, h("h3", null, "Pas encore de dictée corrigée"), h("p", null, "Tes statistiques apparaîtront après ta première dictée."))];
  const moy = hst.reduce((a, x) => a + x.note, 0) / hst.length, der = hst.slice(-5), moyDer = der.reduce((a, x) => a + x.note, 0) / der.length;
  const tot = {}; hst.slice(-10).forEach(x => Object.entries(x.cats || {}).forEach(([c, n]) => tot[c] = (tot[c] || 0) + n));
  const n10 = Math.min(10, hst.length);
  const faibles = Object.entries(tot).filter(([c]) => CATS[c]).sort((a, b) => b[1] - a[1]).slice(0, 2);
  return [
    h("div", { class: "grid g4" },
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Dictées faites"), h("span", { class: "big" }, hst.length)),
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Moyenne"), h("span", { class: "big" }, fmt(moy), h("small", null, " / 10"))),
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "5 dernières"), h("span", { class: "big" }, fmt(moyDer), h("small", null, moyDer > moy + 0.2 ? " ↑" : moyDer < moy - 0.2 ? " ↓" : " ="))),
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Niveau"), h("span", { class: "big" }, prof.niveau, h("small", null, " " + NIVEAUX[prof.niveau])))),
    h("div", { class: "grid g2" },
      h("div", { class: "card" }, h("h3", null, "Mes notes"), hst.length > 1 ? lineChart({ points: hst.slice(-20).map((x, i) => [i + 1, x.note]), x: "dictées", y: "note / 10" }) : h("p", { class: "muted" }, "La courbe apparaît à partir de ta deuxième dictée.")),
      h("div", { class: "card" }, h("h3", null, `Mes fautes par type (${n10} dernière${n10 > 1 ? "s" : ""} dictée${n10 > 1 ? "s" : ""})`),
        renderVisuel({ type: "barres", donnees: Object.entries(tot).filter(([c]) => CATS[c]).sort((a, b) => b[1] - a[1]).map(([c, n]) => ({ label: CATS[c].label.split(" (")[0], valeur: Math.round(n / n10 * 10) / 10 })), unite: "par dictée" }) || h("p", { class: "muted" }, "Aucune faute relevée."))),
    faibles.length ? h("div", { class: "card" }, h("h3", null, "Ce que je travaille en priorité"), ...faibles.map(([c]) => h("div", { class: "q" }, h("b", null, CATS[c].label), h("p", null, CATS[c].tip),
      h("button", { class: "btn small", type: "button", onclick: () => { S.matiere = "Français"; S.revMode = "prog"; try { localStorage.setItem("cr.matiere", "Français"); } catch (_) {} go("reviser", "Français:" + CATS[c].fiche); } }, "Revoir la fiche de cours")))) : null,
    h("div", { class: "card" }, h("h3", null, "Historique"), h("div", { class: "tbl" }, h("table", null, h("thead", null, h("tr", null, ["Date", "Dictée", "Niveau", "Fautes", "Note"].map(t => h("th", null, t)))),
      h("tbody", null, hst.slice().reverse().slice(0, 30).map(x => h("tr", null, h("td", null, dateFr(x.date)), h("td", null, x.titre), h("td", null, String(x.niveau || "")), h("td", null, String(x.fautes)), h("td", null, fmt(x.note))))))))
  ];
}
function revisionPieges(prof) {
  const box = h("div", { class: "card" });
  const liste = prof.pieges.filter(p => (p.ok || 0) < 2);
  if (!liste.length) { box.append(h("h3", null, "Aucun mot piège en attente"), h("p", { class: "muted" }, "Les mots que tu rates en dictée arrivent ici. Tu les révises jusqu'à les réussir deux fois de suite.")); return box; }
  box.append(h("h3", null, `${liste.length} mot${liste.length > 1 ? "s" : ""} piège${liste.length > 1 ? "s" : ""} à réviser`), h("p", { class: "muted" }, "Écoute la phrase, puis écris le mot qui manque. Réussi deux fois de suite, il quitte la liste."));
  liste.forEach(p => {
    const phrase = p.phrase || p.mot, re = new RegExp("(^|[^\\p{L}'])(" + p.mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=$|[^\\p{L}])", "iu");
    const m = phrase.match(re), avant = m ? phrase.slice(0, m.index + m[1].length) : "", apres = m ? phrase.slice(m.index + m[0].length) : "";
    const inp = h("input", { type: "text", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Le mot manquant", style: "width:12em" });
    const fbk = h("span");
    const valider = async () => {
      const ok = inp.value.trim() === p.mot; inp.disabled = true;
      const prf = profilDictee(), x = prf.pieges.find(y => y.mot === p.mot);
      if (x) { x.ok = ok ? (x.ok || 0) + 1 : 0; prf.pieges = prf.pieges.filter(y => (y.ok || 0) < 2); await saveProgres("dictees", prf); }
      fbk.replaceChildren(h("p", { class: "fb " + (ok ? "ok" : "ko") }, h("b", null, ok ? "Juste. " : "Pas encore. "), ok ? (x && x.ok >= 2 ? "Mot maîtrisé : il quitte ta liste." : "Encore une réussite et il quitte ta liste.") : `Il fallait écrire « ${p.mot} » (tu avais écrit « ${p.ecrit} »). `, p.explication || ""));
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") valider(); });
    box.append(h("div", { class: "q" }, h("span", { class: "qtype" }, CATS[p.cat]?.label || ""),
      h("p", null, m ? [avant, inp, apres] : [phrase + " ", inp]),
      h("div", { class: "form-row" }, h("button", { class: "btn small", type: "button", onclick: () => dire(phrase, 0.85) }, "🔊 Écouter la phrase"), h("button", { class: "btn small primary", type: "button", onclick: valider }, "Valider")), fbk));
  });
  return box;
}

/* =====================================================================
   2. MES COURS : photos du cahier, par matière et chapitre
   ===================================================================== */
async function compresser(file) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (_) { img = await createImageBitmap(file); }
  const k = Math.min(1, 1800 / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("image")), "image/jpeg", 0.82));
}
/* Brouillons « Mes cours » et « Ajouter une copie » (19/12/2026).
   Quand l'appareil photo ou la galerie s'ouvre, la page passe en arrière-plan ; au retour, l'application
   se redessine (rafraîchissement des données) et les photos gardées dans l'écran étaient perdues.
   Le brouillon vit donc dans S et dans IndexedDB (au cas où Android ferme l'onglet pendant la photo). */
const BR_DB = "carnet-brouillons";
function brIdb() { return new Promise((res, rej) => { const r = indexedDB.open(BR_DB, 1); r.onupgradeneeded = () => r.result.createObjectStore("br"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function brLire(cle) { try { const db = await brIdb(); return await new Promise(res => { const q = db.transaction("br").objectStore("br").get(cle); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (_) { return null; } }
async function brEcrire(cle, val) { try { const db = await brIdb(); await new Promise(res => { const t = db.transaction("br", "readwrite"); val ? t.objectStore("br").put(val, cle) : t.objectStore("br").delete(cle); t.oncomplete = res; t.onerror = res; t.onabort = res; }); } catch (_) {} }
function brouillon(type) {
  const cle = type + "_" + sid();
  S.brouillons ||= {};
  let b = S.brouillons[cle];
  if (!b) {
    b = S.brouillons[cle] = { cle, photos: [], champs: {}, charge: false };
    brLire(cle).then(v => {
      b.charge = true;
      if (v && (v.photos?.length || Object.values(v.champs || {}).some(Boolean)) && !b.photos.length) {
        b.photos.push(...(v.photos || []).map(blob => ({ blob, url: URL.createObjectURL(blob) })));
        b.champs = { ...(v.champs || {}), ...b.champs };
        render();
      }
    });
  }
  return b;
}
function brSauver(b) { brEcrire(b.cle, b.photos.length || Object.values(b.champs).some(Boolean) ? { photos: b.photos.map(p => p.blob), champs: b.champs } : null); }
function brVider(b) { b.photos.forEach(p => URL.revokeObjectURL(p.url)); b.photos.length = 0; b.champs = {}; brEcrire(b.cle, null); }
/* Relie un champ au brouillon : valeur restaurée au redessin, enregistrée à chaque frappe */
function brLier(b, nom, el) {
  const v = b.champs[nom];
  if (v != null && (!el.options || [...el.options].some(o => o.value === v))) el.value = v;
  const maj = () => { b.champs[nom] = el.value; brSauver(b); };
  el.addEventListener("input", maj); el.addEventListener("change", maj); return el;
}
function mesCours() { return (S.cours || []).filter(c => c.eleveId === sid() && c.genre !== "copie").sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))); }
function chapitresDe(m) { return (CHAPITRES[m] || []).map(([id, t]) => [m + ":" + id, id + " · " + t]); }
function viewCours() {
  const br = brouillon("cours"), photos = br.photos;
  const matSel = selectMatiereAuto();
  const chapSel = h("select", { "aria-label": "Chapitre" });
  const majChap = () => chapSel.replaceChildren(h("option", { value: "" }, "Je ne sais pas / autre"), ...chapitresDe(matSel.value).map(([v, l]) => h("option", { value: v }, l)));
  brLier(br, "matiere", matSel); majChap(); matSel.addEventListener("change", () => { majChap(); br.champs.chapitre = ""; brSauver(br); }); brLier(br, "chapitre", chapSel);
  const titre = brLier(br, "titre", h("input", { type: "text", placeholder: "Ex. : Thalès, cours du 12 janvier", "aria-label": "Titre du cours", autocomplete: "off" }));
  const note = brLier(br, "remarque", h("textarea", { rows: 2, placeholder: "Facultatif : un contrôle prévu ? une notion pas comprise ?", "aria-label": "Remarque" }));
  const galerie = h("div", { class: "thumbs" }), msg = h("p", { class: "muted" }, S.coursMsg && Date.now() - S.coursMsgAt < 15000 ? S.coursMsg : "");
  const peint = () => { galerie.replaceChildren(...photos.map((p, i) => h("div", { class: "thumb" }, h("img", { src: p.url, alt: `Page ${i + 1}` }), h("button", { class: "rm", type: "button", "aria-label": "Retirer la page", onclick: () => { URL.revokeObjectURL(p.url); photos.splice(i, 1); brSauver(br); peint(); } }, "×")))); envoyer.disabled = !photos.length; envoyer.textContent = photos.length ? `Envoyer ${photos.length} page${photos.length > 1 ? "s" : ""}` : "Envoyer"; };
  async function ajouter(files) {
    if (!files.length) return;
    msg.textContent = "Préparation des photos…"; let rate = 0;
    for (const f of files) { try { const b = await compresser(f); photos.push({ blob: b, url: URL.createObjectURL(b) }); } catch (_) { rate++; } }
    brSauver(br);
    const texte = rate ? `${rate} photo${rate > 1 ? "s n'ont" : " n'a"} pas pu être lue${rate > 1 ? "s" : ""}. Réessaie, ou choisis-la dans la galerie.` : "";
    // Si l'écran a été redessiné pendant la prise de vue, on redessine le nouveau
    if (galerie.isConnected) { msg.textContent = texte; peint(); } else { S.coursMsg = texte; S.coursMsgAt = Date.now(); render(); }
  }
  const camIn = h("input", { type: "file", accept: "image/*", capture: "environment", hidden: true, onchange: e => { ajouter([...e.target.files]); e.target.value = ""; } });
  const galIn = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true, onchange: e => { ajouter([...e.target.files]); e.target.value = ""; } });
  const envoyer = h("button", { class: "btn primary big", type: "button", disabled: true, onclick: async () => {
    envoyer.disabled = true; const chemins = [];
    try {
      for (let i = 0; i < photos.length; i++) {
        msg.textContent = `Envoi de la page ${i + 1} / ${photos.length}…`;
        const path = `${sid()}/cours/${uuid()}.jpg`;
        const { error } = await sb.storage.from("copies").upload(path, photos[i].blob, { contentType: "image/jpeg" });
        if (error) throw error; chemins.push(path);
      }
      S.coursMsgAt = Date.now(); S.coursMsg = "Envoyé ! Ton parent le transmet à Claude, puis la fiche du chapitre s'enrichit de ce que vous avez vu en classe.";
      await S.db.collection("cours").add({ eleveId: sid(), ...matiereEnvoyee(matSel), chapitre: chapSel.value || null, titre: titre.value.trim() || "Cours du " + new Date().toLocaleDateString("fr-FR"), remarque: note.value.trim(), photos: chemins, statut: "a_integrer", createdAt: new Date().toISOString() });
      brVider(br); titre.value = ""; note.value = ""; peint();
      msg.textContent = "Envoyé ! Ton parent le transmet à Claude, puis la fiche du chapitre s'enrichit de ce que vous avez vu en classe.";
    } catch (e) { msg.textContent = "L'envoi a échoué. Vérifie la connexion et réessaie."; envoyer.disabled = false; }
  } }, "Envoyer");
  peint();
  const liste = mesCours();
  return [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Toutes les matières"), h("h2", null, "Mes cours")))),
    h("div", { class: "card" }, h("h3", null, "Ajouter un cours"),
      h("p", { class: "muted" }, "Photographie les pages de ton cahier : les fiches du chapitre s'adaptent à ce que ton professeur a fait en classe."),
      h("div", { class: "form-row" }, h("label", null, "Matière", matSel), h("label", null, "Chapitre", chapSel)), aideAuto(matSel, "le cours"),
      h("label", null, "Titre", titre), h("label", null, "Remarque", note),
      h("div", { class: "form-row" }, h("button", { class: "btn", type: "button", onclick: () => camIn.click() }, "📷 Prendre une photo"), h("button", { class: "btn", type: "button", onclick: () => galIn.click() }, "Choisir dans la galerie"), camIn, galIn),
      galerie, h("div", null, envoyer), msg),
    h("section", null, h("div", { class: "head" }, h("div", null, h("h2", null, "Cours envoyés")))),
    liste.length ? h("div", { class: "grid g2" }, liste.map(c => carteCours(c, false))) : h("p", { class: "muted" }, "Aucun cours envoyé pour l'instant.")];
}
function carteCours(c, parent) {
  const ch = c.chapitre ? (CHAPITRES[c.matiere] || []).find(([id]) => c.matiere + ":" + id === c.chapitre) : null;
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, `${c.matiere} · ${dateFr(c.createdAt)}`), h("b", null, c.titre),
    ch ? h("span", { class: "muted" }, ch[0] + " · " + ch[1]) : h("span", { class: "muted" }, "Chapitre non précisé"),
    c.remarque ? h("p", { class: "muted", style: "font-size:.88rem" }, "« " + c.remarque + " »") : null,
    h("div", { class: "thumbs" }, (c.photos || []).slice(0, 6).map((p, i) => { const u = blobUrl(p); return u ? h("a", { class: "thumb", href: u, target: "_blank", rel: "noopener" }, h("img", { src: u, alt: `Page ${i + 1}` })) : h("div", { class: "thumb" }); })),
    c.statut === "integre" ? h("span", { class: "chip c3" }, (c.genre === "copie" ? "Analysée" : "Intégré aux fiches") + (c.integreLe ? " le " + dateFr(c.integreLe) : "")) : h("span", { class: "chip c1" }, c.genre === "copie" ? "En attente d'analyse" : "En attente d'intégration"),
    c.statut === "integre" && c.chapitre ? h("button", { class: "link", type: "button", onclick: () => { S.matiere = c.matiere; S.revMode = "prog"; go("reviser", c.chapitre); } }, "Voir la fiche du chapitre →") : null,
    parent ? actionsParentCours(c) : null);
}
function actionsParentCours(c) {
  const msg = h("span", { class: "muted" });
  return h("div", { class: "form-row" },
    h("button", { class: "btn small primary", type: "button", onclick: async () => {
      msg.textContent = "Préparation…";
      try {
        const files = [];
        for (let i = 0; i < (c.photos || []).length; i++) { const { data, error } = await sb.storage.from("copies").download(c.photos[i]); if (error) throw error; files.push(new File([data], `${c.genre === "copie" ? "copie" : "cours"}-${c.matiere}-${i + 1}.jpg`.replace(/[^\w.-]+/g, "-"), { type: "image/jpeg" })); }
        const texte = c.genre === "copie" ? `Copie corrigée de ${c.matiere === MAT_AUTO ? "matière à détecter" : c.matiere} : « ${c.titre} », envoyée le ${dateFr(c.createdAt)}.${c.remarque ? " " + c.remarque + "." : ""} Analyse cette copie et ajoute-la à l'application (id ${c.id}).` : `Cours de ${c.matiere}${c.chapitre ? " (" + c.chapitre + ")" : ""} : « ${c.titre} », envoyé le ${dateFr(c.createdAt)}.${c.remarque ? " Remarque : " + c.remarque : ""} Intègre ce cours dans l'application (id ${c.id}).`;
        if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, text: texte, title: c.genre === "copie" ? "Copie à analyser" : "Cours à intégrer" }); msg.textContent = "Partagé. Choisis l'application Claude, puis le projet « suivi scolaire raphael »."; }
        else { files.forEach(f => { const a = h("a", { href: URL.createObjectURL(f), download: f.name }); document.body.append(a); a.click(); a.remove(); }); try { await navigator.clipboard.writeText(texte); } catch (_) {} msg.textContent = "Photos téléchargées et message copié : colle-le dans le projet Claude avec les photos."; }
      } catch (e) { msg.textContent = e?.name === "AbortError" ? "" : "Partage impossible. Réessaie."; }
    } }, "Envoyer à Claude"),
    c.statut !== "integre" ? h("button", { class: "btn small", type: "button", onclick: async () => { await S.db.doc("cours/" + c.id).set({ ...stripId(c), statut: "integre", integreLe: new Date().toISOString() }); emit("cours"); } }, c.genre === "copie" ? "Marquer analysée" : "Marquer intégré") : null, msg);
}
function stripId(o) { const { id, ...r } = o; return r; }

/* « Vu en classe » dans la fiche du chapitre */
function carteEnClasse(f) {
  const blocs = (f.contenu?.enClasse || []);
  return h("div", { class: "card enclasse" }, h("span", { class: "eyebrow" }, "Vu en classe avec ton professeur"),
    ...blocs.map((b, i) => h("div", { class: "sec-card" }, h("h4", null, h("span", null, b.titre || "Cours"), b.date ? h("span", { class: "muted", style: "font-weight:400" }, " · " + dateFr(b.date)) : null),
      b.resume ? h("p", { class: "idee" }, rt(b.resume)) : null,
      (b.points || []).length ? h("ul", { class: "ul" }, b.points.map(p => h("li", null, rt(p)))) : null,
      (b.exemples || []).length ? h("div", null, b.exemples.map(e => h("p", { class: "ex" }, h("b", null, "Exemple du cours : "), rt(e)))) : null,
      b.attention ? h("p", { class: "piege" }, h("b", null, "Ce que le professeur attend : "), rt(b.attention)) : null,
      (b.questions || []).length ? h("details", null, h("summary", { class: "link" }, `Test sur ce cours (${b.questions.length} questions)`), renderQuiz({ id: f.id + "_classe" + i, competence: f.competence, contenu: { questions: b.questions } })) : null)));
}

/* =====================================================================
   3. ANNALES DU BREVET
   ===================================================================== */
const SOURCES_BREVET = {
  "Français": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "Mathématiques": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales de maths du brevet corrigées (Groupe Réussite)", "https://www.groupe-reussite.fr/ressources/annales-brevet-maths/"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"]],
  "Physique-chimie": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "SVT": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "Technologie": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "Histoire-géographie-EMC": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]]
};
function mesAnnales() { return S.revs.filter(r => r.eleveId === sid() && r.type === "annale" && r.matiere === S.matiere).sort((a, b) => String(b.contenu?.annee || "").localeCompare(String(a.contenu?.annee || "")) || String(a.titre).localeCompare(String(b.titre))); }
function viewAnnales(s, modes) {
  const as = mesAnnales(), cur = as.find(a => a.id === S.param) || as[0];
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `${S.matiere} · entraînement au brevet`), h("h2", null, "Sujets du brevet")), modes),
    h("p", { class: "muted" }, "Exercices construits sur le modèle des sujets du brevet des dix dernières années, avec la référence du sujet d'origine et sa correction détaillée."));
  const src = SOURCES_BREVET[S.matiere];
  const off = carteSujetsOfficiels(S.matiere);
  const liens = src ? h("div", { class: "card" }, h("h3", null, "Corrigés et autres annales"), h("ul", { class: "ul" }, src.map(([t, u]) => h("li", null, lienExt(u, t))))) : null;
  if (!as.length) return [head, off, h("p", { class: "muted" }, src ? "Pas encore de sujet type brevet dans cette matière." : "Pas d'épreuve écrite du brevet dans cette matière : entraîne-toi avec les fiches du programme."), liens];
  const res = myResults();
  const tag = a => { const sc = res.filter(z => z.revisionId === a.id).sort((x, y) => String(y.date).localeCompare(String(x.date)))[0]; return sc ? chip(levelOf(sc.score / sc.total * 3)) : h("span", { class: "chip cn" }, a.contenu?.annee || "Sujet"); };
  const side = h("div", { class: "side" }, as.map(a => h("button", { type: "button", "aria-current": String(a.id === cur.id), onclick: () => go("reviser", a.id) }, h("span", null, a.titre), tag(a))));
  return [head, off, h("div", { class: "split" }, side, panneauAnnale(cur)), liens];
}
function panneauAnnale(a) {
  const c = a.contenu || {};
  const panel = h("div", { style: "display:flex;flex-direction:column;gap:14px;min-width:0" });
  panel.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, [c.epreuve, c.duree, c.points ? c.points + " points" : null].filter(Boolean).join(" · ")), h("h3", null, a.titre),
    c.source ? h("p", { class: "muted" }, h("b", null, "D'après : "), c.source, c.lienSource ? [" · ", lienExt(c.lienSource, "voir le sujet original")] : null) : null,
    c.consigne ? h("p", { class: "hook" }, rt(c.consigne)) : null,
    ...(c.documents || []).map(d => h("div", { class: "blk doc" }, h("span", { class: "eyebrow" }, d.titre || "Document"), d.texte ? h("div", { class: "doc-txt" }, String(d.texte).split("\n").map(l => h("p", null, rt(l)))) : null, d.visuel ? renderVisuel(d.visuel) : null, d.source ? h("p", { class: "muted", style: "font-size:.82rem" }, d.source) : null)),
    (c.methode || []).length ? h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Méthode"), h("ul", { class: "ul" }, c.methode.map(m => h("li", null, rt(m))))) : null));
  if ((c.questions || []).length) panel.append(h("div", { class: "card" }, h("h3", null, "Questions corrigées automatiquement"), renderQuiz(a)));
  (c.redactions || []).forEach((r, i) => panel.append(redactionAutoeval(a, r, i)));
  return panel;
}
function redactionAutoeval(a, r, i) {
  const cle = "ann_" + a.id + "_" + i, sv = lireProgresLocal(cle) || {};
  const ta = h("textarea", { rows: 8, placeholder: "Rédige ta réponse ici, comme le jour de l'épreuve…", "aria-label": "Ta réponse" }); ta.value = sv.texte || "";
  const etat = h("span", { class: "muted save" }); let t = null;
  ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(async () => { etat.textContent = (await saveProgres(cle, { texte: ta.value, coche: sv.coche || [] })) ? "Enregistré automatiquement" : "Gardé sur cet appareil"; }, 3000); });
  const tot = (r.criteres || []).reduce((s, c) => s + Number(c[1] || 0), 0), coche = new Set(sv.coche || []);
  const score = h("b"); const maj = () => score.textContent = `${(r.criteres || []).reduce((s, c, k) => s + (coche.has(k) ? Number(c[1] || 0) : 0), 0)} / ${tot}`;
  const corr = h("div", { class: "reveal", hidden: true }, r.modele ? h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "Exemple de réponse attendue"), String(r.modele).split("\n").map(l => h("p", null, rt(l)))) : null,
    h("p", { class: "muted" }, "Compare avec ta réponse et coche honnêtement ce que tu as réussi :"),
    ...(r.criteres || []).map(([txt, pts], k) => h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(k), onchange: async e => { e.target.checked ? coche.add(k) : coche.delete(k); maj(); await saveProgres(cle, { texte: ta.value, coche: [...coche] }); } }), h("span", null, txt), h("span", { class: "num" }, pts + " pt"))), h("p", null, "Ton auto-évaluation : ", score));
  maj();
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, `Question rédigée${r.points ? " · " + r.points + " points" : ""}`), h("h3", null, rt(r.sujet)), r.aide ? h("p", { class: "muted" }, rt(r.aide)) : null, ta, etat,
    h("div", null, h("button", { class: "btn small", type: "button", onclick: () => { corr.hidden = !corr.hidden; } }, "Voir la correction")), corr);
}

/* =====================================================================
   4. Espace parent : dictées et cours à intégrer
   ===================================================================== */
const _viewParentBase = viewParent;
viewParent = function () {
  const out = _viewParentBase();
  const attenteTout = (S.cours || []).filter(c => c.statut !== "integre").sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const attente = attenteTout.filter(c => c.genre !== "copie"), copies = attenteTout.filter(c => c.genre === "copie");
  const cartes = [];
  cartes.push(h("div", { class: "card" }, h("h3", null, `Copies à analyser (${copies.length})`),
    h("p", { class: "muted" }, "Copies corrigées déposées dans l'application. « Envoyer à Claude » ouvre le partage : choisis l'application Claude et le projet « suivi scolaire raphael ». Tu relis l'analyse avant qu'elle soit ajoutée."),
    copies.length ? h("div", { class: "grid g2" }, copies.map(c => carteCours(c, true))) : h("p", { class: "muted" }, "Rien en attente.")));
  cartes.push(h("div", { class: "card" }, h("h3", null, `Cours à intégrer (${attente.length})`),
    h("p", { class: "muted" }, "Photos du cahier envoyées par l'élève. « Envoyer à Claude » ouvre le partage du téléphone : choisis l'application Claude et le projet « suivi scolaire raphael ». Claude ajoute « Vu en classe » et un test dans la fiche du chapitre."),
    attente.length ? h("div", { class: "grid g2" }, attente.map(c => carteCours(c, true))) : h("p", { class: "muted" }, "Rien en attente.")));
  S.students.forEach(st => {
    const p = S.progress.find(x => x.id === st.id + "_dictees"); const hst = p?.historique || [];
    if (!hst.length) return;
    const moy = hst.reduce((a, x) => a + x.note, 0) / hst.length, tot = {};
    hst.slice(-10).forEach(x => Object.entries(x.cats || {}).forEach(([c, n]) => tot[c] = (tot[c] || 0) + n));
    const top = Object.entries(tot).filter(([c]) => CATS[c]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c]) => CATS[c].label.split(" (")[0]);
    cartes.push(h("div", { class: "card" }, h("h3", null, `Dictées de ${st.prenom}`),
      h("p", null, `${hst.length} dictée${hst.length > 1 ? "s" : ""} · moyenne ${fmt(moy)} / 10 · niveau ${p.niveau} (${NIVEAUX[p.niveau]}) · dernière : ${fmt(hst[hst.length - 1].note)} / 10 le ${dateFr(hst[hst.length - 1].date)}`),
      top.length ? h("p", { class: "muted" }, "Fautes les plus fréquentes : " + top.join(", ") + ".") : null,
      h("p", { class: "muted" }, `${(p.pieges || []).length} mot(s) piège(s) en révision.`)));
  });
  out.splice(1, 0, ...cartes);
  return out;
};

/* =====================================================================
   5. Vidéos de cours sur les fiches (17/12/2026)
   contenu.videos = [{ titre, url, source, auteur }]
   YouTube : lecteur intégré sans cookies et sans suggestions d'autres chaînes.
   Lumni : lecteur intégré tenté (si Lumni l'autorise), toujours avec le lien.
   ===================================================================== */
function infoVideo(url) {
  let u; try { u = new URL(url); } catch (_) { return null; }
  if (u.protocol !== "https:") return null;
  const hote = u.hostname.replace(/^www\.|^m\./, "");
  let yt = null;
  if (hote === "youtu.be") yt = u.pathname.slice(1).split("/")[0];
  else if (/(^|\.)youtube(-nocookie)?\.com$/.test(hote)) yt = u.searchParams.get("v") || (u.pathname.match(/\/(embed|shorts|live)\/([\w-]{6,})/) || [])[2];
  if (yt && /^[\w-]{6,20}$/.test(yt)) {
    const t = parseInt(u.searchParams.get("t") || u.searchParams.get("start") || "0", 10) || 0;
    return { type: "youtube", embed: `https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1${t ? "&start=" + t : ""}`, lien: `https://www.youtube.com/watch?v=${yt}${t ? "&t=" + t : ""}` };
  }
  if (/(^|\.)lumni\.fr$/.test(hote) || /(^|\.)france\.tv$/.test(hote) || /(^|\.)francetv\.fr$/.test(hote)) return { type: "lumni", embed: u.href, lien: u.href };
  return { type: "lien", embed: null, lien: u.href };
}
function lecteurVideo(v) {
  const inf = infoVideo(v.url); if (!inf) return null;
  const nomSite = inf.type === "youtube" ? "YouTube" : inf.type === "lumni" ? "Lumni" : new URL(inf.lien).hostname.replace(/^www\./, "");
  const cadre = inf.embed ? h("div", { class: "video-cadre" }, h("iframe", { src: inf.embed, title: v.titre || "Vidéo", loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen", allowfullscreen: true, referrerpolicy: "strict-origin-when-cross-origin" })) : null;
  return h("div", { class: "video" },
    h("b", null, v.titre || "Vidéo"),
    (v.auteur || v.source) ? h("span", { class: "muted", style: "font-size:.85rem" }, [v.auteur, v.source].filter(Boolean).join(" · ")) : null,
    cadre,
    h("span", { style: "font-size:.85rem" }, lienExt(inf.lien, inf.type === "lien" ? "Ouvrir la vidéo" : `Ouvrir sur ${nomSite}`), cadre && inf.type === "lumni" ? h("span", { class: "muted" }, " (si la vidéo ne s'affiche pas ci-dessus)") : null));
}
function carteVideos(f) {
  const vids = f.contenu?.videos || [];
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, vids.length > 1 ? "Vidéos pour comprendre" : "Vidéo pour comprendre"));
  vids.forEach((v, i) => {
    const l = lecteurVideo(v); if (!l) return;
    if (S.role === "parent") l.append(h("button", { class: "link", type: "button", style: "align-self:flex-start;font-size:.85rem", onclick: async () => {
      const nv = vids.filter((_, k) => k !== i);
      await S.db.doc("revisions/" + f.id).set({ ...stripId(f), contenu: { ...f.contenu, videos: nv } }); emit("revisions");
    } }, "Retirer cette vidéo"));
    box.append(l);
  });
  if (S.role === "parent") {
    const titre = h("input", { type: "text", placeholder: "Titre (facultatif)", "aria-label": "Titre de la vidéo", autocomplete: "off" });
    const lien = h("input", { type: "text", placeholder: "Lien de la vidéo (Lumni, YouTube…) ou code d'intégration", "aria-label": "Lien de la vidéo", autocomplete: "off" });
    const msg = h("span", { class: "muted" });
    box.append(h("details", null, h("summary", { class: "link" }, "Ajouter une vidéo à cette fiche"),
      h("p", { class: "muted", style: "font-size:.88rem" }, "Colle l'adresse de la vidéo, ou le code « Intégrer » proposé par le site. Raphaël la verra en haut de la fiche."),
      h("label", null, "Lien", lien), h("label", null, "Titre", titre),
      h("div", { class: "form-row" }, h("button", { class: "btn small primary", type: "button", onclick: async () => {
        let url = lien.value.trim(); const m = url.match(/src=["']([^"']+)["']/i); if (m) url = m[1];
        if (url.startsWith("//")) url = "https:" + url;
        if (!infoVideo(url)) { msg.textContent = "Ce lien n'est pas valide (il doit commencer par https://)."; return; }
        const nv = [...vids, { titre: titre.value.trim() || "Vidéo", url, source: "Ajoutée par le parent" }];
        await S.db.doc("revisions/" + f.id).set({ ...stripId(f), contenu: { ...f.contenu, videos: nv } }); emit("revisions");
      } }, "Ajouter"), msg)));
  }
  return box;
}


/* ---------- Matière détectée automatiquement (17/12/2026) ----------
   Aucune IA dans l'application : le choix « Détection automatique » enregistre
   matiere « À détecter » ; Claude lit l'en-tête et le contenu des pages au moment
   de l'analyse et corrige la matière (même si une matière a été choisie à la main). */
const MAT_AUTO = "À détecter";
function selectMatiereAuto() {
  return h("select", { "aria-label": "Matière" }, h("option", { value: "__auto", selected: true }, "🔍 Détection automatique"), MATIERES.map(m => h("option", { value: m }, m)));
}
function matiereEnvoyee(sel) { return sel.value === "__auto" ? { matiere: MAT_AUTO, matiereAuto: true } : { matiere: sel.value }; }
function aideAuto(sel, quoi) {
  const p = h("p", { class: "muted", style: "font-size:.85rem;margin:-4px 0 0" });
  const maj = () => p.textContent = sel.value === "__auto" ? `La matière sera reconnue en lisant ${quoi} (en-tête, titre, contenu) au moment de l'analyse.` : `La matière choisie sera quand même vérifiée sur ${quoi} au moment de l'analyse.`;
  sel.addEventListener("change", maj); maj(); return p;
}
