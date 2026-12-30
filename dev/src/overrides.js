/* ===== Création du compte élève par le parent (remplace la version de l'artifact) ===== */
function viewStudentForm() {
  if (S.role !== "parent") return h("div", { class: "empty" }, h("h3", null, "Compte en cours de préparation"), h("p", null, "Demande à ton parent de terminer la création de ton compte."));
  const first = !S.students.length;
  const prenom = h("input", { type: "text", id: "stPrenom", placeholder: "Prénom", required: true, autocomplete: "off" });
  const classe = h("select", { id: "stClasse" }, ["5e", "4e", "3e"].map(c => h("option", { value: c, selected: c === "3e" }, c)));
  const email = h("input", { type: "email", id: "stEmail", placeholder: "Son adresse e-mail", required: true, autocomplete: "off" });
  const mdp = h("input", { type: "password", id: "stMdp", placeholder: "8 caractères minimum", required: true, autocomplete: "new-password" });
  const msg = h("p", { class: "muted" });
  const btn = h("button", { class: "btn primary", type: "submit" }, "Créer son compte");
  return h("form", { class: "card", style: "max-width:560px", onsubmit: async e => {
    e.preventDefault(); btn.disabled = true; msg.textContent = "Création du compte…";
    try {
      const r = await appelFonction("creer-eleve", { prenom: prenom.value.trim(), classe: classe.value, email: email.value.trim(), motDePasse: mdp.value });
      S.studentId = r.id; try { localStorage.setItem("cr.student", r.id) } catch (_) {}
      emit("eleves"); go("dash");
    } catch (err) { btn.disabled = false; msg.textContent = err.message || "Création impossible. Réessaie."; }
  } },
    h("h2", null, first ? "Créons le compte de l'élève" : "Ajouter un élève"),
    h("p", { class: "muted" }, "Il se connectera sur sa tablette avec cet e-mail et ce mot de passe. La classe détermine le programme de référence."),
    h("div", { class: "form-row" }, h("label", null, "Prénom", prenom), h("label", null, "Classe", classe)),
    h("div", { class: "form-row" }, h("label", null, "E-mail", email), h("label", null, "Mot de passe", mdp)),
    h("div", { class: "form-row" }, btn, !first && h("button", { class: "btn", type: "button", onclick: () => go("parent") }, "Annuler")), msg);
}

/* ===== Ajouter une copie : photos ou PDF déposés dans l'application, puis analysés par Claude ===== */
function mesCopiesEnAttente() { return (S.cours || []).filter(c => c.genre === "copie" && c.eleveId === sid()).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))); }
function viewAjout() {
  const s = student(), br = brouillon("copie"), pages = br.photos;
  const matSel = brLier(br, "matiere", selectMatiereAuto());
  const titre = brLier(br, "titre", h("input", { type: "text", placeholder: "Ex. : contrôle sur Pythagore du 15 janvier", "aria-label": "Titre de l'évaluation", autocomplete: "off" }));
  const note = brLier(br, "note", h("input", { type: "text", placeholder: "Ex. : 13/20 (facultatif)", "aria-label": "Note obtenue", autocomplete: "off" }));
  const galerie = h("div", { class: "thumbs" });
  const msg = h("p", { class: "muted" }, S.copieMsg && Date.now() - S.copieMsgAt < 15000 ? S.copieMsg : "");
  const envoyer = h("button", { class: "btn primary big", type: "button", disabled: true }, "Envoyer");
  const peint = () => {
    galerie.replaceChildren(...pages.map((p, i) => h("div", { class: "thumb" }, h("img", { src: p.url, alt: `Page ${i + 1}` }), h("button", { class: "rm", type: "button", "aria-label": `Retirer la page ${i + 1}`, onclick: () => { URL.revokeObjectURL(p.url); pages.splice(i, 1); brSauver(br); peint(); } }, "×"))));
    envoyer.disabled = !pages.length; envoyer.textContent = pages.length ? `Envoyer ${pages.length} page${pages.length > 1 ? "s" : ""}` : "Envoyer";
    camBtn.textContent = pages.length ? `📷 Photographier la page ${pages.length + 1}` : "📷 Prendre la 1re page en photo";
  };
  async function ajouter(files) {
    if (!files.length) return; msg.textContent = "Préparation des pages…"; let rate = 0;
    for (const f of files) {
      try { for (const b of await pagesFromFile(f)) pages.push({ blob: b, url: URL.createObjectURL(b) }); }
      catch (_) { rate++; }
    }
    brSauver(br);
    const texte = rate ? "Un fichier n'a pas pu être lu : utilise des photos (JPEG, PNG) ou un PDF." : "";
    // Si l'écran a été redessiné pendant la prise de vue, on redessine le nouveau
    if (galerie.isConnected) { msg.textContent = texte; peint(); } else { S.copieMsg = texte; S.copieMsgAt = Date.now(); render(); }
  }
  const camIn = h("input", { type: "file", accept: "image/*", capture: "environment", hidden: true, onchange: e => { ajouter([...e.target.files]); e.target.value = ""; } });
  const fileIn = h("input", { type: "file", accept: "image/*,application/pdf", multiple: true, hidden: true, onchange: e => { ajouter([...e.target.files]); e.target.value = ""; } });
  const camBtn = h("button", { class: "btn primary", type: "button", onclick: () => camIn.click() }, "📷 Prendre la 1re page en photo");
  const drop = h("div", { class: "drop",
    ondragover: e => { e.preventDefault(); drop.classList.add("over"); }, ondragleave: () => drop.classList.remove("over"),
    ondrop: e => { e.preventDefault(); drop.classList.remove("over"); ajouter([...(e.dataTransfer?.files || [])]); } },
    h("h3", null, "Les pages de la copie"),
    h("p", { class: "muted" }, "Photographie chaque page bien à plat et éclairée : le sujet, les réponses et les annotations du professeur. Tu peux aussi glisser des photos ou un PDF ici."),
    h("div", { class: "form-row", style: "justify-content:center" }, camBtn, h("button", { class: "btn", type: "button", onclick: () => fileIn.click() }, "Choisir des photos ou un PDF")),
    camIn, fileIn);
  envoyer.onclick = async () => {
    envoyer.disabled = true; const chemins = [];
    try {
      for (let i = 0; i < pages.length; i++) {
        msg.textContent = `Envoi de la page ${i + 1} / ${pages.length}…`;
        const path = `${sid()}/copies/${uuid()}.jpg`;
        const { error } = await sb.storage.from("copies").upload(path, pages[i].blob, { contentType: "image/jpeg" });
        if (error) throw error; chemins.push(path);
      }
      await S.db.collection("cours").add({ eleveId: sid(), genre: "copie", ...matiereEnvoyee(matSel), chapitre: null, titre: titre.value.trim() || "Évaluation du " + new Date().toLocaleDateString("fr-FR"), remarque: note.value.trim() ? "Note : " + note.value.trim() : "", photos: chemins, statut: "a_analyser", createdAt: new Date().toISOString() });
      brVider(br); titre.value = ""; note.value = "";
      S.copieMsgAt = Date.now(); S.copieMsg = "Envoyé ! Ton parent la transmet à Claude ; l'analyse apparaîtra ensuite dans « Copies », avec une fiche et un test sur tes erreurs.";
      msg.textContent = S.copieMsg; peint(); emit("cours");
    } catch (e) { msg.textContent = "L'envoi a échoué. Vérifie la connexion et réessaie."; envoyer.disabled = false; }
  };
  peint();
  const attente = mesCopiesEnAttente();
  return [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Nouvelle copie · ${s.prenom}`), h("h2", null, "Ajouter une copie corrigée")))),
    h("div", { class: "card" }, h("div", { class: "form-row" }, h("label", null, "Matière", matSel), h("label", null, "Note (facultatif)", note)), aideAuto(matSel, "la copie"), h("label", null, "Titre", titre), drop, galerie, h("div", null, envoyer), msg),
    h("p", { class: "muted", style: "font-size:.88rem" }, "L'application n'analyse pas elle-même : ton parent envoie la copie à Claude, puis relit l'analyse avant qu'elle compte dans les statistiques."),
    attente.length ? h("section", null, h("div", { class: "head" }, h("h2", null, "Copies envoyées")), h("div", { class: "grid g2" }, attente.map(c => carteCours(c, false)))) : null,
    h("div", null, h("button", { class: "btn", type: "button", onclick: () => go("copies") }, "Voir mes copies analysées"))].filter(Boolean);
}

const _viewCopiesBase = viewCopies;
viewCopies = function () {
  const out = [].concat(_viewCopiesBase()), att = mesCopiesEnAttente().filter(c => c.statut !== "integre");
  if (myEvals().length && out[0]?.children?.[1]) out[0].insertBefore(h("div", { class: "card ajout-copie" },
    h("div", null, h("h3", null, "Une nouvelle copie corrigée ?"), h("p", { class: "muted" }, "Photographie-la ou ajoute des photos / un PDF : elle sera analysée le soir même.")),
    h("button", { class: "btn primary", type: "button", onclick: () => go("ajout") }, "📷 Ajouter une copie")), out[0].children[1]);
  if (att.length) out.splice(1, 0, h("div", { class: "card" }, h("h3", null, `En attente d'analyse (${att.length})`), h("div", { class: "grid g2" }, att.map(c => carteCours(c, S.role === "parent")))));
  return out;
};


/* ===== Accueil : vue « Toutes les matières » (statistique globale) ===== */
try { S.tout = localStorage.getItem("cr.tout") === "1"; } catch (_) { S.tout = false; }
function setTout(v) { S.tout = v; try { localStorage.setItem("cr.tout", v ? "1" : "0"); } catch (_) {} }
function pourMatiere(m, fn) { const avant = S.matiere; S.matiere = m; try { return fn(); } finally { S.matiere = avant; } }
function ouvrirMatiere(m, vue, param) { setTout(false); S.matiere = m; try { localStorage.setItem("cr.matiere", m); } catch (_) {} go(vue || "dash", param ?? null); }

const _renderChromeBase = renderChrome;
renderChrome = function () {
  _renderChromeBase();
  const ancien = document.getElementById("matSel"); if (!ancien) return;
  const surAccueil = S.view === "dash", tout = surAccueil && S.tout;
  const sel = h("select", { id: "matSel", "aria-label": "Matière", onchange: e => {
      const v = e.target.value;
      if (v === "__tout") { setTout(true); go("dash"); return; }
      setTout(false); S.matiere = v; try { localStorage.setItem("cr.matiere", v); } catch (_) {}
      go(S.view === "copie" ? "copies" : S.view);
    } },
    surAccueil ? h("option", { value: "__tout", selected: tout }, "Toutes les matières") : null,
    MATIERES.map(m => h("option", { value: m, selected: !tout && m === S.matiere }, m)));
  ancien.replaceWith(sel);
};

const _viewDashBase = viewDash;
viewDash = function () { return S.tout ? viewDashTout() : _viewDashBase(); };

function viewDashTout() {
  const s = student(), out = [];
  const parMat = MATIERES.map(m => pourMatiere(m, () => {
    const ev = myEvals(), st = competenceStats(), notes = ev.map(on20).filter(x => x != null);
    const evaluees = comps().filter(c => st[c.id].level != null);
    return { m, ev, st, avg: notes.length ? notes.reduce((a, b) => a + b, 0) / notes.length : null,
      evaluees, acquises: evaluees.filter(c => st[c.id].level >= 2).length,
      faibles: priorities(st).map(c => ({ c, x: st[c.id], m })) };
  }));
  const tous = parMat.flatMap(p => p.ev).sort((a, b) => String(b.date || b.createdAt || "").localeCompare(String(a.date || a.createdAt || "")));
  out.push(h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `${s.classe} · toutes les matières · vue d'ensemble`), h("h2", null, `Où en est ${s.prenom}`)))));
  if (!tous.length) { out.push(h("div", { class: "empty" }, h("h3", null, "Aucune copie pour l'instant"), h("p", null, "Les statistiques apparaîtront dès la première copie analysée."))); return out; }
  const avecNote = parMat.filter(p => p.avg != null);
  const generale = avecNote.length ? avecNote.reduce((a, p) => a + p.avg, 0) / avecNote.length : null;
  const evalTot = parMat.reduce((a, p) => a + p.evaluees.length, 0), acqTot = parMat.reduce((a, p) => a + p.acquises, 0);
  out.push(h("div", { class: "grid g4" },
    h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Copies analysées"), h("span", { class: "big" }, tous.length)),
    h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Moyenne générale"), h("span", { class: "big" }, fmt(generale), h("small", null, " / 20"))),
    h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Compétences en cours ou acquises"), h("span", { class: "big" }, acqTot, h("small", null, ` / ${evalTot} évaluées`))),
    h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Matières évaluées"), h("span", { class: "big" }, avecNote.length, h("small", null, ` / ${MATIERES.length}`)))));

  // Moyenne par matière
  const lignes = parMat.filter(p => p.ev.length).sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));
  const couleur = v => v == null ? "var(--muted)" : v < 10 ? "var(--red, #d64545)" : v < 14 ? "#e0a23a" : "#2f9e5b";
  const matCard = h("div", { class: "card" }, h("h3", null, "Moyenne par matière"),
    h("div", { class: "bars" }, lignes.map(p => h("div", { class: "bar-row", style: "cursor:pointer", role: "button", tabindex: "0", title: "Ouvrir " + p.m, onclick: () => ouvrirMatiere(p.m) },
      h("span", null, p.m, h("small", { class: "muted" }, ` · ${p.ev.length} copie${p.ev.length > 1 ? "s" : ""}`)),
      h("div", { class: "bar-track" }, h("div", { class: "bar-fill", style: `width:${(p.avg ?? 0) / 20 * 100}%;background:${couleur(p.avg)}` })),
      h("span", { class: "num" }, fmt(p.avg))))),
    h("p", { class: "muted", style: "font-size:.85rem" }, "Moyenne des copies ramenées sur 20. La moyenne générale est la moyenne des matières (comme un bulletin). Touchez une matière pour l'ouvrir."));

  // Erreurs, toutes matières
  const errs = {}; for (const e of tous) for (const q of e.questions || []) { const t = q.typeErreur; if (t && t !== "aucune") errs[t] = (errs[t] || 0) + 1; }
  const er = Object.entries(errs).sort((a, b) => b[1] - a[1]);
  const errCard = h("div", { class: "card" }, h("h3", null, "Erreurs les plus fréquentes (toutes matières)"));
  if (er.length) { const mx = er[0][1]; errCard.append(h("div", { class: "bars" }, er.slice(0, 7).map(([t, n]) => h("div", { class: "bar-row" }, h("span", null, t), h("div", { class: "bar-track" }, h("div", { class: "bar-fill", style: `width:${n / mx * 100}%` })), h("span", { class: "num muted" }, n))))); }
  else errCard.append(h("p", { class: "muted" }, "Pas d'erreur relevée."));
  errCard.append(sparkCard(tous));

  // Priorités transversales
  const prio = parMat.flatMap(p => p.faibles).sort((a, b) => (a.x.avg - b.x.avg) || (b.x.lost - a.x.lost) || (b.x.n - a.x.n)).slice(0, 3);
  const pr = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Axes d'amélioration, toutes matières"), h("h2", null, "Les priorités du moment"))));
  if (prio.length) pr.append(h("div", { class: "grid g3" }, prio.map(({ c, x, m }, i) => h("div", { class: "card prio" }, h("span", { class: "n" }, i + 1),
    h("span", { class: "eyebrow" }, m), h("h3", null, c.label),
    h("p", { class: "muted" }, `${x.n} observation${x.n > 1 ? "s" : ""}${x.lost ? ` · ${fmt(x.lost)} pts perdus` : ""}`),
    h("div", { style: "display:flex;gap:8px;align-items:center;flex-wrap:wrap" }, chip(x.level), h("button", { class: "link", type: "button", onclick: () => ouvrirMatiere(m, "reviser", c.id) }, "Réviser →"))))));
  else pr.append(h("p", { class: "muted" }, "Aucune compétence en difficulté sur les copies analysées."));
  out.push(pr);
  out.push(h("div", { class: "grid g2" }, matCard, errCard));

  // Profil transversal : même savoir-faire dans plusieurs matières
  const dom = {};
  for (const p of parMat) for (const c of COMPETENCES.filter(k => k.mat === p.m)) { const x = p.st[c.id]; if (!x || !x.n) continue; const d = dom[c.label] || (dom[c.label] = { sum: 0, n: 0, mats: new Set() }); d.sum += x.sum; d.n += x.n; d.mats.add(p.m); }
  const trans = Object.entries(dom).map(([l, d]) => ({ l, avg: d.sum / d.n, lv: levelOf(d.sum / d.n), mats: [...d.mats] })).sort((a, b) => a.avg - b.avg);
  if (trans.length) out.push(h("div", { class: "card" }, h("h3", null, "Savoir-faire communs à plusieurs matières"),
    h("div", { class: "comp-list" }, trans.map(t => h("div", { class: "comp-row" }, h("span", null, t.l, h("br"), h("small", { class: "muted" }, t.mats.join(", "))), chip(t.lv), meter(t.lv)))),
    h("p", { class: "muted", style: "font-size:.85rem" }, "Exemple : « Rédiger une réponse » regroupe l'histoire-géo, les sciences et les maths.")));

  out.push(h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Archive"), h("h2", null, "Dernières copies"))), h("div", { class: "grid g2" }, tous.slice(0, 6).map(evalItem))));
  return out;
}

/* ===== Service worker (application installable, ouverture hors connexion) ===== */
if ("serviceWorker" in navigator) {
  // Mise à jour automatique : dès qu'une nouvelle version est installée, la page se recharge une fois.
  const avaitUnSw = !!navigator.serviceWorker.controller; let recharge = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (avaitUnSw && !recharge) { recharge = true; location.reload(); } });
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(reg => {
    reg.update().catch(() => {});
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {}));
}
/* Fiche courte (30/12/2026) : le gras est rendu et « 1) … 2) … » devient une liste, un point par ligne */
function texteFiche(t) {
  const m = String(t || "").split(/(?:^|\s+)(\d+)\)\s+/);
  let n = 0;
  const suite = m.length >= 5 && m.every((x, i) => i % 2 === 0 || Number(x) === ++n);
  if (!suite) return [h("p", null, rt(t || ""))];
  return [m[0].trim() ? h("p", null, rt(m[0])) : null, h("ol", { class: "points-fiche" }, m.filter((x, i) => i && i % 2 === 0).map(x => h("li", null, rt(x))))];
}
function renderFiche(f) {
  f = f || {};
  return h("div", { class: "fiche" },
    f.objectif ? h("p", null, h("b", null, "Objectif : "), rt(f.objectif)) : null,
    f.rappel ? h("p", null, rt(f.rappel)) : null,
    (f.regles || []).map(r => h("div", { class: "rule-card" }, h("h4", null, rt(r.titre || "")), ...texteFiche(r.texte), r.exemple ? h("p", { class: "ex" }, rt(r.exemple)) : null)),
    (f.erreurs || []).length ? h("div", { style: "display:flex;flex-direction:column;gap:8px" }, h("h4", null, "Tes erreurs, corrigées"), f.erreurs.map(e => h("div", { class: "duo" },
      h("div", { class: "his" }, h("span", { class: "eyebrow" }, "Dans ta copie"), h("p", null, rt(e.constat || ""))), h("div", { class: "exp" }, h("span", { class: "eyebrow" }, "Ce qu'il fallait"), h("p", null, rt(e.correction || "")))))) : null,
    (f.methode || []).length ? h("div", null, h("h4", null, "La méthode"), h("ol", { class: "points-fiche" }, f.methode.map(m => h("li", null, rt(String(m).replace(/^\d+\.\s+/, "")))))) : null,
    f.exercice ? h("details", { class: "ex" }, h("summary", { style: "cursor:pointer" }, h("b", null, "Exercice : "), rt(f.exercice.consigne || "")), h("p", { style: "margin-top:6px" }, h("b", null, "Corrigé : "), rt(f.exercice.corrige || ""))) : null);
}

demarrer();
