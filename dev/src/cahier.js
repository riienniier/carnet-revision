/* =====================================================================
   CAHIER (23/12/2026) : les cours photographiés, remis au propre
   Contenu privé, dans la base : docs coll `cours`, champ `cahier` =
   [{matiere, chapitre, titre, date, ordre, pages:[n° de photo, à partir de 1], blocs:[…]}]
   Blocs : {h} sous-titre, {p} texte, {l:[…]} liste, {n:[…]} liste numérotée, {d} à retenir,
   {f} formule, {x} exemple ou exercice, {tab:[[…]]} tableau (1re ligne = titres), {s} schéma ou document décrit.
   Sur un bloc : r = texte d'origine du cahier (passage reformulé), e = texte d'origine quand il contenait une erreur (corrigée), v = ce qui reste à vérifier.
   ===================================================================== */
const CAH = { q: "", mat: "", photos: false };
function leconsCahier() {
  const out = [];
  for (const c of S.cours || []) if (c.eleveId === sid()) (c.cahier || []).forEach((l, i) => out.push({ ...l, matiere: l.matiere || c.matiere, cle: c.id + "~" + i, source: c }));
  const rang = l => { const i = (CHAPITRES[l.matiere] || []).findIndex(([id]) => l.matiere + ":" + id === l.chapitre); return i < 0 ? 99 : i; };
  return out.sort((a, b) => MATIERES.indexOf(a.matiere) - MATIERES.indexOf(b.matiere) || (a.ordre ?? 99) - (b.ordre ?? 99) || rang(a) - rang(b) || String(a.titre).localeCompare(String(b.titre)));
}
function nomChapitre(l) { const c = (CHAPITRES[l.matiere] || []).find(([id]) => l.matiere + ":" + id === l.chapitre); return c ? c[1] : ""; }
function texteLecon(l) {
  return [l.titre, l.matiere, nomChapitre(l), ...(l.blocs || []).flatMap(b => [b.h, b.p, b.d, b.f, b.x, b.s, ...(b.l || []), ...(b.n || []), ...(b.tab || []).flat()])].filter(Boolean).join(" \n ");
}
const sansAcc = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function chercheCahier(ls, q) {
  const mots = sansAcc(q).split(/\s+/).filter(Boolean); if (!mots.length) return ls;
  return ls.filter(l => { const t = sansAcc(texteLecon(l)); return mots.every(m => t.includes(m)); });
}
function extraitCahier(l, q) {
  const mot = sansAcc(q).split(/\s+/).filter(Boolean)[0]; if (!mot) return "";
  const t = texteLecon(l).replace(/\*\*/g, "").split("\n").find((x, i) => i > 0 && sansAcc(x).includes(mot)); if (!t) return "";
  const i = Math.max(0, sansAcc(t).indexOf(mot) - 50); return (i ? "…" : "") + t.trim().slice(i, i + 140) + (t.length > i + 140 ? "…" : "");
}
function viewCahier() {
  const tout = leconsCahier();
  if (S.param) { const i = tout.findIndex(l => l.cle === S.param); if (i >= 0) return pageCahier(tout, i); }
  const tete = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Tous les cours remis au propre"), h("h2", null, "Cahier"))));
  if (!tout.length) return [tete, h("div", { class: "card" }, h("p", null, "Ton cahier est encore vide."), h("p", { class: "muted" }, "Photographie tes cours dans « Mes cours » : ils arrivent ici, remis au propre et classés par matière."), h("div", null, h("button", { class: "btn primary", type: "button", onclick: () => go("cours") }, "Ajouter un cours")))];
  const mats = MATIERES.filter(m => tout.some(l => l.matiere === m));
  if (CAH.mat && !mats.includes(CAH.mat)) CAH.mat = "";
  const zone = h("div", { class: "cah-liste" }), filtres = h("div", { class: "cah-mats", role: "group", "aria-label": "Matière" });
  const peint = () => {
    filtres.replaceChildren(...[["", "Toutes"], ...mats.map(m => [m, m])].map(([v, l]) => h("button", { type: "button", class: "btn small" + (CAH.mat === v ? " primary" : ""), "aria-pressed": String(CAH.mat === v), onclick: () => { CAH.mat = v; peint(); } }, l)));
    const vus = chercheCahier(tout.filter(l => !CAH.mat || l.matiere === CAH.mat), CAH.q);
    zone.replaceChildren(...(vus.length ? mats.filter(m => vus.some(l => l.matiere === m)).map(m => {
      const ls = vus.filter(l => l.matiere === m);
      return h("div", { class: "card cah-mat" }, h("div", { class: "cah-mat-t" }, h("h3", null, m), h("span", { class: "muted" }, ls.length + " leçon" + (ls.length > 1 ? "s" : ""))),
        h("div", { class: "side cah-lecons" }, ls.map(l => h("button", { type: "button", onclick: () => go("cahier", l.cle) }, h("span", null, h("b", null, l.titre), nomChapitre(l) ? h("small", { class: "muted" }, nomChapitre(l)) : null, CAH.q ? h("small", { class: "muted" }, extraitCahier(l, CAH.q)) : null), h("span", { class: "muted", "aria-hidden": "true" }, "›")))));
    }) : [h("p", { class: "muted" }, "Aucune leçon ne contient ces mots.")]));
  };
  const champ = h("input", { type: "search", placeholder: "Chercher un mot dans les cours", "aria-label": "Chercher dans le cahier", autocomplete: "off" });
  champ.value = CAH.q; champ.addEventListener("input", () => { CAH.q = champ.value; peint(); });
  peint();
  const attente = mesCours().filter(c => !(c.cahier || []).length && !c.cahierDoublon).length;
  return [tete, h("div", { class: "cah-outils" }, champ, filtres), zone,
    attente ? h("p", { class: "muted" }, attente + " cours envoyé" + (attente > 1 ? "s" : "") + " pas encore remis au propre.") : null].filter(Boolean);
}
function blocCahier(b) {
  const corps = b.h ? h("h3", { class: "cah-h" }, rt(b.h))
    : b.l ? h("ul", { class: "ul" }, b.l.map(x => h("li", null, rt(x))))
    : b.n ? h("ol", { class: "cah-ol" }, b.n.map(x => h("li", null, rt(x))))
    : b.d ? h("div", { class: "cah-def" }, String(b.d).split("\n").map(x => h("p", null, rt(x))))
    : b.f ? h("div", { class: "fml" }, String(b.f).split("\n").map(x => h("span", { class: "fml-f" }, rt(x))))
    : b.x ? h("div", { class: "cah-ex" }, String(b.x).split("\n").map(x => h("p", null, rt(x))))
    : b.tab ? h("div", { class: "cah-tab" }, h("table", null, h("thead", null, h("tr", null, b.tab[0].map(x => h("th", { scope: "col" }, rt(x))))), h("tbody", null, b.tab.slice(1).map(li => h("tr", null, li.map(x => h("td", null, rt(x))))))))
    : b.s ? h("p", { class: "cah-doc" }, h("b", null, "Document ou schéma : "), rt(b.s))
    : h("div", { class: "cah-p" }, String(b.p || "").split("\n").map(x => h("p", null, rt(x))));
  if (!b.r && !b.v && !b.e) return corps;
  return h("div", { class: "cah-note" + (b.v ? " av" : "") }, corps,
    ...[["r", "Reformulé"], ["e", "Corrigé"]].filter(([k]) => b[k]).map(([k, t]) => h("details", { class: "cah-orig " + k }, h("summary", null, t), h("p", null, h("b", null, "Dans le cahier : "), "« " + b[k] + " »"))),
    b.v ? h("p", { class: "cah-verif" }, h("b", null, "À vérifier : "), rt(b.v)) : null);
}
function pageCahier(tout, i) {
  const l = tout[i], bs = l.blocs || [], nr = bs.filter(b => b.r || b.e).length, nv = bs.filter(b => b.v).length;
  const voisin = d => { const x = tout[i + d]; return x && x.matiere === l.matiere ? h("button", { type: "button", class: "btn small", onclick: () => go("cahier", x.cle) }, d < 0 ? "‹ " + x.titre : x.titre + " ›") : h("span"); };
  const photos = (l.pages || []).map(n => [n, (l.source.photos || [])[n - 1]]).filter(x => x[1]);
  const revoir = l.chapitre && nomChapitre(l) ? h("button", { type: "button", class: "btn small", onclick: () => { S.matiere = l.matiere; S.revMode = "prog"; go("reviser", l.chapitre); } }, "Réviser ce chapitre") : null;
  return [h("section", { class: "cah-tete" }, h("button", { class: "link", type: "button", onclick: () => go("cahier") }, "← Toutes les leçons"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, l.matiere + (nomChapitre(l) ? " · " + nomChapitre(l) : "")), h("h2", null, rtTitre(l))),
      h("div", { class: "cah-act" }, revoir, h("button", { class: "btn small", type: "button", onclick: () => window.print() }, "Imprimer")))),
    nr || nv ? h("p", { class: "muted cah-info" }, [nr ? nr + (nr > 1 ? " passages reformulés ou corrigés" : " passage reformulé ou corrigé") + " : touche l'étiquette pour lire la phrase du cahier." : "", nv ? nv + (nv > 1 ? " passages à vérifier" : " passage à vérifier") + " avec le cahier ou le professeur." : ""].filter(Boolean).join(" ")) : null,
    h("article", { class: "card cah-page" }, avecMatiere(l.matiere, () => bs.map(blocCahier))),
    photos.length ? h("div", { class: "card cah-photos" }, h("div", null, h("button", { type: "button", class: "btn small", "aria-expanded": String(CAH.photos), onclick: () => { CAH.photos = !CAH.photos; render(); } }, (CAH.photos ? "Masquer" : "Voir") + (photos.length > 1 ? ` les ${photos.length} pages d'origine` : " la page d'origine"))),
      CAH.photos ? h("div", { class: "thumbs" }, photos.map(([n, p]) => { const u = blobUrl(p); return u ? h("a", { class: "thumb", href: u, target: "_blank", rel: "noopener" }, h("img", { src: u, alt: "Page " + n })) : h("div", { class: "thumb" }); })) : null) : null,
    h("div", { class: "cah-nav" }, voisin(-1), voisin(1))].filter(Boolean);
}
function rtTitre(l) { return avecMatiere(l.matiere, () => rt(l.titre)); }
