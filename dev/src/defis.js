/* =====================================================================
   Récré (23/12/2026, demandé par David) : six jeux de logique, sans IA ni publicité.
   Une carte « Récré » par jour travaillé est glissée au milieu des cartes du planning ;
   elle se coche seule dès qu'une partie est terminée et disparaît si elle n'est pas faite
   (une pause n'est jamais « en retard »).
   État : progres/<eleve>_defis { jours:{date:{jeu:n}}, gagnes:{jeu:n}, enigmes:{id:1} }.
   ===================================================================== */
const RECRE_MAX = 3; // parties par jour avant d'inviter à reprendre le travail
const JEUX = {
  suites: { nom: "Suites logiques", ic: "1·2·4", texte: "Trouve la règle, puis le nombre suivant.", min: 4 },
  enigmes: { nom: "Énigmes", ic: "?", texte: "Une question courte où la première idée est souvent fausse.", min: 4 },
  compte: { nom: "Le compte est bon", ic: "+ ×", texte: "Atteins le nombre cible avec les nombres donnés.", min: 5 },
  code: { nom: "Code secret", ic: "● ▲", texte: "Déduis la combinaison en huit essais.", min: 5 },
  sudoku: { nom: "Mini-sudoku", ic: "6×6", texte: "Chaque ligne, colonne et bloc contient les chiffres de 1 à 6.", min: 6 },
  lumieres: { nom: "Tout éteindre", ic: "○ ●", texte: "Toucher une case change aussi ses voisines.", min: 4 }
};
const ENIGMES = [
  { id: "nenuphar", q: "Un nénuphar double de surface chaque jour. Il couvre tout le lac en 30 jours. Au bout de combien de jours couvrait-il la moitié du lac ?", r: ["29"], i: "Pars de la fin et recule d'un jour.", s: "La veille du 30e jour, il en couvrait la moitié : 29 jours." },
  { id: "balle", q: "Une raquette et une balle coûtent 11 € ensemble. La raquette coûte 10 € de plus que la balle. Combien coûte la balle, en euros ?", r: ["0,5", "0,50"], i: "Si la balle coûtait 1 €, la raquette coûterait 11 €. Total : 12 €. C'est trop.", s: "Balle : 0,50 €. Raquette : 10,50 €. Total : 11 €." },
  { id: "machines", q: "5 machines fabriquent 5 objets en 5 minutes. Combien de minutes faut-il à 100 machines pour fabriquer 100 objets ?", r: ["5"], i: "Combien de temps met une seule machine pour un seul objet ?", s: "Chaque machine fait un objet en 5 minutes. 100 machines font donc 100 objets en 5 minutes." },
  { id: "escargot", q: "Un escargot est au fond d'un puits de 10 m. Le jour, il monte de 3 m. La nuit, il glisse de 2 m. Quel jour sort-il du puits ? (donne le numéro du jour)", r: ["8"], i: "Que se passe-t-il le jour où il atteint le bord ?", s: "Après 7 jours et 7 nuits, il est à 7 m. Le 8e jour, il monte de 3 m et sort." },
  { id: "neufs", q: "On écrit tous les nombres de 1 à 100. Combien de fois écrit-on le chiffre 9 ?", r: ["20"], i: "Compte les unités, puis les dizaines.", s: "10 fois aux unités (9, 19… 99) et 10 fois aux dizaines (90 à 99) : 20." },
  { id: "mains", q: "6 amis se serrent tous la main une fois. Combien de poignées de main y a-t-il ?", r: ["15"], i: "Le premier en serre 5, le deuxième 4 nouvelles…", s: "5 + 4 + 3 + 2 + 1 = 15." },
  { id: "age", q: "Un père a 40 ans, sa fille en a 10. Dans combien d'années aura-t-il exactement le double de son âge ?", r: ["20"], i: "Leur différence d'âge reste toujours 30 ans.", s: "Dans 20 ans : 60 ans et 30 ans." },
  { id: "oiseau", q: "Deux trains distants de 100 km roulent l'un vers l'autre à 50 km/h. Un oiseau vole à 80 km/h de l'un à l'autre jusqu'à leur rencontre. Combien de kilomètres parcourt-il ?", r: ["80"], i: "Pendant combien de temps vole-t-il ?", s: "Les trains se rencontrent après 1 h. L'oiseau a donc volé 1 h : 80 km." },
  { id: "chaussettes", q: "Un tiroir contient 10 chaussettes noires et 10 blanches, mélangées. Dans le noir, combien dois-tu en prendre au minimum pour être sûr d'avoir une paire de la même couleur ?", r: ["3"], i: "Imagine que tu n'as pas de chance.", s: "Avec 2, tu peux avoir une noire et une blanche. La 3e forme forcément une paire." },
  { id: "carres", q: "Combien de carrés, de toutes les tailles, vois-tu dans une grille de 3 cases sur 3 ?", r: ["14"], i: "Il y a des carrés de côté 1, 2 et 3.", s: "9 petits + 4 moyens + 1 grand = 14." },
  { id: "anniv", q: "« Avant-hier, j'avais 14 ans. L'année prochaine, j'en aurai 17. » C'est vrai ! Quel jour cette personne parle-t-elle ?", c: ["Le 1er janvier", "Le 31 décembre", "Le 29 février"], r: ["0"], i: "Son anniversaire est tout à la fin de l'année.", s: "Son anniversaire est le 31 décembre. Le 1er janvier, « avant-hier » est le 30 décembre : 14 ans. Elle a eu 15 ans hier, aura 16 ans cette année et 17 l'année prochaine." },
  { id: "boites", q: "Une clé est cachée dans une boîte. Rouge : « La clé est ici. » Bleue : « La clé n'est pas ici. » Verte : « La clé n'est pas dans la rouge. » Une seule étiquette dit vrai. Où est la clé ?", c: ["Dans la rouge", "Dans la bleue", "Dans la verte"], r: ["1"], i: "Essaie chaque boîte et compte les phrases vraies.", s: "Si la clé est dans la bleue, seule la verte dit vrai. Dans les deux autres cas, deux étiquettes disent vrai." },
  { id: "pont", q: "Quatre personnes traversent un pont la nuit avec une seule lampe. Deux personnes au plus à la fois, au rythme de la plus lente. Elles mettent 1, 2, 5 et 10 minutes. Quelle est la durée minimale ?", r: ["17"], i: "Fais traverser les deux plus lentes ensemble.", s: "1 et 2 passent (2), 1 revient (1), 5 et 10 passent (10), 2 revient (2), 1 et 2 passent (2) : 17 minutes." },
  { id: "pieces", q: "Parmi 8 pièces identiques, une est plus légère. Avec une balance à deux plateaux, combien de pesées suffisent toujours pour la trouver ?", r: ["2"], i: "Compare 3 pièces à 3 pièces.", s: "3 contre 3 : si c'est égal, compare les 2 restantes. Sinon, compare 2 des 3 pièces du côté léger. Deux pesées." },
  { id: "aiguilles", q: "Entre midi et minuit (minuit non compris, midi compris), combien de fois les deux aiguilles d'une horloge se superposent-elles ?", r: ["11"], i: "Elles ne se croisent pas une fois par heure exactement.", s: "Elles se superposent toutes les 65 minutes et demie environ : 11 fois en 12 heures." },
  { id: "coffre", q: "Le code d'un coffre a 3 chiffres. Leur somme est 11. Le premier est le double du deuxième. Le troisième vaut un de plus que le premier. Quel est ce code ?", r: ["425"], i: "Appelle x le deuxième chiffre et écris une équation.", s: "2x + x + (2x + 1) = 11, donc 5x = 10 et x = 2. Le code est 425." },
  { id: "animaux", q: "Ana, Bilel et Chloé ont chacun un animal : un chat, un chien ou un poisson. Ana est allergique aux poils. Bilel n'a pas de chien. À qui est le chien ?", c: ["Ana", "Bilel", "Chloé"], r: ["2"], i: "Commence par Ana.", s: "Ana a le poisson. Bilel n'a pas le chien, il a donc le chat. Le chien est à Chloé." },
  { id: "gauss", q: "Combien vaut 1 + 2 + 3 + … + 99 + 100 ?", r: ["5050"], i: "Associe 1 et 100, 2 et 99, 3 et 98…", s: "50 paires qui valent 101 : 50 × 101 = 5 050." },
  { id: "pages", q: "On numérote les pages d'un livre de 1 à 120. Combien de chiffres écrit-on en tout ?", r: ["252"], i: "Sépare les nombres à 1, 2 et 3 chiffres.", s: "9 × 1 + 90 × 2 + 21 × 3 = 9 + 180 + 63 = 252." },
  { id: "cube", q: "On peint un cube, puis on le découpe en 27 petits cubes (3 × 3 × 3). Combien ont exactement deux faces peintes ?", r: ["12"], i: "Ils sont sur les arêtes, mais pas dans les coins.", s: "Un petit cube au milieu de chaque arête, et un cube a 12 arêtes : 12." },
  { id: "allumettes", q: "Avec 3 allumettes, on fait un triangle. Avec 5, deux triangles côte à côte. Combien d'allumettes faut-il pour 10 triangles en ligne ?", r: ["21"], i: "Combien d'allumettes ajoute chaque nouveau triangle ?", s: "3 pour le premier, puis 2 par triangle : 3 + 9 × 2 = 21." },
  { id: "vitesse", q: "Tu montes une côte à 30 km/h et tu la redescends à 60 km/h. Quelle est ta vitesse moyenne sur l'aller-retour, en km/h ?", r: ["40"], i: "Ce n'est pas 45. Choisis une côte de 60 km et calcule les durées.", s: "Pour 60 km : 2 h à l'aller, 1 h au retour. 120 km en 3 h : 40 km/h." },
  { id: "angle", q: "Il est 3 h 15. Quel est l'angle, en degrés, entre les deux aiguilles ?", r: ["7,5"], i: "La petite aiguille n'est plus exactement sur le 3.", s: "En 15 minutes, la petite aiguille avance d'un quart de 30° : 7,5°. La grande est sur le 3." },
  { id: "fratrie", q: "Léa a autant de frères que de sœurs. Son frère Tom a deux fois plus de sœurs que de frères. Combien y a-t-il d'enfants dans la famille ?", r: ["7"], i: "Essaie avec 3 garçons.", s: "4 filles et 3 garçons. Léa : 3 sœurs, 3 frères. Tom : 4 sœurs, 2 frères. Total : 7." }
];
const auHasard = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const melange = t => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = auHasard(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- État enregistré ---------- */
function etatDefis() { return { jours: {}, gagnes: {}, enigmes: {}, ...(lireProgresLocal("defis") || {}) }; }
function partiesDuJour(d = aujourdhui()) { return Object.values(etatDefis().jours[d] || {}).reduce((s, n) => s + n, 0); }
function finPartie(jeu, gagne, enigme) {
  const e = JSON.parse(JSON.stringify(etatDefis())), d = aujourdhui(); (e.jours[d] ||= {})[jeu] = (e.jours[d][jeu] || 0) + 1;
  if (gagne) e.gagnes[jeu] = (e.gagnes[jeu] || 0) + 1; if (enigme) e.enigmes[enigme] = 1;
  const js = Object.keys(e.jours).sort(); while (js.length > 120) delete e.jours[js.shift()];
  saveProgres("defis", e);
}
function serieRecre() { let n = 0, d = aujourdhui(); if (!partiesDuJour(d)) d = plusJ(d, -1); while (partiesDuJour(d)) { n++; d = plusJ(d, -1); } return n; }
function jeuDuJour(d = aujourdhui()) { const k = Object.keys(JEUX), n = Math.round(deIso(d) / 864e5); return k[((n % k.length) + k.length) % k.length]; }

/* ---------- Fabrique des parties ---------- */
function nouvelleSuite(niv) {
  const T = [
    () => { const a = auHasard(2, 20), r = auHasard(3, 12); return [[0, 1, 2, 3, 4, 5].map(i => a + r * i), `On ajoute ${r} à chaque fois.`]; },
    () => { const a = auHasard(1, 5), r = auHasard(2, 3); return [[0, 1, 2, 3, 4, 5].map(i => a * r ** i), `On multiplie par ${r} à chaque fois.`]; },
    () => { const a = auHasard(60, 120), r = auHasard(4, 11); return [[0, 1, 2, 3, 4, 5].map(i => a - r * i), `On enlève ${r} à chaque fois.`]; },
    () => { const k = auHasard(1, 4), c = auHasard(0, 3); return [[0, 1, 2, 3, 4, 5].map(i => (i + k) ** 2 + c), `Ce sont des carrés${c ? ` auxquels on ajoute ${c}` : ""}.`]; },
    () => { const a = auHasard(1, 8), d = auHasard(1, 3); const s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + d + i); return [s, `L'écart augmente de 1 à chaque fois : +${d + 1}, +${d + 2}, +${d + 3}…`]; },
    () => { const s = [auHasard(1, 4), auHasard(3, 7)]; while (s.length < 6) s.push(s.at(-1) + s.at(-2)); return [s, "Chaque nombre est la somme des deux précédents."]; },
    () => { const s = [auHasard(1, 4)], k = auHasard(1, 3); while (s.length < 6) s.push(s.at(-1) * 2 + k); return [s, `On multiplie par 2, puis on ajoute ${k}.`]; },
    () => { const a = auHasard(2, 9), b = auHasard(30, 50), r = auHasard(2, 5), q = auHasard(2, 5); return [[a, b, a + r, b - q, a + 2 * r, b - 2 * q], `Deux suites alternent : l'une avance de ${r}, l'autre recule de ${q}.`]; }
  ], plage = [[0, 3], [2, 5], [4, 7]][niv];
  const [s, regle] = T[auHasard(...plage)](); return { vus: s.slice(0, 5), rep: s[5], regle };
}
function nouveauCompte(n) {
  for (let essai = 0; essai < 400; essai++) {
    const nb = Array.from({ length: n }, () => Math.random() < .25 ? [10, 25, 50][auHasard(0, 2)] : auHasard(2, 10)); let pile = melange(nb); const et = [];
    while (pile.length > 1) {
      const [a, b] = [Math.max(pile[0], pile[1]), Math.min(pile[0], pile[1])], ops = ["+", "+", "×", "−"].filter(o => (o !== "−" || a > b) && (o !== "×" || a * b <= 400)), o = ops[auHasard(0, ops.length - 1)];
      const r = o === "+" ? a + b : o === "×" ? a * b : a - b; et.push(`${a} ${o} ${b} = ${r}`); pile = melange([r, ...pile.slice(2)]);
    }
    if (pile[0] >= 24 && pile[0] <= 400 && !nb.includes(pile[0])) return { nb, cible: pile[0], sol: et };
  }
  return { nb: [2, 5, 10, 4], cible: 104, sol: ["10 × 5 = 50", "50 + 2 = 52", "…"] };
}
const blocSud = i => Math.floor(Math.floor(i / 6) / 2) * 2 + Math.floor((i % 6) / 3);
function permisSud(g, i, v) { for (let k = 0; k < 36; k++) if (k !== i && g[k] === v && (Math.floor(k / 6) === Math.floor(i / 6) || k % 6 === i % 6 || blocSud(k) === blocSud(i))) return false; return true; }
function solutionsSud(g, max = 2) {
  let best = -1, cb = null; for (let i = 0; i < 36; i++) if (!g[i]) { const c = [1, 2, 3, 4, 5, 6].filter(v => permisSud(g, i, v)); if (!cb || c.length < cb.length) { best = i; cb = c; } }
  if (best < 0) return 1; let n = 0; for (const v of cb) { g[best] = v; n += solutionsSud(g, max - n); g[best] = 0; if (n >= max) break; } return n;
}
function nouveauSudoku(trous) {
  const ch = melange([1, 2, 3, 4, 5, 6]), L = melange([0, 1, 2]).flatMap(b => melange([0, 1]).map(x => b * 2 + x)), C = melange([0, 1]).flatMap(b => melange([0, 1, 2]).map(x => b * 3 + x));
  const sol = []; for (const l of L) for (const c of C) sol.push(ch[((l % 2) * 3 + Math.floor(l / 2) + c) % 6]);
  const g = [...sol]; let n = 0; for (const i of melange([...Array(36).keys()])) { if (n >= trous) break; const v = g[i]; g[i] = 0; if (solutionsSud([...g]) === 1) n++; else g[i] = v; }
  return { sol, fixe: g.map(Boolean), g };
}
function basculer(l, i) { const x = i % 4, y = Math.floor(i / 4); [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const X = x + a, Y = y + b; if (X >= 0 && X < 4 && Y >= 0 && Y < 4) l[Y * 4 + X] = !l[Y * 4 + X]; }); }
const SYMB = [["●", "rond"], ["▲", "triangle"], ["■", "carré"], ["◆", "losange"], ["★", "étoile"], ["✚", "croix"]];

function nouvellePartie(jeu) {
  const g = etatDefis().gagnes[jeu] || 0, niv = g < 3 ? 0 : g < 8 ? 1 : 2, p = { jeu, niv, fini: false };
  if (jeu === "suites") return { ...p, i: 0, ok: 0, l: Array.from({ length: 5 }, () => nouvelleSuite(niv)), rep: null };
  if (jeu === "enigmes") { const faites = etatDefis().enigmes, reste = ENIGMES.filter(e => !faites[e.id]), l = reste.length ? reste : ENIGMES; return { ...p, e: reste.length ? l[0] : l[auHasard(0, l.length - 1)], indice: false, faux: 0 }; }
  if (jeu === "compte") { const c = nouveauCompte(4 + (niv > 1 ? 1 : 0)); return { ...p, ...c, cases: [...c.nb], hist: [], sel: null, op: null }; }
  if (jeu === "code") return { ...p, secret: Array.from({ length: 4 }, () => auHasard(0, 5)), essais: [], cours: [] };
  if (jeu === "sudoku") return { ...p, ...nouveauSudoku([16, 20, 23][niv]), sel: null };
  const l = Array(16).fill(false); melange([...Array(16).keys()]).slice(0, [3, 4, 6][niv]).forEach(i => basculer(l, i)); if (!l.some(Boolean)) basculer(l, 5);
  return { ...p, l, depart: [...l], coups: 0 };
}
function noterCode(secret, e) { let bien = 0; const a = Array(6).fill(0), b = Array(6).fill(0); e.forEach((x, i) => { if (x === secret[i]) bien++; else { a[x]++; b[secret[i]]++; } }); return [bien, a.reduce((s, n, k) => s + Math.min(n, b[k]), 0)]; }

/* ---------- Écrans ---------- */
let PARTIE = null;
function viewRecre() {
  if (S.param && JEUX[S.param]) return ecranJeu(S.param);
  const e = etatDefis(), jour = jeuDuJour(), n = partiesDuJour(), serie = serieRecre();
  const carte = (k, big) => h("button", { type: "button", class: "card jeu" + (big ? " jeu-jour" : ""), onclick: () => { PARTIE = null; go("recre", k); } }, h("span", { class: "jeu-ic", "aria-hidden": "true" }, JEUX[k].ic),
    h("span", { class: "jeu-t" }, big ? h("span", { class: "jeu-j" }, "Le défi du jour") : null, h("b", null, JEUX[k].nom), h("span", null, JEUX[k].texte), h("small", null, `${JEUX[k].min} min${e.gagnes[k] ? ` · ${e.gagnes[k]} réussi${e.gagnes[k] > 1 ? "s" : ""}` : ""}`)));
  return [h("section", null, h("div", { class: "head" }, h("div", null, h("h2", null, "Récré")), serie > 1 ? h("span", { class: "chip c3" }, `${serie} jours de suite`) : null),
    h("p", { class: "muted" }, "Cinq minutes de logique entre deux révisions. Ici, pas de note : seulement le plaisir de chercher.")),
  n >= RECRE_MAX ? finDeRecre() : null, carte(jour, true), h("div", { class: "jeux" }, Object.keys(JEUX).filter(k => k !== jour).map(k => carte(k)))].filter(Boolean);
}
function finDeRecre() { return h("div", { class: "card fin-recre" }, h("b", null, `${partiesDuJour()} parties aujourd'hui : la récré est finie.`), h("span", null, "Garde les autres défis pour demain."), h("button", { type: "button", class: "btn small primary", onclick: () => go("planning") }, "Retour au planning")); }
function ecranJeu(jeu) {
  if (!PARTIE || PARTIE.jeu !== jeu || PARTIE.eleve !== sid()) PARTIE = { ...nouvellePartie(jeu), eleve: sid() };
  const boite = h("div", { class: "card jeu-corps" });
  const maj = () => { const P = PARTIE; boite.replaceChildren(...[].concat({ suites: jeuSuites, enigmes: jeuEnigme, compte: jeuCompte, code: jeuCode, sudoku: jeuSudoku, lumieres: jeuLumieres }[jeu](P, maj, finir)).filter(Boolean), ...(P.fini ? bilan(P) : [])); };
  const finir = (gagne, texte) => { if (PARTIE.fini) return; PARTIE.fini = true; PARTIE.gagne = gagne; PARTIE.texte = texte; finPartie(jeu, gagne, jeu === "enigmes" ? PARTIE.e.id : null); maj(); };
  const bilan = P => [h("div", { class: "vi-info bilan", role: "status" }, h("b", null, P.gagne ? "Bravo !" : "Partie terminée."), P.texte ? h("span", null, P.texte) : null),
    partiesDuJour() >= RECRE_MAX ? finDeRecre() : h("div", { class: "form-row" }, h("button", { type: "button", class: "btn primary", onclick: () => go("planning") }, "Retour au planning"), h("button", { type: "button", class: "btn", onclick: () => { PARTIE = { ...nouvellePartie(jeu), eleve: sid() }; maj(); } }, "Encore une"))];
  maj();
  return [h("section", null, h("button", { type: "button", class: "link", onclick: () => go("recre") }, "‹ Récré"), h("h2", null, JEUX[jeu].nom), h("p", { class: "muted" }, JEUX[jeu].texte)), boite];
}
const nombreFr = t => String(t).trim().replace(/\s/g, "").replace(".", ",").replace(/[€°]|euros?$/gi, "");
function champ(valider, libelle) {
  const inp = h("input", { type: "text", inputmode: "decimal", autocomplete: "off", "aria-label": libelle || "Ta réponse" }), f = () => { if (inp.value.trim()) valider(nombreFr(inp.value)); };
  inp.addEventListener("keydown", e => { if (e.key === "Enter") f(); });
  return h("div", { class: "trou" }, inp, h("button", { type: "button", class: "btn primary", onclick: f }, "Valider"));
}
function jeuSuites(P, maj, finir) {
  const x = P.l[P.i], r = P.rep;
  return [h("span", { class: "muted" }, `${P.i + 1} / 5`), h("div", { class: "suite" }, x.vus.map(n => h("span", null, n)), h("span", { class: "q" }, r ? x.rep : "?")),
    r ? h("div", { class: "vi-info" }, h("b", null, r.ok ? "Juste." : `C'était ${x.rep}.`), h("span", null, x.regle)) : champ(v => { const ok = v === String(x.rep); if (ok) P.ok++; P.rep = { ok }; maj(); if (P.i === 4) finir(P.ok >= 3, `${P.ok} sur 5.`); }, "Nombre suivant"),
    r && P.i < 4 ? h("button", { type: "button", class: "btn primary", onclick: () => { P.i++; P.rep = null; maj(); } }, "Suite suivante") : null];
}
function jeuEnigme(P, maj, finir) {
  const e = P.e, tenter = v => { if (P.fini) return; if (e.r.includes(v)) finir(true, e.s); else { P.faux++; P.indice = true; maj(); } };
  return [h("p", { class: "enigme" }, e.q),
    P.fini ? null : e.c ? h("div", { class: "opts" }, e.c.map((c, i) => h("button", { type: "button", onclick: () => tenter(String(i)) }, c))) : champ(tenter),
    P.faux && !P.fini ? h("p", { class: "fb ko" }, "Ce n'est pas ça. Relis l'énigme et essaie encore.") : null,
    P.indice && !P.fini ? h("div", { class: "vi-info" }, h("b", null, "Indice"), h("span", null, e.i)) : null,
    P.fini ? null : h("div", { class: "form-row" }, P.indice ? null : h("button", { type: "button", class: "btn small", onclick: () => { P.indice = true; maj(); } }, "Un indice"), h("button", { type: "button", class: "link", onclick: () => finir(false, e.s) }, "Voir la solution"))];
}
function jeuCompte(P, maj, finir) {
  const jouer = i => {
    if (P.fini) return; if (P.sel === null || !P.op) { P.sel = P.sel === i ? null : i; maj(); return; } if (P.sel === i) { P.sel = null; P.op = null; maj(); return; }
    const a = P.cases[P.sel], b = P.cases[i], r = { "+": a + b, "−": a - b, "×": a * b, "÷": a / b }[P.op];
    if (!(r > 0) || !Number.isInteger(r)) { P.msg = `${a} ${P.op} ${b} ne donne pas un nombre entier positif.`; P.sel = P.op = null; maj(); return; }
    P.hist.push({ avant: [...P.cases], l: `${a} ${P.op} ${b} = ${r}` }); P.cases = P.cases.filter((_, k) => k !== P.sel && k !== i).concat(r); P.sel = P.op = null; P.msg = ""; if (r === P.cible) finir(true, "Le compte est bon."); else maj();
  };
  return [h("div", { class: "cible" }, h("span", null, "Cible"), h("b", null, P.cible)),
    h("div", { class: "nbs" }, P.cases.map((n, i) => h("button", { type: "button", "aria-pressed": String(P.sel === i), disabled: P.fini, onclick: () => jouer(i) }, n))),
    h("div", { class: "nbs ops" }, ["+", "−", "×", "÷"].map(o => h("button", { type: "button", "aria-pressed": String(P.op === o), disabled: P.sel === null || P.fini, onclick: () => { P.op = o; maj(); } }, o))),
    h("p", { class: "muted" }, P.msg || (P.sel === null ? "Touche un nombre, une opération, puis un autre nombre." : P.op ? "Touche le deuxième nombre." : "Choisis une opération.")),
    P.hist.length ? h("div", { class: "etapes" }, P.hist.map(x => h("span", null, x.l))) : null,
    P.fini ? null : h("div", { class: "form-row" }, P.hist.length ? h("button", { type: "button", class: "btn small", onclick: () => { P.cases = P.hist.pop().avant; P.sel = P.op = null; maj(); } }, "Annuler le dernier calcul") : null, h("button", { type: "button", class: "link", onclick: () => finir(false, "Une solution : " + P.sol.join(" ; ") + ".") }, "Voir une solution"))];
}
function jeuCode(P, maj, finir) {
  const pion = k => h("span", { class: "pion p" + k, "aria-label": k == null ? "vide" : SYMB[k][1] }, k == null ? "" : SYMB[k][0]);
  const ligneE = (e, n) => h("div", { class: "code-l" }, [0, 1, 2, 3].map(i => pion(e[i])), n ? h("span", { class: "code-n" }, h("b", null, n[0]), n[0] > 1 ? " bien placés, " : " bien placé, ", h("b", null, n[1]), n[1] > 1 ? " mal placés" : " mal placé") : h("span", { class: "code-n" }, `essai ${P.essais.length + 1} sur 8`));
  const valider = () => { const n = noterCode(P.secret, P.cours); P.essais.push([P.cours, n]); P.cours = []; if (n[0] === 4) finir(true, `Trouvé en ${P.essais.length} essai${P.essais.length > 1 ? "s" : ""}.`); else if (P.essais.length === 8) finir(false, "Le code était " + P.secret.map(k => SYMB[k][1]).join(", ") + "."); else maj(); };
  return [h("p", { class: "muted" }, "Un symbole peut apparaître plusieurs fois."), ...P.essais.map(([e, n]) => ligneE(e, n)), P.fini ? null : ligneE(P.cours),
    P.fini ? null : h("div", { class: "nbs" }, SYMB.map(([s, nom], k) => h("button", { type: "button", class: "pion p" + k, "aria-label": nom, disabled: P.cours.length === 4, onclick: () => { P.cours.push(k); maj(); } }, s))),
    P.fini ? null : h("div", { class: "form-row" }, h("button", { type: "button", class: "btn primary", disabled: P.cours.length < 4, onclick: valider }, "Tester"), h("button", { type: "button", class: "btn", disabled: !P.cours.length, onclick: () => { P.cours.pop(); maj(); } }, "Effacer"))];
}
function jeuSudoku(P, maj, finir) {
  const mettre = v => { if (P.sel === null || P.fini) return; P.g[P.sel] = v; if (P.g.every((x, i) => x && permisSud(P.g, i, x))) finir(true, "Grille complète."); else maj(); };
  return [h("div", { class: "sud", role: "grid" }, P.g.map((v, i) => h("button", { type: "button", class: "sc" + (P.fixe[i] ? " fixe" : "") + (P.sel === i ? " sel" : "") + (v && !P.fixe[i] && !permisSud(P.g, i, v) ? " conflit" : "") + (i % 6 === 2 ? " bd" : "") + ([1, 3].includes(Math.floor(i / 6)) ? " bb" : ""), "aria-label": `ligne ${Math.floor(i / 6) + 1}, colonne ${i % 6 + 1}, ${v || "vide"}`, onclick: () => { if (!P.fixe[i] && !P.fini) { P.sel = i; maj(); } } }, v || ""))),
    P.fini ? null : h("div", { class: "nbs" }, [1, 2, 3, 4, 5, 6].map(v => h("button", { type: "button", disabled: P.sel === null, onclick: () => mettre(v) }, v)), h("button", { type: "button", class: "eff", disabled: P.sel === null, onclick: () => mettre(0) }, "Effacer")),
    P.fini ? null : h("p", { class: "muted" }, P.sel === null ? "Touche une case vide, puis un chiffre." : "Un chiffre rouge est déjà dans la ligne, la colonne ou le bloc."),
    P.fini ? null : h("button", { type: "button", class: "link", onclick: () => { P.g = [...P.sol]; finir(false, "Voici la grille complète."); } }, "Voir la solution")];
}
function jeuLumieres(P, maj, finir) {
  return [h("p", { class: "muted" }, "But : éteindre les 16 cases. Chaque case touchée s'inverse, ainsi que celles du dessus, du dessous, de gauche et de droite."),
    h("div", { class: "lum" }, P.l.map((a, i) => h("button", { type: "button", class: a ? "on" : "", "aria-label": `case ${i + 1}, ${a ? "allumée" : "éteinte"}`, disabled: P.fini, onclick: () => { basculer(P.l, i); P.coups++; if (!P.l.some(Boolean)) finir(true, `Éteint en ${P.coups} coup${P.coups > 1 ? "s" : ""}.`); else maj(); } }))),
    P.fini ? null : h("div", { class: "form-row" }, h("span", { class: "muted" }, `${P.coups} coup${P.coups > 1 ? "s" : ""}`), h("button", { type: "button", class: "btn small", onclick: () => { P.l = [...P.depart]; P.coups = 0; maj(); } }, "Remettre au départ"), h("button", { type: "button", class: "link", onclick: () => finir(false, "Astuce : règle les lignes de haut en bas, en touchant la case juste sous chaque lumière.") }, "J'arrête là"))];
}

/* ---------- Dans le planning ---------- */
function ajouterRecres(cartes) {
  // une pause par jour de travail, placée après la moitié des cartes
  const auj = aujourdhui(), parJour = {}; cartes.forEach(c => (parJour[c.date] ||= []).push(c));
  return Object.keys(parJour).sort().flatMap(d => {
    const l = parJour[d], id = "recre_" + d, faite = partiesDuJour(d) > 0 || planning().statuts?.[id]?.s === "fait";
    if (!l.some(c => c.duree) || (d < auj && !faite)) return l;
    const j = jeuDuJour(d), k = Math.ceil(l.length / 2);
    return [...l.slice(0, k), { id, date: d, type: "recre", jeu: j, titre: "Récré : " + JEUX[j].nom.toLowerCase(), duree: JEUX[j].min, texte: l.length > 1 ? "Une pause pour jouer, puis on reprend." : "Le travail d'abord, le jeu ensuite.", auto: () => partiesDuJour(d) > 0 }, ...l.slice(k)];
  });
}
