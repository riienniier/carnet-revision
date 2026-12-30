"""Construit l'application web à partir du prototype (artifact) + les fichiers de src/."""
import re, pathlib, json

ROOT = pathlib.Path(__file__).parent
proto = (ROOT / "proto.html").read_text(encoding="utf-8")
lines = proto.split("\n")

# --- CSS : style inline de la 1re ligne + bloc <style> principal
first_css = re.search(r"<style>(.*?)</style>", lines[0], re.S).group(1)
start = next(i for i, l in enumerate(lines) if l.strip() == "<style>")
end = next(i for i in range(start, len(lines)) if lines[i].strip() == "</style>")
css = first_css + "\n" + "\n".join(lines[start + 1:end])

# --- Script principal
s0 = next(i for i, l in enumerate(lines) if l.strip() == "<script>")
s1 = max(i for i, l in enumerate(lines) if l.strip() == "</script>")
js = "\n".join(lines[s0 + 1:s1])

def rep(src, old, new, count=1):
    n = src.count(old)
    assert n == count, f"{n} occurrences pour: {old[:80]}"
    return src.replace(old, new)

# Démarrage différé jusqu'à la connexion
js = rep(js, "(async function boot(){", "async function boot(){")
js = js[: js.rstrip().rfind("})();")] + "}\n"
# Onglet Parent et icône
js = rep(js, "const ICONS={", "const ICONS={parent:'<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 4-6 8-6s8 2 8 6\"/>',")
js = rep(js, "tabs.replaceChildren(...TABS.map(", "tabs.replaceChildren(...(S.role===\"parent\"?TABS.concat([[\"parent\",\"Parent\"]]):TABS).map(")
js = rep(js, '["dash","copies","reviser","programme"].includes(nv[0])', '["dash","copies","reviser","programme","parent"].includes(nv[0])')
# Ajouter un élève : réservé au parent
js = rep(js, 'h("option",{value:"__new"},"+ Ajouter un élève")', 'S.role==="parent"?h("option",{value:"__new"},"+ Ajouter un élève"):null')
# Vue parent + pied de page
js = rep(js, "  if(!S.students.length||S.view===\"eleve\"){", "  if(S.view===\"parent\"&&S.role===\"parent\"&&S.students.length){v.replaceChildren(...viewParent(),footer());return;}\n  if(!S.students.length||S.view===\"eleve\"){")
js = rep(js, "v.replaceChildren(...[].concat((map[S.view]||viewDash)()));", "v.replaceChildren(...[].concat((map[S.view]||viewDash)()),footer());")
# Message si la base ne répond pas
js = re.sub(r'if\(!S\.db\)\{v\.replaceChildren\(h\("div",\{class:"empty"\},h\("h3",null,"Le carnet s\'ouvre dans Claude"\).*?return;\}',
            lambda m: 'if(!S.db){v.replaceChildren(h("div",{class:"empty"},h("h3",null,"Connexion impossible"),h("p",null,"Vérifie la connexion internet puis rouvre l\'application.")));return;}', js, count=1, flags=re.S)
assert "Le carnet s'ouvre dans Claude" not in js
# Photos des copies : liens signés Supabase
js = rep(js, '"/_blob/"+id', "blobUrl(id)", count=2)
js = js.replace("Les pages sont lues par Claude avec votre compte.", "Les pages sont lues par l'IA (Claude, d'Anthropic).")

# Mode sans API : le contenu est déposé par Claude (projet claude.ai) via Supabase
js = rep(js, 'f?h("button",{class:"btn small",type:"button",onclick:gen},"Nouvelle version"):null', 'null')
js = rep(js, 'f?null:h("div",null,h("button",{class:"btn primary",type:"button",onclick:gen},"Créer la fiche"))', 'f?null:h("p",{class:"notice"},"Cette fiche n\'est pas encore prête. Elle sera ajoutée avec Claude par ton parent.")')
js = rep(js, 'h("span",{class:"chip cn"},"À créer")', 'h("span",{class:"chip cn"},"À venir")')
js = rep(js, 'panel.append(gen);', 'if(S.sample)panel.append(gen);')
js = rep(js, '["ajout","Scanner"],', '')
js = js.replace("La génération par l'IA n'est pas disponible dans cette vue.", "Les fiches et les tests sont préparés avec Claude par ton parent.")


# ===== Modules du 16/12/2026 (soir) : Dictées, Mes cours, Annales =====
js = rep(js, '["reviser","Réviser"],["programme","Programme"]]', '["reviser","Réviser"],["planning","Planning"],["prepa","Prépa"],["culture","Culture"],["numerique","Numérique"],["dictee","Dictées"],["cours","Mes cours"],["programme","Programme"]]')
js = rep(js, "const ICONS={", "const ICONS={numerique:'<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8\"/><path d=\"M12 16v4\"/>',culture:'<path d=\"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\"/><path d=\"M4 21V5\"/><path d=\"M9 7h6\"/>',prepa:'<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M7 10.5v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5\"/>',planning:'<rect x=\"3\" y=\"4\" width=\"5\" height=\"16\" rx=\"1\"/><rect x=\"10\" y=\"4\" width=\"5\" height=\"10\" rx=\"1\"/><rect x=\"17\" y=\"4\" width=\"4\" height=\"13\" rx=\"1\"/>',dictee:'<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>',cours:'<path d=\"M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>',")
js = rep(js, '["dash","copies","reviser","programme","parent"].includes(nv[0])', '["dash","copies","reviser","programme","parent","dictee","cours","planning","prepa","culture","numerique"].includes(nv[0])')
js = rep(js, "programme:viewProgramme};", "programme:viewProgramme,dictee:viewDictee,cours:viewCours,planning:viewPlanning,prepa:viewPrepa,culture:viewCulture,numerique:viewNumerique};")
js = rep(js, 'const revs=myRevs().filter(r=>r.competence===c.id&&r.type!=="chapitre");', 'const revs=myRevs().filter(r=>r.competence===c.id&&r.type!=="chapitre"&&r.type!=="annale");')
js = rep(js, "let pending=5;", "let pending=7;")
js = rep(js, 'sub("progres","progress",true);', 'sub("progres","progress",true);sub("dictees","dictees",true);sub("cours","cours");')
js = rep(js, 'const modes=h("div",{class:"seg"},[["prog","Programme de 3e"],["perso","Mes points faibles"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String(prog===(k==="prog")),',
             'const rm=["perso","brevet","interro"].includes(S.revMode)?S.revMode:"prog";const modes=h("div",{class:"seg"},[["prog","Programme de 3e"],["interro","Interro adaptée"],["brevet","Sujets du brevet"],["perso","Mes points faibles"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String(rm===k),')
js = rep(js, "if(prog)return viewProgrammeComplet(s,modes);", "if(rm===\"interro\")return viewInterro(s,modes);if(rm===\"brevet\")return viewAnnales(s,modes);if(prog)return viewProgrammeComplet(s,modes);")
js = rep(js, 'if(f){panel.append(h("div",{class:"card"},renderChapitre(f.contenu)));', 'if(f){if((f.contenu?.enClasse||[]).length)panel.append(carteEnClasse(f));if((f.contenu?.videos||[]).length||S.role===\"parent\")panel.append(carteVideos(f));const co=carteOfficiel(f);if(co)panel.append(co);panel.append(h("div",{class:"card"},ficheChapitre(f.contenu,c.id)));')

# ===== 23/12/2026 : écriture mathématique dans les quiz, visuels, récré, conversations =====
js = rep(js, 'h("button",{type:"button",id:`${r.id}_${i}_${j}`},t)', 'h("button",{type:"button",id:`${r.id}_${i}_${j}`},rt(t))')
js = rep(js, 'a.ok?null:`Réponse : ${opts[good]}.`', 'a.ok?null:h("span",null,"Réponse : ",rt(String(opts[good]).replace(/\\.$/,"")),". ")')
js = rep(js, 'a.ok?null:`Réponse attendue : ${acc[0]}.`', 'a.ok?null:h("span",null,"Réponse attendue : ",rt(acc[0]),". ")')
js = rep(js, 'return h("p",{class:"fb "+(ok?"ok":"ko")},h("b",null,ok?"Juste. ":"Pas tout à fait. "),extra?extra+" ":null,', 'return h("p",{class:"fb "+(ok?"ok":"ko")},h("b",null,ok?"Juste. ":"Pas tout à fait. "),extra||null," ",')
js = rep(js, 'autocapitalize:"off",spellcheck:"false","aria-label":"Ta réponse"', 'autocapitalize:acc.every(x=>/^[A-Z]{1,4}$/.test(x))?"characters":"off",spellcheck:"false","aria-label":"Ta réponse"')
js = rep(js, 'h("span",null,`${n+1}. `,items[k])', 'h("span",null,`${n+1}. `,rt(items[k]))')
js = rep(js, 'disabled:!!(a||pick.includes(k))},items[k])', 'disabled:!!(a||pick.includes(k))},rt(items[k]))')
js = rep(js, '["planning","Planning"],', '["planning","Planning"],["recre","Récré"],')
js = rep(js, '["cours","Mes cours"],', '["cours","Mes cours"],["cahier","Cahier"],')
js = rep(js, "const ICONS={", "const ICONS={cahier:'<path d=\"M6 3h13v18H6zM6 3v18M9.5 8h6M9.5 12h6M9.5 16h4\"/>',recre:'<path d=\"M10 3h4v3a2 2 0 1 0 4 0h3v5h-2a2 2 0 1 0 0 4h2v6h-6v-2a2 2 0 1 0-4 0v2H4v-6h2a2 2 0 1 0 0-4H4V6h6z\"/>',")
js = rep(js, '"prepa","culture","numerique"].includes(nv[0])', '"prepa","culture","numerique","recre","cahier"].includes(nv[0])')
js = rep(js, "numerique:viewNumerique};", "numerique:viewNumerique,recre:viewRecre,cahier:viewCahier};")
js = rep(js, 'const rm=["perso","brevet","interro"].includes(S.revMode)?S.revMode:"prog";', 'const lv=S.matiere==="Anglais"||S.matiere==="Italien",rm=["perso","brevet","interro"].concat(lv?["conv"]:[]).includes(S.revMode)?S.revMode:"prog";')
js = rep(js, '[["prog","Programme de 3e"],["interro","Interro adaptée"]', '[["prog","Programme de 3e"],...(lv?[["conv","Conversation"]]:[]),["interro","Interro adaptée"]')
js = rep(js, 'if(rm==="interro")return viewInterro(s,modes);', 'if(rm==="conv")return viewConversation(s,modes);if(rm==="interro")return viewInterro(s,modes);')

shim = (ROOT / "src/shim.js").read_text(encoding="utf-8")
over = (ROOT / "src/overrides.js").read_text(encoding="utf-8")
extras = (ROOT / "src/extras.js").read_text(encoding="utf-8") + "\n\n" + (ROOT / "src/planning.js").read_text(encoding="utf-8") + "\n\n" + (ROOT / "src/officiel.js").read_text(encoding="utf-8") + "\n\n" + (ROOT / "src/prepa.js").read_text(encoding="utf-8") + "\n\n" + (ROOT / "src/culture.js").read_text(encoding="utf-8") + "\n\n" + (ROOT / "src/numerique.js").read_text(encoding="utf-8")
for _f in ["maths", "visuels", "visuels-data", "visuels-images", "defis", "conversation", "banque", "cahier"]:
    extras += "\n\n" + (ROOT / f"src/{_f}.js").read_text(encoding="utf-8")
app_js = js + "\n\n" + shim + "\n\n" + extras + "\n\n" + over

extra_css = """
.ajout-copie{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;text-align:left;margin-bottom:14px}
.ajout-copie h3{margin:0}

.kanban{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:start}
@media (max-width:900px){.kanban{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.kanban{grid-template-columns:1fr}}
.kcol{background:var(--none-soft,#f2f2f7);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:10px;min-height:120px}
.khead{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:.92rem;padding:2px 4px}
.kcard{background:#fff;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:6px;box-shadow:0 1px 2px rgba(0,0,0,.06);border-left:4px solid var(--tint)}
.kcard.today{outline:2px solid var(--tint);outline-offset:-2px}
.kcard.ctl{border-left-color:#ff9500}
.kcard.done{opacity:.62}
.kmeta{display:flex;gap:8px;flex-wrap:wrap;font-size:.78rem;color:var(--muted)}
.kact{display:flex;gap:6px;flex-wrap:wrap}
.kmove{display:flex;gap:14px;flex-wrap:wrap;font-size:.88rem}
.plan-nav{align-items:center;gap:10px;margin-top:6px}
button.chip{border:0;cursor:pointer;font:inherit;font-size:.8rem}
.pourquoi{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}
.edt{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:10px}
@media (max-width:700px){.edt{grid-template-columns:1fr}}
.edt-j{display:flex;flex-direction:column;gap:4px;text-transform:none}
.edt-j>b{text-transform:capitalize}
.edt-c{font-size:.82rem;background:var(--none-soft,#f2f2f7);border-radius:8px;padding:4px 6px}
.edt-c.autre{opacity:.6}

/* ===== Application : connexion, pied de page ===== */
#addBtn{display:none}
.side button{flex:none}
body.logged-out .appbar,body.logged-out nav.tabs{display:none}
.login{max-width:420px;margin:8vh auto 0;align-items:stretch;text-align:left;gap:14px}
.login label{display:flex;flex-direction:column;gap:4px;font-size:.85rem;font-weight:600;color:var(--muted)}
input[type=email],input[type=password]{border:0;border-radius:10px;background:var(--none-soft);font-size:16px;min-height:44px;padding:8px 12px;color:var(--ink);min-width:0}
.login input{font-size:16px;color:var(--ink)}
.login-ou{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:.82rem}
.login-ou::before,.login-ou::after{content:"";flex:1;height:1px;background:var(--line,#e5e5ea)}
.logo-big{width:64px;height:64px;border-radius:16px;background:var(--tint);box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.ai-note{font-size:.82rem;color:var(--muted)}
.dict-ta{width:100%;min-height:260px;font-size:19px;line-height:1.7;border:0;border-radius:14px;background:var(--none-soft);padding:14px 16px;color:var(--ink);font-family:inherit;resize:vertical}
.dict-texte{font-size:1.25rem;line-height:1.9;max-width:62ch;margin:10px 0 0}
.dict-barre{color:var(--tint);font-weight:700}
.dict-ctrl{flex-wrap:wrap;gap:8px}
.head > .seg{flex-direction:row}
.dict-prog{display:flex;align-items:center;gap:12px}
.dict-track{flex:1;height:8px;border-radius:4px;background:var(--none-soft);overflow:hidden}
.dict-fill{height:100%;background:var(--tint);transition:width .3s}
.dict-ctrl select{min-height:40px;border-radius:10px;border:0;background:var(--none-soft);padding:0 10px;font-size:15px}
.dict-diff{font-size:18px;line-height:2;background:var(--none-soft);border-radius:14px;padding:14px 16px}
.dict-diff s.ko,.legend s.ko{color:var(--red,#d70015);text-decoration-thickness:2px}
.dict-diff b.okw,.legend b.okw{color:var(--green,#248a3d)}
.dict-diff .miss{border-bottom:2px dotted currentColor}
.legend{font-size:.85rem;display:flex;gap:6px;flex-wrap:wrap}
.thumbs{display:flex;gap:8px;flex-wrap:wrap}
.thumbs .thumb{position:relative;width:84px;height:110px;border-radius:10px;overflow:hidden;background:var(--none-soft);display:block}
.thumbs .thumb img{width:100%;height:100%;object-fit:cover}
.thumbs .rm{position:absolute;top:4px;right:4px;width:26px;height:26px;border-radius:13px;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:16px;line-height:1}
.card label{display:flex;flex-direction:column;gap:4px;font-size:.85rem;font-weight:600;color:var(--muted)}
.card label.crit{flex-direction:row;align-items:center;gap:10px;font-weight:400;color:var(--ink);font-size:.95rem}
.card label.crit .num{margin-left:auto}
.card input[type=text],.card textarea,.card select{border:0;border-radius:10px;background:var(--none-soft);font-size:16px;min-height:44px;padding:8px 12px;color:var(--ink);font-family:inherit}
.blk.doc .doc-txt p{margin:.3em 0;line-height:1.6}
.enclasse{border-left:4px solid var(--tint)}
.video{display:flex;flex-direction:column;gap:6px;margin-top:10px}
[hidden]{display:none!important}
.cz{display:flex;flex-direction:column;gap:10px}
.cz-q{font-size:1.25rem;font-weight:600;margin:4px 0}
.cz-rep{display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--rule);padding-top:10px}
.culture-art h3{margin:14px 0 2px}
nav.tabs{width:min(820px,calc(100% - 16px))}
nav.tabs .tab{min-width:0;padding:4px 2px}
@media (max-width:700px){nav.tabs{overflow-x:auto;justify-content:flex-start;scrollbar-width:none}nav.tabs .tab{flex:0 0 auto;min-width:58px}}
.pp-prog{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:8px}
.pp-sem{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:12px;background:var(--fill,#f2f2f7);font-size:.88rem}
.pp-sem.now{outline:2px solid var(--tint)}
.pp-sem.ok{background:#e3f7e8}
.memo-pix h4{margin:12px 0 4px}
@media print{nav.tabs,.appbar,.link,.btn{display:none!important}.card{box-shadow:none;break-inside:avoid}}
.lect-form{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.nm-barre{height:8px;border-radius:4px;background:var(--fill,#e5e5ea);overflow:hidden;margin:6px 0}
.nm-barre i{display:block;height:100%;background:var(--tint)}
.nm-barre.ok i{background:#34c759}
.nm-reperes{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:.8rem;color:var(--muted,#6e6e73)}
.nm-ligne{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:6px 0;border-bottom:1px solid var(--sep,#e5e5ea)}
.nm-ligne select{width:auto;min-width:64px}
.nm-q{padding:10px 0;border-bottom:1px solid var(--sep,#e5e5ea)}
.nm-fb{margin-top:6px;padding:8px 10px;border-radius:10px;font-size:.9rem}
.nm-fb.ok{background:#e3f7e8}.nm-fb.ko{background:#fdecea}
.culture-art p{line-height:1.6}
.pp-taches{display:flex;flex-direction:column;gap:8px}
.pp-tache{display:flex;align-items:center;gap:12px;text-align:left;border:0;border-radius:12px;background:var(--surface);padding:10px 12px;font:inherit;color:inherit;cursor:pointer;min-height:56px}
.pp-tache.fait{opacity:.6}
.pp-tache .pp-ic{width:40px;height:40px;border-radius:20px;background:var(--tint);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none}
.pp-tache.fait .pp-ic{background:#2f9e5b}
.pp-hist{display:flex;gap:6px;margin:8px 0}
.pp-pt{width:16px;height:16px;border-radius:8px;background:var(--rule)}
.pp-pt.ok{background:#2f9e5b}.pp-pt.cur{border:2px solid var(--tint);background:transparent}
.pp-carte .chip{align-self:flex-start}
.pp-carte{display:flex;flex-direction:column;gap:6px;text-align:left;font:inherit;color:inherit;cursor:pointer;border:0}
.pp-chrono{font-variant-numeric:tabular-nums;font-size:1.2rem}
.officiel{border-left:4px solid var(--tint)}
.officiel .attendus li{margin:4px 0}
.officiel .off-liens{display:flex;flex-direction:column;gap:2px;margin-top:6px}
.video-cadre{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}
.video-cadre iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.foot{margin-top:28px;display:flex;flex-direction:column;align-items:flex-start;gap:4px;border-top:.5px solid var(--rule-strong);padding-top:12px}
"""

extra_css += (ROOT / "src/enrichir.css").read_text(encoding="utf-8")

head = """<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#F2F2F7">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Révisions">
<title>Carnet de révision</title>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700&family=Caveat:wght@500;700&family=STIX+Two+Text:ital,wght@0,400;0,700;1,400&display=swap">
<link rel="stylesheet" href="app.css">
</head>
<body>
<header class="appbar">
  <div class="appbar-in">
    <div class="brand"><span class="logo" aria-hidden="true"></span><h1>Carnet de révision</h1></div>
    <div class="who" id="who"></div>
    <button class="btn primary" id="addBtn" type="button">Scanner une copie</button>
  </div>
  <nav class="tabs" id="tabs" aria-label="Sections"></nav>
</header>
<main id="view">
  <div class="empty"><div class="spin" aria-hidden="true"></div><p>Chargement du carnet…</p></div>
</main>
<script src="vendor/supabase.js"></script>
<script src="app.js"></script>
</body>
</html>
"""
out = ROOT.parent  # racine du dépôt, publiée par GitHub Pages
import hashlib as _h
_v = _h.sha1((app_js + css + extra_css).encode("utf-8")).hexdigest()[:8]
head = head.replace('href="app.css"', 'href="app.css?v=' + _v + '"').replace('src="app.js"', 'src="app.js?v=' + _v + '"')
(out / "index.html").write_text(head, encoding="utf-8")
(out / "app.css").write_text(css + "\n" + extra_css, encoding="utf-8")
(out / "app.js").write_text(app_js, encoding="utf-8")
print("ok", len(app_js), len(css))
