/* =====================================================================
   Visuels interactifs des fiches (23/12/2026, demandé par David)
   Moteur : cartes, schémas à toucher, simulateurs à curseurs, tris, textes annotés,
   arbre de décision, images. Les contenus sont dans visuels-data.js (VISUELS[chapitre]),
   affichés sous la partie x.s de la fiche (0 par défaut). Rien n'est écrit dans la base.
   ===================================================================== */
const COUL = ["#5856D6", "#D97706", "#0E9F8E", "#C2255C"], GRIS = "#D5D5DE"; // palette vérifiée (daltonisme, contraste)
const f1 = n => (Math.round(n * 10) / 10).toLocaleString("fr-FR"), f2 = n => (Math.round(n * 100) / 100).toLocaleString("fr-FR");
let _cartes = null;
function fondsCartes() { return _cartes ||= fetch("donnees/cartes.json").then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { _cartes = null; throw e; }); }
// SVG écrit par nos soins (jamais du texte venu de la base : pour cela, voir safeSvg)
function svgDe(src, titre) { const t = document.createElement("template"); t.innerHTML = src.trim(); const s = t.content.firstChild; s.setAttribute("class", "fig"); s.setAttribute("role", "img"); if (titre) s.setAttribute("aria-label", titre); return s; }
const svgBox = (w, hh, inner) => `<svg viewBox="0 0 ${w} ${hh}" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="currentColor">${inner}</svg>`;

function visuelsDe(id, i) {
  return (VISUELS[id] || []).filter(v => (v.s || 0) === i).map(v => { try { return boiteVisuel(v); } catch (_) { return null; } }).filter(Boolean);
}
function boiteVisuel(v) {
  const corps = { carte: visCarte, schema: visSchema, sim: visSim, tri: visTri, texte: visTexte, arbre: visArbre, image: visImage, calli: visCalli }[v.t](v);
  const lab = { carte: "Carte à toucher", schema: "Schéma à toucher", sim: "À toi de régler", tri: "À toi de trier", texte: "Texte à explorer", arbre: "Pas à pas", image: "Image", calli: "Atelier" }[v.t];
  return h("figure", { class: "vis vi" }, h("figcaption", null, h("span", { class: "vi-t" }, lab), v.titre), v.consigne ? h("p", { class: "vi-c" }, v.consigne) : null, corps, v.note ? h("p", { class: "vi-n" }, v.note) : null);
}

/* ---------- Points numérotés : sur le dessin et en liste sous le dessin ---------- */
function reperes(svg, pts, info) {
  // pts : [x, y, nom, texte] ; r adapté à la taille du dessin
  const vb = svg.viewBox.baseVal, r = vb.width / 38, ns = "http://www.w3.org/2000/svg", btns = [], gs = [];
  const choisir = k => {
    gs.forEach((g, j) => g.classList.toggle("on", j === k)); btns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === k)));
    info.replaceChildren(h("b", null, `${k + 1}. ${pts[k][2]}`), h("span", null, pts[k][3]));
  };
  // numéros trop proches : on les écarte et un trait les relie au vrai lieu
  const pos = pts.map(p => [p[0], p[1]]), D = r * 2.15, [X0, Y0, W, H] = [vb.x + r * 1.2, vb.y + r * 1.2, vb.x + vb.width - r * 1.2, vb.y + vb.height - r * 1.2];
  for (let n = 0; n < 60; n++) for (let a = 0; a < pos.length; a++) for (let b = a + 1; b < pos.length; b++) {
    let dx = pos[b][0] - pos[a][0], dy = pos[b][1] - pos[a][1], d = Math.hypot(dx, dy); if (d >= D) continue; if (d < .01) { dx = 1; dy = .3; d = 1; }
    const m = (D - d) / 2 + .1; pos[a][0] -= dx / d * m; pos[a][1] -= dy / d * m; pos[b][0] += dx / d * m; pos[b][1] += dy / d * m;
  }
  pos.forEach(q => { q[0] = Math.min(W, Math.max(X0, q[0])); q[1] = Math.min(H, Math.max(Y0, q[1])); });
  pts.forEach((p, k) => { if (Math.hypot(pos[k][0] - p[0], pos[k][1] - p[1]) < r * .5) return; const l = document.createElementNS(ns, "path"); l.setAttribute("d", `M${p[0]} ${p[1]}L${pos[k][0]} ${pos[k][1]}`); l.setAttribute("class", "rep-t"); const c = document.createElementNS(ns, "circle"); c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); c.setAttribute("r", r * .28); svg.append(l, c); });
  pts.forEach((p, k) => {
    const g = document.createElementNS(ns, "g"); g.setAttribute("class", "rep"); g.setAttribute("transform", `translate(${pos[k][0]} ${pos[k][1]})`);
    const mk = (t, a, x) => { const e = document.createElementNS(ns, t); for (const c in a) e.setAttribute(c, a[c]); if (x) e.textContent = x; g.append(e); };
    mk("circle", { r: r * 1.7, fill: "transparent" }); mk("circle", { r, class: "rep-r" }); mk("text", { y: r * .38, "text-anchor": "middle", "font-size": r * 1.1 }, k + 1);
    g.addEventListener("click", e => { e.stopPropagation(); choisir(k); }); svg.append(g); gs.push(g);
    btns.push(h("button", { type: "button", class: "rep-b", "aria-pressed": "false", onclick: () => choisir(k) }, h("i", null, k + 1), p[2]));
  });
  return h("div", { class: "rep-l" }, btns);
}
function zoneInfo(txt) { return h("div", { class: "vi-info", "aria-live": "polite" }, h("span", { class: "muted" }, txt)); }

function visCarte(v) {
  const boite = h("div", { class: "vi-corps" }, h("p", { class: "muted" }, "Chargement de la carte…"));
  fondsCartes().then(F => {
    const f = F[v.fond], ns = "http://www.w3.org/2000/svg", info = zoneInfo(v.fond === "france" ? (v.pts ? "Touche un numéro ou une région." : "Touche une région pour la reconnaître.") : v.pts ? "Touche un numéro ou un pays." : "Touche un pays pour le reconnaître.");
    const svg = svgDe(`<svg viewBox="${v.cadre || (v.fond === "monde" ? "75 12 700 345" : `0 0 ${f.w} ${f.h}`)}" xmlns="${ns}"></svg>`, v.titre); svg.classList.add("carte");
    const gr = {}; (v.g || []).forEach((g, i) => (g.p || []).forEach(c => gr[c] = { ...g, coul: COUL[g.c ?? i] }));
    const an = v.annee, chemins = {}; let A = an ? an.v ?? an.max : null;
    const membre = c => an ? an.de[c] && an.de[c] <= A && !(an.fin?.[c] <= A) : !!gr[c];
    for (const c in f.pays) {
      const p = document.createElementNS(ns, "path"); p.setAttribute("d", f.pays[c].d); p.setAttribute("class", "pays");
      p.addEventListener("click", () => { Object.values(chemins).forEach(x => x.classList.remove("on")); p.classList.add("on");
        const g = gr[c]; info.replaceChildren(h("b", null, f.pays[c].n), h("span", null, an ? (an.de[c] ? `${an.mot} : ${an.de[c]}${an.fin?.[c] ? `, sortie : ${an.fin[c]}` : ""}` : an.hors || "") : g ? g.n : v.hors || "")); });
      svg.append(p); chemins[c] = p;
    }
    const lignes = (v.lignes || []).map(l => { const e = document.createElementNS(ns, "polyline"); e.setAttribute("points", l.k.map(k => f.pts[k].join(",")).join(" ")); e.setAttribute("class", "c-ligne"); e.setAttribute("stroke", COUL[l.c || 0]); if (l.tirets) e.setAttribute("stroke-dasharray", "8 6"); if (l.large) e.setAttribute("style", `stroke-width:${l.large};opacity:.3`); svg.append(e); return [e, l]; });
    const compte = h("b", { class: "vi-an" });
    const peindre = () => {
      let n = 0; for (const c in chemins) { const m = membre(c); if (m) n++; chemins[c].setAttribute("fill", an ? (m ? (an.de[c] === A ? COUL[1] : COUL[0]) : GRIS) : gr[c] ? gr[c].coul : GRIS); }
      lignes.forEach(([e, l]) => { if (l.an) { e.style.display = l.an <= (A ?? 9999) ? "" : "none"; e.setAttribute("stroke", COUL[l.an === A ? 1 : 0]); } });
      if (an) compte.textContent = `${A}` + (an.compte ? ` : ${n} ${an.compte}` : "");
    };
    peindre();
    const regle = an ? h("div", { class: "sim-p" }, h("label", null, compte, h("input", { type: "range", min: an.min, max: an.max, step: 1, value: A, "aria-label": "Année", oninput: e => { A = +e.target.value; peindre(); evt(); } })),
      h("div", { class: "rep-l" }, (an.etapes || []).map(([y, t]) => h("button", { type: "button", class: "rep-b", onclick: e => { A = y; e.target.closest(".sim-p").querySelector("input").value = y; peindre(); info.replaceChildren(h("b", null, y), h("span", null, t)); } }, String(y))))) : null;
    function evt() { const x = (an.etapes || []).filter(([y]) => y <= A).pop(); if (x) info.replaceChildren(h("b", null, x[0]), h("span", null, x[1])); }
    if (an) evt();
    const pts = (v.pts || []).filter(p => f.pts[p[0]]).map(p => [...f.pts[p[0]], p[1], p[2]]);
    const liste = pts.length ? reperes(svg, pts, info) : null;
    const leg = an ? [["Déjà", COUL[0]], ["Cette année-là", COUL[1]]].map(([n, c]) => [an.leg && n === "Déjà" ? an.leg : n, c]) : (v.g || []).map((g, i) => [g.n, COUL[g.c ?? i]]);
    (v.lignes || []).forEach(l => { if (l.n) leg.push([l.n, COUL[l.c || 0], 1]); });
    boite.replaceChildren(...[leg.length ? h("div", { class: "vi-leg" }, leg.map(([n, c, l]) => h("span", null, h("i", { class: l ? "li" : "", style: "background:" + c }), n))) : null, svg, regle, liste, info].filter(Boolean));
  }).catch(() => boite.replaceChildren(h("p", { class: "muted" }, "La carte s'affichera quand la tablette sera connectée à Internet.")));
  return boite;
}
function visSchema(v) {
  const info = zoneInfo("Touche un numéro pour voir l'explication."), svg = svgDe(svgBox(v.w || 400, v.h || 220, v.svg), v.titre);
  return h("div", { class: "vi-corps" }, svg, reperes(svg, v.pts, info), info);
}
function visSim(v) {
  const p = {}, sortie = h("div", { class: "sim-s" }), regl = h("div", { class: "sim-p" });
  const dessine = () => { const r = v.vue(p); sortie.replaceChildren(...[r.svg ? svgDe(r.svg, v.titre) : null, h("div", { class: "vi-info", "aria-live": "polite" }, [].concat(r.txt).map((t, i) => i ? h("span", null, rt(t)) : h("b", null, rt(t))))].filter(Boolean)); };
  v.p.forEach(q => {
    p[q.k] = q.v;
    if (q.choix) { const bs = q.choix.map((c, i) => h("button", { type: "button", "aria-pressed": String(c === q.v), onclick: () => { p[q.k] = c; bs.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j))); dessine(); } }, c)); regl.append(h("div", { class: "sim-c" }, h("span", null, q.n), h("div", { class: "seg" }, bs))); return; }
    const val = h("b"), aff = () => val.textContent = q.f ? q.f(p[q.k]) : f2(p[q.k]) + (q.u ? " " + q.u : ""); aff();
    regl.append(h("label", null, h("span", null, q.n + " : ", val), h("input", { type: "range", min: q.min, max: q.max, step: q.pas || 1, value: q.v, oninput: e => { p[q.k] = +e.target.value; aff(); dessine(); } })));
  });
  dessine();
  return h("div", { class: "vi-corps" }, sortie, regl);
}
function visTri(v) {
  const corps = h("div", { class: "vi-corps tri" }); let i = 0, ok = 0, ordre = [];
  const debut = () => { ordre = v.items.map((_, k) => k).sort(() => Math.random() - .5); i = ok = 0; pas(); };
  const pas = () => {
    if (i >= ordre.length) { corps.replaceChildren(h("p", { class: "tri-m" }, `${ok} sur ${ordre.length} du premier coup.`), h("button", { type: "button", class: "btn small", onclick: debut }, "Recommencer")); return; }
    const [txt, cat, expl] = v.items[ordre[i]], fb = h("div", { class: "vi-info", hidden: true, "aria-live": "polite" });
    const bs = v.cats.map((c, k) => h("button", { type: "button", class: "tri-c", onclick: () => {
      const juste = k === cat; if (juste) ok++; bs.forEach((b, j) => { b.disabled = true; if (j === cat) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); });
      fb.hidden = false; fb.replaceChildren(h("b", null, juste ? "Juste. " : `C'est : ${v.cats[cat]}.`), h("span", null, expl || ""), h("button", { type: "button", class: "btn small primary", onclick: () => { i++; pas(); } }, i + 1 < ordre.length ? "Suivant" : "Voir mon score"));
    } }, c));
    corps.replaceChildren(h("span", { class: "muted" }, `${i + 1} / ${ordre.length}`), h("p", { class: "tri-m" }, rt(txt)), h("div", { class: "tri-l" }, bs), fb);
  };
  debut(); return corps;
}
function visTexte(v) {
  // « [[mot|explication]] » devient un mot à toucher
  const info = zoneInfo("Touche les mots colorés."), p = h("div", { class: "vi-texte" }); let tous = [];
  v.texte.split("\n").forEach(l => p.append(h("p", null, l.split(/(\[\[.+?\]\])/).map(x => {
    const m = /^\[\[(.+?)\|(.+)\]\]$/.exec(x); if (!m) return x;
    const b = h("button", { type: "button", class: "mot", onclick: () => { tous.forEach(y => y.classList.remove("on")); b.classList.add("on", "vu"); info.replaceChildren(h("b", null, "« " + m[1] + " »"), h("span", null, m[2])); } }, m[1]); tous.push(b); return b;
  }))));
  return h("div", { class: "vi-corps" }, p, info);
}
function visArbre(v) {
  const corps = h("div", { class: "vi-corps tri" });
  const aller = (n, fil) => corps.replaceChildren(...[fil.length ? h("p", { class: "muted" }, fil.join(" → ")) : null, h("p", { class: "tri-m" }, n.q || n.r), n.ex ? h("p", { class: "vi-info" }, n.ex) : null,
    n.q ? h("div", { class: "tri-l" }, n.c.map(([t, s]) => h("button", { type: "button", class: "tri-c", onclick: () => aller(s, [...fil, t]) }, t))) : h("button", { type: "button", class: "btn small", onclick: () => aller(v.n, []) }, "Recommencer")].filter(Boolean));
  aller(v.n, []); return corps;
}
function visImage(v) {
  const img = h("div", { class: "vi-photos" }, [].concat(v.src).map((x, i) => h("img", { src: x, alt: i ? "" : v.alt, loading: "lazy", onerror: e => e.target.closest("figure")?.remove() })));
  return h("div", { class: "vi-corps vi-img" }, img, h("p", { class: "vi-n" }, v.credit), (v.q || []).map(([q, r]) => h("details", { class: "ex" }, h("summary", null, h("b", null, "Observe : "), q), h("p", null, r))));
}
function visCalli(v) {
  const F = { "Cœur": "M200 200 C60 120 80 20 150 30 C185 35 200 65 200 80 C200 65 215 35 250 30 C320 20 340 120 200 200", "Vague": "M10 120 C60 20 110 20 150 120 S250 220 290 120 S370 40 395 110", "Soleil": "M200 40 A70 70 0 1 1 199.9 40", "Pluie": "M60 15 L40 205 M130 15 L110 205 M200 15 L180 205 M270 15 L250 205 M340 15 L320 205" };
  let forme = "Cœur"; const n = "cal" + Math.random().toString(36).slice(2, 7), out = h("div");
  const ta = h("input", { type: "text", maxlength: 120, value: v.ex, "aria-label": "Ton vers", oninput: () => dessine() });
  const dessine = () => {
    const segs = F[forme].split(/(?=M)/).map(s => s.trim()), svg = svgDe(svgBox(400, 220, segs.map((d, i) => `<path id="${n}${i}" d="${d}" fill="none"/><text font-size="16" fill="${COUL[0]}"><textPath href="#${n}${i}"></textPath></text>`).join("")), "Calligramme");
    svg.querySelectorAll("textPath").forEach((t, i) => { const mots = (ta.value.trim() || "…") + "  "; t.textContent = segs.length > 1 ? (ta.value.trim().split(/\s+/).slice(i).concat(ta.value.trim().split(/\s+/).slice(0, i)).join(" ") + " ").repeat(3) : mots.repeat(Math.ceil(90 / mots.length)).slice(0, 90); });
    out.replaceChildren(svg);
  };
  const bs = Object.keys(F).map(k => h("button", { type: "button", "aria-pressed": String(k === forme), onclick: () => { forme = k; bs.forEach(b => b.setAttribute("aria-pressed", String(b.textContent === k))); dessine(); } }, k));
  dessine(); return h("div", { class: "vi-corps" }, ta, h("div", { class: "seg" }, bs), out);
}

/* ---------- Fiches des autres matières : même structure qu'avant, avec les visuels sous chaque partie ---------- */
function ficheIllustree(f, id) {
  const base = renderChapitre(f), secs = [...base.querySelectorAll(".sec-card")];
  secs.forEach((s, i) => { const vs = visuelsDe(id, i), av = s.querySelector(".ex, .img, .piege"); vs.forEach(v => av ? s.insertBefore(v, av) : s.append(v)); });
  return base;
}
function ficheChapitre(f, id) {
  if (String(id).startsWith("Mathématiques:") && Array.isArray(f?.sections)) return ficheMaths(f, id);
  return ficheIllustree(f, id);
}
