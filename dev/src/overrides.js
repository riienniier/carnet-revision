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

/* ===== Ajouter une copie : passe par Claude (pas d'IA dans l'application) ===== */
function viewAjout() {
  const s = student();
  return [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Nouvelle copie · ${s.prenom}`), h("h2", null, "Faire analyser une copie")))),
    h("div", { class: "card" }, h("ol", { class: "ul" },
      h("li", null, "Photographie toutes les pages de la copie corrigée : le sujet, les réponses et les annotations du professeur."),
      h("li", null, "Donne les photos à ton parent : il les envoie à Claude, qui analyse la copie."),
      h("li", null, "L'analyse apparaît dans « Copies » et ton tableau de bord se met à jour, avec une fiche et un test sur tes erreurs.")),
      h("div", null, h("button", { class: "btn", type: "button", onclick: () => go("copies") }, "Voir mes copies")))];
}

/* ===== Service worker (application installable, ouverture hors connexion) ===== */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
demarrer();
