/* ===== Connexion à Supabase : remplace les services de l'artifact Claude ===== */
const SB_URL = "https://smbwbvixscqlqabrlkgj.supabase.co";
const SB_KEY = "sb_publishable_xe6BhmBZOFgviChBj_xBpw_AaJBVKbw";
const sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "carnet-auth" } });
const AUTH = { user: null };
const PRIX = { "claude-sonnet-5-5": [2, 10], "claude-haiku-5-5": [0.1, 0.5] }; // $ par million de jetons (entrée, sortie)

function uuid() { return crypto.randomUUID(); }
const LISTENERS = {};
function emit(coll) { (LISTENERS[coll] || []).forEach(fn => fn()); }
async function loadColl(coll) {
  if (coll === "eleves") {
    const { data, error } = await sb.from("eleves").select("id,prenom,classe,parent_id").order("created_at");
    if (error) throw error;
    return data.map(r => ({ id: r.id, prenom: r.prenom, classe: r.classe, parentId: r.parent_id }));
  }
  const { data, error } = await sb.from("docs").select("id,data").eq("coll", coll).order("created_at").limit(5000);
  if (error) throw error;
  return data.map(r => ({ ...r.data, id: r.id }));
}
const err = e => ({ code: e?.code || "erreur" });
const dbShim = {
  collection(coll) {
    return {
      async add(obj) {
        if (coll === "eleves") throw { code: "parent_only" };
        const id = uuid();
        const { error } = await sb.from("docs").insert({ coll, id, eleve_id: obj.eleveId, data: obj });
        if (error) throw err(error);
        emit(coll); return { id };
      },
      onSnapshot(ok, ko) {
        const run = () => loadColl(coll)
          .then(docs => ok({ docs: docs.map(d => ({ id: d.id, data: () => { const { id, ...r } = d; return r; } })) }))
          .catch(e => ko && ko(e));
        (LISTENERS[coll] = LISTENERS[coll] || []).push(run); run();
      }
    };
  },
  doc(path) {
    const [coll, id] = path.split("/");
    return {
      async set(obj) {
        const { error } = await sb.from("docs").upsert({ coll, id, eleve_id: obj.eleveId, data: obj, updated_at: new Date().toISOString() });
        if (error) throw err(error);
        if (coll !== "progres") emit(coll);
      },
      async delete() {
        const { error } = await sb.from("docs").delete().eq("coll", coll).eq("id", id);
        if (error) throw err(error);
        emit(coll);
      }
    };
  }
};
const assetsShim = {
  async upload(blob) {
    const path = `${S.studentId}/${uuid()}.jpg`;
    const { error } = await sb.storage.from("copies").upload(path, blob, { contentType: "image/jpeg" });
    if (error) throw { code: "upload" };
    return { id: path };
  },
  async delete(id) { await sb.storage.from("copies").remove([id]); }
};
const BLOBS = {};
function blobUrl(id) {
  if (!id) return "";
  if (BLOBS[id]) return BLOBS[id];
  if (BLOBS[id] === undefined) {
    BLOBS[id] = null;
    sb.storage.from("copies").createSignedUrl(id, 3600).then(({ data }) => { if (data) { BLOBS[id] = data.signedUrl; render(); } });
  }
  return "";
}
async function b64(blob) {
  const buf = new Uint8Array(await blob.arrayBuffer()); let s = "";
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(s);
}
async function appelFonction(nom, corps, signal) {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) throw { code: "not_granted" };
  let r;
  try {
    r = await fetch(`${SB_URL}/functions/v1/${nom}`, {
      method: "POST", signal,
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + session.access_token, apikey: SB_KEY },
      body: JSON.stringify(corps)
    });
  } catch (e) { throw { code: e?.name === "AbortError" ? "cancelled" : "reseau" }; }
  let j = {}; try { j = await r.json(); } catch (_) {}
  if (!r.ok) throw { code: j.code || "erreur", message: j.erreur };
  return j;
}
const sampleShim = {
  async limits() { return { images: { maxCount: 12 } }; },
  async json(prompt, opts = {}) {
    const images = opts.images ? await Promise.all(opts.images.map(b64)) : [];
    const nature = opts.images ? "analyse de copie" : (opts.modelTier === "complex" ? "fiche" : "fiche ou test ciblé");
    const j = await appelFonction("ia", { prompt, images, tier: opts.modelTier === "complex" ? "complex" : "default", eleveId: S.studentId, nature }, opts.signal);
    return j.data;
  }
};
// Pas d'appel direct à l'IA depuis l'application : le contenu est préparé avec Claude par le parent.
window.claude = { use: async n => ({ db: dbShim, assets: assetsShim }[n] || null) };
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.ready) Object.keys(LISTENERS).forEach(emit); });

/* ===== Écran de connexion ===== */
function showLogin(msg) {
  document.body.classList.add("logged-out");
  const email = h("input", { type: "email", id: "lgEmail", autocomplete: "username", placeholder: "Adresse e-mail", required: true });
  const mdp = h("input", { type: "password", id: "lgMdp", autocomplete: "current-password", placeholder: "Mot de passe", required: true });
  const info = h("p", { class: "muted" }, msg || "");
  const btn = h("button", { class: "btn primary big", type: "submit" }, "Se connecter");
  const form = h("form", { class: "card login", onsubmit: async e => {
    e.preventDefault(); btn.disabled = true; info.textContent = "Connexion…";
    const { error } = await sb.auth.signInWithPassword({ email: email.value.trim(), password: mdp.value });
    if (error) { btn.disabled = false; info.textContent = "E-mail ou mot de passe incorrect."; return; }
    location.reload();
  } },
    h("span", { class: "logo-big", "aria-hidden": "true" }),
    h("h2", null, "Carnet de révision"),
    h("p", { class: "muted" }, "Connecte-toi pour retrouver tes fiches, tes tests et tes progrès."),
    h("label", null, "E-mail", email), h("label", null, "Mot de passe", mdp), btn,
    h("div", { class: "login-ou" }, h("span", null, "ou, sans mot de passe")),
    h("button", { class: "btn big", type: "button", onclick: async e => {
      const b = e.currentTarget, adr = email.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(adr)) { info.textContent = "Écris d'abord ton adresse e-mail ci-dessus."; email.focus(); return; }
      b.disabled = true; info.textContent = "Envoi du lien…";
      const { error } = await sb.auth.signInWithOtp({ email: adr, options: { shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname } });
      b.disabled = false;
      info.textContent = error
        ? (/rate|seconds/i.test(error.message || "") ? "Trop de demandes : attends quelques minutes puis réessaie." : "Impossible d'envoyer le lien. Vérifie l'adresse e-mail.")
        : "C'est envoyé ! Ouvre l'e-mail « Magic Link » reçu sur cette adresse, sur cette tablette, et touche le lien : tu seras connecté. Pense à regarder dans les courriers indésirables.";
    } }, "Recevoir un lien de connexion par e-mail"),
    info,
    h("p", { class: "ai-note" }, "Les fiches, les tests et les analyses de copies sont rédigés par une intelligence artificielle (Claude, d'Anthropic), pas par un professeur. Ils peuvent contenir des erreurs."));
  document.getElementById("view").replaceChildren(form);
}

async function demarrer() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { showLogin(); return; }
  AUTH.user = session.user;
  const { data: moi } = await sb.from("eleves").select("id").eq("id", session.user.id).maybeSingle();
  S.role = moi ? "eleve" : "parent";
  if (S.role === "eleve") S.studentId = session.user.id;
  document.body.classList.add("role-" + S.role);
  sb.auth.onAuthStateChange(ev => { if (ev === "SIGNED_OUT") location.reload(); });
  boot();
}

/* ===== Pied de page : transparence sur l'IA ===== */
function footer() {
  return h("footer", { class: "foot" },
    h("p", { class: "ai-note" }, "Contenus rédigés par une intelligence artificielle (Claude, d'Anthropic) : ils peuvent contenir des erreurs. En cas de doute, demande à ton professeur."),
    h("button", { class: "link", type: "button", onclick: () => sb.auth.signOut() }, "Se déconnecter"));
}

/* ===== Espace parent ===== */
function viewParent() {
  const out = [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Réservé au parent"), h("h2", null, "Espace parent"))))];
  // Comptes
  const comptes = h("div", { class: "card" }, h("h3", null, "Comptes élèves"));
  S.students.forEach(s => {
    const msg = h("span", { class: "muted" });
    const pw = h("input", { type: "password", autocomplete: "new-password", placeholder: "Nouveau mot de passe (8 caractères min.)", "aria-label": `Nouveau mot de passe de ${s.prenom}` });
    comptes.append(h("div", { class: "entree" }, h("div", null, h("b", null, s.prenom), h("span", { class: "muted" }, " · " + s.classe)),
      h("details", null, h("summary", { class: "link" }, "Changer son mot de passe"),
        h("div", { class: "form-row" }, pw, h("button", { class: "btn small", type: "button", onclick: async () => {
          msg.textContent = "…";
          try { await appelFonction("creer-eleve", { action: "mdp", eleveId: s.id, motDePasse: pw.value }); msg.textContent = "Mot de passe changé."; pw.value = ""; }
          catch (e) { msg.textContent = e.message || "Changement impossible."; }
        } }, "Enregistrer"), msg))));
  });
  comptes.append(h("button", { class: "btn", type: "button", onclick: () => go("eleve") }, "+ Ajouter un élève"));
  out.push(comptes);
  // Contenu disponible
  const MAT = ["Français","Mathématiques","Physique-chimie","SVT","Technologie","Histoire-géographie-EMC","Anglais","Italien"];
  const chap = S.revs.filter(r => r.type === "chapitre");
  out.push(h("div", { class: "card" }, h("h3", null, "Contenu disponible"),
    h("p", { class: "muted" }, "Les fiches et les analyses sont préparées avec Claude dans ton projet « suivi scolaire raphael », puis déposées ici automatiquement."),
    h("div", { class: "tbl" }, h("table", null, h("thead", null, h("tr", null, ["Matière", "Fiches du programme", "Copies analysées", "Tests faits"].map(t => h("th", null, t)))),
      h("tbody", null, MAT.map(m => h("tr", null, h("td", null, m),
        h("td", { class: "n" }, String(chap.filter(r => r.matiere === m).length)),
        h("td", { class: "n" }, String(S.evals.filter(e => (e.matiere || "Français") === m).length)),
        h("td", { class: "n" }, String(S.results.filter(r => (COMP[r.competence] || {}).mat === m).length)))))))));
  out.push(h("div", { class: "card" }, h("h3", null, "Faire analyser une copie"), h("ol", { class: "ul" },
    h("li", null, "Photographie toutes les pages de la copie corrigée (sujet, réponses, annotations)."),
    h("li", null, "Envoie les photos à Claude dans le projet « suivi scolaire raphael » en écrivant : « analyse cette copie et ajoute-la à l'application »."),
    h("li", null, "Le tableau de bord et une fiche ciblée sur ses erreurs apparaissent ici quelques minutes après."))));
  // Cadre
  out.push(h("div", { class: "card" }, h("h3", null, "Sécurité et confidentialité"), h("ul", { class: "ul" },
    h("li", null, "L'élève n'est jamais en contact direct avec une IA : les contenus sont préparés par le parent avec Claude, puis déposés dans l'application."),
    h("li", null, "Les données et les photos de copies sont stockées en France (Supabase, région Paris). Seuls l'élève et son parent y ont accès."),
    h("li", null, "L'élève voit sur chaque écran que les contenus sont produits par une IA."))));
  out.push(h("button", { class: "btn", type: "button", onclick: () => sb.auth.signOut() }, "Se déconnecter"));
  return out;
}
