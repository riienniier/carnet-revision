/* =====================================================================
   Écriture mathématique et fiches plus fluides (23/12/2026, demandé par David)
   - rt() remplace celle du prototype : fractions superposées, racines, exposants,
     lettres en italique, points en capitales. Le texte enregistré ne change pas.
   - ficheMaths() : mise en page propre aux fiches de mathématiques.
   ===================================================================== */
const EXPO = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁺": "+", "⁻": "−", "ⁿ": "n", "ᵐ": "m", "ˣ": "×" };
const INDI = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
const cExpo = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵐˣ", cIndi = "₀₁₂₃₄₅₆₇₈₉";
const MOTS_FRAC = "côté opposé|côté adjacent|opposé|adjacent|hypoténuse|longueur finale|longueur initiale|hauteur|base|opposé|Opposé|Adjacent|Hypoténuse|petit triangle|grand triangle";
const OPERANDE = `(?:${MOTS_FRAC}|√?(?:\\d+(?: \\d{3})*(?:,\\d+)?)?(?:[A-Z]{1,3}|[a-zπα](?:[A-Z])?)?[${cIndi}]*[${cExpo}]*)`;
const RE_GAUCHE = new RegExp(`(?:^|[^\\p{L}\\d,/'’])(${OPERANDE})$`, "u"), RE_DROITE = new RegExp(`^(${OPERANDE})(?![\\p{L}\\d/'’]|,\\d)`, "u");
const UNITES = /^(N\/S|E\/O|N\/m|N\/kg|J\/s|g\/L|m\/s|t\/h)$/;
const LANGUES = ["Français", "Anglais", "Italien"];

function parenGauche(s, fin) { let n = 0; for (let i = fin; i >= 0; i--) { if (s[i] === ")") n++; else if (s[i] === "(" && --n === 0) return i; } return -1; }
function parenDroite(s, deb) { let n = 0; for (let i = deb; i < s.length; i++) { if (s[i] === "(") n++; else if (s[i] === ")" && --n === 0) return i; } return -1; }

// Cherche la première vraie fraction de s : renvoie { a, b, num, den } (positions et textes) ou null
function chercheFraction(s) {
  for (let p = s.indexOf("/"); p >= 0; p = s.indexOf("/", p + 1)) {
    if (s[p + 1] === "/" || s[p - 1] === "/") { p++; continue; }
    const espace = s[p - 1] === " " && s[p + 1] === " ";
    if (!espace && (s[p - 1] === " " || s[p + 1] === " ")) continue;
    let fin = p - (espace ? 1 : 0), deb = p + (espace ? 2 : 1), a = fin, b = deb;
    // numérateur : un facteur, ou tout le produit si la barre est entourée d'espaces
    for (;;) {
      let q = a; while (q > 0 && cExpo.includes(s[q - 1])) q--;
      let g = -1;
      if (s[q - 1] === ")") { g = parenGauche(s, q - 1); if (g > 0 && /[a-z√]/.test(s[g - 1]) && !/\p{L}/u.test(s[g - 2] || " ")) g--; }
      else { const m = RE_GAUCHE.exec(s.slice(0, a)); if (m && m[1]) g = a - m[1].length; }
      if (g < 0) { if (a === fin) a = -1; else a += 3; break; }
      a = g;
      if (espace && s.slice(a - 3, a) === " × ") a -= 3; else break;
    }
    if (a < 0) continue;
    if (s.slice(0, a).endsWith("aire de la ")) a -= 11;
    if (s[b] === "(" || (s[b] === "√" && s[b + 1] === "(")) { b = parenDroite(s, b) + 1; if (!b) continue; while (cExpo.includes(s[b] || "?")) b++; }
    else { const m = RE_DROITE.exec(s.slice(b)); if (!m || !m[1]) continue; b += m[1].length; }
    const num = s.slice(a, fin), den = s.slice(deb, b), brut = num + "/" + den;
    if (!num || !den || UNITES.test(brut)) continue;
    if (/\p{L}{3,}/u.test(brut.replace(new RegExp(MOTS_FRAC + "|aire|sin|cos|tan", "g"), ""))) continue; // des mots : ce n'est pas un calcul
    if (/^0\d/.test(num) || /^0\d/.test(den) || (/^\d{4}$/.test(num) && /^\d{4}$/.test(den))) continue; // dates
    if (/^\d?[A-Z]{1,3}$/.test(num) && /^\d?[A-Z]{1,3}$/.test(den) && !/[=≠≈×]|rapport|quotient/.test(s) && s.trim() !== brut) continue; // sigles
    return { a, b, num, den };
  }
  return null;
}
const sansPar = t => t[0] === "(" && parenDroite(t, 0) === t.length - 1 ? t.slice(1, -1) : t;

// Règle générale écrite avec des lettres (a/b = c/d) : on passe aux capitales A, B, C, D, plus lisibles
function lettresCapitales(s) {
  if (/[ⁿᵐ]/.test(s)) return s;
  if (!/(?<![\p{L}\d])[a-d]\/[a-d](?![\p{L}\d])/u.test(s)) return s;
  return s.replace(/(?<![\p{L}'’])[a-d]{1,2}(?![\p{L}'’])/gu, (m, i) => {
    const av = s.slice(0, i).trimEnd().slice(-1), ap = s.slice(i + m.length).trimStart()[0] || "";
    return /[=×+−(/√]/.test(av) || /[=×+−)/]/.test(ap) || cExpo.includes(ap || "?") || m.length === 2 ? m.toUpperCase() : m;
  });
}
function mathTexte(s) {
  // exposants, indices, racines, inconnues, trous à compléter
  const out = []; let t = "";
  const pousse = n => { if (t) { out.push(t); t = ""; } if (n) out.push(n); };
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (cExpo.includes(c)) { let e = ""; while (i < s.length && cExpo.includes(s[i])) e += EXPO[s[i++]]; pousse(h("sup", { class: "mx" }, e)); continue; }
    if (cIndi.includes(c)) { let e = ""; while (i < s.length && cIndi.includes(s[i])) e += INDI[s[i++]]; pousse(h("sub", { class: "mx" }, e)); continue; }
    if (c === "√") {
      let fin = -1, dedans = "";
      if (s[i + 1] === "(") { const k = parenDroite(s, i + 1); if (k > 0) { fin = k + 1; dedans = s.slice(i + 2, k); } }
      else { const m = /^(?:\d+(?:,\d+)?|[a-zA-Z])/.exec(s.slice(i + 1)); if (m) { fin = i + 1 + m[0].length; dedans = m[0]; } }
      if (fin > 0) { pousse(h("span", { class: "rac", "aria-label": "racine carrée de " + dedans }, h("span", { class: "rac-s", "aria-hidden": "true" }, "√"), h("span", { class: "rac-c" }, mathNoeuds(dedans)))); i = fin; continue; }
    }
    if (s.startsWith("___", i)) { while (s[i] === "_") i++; pousse(h("span", { class: "m-trou", "aria-label": "à compléter" })); continue; }
    if (/[a-zαπ]/.test(c) && !LANGUES.includes(matiereAffichee())) {
      const lettre = x => x && /[\p{L}'’]/u.test(x) && !cExpo.includes(x);
      const m = /^(?:ax|ab|ac|ad|bc|bd|ka|kb|πr|[a-zαπ])/.exec(s.slice(i))[0], suite = s[i + m.length], mot = lettre(s[i - 1]) || lettre(suite) ? (lettre(s[i - 1]) || lettre(s[i + 1]) ? null : c) : m;
      if (mot) {
        const ap = s.slice(i + mot.length).trimStart()[0] || "", av = s.slice(0, i).trimEnd().slice(-1), unite = /\d $/.test(s.slice(0, i)) || s[i - 1] === "/" || s[i + mot.length] === "/" || (mot === "m" && /[²³]/.test(suite || " "));
        const voisin = /[+−×=÷<>≤≥≠≈)^]/.test(ap) || (ap === "(" && !(mot === "a" && /\p{L}/u.test(av))) || (cExpo + cIndi).includes(ap || "?") || /[+−×=÷(√\d]/.test(av);
        if (!unite && (voisin || (s.length === mot.length && /Math|Phys/.test(matiereAffichee())))) { pousse(h("i", { class: "mv" }, mot)); i += mot.length; continue; }
      }
    }
    t += c; i++;
  }
  pousse(); return out;
}
function mathNoeuds(s) {
  const f = chercheFraction(s);
  if (!f) return mathTexte(s);
  return [...mathTexte(s.slice(0, f.a)),
    h("span", { class: "frac", role: "math", "aria-label": f.num + " sur " + f.den }, h("span", { class: "fr-n" }, mathNoeuds(sansPar(f.num))), h("span", { class: "fr-b" }, mathNoeuds(sansPar(f.den)))),
    ...mathNoeuds(s.slice(f.b))];
}
function enMath(s) {
  if (!/[/√=×_⁰¹²³⁴-⁹ⁿ₀-₉]/.test(s) && s.length !== 1) return [s];
  if (LANGUES.includes(matiereAffichee()) && !/[\d=√]|___/.test(s)) return [s];
  try { return mathNoeuds(lettresCapitales(s)); } catch (_) { return [s]; }
}
// Une interro mélange les matières : chaque question s'affiche avec les règles de la sienne
let MATIERE_Q = null;
function matiereAffichee() { return MATIERE_Q || S.matiere; }
function avecMatiere(m, fn) { const avant = MATIERE_Q; MATIERE_Q = m || avant; try { return fn(); } finally { MATIERE_Q = avant; } }
// Force notée F acteur/receveur : la barre n'est pas une fraction, « acteur / receveur » s'écrit en indice
const RE_FORCE = /(?<![\p{L}\d])F ((?:___|[\p{L}'’]+)\/[\p{L}'’]+)/gu;
function avecForces(s) {
  const out = []; let d = 0;
  for (const m of s.matchAll(RE_FORCE)) {
    const [acteur, receveur] = m[1].split("/"), trou = acteur === "___";
    out.push(...enMath(s.slice(d, m.index)), h("span", { class: "force", role: "math", "aria-label": `force exercée par ${trou ? "… (à compléter)" : acteur} sur ${receveur}` }, h("i", null, "F"), h("sub", null, trou ? h("span", { class: "m-trou" }) : acteur, " / ", receveur)));
    d = m.index + m[0].length;
  }
  return d ? [...out, ...(d < s.length ? enMath(s.slice(d)) : [])] : enMath(s);
}
function rt(s) { return String(s ?? "").split("**").flatMap((p, i) => i % 2 ? [h("b", null, avecForces(p))] : avecForces(p)); }

/* ---------- Fiche de mathématiques : formules en grand, calculs posés ligne à ligne ---------- */
function estFormule(p) {
  if (!/[=≠≈×√/⁰¹²³]/.test(p)) return false;
  return (p.replace(new RegExp(MOTS_FRAC, "g"), "").match(/\p{L}{4,}/gu) || []).length === 0;
}
function blocFormule(p) {
  const m = /^([^:=×]{3,70}?) : (.+)$/.exec(p);
  if (m && estFormule(m[2])) return h("div", { class: "fml" }, h("span", { class: "fml-l" }, rt(m[1])), h("span", { class: "fml-f" }, rt(m[2])));
  return estFormule(p) ? h("div", { class: "fml" }, h("span", { class: "fml-f" }, rt(p))) : null;
}
function pointsMaths(pts) {
  const out = []; let ul = null;
  (pts || []).forEach(p => { const b = blocFormule(String(p)); if (b) { ul = null; out.push(b); } else { if (!ul) out.push(ul = h("ul", { class: "ul" })); ul.append(h("li", null, rt(p))); } });
  return out;
}
function calculPose(ex) {
  // « A = B = C » devient une ligne par étape, les signes = alignés
  return String(ex || "").split(/ ; | → |, donc /).map(l => {
    const e = l.split(" = ");
    if (e.length >= 3 && !e.slice(0, -1).some(x => /, | et | ou | : |donc|soit/.test(x))) return h("div", { class: "pose" }, e.slice(1).flatMap((x, i) => [h("span", { class: "pose-g" }, i ? "" : rt(e[0])), h("span", null, "="), h("span", { class: i === e.length - 2 ? "pose-r" : "" }, rt(x))]));
    return h("div", { class: "pose-l" }, rt(l));
  });
}
function ficheMaths(f, id) {
  const sec = f.sections || [], cartes = [];
  const pli = (titre, cls, ...k) => h("details", { class: "blk pli " + cls }, h("summary", null, titre), ...k);
  sec.forEach((x, i) => cartes.push(h("section", { class: "sec-card m-sec" }, h("h4", null, h("span", { class: "secn" }, i + 1), h("span", null, rt(x.titre))),
    x.idee ? h("p", { class: "m-idee" }, rt(x.idee)) : null, ...pointsMaths(x.points), x.texte ? h("p", null, rt(x.texte)) : null,
    x.visuel ? renderVisuel(x.visuel) : null, ...visuelsDe(id, i),
    x.exemple ? h("div", { class: "m-ex" }, h("span", { class: "eyebrow" }, "Exemple"), ...calculPose(x.exemple)) : null,
    x.piege ? h("p", { class: "piege" }, h("b", null, "Piège : "), rt(x.piege)) : null,
    x.image ? h("p", { class: "m-img" }, h("span", { "aria-hidden": "true" }, "💡 "), rt(x.image)) : null)));
  return h("div", { class: "fiche fiche-m" },
    f.accroche ? h("p", { class: "m-acc" }, rt(f.accroche)) : null,
    (f.essentiel || []).length ? h("div", { class: "key3" }, h("span", { class: "eyebrow" }, "L'essentiel"), h("ol", null, f.essentiel.map(p => h("li", null, rt(p))))) : null,
    sec.length > 1 ? h("nav", { class: "m-nav", "aria-label": "Parties de la fiche" }, sec.map((x, i) => h("button", { type: "button", class: "btn small", onclick: () => cartes[i].scrollIntoView({ behavior: "smooth", block: "start" }) }, `${i + 1}. `, rt(x.titre)))) : null,
    f.rappel4e ? pli("Rappel de 4e", "b4", h("ul", { class: "ul" }, (f.rappel4e.points || []).map(p => h("li", null, rt(p))))) : null,
    ...cartes,
    (f.aRetenir || []).length ? h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "À retenir"), ...pointsMaths(f.aRetenir), f.memo ? h("p", null, h("b", null, "Astuce : "), rt(f.memo)) : null) : null,
    (f.vocabulaire || []).length ? h("div", { class: "blk voc" }, h("span", { class: "eyebrow" }, "Les mots à connaître · touche une carte"), cartesMots(f.vocabulaire)) : null,
    f.approfondir ? pli("Pour aller plus loin : " + (f.approfondir.titre || ""), "plus", f.approfondir.texte ? h("p", null, rt(f.approfondir.texte)) : null, ...pointsMaths(f.approfondir.points),
      f.approfondir.defi ? h("details", { class: "ex" }, h("summary", null, h("b", null, "Défi : "), rt(f.approfondir.defi.question)), h("div", { class: "m-ex" }, ...calculPose(f.approfondir.defi.corrige))) : null) : null,
    f.seconde ? pli("Et au lycée ? " + (f.seconde.titre || ""), "sec", h("p", null, rt(f.seconde.texte))) : null);
}
function cartesMots(v) { return h("div", { class: "flips" }, v.map(x => { const b = h("button", { type: "button", class: "flip", "aria-pressed": "false" }, h("b", null, x.mot || ""), h("span", null, rt(x.def))); b.addEventListener("click", () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))); return b; })); }
