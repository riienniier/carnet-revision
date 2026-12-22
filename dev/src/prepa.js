/* =====================================================================
   Module « Prépa ingénieur » (22/12/2026, demandé par David)
   1 h par semaine en plus du collège, sur le modèle des classes prépas :
   - semaine « DS » : un devoir surveillé d'1 h (maths, physique, techno) ;
   - semaine « khôlle » : 15 min de méthode, 30 min de défi, 15 min d'oral avec le parent.
   Contenus dans docs coll « revisions », type « prepa », champ genre :
   methode | ds | defi | kholle. Suivi dans progres/<eleve>_prepa.
   Aucune IA dans l'application.
   ===================================================================== */
const PREPA_REF = "2026-12-28"; // lundi de référence : semaine DS (la semaine du 21/12 est une semaine khôlle)
const PREPA_DEBUT = "2026-12-21"; // première semaine du module
const PREPA_GENRES = { methode: "Méthode", ds: "Devoir surveillé", defi: "Défi", kholle: "Khôlle" };
const DOMAINES = { maths: "Maths", physique: "Physique", inge: "Sciences de l'ingénieur", info: "Informatique", logique: "Logique" };

function prepaDocs(genre) {
  return S.revs.filter(r => r.eleveId === sid() && r.type === "prepa" && (!genre || r.genre === genre))
    .sort((a, b) => (Number(a.ordre) || 99) - (Number(b.ordre) || 99) || String(a.titre).localeCompare(String(b.titre)));
}
function prepaEtat() { const p = lireProgresLocal("prepa") || {}; return { semaines: {}, ds: {}, defis: {}, kholles: {}, methodes: {}, ...p }; }
async function prepaMaj(fn) { const p = JSON.parse(JSON.stringify(prepaEtat())); fn(p); await saveProgres("prepa", p); render(); }
function semaineType(lundi) { const n = Math.round((deIso(lundi) - deIso(PREPA_REF)) / 604800000); return Math.abs(n) % 2 === 0 ? "ds" : "kholle"; }
function prochain(genre, faits) { const l = prepaDocs(genre); return l.find(d => !faits[d.id]) || l[0] || null; }

function tachesSemaine(lundi, et) {
  const sem = et.semaines[lundi] || {};
  if (semaineType(lundi) === "ds") {
    const d = sem.ds ? prepaDocs("ds").find(x => x.id === sem.ds) : prochain("ds", et.ds);
    return [{ k: "ds", min: 60, doc: d, fait: !!sem.ds }];
  }
  return [
    { k: "methode", min: 15, doc: sem.methode ? prepaDocs("methode").find(x => x.id === sem.methode) : prochain("methode", et.methodes), fait: !!sem.methode },
    { k: "defi", min: 30, doc: sem.defi ? prepaDocs("defi").find(x => x.id === sem.defi) : prochain("defi", et.defis), fait: !!sem.defi },
    { k: "kholle", min: 15, doc: sem.kholle ? prepaDocs("kholle").find(x => x.id === sem.kholle) : prochain("kholle", et.kholles), fait: !!sem.kholle }
  ];
}
function semaineComplete(lundi, et) { return tachesSemaine(lundi, et).every(t => t.fait); }
function serieSemaines(et) {
  let lundi = lundiDe(aujourdhui()), n = 0;
  if (!semaineComplete(lundi, et)) lundi = plusJ(lundi, -7);
  while (lundi >= PREPA_DEBUT && semaineComplete(lundi, et)) { n++; lundi = plusJ(lundi, -7); }
  return n;
}
async function marquerFait(genre, doc, extra) {
  const lundi = lundiDe(aujourdhui());
  await prepaMaj(p => {
    p.semaines[lundi] = { ...(p.semaines[lundi] || {}), [genre]: doc.id };
    const cle = { methode: "methodes", ds: "ds", defi: "defis", kholle: "kholles" }[genre];
    p[cle][doc.id] = { ...(p[cle][doc.id] || {}), ...extra, date: new Date().toISOString() };
  });
}

function viewPrepa() {
  const et = prepaEtat(), lundi = lundiDe(aujourdhui()), type = semaineType(lundi);
  if (S.param) { const [g, id] = String(S.param).split(":"); const d = prepaDocs().find(x => x.id === id); if (d) return detailPrepa(g, d, et); }
  const out = [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "1 heure par semaine · sur le modèle des classes prépas"), h("h2", null, "Prépa ingénieur"))),
    h("p", { class: "muted" }, "Une semaine sur deux, un devoir surveillé d'1 h. L'autre semaine : une méthode (15 min), un défi (30 min) et une khôlle, un oral de 15 min avec ton parent. La régularité compte plus que la quantité."))];
  const taches = tachesSemaine(lundi, et), serie = serieSemaines(et);
  const hist = []; for (let i = 7; i >= 0; i--) { const l = plusJ(lundi, -7 * i); if (l < PREPA_DEBUT) continue; hist.push(h("span", { class: "pp-pt " + (semaineComplete(l, et) ? "ok" : i === 0 ? "cur" : "ko"), title: "Semaine du " + jourCourt(l) })); }
  out.push(h("div", { class: "grid g2" },
    h("div", { class: "card" }, h("span", { class: "eyebrow" }, `Semaine du ${jourCourt(lundi)} · ${type === "ds" ? "semaine DS" : "semaine khôlle"}`), h("h3", null, "Cette semaine"),
      h("div", { class: "pp-taches" }, taches.map(t => h("button", { class: "pp-tache" + (t.fait ? " fait" : ""), type: "button", disabled: !t.doc, onclick: () => t.doc && go("prepa", t.k + ":" + t.doc.id) },
        h("span", { class: "pp-ic" }, t.fait ? "✓" : t.min + "′"), h("span", null, h("b", null, PREPA_GENRES[t.k]), h("br"), h("small", null, t.doc ? t.doc.titre : "Bientôt disponible")))))),
    h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Régularité"), h("span", { class: "big" }, serie, h("small", null, serie > 1 ? " semaines d'affilée" : " semaine complète")),
      h("div", { class: "pp-hist" }, hist), h("p", { class: "muted", style: "font-size:.85rem;margin:0" }, "Un point vert par semaine où tout est fait. En prépa, c'est la régularité qui fait la différence, comme l'entraînement pour un sportif."))));
  const sect = (g, titre, intro, carte) => { const l = prepaDocs(g); if (!l.length) return; out.push(h("section", null, h("h2", null, titre), intro ? h("p", { class: "muted" }, intro) : null, h("div", { class: "grid g2" }, l.map(carte)))); };
  const etatDe = (g, d) => ({ methode: et.methodes, ds: et.ds, defi: et.defis, kholle: et.kholles })[g][d.id];
  const carte = g => d => { const e = etatDe(g, d); return h("button", { class: "card pp-carte", type: "button", onclick: () => go("prepa", g + ":" + d.id) },
    h("span", { class: "eyebrow" }, [d.domaine ? DOMAINES[d.domaine] || d.domaine : PREPA_GENRES[g], d.niveau ? "★".repeat(d.niveau) : null, d.duree].filter(Boolean).join(" · ")),
    h("b", null, d.titre), d.resume ? h("span", { class: "muted", style: "font-size:.88rem" }, d.resume) : null,
    e ? h("span", { class: "chip c3" }, g === "ds" && e.total ? `${fmt(e.score)} / ${e.total}` : g === "kholle" && e.note != null ? `${fmt(e.note)} / 20` : g === "defi" ? ({ seul: "Réussi seul", indices: "Réussi avec indices", non: "À retenter" })[e.statut] || "Fait" : "Fait") : null); };
  sect("methode", "Méthodes de travail", "Les habitudes des élèves de prépa, une par semaine khôlle.", carte("methode"));
  sect("ds", "Devoirs surveillés", "1 h, sans aide, puis correction avec le barème.", carte("ds"));
  sect("defi", "Défis d'approfondissement", "Au-delà du programme : cherche d'abord seul, puis utilise les indices un par un.", carte("defi"));
  sect("kholle", "Khôlles", S.role === "parent" ? "Vous menez l'oral : la question et la grille de notation sont dans chaque khôlle." : "Le thème est annoncé : prépare-le, ton parent te posera les questions.", carte("kholle"));
  return out;
}

function retourPrepa() { return h("button", { class: "link", type: "button", onclick: () => go("prepa") }, "← Prépa ingénieur"); }
function blocTexte(titre, t, cls) { return t ? h("div", { class: "blk " + (cls || "") }, titre ? h("span", { class: "eyebrow" }, titre) : null, String(t).split("\n").map(l => h("p", null, rt(l)))) : null; }

function detailPrepa(g, d, et) {
  const c = d.contenu || {};
  const head = h("section", null, retourPrepa(), h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, [PREPA_GENRES[g], d.domaine ? DOMAINES[d.domaine] : null, d.niveau ? "★".repeat(d.niveau) : null, d.duree].filter(Boolean).join(" · ")), h("h2", null, d.titre))));
  if (g === "methode") return [head, h("div", { class: "card" },
    blocTexte("Pourquoi", c.pourquoi, "doc"),
    (c.etapes || []).length ? h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "La méthode"), h("ol", { class: "ul" }, c.etapes.map(s => h("li", null, rt(s))))) : null,
    blocTexte("Exemple", c.exemple), blocTexte("Le piège", c.piege, "warn"),
    c.action ? h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "Ton action cette semaine"), h("p", null, rt(c.action))) : null,
    h("div", null, et.methodes[d.id] ? h("span", { class: "chip c3" }, "Lue le " + dateFr(et.methodes[d.id].date)) : h("button", { class: "btn primary", type: "button", onclick: () => marquerFait("methode", d, {}) }, "Je l'ai lue, je l'applique cette semaine")))];
  if (g === "defi") return [head, detailDefi(d, et.defis[d.id])];
  if (g === "ds") return [head, detailDS(d, et.ds[d.id])];
  if (g === "kholle") return [head, detailKholle(d, et.kholles[d.id])];
  return [head];
}

function detailDefi(d, e) {
  const c = d.contenu || {}, box = h("div", { class: "card" });
  box.append(blocTexte(null, c.enonce, "hook"));
  if (c.visuel) box.append(renderVisuel(c.visuel));
  const zone = h("div", { style: "display:flex;flex-direction:column;gap:10px" }); let n = 0;
  const ind = c.indices || [];
  const bIndice = h("button", { class: "btn small", type: "button", onclick: () => { if (n < ind.length) { zone.append(h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, `Indice ${n + 1}`), h("p", null, rt(ind[n])))); n++; if (n >= ind.length) bIndice.disabled = true; } } }, "Un indice");
  const sol = h("div", { hidden: true }, blocTexte("Solution", c.solution, "ret"), blocTexte("Pour aller plus loin", c.plusLoin),
    h("p", { class: "muted" }, "Sois honnête : comment ça s'est passé ?"),
    h("div", { class: "form-row" }, [["seul", "Réussi seul"], ["indices", "Réussi avec indices"], ["non", "Pas réussi"]].map(([k, l]) => h("button", { class: "btn small" + (k === "seul" ? " primary" : ""), type: "button", onclick: () => marquerFait("defi", d, { statut: k, indices: n }) }, l))));
  box.append(h("p", { class: "muted", style: "font-size:.88rem" }, "Cherche au moins 10 minutes au brouillon avant de prendre un indice. Écris toutes tes pistes, même fausses : en prépa, on note aussi la démarche."),
    h("div", { class: "form-row" }, ind.length ? bIndice : null, h("button", { class: "btn small", type: "button", onclick: () => { sol.hidden = false; } }, "Voir la solution")), zone, sol);
  if (e) box.append(h("span", { class: "chip c3" }, ({ seul: "Réussi seul", indices: "Réussi avec indices", non: "À retenter" })[e.statut] || "Fait"));
  return box;
}

let _chrono = null;
function detailDS(d, e) {
  const c = d.contenu || {}, out = h("div", { style: "display:flex;flex-direction:column;gap:14px" });
  const total = (c.exercices || []).reduce((s, x) => s + (x.questions || []).reduce((t, q) => t + Number(q.pts || 0), 0), 0) + Number(c.ptsRedaction || 0);
  const aff = h("b", { class: "pp-chrono" }, "60:00");
  const tick = () => { const fin = Number(sessionStorage.getItem("ds_fin_" + d.id) || 0); if (!fin) return; const r = Math.max(0, fin - Date.now()); aff.textContent = String(Math.floor(r / 60000)).padStart(2, "0") + ":" + String(Math.floor(r % 60000 / 1000)).padStart(2, "0"); if (r === 0) { aff.textContent = "Temps écoulé : pose ton stylo"; } };
  clearInterval(_chrono); _chrono = setInterval(() => { if (!document.body.contains(aff)) { clearInterval(_chrono); return; } tick(); }, 1000); tick();
  out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, `${c.duree || "1 h"} · ${total} points · sans calculatrice sauf mention`),
    blocTexte("Consignes", c.consignes || "Travaille sur une copie, au propre. Justifie chaque réponse : un résultat sans explication ne rapporte pas de point.", "doc"),
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: () => { sessionStorage.setItem("ds_fin_" + d.id, String(Date.now() + 60 * 60000)); tick(); } }, "Lancer le chrono (1 h)"), aff)));
  (c.exercices || []).forEach((x, i) => out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, `Exercice ${i + 1} · ${(x.questions || []).reduce((t, q) => t + Number(q.pts || 0), 0)} points${x.domaine ? " · " + (DOMAINES[x.domaine] || x.domaine) : ""}`), h("h3", null, x.titre),
    blocTexte(null, x.enonce), x.visuel ? renderVisuel(x.visuel) : null,
    h("ol", { class: "ul" }, (x.questions || []).map(q => h("li", null, rt(q.q), h("small", { class: "muted" }, ` (${q.pts} pt${q.pts > 1 ? "s" : ""})`)))))));
  const coche = new Set(e?.coches || []), score = h("b");
  const items = []; (c.exercices || []).forEach((x, i) => (x.questions || []).forEach((q, j) => items.push({ k: i + "." + j, pts: Number(q.pts || 0), lib: `Ex. ${i + 1}, question ${j + 1}`, corr: q.corrige })));
  if (c.ptsRedaction) items.push({ k: "red", pts: Number(c.ptsRedaction), lib: "Rédaction et présentation", corr: c.critereRedaction || "Phrases complètes, unités, conclusions encadrées, copie propre." });
  const maj = () => score.textContent = `${items.reduce((s, it) => s + (coche.has(it.k) ? it.pts : 0), 0)} / ${total}`;
  const corr = h("div", { class: "card", hidden: !e }, h("h3", null, "Corrigé et barème"), h("p", { class: "muted" }, "Coche une question seulement si ta réponse est juste **et** justifiée."),
    items.map(it => h("div", { class: "blk" }, h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(it.k), onchange: ev => { ev.target.checked ? coche.add(it.k) : coche.delete(it.k); maj(); } }), h("span", null, h("b", null, it.lib), ` (${it.pts} pt${it.pts > 1 ? "s" : ""})`)), it.corr ? String(it.corr).split("\n").map(l => h("p", null, rt(l))) : null)),
    h("div", { class: "form-row" }, h("span", null, "Ta note : ", score), h("button", { class: "btn primary", type: "button", onclick: () => marquerFait("ds", d, { coches: [...coche], score: items.reduce((s, it) => s + (coche.has(it.k) ? it.pts : 0), 0), total }) }, "Enregistrer ma note")));
  maj();
  out.append(h("div", null, h("button", { class: "btn", type: "button", onclick: () => { corr.hidden = false; corr.scrollIntoView({ behavior: "smooth" }); } }, "J'ai fini : voir le corrigé")), corr);
  return out;
}

function detailKholle(d, e) {
  const c = d.contenu || {}, out = h("div", { style: "display:flex;flex-direction:column;gap:14px" });
  out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ce que tu dois préparer"), h("p", { class: "hook" }, rt(c.theme || d.titre)),
    (c.aReviser || []).length ? h("ul", { class: "ul" }, c.aReviser.map(t => h("li", null, rt(t)))) : null,
    h("p", { class: "muted", style: "font-size:.88rem" }, "Le jour de la khôlle : 15 minutes debout au tableau ou face à ton parent. Tu expliques à voix haute, tu écris au tableau ou sur une feuille, tu peux te tromper et te corriger. On note la clarté autant que le résultat.")));
  if (S.role !== "parent") { if (e) out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ta khôlle"), h("p", null, `Note : ${fmt(e.note)} / 20`), e.commentaire ? h("p", null, rt(e.commentaire)) : null)); return out; }
  const grille = c.grille || [], coche = new Set(e?.coches || []), note = h("b"), com = h("textarea", { rows: 3, placeholder: "Un conseil pour la prochaine fois", "aria-label": "Commentaire" }); com.value = e?.commentaire || "";
  const tot = grille.reduce((s, g) => s + Number(g[1] || 0), 0) || 20;
  const calc = () => grille.reduce((s, g, k) => s + (coche.has(k) ? Number(g[1] || 0) : 0), 0) * 20 / tot;
  const maj = () => note.textContent = fmt(calc()) + " / 20";
  out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Pour vous, parent · déroulé"),
    blocTexte("1. Question de cours (5 min)", c.questionCours, "doc"), blocTexte("Réponse attendue", c.reponseCours, "ret"),
    blocTexte("2. Exercice au tableau (10 min)", c.exercice, "doc"), blocTexte("Corrigé", c.corrigeExercice, "ret"),
    (c.relances || []).length ? h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Questions de relance s'il bloque"), h("ul", { class: "ul" }, c.relances.map(t => h("li", null, rt(t))))) : null,
    h("p", { class: "muted", style: "font-size:.88rem" }, "Conseil : laissez-le chercher en silence 1 à 2 minutes avant de relancer. Ne donnez pas la réponse : posez une question qui l'aide à avancer.")));
  out.append(h("div", { class: "card" }, h("h3", null, "Grille de notation"),
    grille.map((g, k) => h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(k), onchange: ev => { ev.target.checked ? coche.add(k) : coche.delete(k); maj(); } }), h("span", null, rt(g[0])), h("span", { class: "num muted" }, g[1] + " pt" + (g[1] > 1 ? "s" : "")))),
    h("label", null, "Commentaire", com),
    h("div", { class: "form-row" }, h("span", null, "Note : ", note), h("button", { class: "btn primary", type: "button", onclick: () => marquerFait("kholle", d, { coches: [...coche], note: Math.round(calc() * 2) / 2, commentaire: com.value.trim() }) }, "Enregistrer la khôlle"))));
  maj();
  return out;
}

/* Cartes du Planning (22/12/2026) : semaine DS = DS d'1 h le dimanche ;
   semaine khôlle = méthode le lundi, défi le mercredi, khôlle avec le parent le dimanche. */
function cartesPrepaSemaine(lundi) {
  if (lundi < lundiDe(PREPA_DEBUT)) return [];
  const et = prepaEtat(), type = semaineType(lundi), out = [];
  const jour = { ds: 6, methode: 0, defi: 2, kholle: 6 }, noms = { ds: "Devoir surveillé (1 h, chrono)", methode: "Méthode", defi: "Défi d'approfondissement", kholle: "Khôlle orale avec ton parent" };
  tachesSemaine(lundi, et).forEach(t => {
    if (!t.doc) return;
    out.push({ id: `prepa_${lundi}_${t.k}`, date: plusJ(lundi, jour[t.k]), type: "prepa", genre: t.k, doc: t.doc.id, titre: "Prépa · " + noms[t.k], sous: t.doc.titre + (type === "ds" ? " · semaine DS" : " · semaine khôlle"), duree: t.min, auto: () => !!(prepaEtat().semaines[lundi] || {})[t.k] });
  });
  return out;
}
