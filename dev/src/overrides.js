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
  const s = student(), pages = [];
  const matSel = h("select", { "aria-label": "Matière" }, MATIERES.map(m => h("option", { value: m, selected: m === S.matiere }, m)));
  const titre = h("input", { type: "text", placeholder: "Ex. : contrôle sur Pythagore du 15 janvier", "aria-label": "Titre de l'évaluation", autocomplete: "off" });
  const note = h("input", { type: "text", placeholder: "Ex. : 13/20 (facultatif)", "aria-label": "Note obtenue", autocomplete: "off" });
  const galerie = h("div", { class: "thumbs" });
  const msg = h("p", { class: "muted" }, S.copieMsg && Date.now() - S.copieMsgAt < 15000 ? S.copieMsg : "");
  const envoyer = h("button", { class: "btn primary big", type: "button", disabled: true }, "Envoyer");
  const peint = () => {
    galerie.replaceChildren(...pages.map((p, i) => h("div", { class: "thumb" }, h("img", { src: p.url, alt: `Page ${i + 1}` }), h("button", { class: "rm", type: "button", "aria-label": `Retirer la page ${i + 1}`, onclick: () => { URL.revokeObjectURL(p.url); pages.splice(i, 1); peint(); } }, "×"))));
    envoyer.disabled = !pages.length; envoyer.textContent = pages.length ? `Envoyer ${pages.length} page${pages.length > 1 ? "s" : ""}` : "Envoyer";
    camBtn.textContent = pages.length ? `📷 Photographier la page ${pages.length + 1}` : "📷 Prendre la 1re page en photo";
  };
  async function ajouter(files) {
    if (!files.length) return; msg.textContent = "Préparation des pages…"; let rate = 0;
    for (const f of files) {
      try { for (const b of await pagesFromFile(f)) pages.push({ blob: b, url: URL.createObjectURL(b) }); }
      catch (_) { rate++; }
    }
    msg.textContent = rate ? "Un fichier n'a pas pu être lu : utilise des photos (JPEG, PNG) ou un PDF." : ""; peint();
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
      await S.db.collection("cours").add({ eleveId: sid(), genre: "copie", matiere: matSel.value, chapitre: null, titre: titre.value.trim() || "Évaluation du " + new Date().toLocaleDateString("fr-FR"), remarque: note.value.trim() ? "Note : " + note.value.trim() : "", photos: chemins, statut: "a_analyser", createdAt: new Date().toISOString() });
      pages.forEach(p => URL.revokeObjectURL(p.url)); pages.length = 0; titre.value = ""; note.value = "";
      S.copieMsgAt = Date.now(); S.copieMsg = "Envoyé ! Ton parent la transmet à Claude ; l'analyse apparaîtra ensuite dans « Copies », avec une fiche et un test sur tes erreurs.";
      msg.textContent = S.copieMsg; peint(); emit("cours");
    } catch (e) { msg.textContent = "L'envoi a échoué. Vérifie la connexion et réessaie."; envoyer.disabled = false; }
  };
  peint();
  const attente = mesCopiesEnAttente();
  return [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Nouvelle copie · ${s.prenom}`), h("h2", null, "Ajouter une copie corrigée")))),
    h("div", { class: "card" }, h("div", { class: "form-row" }, h("label", null, "Matière", matSel), h("label", null, "Note (facultatif)", note)), h("label", null, "Titre", titre), drop, galerie, h("div", null, envoyer), msg),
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
demarrer();
