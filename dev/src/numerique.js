/* =====================================================================
   Module « Numérique » (22/12/2026, demandé par David)
   1. Préparation de la certification Pix de 3e (16 compétences du CRCN,
      5 domaines). Le parent recopie les niveaux affichés sur le profil Pix
      de Raphaël ; l'application estime le score et propose la compétence
      de la semaine. Chaque compétence : fiche, mission pratique, quiz, cartes.
   2. « Travailler avec l'IA » : comprendre, quand, comment et pour quel gain,
      sans jamais utiliser d'IA dans l'application (exercices sur des
      exemples écrits à l'avance).
   Contenus : docs coll « revisions », type « numerique », genre pix|ia.
   Suivi : progres <eleve>_numerique {niveaux, majNiveaux, quiz, missions, prod}.
   ===================================================================== */
const PIX_DOMAINES = [
  ["1", "Information et données", [["1.1", "Mener une recherche et une veille d'information"], ["1.2", "Gérer des données"], ["1.3", "Traiter des données"]]],
  ["2", "Communication et collaboration", [["2.1", "Interagir"], ["2.2", "Partager et publier"], ["2.3", "Collaborer"], ["2.4", "S'insérer dans le monde numérique"]]],
  ["3", "Création de contenu", [["3.1", "Développer des documents textuels"], ["3.2", "Développer des documents multimédia"], ["3.3", "Adapter les documents à leur finalité"], ["3.4", "Programmer"]]],
  ["4", "Protection et sécurité", [["4.1", "Sécuriser l'environnement numérique"], ["4.2", "Protéger les données personnelles et la vie privée"], ["4.3", "Protéger la santé, le bien-être et l'environnement"]]],
  ["5", "Environnement numérique", [["5.1", "Résoudre des problèmes techniques"], ["5.2", "Construire un environnement numérique"]]]
];
const PIX_CODES = PIX_DOMAINES.flatMap(d => d[2].map(c => c[0]));
const PIX_PALIERS = [[0, "Pré-novice"], [64, "Novice 1"], [128, "Novice 2"], [256, "Indépendant 1"], [384, "Indépendant 2"], [512, "Avancé 1"], [640, "Avancé 2"], [768, "Expert 1"]];
const PIX_ATTENDU = 256, PIX_OBJECTIF = 512; // attendu en 3e (BO n° 6 du 5/02/2026) ; objectif « très bon niveau »
const PIX_LIEN = "https://app.pix.fr";

function etatNum() { const p = lireProgresLocal("numerique") || {}; return { niveaux: {}, quiz: {}, missions: {}, prod: {}, interros: [], ...p }; }
async function majNum(fn) { const p = JSON.parse(JSON.stringify(etatNum())); fn(p); return saveProgres("numerique", p); }
function docsNum(genre) {
  return S.revs.filter(r => r.eleveId === sid() && r.type === "numerique" && (!genre || r.genre === genre))
    .sort((a, b) => (Number(a.ordre) || 99) - (Number(b.ordre) || 99));
}
function scorePix(niv) { return Math.min(1024, PIX_CODES.reduce((s, c) => s + 8 * (Number(niv[c]) || 0), 0)); }
function palierPix(score) { let l = PIX_PALIERS[0][1]; PIX_PALIERS.forEach(([s, n]) => { if (score >= s) l = n; }); return l; }
function competenceSemaine(et) {
  // la plus faible, en évitant celles dont le quiz est déjà réussi à 80 % ou plus
  const docs = docsNum("pix"), ok = id => { const q = et.quiz[id]; return q && q.score / q.total >= .8; };
  const cand = docs.filter(d => !ok(d.id));
  return (cand.length ? cand : docs).sort((a, b) => (Number(et.niveaux[a.code]) || 0) - (Number(et.niveaux[b.code]) || 0) || (Number(a.ordre) || 0) - (Number(b.ordre) || 0))[0];
}
function barre(v, max, cls) { return h("div", { class: "nm-barre " + (cls || "") }, h("i", { style: `width:${Math.max(2, Math.min(100, 100 * v / max))}%` })); }

function viewNumerique() {
  const et = etatNum();
  if (S.param) { const d = docsNum().find(x => x.id === S.param); if (d) return detailNum(d, et); if (S.param === "niveaux") return saisieNiveaux(et); if (S.param === "memo") return viewMemoPix(); if (S.param === "interro") return viewInterroPix(); }
  const out = [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Certification Pix · intelligence artificielle"), h("h2", null, "Numérique"))),
    h("p", { class: "muted" }, "Un programme de 12 semaines jusqu'à la certification : 2 compétences par semaine (20 minutes chacune) et une leçon sur l'IA, déjà placées dans ton Planning. Le numérique, c'est un outil d'ingénieur : autant le maîtriser vraiment."))];
  // Carte certification
  const score = scorePix(et.niveaux), renseigne = Object.keys(et.niveaux).length > 0;
  out.push(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Certification Pix de 3e · entre mars et juin 2027"),
    h("h3", null, renseigne ? `Score estimé : ${score} pix · ${palierPix(score)}` : "Niveaux pas encore renseignés"),
    barre(score, 1024), h("div", { class: "nm-reperes" }, h("span", null, `Attendu en 3e : ${PIX_ATTENDU} pix (Indépendant 1)`), h("span", null, `Objectif de Raphaël : ${PIX_OBJECTIF} pix (Avancé 1)`)),
    h("p", { class: "muted", style: "font-size:.85rem" }, renseigne ? `Niveaux recopiés depuis le profil Pix le ${dateFr(et.majNiveaux)}. Estimation : 8 pix par niveau et par compétence.` : "Ouvrez le profil Pix de Raphaël (via l'ENT du collège) et recopiez le niveau de chaque compétence."),
    h("div", { class: "form-row" }, S.role === "parent" ? h("button", { class: "btn small primary", type: "button", onclick: () => go("numerique", "niveaux") }, "Mettre à jour les niveaux") : null,
      h("a", { class: "btn small", href: PIX_LIEN, target: "_blank", rel: "noopener" }, "Ouvrir Pix"))));
  out.push(carteProgrammePix(et));
  const sem = competenceSemaine(et);
  if (sem) out.push(h("button", { class: "card pp-carte nm-semaine", type: "button", onclick: () => go("numerique", sem.id) }, h("span", { class: "eyebrow" }, "En plus, si tu as du temps : ta compétence la plus fragile"), h("b", null, `${sem.code} · ${sem.titre}`), h("span", { class: "muted", style: "font-size:.88rem" }, "Lis la fiche, fais la mission sur ordinateur, réussis le quiz, puis travaille cette compétence sur Pix.")));
  // Compétences par domaine
  const pix = docsNum("pix");
  PIX_DOMAINES.forEach(([n, nom, comps]) => out.push(h("section", null, h("h2", null, `${n}. ${nom}`), h("div", { class: "grid g2" }, comps.map(([code, titre]) => {
    const d = pix.find(x => x.code === code), q = d && et.quiz[d.id], niv = Number(et.niveaux[code]) || 0;
    return h("button", { class: "card pp-carte", type: "button", disabled: !d, onclick: () => d && go("numerique", d.id) }, h("span", { class: "eyebrow" }, `${code} · niveau ${niv} / 8`), h("b", null, titre), barre(niv, 8, niv >= 4 ? "ok" : ""),
      q ? h("span", { class: "chip " + (q.score / q.total >= .8 ? "c3" : "c1") }, `Quiz : ${q.score} / ${q.total}`) : d ? null : h("span", { class: "muted", style: "font-size:.82rem" }, "Fiche à venir"));
  })))));
  // Cours IA
  const ia = docsNum("ia");
  if (ia.length) out.push(h("section", null, h("h2", null, "Travailler avec l'IA"),
    h("p", { class: "muted" }, "Comprendre comment marchent les IA génératives, quand elles font gagner du temps, quand elles font perdre des apprentissages, et comment s'en servir proprement. Les exercices se font sur des exemples préparés : on n'utilise pas d'IA ici."),
    h("div", { class: "grid g2" }, ia.map(d => { const q = et.quiz[d.id]; return h("button", { class: "card pp-carte", type: "button", onclick: () => go("numerique", d.id) }, h("span", { class: "eyebrow" }, `Leçon ${d.ordre}${d.duree ? " · " + d.duree : ""}`), h("b", null, d.titre), d.resume ? h("span", { class: "muted", style: "font-size:.88rem" }, d.resume) : null, q ? h("span", { class: "chip " + (q.score / q.total >= .8 ? "c3" : "c1") }, `Exercices : ${q.score} / ${q.total}`) : null); }))));
  return out;
}

function saisieNiveaux(et) {
  const champs = {};
  const out = [h("section", null, h("button", { class: "link", type: "button", onclick: () => go("numerique") }, "← Numérique"), h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Espace parent"), h("h2", null, "Niveaux Pix de Raphaël"))),
    h("p", { class: "muted" }, "Sur Pix, onglet « Compétences » : chaque compétence affiche un niveau de 0 à 8. Recopiez-les ici."))];
  const card = h("div", { class: "card" });
  PIX_DOMAINES.forEach(([n, nom, comps]) => { card.append(h("h3", null, `${n}. ${nom}`)); comps.forEach(([code, titre]) => {
    const s = h("select", { "aria-label": titre }, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(v => h("option", { value: v }, String(v)))); s.value = String(Number(et.niveaux[code]) || 0); champs[code] = s;
    card.append(h("label", { class: "nm-ligne" }, h("span", null, `${code} · ${titre}`), s)); }); });
  const msg = h("span", { class: "muted save" });
  card.append(h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    const ok = await majNum(p => { PIX_CODES.forEach(c => p.niveaux[c] = Number(champs[c].value)); p.majNiveaux = new Date().toISOString(); });
    msg.textContent = ok ? "Enregistré." : "Gardé sur cet appareil."; setTimeout(() => go("numerique"), 600);
  } }, "Enregistrer"), msg));
  out.push(card);
  return out;
}

function detailNum(d, et) {
  const c = d.contenu || {}, out = [];
  out.push(h("section", null, h("button", { class: "link", type: "button", onclick: () => go("numerique") }, "← Numérique"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, d.genre === "pix" ? `Compétence Pix ${d.code} · ${d.domaine || ""}` : `Travailler avec l'IA · leçon ${d.ordre}`), h("h2", null, d.titre)))));
  const art = h("div", { class: "card culture-art" });
  if (d.genre === "pix") art.append(h("p", { class: "muted", style: "font-size:.88rem" }, `Ton niveau actuel : ${Number(et.niveaux[d.code]) || 0} / 8 · visé : ${c.niveauVise || 4} / 8`));
  if (c.accroche) art.append(h("p", { class: "hook" }, rt(c.accroche)));
  (c.sections || []).forEach(s => art.append(h("h3", null, s.titre), ...String(s.texte || "").split("\n").map(l => h("p", null, rt(l)))));
  if ((c.points || []).length) art.append(h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "À savoir faire"), h("ul", { class: "ul" }, c.points.map(t => h("li", null, rt(t))))));
  if ((c.pieges || []).length) art.append(h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Pièges fréquents"), h("ul", { class: "ul" }, c.pieges.map(t => h("li", null, rt(t))))));
  out.push(art);
  if (c.mission) {
    const fait = et.missions[d.id];
    out.push(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Mission pratique" + (c.mission.duree ? " · " + c.mission.duree : "")), h("h3", null, c.mission.titre),
      h("ol", { class: "ul" }, (c.mission.etapes || []).map(t => h("li", null, rt(t)))),
      fait ? h("span", { class: "chip c3" }, `Faite le ${dateFr(fait)}`) : h("button", { class: "btn small primary", type: "button", onclick: async () => { await majNum(p => p.missions[d.id] = new Date().toISOString()); render(); } }, "Mission terminée")));
  }
  if ((c.quiz || []).length) out.push(quizNum(d, et));
  if (c.production) out.push(productionNum(d, et));
  if ((c.cartes || []).length) out.push(h("p", { class: "muted", style: "font-size:.85rem" }, `${c.cartes.length} cartes de cette ${d.genre === "pix" ? "fiche" : "leçon"} rejoignent tes cartes du jour (onglet Culture) dès que le quiz est fait.`));
  return out;
}

function quizNum(d, et) {
  const qs = d.contenu.quiz, rep = {}, prec = et.quiz[d.id];
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Quiz" + (prec ? ` · dernier score ${prec.score} / ${prec.total}` : "")), h("h3", null, "Vérifie que tu as compris"));
  const blocs = qs.map((q, i) => {
    const fb = h("div", { class: "nm-fb", hidden: true });
    // ordre des choix mélangé à chaque affichage (la bonne réponse ne reste pas à la même place)
    const ordre = q.choix.map((_, k) => k); for (let j = ordre.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [ordre[j], ordre[r]] = [ordre[r], ordre[j]]; }
    const opts = ordre.map(k => h("label", { class: "crit" }, h("input", { type: "radio", name: `q${d.id}${i}`, onchange: () => rep[i] = k }), h("span", null, rt(q.choix[k]))));
    return { el: h("div", { class: "nm-q" }, h("p", null, h("b", null, `${i + 1}. `), rt(q.q)), ...opts, fb), fb, q };
  });
  blocs.forEach(b => box.append(b.el));
  const msg = h("span", { class: "muted save" });
  box.append(h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    if (Object.keys(rep).length < qs.length) { msg.textContent = "Réponds à toutes les questions."; return; }
    let score = 0; const erreurs = [];
    blocs.forEach((b, i) => { const ok = rep[i] === b.q.bonne; if (ok) score++; else erreurs.push(i);
      b.fb.hidden = false; b.fb.className = "nm-fb " + (ok ? "ok" : "ko"); b.fb.replaceChildren(h("b", null, ok ? "Juste. " : `Non : la bonne réponse est « ${b.q.choix[b.q.bonne]} ». `), rt(b.q.expl || "")); });
    await majNum(p => p.quiz[d.id] = { score, total: qs.length, erreurs, date: new Date().toISOString(), essais: ((p.quiz[d.id] || {}).essais || 0) + 1 });
    msg.textContent = `${score} / ${qs.length}` + (score / qs.length >= .8 ? " : bravo, c'est acquis." : " : relis les explications et recommence dans quelques jours.");
  } }, "Valider mes réponses"), msg));
  return box;
}

function productionNum(d, et) {
  const p = d.contenu.production, sv = et.prod[d.id] || {};
  const ta = h("textarea", { rows: 6, placeholder: "Phrases complètes, au brouillon d'abord si tu veux.", "aria-label": "Ta réponse" }); ta.value = sv.texte || "";
  const msg = h("span", { class: "muted save" });
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, "À toi d'écrire"), h("p", { class: "hook" }, rt(p.consigne)), p.aide ? h("p", { class: "muted", style: "font-size:.88rem" }, rt(p.aide)) : null, ta,
    (p.criteres || []).length ? h("ul", { class: "ul", style: "font-size:.88rem" }, p.criteres.map(t => h("li", null, rt(t)))) : null,
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
      if (ta.value.trim().split(/\s+/).length < 20) { msg.textContent = "Écris au moins 20 mots."; return; }
      const ok = await majNum(q => q.prod[d.id] = { texte: ta.value.trim(), date: new Date().toISOString() });
      msg.textContent = ok ? "Enregistré : ton parent pourra le lire." : "Gardé sur cet appareil.";
    } }, "Enregistrer"), msg));
}

// Cartes des fiches Pix et leçons IA : ajoutées aux cartes du jour une fois le quiz fait
function cartesNumerique() {
  const et = etatNum(), out = [];
  docsNum().filter(d => et.quiz[d.id]).forEach(d => (d.contenu?.cartes || []).forEach((c, i) => out.push({ id: "nu:" + d.id + ":" + i, q: c.q, r: c.r, mat: "Numérique", src: d.titre, art: d.id })));
  return out;
}

/* ---------- Programme de révision Pix (22/12/2026) ----------
   12 semaines jusqu'à l'ouverture de la certification (15/03/2027), puis entretien.
   Chaque semaine : 1 à 3 compétences (mardi, jeudi, + mercredi pendant les vacances)
   et une leçon IA (vendredi). Les cartes apparaissent dans le Planning. */
const PROGRAMME_PIX = [
  ["2026-12-21", ["1.1", "1.2"], 1, "Information et données"],
  ["2026-12-28", ["1.3", "2.1"], 2, "Tableur et communication"],
  ["2027-01-04", ["2.2", "2.3"], 3, "Publier et collaborer"],
  ["2027-01-11", ["2.4", "3.1"], 4, "Identité numérique et traitement de texte"],
  ["2027-01-18", ["3.2", "3.3"], 5, "Multimédia et formats"],
  ["2027-01-25", ["3.4"], 6, "Programmer"],
  ["2027-02-01", ["4.1", "4.2"], null, "Sécurité et données personnelles"],
  ["2027-02-08", ["4.3", "5.1", "5.2"], null, "Santé, dépannage, environnement numérique"],
  ["2027-02-15", ["faibles"], null, "Révision ciblée : tes 3 compétences les plus faibles"],
  ["2027-02-22", ["faibles"], null, "Révision ciblée et parcours d'entraînement sur Pix"],
  ["2027-03-01", ["mixte"], null, "Entraînement : interros Pix mélangées"],
  ["2027-03-08", ["bilan"], null, "Bilan final avant la certification"]
];
const PIX_CERTIF_DEBUT = "2027-03-15", PIX_CERTIF_FIN = "2027-06-11";
function docPix(code) { return docsNum("pix").find(d => d.code === code); }
function docIA(n) { return docsNum("ia").find(d => Number(d.ordre) === n); }
function quizFaitDepuis(id, depuis) { const q = etatNum().quiz[id]; return !!(q && q.date && q.date.slice(0, 10) >= depuis); }
function pixFaibles(n = 3) { const et = etatNum(); return docsNum("pix").map(d => ({ d, v: (Number(et.niveaux[d.code]) || 0) * 10 + (et.quiz[d.id] ? 10 * et.quiz[d.id].score / et.quiz[d.id].total : 0) })).sort((a, b) => a.v - b.v).slice(0, n).map(x => x.d); }

// Cartes du Planning pour la semaine qui commence le lundi donné
function cartesPixSemaine(lundi) {
  const out = [], sem = PROGRAMME_PIX.find(s => s[0] === lundi), et = etatNum(), fin = plusJ(lundi, 7);
  const jours = [plusJ(lundi, 1), plusJ(lundi, 3), plusJ(lundi, 2)]; // mardi, jeudi, mercredi
  if (sem) {
    const [_, codes, ia, theme] = sem;
    if (codes[0] === "faibles") pixFaibles(3).forEach((d, i) => out.push({ id: `pix_${lundi}_${d.code}`, date: jours[i], type: "pix", doc: d.id, titre: `Pix ${d.code} : ${d.titre}`, sous: "Révision ciblée : relis la fiche, refais le quiz, puis entraîne-toi sur Pix.", duree: 20, auto: () => quizFaitDepuis(d.id, lundi) }));
    else if (codes[0] === "mixte") [plusJ(lundi, 1), plusJ(lundi, 3), plusJ(lundi, 5)].forEach((d, i) => out.push({ id: `pix_${lundi}_mixte${i}`, date: d, type: "pix-interro", titre: "Interro Pix mélangée", sous: "10 questions tirées des 16 compétences.", duree: 10, auto: () => (et.interros || []).some(x => x.date && x.date.slice(0, 10) === d) }));
    else if (codes[0] === "bilan") {
      out.push({ id: `pix_${lundi}_memo`, date: plusJ(lundi, 1), type: "pix-memo", titre: "Relire la fiche mémo Pix", sous: "Les points clés des 16 compétences sur une page.", duree: 15 });
      out.push({ id: `pix_${lundi}_bilan`, date: plusJ(lundi, 3), type: "pix-interro", titre: "Interro Pix bilan (20 questions)", n: 20, duree: 20, auto: () => (et.interros || []).some(x => x.date && x.date.slice(0, 10) >= lundi && x.total >= 20) });
    } else codes.forEach((code, i) => { const d = docPix(code); if (d) out.push({ id: `pix_${lundi}_${code}`, date: jours[i], type: "pix", doc: d.id, titre: `Pix ${code} : ${d.titre}`, sous: `Programme Pix · ${theme}. Fiche, quiz, puis la mission pratique.`, duree: 20, auto: () => quizFaitDepuis(d.id, lundi) }); });
    if (ia) { const d = docIA(ia); const jf = plusJ(lundi, 4), jour = ["2026-12-25", "2027-01-01"].includes(jf) ? plusJ(jf, 1) : jf; if (d) out.push({ id: `ia_${lundi}`, date: jour, type: "ia", doc: d.id, titre: `Travailler avec l'IA : ${d.titre}`, duree: Number(String(d.duree || "20").replace(/\D/g, "")) || 20, auto: () => quizFaitDepuis(d.id, lundi) }); }
  } else if (lundi > PROGRAMME_PIX[PROGRAMME_PIX.length - 1][0] && lundi <= PIX_CERTIF_FIN && !(et.dateCertif && et.dateCertif < lundi)) {
    out.push({ id: `pix_${lundi}_entretien`, date: plusJ(lundi, 2), type: "pix-interro", titre: "Entretien Pix : interro mélangée", sous: "10 minutes pour garder le niveau jusqu'à la certification.", duree: 10, auto: () => (et.interros || []).some(x => x.date && x.date.slice(0, 10) >= lundi) });
  }
  // Date de certification connue : J-7 fiche mémo, J-2 interro bilan, J-1 relire
  if (et.dateCertif) [[-7, "pix-memo", "Relire la fiche mémo Pix", 15], [-2, "pix-interro", "Interro Pix bilan (20 questions)", 20], [-1, "pix-memo", "Dernier tour : fiche mémo", 10]].forEach(([dj, type, titre, duree]) => {
    const d = plusJ(et.dateCertif, dj); if (d >= lundi && d < fin) out.push({ id: `pixc_${dj}`, date: d, type, titre, sous: "Certification Pix le " + jourCourt(et.dateCertif), duree, n: type === "pix-interro" ? 20 : undefined });
  });
  if (et.dateCertif && et.dateCertif >= lundi && et.dateCertif < fin) out.push({ id: "pixc_jour", date: et.dateCertif, type: "ctl-jour", titre: "Certification Pix", sous: "Environ 1 h 45. Lis chaque consigne jusqu'au bout.", duree: 0 });
  return out;
}

function carteProgrammePix(et) {
  const lundiAuj = lundiDe(aujourdhui());
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Mon programme Pix · 12 semaines"), h("h3", null, "Jusqu'à la certification"),
    h("p", { class: "muted", style: "font-size:.88rem" }, "Chaque semaine, les compétences du programme apparaissent dans ton Planning (mardi et jeudi, plus le mercredi en vacances) avec une leçon IA le vendredi. Une carte se coche toute seule quand le quiz est fait."));
  const ul = h("div", { class: "pp-prog" });
  PROGRAMME_PIX.forEach(([l, codes, ia, theme]) => {
    const fait = codes[0].length === 3 ? codes.every(c => { const d = docPix(c); return d && et.quiz[d.id]; }) : l < lundiAuj;
    ul.append(h("div", { class: "pp-sem" + (l === lundiAuj ? " now" : "") + (fait ? " ok" : "") }, h("span", { class: "muted" }, "Sem. du " + deIso(l).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })),
      h("b", null, codes[0].length === 3 ? codes.join(" · ") : theme.split(" :")[0]), h("span", { class: "muted", style: "font-size:.8rem" }, codes[0].length === 3 ? theme + (ia ? " · IA " + ia : "") : (theme.split(" : ")[1] || ""))));
  });
  box.append(ul);
  // date de la certification (fixée par le collège)
  const inp = h("input", { type: "date", min: PIX_CERTIF_DEBUT, max: PIX_CERTIF_FIN, "aria-label": "Date de la certification Pix" }); inp.value = et.dateCertif || "";
  const msg = h("span", { class: "muted save" });
  box.append(h("div", { class: "form-row", style: "margin-top:10px" }, h("label", { class: "muted", style: "font-size:.88rem" }, "Date de la certification (donnée par le collège) : "), inp,
    h("button", { class: "btn small", type: "button", onclick: async () => { const ok = await majNum(p => p.dateCertif = inp.value || null); msg.textContent = ok ? "Enregistré : le Planning ajoute J-7, J-2 et J-1." : "Gardé sur cet appareil."; } }, "Enregistrer"), msg),
    h("div", { class: "form-row" }, h("button", { class: "btn small primary", type: "button", onclick: () => go("numerique", "memo") }, "Fiche mémo Pix"), h("button", { class: "btn small", type: "button", onclick: () => go("numerique", "interro") }, "Interro Pix mélangée")));
  return box;
}

// Fiche mémo : l'essentiel des 16 compétences sur une page (imprimable)
function viewMemoPix() {
  const out = [h("section", null, h("button", { class: "link", type: "button", onclick: () => go("numerique") }, "← Numérique"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Fiche de révision"), h("h2", null, "Fiche mémo Pix")), h("button", { class: "btn small", type: "button", onclick: () => window.print() }, "Imprimer")),
    h("p", { class: "muted" }, "Les points clés et les définitions des 16 compétences. À relire avant chaque interro et la veille de la certification."))];
  PIX_DOMAINES.forEach(([n, nom, comps]) => {
    const card = h("div", { class: "card memo-pix" }, h("h3", null, `${n}. ${nom}`));
    comps.forEach(([code, titre]) => { const d = docPix(code); if (!d) return; const c = d.contenu || {};
      card.append(h("h4", null, `${code} · ${titre}`), h("ul", { class: "ul" }, (c.cartes || []).map(x => h("li", null, h("b", null, x.q + " "), rt(x.r)))),
        (c.pieges || []).length ? h("p", { class: "muted", style: "font-size:.85rem" }, "À éviter : " + c.pieges.join(" · ")) : null); });
    out.push(card);
  });
  const ia = docsNum("ia");
  if (ia.length) out.push(h("div", { class: "card memo-pix" }, h("h3", null, "Travailler avec l'IA"), h("ul", { class: "ul" }, ia.flatMap(d => (d.contenu?.cartes || []).map(x => h("li", null, h("b", null, x.q + " "), rt(x.r)))))));
  return out;
}

// Interro Pix mélangée : questions tirées au hasard, en priorité les compétences faibles et les questions ratées
function viewInterroPix() {
  const et = etatNum(), n = Number(S.interroPixN) || 10, docs = docsNum("pix");
  if (!S.interroPix) {
    const pool = [];
    docs.forEach(d => (d.contenu?.quiz || []).forEach((q, i) => { const qz = et.quiz[d.id]; const poids = 1 + (8 - (Number(et.niveaux[d.code]) || 0)) / 4 + (qz && (qz.erreurs || []).includes(i) ? 3 : 0) + (qz ? 0 : 1); pool.push({ d, q, i, w: poids * Math.random() }); }));
    S.interroPix = pool.sort((a, b) => b.w - a.w).slice(0, n);
  }
  const tirage = S.interroPix, rep = {};
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, `${tirage.length} questions · toutes compétences`), h("h3", null, "Interro Pix mélangée"));
  const blocs = tirage.map((t, i) => {
    const fb = h("div", { class: "nm-fb", hidden: true });
    const ordre = t.q.choix.map((_, k) => k).sort(() => Math.random() - .5);
    return { el: h("div", { class: "nm-q" }, h("span", { class: "muted", style: "font-size:.8rem" }, `Pix ${t.d.code}`), h("p", null, h("b", null, `${i + 1}. `), rt(t.q.q)),
      ...ordre.map(k => h("label", { class: "crit" }, h("input", { type: "radio", name: "ip" + i, onchange: () => rep[i] = k }), h("span", null, rt(t.q.choix[k])))), fb), fb, t };
  });
  blocs.forEach(b => box.append(b.el));
  const msg = h("span", { class: "muted save" });
  box.append(h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    if (Object.keys(rep).length < tirage.length) { msg.textContent = "Réponds à toutes les questions."; return; }
    let score = 0;
    blocs.forEach((b, i) => { const ok = rep[i] === b.t.q.bonne; if (ok) score++; b.fb.hidden = false; b.fb.className = "nm-fb " + (ok ? "ok" : "ko"); b.fb.replaceChildren(h("b", null, ok ? "Juste. " : `Non : « ${b.t.q.choix[b.t.q.bonne]} ». `), rt(b.t.q.expl || "")); });
    await majNum(p => { p.interros = p.interros || []; p.interros.push({ date: new Date().toISOString(), score, total: tirage.length, rates: blocs.filter((b, i) => rep[i] !== b.t.q.bonne).map(b => b.t.d.code + ":" + b.t.i) });
      blocs.forEach((b, i) => { if (rep[i] !== b.t.q.bonne) { const q = p.quiz[b.t.d.id]; if (q) { q.erreurs = [...new Set([...(q.erreurs || []), b.t.i])]; } } }); });
    msg.textContent = `${score} / ${tirage.length}`;
  } }, "Valider"), h("button", { class: "btn small", type: "button", onclick: () => { S.interroPix = null; render(); } }, "Nouvelle interro"), msg));
  return [h("section", null, h("button", { class: "link", type: "button", onclick: () => { S.interroPix = null; go("numerique"); } }, "← Numérique"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Entraînement"), h("h2", null, "Interro Pix"))),
    h("div", { class: "form-row" }, [10, 20].map(k => h("button", { class: "btn small" + (k === n ? " primary" : ""), type: "button", onclick: () => { S.interroPixN = k; S.interroPix = null; render(); } }, k + " questions")))), box];
}
