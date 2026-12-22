/* =====================================================================
   Module « Culture » (22/12/2026, demandé par David)
   1. Articles de culture générale reliés aux chapitres du programme
      (docs coll « revisions », type « culture »), chacun avec des cartes
      à mémoriser et une production écrite (méthode de Feynman, liens entre
      cours, avis argumenté).
   2. « Cartes du jour » : répétition espacée (boîtes de Leitner) qui mêle
      les cartes des articles et le vocabulaire des fiches du programme.
   Fondements : se tester et espacer (Dunlosky et al., 2013), mélanger les
   matières (pratique entrelacée), s'expliquer à soi-même (élaboration),
   évaluer sa confiance (métacognition, EEF). Aucune IA dans l'application.
   ===================================================================== */
const BOITES = [1, 2, 4, 8, 16, 32]; // jours avant la prochaine révision, boîte 1 à 6
const NOUVELLES_PAR_JOUR = 8, MAX_SEANCE = 20;

function articlesCulture() {
  return S.revs.filter(r => r.eleveId === sid() && r.type === "culture")
    .sort((a, b) => String(a.matiere).localeCompare(String(b.matiere)) || (Number(a.ordre) || 99) - (Number(b.ordre) || 99));
}
function toutesCartes() {
  const out = [];
  articlesCulture().forEach(a => (a.contenu?.cartes || []).forEach((c, i) => out.push({ id: "cu:" + a.id + ":" + i, q: c.q, r: c.r, mat: a.matiere, src: a.titre, art: a.id })));
  S.revs.filter(r => r.eleveId === sid() && r.type === "chapitre").forEach(f => (f.contenu?.vocabulaire || []).forEach((v, i) => {
    if (v?.mot && v?.def) out.push({ id: "vo:" + f.id + ":" + i, q: `Que signifie « ${v.mot} » ?`, r: v.def, mat: f.matiere, src: f.titre });
  }));
  return out;
}
function etatCartes() { const p = lireProgresLocal("cartes") || {}; return { c: {}, jours: {}, ...p }; }
async function majCartes(fn) { const p = JSON.parse(JSON.stringify(etatCartes())); fn(p); await saveProgres("cartes", p); }
function cartesDuJour() {
  const et = etatCartes(), auj = aujourdhui(), toutes = toutesCartes();
  const dues = toutes.filter(c => et.c[c.id] && et.c[c.id].due <= auj).sort((a, b) => et.c[a.id].box - et.c[b.id].box);
  const dejaNouv = (et.jours[auj]?.nouv || 0);
  // nouvelles cartes : d'abord celles des articles lus, puis le vocabulaire, en alternant les matières
  const lus = new Set(Object.keys(lireProgresLocal("culture")?.lus || {}));
  const neuves = toutes.filter(c => !et.c[c.id]).sort((a, b) => (lus.has(b.art) ? 1 : 0) - (lus.has(a.art) ? 1 : 0));
  const parMat = {}; neuves.forEach(c => (parMat[c.mat] ||= []).push(c));
  const melange = []; let reste = true; while (reste) { reste = false; for (const m in parMat) { const c = parMat[m].shift(); if (c) { melange.push(c); reste = true; } } }
  const nouv = melange.slice(0, Math.max(0, NOUVELLES_PAR_JOUR - dejaNouv));
  const seance = [...dues, ...nouv].slice(0, MAX_SEANCE);
  for (let i = seance.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [seance[i], seance[j]] = [seance[j], seance[i]]; }
  return { seance, nDues: dues.length, total: toutes.length, connues: toutes.filter(c => (et.c[c.id]?.box || 0) >= 4).length };
}
async function noterCarte(carte, note) {
  const auj = aujourdhui();
  await majCartes(p => {
    const e = p.c[carte.id] || { box: 0, vues: 0, nouv: true };
    const etaitNeuve = !p.c[carte.id];
    let box = note === "su" ? Math.min(6, (e.box || 0) + 1) : note === "presque" ? Math.max(1, e.box || 1) : 1;
    p.c[carte.id] = { box, due: plusJ(auj, BOITES[box - 1]), vues: (e.vues || 0) + 1, derniere: note };
    const j = p.jours[auj] || { vues: 0, su: 0, nouv: 0 };
    j.vues++; if (note === "su") j.su++; if (etaitNeuve) j.nouv++;
    p.jours[auj] = j;
  });
}
function serieJours() {
  const et = etatCartes(); let d = aujourdhui(), n = 0;
  if (!et.jours[d]) d = plusJ(d, -1);
  while (et.jours[d]) { n++; d = plusJ(d, -1); }
  return n;
}

function carteSeance() {
  const { seance, nDues, total, connues } = cartesDuJour();
  const box = h("div", { class: "card cartes" }, h("span", { class: "eyebrow" }, "10 minutes par jour · répétition espacée"), h("h3", null, "Mes cartes du jour"));
  const serie = serieJours();
  box.append(h("p", { class: "muted", style: "font-size:.88rem" }, `${seance.length} carte${seance.length > 1 ? "s" : ""} aujourd'hui · ${connues} / ${total} bien installées en mémoire · ${serie} jour${serie > 1 ? "s" : ""} d'affilée`));
  if (!seance.length) { box.append(h("p", null, "Rien à revoir aujourd'hui : reviens demain. Lis un article pour ajouter de nouvelles cartes.")); return box; }
  let i = 0, bons = 0, pari = null;
  const zone = h("div", { class: "cz" });
  const debut = () => zone.replaceChildren(
    h("p", null, "Avant de commencer : sur ces ", h("b", null, String(seance.length)), " cartes, combien penses-tu en savoir ?"),
    h("div", { class: "form-row" }, ["Presque toutes", "La moitié", "Peu"].map((l, k) => h("button", { class: "btn small", type: "button", onclick: () => { pari = k; montre(); } }, l))),
    h("p", { class: "muted", style: "font-size:.82rem" }, "Prévoir son score, puis comparer, entraîne à savoir ce qu'on sait vraiment."));
  const montre = () => {
    if (i >= seance.length) {
      const taux = bons / seance.length, reel = taux >= .8 ? 0 : taux >= .4 ? 1 : 2;
      zone.replaceChildren(h("p", null, h("b", null, `${bons} / ${seance.length}`), " cartes sues du premier coup."),
        h("p", { class: "muted" }, pari === reel ? "Ta prévision était juste : tu te connais bien." : pari < reel ? "Tu pensais en savoir plus : les cartes ratées reviennent dès demain." : "Tu en savais plus que tu ne pensais : fais-toi confiance."),
        h("button", { class: "btn small", type: "button", onclick: () => render() }, "Terminer"));
      return;
    }
    const c = seance[i], rep = h("div", { class: "cz-rep", hidden: true }, h("p", null, rt(c.r)),
      h("p", { class: "muted", style: "font-size:.82rem" }, "Sois honnête : c'est ce qui règle la date de la prochaine révision."),
      h("div", { class: "form-row" }, [["non", "Je ne savais pas"], ["presque", "Presque"], ["su", "Je savais"]].map(([k, l]) => h("button", { class: "btn small" + (k === "su" ? " primary" : ""), type: "button", onclick: async () => { if (k === "su") bons++; await noterCarte(c, k); i++; montre(); } }, l))));
    zone.replaceChildren(h("span", { class: "eyebrow" }, `${i + 1} / ${seance.length} · ${c.mat}`), h("p", { class: "cz-q" }, rt(c.q)),
      h("p", { class: "muted", style: "font-size:.82rem" }, "Réponds à voix haute ou sur un brouillon avant de retourner la carte."),
      h("button", { class: "btn", type: "button", onclick: e => { e.target.remove(); rep.hidden = false; } }, "Retourner la carte"), rep);
  };
  debut(); box.append(zone);
  return box;
}

function etatCulture() { const p = lireProgresLocal("culture") || {}; return { lus: {}, prod: {}, ...p }; }
function viewCulture() {
  const et = etatCulture();
  if (S.param) { const a = articlesCulture().find(x => x.id === S.param); if (a) return detailCulture(a, et); }
  const arts = articlesCulture();
  const out = [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Culture générale · méthode de mémorisation"), h("h2", null, "Culture"))),
    h("p", { class: "muted" }, "Chaque jour, 10 minutes de cartes. Chaque semaine, un article lié à tes cours, puis une courte production écrite. La culture générale, c'est ce qui fait la différence dans une copie, à l'oral et plus tard aux concours."))];
  out.push(carteSeance());
  const mats = [...new Set(arts.map(a => a.matiere))];
  mats.forEach(m => out.push(h("section", null, h("h2", null, m), h("div", { class: "grid g2" }, arts.filter(a => a.matiere === m).map(a => h("button", { class: "card pp-carte", type: "button", onclick: () => go("culture", a.id) },
    h("span", { class: "eyebrow" }, [a.chapitre ? (a.chapitre.split(":")[1] + " · ") : "", a.theme || ""].join("")), h("b", null, a.titre), a.resume ? h("span", { class: "muted", style: "font-size:.88rem" }, a.resume) : null,
    et.prod[a.id] ? h("span", { class: "chip c3" }, "Lu et rédigé") : et.lus[a.id] ? h("span", { class: "chip c2" }, "Lu") : null))))));
  if (!arts.length) out.push(h("p", { class: "muted" }, "Les premiers articles arrivent bientôt."));
  return out;
}
function detailCulture(a, et) {
  const c = a.contenu || {}, out = [];
  const ch = a.chapitre && typeof CHAPITRES !== "undefined" ? (CHAPITRES[a.matiere] || []).find(([id]) => a.matiere + ":" + id === a.chapitre) : null;
  out.push(h("section", null, h("button", { class: "link", type: "button", onclick: () => go("culture") }, "← Culture"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, [a.matiere, ch ? `${ch[0]} · ${ch[1]}` : null].filter(Boolean).join(" · ")), h("h2", null, a.titre)))));
  const art = h("div", { class: "card culture-art" });
  if (c.accroche) art.append(h("p", { class: "hook" }, rt(c.accroche)));
  (c.sections || []).forEach(s => art.append(h("h3", null, s.titre), ...String(s.texte || "").split("\n").map(l => h("p", null, rt(l)))));
  if ((c.saviezVous || []).length) art.append(h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Le savais-tu ?"), h("ul", { class: "ul" }, c.saviezVous.map(t => h("li", null, rt(t))))));
  if (c.lienCours) art.append(h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "Le lien avec ton cours"), h("p", null, rt(c.lienCours)), ch ? h("button", { class: "link", type: "button", onclick: () => { S.matiere = a.matiere; S.revMode = "prog"; go("reviser", a.chapitre); } }, "Ouvrir la fiche du chapitre") : null));
  if ((c.aVoir || []).length) art.append(h("div", { class: "blk" }, h("span", { class: "eyebrow" }, "Pour aller plus loin (livres, films, lieux)"), h("ul", { class: "ul" }, c.aVoir.map(t => h("li", null, rt(t))))));
  if (!et.lus[a.id]) art.append(h("button", { class: "btn primary", type: "button", onclick: async () => { const p = etatCulture(); p.lus[a.id] = new Date().toISOString(); await saveProgres("culture", p); render(); } }, "J'ai lu : ajouter ses cartes à mes révisions"));
  else art.append(h("span", { class: "chip c3" }, `Lu le ${dateFr(et.lus[a.id])} · ${(c.cartes || []).length} cartes dans tes révisions`));
  out.push(art);
  if (c.production) out.push(productionCulture(a, et));
  return out;
}
const TYPES_PROD = { feynman: "Explique simplement (méthode de Feynman)", liens: "Relie à tes autres cours", avis: "Donne ton avis argumenté", resume: "Résume l'essentiel" };
function productionCulture(a, et) {
  const p = a.contenu.production, sv = et.prod[a.id] || {};
  const ta = h("textarea", { rows: 7, placeholder: "Écris ici, au brouillon d'abord si tu veux. Phrases complètes.", "aria-label": "Ta production" }); ta.value = sv.texte || "";
  const coche = new Set(sv.coches || []), crit = p.criteres || ["J'ai écrit des phrases complètes.", "J'ai réutilisé au moins 3 mots de l'article.", "J'ai relu mon orthographe (accords, conjugaison)."];
  const msg = h("span", { class: "muted save" });
  const nb = h("span", { class: "muted", style: "font-size:.82rem" }); const compte = () => nb.textContent = ta.value.trim() ? ta.value.trim().split(/\s+/).length + " mots" : "";
  ta.addEventListener("input", compte); compte();
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ta production · " + (TYPES_PROD[p.type] || "Écrire")), h("p", { class: "hook" }, rt(p.consigne)),
    p.aide ? h("p", { class: "muted", style: "font-size:.88rem" }, rt(p.aide)) : null, ta, nb,
    h("b", { style: "font-size:.9rem" }, "Avant d'enregistrer, vérifie :"),
    crit.map((t, k) => h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(k), onchange: e => e.target.checked ? coche.add(k) : coche.delete(k) }), h("span", null, rt(t)))),
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
      if (ta.value.trim().split(/\s+/).length < 20) { msg.textContent = "Écris au moins 20 mots."; return; }
      const q = etatCulture(); q.prod[a.id] = { texte: ta.value.trim(), coches: [...coche], date: new Date().toISOString() }; q.lus[a.id] ||= new Date().toISOString();
      msg.textContent = (await saveProgres("culture", q)) ? "Enregistré : ton parent pourra le lire." : "Gardé sur cet appareil.";
    } }, "Enregistrer ma production"), msg),
    S.role === "parent" && sv.texte ? h("p", { class: "muted", style: "font-size:.85rem" }, `Rédigé le ${dateFr(sv.date)}. Vous pouvez en discuter avec lui ou l'envoyer à Claude pour une correction détaillée.`) : null);
}
