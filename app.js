/* ========== Référentiel : programme de français, cycle 4 (programme 2020, en vigueur en 3e jusqu'en 2027-2028) ========== */
const PROGRAMME_URL="https://www.education.gouv.fr/sites/default/files/document/Annexe%201%20%E2%80%93%20Programme%20de%20fran%C3%A7ais%20pour%20le%20cycle%204-480713.pdf";
const COMPETENCES=[
 {id:"LIRE-REP",dom:"Lire",label:"Repérer et relever dans un texte",attendu:"Repérer des informations, des indices et des procédés dans un texte et les relever avec précision.",kw:"relever des indices champ lexical"},
 {id:"LIRE-COMP",dom:"Lire",label:"Comprendre le sens d'un texte",attendu:"Comprendre un texte littéraire, y compris l'implicite, et en proposer une lecture cohérente.",kw:"comprendre un texte implicite"},
 {id:"LIRE-INT",dom:"Lire",label:"Interpréter et justifier",attendu:"Élaborer une interprétation en s'appuyant sur des citations précises et en expliquant l'effet produit.",kw:"justifier citation effet produit analyse"},
 {id:"LIRE-IMG",dom:"Lire",label:"Lire une image",attendu:"Analyser une image et la mettre en relation avec un texte.",kw:"analyser une image"},
 {id:"CULT",dom:"Culture littéraire",label:"Culture littéraire et notions de cours",attendu:"Connaître les genres, mouvements, auteurs et notions étudiés et les situer dans leur contexte.",kw:"genres littéraires mouvements"},
 {id:"LANG-CLASSE",dom:"Langue",label:"Classes et fonctions des mots",attendu:"Identifier la classe grammaticale et la fonction des mots et groupes de mots.",kw:"classe grammaticale fonction"},
 {id:"LANG-PHRASE",dom:"Langue",label:"Phrase complexe",attendu:"Analyser la phrase complexe : propositions, subordonnées, conjonctions et pronoms relatifs.",kw:"proposition subordonnée relative conjonctive"},
 {id:"LANG-VERBE",dom:"Langue",label:"Conjugaison, temps et modes",attendu:"Maîtriser les formes verbales et la valeur des temps et des modes.",kw:"futur antérieur conditionnel valeur des temps"},
 {id:"LANG-ACCORD",dom:"Langue",label:"Accords et orthographe grammaticale",attendu:"Réaliser les accords dans le groupe nominal, entre sujet et verbe, et du participe passé.",kw:"accord participe passé adjectif"},
 {id:"LANG-LEX",dom:"Langue",label:"Lexique et formation des mots",attendu:"Analyser la formation des mots (radical, préfixe, suffixe) et enrichir son vocabulaire.",kw:"formation des mots dérivation suffixe"},
 {id:"ECR-REEC",dom:"Écrire",label:"Réécriture",attendu:"Transformer un texte (personne, temps, nombre) en faisant toutes les modifications nécessaires.",kw:"réécriture brevet"},
 {id:"ECR-DICT",dom:"Écrire",label:"Dictée et orthographe",attendu:"Écrire sous la dictée un texte en respectant l'orthographe lexicale et grammaticale.",kw:"dictée brevet"},
 {id:"ECR-REDAC",dom:"Écrire",label:"Rédaction",attendu:"Rédiger un texte organisé (imagination ou réflexion) en respectant la consigne et la langue.",kw:"rédaction sujet d'imagination réflexion"},
 {id:"METH",dom:"Méthode",label:"Méthode et consignes",attendu:"Comprendre les consignes, traiter toutes les questions et rédiger des réponses complètes.",kw:"méthode répondre aux questions brevet"}
];
COMPETENCES.forEach(c=>c.mat="Français");
const MATIERES=["Français","Mathématiques","Physique-chimie","SVT","Technologie","Histoire-géographie-EMC","Anglais","Italien"];
const PFX={"Mathématiques":"MATH","Physique-chimie":"PC","SVT":"SVT","Technologie":"TECH","Histoire-géographie-EMC":"HG","Anglais":"ANG","Italien":"ITA"};
const GEN_SCI=[
 {k:"CONN",dom:"Connaissances",label:"Connaître le cours",attendu:"Restituer les notions, définitions, formules, propriétés, dates et repères du chapitre.",kw:"cours"},
 {k:"APPL",dom:"Méthodes",label:"Appliquer une méthode, calculer",attendu:"Mettre en œuvre une méthode ou un calcul vu en cours, sans erreur et avec les bonnes unités.",kw:"exercices méthode"},
 {k:"RAIS",dom:"Raisonner",label:"Raisonner et justifier",attendu:"Construire un raisonnement logique et justifier chaque étape ou affirmation.",kw:"raisonner justifier"},
 {k:"DOC",dom:"Documents",label:"Exploiter un document",attendu:"Prélever et interpréter des informations dans un texte, un graphique, une carte, un schéma ou une expérience.",kw:"analyse de document"},
 {k:"REPR",dom:"Représenter",label:"Représenter",attendu:"Produire un schéma, une figure, un croquis, un graphique ou un tableau juste et soigné.",kw:"schéma croquis graphique"},
 {k:"REDAC",dom:"Communiquer",label:"Rédiger une réponse",attendu:"Rédiger une réponse claire et complète, avec le vocabulaire de la matière et une langue correcte.",kw:"rédiger une réponse développement construit"},
 {k:"METH",dom:"Méthode",label:"Méthode et consignes",attendu:"Comprendre les consignes, traiter toutes les questions et gérer son temps.",kw:"méthode brevet"}];
const GEN_LV=[
 {k:"CE",dom:"Comprendre",label:"Compréhension écrite",attendu:"Comprendre un texte et en relever les informations essentielles et implicites.",kw:"compréhension écrite"},
 {k:"CO",dom:"Comprendre",label:"Compréhension orale",attendu:"Comprendre un document audio ou vidéo et en restituer l'essentiel.",kw:"compréhension orale"},
 {k:"EE",dom:"S'exprimer",label:"Expression écrite",attendu:"Rédiger un texte organisé et correct dans la langue.",kw:"expression écrite"},
 {k:"EO",dom:"S'exprimer",label:"Expression orale",attendu:"S'exprimer à l'oral de façon claire et suivie.",kw:"expression orale"},
 {k:"GRAM",dom:"Langue",label:"Grammaire et conjugaison",attendu:"Utiliser correctement les temps, les structures et les accords étudiés.",kw:"grammaire conjugaison"},
 {k:"LEX",dom:"Langue",label:"Vocabulaire",attendu:"Connaître et utiliser le vocabulaire des thèmes étudiés.",kw:"vocabulaire"},
 {k:"CULT",dom:"Culture",label:"Culture et civilisation",attendu:"Connaître les repères culturels des pays de la langue étudiée.",kw:"civilisation"},
 {k:"METH",dom:"Méthode",label:"Méthode et consignes",attendu:"Comprendre les consignes, traiter toutes les questions et gérer son temps.",kw:"méthode"}];
for(const m of MATIERES.slice(1))for(const g of (m==="Anglais"||m==="Italien"?GEN_LV:GEN_SCI))COMPETENCES.push({id:PFX[m]+"-"+g.k,dom:g.dom,label:g.label,attendu:g.attendu,kw:m+" "+g.kw,mat:m});
function comps(){return COMPETENCES.filter(c=>c.mat===S.matiere);}
function methIdFor(m){return m==="Français"?"METH":PFX[m]+"-METH";}
function methId(){return methIdFor(S.matiere);}
function progUrl(){return S.matiere==="Français"?PROGRAMME_URL:"https://www.google.com/search?q="+encodeURIComponent("programme "+S.matiere+" cycle 4 eduscol");}
const COMP=Object.fromEntries(COMPETENCES.map(c=>[c.id,c]));
const ENTREES={
 "5e":["Le voyage et l'aventure : pourquoi aller vers l'inconnu ?","Avec autrui : familles, amis, réseaux","Imaginer des univers nouveaux","Héros / héroïnes et héroïsmes","L'être humain est-il maître de la nature ?"],
 "4e":["Dire l'amour","Individu et société : confrontations de valeurs ?","La fiction pour interroger le réel","Informer, s'informer, déformer ?","La ville, lieu de tous les possibles ?"],
 "3e":["Se raconter, se représenter","Dénoncer les travers de la société","Visions poétiques du monde","Agir dans la cité : individu et pouvoir","Progrès et rêves scientifiques"]
};
const CLASSES=["5e","4e","3e"];
const ERREURS=["aucune","contresens","justification absente","citation manquante","analyse superficielle","confusion de notion","imprécision","conjugaison","accord","orthographe","question non traitée","consigne mal comprise","erreur de calcul","unité ou signe oublié","notion non apprise","erreur de raisonnement","schéma incorrect","vocabulaire"];
const LEVELS=[{label:"Non acquis",c:"c0",m:"m0"},{label:"Fragile",c:"c1",m:"m1"},{label:"En cours",c:"c2",m:"m2"},{label:"Acquis",c:"c3",m:"m3"}];
function levelOf(avg){if(avg==null)return null;return avg<.75?0:avg<1.5?1:avg<2.25?2:3;}

/* ========== État ========== */
const S={progress:[],db:null,assets:null,sample:null,limits:null,students:[],evals:[],revs:[],results:[],studentId:null,view:"dash",param:null,ready:false,dbMissing:false,draft:null};
try{S.studentId=localStorage.getItem("cr.student");S.matiere=localStorage.getItem("cr.matiere");S.revMode=localStorage.getItem("cr.revmode");const nv=JSON.parse(localStorage.getItem("cr.nav")||"null");if(Array.isArray(nv)&&["dash","copies","reviser","programme","parent","dictee","cours","planning","prepa","culture","numerique","recre","cahier"].includes(nv[0])){S.view=nv[0];S.param=nv[1]??null;}}catch(e){}
if(!MATIERES.includes(S.matiere))S.matiere="Français";

/* ========== Utilitaires DOM ========== */
function h(tag,attrs,...kids){const el=document.createElement(tag);if(attrs)for(const[k,v]of Object.entries(attrs)){if(v==null||v===false)continue;if(k==="class")el.className=v;else if(k.startsWith("on"))el.addEventListener(k.slice(2),v);else if(k==="text")el.textContent=v;else el.setAttribute(k,v===true?"":v);}for(const k of kids.flat()){if(k==null||k===false)continue;el.append(k instanceof Node?k:document.createTextNode(String(k)));}return el;}
const fmt=n=>n==null||isNaN(n)?"—":(Math.round(n*10)/10).toString().replace(".",",");
const on20=e=>e.note!=null&&e.noteSur?e.note/e.noteSur*20:null;
function chip(lv){return lv==null?h("span",{class:"chip cn"},"Non évalué"):h("span",{class:"chip "+LEVELS[lv].c},LEVELS[lv].label);}
function meter(lv){const m=h("div",{class:"meter "+(lv==null?"":LEVELS[lv].m),"aria-hidden":"true"});for(let i=0;i<4;i++)m.append(h("i"));return m;}
function dateFr(d){if(!d)return"date inconnue";const x=new Date(d);return isNaN(x)?d:x.toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});}
function student(){return S.students.find(s=>s.id===S.studentId)||null;}
function myEvals(){return S.evals.filter(e=>e.eleveId===S.studentId&&(e.matiere||"Français")===S.matiere).sort((a,b)=>String(b.date||b.createdAt||"").localeCompare(String(a.date||a.createdAt||"")));}
function myRevs(){return S.revs.filter(r=>r.eleveId===S.studentId&&(r.matiere||COMP[r.competence]?.mat)===S.matiere).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));}
function myResults(){return S.results.filter(r=>r.eleveId===S.studentId&&COMP[r.competence]?.mat===S.matiere);}

/* ========== Analyse : niveaux par compétence ========== */
function competenceStats(){
  const st={};comps().forEach(c=>st[c.id]={sum:0,n:0,lost:0,questions:[],quiz:[]});
  for(const e of myEvals())for(const q of e.questions||[]){
    const s=st[q.competence];if(!s)continue;
    if(typeof q.maitrise==="number"){s.sum+=q.maitrise;s.n++;}
    if(q.bareme!=null&&q.points!=null)s.lost+=Math.max(0,q.bareme-q.points);
    s.questions.push({...q,evalId:e.id,evalTitre:e.titre});
    {const M=methId();if(q.typeErreur==="question non traitée"&&q.competence!==M&&st[M]){st[M].n++;st[M].questions.push({...q,evalId:e.id,evalTitre:e.titre});}}
  }
  for(const r of myResults()){const s=st[r.competence];if(!s||!r.total)continue;s.sum+=r.score/r.total*3;s.n++;s.quiz.push(r);}
  for(const id in st){const s=st[id];s.avg=s.n?s.sum/s.n:null;s.level=levelOf(s.avg);}
  return st;
}
function priorities(st){
  return comps().filter(c=>st[c.id].level!=null&&st[c.id].level<3)
    .sort((a,b)=>(st[a.id].avg-st[b.id].avg)||(st[b.id].lost-st[a.id].lost)||(st[b.id].n-st[a.id].n)).slice(0,3);
}
function errorCounts(){const m={};for(const e of myEvals())for(const q of e.questions||[]){const t=q.typeErreur;if(t&&t!=="aucune")m[t]=(m[t]||0)+1;}return Object.entries(m).sort((a,b)=>b[1]-a[1]);}

/* ========== Navigation ========== */
const TABS=[["dash","Accueil"],["copies","Copies"],["reviser","Réviser"],["planning","Planning"],["recre","Récré"],["prepa","Prépa"],["culture","Culture"],["numerique","Numérique"],["dictee","Dictées"],["cours","Mes cours"],["cahier","Cahier"],["programme","Programme"]];
const ICONS={cahier:'<path d="M6 3h13v18H6zM6 3v18M9.5 8h6M9.5 12h6M9.5 16h4"/>',recre:'<path d="M10 3h4v3a2 2 0 1 0 4 0h3v5h-2a2 2 0 1 0 0 4h2v6h-6v-2a2 2 0 1 0-4 0v2H4v-6h2a2 2 0 1 0 0-4H4V6h6z"/>',numerique:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>',culture:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',prepa:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M7 10.5v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/>',planning:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',dictee:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',cours:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',parent:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',dash:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',copies:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',ajout:'<path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2"/><circle cx="12" cy="12" r="3.5"/>',reviser:'<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h7M8 11h5"/>',programme:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'};
function icon(n){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");s.setAttribute("stroke-width","1.8");s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("aria-hidden","true");s.innerHTML=ICONS[n]||"";return s;}
function go(view,param=null){S.view=view;S.param=param;try{localStorage.setItem("cr.nav",JSON.stringify([view,param]))}catch(_){}render();window.scrollTo(0,0);}
function renderChrome(){
  const tabs=document.getElementById("tabs");if(tabs.parentElement!==document.body)document.body.append(tabs);tabs.replaceChildren(...(S.role==="parent"?TABS.concat([["parent","Parent"]]):TABS).map(([k,l])=>h("button",{class:"tab",type:"button","aria-current":String(S.view===k||(k==="copies"&&S.view==="copie")),onclick:()=>go(k)},icon(k),h("span",null,l))));
  const who=document.getElementById("who");who.replaceChildren();
  if(S.students.length){
    const sel=h("select",{id:"studentSel","aria-label":"Élève",onchange:e=>{if(e.target.value==="__new"){go("eleve");return;}S.studentId=e.target.value;try{localStorage.setItem("cr.student",S.studentId)}catch(_){}render();}},
      S.students.map(s=>h("option",{value:s.id,selected:s.id===S.studentId},`${s.prenom} · ${s.classe}`)),S.role==="parent"?h("option",{value:"__new"},"+ Ajouter un élève"):null);
    const mat=h("select",{id:"matSel","aria-label":"Matière",onchange:e=>{S.matiere=e.target.value;try{localStorage.setItem("cr.matiere",S.matiere)}catch(_){}go(S.view==="copie"?"copies":S.view);}},MATIERES.map(m=>h("option",{value:m,selected:m===S.matiere},m)));
    who.append(mat,sel);
  }
  document.getElementById("addBtn").hidden=!S.students.length||!S.db;
}
document.getElementById("addBtn").addEventListener("click",()=>{S.draft=null;go("ajout");});

function render(){
  renderChrome();
  const v=document.getElementById("view");
  if(!S.ready){return;}
  if(!S.db){v.replaceChildren(h("div",{class:"empty"},h("h3",null,"Connexion impossible"),h("p",null,"Vérifie la connexion internet puis rouvre l'application.")));return;}
  if(S.view==="parent"&&S.role==="parent"&&S.students.length){v.replaceChildren(...viewParent(),footer());return;}
  if(!S.students.length||S.view==="eleve"){v.replaceChildren(viewStudentForm());return;}
  if(!student()){S.studentId=S.students[0].id;}
  const map={dash:viewDash,copies:viewCopies,copie:viewCopie,ajout:viewAjout,reviser:viewReviser,programme:viewProgramme,dictee:viewDictee,cours:viewCours,planning:viewPlanning,prepa:viewPrepa,culture:viewCulture,numerique:viewNumerique,recre:viewRecre,cahier:viewCahier};
  v.replaceChildren(...[].concat((map[S.view]||viewDash)()),footer());
}

/* ========== Élève ========== */
function viewStudentForm(){
  const first=!S.students.length;
  const prenom=h("input",{type:"text",id:"stPrenom",placeholder:"Prénom",required:true});
  const classe=h("select",{id:"stClasse"},h("option",{value:"6e",disabled:true},"6e (cycle 3, bientôt)"),CLASSES.map(c=>h("option",{value:c,selected:c==="3e"},c)));
  const msg=h("p",{class:"muted"});
  const form=h("form",{class:"card",style:"max-width:520px",onsubmit:async e=>{e.preventDefault();const p=prenom.value.trim();if(!p){msg.textContent="Indiquez un prénom.";return;}
    try{const ref=await S.db.collection("eleves").add({prenom:p,classe:classe.value,createdAt:new Date().toISOString()});S.studentId=ref.id;try{localStorage.setItem("cr.student",ref.id)}catch(_){}go("dash");}catch(err){msg.textContent="Enregistrement impossible ("+(err.code||"erreur")+"). Réessayez.";}}},
    h("h2",null,first?"Commençons par l'élève":"Ajouter un élève"),
    h("p",{class:"muted"},"La classe détermine le programme de référence utilisé pour juger les acquis et proposer les révisions."),
    h("div",{class:"form-row"},h("label",null,"Prénom",prenom),h("label",null,"Classe",classe)),
    h("div",{class:"form-row"},h("button",{class:"btn primary",type:"submit"},"Enregistrer"),!first&&h("button",{class:"btn",type:"button",onclick:()=>go("dash")},"Annuler")),msg);
  return form;
}

/* ========== Tableau de bord ========== */
function viewDash(){
  const st=competenceStats(),ev=myEvals(),s=student(),prio=priorities(st),errs=errorCounts();
  const out=[];
  out.push(h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`${s.classe} · ${S.matiere} · programme du cycle 4`),h("h2",null,`Où en est ${s.prenom}`)))));
  if(!ev.length){out.push(h("div",{class:"empty"},h("h3",null,"Aucune copie pour l'instant"),h("p",null,"Ajoutez une première évaluation corrigée : photo ou PDF, sujet et copie. L'analyse remplit ce tableau de bord."),h("button",{class:"btn primary",type:"button",onclick:()=>go("ajout")},"+ Ajouter une copie")));return out;}
  const notes=ev.map(on20).filter(x=>x!=null);const avg=notes.length?notes.reduce((a,b)=>a+b,0)/notes.length:null;
  const evaluated=comps().filter(c=>st[c.id].level!=null);
  const acquired=evaluated.filter(c=>st[c.id].level>=2).length;
  const entreesDone=new Set(ev.map(e=>e.entree).filter(Boolean));
  out.push(h("div",{class:"grid g4"},
    h("div",{class:"card stat"},h("span",{class:"eyebrow"},"Copies analysées"),h("span",{class:"big"},ev.length)),
    h("div",{class:"card stat"},h("span",{class:"eyebrow"},"Moyenne"),h("span",{class:"big"},fmt(avg),h("small",null," / 20"))),
    h("div",{class:"card stat"},h("span",{class:"eyebrow"},"Compétences en cours ou acquises"),h("span",{class:"big"},acquired,h("small",null,` / ${evaluated.length} évaluées`))),
    S.matiere==="Français"?h("div",{class:"card stat"},h("span",{class:"eyebrow"},"Programme couvert"),h("span",{class:"big"},entreesDone.size,h("small",null,` / ${(ENTREES[s.classe]||[]).length} entrées`))):h("div",{class:"card stat"},h("span",{class:"eyebrow"},"Chapitres évalués"),h("span",{class:"big"},new Set(ev.map(e=>e.chapitre).filter(Boolean)).size))
  ));
  // Priorités
  const pr=h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},"Axes d'amélioration"),h("h2",null,"Les priorités du moment"))));
  if(prio.length){pr.append(h("div",{class:"grid g3"},prio.map((c,i)=>{const x=st[c.id];return h("div",{class:"card prio"},h("span",{class:"n"},i+1),h("h3",null,c.label),h("p",{class:"muted"},`${x.n} observation${x.n>1?"s":""}${x.lost?` · ${fmt(x.lost)} pts perdus`:""}`),h("div",{style:"display:flex;gap:8px;align-items:center;flex-wrap:wrap"},chip(x.level),h("button",{class:"link",type:"button",onclick:()=>go("reviser",c.id)},"Réviser →")));})));}
  else pr.append(h("p",{class:"muted"},"Aucune compétence en difficulté sur les copies analysées."));
  out.push(pr);
  // Compétences + erreurs
  const compCard=h("div",{class:"card"},h("h3",null,"Profil par compétence"),h("div",{class:"comp-list"},comps().filter(c=>st[c.id].n).sort((a,b)=>st[a.id].avg-st[b.id].avg).map(c=>{const x=st[c.id];return h("div",{class:"comp-row"},h("button",{class:"row-btn",type:"button",onclick:()=>go("reviser",c.id)},c.label),chip(x.level),meter(x.level));})),
    h("p",{class:"muted",style:"font-size:.85rem"},"Niveau calculé à partir de chaque question des copies et des tests de révision réussis."));
  const errCard=h("div",{class:"card"},h("h3",null,"Erreurs les plus fréquentes"));
  if(errs.length){const mx=errs[0][1];errCard.append(h("div",{class:"bars"},errs.slice(0,7).map(([t,n])=>h("div",{class:"bar-row"},h("span",null,t),h("div",{class:"bar-track"},h("div",{class:"bar-fill",style:`width:${n/mx*100}%`})),h("span",{class:"num muted"},n)))));}
  else errCard.append(h("p",{class:"muted"},"Pas d'erreur relevée."));
  errCard.append(sparkCard(ev));
  out.push(h("div",{class:"grid g2"},compCard,errCard));
  // Dernières copies
  out.push(h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},"Archive"),h("h2",null,"Dernières copies")),h("button",{class:"link",type:"button",onclick:()=>go("copies")},"Toutes les copies →")),h("div",{class:"grid g2"},ev.slice(0,4).map(evalItem))));
  return out;
}
function sparkCard(ev){
  const pts=ev.slice().reverse().map(on20).filter(x=>x!=null);
  const wrap=h("div",{style:"display:flex;flex-direction:column;gap:6px;margin-top:6px"},h("h4",null,"Évolution des notes (sur 20)"));
  if(pts.length<2){wrap.append(h("p",{class:"muted",style:"font-size:.88rem"},"La courbe apparaît à partir de deux copies notées."));return wrap;}
  const W=320,H=90,px=28,py=12,x=i=>px+i*(W-px-10)/(pts.length-1),y=v=>H-py-(v/20)*(H-2*py);
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("class","spark");svg.setAttribute("role","img");svg.setAttribute("aria-label","Notes : "+pts.map(fmt).join(", "));
  const mk=(t,a)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);svg.append(e);return e;};
  [0,10,20].forEach(v=>{mk("line",{x1:px,x2:W-6,y1:y(v),y2:y(v),stroke:"var(--rule)","stroke-width":1});const t=mk("text",{x:px-6,y:y(v)+4,"text-anchor":"end","font-size":10,fill:"var(--muted)"});t.textContent=v;});
  mk("polyline",{points:pts.map((v,i)=>`${x(i)},${y(v)}`).join(" "),fill:"none",stroke:"var(--blue)","stroke-width":2});
  pts.forEach((v,i)=>{mk("circle",{cx:x(i),cy:y(v),r:i===pts.length-1?4.5:3,fill:i===pts.length-1?"var(--blue)":"var(--surface)",stroke:"var(--blue)","stroke-width":2});});
  const t=mk("text",{x:x(pts.length-1)-8,y:y(pts[pts.length-1])-9,"text-anchor":"end","font-size":11,"font-weight":700,fill:"var(--ink)"});t.textContent=fmt(pts[pts.length-1]);
  wrap.append(svg);return wrap;
}
function evalItem(e){
  return h("button",{class:"eval-item",type:"button",onclick:()=>go("copie",e.id)},
    h("div",{style:"display:flex;flex-direction:column;gap:3px;min-width:0"},h("span",{class:"eyebrow"},[e.matiere||"Français",e.entree].filter(Boolean).join(" · ")),h("h3",null,e.titre||"Évaluation"),h("span",{class:"muted",style:"font-size:.88rem"},`${dateFr(e.date)} · ${(e.questions||[]).length} questions`)),
    h("span",{class:"score"},e.note!=null?`${fmt(e.note)}/${e.noteSur||"?"}`:"—"));
}

/* ========== Copies (archive) ========== */
function viewCopies(){
  const ev=myEvals();const s=student();
  const filter=h("select",{id:"fEntree","aria-label":"Filtrer par entrée du programme",onchange:()=>paint()},h("option",{value:""},"Toutes les entrées"),(ENTREES[s.classe]||[]).map(x=>h("option",{value:x},x)),h("option",{value:"__none"},"Sans entrée"));
  const list=h("div",{class:"grid g2"});
  function paint(){const f=filter.value;const items=ev.filter(e=>!f||(f==="__none"?!e.entree:e.entree===f));list.replaceChildren(...(items.length?items.map(evalItem):[h("p",{class:"muted"},"Aucune copie pour ce filtre.")]));}
  paint();
  return [h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`${ev.length} copie${ev.length>1?"s":""} archivée${ev.length>1?"s":""}`),h("h2",null,"Copies de "+s.prenom)),filter),ev.length?list:h("div",{class:"empty"},h("p",null,"Aucune copie archivée."),h("button",{class:"btn primary",type:"button",onclick:()=>go("ajout")},"+ Ajouter une copie")))];
}
function viewCopie(){
  const e=S.evals.find(x=>x.id===S.param);if(!e)return viewCopies();
  const out=[];
  out.push(h("button",{class:"link",type:"button",onclick:()=>go("copies")},"← Toutes les copies"));
  out.push(h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},[e.matiere||"Français",e.entree,dateFr(e.date)].filter(Boolean).join(" · ")),h("h2",null,e.titre||"Évaluation")),h("span",{class:"pen",style:"font-size:2.2rem"},e.note!=null?`${fmt(e.note)}/${e.noteSur||"?"}`:"")),
    e.appreciation&&h("p",{class:"pen"},"« "+e.appreciation+" »"),
    e.synthese&&h("p",null,e.synthese)));
  if((e.forces||[]).length||(e.faiblesses||[]).length)out.push(h("div",{class:"grid g2"},
    h("div",{class:"card"},h("h3",null,"Points forts"),h("ul",{style:"margin:0;padding-left:18px"},(e.forces||[]).map(x=>h("li",null,x)))),
    h("div",{class:"card"},h("h3",null,"Points faibles"),h("ul",{style:"margin:0;padding-left:18px"},(e.faiblesses||[]).map(x=>h("li",null,x))))));
  out.push(h("section",null,h("h3",null,"Question par question"),h("div",{class:"tbl"},h("table",null,
    h("thead",null,h("tr",null,["Q.","Compétence","Note","Réponse de l'élève","Annotation","Erreur"].map(t=>h("th",null,t)))),
    h("tbody",null,(e.questions||[]).map(q=>h("tr",null,h("td",null,q.num||""),h("td",null,h("div",{style:"display:flex;flex-direction:column;gap:4px"},h("button",{class:"link",type:"button",onclick:()=>go("reviser",q.competence)},COMP[q.competence]?.label||q.competence),q.intitule&&h("span",{class:"muted",style:"font-size:.84rem"},q.intitule))),
      h("td",{class:"n"},q.points!=null?fmt(q.points)+(q.bareme!=null?" / "+fmt(q.bareme):""):"—",h("div",null,chip(q.maitrise))),
      h("td",null,q.reponse||""),h("td",null,q.commentaire?h("span",{class:"pen"},q.commentaire):""),h("td",null,q.typeErreur&&q.typeErreur!=="aucune"?q.typeErreur:""))))))));
  if((e.pages||[]).length)out.push(h("section",null,h("h3",null,"Pages scannées"),h("div",{class:"pages"},e.pages.map((id,i)=>h("a",{href:blobUrl(id),target:"_blank",rel:"noopener"},h("span",{class:"pnum"},i+1),h("img",{src:blobUrl(id),alt:`Page ${i+1}`,loading:"lazy"}))))));
  const del=h("div");
  del.append(h("button",{class:"btn danger small",type:"button",onclick:()=>{del.replaceChildren(h("div",{class:"confirm"},h("span",null,"Supprimer cette copie et son analyse ?"),h("button",{class:"btn danger small",type:"button",onclick:async()=>{try{await S.db.doc("evaluations/"+e.id).delete();if(S.assets)for(const id of e.pages||[])await S.assets.delete(id).catch(()=>{});go("copies");}catch(err){del.append(h("p",{class:"muted"},"Suppression impossible ("+(err.code||"erreur")+")."));}}},"Supprimer"),h("button",{class:"btn small",type:"button",onclick:()=>render()},"Annuler")));}},"Supprimer la copie"));
  out.push(del);
  return out;
}

/* ========== Ajout d'une copie ========== */
const PDFJS="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",PDFW="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>rej(new Error("script"));document.head.append(s);});}
async function pdfjs(){if(window.pdfjsLib)return window.pdfjsLib;await loadScript(PDFW);await loadScript(PDFJS);window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFW;return window.pdfjsLib;}
function canvasBlob(c){return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("image")),"image/jpeg",.85));}
async function pagesFromFile(file){
  if(file.type==="application/pdf"||/\.pdf$/i.test(file.name)){
    const lib=await pdfjs();const doc=await lib.getDocument({data:await file.arrayBuffer()}).promise;const out=[];
    for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i);const v1=p.getViewport({scale:1});const vp=p.getViewport({scale:Math.min(2.5,1700/v1.width)});const c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);await p.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;out.push(await canvasBlob(c));}
    return out;
  }
  const bmp=await createImageBitmap(file,{imageOrientation:"from-image"});const k=Math.min(1,2000/Math.max(bmp.width,bmp.height));const c=document.createElement("canvas");c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);return [await canvasBlob(c)];
}
function viewAjout(){
  const s=student();
  if(!S.draft)S.draft={pages:[],result:null,matiere:S.matiere};
  const d=S.draft;const out=[];
  out.push(h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`Nouvelle copie · ${s.prenom} · ${s.classe}`),h("h2",null,d.result?"Vérifiez l'analyse avant d'enregistrer":"Ajouter une évaluation corrigée")))));
  if(d.result){out.push(...reviewDraft());return out;}
  const status=h("div");
  const fileIn=h("input",{type:"file",id:"fileIn",accept:"image/jpeg,image/png,image/webp,application/pdf",multiple:true,hidden:true,onchange:e=>{addFiles([...e.target.files]);e.target.value="";}});
  const camIn=h("input",{type:"file",id:"camIn",accept:"image/*",capture:"environment",hidden:true,onchange:e=>{addFiles([...e.target.files]);e.target.value="";}});
  const camBtn=h("button",{class:"btn primary big",type:"button",id:"camBtn",onclick:()=>camIn.click()},"Prendre la 1re page en photo");
  const drop=h("div",{class:"drop",ondragover:e=>{e.preventDefault();drop.classList.add("over");},ondragleave:()=>drop.classList.remove("over"),ondrop:e=>{e.preventDefault();drop.classList.remove("over");addFiles([...e.dataTransfer.files]);}},
    h("h3",null,"Scanner la copie"),h("p",{class:"muted"},"Photographie chaque page avec le téléphone, bien à plat et éclairée : le sujet, la copie et les annotations du professeur. Plusieurs devoirs à la suite sont séparés automatiquement."),
    camBtn,
    h("button",{class:"link",type:"button",onclick:()=>fileIn.click()},"ou importer des photos ou un PDF déjà enregistrés"),fileIn,camIn);
  const thumbs=h("div",{class:"pages"});
  function paintThumbs(){camBtn.textContent=d.pages.length?`Photographier la page ${d.pages.length+1}`:"Prendre la 1re page en photo";thumbs.replaceChildren(...d.pages.map((p,i)=>h("div",{class:"thumb"},h("span",{class:"pnum"},i+1),h("img",{src:p.url,alt:`Page ${i+1}`}),h("button",{class:"rm",type:"button","aria-label":`Retirer la page ${i+1}`,onclick:()=>{URL.revokeObjectURL(p.url);d.pages.splice(i,1);paintThumbs();paintBtn();}},"×"))));}
  async function addFiles(files){status.replaceChildren(h("div",{class:"progress"},h("div",{class:"spin"}),h("span",null,"Préparation des pages…")));
    try{for(const f of files){for(const b of await pagesFromFile(f))d.pages.push({blob:b,url:URL.createObjectURL(b)});}status.replaceChildren();}
    catch(err){status.replaceChildren(h("p",{class:"notice err"},"Un fichier n'a pas pu être lu. Utilisez des photos JPEG ou PNG, ou un PDF."));}
    paintThumbs();paintBtn();}
  const btnWrap=h("div",{class:"form-row"});
  const matiere=h("select",{id:"matiere",onchange:e=>d.matiere=e.target.value},MATIERES.map(m=>h("option",{value:m,selected:m===d.matiere},m)));
  function paintBtn(){const max=S.limits?.images?.maxCount;btnWrap.replaceChildren(
    h("label",null,"Matière",matiere),
    h("div",{style:"display:flex;align-items:end;gap:10px;flex-wrap:wrap"},h("button",{class:"btn primary",type:"button",disabled:!d.pages.length||(max&&d.pages.length>max),onclick:analyse},`Analyser ${d.pages.length} page${d.pages.length>1?"s":""}`),max&&d.pages.length>max?h("span",{class:"muted"},`Maximum ${max} pages par analyse : retirez-en ou analysez en plusieurs fois.`):null));}
  let ctl=null;
  async function analyse(){
    if(!S.sample){status.replaceChildren(h("p",{class:"notice err"},"L'analyse par l'IA n'est pas disponible dans cette vue."));return;}
    ctl=new AbortController();const t0=Date.now();const lab=h("span",null,"Lecture de la copie par l'IA… 0 s");const timer=setInterval(()=>lab.textContent=`Lecture de la copie par l'IA… ${Math.round((Date.now()-t0)/1000)} s`,1000);
    status.replaceChildren(h("div",{class:"notice"},h("div",{class:"progress"},h("div",{class:"spin"}),lab,h("button",{class:"btn small",type:"button",onclick:()=>ctl.abort()},"Arrêter")),h("p",{class:"muted",style:"font-size:.85rem;margin-top:6px"},"Comptez une à trois minutes selon le nombre de pages.")));
    try{
      const res=await S.sample.json(analysisPrompt(s,d.matiere,d.pages.length),{images:d.pages.map(p=>p.blob),modelTier:"complex",signal:ctl.signal});
      const evs=Array.isArray(res?.evaluations)?res.evaluations:[];
      if(!evs.length)throw{code:"empty"};
      d.result=evs.map(e=>normalizeEval(e,d.matiere));go("ajout");
    }catch(err){
      const msg={cancelled:"Analyse arrêtée.",not_granted:"L'utilisation de Claude n'a pas été autorisée pour cette page.",rate_limited:"Trop de demandes pour le moment. Réessayez dans quelques minutes.",image_rejected:"Une image a été refusée (format ou taille). Essayez une autre photo.",invalid_json:"L'analyse n'a pas pu être lue. Relancez-la.",empty:"Aucune évaluation reconnue sur ces pages. Vérifiez qu'elles montrent bien la copie corrigée.",images_unavailable:"L'envoi d'images n'est pas disponible dans cette vue."}[err?.code]||"L'analyse a échoué. Relancez-la.";
      status.replaceChildren(h("p",{class:"notice err"},msg));
    }finally{clearInterval(timer);}
  }
  paintThumbs();paintBtn();
  out.push(h("div",{class:"card"},drop,thumbs,btnWrap,status));
  out.push(h("p",{class:"muted",style:"font-size:.88rem"},"Les pages sont lues par l'IA (Claude, d'Anthropic). Vous vérifiez et corrigez le résultat avant qu'il soit ajouté aux statistiques."));
  return out;
}
function analysisPrompt(s,matiere,n){
  const entrees=matiere==="Français"?(ENTREES[s.classe]||[]):[];
  return `Tu es un professeur de ${matiere.toLowerCase()} expérimenté. Tu analyses ${n} photo(s) d'évaluations corrigées d'un élève de ${s.classe} (programme de ${matiere} du cycle 4). Les images sont numérotées de 1 à ${n} dans l'ordre. Ce sont des photos prises au téléphone : elles peuvent être de travers, mal éclairées ou un peu floues, lis-les avec attention.
Elles peuvent contenir : le sujet imprimé, la copie manuscrite de l'élève, la note et les annotations du professeur (souvent à l'encre rouge ou verte). Elles peuvent contenir PLUSIEURS évaluations différentes : sépare-les et indique les pages de chacune.

Référentiel de compétences (utilise UNIQUEMENT ces identifiants) :
${COMPETENCES.filter(c=>c.mat===matiere).map(c=>`- ${c.id} : ${c.label} — ${c.attendu}`).join("\n")}

Entrées du programme de ${s.classe} (pour "entree", ou null si aucune ne correspond) :
${entrees.map(e=>"- "+e).join("\n")}

Types d'erreur autorisés : ${ERREURS.join(", ")}.

Pour chaque question du sujet traitée ou attendue : numéro, intitulé court, compétence, notion précise, points obtenus, barème (null s'il n'est écrit nulle part), résumé fidèle de la réponse de l'élève (200 caractères max), annotation du professeur recopiée mot pour mot (null si aucune ou illisible), type d'erreur principal, et maîtrise : 3 = juste et complète, 2 = globalement juste mais incomplète ou imprécise, 1 = partiellement juste ou erreur importante, 0 = fausse ou non traitée.
Une question présente dans le sujet mais non traitée par l'élève : inclus-la avec points 0 et typeErreur "question non traitée", sauf si le professeur l'a barrée dans le sujet (alors ignore-la).
N'invente rien : si un élément est illisible ou absent, mets null. La note globale est celle écrite par le professeur.

Réponds UNIQUEMENT avec ce JSON :
{"evaluations":[{"pages":[1,2],"titre":"titre court de l'évaluation","matiere":"${matiere}","entree":"une entrée de la liste ou null","chapitre":"œuvre ou notion étudiée","date":"AAAA-MM-JJ ou null","note":11,"noteSur":30,"appreciation":"appréciation générale du professeur ou null","synthese":"2 à 3 phrases sur ce que la copie révèle","forces":["..."],"faiblesses":["..."],"questions":[{"num":"2a","intitule":"...","competence":"LIRE-INT","notion":"...","points":3,"bareme":null,"reponse":"...","commentaire":"...","typeErreur":"analyse superficielle","maitrise":2}]}]}`;
}
function num(v){if(v==null||v==="")return null;const n=Number(String(v).replace(",","."));return isNaN(n)?null:n;}
function normalizeEval(e,mat){mat=mat||"Français";
  const qs=(Array.isArray(e.questions)?e.questions:[]).map(q=>({num:String(q.num??""),intitule:String(q.intitule??""),competence:COMP[q.competence]&&COMP[q.competence].mat===mat?q.competence:methIdFor(mat),notion:String(q.notion??""),points:num(q.points),bareme:num(q.bareme),reponse:String(q.reponse??""),commentaire:q.commentaire?String(q.commentaire):"",typeErreur:ERREURS.includes(q.typeErreur)?q.typeErreur:"imprécision",maitrise:Math.max(0,Math.min(3,Math.round(num(q.maitrise)??1)))}));
  return {pages:(Array.isArray(e.pages)?e.pages:[]).map(Number).filter(n=>n>0),titre:String(e.titre||"Évaluation"),matiere:mat,entree:e.entree||"",chapitre:String(e.chapitre||""),date:e.date||"",note:num(e.note),noteSur:num(e.noteSur),appreciation:e.appreciation?String(e.appreciation):"",synthese:String(e.synthese||""),forces:(e.forces||[]).map(String),faiblesses:(e.faiblesses||[]).map(String),questions:qs};
}
function reviewDraft(){
  const d=S.draft,s=student();const out=[];
  d.result.forEach((e,ei)=>{
    const bind=(k,el,conv=v=>v)=>{el.addEventListener("input",()=>e[k]=conv(el.value));return el;};
    const card=h("div",{class:"card"},
      h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`Évaluation ${ei+1} sur ${d.result.length} · pages ${e.pages.join(", ")||"?"}`),h("h3",null,e.titre))),
      h("div",{class:"form-row"},
        h("label",null,"Titre",bind("titre",h("input",{type:"text",id:`t${ei}`,value:e.titre}))),
        h("label",null,"Date",bind("date",h("input",{type:"date",id:`d${ei}`,value:/^\d{4}-\d{2}-\d{2}$/.test(e.date)?e.date:""}))),
        h("label",{style:"flex:0 1 90px"},"Note",bind("note",h("input",{type:"number",step:"0.25",id:`n${ei}`,value:e.note??""}),num)),
        h("label",{style:"flex:0 1 90px"},"Sur",bind("noteSur",h("input",{type:"number",step:"1",id:`ns${ei}`,value:e.noteSur??""}),num)),
        h("label",null,"Entrée du programme",bind("entree",h("select",{id:`e${ei}`},h("option",{value:""},"—"),(ENTREES[s.classe]||[]).map(x=>h("option",{value:x,selected:x===e.entree},x)))))),
      h("label",{class:"form-row"},h("span",{class:"eyebrow"},"Synthèse"),bind("synthese",h("textarea",{rows:2,id:`sy${ei}`},e.synthese))),
      e.appreciation&&h("p",{class:"pen"},"« "+e.appreciation+" »"),
      h("div",{class:"tbl qedit"},h("table",null,h("thead",null,h("tr",null,["Q.","Compétence","Points","Barème","Maîtrise","Erreur","Annotation"].map(t=>h("th",null,t)))),
        h("tbody",null,e.questions.map((q,qi)=>{const qb=(k,el,conv=v=>v)=>{el.addEventListener("input",()=>q[k]=conv(el.value));el.addEventListener("change",()=>q[k]=conv(el.value));return el;};
          return h("tr",null,h("td",null,q.num,h("div",{class:"muted",style:"font-size:.8rem;max-width:14rem"},q.intitule)),
            h("td",null,qb("competence",h("select",{id:`q${ei}_${qi}c`},COMPETENCES.filter(c=>c.mat===d.matiere).map(c=>h("option",{value:c.id,selected:c.id===q.competence},c.label))))),
            h("td",null,qb("points",h("input",{type:"number",step:"0.25",id:`q${ei}_${qi}p`,value:q.points??""}),num)),
            h("td",null,qb("bareme",h("input",{type:"number",step:"0.5",id:`q${ei}_${qi}b`,value:q.bareme??""}),num)),
            h("td",null,qb("maitrise",h("select",{id:`q${ei}_${qi}m`},LEVELS.map((l,i)=>h("option",{value:i,selected:i===q.maitrise},l.label))),v=>Number(v))),
            h("td",null,qb("typeErreur",h("select",{id:`q${ei}_${qi}e`},ERREURS.map(x=>h("option",{value:x,selected:x===q.typeErreur},x))))),
            h("td",null,q.commentaire?h("span",{class:"pen"},q.commentaire):""));}))))
    );
    out.push(card);
  });
  const status=h("div");
  out.push(h("div",{class:"form-row"},h("button",{class:"btn primary",type:"button",onclick:save},"Enregistrer dans le carnet"),h("button",{class:"btn",type:"button",onclick:()=>{d.result=null;go("ajout");}},"Revenir aux pages")),status);
  async function save(){
    status.replaceChildren(h("div",{class:"progress"},h("div",{class:"spin"}),h("span",null,"Enregistrement des pages et de l'analyse…")));
    try{
      const ids=[];
      for(const p of d.pages){if(S.assets){const r=await S.assets.upload(p.blob,{type:"image/jpeg"});ids.push(r.id);}else ids.push(null);}
      let last=null;
      for(const e of d.result){
        const pages=(e.pages.length?e.pages:d.pages.map((_,i)=>i+1)).map(i=>ids[i-1]).filter(Boolean);
        const {pages:_,...rest}=e;
        last=await S.db.collection("evaluations").add({...rest,pages,eleveId:S.studentId,createdAt:new Date().toISOString()});
      }
      d.pages.forEach(p=>URL.revokeObjectURL(p.url));S.draft=null;
      d.result.length===1&&last?go("copie",last.id):go("copies");
    }catch(err){status.replaceChildren(h("p",{class:"notice err"},"Enregistrement impossible ("+(err.code||"erreur")+"). Réessayez."));}
  }
  return out;
}

/* ========== Réviser ========== */
function resourceLinks(c,s){
  const q=encodeURIComponent;const kw=c.kw+" "+s.classe;
  return [
    ["Lumni (vidéos et cours)","https://www.google.com/search?q="+q("site:lumni.fr "+kw)],
    ["Le Livre Scolaire (manuel gratuit)","https://www.google.com/search?q="+q("site:lelivrescolaire.fr "+kw)],
    ["Annales du brevet corrigées","https://www.google.com/search?q="+q("annales brevet "+c.mat+" corrigé "+c.kw)],
    ["Programme officiel du cycle 4",progUrl()]
  ];
}
function viewReviser(){
  const st=competenceStats(),s=student();
  if(S.param&&COMP[S.param])S.revMode="perso";
  const prog=S.revMode!=="perso";
  const lv=S.matiere==="Anglais"||S.matiere==="Italien",rm=["perso","brevet","interro"].concat(lv?["conv"]:[]).includes(S.revMode)?S.revMode:"prog";const modes=h("div",{class:"seg"},[["prog","Programme de 3e"],...(lv?[["conv","Conversation"]]:[]),["interro","Interro adaptée"],["brevet","Sujets du brevet"],["perso","Mes points faibles"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String(rm===k),onclick:()=>{S.revMode=k;try{localStorage.setItem("cr.revmode",k)}catch(_){}go("reviser");}},l)));
  if(rm==="conv")return viewConversation(s,modes);if(rm==="interro")return viewInterro(s,modes);if(rm==="brevet")return viewAnnales(s,modes);if(prog)return viewProgrammeComplet(s,modes);
  const order=comps().slice().sort((a,b)=>{const la=st[a.id].avg,lb=st[b.id].avg;if(la==null&&lb==null)return 0;if(la==null)return 1;if(lb==null)return -1;return la-lb;});
  const cur=COMP[S.param]||order[0];
  const side=h("div",{class:"side"},order.map(c=>h("button",{type:"button","aria-current":String(c.id===cur.id),onclick:()=>go("reviser",c.id)},h("span",null,c.label),chip(st[c.id].level))));
  return [h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},"Contenus de révision"),h("h2",null,"Réviser, compétence par compétence")),modes)),h("div",{class:"split"},side,compPanel(cur,st[cur.id],s))];
}
function compPanel(c,x,s){
  const panel=h("div",{style:"display:flex;flex-direction:column;gap:14px;min-width:0"});
  panel.append(h("div",{class:"card"},h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`${c.dom} · attendu de fin de cycle 4`),h("h3",null,c.label)),chip(x.level)),h("p",{class:"muted"},c.attendu),meter(x.level)));
  const errs=x.questions.filter(q=>q.maitrise<3);
  if(errs.length)panel.append(h("div",{class:"card"},h("h3",null,`Ce que montrent les copies (${errs.length})`),h("div",{class:"tbl"},h("table",null,h("tbody",null,errs.slice(0,8).map(q=>h("tr",null,h("td",null,h("div",{class:"muted",style:"font-size:.8rem"},q.evalTitre+" · "+q.num),q.intitule||q.notion),h("td",null,q.commentaire?h("span",{class:"pen"},q.commentaire):h("span",{class:"muted"},q.typeErreur)))))))));
  // Génération
  const status=h("div");
  const gen=h("div",{class:"card"},h("h3",null,"Générer du contenu adapté"),h("p",{class:"muted"},"La fiche et le test sont construits sur le programme de "+s.classe+" et sur les erreurs réelles de "+s.prenom+"."),
    h("div",{class:"form-row"},h("button",{class:"btn primary",type:"button",onclick:()=>generate("fiche")},"Créer une fiche de révision"),h("button",{class:"btn",type:"button",onclick:()=>generate("quiz")},"Créer un test de 6 questions")),status);
  if(!S.sample)gen.append(h("p",{class:"notice"},"Les fiches et les tests sont préparés avec Claude par ton parent."));
  if(S.sample)panel.append(gen);
  async function generate(kind){
    if(!S.sample)return;const ctl=new AbortController();
    status.replaceChildren(h("div",{class:"progress"},h("div",{class:"spin"}),h("span",null,kind==="fiche"?"Rédaction de la fiche…":"Préparation du test…"),h("button",{class:"btn small",type:"button",onclick:()=>ctl.abort()},"Arrêter")));
    try{
      const data=await S.sample.json(genPrompt(kind,c,x,s),{modelTier:"default",signal:ctl.signal,cache:false});
      if(kind==="quiz"&&!(Array.isArray(data?.questions)&&data.questions.length))throw{code:"invalid_json"};
      const ref=await S.db.collection("revisions").add({eleveId:S.studentId,competence:c.id,type:kind,titre:String(data.titre||(kind==="fiche"?"Fiche":"Test")),contenu:data,createdAt:new Date().toISOString()});
      status.replaceChildren();openRev=ref.id;render();
    }catch(err){status.replaceChildren(h("p",{class:"notice err"},err?.code==="cancelled"?"Génération arrêtée.":err?.code==="rate_limited"?"Trop de demandes pour le moment. Réessayez plus tard.":"La génération a échoué. Relancez-la."));}
  }
  // Révisions existantes
  const revs=myRevs().filter(r=>r.competence===c.id&&r.type!=="chapitre"&&r.type!=="annale");
  const lst=h("div",{class:"card"},h("h3",null,"Fiches et tests enregistrés"));
  if(!revs.length)lst.append(h("p",{class:"muted"},"Rien pour l'instant. Créez une fiche ou un test ci-dessus."));
  revs.forEach(r=>{const res=myResults().filter(z=>z.revisionId===r.id).sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];
    const body=h("div");const openIt=openRev===r.id;
    const row=h("div",{style:"display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--rule);padding-top:10px"},
      h("div",{style:"display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between"},h("button",{class:"row-btn",type:"button","aria-expanded":String(openIt),onclick:()=>{openRev=openRev===r.id?null:r.id;render();}},(r.type==="fiche"?"Fiche · ":"Test · ")+r.titre),
        h("span",{class:"muted",style:"font-size:.85rem"},dateFr(r.createdAt)+(res?` · dernier score ${res.score}/${res.total}`:""))),body);
    if(openIt)body.append(r.type==="fiche"?renderFiche(r.contenu):renderQuiz(r));
    lst.append(row);});
  panel.append(lst);
  panel.append(h("div",{class:"card"},h("h3",null,"Ressources externes"),h("div",{class:"links"},resourceLinks(c,s).map(([l,u])=>h("a",{class:"btn small",href:u,target:"_blank",rel:"noopener"},l+" ↗")))));
  return panel;
}
let openRev=null;

/* ========== Programme complet de 3e (fiches indépendantes des cours) ========== */
const CHAPITRES={
 "Français":[["F1","Classes et fonctions des mots","LANG-CLASSE"],["F2","La phrase complexe : propositions et subordonnées","LANG-PHRASE"],["F3","Modes, temps et voix ; valeur des temps","LANG-VERBE"],["F4","Accords, participe passé et homophones","LANG-ACCORD"],["F5","Formation des mots et lexique","LANG-LEX"],["F6","Figures de style, versification et registres","LIRE-INT"],["F7","Récit, points de vue et discours rapporté","LIRE-COMP"],["F8","Lire le sens profond d'un texte : implicite et interprétation","LIRE-INT"],["F9","L'argumentation","ECR-REDAC"],["F10","Se raconter, se représenter","CULT"],["F11","Dénoncer les travers de la société","CULT"],["F12","Visions poétiques du monde","CULT"],["F13","Agir dans la cité : individu et pouvoir","CULT"],["F14","Progrès et rêves scientifiques","CULT"],["F15","Réécriture et dictée","ECR-REEC"],["F16","Rédaction : sujet d'imagination et sujet de réflexion","ECR-REDAC"]],
 "Mathématiques":[["M1","Nombres : relatifs, fractions et priorités"],["M2","Puissances, notation scientifique et racines carrées"],["M3","Arithmétique : diviseurs, nombres premiers, décomposition"],["M4","Calcul littéral : développer, factoriser, identités remarquables","MATH-APPL"],["M5","Équations et équation produit nul","MATH-APPL"],["M6","Proportionnalité, pourcentages et vitesses","MATH-APPL"],["M7","Statistiques","MATH-DOC"],["M8","Probabilités","MATH-RAIS"],["M9","Notion de fonction"],["M10","Fonctions linéaires et affines"],["M11","Théorème de Pythagore et sa réciproque","MATH-RAIS"],["M12","Théorème de Thalès et triangles semblables","MATH-RAIS"],["M13","Trigonométrie","MATH-APPL"],["M14","Transformations : translation, rotation, homothétie","MATH-REPR"],["M15","Agrandissement, réduction, aires et volumes","MATH-APPL"],["M16","Sections de solides et repérage sur la sphère","MATH-REPR"],["M17","Algorithmique et programmation (Scratch)","MATH-RAIS"],["M18","Démontrer et rédiger une preuve","MATH-RAIS"]],
 "Physique-chimie":[["P1","Atomes, ions et éléments chimiques"],["P2","pH, solutions acides et basiques"],["P3","Transformations chimiques et équations de réaction"],["P4","L'Univers et le système solaire"],["P5","Mouvements et vitesse","PC-APPL"],["P6","Actions mécaniques et forces","PC-REPR"],["P7","Poids, masse et gravitation universelle","PC-APPL"],["P8","L'énergie : formes, conversions, conservation"],["P9","Électricité : lois, puissance et énergie","PC-APPL"],["P10","Signaux : lumière et son"]],
 "SVT":[["S1","Chromosomes, ADN et gènes"],["S2","Hérédité : méiose, fécondation, diversité génétique","SVT-RAIS"],["S3","Évolution et biodiversité","SVT-RAIS"],["S4","Microbes, système immunitaire et vaccination"],["S5","Système nerveux et comportements responsables"],["S6","Nutrition, digestion et microbiote"],["S7","Reproduction humaine"],["S8","Météo, climat et changement climatique","SVT-DOC"],["S9","Écosystèmes, ressources et activités humaines","SVT-DOC"],["S10","Risques naturels : séismes et volcans","SVT-DOC"]],
 "Technologie":[["T1","Besoin, fonction d'usage et cahier des charges"],["T2","Matériaux et cycle de vie"],["T3","Chaînes d'énergie et d'information","TECH-REPR"],["T4","Sources d'énergie et centrales"],["T5","Programmation et algorithmes","TECH-RAIS"],["T6","Réseaux et objets connectés"],["T7","Modélisation, simulation et prototypage","TECH-REPR"]],
 "Histoire-géographie-EMC":[["H1","La Première Guerre mondiale, une guerre totale"],["H2","Démocraties fragilisées et régimes totalitaires (1918-1939)"],["H3","La Seconde Guerre mondiale, guerre d'anéantissement"],["H4","La France défaite : Vichy, collaboration et Résistance"],["H5","Indépendances et décolonisation"],["H6","La guerre froide"],["H7","Construction européenne et monde depuis 1989"],["H8","La République de 1944 à 1986 : refonder, femmes et société"],["G1","Les aires urbaines","HG-DOC"],["G2","Les espaces productifs","HG-DOC"],["G3","Les espaces de faible densité","HG-DOC"],["G4","Aménager le territoire","HG-REPR"],["G5","Les territoires ultramarins"],["G6","La France et l'Union européenne"],["E1","EMC : citoyenneté, droits et devoirs"],["E2","EMC : la défense et l'engagement"],["E3","EMC : laïcité et valeurs de la République"],["R1","Méthode : le développement construit","HG-REDAC"]],
 "Anglais":[["A1","Prétérit et present perfect","ANG-GRAM"],["A2","Futur, conditionnel et hypothèses (if)","ANG-GRAM"],["A3","Les modaux : can, must, should, might","ANG-GRAM"],["A4","Passif et discours indirect","ANG-GRAM"],["A5","Comparatifs, superlatifs et relatives","ANG-GRAM"],["A6","Villes du monde anglophone","ANG-CULT"],["A7","Cinéma, arts et médias","ANG-CULT"],["A8","Libertés et droits civiques","ANG-CULT"],["A9","Environnement et défis du monde","ANG-LEX"],["A10","Réussir l'expression écrite","ANG-EE"]],
 "Italien":[["I1","Présent des verbes réguliers et irréguliers","ITA-GRAM"],["I2","Articles et prépositions articulées","ITA-GRAM"],["I3","Passato prossimo et accords","ITA-GRAM"],["I4","Imperfetto et futuro","ITA-GRAM"],["I5","Pronoms et possessifs","ITA-GRAM"],["I6","Vie quotidienne et école","ITA-LEX"],["I7","Villes et régions d'Italie","ITA-CULT"],["I8","Art et patrimoine italiens","ITA-CULT"],["I9","Cuisine, fêtes et traditions","ITA-CULT"]]
};
function chapList(){const lv=S.matiere==="Anglais"||S.matiere==="Italien";return (CHAPITRES[S.matiere]||[]).map(([id,titre,comp])=>({id:S.matiere+":"+id,titre,comp:comp&&COMP[comp]?comp:(S.matiere==="Français"?"CULT":PFX[S.matiere]+(lv?"-GRAM":"-CONN"))}));}
function viewProgrammeComplet(s,modes){
  const chs=chapList(),revs=myRevs().filter(r=>r.type==="chapitre"),res=myResults();
  const ficheOf=id=>revs.find(r=>r.chapitre===id);
  const cur=chs.find(c=>c.id===S.param)||chs[0];
  const tag=c=>{const f=ficheOf(c.id);if(!f)return h("span",{class:"chip cn"},"À venir");const sc=res.filter(z=>z.revisionId===f.id).sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];return sc?chip(levelOf(sc.score/sc.total*3)):h("span",{class:"chip c2"},"Fiche prête");};
  const done=chs.filter(c=>ficheOf(c.id)).length;
  const head=h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`${S.matiere} · programme officiel de 3e · toute l'année`),h("h2",null,"Le programme, chapitre par chapitre")),modes),
    h("p",{class:"muted"},`Fiches indépendantes des cours du collège : rappel de 4e, cours complet de 3e, approfondissement au niveau des collèges les plus exigeants, pont vers la seconde et test. ${done} fiche${done>1?"s":""} sur ${chs.length} créée${done>1?"s":""}.`));
  if(!cur)return [head,h("p",{class:"muted"},"Pas encore de chapitres pour cette matière.")];
  const side=h("div",{class:"side"},chs.map(c=>h("button",{type:"button","aria-current":String(c.id===cur.id),onclick:()=>go("reviser",c.id)},h("span",null,c.titre),tag(c))));
  return [head,h("div",{class:"split"},side,chapPanel(cur,ficheOf(cur.id),s))];
}
function chapPanel(c,f,s){
  const panel=h("div",{style:"display:flex;flex-direction:column;gap:14px;min-width:0"});
  const status=h("div");
  async function gen(){
    if(!S.sample){status.replaceChildren(h("p",{class:"notice err"},"Les fiches et les tests sont préparés avec Claude par ton parent."));return;}
    const ctl=new AbortController();
    status.replaceChildren(h("div",{class:"progress"},h("div",{class:"spin"}),h("span",null,"Rédaction de la fiche… une à deux minutes"),h("button",{class:"btn small",type:"button",onclick:()=>ctl.abort()},"Arrêter")));
    try{
      const data=await S.sample.json(chapPrompt(c,s),{modelTier:"complex",signal:ctl.signal,cache:false});
      if(!data||!Array.isArray(data.sections)||!data.sections.length)throw{code:"invalid_json"};
      await S.db.collection("revisions").add({eleveId:S.studentId,matiere:S.matiere,competence:c.comp,chapitre:c.id,type:"chapitre",titre:String(data.titre||c.titre),contenu:data,createdAt:new Date().toISOString()});
      status.replaceChildren();render();
    }catch(err){status.replaceChildren(h("p",{class:"notice err"},err?.code==="cancelled"?"Génération arrêtée.":err?.code==="rate_limited"?"Trop de demandes pour le moment. Réessayez plus tard.":"La génération a échoué. Relancez-la."));}
  }
  panel.append(h("div",{class:"card"},h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`${S.matiere} · 3e`+(f?" · "+dateFr(f.createdAt):"")),h("h3",null,c.titre)),null),
    f?null:h("p",{class:"muted"},"Rappel des notions de 4e, cours complet de 3e avec une image pour comprendre chaque partie, approfondissement avec un défi, pont vers la seconde et test de 10 questions."),
    f?null:h("p",{class:"notice"},"Cette fiche n'est pas encore prête. Elle sera ajoutée avec Claude par ton parent."),status));
  if(f){if((f.contenu?.enClasse||[]).length)panel.append(carteEnClasse(f));if((f.contenu?.videos||[]).length||S.role==="parent")panel.append(carteVideos(f));const co=carteOfficiel(f);if(co)panel.append(co);panel.append(h("div",{class:"card"},ficheChapitre(f.contenu,c.id)));if((f.contenu?.questions||[]).length)panel.append(h("div",{class:"card"},h("h3",null,"Test du chapitre"),renderQuiz(f)));}
  return panel;
}
function rt(s){return String(s??"").split("**").map((p,i)=>i%2?h("b",null,p):p);}
function renderChapitre(f){
  f=f||{};if(!f.accroche&&!Array.isArray(f.essentiel))return renderChapitreV1(f);
  const box=(cls,title,...kids)=>h("div",{class:"blk "+cls},h("span",{class:"eyebrow"},title),...kids);
  const ul=a=>h("ul",{class:"ul"},(a||[]).map(p=>h("li",null,rt(p))));
  return h("div",{class:"fiche"},
    f.accroche&&h("p",{class:"hook"},rt(f.accroche)),
    f.rappel4e&&box("b4","Rappel de 4e",f.rappel4e.intro&&h("p",null,rt(f.rappel4e.intro)),ul(f.rappel4e.points)),
    (f.essentiel||[]).length?h("div",{class:"key3"},h("span",{class:"eyebrow"},`L'essentiel en ${f.essentiel.length} idées`),h("ol",null,f.essentiel.map(p=>h("li",null,rt(p))))):null,
    (f.sections||[]).map((x,i)=>h("div",{class:"sec-card"},h("h4",null,h("span",{class:"secn"},i+1),h("span",null,rt(x.titre))),x.idee&&h("p",{class:"idee"},rt(x.idee)),x.texte&&h("p",null,rt(x.texte)),(x.points||[]).length?ul(x.points):null,x.visuel?renderVisuel(x.visuel):null,x.exemple&&h("p",{class:"ex"},h("b",null,"Exemple : "),rt(x.exemple)),x.image&&h("p",{class:"img"},h("b",null,"Image pour comprendre : "),rt(x.image)),x.piege&&h("p",{class:"piege"},h("b",null,"Piège : "),rt(x.piege)))),
    f.memo&&box("memo","Astuce pour retenir",h("p",null,rt(f.memo))),
    (f.vocabulaire||[]).length?box("voc","Les mots à connaître · touche une carte pour voir la définition",h("div",{class:"flips"},f.vocabulaire.map(v=>{const b=h("button",{type:"button",class:"flip","aria-pressed":"false"},h("b",null,v.mot||""),h("span",null,rt(v.def)));b.addEventListener("click",()=>b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true")));return b;}))):null,
    f.approfondir&&box("plus","Pour aller plus loin",h("h4",null,rt(f.approfondir.titre)),f.approfondir.texte&&h("p",null,rt(f.approfondir.texte)),(f.approfondir.points||[]).length?ul(f.approfondir.points):null,f.approfondir.defi&&h("details",{class:"ex"},h("summary",{style:"cursor:pointer"},h("b",null,"Défi : "),rt(f.approfondir.defi.question)),h("p",{style:"margin-top:6px"},h("b",null,"Corrigé : "),rt(f.approfondir.defi.corrige)))),
    f.seconde&&box("sec","Et au lycée ?",h("h4",null,rt(f.seconde.titre)),h("p",null,rt(f.seconde.texte))),
    (f.aRetenir||[]).length?box("ret","À retenir",ul(f.aRetenir)):null);
}
function renderChapitreV1(f){
  f=f||{};const box=(cls,title,...kids)=>h("div",{class:"blk "+cls},h("span",{class:"eyebrow"},title),...kids);
  return h("div",{class:"fiche"},
    f.rappel4e&&box("b4","Rappel de 4e",f.rappel4e.intro&&h("p",null,f.rappel4e.intro),h("ul",{class:"ul"},(f.rappel4e.points||[]).map(p=>h("li",null,p)))),
    f.essentiel&&h("p",{class:"lead"},f.essentiel),
    (f.sections||[]).map(x=>h("div",{class:"rule-card"},h("h4",null,x.titre||""),h("p",null,x.texte||""),x.exemple&&h("p",{class:"ex"},x.exemple),x.image&&h("p",{class:"img"},h("b",null,"Image pour comprendre : "),x.image))),
    (f.vocabulaire||[]).length?box("voc","Vocabulaire",h("dl",{class:"dl"},f.vocabulaire.flatMap(v=>[h("dt",null,v.mot||""),h("dd",null,v.def||"")]))):null,
    f.approfondir&&box("plus","Pour aller plus loin",h("h4",null,f.approfondir.titre||""),h("p",null,f.approfondir.texte||""),f.approfondir.defi&&h("details",{class:"ex"},h("summary",{style:"cursor:pointer"},h("b",null,"Défi : "),f.approfondir.defi.question||""),h("p",{style:"margin-top:6px"},h("b",null,"Corrigé : "),f.approfondir.defi.corrige||""))),
    f.seconde&&box("sec","Pont vers la seconde",h("h4",null,f.seconde.titre||""),h("p",null,f.seconde.texte||"")),
    (f.aRetenir||[]).length?box("ret","À retenir",h("ul",{class:"ul"},f.aRetenir.map(p=>h("li",null,p)))):null);
}
function chapPrompt(c,s){
  const lv=S.matiere==="Anglais"||S.matiere==="Italien";
  return `Tu es professeur de ${S.matiere} en 3e dans un collège parmi les plus exigeants de France (niveau des classes de collège d'Henri-IV, Louis-le-Grand ou Stanislas) et tu prépares aussi tes élèves au lycée.
Élève : ${s.prenom}, 3e, collège public, brevet en fin d'année. Points forts : sciences, histoire-géographie. Points faibles : rédaction, orthographe, compréhension fine des textes.
Chapitre : « ${c.titre} », programme officiel de ${S.matiere} de 3e (cycle 4).
Rédige une fiche de cours complète, indépendante de ses cours, en t'adressant à lui (tutoiement), dans un français simple et exact${lv?", avec les exemples dans la langue étudiée suivis de leur traduction":""}.
STYLE, le plus important : ${s.prenom} a 14 ans et la lecture n'est pas son point fort. Écris comme un bon prof qui parle à un ado, pas comme un manuel.
- Phrases courtes : 15 mots maximum, une seule idée par phrase. Pas de subordonnées en cascade.
- Mots simples. Chaque mot technique est expliqué en quelques mots la première fois.
- Ton direct et vivant, jamais enfantin.
- Des puces plutôt que des paragraphes. Jamais plus de 2 phrases d'affilée.
- Mets en gras avec **double astérisque** un ou deux mots-clés par partie, pas plus.
- Ouvre la fiche par une accroche : une question ou une scène de la vie d'un ado de 14 ans (sport, jeux vidéo, réseaux, musique, copains) qui montre à quoi sert le chapitre.
- Exemples et images tirés de son quotidien. Une astuce mémotechnique pour retenir l'essentiel.
CONTENU :
- Commence par un rappel des notions de 4e (et de 5e si besoin) indispensables pour ce chapitre.
- Couvre tout ce que le programme de 3e attend sur ce chapitre.
- Pour chaque partie : un exemple concret et une image pour comprendre, c'est-à-dire une métaphore prise hors de la matière (nature, sport, vie en société).
- Approfondissement : ce que les collèges les plus exigeants traitent en plus (une notion, un raisonnement, un document ou une œuvre), avec un défi de niveau concours pour collégiens et son corrigé détaillé.
- Visuels : ajoute un visuel aux parties qui s'y prêtent, au moins 2 par fiche en maths, sciences, technologie et histoire-géographie, 1 en français et en langues s'il aide vraiment. Frise pour une chronologie, courbe pour une fonction ou une évolution, barres pour comparer des valeurs, étapes pour un processus ou une chaîne, tableau pour comparer, figure SVG pour la géométrie ou un schéma. Données réelles et exactes uniquement ; un exemple inventé est annoncé comme tel dans son titre. Figure SVG : viewBox='0 0 400 260', traits stroke='currentColor', remplissages clairs, textes font-size='14', ni image, ni lien, ni script.
- Pont vers la seconde : ce que ce chapitre devient au lycée et pourquoi il compte.
- Termine par un test de 10 questions de difficulté progressive, la dernière au niveau de l'approfondissement : 5 à choix multiple (4 options, une seule juste), 2 vrai ou faux, 2 phrases à compléter (réponse d'un à trois mots, orthographe exacte), 1 remise en ordre (étapes, dates ou mots d'une phrase) si le chapitre s'y prête, sinon un choix multiple de plus.
Vérifie l'exactitude de chaque fait, date, formule et règle. N'invente ni citation ni chiffre.
Réponds UNIQUEMENT avec ce JSON :
{"titre":"titre court","accroche":"2 phrases maximum","rappel4e":{"intro":"une phrase courte","points":["3 à 5 puces courtes"]},"essentiel":["idée clé 1, 12 mots maximum","idée clé 2","idée clé 3"],"sections":[{"titre":"titre court et parlant","idee":"l'idée en une phrase","points":["2 à 4 puces courtes"],"exemple":"...","image":"...","piege":"erreur fréquente à éviter, ou null","visuel":null}],"memo":"une astuce mémotechnique","vocabulaire":[{"mot":"...","def":"définition en 12 mots maximum"}],"approfondir":{"titre":"...","points":["2 à 4 puces courtes"],"defi":{"question":"...","corrige":"corrigé pas à pas, phrases courtes"}},"seconde":{"titre":"...","texte":"2 phrases courtes"},"aRetenir":["..."],"questions":[{"type":"qcm","q":"...","options":["...","...","...","..."],"answer":0,"explication":"1 à 2 phrases courtes"},{"type":"vf","q":"une affirmation","answer":true,"explication":"..."},{"type":"trou","q":"phrase avec ___ à compléter","answer":["réponse","variante acceptée"],"explication":"..."},{"type":"ordre","q":"consigne","items":["élément 1 dans le bon ordre","élément 2","élément 3","élément 4"],"explication":"..."}]}
Formats possibles pour "visuel" : {"type":"frise","titre":"...","items":[{"date":"1914","label":"..."}]} ou {"type":"courbe","titre":"...","x":"nom de l'axe horizontal","y":"nom de l'axe vertical","points":[[0,1],[1,3]]} ou {"type":"barres","titre":"...","unite":"...","donnees":[{"label":"...","valeur":12}]} ou {"type":"etapes","titre":"...","items":["...","..."]} ou {"type":"tableau","titre":"...","entetes":["..."],"lignes":[["..."]]} ou {"type":"figure","titre":"...","svg":"<svg viewBox='0 0 400 260' xmlns='http://www.w3.org/2000/svg'>...</svg>"}
3 à 6 sections, 4 à 8 mots de vocabulaire, 4 à 6 points à retenir, exactement 10 questions.`;
}
function genPrompt(kind,c,x,s){
  const errs=x.questions.filter(q=>q.maitrise<3).slice(0,12).map(q=>`- [${q.evalTitre}, ${q.num}] ${q.intitule||q.notion} | réponse : ${q.reponse||"?"} | annotation du prof : ${q.commentaire||"aucune"} | erreur : ${q.typeErreur}`).join("\n")||"(aucune erreur relevée : fais une révision générale de la compétence)";
  const base=`Tu es professeur de ${c.mat} au collège. Élève : ${s.prenom}, classe de ${s.classe}, programme de ${c.mat} du cycle 4. Explique avec des exemples et des métaphores prises hors de la matière (nature, sport, vie en société).
Compétence travaillée : ${c.label} — attendu : ${c.attendu}
Erreurs réelles relevées dans ses copies :
${errs}
Reste strictement au niveau et au programme de ${s.classe}. Écris en français simple, en t'adressant à l'élève (tutoiement). Appuie-toi sur ses erreurs précises.`;
  if(kind==="fiche")return base+`
Rédige une fiche de révision courte. Réponds UNIQUEMENT avec ce JSON :
{"titre":"...","objectif":"une phrase","rappel":"le point de cours essentiel en 3-4 phrases","regles":[{"titre":"...","texte":"...","exemple":"..."}],"erreurs":[{"constat":"ce que tu as écrit ou fait","correction":"ce qu'il fallait écrire ou faire"}],"methode":["étape 1","étape 2","étape 3"],"exercice":{"consigne":"un exercice court","corrige":"le corrigé"}}
3 à 4 règles, 2 à 3 erreurs tirées de ses copies.`;
  return base+`
Crée un test de 6 questions à choix multiple (4 options, une seule juste), de difficulté progressive, qui vérifient précisément les points où il s'est trompé. Réponds UNIQUEMENT avec ce JSON :
{"titre":"...","questions":[{"q":"...","options":["...","...","...","..."],"answer":0,"explication":"pourquoi c'est la bonne réponse"}]}`;
}
function renderFiche(f){
  f=f||{};return h("div",{class:"fiche"},
    f.objectif&&h("p",null,h("b",null,"Objectif : "),f.objectif),
    f.rappel&&h("p",null,f.rappel),
    (f.regles||[]).map(r=>h("div",{class:"rule-card"},h("h4",null,r.titre||""),h("p",null,r.texte||""),r.exemple&&h("p",{class:"ex"},r.exemple))),
    (f.erreurs||[]).length?h("div",{style:"display:flex;flex-direction:column;gap:8px"},h("h4",null,"Tes erreurs, corrigées"),(f.erreurs||[]).map(e=>h("div",{class:"duo"},h("div",{class:"his"},h("span",{class:"eyebrow"},"Dans ta copie"),h("p",null,e.constat||"")),h("div",{class:"exp"},h("span",{class:"eyebrow"},"Ce qu'il fallait"),h("p",null,e.correction||""))))):null,
    (f.methode||[]).length?h("div",null,h("h4",null,"La méthode"),h("ol",{style:"margin:6px 0 0;padding-left:20px"},f.methode.map(m=>h("li",null,m)))):null,
    f.exercice&&h("details",{class:"ex"},h("summary",{style:"cursor:pointer"},h("b",null,"Exercice : "),f.exercice.consigne||""),h("p",{style:"margin-top:6px"},h("b",null,"Corrigé : "),f.exercice.corrige||"")));
}
function renderVisuel(v){
  if(!v||typeof v!=="object")return null;
  const wrap=h("figure",{class:"vis"},v.titre?h("figcaption",null,String(v.titre)):null);
  try{
    if(v.type==="frise")wrap.append(h("div",{class:"frise"},(v.items||[]).map(it=>h("div",{class:"fr-it"},h("span",{class:"fr-d"},String(it.date??"")),h("span",{class:"fr-l"},rt(it.label))))));
    else if(v.type==="barres"){const d=(v.donnees||[]).filter(x=>isFinite(Number(x.valeur)));if(!d.length)return null;const mx=Math.max(...d.map(x=>Math.abs(Number(x.valeur))),1e-9);wrap.append(h("div",{class:"bars"},d.map(x=>h("div",{class:"bar-row"},h("span",null,String(x.label??"")),h("div",{class:"bar-track"},h("div",{class:"bar-fill vb",style:`width:${Math.abs(Number(x.valeur))/mx*100}%`})),h("span",{class:"num"},fmt(Number(x.valeur))+(v.unite?" "+v.unite:""))))));}
    else if(v.type==="courbe")wrap.append(lineChart(v));
    else if(v.type==="etapes")wrap.append(h("div",{class:"steps"},(v.items||[]).flatMap((t,i,a)=>[h("div",{class:"step"},rt(t)),i<a.length-1?h("span",{class:"arr","aria-hidden":"true"},"→"):null])));
    else if(v.type==="tableau")wrap.append(h("div",{class:"tbl"},h("table",null,h("thead",null,h("tr",null,(v.entetes||[]).map(t=>h("th",null,String(t))))),h("tbody",null,(v.lignes||[]).map(l=>h("tr",null,(l||[]).map(c=>h("td",null,rt(c)))))))));
    else if(v.type==="figure"){const s=safeSvg(v.svg);if(!s)return null;wrap.append(s);}
    else return null;
  }catch(e){return null;}
  return wrap;
}
function safeSvg(src){try{const doc=new DOMParser().parseFromString(String(src||""),"image/svg+xml");const svg=doc.documentElement;if(!svg||svg.nodeName.toLowerCase()!=="svg"||doc.querySelector("parsererror"))return null;svg.querySelectorAll("script,foreignObject,iframe,image,use,a,style,animate,set").forEach(n=>n.remove());for(const el of [svg,...svg.querySelectorAll("*")])for(const at of [...el.attributes]){const n=at.name.toLowerCase();if(n.startsWith("on")||n.includes("href")||/url\(|javascript:/i.test(at.value))el.removeAttribute(at.name);}svg.removeAttribute("width");svg.removeAttribute("height");svg.setAttribute("class","fig");svg.setAttribute("role","img");return document.importNode(svg,true);}catch(e){return null;}}
function lineChart(v){
  const pts=(v.points||[]).map(p=>[Number(p?.[0]),Number(p?.[1])]).filter(p=>isFinite(p[0])&&isFinite(p[1]));
  const ns="http://www.w3.org/2000/svg",W=400,H=240,L=46,B=34,T=22,R=12;const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("class","fig");svg.setAttribute("role","img");
  if(pts.length<2)return svg;
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs);let y0=Math.min(0,...ys),y1=Math.max(0,...ys);if(y1===y0)y1=y0+1;
  const X=x=>L+(x-x0)/((x1-x0)||1)*(W-L-R),Y=y=>H-B-(y-y0)/(y1-y0)*(H-B-T);
  const mk=(t,a,txt)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;svg.append(e);return e;};
  mk("line",{x1:L,y1:Y(0),x2:W-R,y2:Y(0),stroke:"var(--rule-strong)"});mk("line",{x1:L,y1:T,x2:L,y2:H-B,stroke:"var(--rule-strong)"});
  [y0,(y0+y1)/2,y1].forEach(t=>mk("text",{x:L-6,y:Y(t)+4,"text-anchor":"end","font-size":11,fill:"var(--muted)"},fmt(t)));
  [x0,(x0+x1)/2,x1].forEach(t=>mk("text",{x:X(t),y:H-B+16,"text-anchor":"middle","font-size":11,fill:"var(--muted)"},fmt(t)));
  mk("polyline",{points:pts.map(p=>X(p[0])+","+Y(p[1])).join(" "),fill:"none",stroke:"var(--blue)","stroke-width":2.5,"stroke-linejoin":"round"});
  pts.forEach(p=>mk("circle",{cx:X(p[0]),cy:Y(p[1]),r:3.5,fill:"var(--blue)"}));
  if(v.x)mk("text",{x:W-R,y:H-4,"text-anchor":"end","font-size":12,fill:"var(--ink)"},String(v.x));
  if(v.y)mk("text",{x:L,y:12,"font-size":12,fill:"var(--ink)"},String(v.y));
  return svg;
}
function normTxt(s){return String(s??"").toLowerCase().replace(/[’']/g,"'").replace(/\s+/g," ").trim().replace(/[.!?]$/,"");}
function hashStr(s){let x=7;for(const c of String(s))x=(x*31+c.charCodeAt(0))|0;return x;}
function renderQuiz(r){
  const qs=(r.contenu?.questions||[]).map(q=>({...q,type:q.type||"qcm"})).filter(q=>q.q&&(q.type==="vf"||(q.type==="trou"&&q.answer!=null)||(q.type==="ordre"&&Array.isArray(q.items)&&q.items.length>1)||(q.type==="qcm"&&Array.isArray(q.options))));
  if(!qs.length)return h("p",{class:"muted"},"Pas de questions.");
  const pid=S.studentId+"_"+r.id,lk="cr.p."+pid;
  const saved=S.progress.find(p=>p.id===pid);
  let ans={},finished=false,chain=Promise.resolve();
  if(saved){ans={...(saved.answers||{})};finished=!!saved.done;}
  try{const b=JSON.parse(localStorage.getItem(lk)||"null");if(b&&(!saved||String(b.updatedAt)>String(saved.updatedAt||""))){ans={...(b.answers||{})};finished=!!b.done;}}catch(_){}
  const st=h("p",{class:"save muted"},Object.keys(ans).length&&!finished?"Tu reprends là où tu t'étais arrêté.":"");
  const score=h("div",{class:"qscore"}),root=h("div",{class:"qwrap"});
  function persist(){const data={eleveId:S.studentId,revisionId:r.id,answers:ans,done:finished,updatedAt:new Date().toISOString()};try{localStorage.setItem(lk,JSON.stringify(data))}catch(_){}
    if(!S.db)return;chain=chain.then(()=>S.db.doc("progres/"+pid).set(data)).then(()=>{if(!finished)st.textContent="Enregistré automatiquement";}).catch(()=>{st.textContent="Hors connexion : tes réponses sont gardées sur cet appareil.";});}
  function paintScore(){const n=Object.keys(ans).length,ok=Object.values(ans).filter(a=>a&&a.ok).length;score.replaceChildren(h("div",{class:"bar-track"},h("div",{class:"bar-fill ok",style:`width:${n/qs.length*100}%`})),h("span",{class:"num"},`${n}/${qs.length} · ${ok} juste${ok>1?"s":""}`));}
  async function complete(){finished=true;persist();const ok=Object.values(ans).filter(a=>a&&a.ok).length;st.textContent=`Test terminé : ${ok}/${qs.length}. Score enregistré.`;try{await S.db.collection("resultats").add({eleveId:S.studentId,competence:r.competence,revisionId:r.id,score:ok,total:qs.length,date:new Date().toISOString()});}catch(_){st.textContent=`Test terminé : ${ok}/${qs.length}.`;}}
  function answer(i,v,ok){if(ans[i])return;ans[i]={v,ok};persist();paintScore();if(Object.keys(ans).length===qs.length&&!finished)complete();build();}
  function fb(q,ok,extra){const d=detailQuestion(q);return h("div",{class:"fbs"},verdict(q,ok,extra),d&&h("p",{class:"fb-detail"},h("b",null,"Pour comprendre. "),rt(d)));}
  function verdict(q,ok,extra){return h("p",{class:"fb "+(ok?"ok":"ko")},h("b",null,ok?"Juste. ":"Pas tout à fait. "),extra||null," ",rt(q.explication||""));}
  function build(){root.replaceChildren(...qs.map((q,i)=>avecMatiere(q.matiere,()=>{const a=ans[i];const box=h("div",{class:"q"});const lab={qcm:"Choix multiple",vf:"Vrai ou faux",trou:"Complète",ordre:"Remets dans l'ordre"}[q.type];
    box.append(h("span",{class:"qtype"},`${i+1} / ${qs.length} · ${lab}`),...(q.source?[h("span",{class:"q-src"},q.source)]:[]),...(q.contexte?[h("p",{class:"q-ctx"},h("b",null,"Rappel. "),rt(q.contexte))]:[]),h("b",null,rt(q.q)));
    if(q.type==="qcm"||q.type==="vf"){const opts=q.type==="vf"?["Vrai","Faux"]:q.options.map(String);const good=q.type==="vf"?([true,"true","vrai","Vrai"].includes(q.answer)?0:1):Number(q.answer);
      const o=h("div",{class:"opts"});opts.forEach((t,j)=>{const b=h("button",{type:"button",id:`${r.id}_${i}_${j}`},rt(t));if(a){b.disabled=true;if(j===good)b.classList.add("right");else if(j===a.v)b.classList.add("wrong");}else b.addEventListener("click",()=>answer(i,j,j===good));o.append(b);});box.append(o);
      if(a)box.append(fb(q,a.ok,a.ok?null:h("span",null,"Réponse : ",rt(String(opts[good]).replace(/\.$/,"")),". ")));}
    else if(q.type==="trou"){const acc=(Array.isArray(q.answer)?q.answer:[q.answer]).map(String);const inp=h("input",{type:"text",id:`${r.id}_${i}_t`,autocomplete:"off",autocapitalize:acc.every(x=>/^[A-Z]{1,4}$/.test(x))?"characters":"off",spellcheck:"false","aria-label":"Ta réponse"});const ok1=()=>{const v=inp.value.trim();if(v)answer(i,v,acc.some(x=>normTxt(x)===normTxt(v)));};inp.addEventListener("keydown",e=>{if(e.key==="Enter")ok1();});
      if(a){inp.value=a.v;inp.disabled=true;}box.append(h("div",{class:"trou"},inp,a?null:h("button",{class:"btn primary",type:"button",onclick:ok1},"Valider")));if(a)box.append(fb(q,a.ok,a.ok?null:h("span",null,"Réponse attendue : ",rt(acc[0]),". ")));}
    else{const items=q.items.map(String);const mix=items.map((t,k)=>[hashStr(t+i),k]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);const pick=a?[...a.v]:[];const seq=h("div",{class:"seq"}),pool=h("div",{class:"ord"});
      const paint=()=>avecMatiere(q.matiere,()=>{seq.replaceChildren(...pick.map((k,n)=>h("span",null,`${n+1}. `,rt(items[k]))));pool.replaceChildren(...mix.map(k=>{const b=h("button",{type:"button",disabled:!!(a||pick.includes(k))},rt(items[k]));if(!a)b.addEventListener("click",()=>{pick.push(k);if(pick.length===items.length)answer(i,pick,pick.every((x,n)=>x===n));else paint();});return b;}));});paint();
      box.append(h("p",{class:"muted",style:"font-size:.88rem"},"Touche les étiquettes dans le bon ordre."),pool,seq);if(!a)box.append(h("button",{class:"link",type:"button",onclick:()=>{pick.length=0;paint();}},"Effacer"));else box.append(fb(q,a.ok,a.ok?null:"Bon ordre : "+items.join(" → ")+"."));}
    return box;})));}
  const reset=h("button",{class:"btn small",type:"button",onclick:()=>{ans={};finished=false;persist();st.textContent="";paintScore();build();}},"Recommencer le test");
  paintScore();build();
  return h("div",null,score,st,root,h("div",{style:"margin-top:10px"},reset));
}
function renderQuizV1(r){
  const qs=(r.contenu?.questions||[]).filter(q=>Array.isArray(q.options));const ans={};
  const score=h("p",{class:"muted"});const wrap=h("div");
  const saveBtn=h("button",{class:"btn primary small",type:"button",disabled:true,onclick:async()=>{saveBtn.disabled=true;const ok=Object.values(ans).filter(Boolean).length;
    try{await S.db.collection("resultats").add({eleveId:S.studentId,competence:r.competence,revisionId:r.id,score:ok,total:qs.length,date:new Date().toISOString()});score.textContent=`Score enregistré : ${ok}/${qs.length}. Le niveau de la compétence est mis à jour.`;}
    catch(err){saveBtn.disabled=false;score.textContent="Enregistrement impossible. Réessayez.";}}},"Enregistrer le score");
  qs.forEach((q,i)=>{const fb=h("p",{class:"muted",hidden:true});const opts=h("div",{class:"opts"});
    q.options.forEach((o,j)=>opts.append(h("button",{type:"button",id:`${r.id}_${i}_${j}`,onclick:()=>{ans[i]=j===Number(q.answer);[...opts.children].forEach((b,k)=>{b.disabled=true;if(k===Number(q.answer))b.classList.add("right");else if(k===j)b.classList.add("wrong");});fb.hidden=false;fb.textContent=(ans[i]?"Juste. ":"Pas tout à fait. ")+(q.explication||"");
      const done=Object.keys(ans).length;score.textContent=`${Object.values(ans).filter(Boolean).length} / ${done} répondue${done>1?"s":""} sur ${qs.length}`;saveBtn.disabled=done<qs.length;}},String(o))));
    wrap.append(h("div",{class:"q"},h("b",null,`${i+1}. ${q.q||""}`),opts,fb));});
  return h("div",null,wrap,h("div",{style:"display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:8px"},saveBtn,score));
}

/* ========== Programme ========== */
function viewProgramme(){
  const s=student(),st=competenceStats(),ev=myEvals();
  const fr=S.matiere==="Français";
  const entrees=fr?(ENTREES[s.classe]||[]):[...new Set(ev.map(e=>e.chapitre).filter(Boolean))];
  const byEntree=e=>ev.filter(x=>fr?x.entree===e:x.chapitre===e);
  const doms=[...new Set(comps().map(c=>c.dom))];
  return [
    h("section",null,h("div",{class:"head"},h("div",null,h("span",{class:"eyebrow"},`Référentiel · ${S.matiere} · ${s.classe} · cycle 4`),h("h2",null,"Le programme, et ce qui a été évalué")),h("a",{class:"btn small",href:progUrl(),target:"_blank",rel:"noopener"},"Programme officiel ↗")),
      h("p",{class:"muted"},fr?"Programme de français du cycle 4 (2020), en vigueur en 3e jusqu'en 2027-2028. Les copies sont rattachées à ces entrées et à ces compétences.":`Programme de ${S.matiere} du cycle 4. Les copies sont rattachées aux chapitres évalués et à ces compétences.`)),
    h("div",{class:"grid g2"},
      h("div",{class:"card"},h("h3",null,fr?`Entrées du programme de ${s.classe}`:"Chapitres évalués"),h("div",null,entrees.map((e,i)=>{const n=byEntree(e).length;return h("div",{class:"entree"},h("div",null,h("span",null,e),fr&&s.classe==="3e"&&i===4?h("div",{class:"muted",style:"font-size:.8rem"},"Entrée complémentaire"):null),n?h("span",{class:"chip c3"},`${n} copie${n>1?"s":""}`):h("span",{class:"chip cn"},"Pas encore évaluée"));}))),
      h("div",{class:"card"},h("h3",null,"Compétences"),doms.map(d=>h("div",{style:"display:flex;flex-direction:column"},h("span",{class:"eyebrow",style:"margin-top:8px"},d),comps().filter(c=>c.dom===d).map(c=>h("div",{class:"entree"},h("button",{class:"row-btn",type:"button",onclick:()=>go("reviser",c.id)},c.label),chip(st[c.id].level)))))))
  ];
}

/* ========== Démarrage ========== */
async function boot(){
  const c=window.claude;
  if(!c?.use){S.ready=true;render();return;}
  const [db,assets,sample]=await Promise.all([c.use("db"),c.use("assets"),c.use("sample")]);
  S.db=db;S.assets=assets;S.sample=sample;
  if(sample)S.limits=await sample.limits().catch(()=>null);
  if(!db){S.ready=true;render();return;}
  let pending=7;const done=()=>{if(--pending===0){S.ready=true;}if(S.ready)render();};
  const sub=(col,key,quiet)=>{let first=true;db.collection(col).onSnapshot(snap=>{S[key]=snap.docs.map(d=>({id:d.id,...d.data()}));if(first){first=false;done();}else if(!quiet&&S.ready&&S.view!=="ajout")render();},err=>{if(first){first=false;done();}});};
  sub("eleves","students");sub("evaluations","evals");sub("revisions","revs");sub("resultats","results",true);sub("progres","progress",true);sub("dictees","dictees",true);sub("cours","cours");
}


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


/* =====================================================================
   Modules ajoutés le 16/12/2026 : Dictées, Mes cours (photos), Annales
   ===================================================================== */

/* ---------- Outils communs ---------- */
function sid() { return S.studentId; }
function stopVoix() { try { speechSynthesis.cancel(); } catch (_) {} }
const _goBase = go;
go = function (view, param = null) { stopVoix(); return _goBase(view, param); };
function lienExt(url, txt) { return h("a", { href: url, target: "_blank", rel: "noopener noreferrer" }, txt); }
function profilDoc(suffixe) { return S.progress.find(p => p.id === sid() + "_" + suffixe) || null; }
async function saveProgres(suffixe, data) {
  const id = sid() + "_" + suffixe, obj = { ...data, eleveId: sid(), updatedAt: new Date().toISOString() };
  const i = S.progress.findIndex(p => p.id === id);
  if (i >= 0) S.progress[i] = { ...obj, id }; else S.progress.push({ ...obj, id });
  try { localStorage.setItem("cr.p." + id, JSON.stringify(obj)); } catch (_) {}
  try { await S.db.doc("progres/" + id).set(obj); return true; } catch (_) { return false; }
}
function lireProgresLocal(suffixe) {
  const id = sid() + "_" + suffixe, distant = profilDoc(suffixe);
  let local = null; try { local = JSON.parse(localStorage.getItem("cr.p." + id) || "null"); } catch (_) {}
  if (local && (!distant || String(local.updatedAt) > String(distant.updatedAt || ""))) return local;
  return distant;
}

/* =====================================================================
   1. DICTÉES
   ===================================================================== */
const CATS = {
  accords: { label: "Accords (pluriel, féminin, sujet-verbe)", tip: "Repère le mot qui commande l'accord : le nom pour l'adjectif et le déterminant, le sujet pour le verbe. Pose la question « Qui est-ce qui… ? ».", fiche: "F4" },
  pp: { label: "Participe passé", tip: "Avec l'auxiliaire être : accord avec le sujet. Avec l'auxiliaire avoir : accord avec le COD (complément d'objet direct), seulement s'il est placé avant le verbe. Remplace par « mordre / mordu » pour choisir -er ou -é.", fiche: "F4" },
  homo: { label: "Homophones (a/à, ces/ses, on/ont…)", tip: "Remplace le mot par un autre pour tester : a → avait, son → leur, on → il, ces → ce, ou → ou bien.", fiche: "F4" },
  conj: { label: "Conjugaison (é/er/ait, terminaisons)", tip: "Identifie le temps et la personne, puis vérifie la terminaison : -ais/-ait/-aient à l'imparfait, -ai au passé simple avec je.", fiche: "F3" },
  usage: { label: "Orthographe des mots", tip: "Ce sont des mots à mémoriser. Cherche un mot de la même famille (dent → dentiste, temps → temporel) et relis la liste de tes mots pièges.", fiche: "F5" },
  accents: { label: "Accents", tip: "Prononce le mot lentement : é fermé, è ouvert. L'accent circonflexe remplace souvent un s ancien (forêt → forestier).", fiche: "F5" },
  ponct: { label: "Ponctuation et majuscules", tip: "Écoute bien les signes dictés. Majuscule après un point et aux noms propres.", fiche: "F15" },
  oubli: { label: "Mots oubliés ou en trop", tip: "Relis ta dictée en suivant le texte avec ton doigt pendant la relecture : chaque mot entendu doit être écrit une fois.", fiche: "F15" }
};
const NIVEAUX = ["", "Découverte", "Vers le brevet", "Brevet", "Brevet +", "Expert"];
const HOMO = [
  ["a", "à", "as"], ["et", "est", "es", "ai", "ait"], ["son", "sont"], ["on", "ont", "on n'"], ["ces", "ses", "c'est", "s'est", "sait", "sais"],
  ["ce", "se", "ceux"], ["ou", "où"], ["la", "là", "l'a", "l'as"], ["leur", "leurs"], ["quel", "quelle", "quels", "quelles", "qu'elle", "qu'elles"],
  ["peu", "peut", "peux"], ["mais", "mes", "mets", "met", "m'est"], ["sans", "s'en", "c'en", "cent", "sang"], ["ni", "n'y"], ["si", "s'y", "ci"],
  ["dans", "d'en"], ["notre", "nôtre"], ["votre", "vôtre"], ["du", "dû"], ["sur", "sûr"], ["quand", "quant", "qu'en"], ["prêt", "près"],
  ["tout", "tous", "toute", "toutes"], ["plutôt", "plus tôt"], ["davantage", "d'avantage"], ["quoique", "quoi que"], ["voir", "voire"]
];
const PONCT = { ",": "virgule", ";": "point-virgule", ":": "deux-points", ".": "point", "!": "point d'exclamation", "?": "point d'interrogation" };
const TOK_RE = /[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+(?:['-][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9]+)*'?|[.,;:!?]/g;

function normDict(s) {
  return String(s || "").replace(/[’ʼ`]/g, "'").replace(/…/g, ".").replace(/\.{2,}/g, ".").replace(/[«»“”"]/g, " ").replace(/(^|\s)[—–-]\s/g, " ").replace(/ /g, " ");
}
function tokens(s) { return normDict(s).match(TOK_RE) || []; }
function sansAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function estPonct(t) { return t != null && /^[.,;:!?]$/.test(t); }

/* Alignement mot à mot (distance d'édition) */
function aligner(ref, tap) {
  const n = ref.length, m = tap.length, D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 0; i <= n; i++) D[i][0] = i;
  for (let j = 0; j <= m; j++) D[0][j] = j;
  const cout = (a, b) => a === b ? 0 : (estPonct(a) !== estPonct(b) ? 1.6 : (sansAccent(a.toLowerCase()) === sansAccent(b.toLowerCase()) ? 0.4 : 1));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cout(ref[i - 1], tap[j - 1]));
  const ops = []; let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + cout(ref[i - 1], tap[j - 1])) { ops.push({ t: ref[i - 1] === tap[j - 1] ? "ok" : "sub", ref: ref[i - 1], tap: tap[j - 1], ri: i - 1 }); i--; j--; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.push({ t: "del", ref: ref[i - 1], tap: null, ri: i - 1 }); i--; }
    else { ops.push({ t: "ins", ref: null, tap: tap[j - 1], ri: i }); j--; }
  }
  return ops.reverse();
}
function classer(op, pieges) {
  const r = op.ref, t = op.tap;
  if (estPonct(r) || estPonct(t)) return "ponct";
  if (op.t === "del" || op.t === "ins") return "oubli";
  if (r.toLowerCase() === t.toLowerCase()) return "ponct";
  const p = pieges[r.toLowerCase()];
  if (p && CATS[p.cat]) return p.cat;
  const a = r.toLowerCase(), b = t.toLowerCase();
  if (sansAccent(a) === sansAccent(b)) return "accents";
  if (HOMO.some(g => g.includes(a) && g.includes(b))) return "homo";
  let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++;
  const fa = a.slice(k), fb = b.slice(k);
  if (k >= 3 && fa.length <= 4 && fb.length <= 4) {
    if (/^(s|x|e|es|nt|ent|t)?$/.test(fa) && /^(s|x|e|es|nt|ent|t)?$/.test(fb)) return "accords";
    const verbe = /(er|é|ée|és|ées|ez|ai|ais|ait|aient|ions|iez|a|as|ât|èrent|irent|urent|it|is|ît|ut|us|ût|ra|rai|ras|rons|rez|ront|rais|rait|raient|ent|ons|ont)$/;
    if (verbe.test(a) || verbe.test(b)) return "conj";
  }
  return "usage";
}
function poidsFaute(op, cat) { return cat === "ponct" ? 0.25 : 0.5; }
function phraseDe(texte, mot) {
  const phrases = normDict(texte).split(/(?<=[.!?])\s+/);
  const re = new RegExp("(^|[^\\p{L}'])" + mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\p{L}])", "iu");
  return (phrases.find(p => re.test(p)) || "").trim();
}
function corrigerDictee(d, tape) {
  const ref = tokens(d.texte), tap = tokens(tape), pieges = {};
  (d.pieges || []).forEach(p => { if (p && p.mot) pieges[String(p.mot).toLowerCase()] = p; });
  const ops = aligner(ref, tap);
  let points = 0; const cats = {}, fautes = [];
  ops.forEach(op => {
    if (op.t === "ok") return;
    const cat = classer(op, pieges); op.cat = cat;
    points += poidsFaute(op, cat); cats[cat] = (cats[cat] || 0) + 1;
    fautes.push(op);
  });
  const note = Math.max(0, Math.round((10 - points) * 4) / 4);
  return { ops, note, cats, fautes, mots: ref.filter(t => !estPonct(t)).length, motsTapes: tap.filter(t => !estPonct(t)).length };
}

/* Voix de synthèse */
let VOIX = null;
function voixFrListe() {
  const vs = ((window.speechSynthesis && speechSynthesis.getVoices()) || []).filter(v => /^fr/i.test(v.lang));
  // Les voix « naturelles » ou en ligne sont plus fluides que les voix de base
  const score = v => (/natural|neural|online|premium|enhanced|amélioré/i.test(v.name) ? 4 : 0) + (v.lang === "fr-FR" ? 2 : 0) + (/google/i.test(v.name) ? 1 : 0) + (v.localService === false ? 1 : 0);
  return vs.sort((a, b) => score(b) - score(a));
}
function voixFr() {
  if (VOIX) return VOIX;
  const vs = voixFrListe(); let nom = null; try { nom = localStorage.getItem("cr.voix"); } catch (_) {}
  VOIX = (nom && vs.find(v => v.name === nom)) || vs[0] || null;
  return VOIX;
}
if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { VOIX = null; voixFr(); };
function dire(txt, vitesse = 0.85) {
  return new Promise(res => {
    if (!window.speechSynthesis) return res(false);
    const u = new SpeechSynthesisUtterance(txt); u.lang = "fr-FR"; u.rate = vitesse; const v = voixFr(); if (v) u.voice = v;
    u.onend = () => res(true); u.onerror = () => res(false); speechSynthesis.speak(u);
  });
}
const pause = ms => new Promise(r => setTimeout(r, ms));
function lireReglage(k, def) { try { return localStorage.getItem(k) || def; } catch (_) { return def; } }
function ecrireReglage(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
/* Découpe en groupes de souffle : à chaque signe de ponctuation, puis, si le passage est long,
   avant un mot qui ouvre un groupe (« qui », « dans », « et »…), jamais entre un déterminant et son nom. */
const COUPE_FORTE = /^(et|ou|mais|car|donc|ni|comme|quand|si|puis|pour|dans|sur|sous|par|avec|sans|devant|après|avant|vers|chez|depuis|contre|lorsqu.*|puisqu.*|jusqu.*|parce|que|qu'.*|qui|dont|où)$/i;
const COUPE_FAIBLE = /^(de|du|des|d'.*|à|au|aux|en)$/i;
const MOT_LIE = /^(le|la|les|un|une|des|du|de|au|aux|à|en|ce|cet|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|et|ou|mais|que|qui|dont|où|dans|sur|sous|par|avec|sans|pour|comme|si|plus|très|tout|toute|tous|toutes|ne|se|me|te|je|tu|il|elle|on|nous|vous|ils|elles|y|a|ai|as|ont|est|sont|était|étaient|avait|avaient|quelque|chaque|aucun|aucune|parce|jusqu'à)$/i;
function couperPassage(mots) {
  const n = mots.length; if (n <= 8) return [mots.join(" ")];
  const best = [0], prec = [0];
  for (let i = 1; i <= n; i++) {
    best[i] = Infinity;
    for (let j = Math.max(0, i - 9); j <= i - 3; j++) {
      if (best[j] === Infinity) continue;
      let c = best[j] + Math.pow(i - j - 6, 2) * 0.4;
      if (i < n) c += (COUPE_FORTE.test(mots[i]) ? 0 : COUPE_FAIBLE.test(mots[i]) ? 2 : 5) + (MOT_LIE.test(mots[i - 1]) ? 12 : 0);
      if (c < best[i]) { best[i] = c; prec[i] = j; }
    }
  }
  const out = []; for (let i = n; i > 0; i = prec[i]) out.unshift(mots.slice(prec[i], i).join(" "));
  return out;
}
function groupes(texte) {
  const out = [], mots = normDict(texte).replace(/\s+([.,;:!?])/g, "$1").replace(/\s+/g, " ").trim().split(" "); let cur = [];
  mots.forEach(w => { cur.push(w); if (/[.,;:!?]$/.test(w)) { out.push(...couperPassage(cur)); cur = []; } });
  if (cur.length) out.push(...couperPassage(cur));
  // Réunit les passages très courts d'une même phrase
  const nb = g => g.split(" ").length;
  return out.reduce((a, g) => { const p = a[a.length - 1]; if (p && /[,;:]$/.test(p) && (nb(g) <= 2 || nb(p) <= 2) && nb(p) + nb(g) <= 7) a[a.length - 1] = p + " " + g; else a.push(g); return a; }, []);
}
async function direGroupe(g, vitesse, ok = () => true) {
  for (const bout of g.split(/(?<=[,;:.!?])\s+/)) {
    const m = bout.match(/^(.*?)\s*([,;:.!?])$/), corps = m ? m[1] : bout, signe = m ? m[2] : "";
    if (!ok()) return; await dire(corps + (signe && ".!?".includes(signe) ? signe : ""), vitesse);
    if (signe && ok()) { await pause(350); if (ok()) await dire(PONCT[signe], vitesse); }
  }
}
function aDicter(groupe) {
  return groupe.replace(/\s*([,;:.!?])/g, (m, p) => ", " + PONCT[p] + ",").replace(/,\s*$/, "");
}

/* Profil de dictée : niveau, historique, mots pièges */
function profilDictee() {
  const p = lireProgresLocal("dictees") || {};
  return { niveau: p.niveau || 2, historique: p.historique || [], pieges: p.pieges || [] };
}
function poidsFaiblesses(prof) {
  const der = prof.historique.slice(-5), w = {};
  Object.keys(CATS).forEach(c => w[c] = 0);
  der.forEach(hh => Object.entries(hh.cats || {}).forEach(([c, n]) => { w[c] = (w[c] || 0) + n / der.length; }));
  return w;
}
function mesDictees() { return (S.dictees || []).filter(d => d.eleveId === sid() && d.texte).sort((a, b) => (a.niveau || 0) - (b.niveau || 0) || String(a.titre).localeCompare(String(b.titre))); }
function dicteeConseillee(prof) {
  const ds = mesDictees(); if (!ds.length) return null;
  const w = poidsFaiblesses(prof), recents = new Set(prof.historique.slice(-6).map(x => x.id)), faites = new Set(prof.historique.map(x => x.id));
  let best = null, bs = -1e9;
  ds.forEach(d => {
    const ecart = Math.abs((d.niveau || 3) - prof.niveau); if (ecart > 1) return;
    let sc = (d.notions || []).reduce((a, c) => a + (w[c] || 0), 0) - ecart * 0.8 + (faites.has(d.id) ? 0 : 1.5) - (recents.has(d.id) ? 5 : 0);
    if (sc > bs) { bs = sc; best = d; }
  });
  return best || ds.find(d => !faites.has(d.id)) || ds[0];
}
function raisonConseil(d, prof) {
  const w = poidsFaiblesses(prof);
  const cibles = (d.notions || []).filter(c => w[c] > 0).sort((a, b) => w[b] - w[a]).slice(0, 2).map(c => CATS[c].label.split(" (")[0].toLowerCase());
  if (!prof.historique.length) return "Pour commencer : une dictée de niveau " + NIVEAUX[d.niveau || 2] + ".";
  return cibles.length ? "Elle travaille tes points faibles : " + cibles.join(" et ") + "." : "Elle est à ton niveau et tu ne l'as pas encore faite.";
}
async function enregistrerDictee(d, res, tape) {
  const prof = profilDictee();
  const entree = { id: d.id, titre: d.titre, date: new Date().toISOString(), note: res.note, fautes: res.fautes.length, mots: res.mots, cats: res.cats, niveau: d.niveau || 3 };
  prof.historique.push(entree);
  if (prof.historique.length > 120) prof.historique = prof.historique.slice(-120);
  const avant = prof.niveau;
  if (res.note >= 8.5 && (d.niveau || 3) >= prof.niveau) prof.niveau = Math.min(5, prof.niveau + 1);
  else if (res.note < 5) prof.niveau = Math.max(1, prof.niveau - 1);
  // Mots pièges
  res.fautes.forEach(op => {
    if (!op.ref || estPonct(op.ref) || op.cat === "ponct" || op.t === "ins") return;
    const k = op.ref.toLowerCase(), ex = prof.pieges.find(p => p.mot.toLowerCase() === k);
    const pg = (d.pieges || []).find(p => String(p.mot).toLowerCase() === k);
    if (ex) { ex.n = (ex.n || 1) + 1; ex.ok = 0; ex.ecrit = op.tap || ex.ecrit; ex.date = entree.date; }
    else prof.pieges.push({ mot: op.ref, ecrit: op.tap || "(oublié)", cat: op.cat, phrase: phraseDe(d.texte, op.ref), explication: pg ? pg.explication : "", n: 1, ok: 0, date: entree.date });
  });
  prof.pieges = prof.pieges.filter(p => (p.ok || 0) < 2).slice(-60);
  await saveProgres("dictees", prof);
  try { await S.db.collection("resultats").add({ eleveId: sid(), competence: "ECR-DICT", revisionId: "dictee:" + d.id, score: res.note, total: 10, date: entree.date }); } catch (_) {}
  try { await saveProgres("dd_" + d.id, { texte: tape, corrige: true, note: res.note }); } catch (_) {}
  return { avant, apres: prof.niveau };
}

/* ---------- Vues Dictées ---------- */
function viewDictee() {
  const prof = profilDictee();
  const mode = S.param && String(S.param).startsWith("d:") ? "seance" : (S.param || "jour");
  const seg = h("div", { class: "seg" }, [["jour", "Dictée conseillée"], ["toutes", "Toutes les dictées"], ["progres", "Mes progrès"], ["pieges", "Mes mots pièges"]].map(([k, l]) =>
    h("button", { type: "button", "aria-pressed": String(mode === k), onclick: () => go("dictee", k) }, l)));
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Français · niveau ${prof.niveau} (${NIVEAUX[prof.niveau]})`), h("h2", null, "Dictées")), seg));
  if (!window.speechSynthesis) head.append(h("p", { class: "notice err" }, "Cet appareil ne sait pas lire à voix haute. Ouvre l'application dans Chrome sur la tablette."));
  if (!mesDictees().length) return [head, h("div", { class: "empty" }, h("h3", null, "Pas encore de dictée"), h("p", null, "Les dictées seront ajoutées avec Claude par ton parent."))];
  if (mode === "seance") { const d = mesDictees().find(x => x.id === S.param.slice(2)); if (d) return [head, seanceDictee(d, prof)]; }
  if (mode === "toutes") return [head, listeDictees(prof)];
  if (mode === "progres") return [head, ...progresDictees(prof)];
  if (mode === "pieges") return [head, revisionPieges(prof)];
  const d = dicteeConseillee(prof);
  return [head, h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ta dictée du jour"), h("h3", null, d.titre),
    h("p", { class: "muted" }, `${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""} · niveau ${d.niveau} (${NIVEAUX[d.niveau]}) · ${tokens(d.texte).filter(t => !estPonct(t)).length} mots`),
    h("p", null, raisonConseil(d, prof)),
    h("div", { class: "form-row" }, h("button", { class: "btn primary big", type: "button", onclick: () => go("dictee", "d:" + d.id) }, "Commencer la dictée"),
      prof.pieges.length ? h("button", { class: "btn", type: "button", onclick: () => go("dictee", "pieges") }, `Échauffement : ${prof.pieges.length} mot${prof.pieges.length > 1 ? "s" : ""} piège${prof.pieges.length > 1 ? "s" : ""}`) : null)),
    h("div", { class: "card" }, h("h3", null, "Comment ça marche"), h("ol", { class: "ul" },
      h("li", null, "Écoute d'abord le texte en entier, sans écrire."),
      h("li", null, "Lance la dictée : chaque groupe de mots est lu deux fois, puis la ponctuation est annoncée. « ⏪ 10 s » revient en arrière, « ↺ Répéter » relit le groupe. Tu peux choisir la voix, la vitesse et le temps pour écrire."),
      h("li", null, "Écoute la relecture finale et corrige ta copie."),
      h("li", null, "Touche « Corriger » : note sur 10 comme au brevet (−0,5 par faute, −0,25 pour la ponctuation), fautes expliquées, et la prochaine dictée s'adapte à tes erreurs.")),
      h("p", { class: "muted", style: "font-size:.88rem" }, "Astuce : désactive la correction automatique du clavier de la tablette (Paramètres → Clavier), sinon elle corrige à ta place."))];
}
function listeDictees(prof) {
  const best = {}; prof.historique.forEach(x => { best[x.id] = Math.max(best[x.id] ?? -1, x.note); });
  return h("div", { class: "grid g2" }, mesDictees().map(d => h("button", { class: "card row-btn", type: "button", style: "text-align:left;display:flex;flex-direction:column;gap:6px", onclick: () => go("dictee", "d:" + d.id) },
    h("span", { class: "eyebrow" }, `Niveau ${d.niveau} · ${NIVEAUX[d.niveau]}`), h("b", null, d.titre),
    h("span", { class: "muted" }, `${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""}`),
    d.theme ? h("span", { class: "muted", style: "font-size:.85rem" }, `Thème du programme : ${d.theme}`) : null,
    h("span", { class: "muted", style: "font-size:.85rem" }, (d.notions || []).map(c => (CATS[c] || {}).label?.split(" (")[0]).filter(Boolean).join(" · ")),
    best[d.id] != null ? h("span", { class: "chip " + (best[d.id] >= 8 ? "c3" : best[d.id] >= 5 ? "c2" : "c0") }, `Meilleure note : ${fmt(best[d.id])} / 10`) : h("span", { class: "chip cn" }, "Pas encore faite"))));
}
function seanceDictee(d, prof) {
  const sauv = lireProgresLocal("dd_" + d.id);
  const ta = h("textarea", { class: "dict-ta", rows: 12, autocomplete: "off", autocorrect: "off", autocapitalize: "sentences", spellcheck: "false", placeholder: "Écris ici ce que tu entends…", "aria-label": "Ta dictée" });
  if (sauv && sauv.texte && !sauv.corrige) ta.value = sauv.texte;
  const etat = h("p", { class: "save muted" }, sauv && sauv.texte && !sauv.corrige ? "Tu reprends ta dictée là où tu t'étais arrêté." : "");
  let tmr = null;
  ta.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(async () => { const ok = await saveProgres("dd_" + d.id, { texte: ta.value, corrige: false }); etat.textContent = ok ? "Enregistré automatiquement" : "Hors connexion : ta dictée est gardée sur cet appareil."; }, 3000); });
  const gs = Array.isArray(d.groupes) && d.groupes.length ? d.groupes : groupes(d.texte); let idx = 0, enCours = false, run = 0;
  let vitesse = Number(lireReglage("cr.vitesse", "0.9")), attente = Number(lireReglage("cr.attente", "1"));
  const debut = []; // heure de début de lecture de chaque groupe
  const pos = h("span", { class: "num" }, `Groupe 1 / ${gs.length}`);
  const bar = h("div", { class: "dict-fill", style: "width:0%" });
  const majPos = () => { pos.textContent = `Groupe ${Math.min(idx + 1, gs.length)} / ${gs.length}`; bar.style.width = (idx / gs.length * 100) + "%"; };
  async function lireGroupe(i, ok) { debut[i] = Date.now(); await direGroupe(gs[i], vitesse, ok); if (!ok()) return; await pause(900); if (ok()) await direGroupe(gs[i], vitesse, ok); }
  function arreter(txt = "Reprendre") { run++; enCours = false; stopVoix(); btnGo.textContent = idx >= gs.length ? "Dictée terminée" : txt; majPos(); }
  async function lancer() {
    const mon = ++run, ok = () => mon === run; enCours = true; btnGo.textContent = "⏸ Pause"; ta.focus({ preventScroll: true });
    while (ok() && idx < gs.length) {
      majPos(); await lireGroupe(idx, ok);
      if (!ok()) return;
      await pause((1200 + gs[idx].split(" ").length * 1100) * attente);
      if (ok()) idx++;
    }
    if (ok()) { enCours = false; btnGo.textContent = "Dictée terminée"; majPos(); }
  }
  function sauter(sec) {
    const enLecture = enCours; arreter();
    if (sec < 0) { // revenir au groupe qui était lu il y a 10 secondes
      const cible = Date.now() + sec * 1000; let j = idx;
      while (j > 0 && (debut[j] == null || debut[j] > cible)) j--;
      if (j === idx && idx > 0 && (debut[idx] == null || Date.now() - debut[idx] < 3000)) j = idx - 1;
      idx = Math.max(0, j);
    } else idx = Math.min(gs.length - 1, idx + 1);
    majPos(); if (enLecture || sec) lancer();
  }
  const btnGo = h("button", { class: "btn primary", type: "button", onclick: () => { if (enCours) arreter(); else { if (idx >= gs.length) idx = 0; lancer(); } } }, "▶ Lancer la dictée");
  const choixVoix = h("select", { "aria-label": "Voix", onchange: e => { try { localStorage.setItem("cr.voix", e.target.value); } catch (_) {} VOIX = null; arreter(); dire("Voici la voix choisie pour la dictée.", vitesse); } });
  const remplirVoix = () => { const vs = voixFrListe(), cur = voixFr(); choixVoix.replaceChildren(...(vs.length ? vs.map(v => h("option", { value: v.name, selected: cur && v.name === cur.name }, v.name.replace(/\s*\(.*\)$/, "") + (v.localService === false ? " (en ligne)" : ""))) : [h("option", null, "Voix de l'appareil")])); };
  remplirVoix(); if (window.speechSynthesis) speechSynthesis.addEventListener?.("voiceschanged", remplirVoix);
  const ctrl = h("div", { class: "form-row dict-ctrl" },
    h("button", { class: "btn", type: "button", onclick: () => { arreter(); dire(d.texte.replace(/\s+/g, " "), Math.min(1, vitesse + 0.05)); } }, "1. Écouter le texte en entier"),
    h("button", { class: "btn", type: "button", title: "Reculer de 10 secondes (Ctrl + ←)", onclick: () => sauter(-10) }, "⏪ 10 s"),
    btnGo,
    h("button", { class: "btn", type: "button", title: "Avancer au groupe suivant (Ctrl + →)", onclick: () => sauter(10) }, "10 s ⏩"),
    h("button", { class: "btn small", type: "button", title: "Répéter le groupe (Ctrl + ↓)", onclick: () => { arreter(); const mon = run; lireGroupe(Math.min(idx, gs.length - 1), () => mon === run); } }, "↺ Répéter"),
    h("button", { class: "btn", type: "button", onclick: () => { arreter(); const mon = run; (async () => { for (const g of gs) { if (mon !== run) return; await direGroupe(g, Math.min(1, vitesse + 0.05), () => mon === run); await pause(250); } })(); } }, "3. Relecture finale"));
  const reglages = h("div", { class: "form-row dict-ctrl" },
    h("label", { class: "muted" }, "Vitesse ", h("select", { "aria-label": "Vitesse", onchange: e => { vitesse = Number(e.target.value); ecrireReglage("cr.vitesse", e.target.value); } }, [["0.75", "Lente"], ["0.9", "Normale"], ["1", "Rapide"]].map(([v, l]) => h("option", { value: v, selected: Number(v) === vitesse }, l)))),
    h("label", { class: "muted" }, "Temps pour écrire ", h("select", { "aria-label": "Temps pour écrire", onchange: e => { attente = Number(e.target.value); ecrireReglage("cr.attente", e.target.value); } }, [["0.7", "Court"], ["1", "Normal"], ["1.5", "Long"], ["2", "Très long"]].map(([v, l]) => h("option", { value: v, selected: Number(v) === attente }, l)))),
    h("label", { class: "muted" }, "Voix ", choixVoix));
  // Texte pour le parent : il lit lui-même, puis cache le texte
  const texteParent = h("div", { class: "blk doc", hidden: true },
    h("span", { class: "eyebrow" }, "Texte de la dictée · pour le parent"),
    h("p", { class: "muted", style: "font-size:.85rem" }, "Lis d'abord le texte en entier. Dicte ensuite en t'arrêtant à chaque barre bleue, deux fois par groupe, en annonçant la ponctuation. Cache le texte avant que Raphaël écrive."),
    h("p", { class: "dict-texte" }, gs.flatMap((g, i) => (i ? [h("span", { class: "dict-barre", "aria-hidden": "true" }, " / ")] : []).concat(g.replace(/\s*([;:!?])/g, "\u00a0$1")))));
  const btnTexte = h("button", { class: "btn small", type: "button", onclick: () => {
    if (texteParent.hidden) { if (!confirm("Afficher le texte de la dictée ? Raphaël ne doit pas le voir pendant qu'il écrit.")) return; arreter(); texteParent.hidden = false; ta.hidden = true; btnTexte.textContent = "🙈 Cacher le texte"; }
    else { texteParent.hidden = true; ta.hidden = false; btnTexte.textContent = "👁 Afficher le texte (parent)"; ta.focus(); }
  } }, "👁 Afficher le texte (parent)");
  // Raccourcis du clavier (clavier Bluetooth)
  const touches = e => {
    if (!document.body.contains(ta)) { document.removeEventListener("keydown", touches); return; }
    if (e.key === "Escape") { e.preventDefault(); btnGo.click(); }
    else if (e.ctrlKey && !e.shiftKey && e.key === "ArrowLeft") { e.preventDefault(); sauter(-10); }
    else if (e.ctrlKey && !e.shiftKey && e.key === "ArrowRight") { e.preventDefault(); sauter(10); }
    else if (e.ctrlKey && e.key === "ArrowDown") { e.preventDefault(); ctrl.querySelector("button[title^='Répéter']").click(); }
  };
  document.addEventListener("keydown", touches);
  const aideClavier = h("p", { class: "muted", style: "font-size:.85rem" }, "Avec un clavier : Échap = lecture / pause · Ctrl + ← = reculer de 10 s · Ctrl + → = groupe suivant · Ctrl + ↓ = répéter.");
  const resBox = h("div");
  const btnCorr = h("button", { class: "btn primary big", type: "button", onclick: async () => {
    if (tokens(ta.value).filter(t => !estPonct(t)).length < Math.min(15, gs.length)) { resBox.replaceChildren(h("p", { class: "notice err" }, "Écris d'abord toute la dictée avant de la corriger.")); return; }
    arreter(); btnCorr.disabled = true;
    const res = corrigerDictee(d, ta.value);
    const niv = await enregistrerDictee(d, res, ta.value);
    resBox.replaceChildren(resultatDictee(d, res, niv)); resBox.scrollIntoView({ behavior: "smooth", block: "start" });
  } }, "Corriger ma dictée");
  return h("div", { style: "display:flex;flex-direction:column;gap:14px" },
    h("div", { class: "card" }, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Niveau ${d.niveau} · ${NIVEAUX[d.niveau]}`), h("h3", null, d.titre),
      h("p", { class: "muted" }, `D'après ${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""}`)),
      h("button", { class: "link", type: "button", onclick: () => go("dictee", "toutes") }, "← Toutes les dictées")),
      d.contexte ? h("p", { class: "muted" }, d.contexte) : null, (d.motsDonnes || []).length ? h("p", null, h("b", null, "Mots donnés au tableau : "), d.motsDonnes.join(", ")) : null,
      h("div", { class: "dict-prog" }, h("div", { class: "dict-track" }, bar), pos), ctrl, reglages, aideClavier,
      S.role === "parent" ? h("div", null, btnTexte) : null, texteParent, ta, etat, h("div", null, btnCorr)),
    resBox);
}
function rendreDiff(ops) {
  const out = h("p", { class: "dict-diff" });
  ops.forEach((op, k) => {
    const mot = op.ref || op.tap, sep = k && !estPonct(mot) ? " " : "";
    if (sep) out.append(sep);
    if (op.t === "ok") out.append(op.ref);
    else if (op.t === "sub") out.append(h("s", { class: "ko" }, op.tap), h("b", { class: "okw" }, op.ref));
    else if (op.t === "del") out.append(h("b", { class: "okw miss" }, op.ref));
    else out.append(h("s", { class: "ko" }, op.tap));
  });
  return out;
}
function resultatDictee(d, res, niv) {
  const coul = res.note >= 8 ? "c3" : res.note >= 5 ? "c2" : "c0";
  const parCat = {}; res.fautes.forEach(op => (parCat[op.cat] = parCat[op.cat] || []).push(op));
  const pieges = {}; (d.pieges || []).forEach(p => pieges[String(p.mot).toLowerCase()] = p);
  return h("div", { class: "card" },
    h("div", { class: "grid g3" },
      h("div", { class: "stat" }, h("span", { class: "eyebrow" }, "Ta note"), h("span", { class: "big" }, fmt(res.note), h("small", null, " / 10"))),
      h("div", { class: "stat" }, h("span", { class: "eyebrow" }, "Fautes"), h("span", { class: "big" }, res.fautes.length, h("small", null, ` sur ${res.mots} mots`))),
      h("div", { class: "stat" }, h("span", { class: "eyebrow" }, "Ton niveau"), h("span", { class: "big" }, niv.apres, h("small", null, niv.apres > niv.avant ? " ↑ bravo !" : niv.apres < niv.avant ? " ↓ on consolide" : " = stable")))),
    h("span", { class: "chip " + coul }, res.note >= 8 ? "Très bien" : res.note >= 5 ? "En progrès" : "À retravailler"),
    h("h4", null, "Ta copie corrigée"),
    rendreDiff(res.ops),
    h("div", { class: "legend muted" }, h("span", null, h("s", { class: "ko" }, "mot"), " ce que tu as écrit"), " · ", h("span", null, h("b", { class: "okw" }, "mot"), " la bonne forme ou le mot oublié")),
    Object.keys(parCat).length ? h("h4", null, "Tes fautes, classées") : h("p", null, "Aucune faute : dictée parfaite !"),
    ...Object.entries(parCat).sort((a, b) => b[1].length - a[1].length).map(([c, ops]) => h("div", { class: "q" },
      h("b", null, `${CATS[c].label} · ${ops.length}`),
      h("ul", { class: "ul" }, ops.slice(0, 8).map(op => h("li", null, op.t === "del" ? h("span", null, "oublié : ", h("b", null, op.ref)) : op.t === "ins" ? h("span", null, "en trop : ", h("s", null, op.tap)) : h("span", null, h("s", null, op.tap), " → ", h("b", null, op.ref)),
        pieges[(op.ref || "").toLowerCase()]?.explication ? h("span", { class: "muted" }, " — " + pieges[op.ref.toLowerCase()].explication) : null))),
      h("p", { class: "muted", style: "font-size:.9rem" }, "Méthode : " + CATS[c].tip))),
    (d.pieges || []).length ? h("details", null, h("summary", { class: "link" }, "Tous les pièges de cette dictée, expliqués"), h("ul", { class: "ul" }, d.pieges.map(p => h("li", null, h("b", null, p.mot), " : ", p.explication || "")))) : null,
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: () => go("dictee", "jour") }, "Dictée suivante conseillée"),
      h("button", { class: "btn", type: "button", onclick: () => go("dictee", "progres") }, "Voir mes progrès")));
}
function progresDictees(prof) {
  const hst = prof.historique;
  if (!hst.length) return [h("div", { class: "empty" }, h("h3", null, "Pas encore de dictée corrigée"), h("p", null, "Tes statistiques apparaîtront après ta première dictée."))];
  const moy = hst.reduce((a, x) => a + x.note, 0) / hst.length, der = hst.slice(-5), moyDer = der.reduce((a, x) => a + x.note, 0) / der.length;
  const tot = {}; hst.slice(-10).forEach(x => Object.entries(x.cats || {}).forEach(([c, n]) => tot[c] = (tot[c] || 0) + n));
  const n10 = Math.min(10, hst.length);
  const faibles = Object.entries(tot).filter(([c]) => CATS[c]).sort((a, b) => b[1] - a[1]).slice(0, 2);
  return [
    h("div", { class: "grid g4" },
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Dictées faites"), h("span", { class: "big" }, hst.length)),
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Moyenne"), h("span", { class: "big" }, fmt(moy), h("small", null, " / 10"))),
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "5 dernières"), h("span", { class: "big" }, fmt(moyDer), h("small", null, moyDer > moy + 0.2 ? " ↑" : moyDer < moy - 0.2 ? " ↓" : " ="))),
      h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Niveau"), h("span", { class: "big" }, prof.niveau, h("small", null, " " + NIVEAUX[prof.niveau])))),
    h("div", { class: "grid g2" },
      h("div", { class: "card" }, h("h3", null, "Mes notes"), hst.length > 1 ? lineChart({ points: hst.slice(-20).map((x, i) => [i + 1, x.note]), x: "dictées", y: "note / 10" }) : h("p", { class: "muted" }, "La courbe apparaît à partir de ta deuxième dictée.")),
      h("div", { class: "card" }, h("h3", null, `Mes fautes par type (${n10} dernière${n10 > 1 ? "s" : ""} dictée${n10 > 1 ? "s" : ""})`),
        renderVisuel({ type: "barres", donnees: Object.entries(tot).filter(([c]) => CATS[c]).sort((a, b) => b[1] - a[1]).map(([c, n]) => ({ label: CATS[c].label.split(" (")[0], valeur: Math.round(n / n10 * 10) / 10 })), unite: "par dictée" }) || h("p", { class: "muted" }, "Aucune faute relevée."))),
    faibles.length ? h("div", { class: "card" }, h("h3", null, "Ce que je travaille en priorité"), ...faibles.map(([c]) => h("div", { class: "q" }, h("b", null, CATS[c].label), h("p", null, CATS[c].tip),
      h("button", { class: "btn small", type: "button", onclick: () => { S.matiere = "Français"; S.revMode = "prog"; try { localStorage.setItem("cr.matiere", "Français"); } catch (_) {} go("reviser", "Français:" + CATS[c].fiche); } }, "Revoir la fiche de cours")))) : null,
    h("div", { class: "card" }, h("h3", null, "Historique"), h("div", { class: "tbl" }, h("table", null, h("thead", null, h("tr", null, ["Date", "Dictée", "Niveau", "Fautes", "Note"].map(t => h("th", null, t)))),
      h("tbody", null, hst.slice().reverse().slice(0, 30).map(x => h("tr", null, h("td", null, dateFr(x.date)), h("td", null, x.titre), h("td", null, String(x.niveau || "")), h("td", null, String(x.fautes)), h("td", null, fmt(x.note))))))))
  ];
}
function revisionPieges(prof) {
  const box = h("div", { class: "card" });
  const liste = prof.pieges.filter(p => (p.ok || 0) < 2);
  if (!liste.length) { box.append(h("h3", null, "Aucun mot piège en attente"), h("p", { class: "muted" }, "Les mots que tu rates en dictée arrivent ici. Tu les révises jusqu'à les réussir deux fois de suite.")); return box; }
  box.append(h("h3", null, `${liste.length} mot${liste.length > 1 ? "s" : ""} piège${liste.length > 1 ? "s" : ""} à réviser`), h("p", { class: "muted" }, "Écoute la phrase, puis écris le mot qui manque. Réussi deux fois de suite, il quitte la liste."));
  liste.forEach(p => {
    const phrase = p.phrase || p.mot, re = new RegExp("(^|[^\\p{L}'])(" + p.mot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=$|[^\\p{L}])", "iu");
    const m = phrase.match(re), avant = m ? phrase.slice(0, m.index + m[1].length) : "", apres = m ? phrase.slice(m.index + m[0].length) : "";
    const inp = h("input", { type: "text", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Le mot manquant", style: "width:12em" });
    const fbk = h("span");
    const valider = async () => {
      const ok = inp.value.trim() === p.mot; inp.disabled = true;
      const prf = profilDictee(), x = prf.pieges.find(y => y.mot === p.mot);
      if (x) { x.ok = ok ? (x.ok || 0) + 1 : 0; prf.pieges = prf.pieges.filter(y => (y.ok || 0) < 2); await saveProgres("dictees", prf); }
      fbk.replaceChildren(h("p", { class: "fb " + (ok ? "ok" : "ko") }, h("b", null, ok ? "Juste. " : "Pas encore. "), ok ? (x && x.ok >= 2 ? "Mot maîtrisé : il quitte ta liste." : "Encore une réussite et il quitte ta liste.") : `Il fallait écrire « ${p.mot} » (tu avais écrit « ${p.ecrit} »). `, p.explication || ""));
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") valider(); });
    box.append(h("div", { class: "q" }, h("span", { class: "qtype" }, CATS[p.cat]?.label || ""),
      h("p", null, m ? [avant, inp, apres] : [phrase + " ", inp]),
      h("div", { class: "form-row" }, h("button", { class: "btn small", type: "button", onclick: () => dire(phrase, 0.85) }, "🔊 Écouter la phrase"), h("button", { class: "btn small primary", type: "button", onclick: valider }, "Valider")), fbk));
  });
  return box;
}

/* =====================================================================
   2. MES COURS : photos du cahier, par matière et chapitre
   ===================================================================== */
async function compresser(file) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (_) { img = await createImageBitmap(file); }
  const k = Math.min(1, 1800 / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("image")), "image/jpeg", 0.82));
}
/* Brouillons « Mes cours » et « Ajouter une copie » (19/12/2026).
   Quand l'appareil photo ou la galerie s'ouvre, la page passe en arrière-plan ; au retour, l'application
   se redessine (rafraîchissement des données) et les photos gardées dans l'écran étaient perdues.
   Le brouillon vit donc dans S et dans IndexedDB (au cas où Android ferme l'onglet pendant la photo). */
const BR_DB = "carnet-brouillons";
function brIdb() { return new Promise((res, rej) => { const r = indexedDB.open(BR_DB, 1); r.onupgradeneeded = () => r.result.createObjectStore("br"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function brLire(cle) { try { const db = await brIdb(); return await new Promise(res => { const q = db.transaction("br").objectStore("br").get(cle); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (_) { return null; } }
async function brEcrire(cle, val) { try { const db = await brIdb(); await new Promise(res => { const t = db.transaction("br", "readwrite"); val ? t.objectStore("br").put(val, cle) : t.objectStore("br").delete(cle); t.oncomplete = res; t.onerror = res; t.onabort = res; }); } catch (_) {} }
function brouillon(type) {
  const cle = type + "_" + sid();
  S.brouillons ||= {};
  let b = S.brouillons[cle];
  if (!b) {
    b = S.brouillons[cle] = { cle, photos: [], champs: {}, charge: false };
    brLire(cle).then(v => {
      b.charge = true;
      if (v && (v.photos?.length || Object.values(v.champs || {}).some(Boolean)) && !b.photos.length) {
        b.photos.push(...(v.photos || []).map(blob => ({ blob, url: URL.createObjectURL(blob) })));
        b.champs = { ...(v.champs || {}), ...b.champs };
        render();
      }
    });
  }
  return b;
}
function brSauver(b) { brEcrire(b.cle, b.photos.length || Object.values(b.champs).some(Boolean) ? { photos: b.photos.map(p => p.blob), champs: b.champs } : null); }
function brVider(b) { b.photos.forEach(p => URL.revokeObjectURL(p.url)); b.photos.length = 0; b.champs = {}; brEcrire(b.cle, null); }
/* Relie un champ au brouillon : valeur restaurée au redessin, enregistrée à chaque frappe */
function brLier(b, nom, el) {
  const v = b.champs[nom];
  if (v != null && (!el.options || [...el.options].some(o => o.value === v))) el.value = v;
  const maj = () => { b.champs[nom] = el.value; brSauver(b); };
  el.addEventListener("input", maj); el.addEventListener("change", maj); return el;
}
function mesCours() { return (S.cours || []).filter(c => c.eleveId === sid() && c.genre !== "copie").sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))); }
function chapitresDe(m) { return (CHAPITRES[m] || []).map(([id, t]) => [m + ":" + id, id + " · " + t]); }
function viewCours() {
  const br = brouillon("cours"), photos = br.photos;
  const matSel = selectMatiereAuto();
  const chapSel = h("select", { "aria-label": "Chapitre" });
  const majChap = () => chapSel.replaceChildren(h("option", { value: "" }, "Je ne sais pas / autre"), ...chapitresDe(matSel.value).map(([v, l]) => h("option", { value: v }, l)));
  brLier(br, "matiere", matSel); majChap(); matSel.addEventListener("change", () => { majChap(); br.champs.chapitre = ""; brSauver(br); }); brLier(br, "chapitre", chapSel);
  const titre = brLier(br, "titre", h("input", { type: "text", placeholder: "Ex. : Thalès, cours du 12 janvier", "aria-label": "Titre du cours", autocomplete: "off" }));
  const note = brLier(br, "remarque", h("textarea", { rows: 2, placeholder: "Facultatif : un contrôle prévu ? une notion pas comprise ?", "aria-label": "Remarque" }));
  const galerie = h("div", { class: "thumbs" }), msg = h("p", { class: "muted" }, S.coursMsg && Date.now() - S.coursMsgAt < 15000 ? S.coursMsg : "");
  const peint = () => { galerie.replaceChildren(...photos.map((p, i) => h("div", { class: "thumb" }, h("img", { src: p.url, alt: `Page ${i + 1}` }), h("button", { class: "rm", type: "button", "aria-label": "Retirer la page", onclick: () => { URL.revokeObjectURL(p.url); photos.splice(i, 1); brSauver(br); peint(); } }, "×")))); envoyer.disabled = !photos.length; envoyer.textContent = photos.length ? `Envoyer ${photos.length} page${photos.length > 1 ? "s" : ""}` : "Envoyer"; };
  async function ajouter(files) {
    if (!files.length) return;
    msg.textContent = "Préparation des photos…"; let rate = 0;
    for (const f of files) { try { const b = await compresser(f); photos.push({ blob: b, url: URL.createObjectURL(b) }); } catch (_) { rate++; } }
    brSauver(br);
    const texte = rate ? `${rate} photo${rate > 1 ? "s n'ont" : " n'a"} pas pu être lue${rate > 1 ? "s" : ""}. Réessaie, ou choisis-la dans la galerie.` : "";
    // Si l'écran a été redessiné pendant la prise de vue, on redessine le nouveau
    if (galerie.isConnected) { msg.textContent = texte; peint(); } else { S.coursMsg = texte; S.coursMsgAt = Date.now(); render(); }
  }
  const camIn = h("input", { type: "file", accept: "image/*", capture: "environment", hidden: true, onchange: e => { ajouter([...e.target.files]); e.target.value = ""; } });
  const galIn = h("input", { type: "file", accept: "image/*", multiple: true, hidden: true, onchange: e => { ajouter([...e.target.files]); e.target.value = ""; } });
  const envoyer = h("button", { class: "btn primary big", type: "button", disabled: true, onclick: async () => {
    envoyer.disabled = true; const chemins = [];
    try {
      for (let i = 0; i < photos.length; i++) {
        msg.textContent = `Envoi de la page ${i + 1} / ${photos.length}…`;
        const path = `${sid()}/cours/${uuid()}.jpg`;
        const { error } = await sb.storage.from("copies").upload(path, photos[i].blob, { contentType: "image/jpeg" });
        if (error) throw error; chemins.push(path);
      }
      S.coursMsgAt = Date.now(); S.coursMsg = "Envoyé ! Ton parent le transmet à Claude, puis la fiche du chapitre s'enrichit de ce que vous avez vu en classe.";
      await S.db.collection("cours").add({ eleveId: sid(), ...matiereEnvoyee(matSel), chapitre: chapSel.value || null, titre: titre.value.trim() || "Cours du " + new Date().toLocaleDateString("fr-FR"), remarque: note.value.trim(), photos: chemins, statut: "a_integrer", createdAt: new Date().toISOString() });
      brVider(br); titre.value = ""; note.value = ""; peint();
      msg.textContent = "Envoyé ! Ton parent le transmet à Claude, puis la fiche du chapitre s'enrichit de ce que vous avez vu en classe.";
    } catch (e) { msg.textContent = "L'envoi a échoué. Vérifie la connexion et réessaie."; envoyer.disabled = false; }
  } }, "Envoyer");
  peint();
  const liste = mesCours();
  return [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Toutes les matières"), h("h2", null, "Mes cours")))),
    h("div", { class: "card" }, h("h3", null, "Ajouter un cours"),
      h("p", { class: "muted" }, "Photographie les pages de ton cahier : les fiches du chapitre s'adaptent à ce que ton professeur a fait en classe."),
      h("div", { class: "form-row" }, h("label", null, "Matière", matSel), h("label", null, "Chapitre", chapSel)), aideAuto(matSel, "le cours"),
      h("label", null, "Titre", titre), h("label", null, "Remarque", note),
      h("div", { class: "form-row" }, h("button", { class: "btn", type: "button", onclick: () => camIn.click() }, "📷 Prendre une photo"), h("button", { class: "btn", type: "button", onclick: () => galIn.click() }, "Choisir dans la galerie"), camIn, galIn),
      galerie, h("div", null, envoyer), msg),
    h("section", null, h("div", { class: "head" }, h("div", null, h("h2", null, "Cours envoyés")))),
    liste.length ? h("div", { class: "grid g2" }, liste.map(c => carteCours(c, false))) : h("p", { class: "muted" }, "Aucun cours envoyé pour l'instant.")];
}
function carteCours(c, parent) {
  const ch = c.chapitre ? (CHAPITRES[c.matiere] || []).find(([id]) => c.matiere + ":" + id === c.chapitre) : null;
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, `${c.matiere} · ${dateFr(c.createdAt)}`), h("b", null, c.titre),
    ch ? h("span", { class: "muted" }, ch[0] + " · " + ch[1]) : h("span", { class: "muted" }, "Chapitre non précisé"),
    c.remarque ? h("p", { class: "muted", style: "font-size:.88rem" }, "« " + c.remarque + " »") : null,
    h("div", { class: "thumbs" }, (c.photos || []).slice(0, 6).map((p, i) => { const u = blobUrl(p); return u ? h("a", { class: "thumb", href: u, target: "_blank", rel: "noopener" }, h("img", { src: u, alt: `Page ${i + 1}` })) : h("div", { class: "thumb" }); })),
    c.statut === "integre" ? h("span", { class: "chip c3" }, (c.genre === "copie" ? "Analysée" : "Intégré aux fiches") + (c.integreLe ? " le " + dateFr(c.integreLe) : "")) : h("span", { class: "chip c1" }, c.genre === "copie" ? "En attente d'analyse" : "En attente d'intégration"),
    c.statut === "integre" && c.chapitre ? h("button", { class: "link", type: "button", onclick: () => { S.matiere = c.matiere; S.revMode = "prog"; go("reviser", c.chapitre); } }, "Voir la fiche du chapitre →") : null,
    parent ? actionsParentCours(c) : null);
}
function actionsParentCours(c) {
  const msg = h("span", { class: "muted" });
  return h("div", { class: "form-row" },
    h("button", { class: "btn small primary", type: "button", onclick: async () => {
      msg.textContent = "Préparation…";
      try {
        const files = [];
        for (let i = 0; i < (c.photos || []).length; i++) { const { data, error } = await sb.storage.from("copies").download(c.photos[i]); if (error) throw error; files.push(new File([data], `${c.genre === "copie" ? "copie" : "cours"}-${c.matiere}-${i + 1}.jpg`.replace(/[^\w.-]+/g, "-"), { type: "image/jpeg" })); }
        const texte = c.genre === "copie" ? `Copie corrigée de ${c.matiere === MAT_AUTO ? "matière à détecter" : c.matiere} : « ${c.titre} », envoyée le ${dateFr(c.createdAt)}.${c.remarque ? " " + c.remarque + "." : ""} Analyse cette copie et ajoute-la à l'application (id ${c.id}).` : `Cours de ${c.matiere}${c.chapitre ? " (" + c.chapitre + ")" : ""} : « ${c.titre} », envoyé le ${dateFr(c.createdAt)}.${c.remarque ? " Remarque : " + c.remarque : ""} Intègre ce cours dans l'application (id ${c.id}).`;
        if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, text: texte, title: c.genre === "copie" ? "Copie à analyser" : "Cours à intégrer" }); msg.textContent = "Partagé. Choisis l'application Claude, puis le projet « suivi scolaire raphael »."; }
        else { files.forEach(f => { const a = h("a", { href: URL.createObjectURL(f), download: f.name }); document.body.append(a); a.click(); a.remove(); }); try { await navigator.clipboard.writeText(texte); } catch (_) {} msg.textContent = "Photos téléchargées et message copié : colle-le dans le projet Claude avec les photos."; }
      } catch (e) { msg.textContent = e?.name === "AbortError" ? "" : "Partage impossible. Réessaie."; }
    } }, "Envoyer à Claude"),
    c.statut !== "integre" ? h("button", { class: "btn small", type: "button", onclick: async () => { await S.db.doc("cours/" + c.id).set({ ...stripId(c), statut: "integre", integreLe: new Date().toISOString() }); emit("cours"); } }, c.genre === "copie" ? "Marquer analysée" : "Marquer intégré") : null, msg);
}
function stripId(o) { const { id, ...r } = o; return r; }

/* « Vu en classe » dans la fiche du chapitre */
function carteEnClasse(f) {
  const blocs = (f.contenu?.enClasse || []);
  return h("div", { class: "card enclasse" }, h("span", { class: "eyebrow" }, "Vu en classe avec ton professeur"),
    ...blocs.map((b, i) => h("div", { class: "sec-card" }, h("h4", null, h("span", null, b.titre || "Cours"), b.date ? h("span", { class: "muted", style: "font-weight:400" }, " · " + dateFr(b.date)) : null),
      b.resume ? h("p", { class: "idee" }, rt(b.resume)) : null,
      (b.points || []).length ? h("ul", { class: "ul" }, b.points.map(p => h("li", null, rt(p)))) : null,
      (b.exemples || []).length ? h("div", null, b.exemples.map(e => h("p", { class: "ex" }, h("b", null, "Exemple du cours : "), rt(e)))) : null,
      b.attention ? h("p", { class: "piege" }, h("b", null, "Ce que le professeur attend : "), rt(b.attention)) : null,
      (b.questions || []).length ? h("details", null, h("summary", { class: "link" }, `Test sur ce cours (${b.questions.length} questions)`), renderQuiz({ id: f.id + "_classe" + i, competence: f.competence, contenu: { questions: b.questions } })) : null)));
}

/* =====================================================================
   3. ANNALES DU BREVET
   ===================================================================== */
const SOURCES_BREVET = {
  "Français": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "Mathématiques": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales de maths du brevet corrigées (Groupe Réussite)", "https://www.groupe-reussite.fr/ressources/annales-brevet-maths/"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"]],
  "Physique-chimie": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "SVT": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "Technologie": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]],
  "Histoire-géographie-EMC": [["Les épreuves du brevet expliquées (éduscol)", "https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb"], ["Annales du brevet par matière (L'Étudiant)", "https://www.letudiant.fr/college/annales-du-brevet.html"], ["Annales du brevet avec corrigés (Schoolmouv)", "https://www.schoolmouv.fr/annales-brevet"]]
};
function mesAnnales() { return S.revs.filter(r => r.eleveId === sid() && r.type === "annale" && r.matiere === S.matiere).sort((a, b) => String(b.contenu?.annee || "").localeCompare(String(a.contenu?.annee || "")) || String(a.titre).localeCompare(String(b.titre))); }
function viewAnnales(s, modes) {
  const as = mesAnnales(), cur = as.find(a => a.id === S.param) || as[0];
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `${S.matiere} · entraînement au brevet`), h("h2", null, "Sujets du brevet")), modes),
    h("p", { class: "muted" }, "Exercices construits sur le modèle des sujets du brevet des dix dernières années, avec la référence du sujet d'origine et sa correction détaillée."));
  const src = SOURCES_BREVET[S.matiere];
  const off = carteSujetsOfficiels(S.matiere);
  const liens = src ? h("div", { class: "card" }, h("h3", null, "Corrigés et autres annales"), h("ul", { class: "ul" }, src.map(([t, u]) => h("li", null, lienExt(u, t))))) : null;
  if (!as.length) return [head, off, h("p", { class: "muted" }, src ? "Pas encore de sujet type brevet dans cette matière." : "Pas d'épreuve écrite du brevet dans cette matière : entraîne-toi avec les fiches du programme."), liens];
  const res = myResults();
  const tag = a => { const sc = res.filter(z => z.revisionId === a.id).sort((x, y) => String(y.date).localeCompare(String(x.date)))[0]; return sc ? chip(levelOf(sc.score / sc.total * 3)) : h("span", { class: "chip cn" }, a.contenu?.annee || "Sujet"); };
  const side = h("div", { class: "side" }, as.map(a => h("button", { type: "button", "aria-current": String(a.id === cur.id), onclick: () => go("reviser", a.id) }, h("span", null, a.titre), tag(a))));
  return [head, off, h("div", { class: "split" }, side, panneauAnnale(cur)), liens];
}
function panneauAnnale(a) {
  const c = a.contenu || {};
  const panel = h("div", { style: "display:flex;flex-direction:column;gap:14px;min-width:0" });
  panel.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, [c.epreuve, c.duree, c.points ? c.points + " points" : null].filter(Boolean).join(" · ")), h("h3", null, a.titre),
    c.source ? h("p", { class: "muted" }, h("b", null, "D'après : "), c.source, c.lienSource ? [" · ", lienExt(c.lienSource, "voir le sujet original")] : null) : null,
    c.consigne ? h("p", { class: "hook" }, rt(c.consigne)) : null,
    ...(c.documents || []).map(d => h("div", { class: "blk doc" }, h("span", { class: "eyebrow" }, d.titre || "Document"), d.texte ? h("div", { class: "doc-txt" }, String(d.texte).split("\n").map(l => h("p", null, rt(l)))) : null, d.visuel ? renderVisuel(d.visuel) : null, d.source ? h("p", { class: "muted", style: "font-size:.82rem" }, d.source) : null)),
    (c.methode || []).length ? h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Méthode"), h("ul", { class: "ul" }, c.methode.map(m => h("li", null, rt(m))))) : null));
  if ((c.questions || []).length) panel.append(h("div", { class: "card" }, h("h3", null, "Questions corrigées automatiquement"), renderQuiz(a)));
  (c.redactions || []).forEach((r, i) => panel.append(redactionAutoeval(a, r, i)));
  return panel;
}
function redactionAutoeval(a, r, i) {
  const cle = "ann_" + a.id + "_" + i, sv = lireProgresLocal(cle) || {};
  const ta = h("textarea", { rows: 8, placeholder: "Rédige ta réponse ici, comme le jour de l'épreuve…", "aria-label": "Ta réponse" }); ta.value = sv.texte || "";
  const etat = h("span", { class: "muted save" }); let t = null;
  ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(async () => { etat.textContent = (await saveProgres(cle, { texte: ta.value, coche: sv.coche || [] })) ? "Enregistré automatiquement" : "Gardé sur cet appareil"; }, 3000); });
  const tot = (r.criteres || []).reduce((s, c) => s + Number(c[1] || 0), 0), coche = new Set(sv.coche || []);
  const score = h("b"); const maj = () => score.textContent = `${(r.criteres || []).reduce((s, c, k) => s + (coche.has(k) ? Number(c[1] || 0) : 0), 0)} / ${tot}`;
  const corr = h("div", { class: "reveal", hidden: true }, r.modele ? h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "Exemple de réponse attendue"), String(r.modele).split("\n").map(l => h("p", null, rt(l)))) : null,
    h("p", { class: "muted" }, "Compare avec ta réponse et coche honnêtement ce que tu as réussi :"),
    ...(r.criteres || []).map(([txt, pts], k) => h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(k), onchange: async e => { e.target.checked ? coche.add(k) : coche.delete(k); maj(); await saveProgres(cle, { texte: ta.value, coche: [...coche] }); } }), h("span", null, txt), h("span", { class: "num" }, pts + " pt"))), h("p", null, "Ton auto-évaluation : ", score));
  maj();
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, `Question rédigée${r.points ? " · " + r.points + " points" : ""}`), h("h3", null, rt(r.sujet)), r.aide ? h("p", { class: "muted" }, rt(r.aide)) : null, ta, etat,
    h("div", null, h("button", { class: "btn small", type: "button", onclick: () => { corr.hidden = !corr.hidden; } }, "Voir la correction")), corr);
}

/* =====================================================================
   4. Espace parent : dictées et cours à intégrer
   ===================================================================== */
const _viewParentBase = viewParent;
viewParent = function () {
  const out = _viewParentBase();
  const attenteTout = (S.cours || []).filter(c => c.statut !== "integre").sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const attente = attenteTout.filter(c => c.genre !== "copie"), copies = attenteTout.filter(c => c.genre === "copie");
  const cartes = [];
  cartes.push(h("div", { class: "card" }, h("h3", null, `Copies à analyser (${copies.length})`),
    h("p", { class: "muted" }, "Copies corrigées déposées dans l'application. « Envoyer à Claude » ouvre le partage : choisis l'application Claude et le projet « suivi scolaire raphael ». Tu relis l'analyse avant qu'elle soit ajoutée."),
    copies.length ? h("div", { class: "grid g2" }, copies.map(c => carteCours(c, true))) : h("p", { class: "muted" }, "Rien en attente.")));
  cartes.push(h("div", { class: "card" }, h("h3", null, `Cours à intégrer (${attente.length})`),
    h("p", { class: "muted" }, "Photos du cahier envoyées par l'élève. « Envoyer à Claude » ouvre le partage du téléphone : choisis l'application Claude et le projet « suivi scolaire raphael ». Claude ajoute « Vu en classe » et un test dans la fiche du chapitre."),
    attente.length ? h("div", { class: "grid g2" }, attente.map(c => carteCours(c, true))) : h("p", { class: "muted" }, "Rien en attente.")));
  S.students.forEach(st => {
    const p = S.progress.find(x => x.id === st.id + "_dictees"); const hst = p?.historique || [];
    if (!hst.length) return;
    const moy = hst.reduce((a, x) => a + x.note, 0) / hst.length, tot = {};
    hst.slice(-10).forEach(x => Object.entries(x.cats || {}).forEach(([c, n]) => tot[c] = (tot[c] || 0) + n));
    const top = Object.entries(tot).filter(([c]) => CATS[c]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c]) => CATS[c].label.split(" (")[0]);
    cartes.push(h("div", { class: "card" }, h("h3", null, `Dictées de ${st.prenom}`),
      h("p", null, `${hst.length} dictée${hst.length > 1 ? "s" : ""} · moyenne ${fmt(moy)} / 10 · niveau ${p.niveau} (${NIVEAUX[p.niveau]}) · dernière : ${fmt(hst[hst.length - 1].note)} / 10 le ${dateFr(hst[hst.length - 1].date)}`),
      top.length ? h("p", { class: "muted" }, "Fautes les plus fréquentes : " + top.join(", ") + ".") : null,
      h("p", { class: "muted" }, `${(p.pieges || []).length} mot(s) piège(s) en révision.`)));
  });
  out.splice(1, 0, ...cartes);
  return out;
};

/* =====================================================================
   5. Vidéos de cours sur les fiches (17/12/2026)
   contenu.videos = [{ titre, url, source, auteur }]
   YouTube : lecteur intégré sans cookies et sans suggestions d'autres chaînes.
   Lumni : lecteur intégré tenté (si Lumni l'autorise), toujours avec le lien.
   ===================================================================== */
function infoVideo(url) {
  let u; try { u = new URL(url); } catch (_) { return null; }
  if (u.protocol !== "https:") return null;
  const hote = u.hostname.replace(/^www\.|^m\./, "");
  let yt = null;
  if (hote === "youtu.be") yt = u.pathname.slice(1).split("/")[0];
  else if (/(^|\.)youtube(-nocookie)?\.com$/.test(hote)) yt = u.searchParams.get("v") || (u.pathname.match(/\/(embed|shorts|live)\/([\w-]{6,})/) || [])[2];
  if (yt && /^[\w-]{6,20}$/.test(yt)) {
    const t = parseInt(u.searchParams.get("t") || u.searchParams.get("start") || "0", 10) || 0;
    return { type: "youtube", embed: `https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1${t ? "&start=" + t : ""}`, lien: `https://www.youtube.com/watch?v=${yt}${t ? "&t=" + t : ""}` };
  }
  if (/(^|\.)lumni\.fr$/.test(hote) || /(^|\.)france\.tv$/.test(hote) || /(^|\.)francetv\.fr$/.test(hote)) return { type: "lumni", embed: u.href, lien: u.href };
  return { type: "lien", embed: null, lien: u.href };
}
function lecteurVideo(v) {
  const inf = infoVideo(v.url); if (!inf) return null;
  const nomSite = inf.type === "youtube" ? "YouTube" : inf.type === "lumni" ? "Lumni" : new URL(inf.lien).hostname.replace(/^www\./, "");
  const cadre = inf.embed ? h("div", { class: "video-cadre" }, h("iframe", { src: inf.embed, title: v.titre || "Vidéo", loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen", allowfullscreen: true, referrerpolicy: "strict-origin-when-cross-origin" })) : null;
  return h("div", { class: "video" },
    h("b", null, v.titre || "Vidéo"),
    (v.auteur || v.source) ? h("span", { class: "muted", style: "font-size:.85rem" }, [v.auteur, v.source].filter(Boolean).join(" · ")) : null,
    cadre,
    h("span", { style: "font-size:.85rem" }, lienExt(inf.lien, inf.type === "lien" ? "Ouvrir la vidéo" : `Ouvrir sur ${nomSite}`), cadre && inf.type === "lumni" ? h("span", { class: "muted" }, " (si la vidéo ne s'affiche pas ci-dessus)") : null));
}
function carteVideos(f) {
  const vids = f.contenu?.videos || [];
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, vids.length > 1 ? "Vidéos pour comprendre" : "Vidéo pour comprendre"));
  vids.forEach((v, i) => {
    const l = lecteurVideo(v); if (!l) return;
    if (S.role === "parent") l.append(h("button", { class: "link", type: "button", style: "align-self:flex-start;font-size:.85rem", onclick: async () => {
      const nv = vids.filter((_, k) => k !== i);
      await S.db.doc("revisions/" + f.id).set({ ...stripId(f), contenu: { ...f.contenu, videos: nv } }); emit("revisions");
    } }, "Retirer cette vidéo"));
    box.append(l);
  });
  if (S.role === "parent") {
    const titre = h("input", { type: "text", placeholder: "Titre (facultatif)", "aria-label": "Titre de la vidéo", autocomplete: "off" });
    const lien = h("input", { type: "text", placeholder: "Lien de la vidéo (Lumni, YouTube…) ou code d'intégration", "aria-label": "Lien de la vidéo", autocomplete: "off" });
    const msg = h("span", { class: "muted" });
    box.append(h("details", null, h("summary", { class: "link" }, "Ajouter une vidéo à cette fiche"),
      h("p", { class: "muted", style: "font-size:.88rem" }, "Colle l'adresse de la vidéo, ou le code « Intégrer » proposé par le site. Raphaël la verra en haut de la fiche."),
      h("label", null, "Lien", lien), h("label", null, "Titre", titre),
      h("div", { class: "form-row" }, h("button", { class: "btn small primary", type: "button", onclick: async () => {
        let url = lien.value.trim(); const m = url.match(/src=["']([^"']+)["']/i); if (m) url = m[1];
        if (url.startsWith("//")) url = "https:" + url;
        if (!infoVideo(url)) { msg.textContent = "Ce lien n'est pas valide (il doit commencer par https://)."; return; }
        const nv = [...vids, { titre: titre.value.trim() || "Vidéo", url, source: "Ajoutée par le parent" }];
        await S.db.doc("revisions/" + f.id).set({ ...stripId(f), contenu: { ...f.contenu, videos: nv } }); emit("revisions");
      } }, "Ajouter"), msg)));
  }
  return box;
}


/* ---------- Matière détectée automatiquement (17/12/2026) ----------
   Aucune IA dans l'application : le choix « Détection automatique » enregistre
   matiere « À détecter » ; Claude lit l'en-tête et le contenu des pages au moment
   de l'analyse et corrige la matière (même si une matière a été choisie à la main). */
const MAT_AUTO = "À détecter";
function selectMatiereAuto() {
  return h("select", { "aria-label": "Matière" }, h("option", { value: "__auto", selected: true }, "🔍 Détection automatique"), MATIERES.map(m => h("option", { value: m }, m)));
}
function matiereEnvoyee(sel) { return sel.value === "__auto" ? { matiere: MAT_AUTO, matiereAuto: true } : { matiere: sel.value }; }
function aideAuto(sel, quoi) {
  const p = h("p", { class: "muted", style: "font-size:.85rem;margin:-4px 0 0" });
  const maj = () => p.textContent = sel.value === "__auto" ? `La matière sera reconnue en lisant ${quoi} (en-tête, titre, contenu) au moment de l'analyse.` : `La matière choisie sera quand même vérifiée sur ${quoi} au moment de l'analyse.`;
  sel.addEventListener("change", maj); maj(); return p;
}


/* =====================================================================
   Modules ajoutés le 17/12/2026 : Interro adaptée + Planning (kanban)
   Aucune IA dans l'application : l'interro choisit parmi les questions
   déjà rédigées (fiches, cours vus en classe, tests ciblés des copies),
   en donnant plus de poids aux erreurs, aux cours récents et aux contrôles.
   ===================================================================== */

/* ---------- Emploi du temps (2026-2027, sans nom de professeur ni salle) ---------- */
// j : 1 = lundi … 5 = vendredi ; sem : "" toutes les semaines, "A" ou "B"
const EDT_DEFAUT = [
  [1, "08:30", "09:25", "Histoire-géographie-EMC"], [1, "09:30", "10:25", "Mathématiques"], [1, "10:45", "12:40", "EPS"], [1, "14:10", "15:05", "Anglais"], [1, "16:25", "17:15", "Italien"],
  [2, "08:30", "09:25", "Italien", "A"], [2, "08:30", "09:25", "Histoire-géographie-EMC", "B"], [2, "09:30", "10:25", "Éducation musicale"], [2, "10:45", "11:40", "Anglais"], [2, "11:45", "12:40", "Mathématiques"], [2, "14:10", "15:05", "Français"], [2, "15:25", "16:20", "Français"],
  [3, "08:30", "09:25", "SVT"], [3, "09:30", "10:25", "Physique-chimie"], [3, "10:45", "11:40", "Histoire-géographie-EMC"], [3, "11:45", "12:40", "EPS"],
  [4, "08:30", "09:25", "Histoire-géographie-EMC", "A"], [4, "10:45", "11:40", "Français"], [4, "14:10", "15:05", "Français"], [4, "15:25", "16:20", "Technologie"],
  [5, "08:30", "09:25", "SVT", "A"], [5, "08:30", "09:25", "Histoire-géographie-EMC", "B"], [5, "09:30", "10:25", "Physique-chimie", "A"], [5, "09:30", "10:25", "Technologie", "B"], [5, "10:45", "11:40", "Mathématiques"], [5, "11:45", "12:40", "Mathématiques", "A"], [5, "14:10", "15:05", "Italien"], [5, "15:25", "16:20", "Anglais"], [5, "16:25", "17:15", "Arts plastiques"]
].map(([j, d, f, m, sem]) => ({ j, d, f, m, sem: sem || "" }));
function edt() { const p = lireProgresLocal("edt"); return Array.isArray(p?.cours) && p.cours.length ? p.cours : EDT_DEFAUT; }

// Vacances zone C 2026-2027 (dernier jour de classe exclu → reprise) et jours sans classe
const VACANCES = [["2026-12-19", "2027-01-04", "Vacances de Noël"], ["2027-02-06", "2027-02-22", "Vacances d'hiver"], ["2027-04-03", "2027-04-19", "Vacances de printemps"], ["2027-07-03", "2027-09-01", "Vacances d'été"]];
const SANS_CLASSE = ["2027-05-06", "2027-05-07", "2027-05-17"]; // Ascension + pont, lundi de Pentecôte
const ABREV = { "Français": "Fr", "Mathématiques": "Maths", "Physique-chimie": "PC", "SVT": "SVT", "Technologie": "Techno", "Histoire-géographie-EMC": "HG", "Anglais": "Ang", "Italien": "Ita" };
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

/* ---------- Dates ---------- */
function isoJ(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function deIso(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function plusJ(s, n) { const d = deIso(s); d.setDate(d.getDate() + n); return isoJ(d); }
function lundiDe(s) { const d = deIso(s); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return isoJ(d); }
function aujourdhui() { return isoJ(new Date()); }
function jourCourt(s) { const d = deIso(s); const j = JOURS[d.getDay()]; return j[0].toUpperCase() + j.slice(1) + " " + d.getDate() + " " + d.toLocaleDateString("fr-FR", { month: "short" }); }
function vacancesDe(s) { return VACANCES.find(([a, b]) => s >= a && s < b) || null; }
function aClasse(s) { const k = deIso(s).getDay(); return k >= 1 && k <= 5 && !vacancesDe(s) && !SANS_CLASSE.includes(s); }

/* ---------- Données du planning ---------- */
function planning() { return lireProgresLocal("planning") || { controles: [], statuts: {}, perso: [], interros: {} }; }
async function majPlanning(fn) { const p = JSON.parse(JSON.stringify(planning())); fn(p); p.controles ||= []; p.statuts ||= {}; p.perso ||= []; p.interros ||= {}; await saveProgres("planning", p); render(); }
function typeSemaine(lundi) {
  const p = planning(); if (!p.refLundi || !p.refType) return null;
  const n = Math.round((deIso(lundi) - deIso(p.refLundi)) / 604800000);
  return (Math.abs(n) % 2 === 0) === (p.refType === "A") ? "A" : "B";
}
function coursDuJour(s) {
  if (!aClasse(s)) return [];
  const t = typeSemaine(lundiDe(s)), j = deIso(s).getDay();
  return edt().filter(c => c.j === j && (!c.sem || !t || c.sem === t)).sort((a, b) => a.d.localeCompare(b.d));
}
function matieresDuJour(s) { return [...new Set(coursDuJour(s).map(c => c.m).filter(m => MATIERES.includes(m)))]; }

/* ---------- Mémoire des réponses et points faibles ---------- */
function mesRevsToutes() { return S.revs.filter(r => r.eleveId === sid()); }
function matiereDe(r) { return r.matiere || COMP[r.competence]?.mat || (String(r.chapitre || "").split(":")[0]) || null; }
function historiqueQuestions() {
  // clé "revId#i" → { vu, faux, juste, dernier }
  const H = {}, note = (k, ok, at) => { const x = H[k] ||= { vu: 0, faux: 0, juste: 0, dernier: null }; x.vu++; ok ? x.juste++ : x.faux++; x.dernier = ok; x.at = at; };
  const pref = sid() + "_";
  for (const p of S.progress) {
    if (!p.id?.startsWith(pref) || !p.answers) continue;
    const rid = p.id.slice(pref.length);
    if (rid.startsWith("adapt-")) {
      const def = planning().interros?.[rid.slice(6)];
      if (def) Object.entries(p.answers).forEach(([i, a]) => { const k = def.sources?.[i]; if (k && a) note(k, !!a.ok, p.updatedAt); });
    } else Object.entries(p.answers).forEach(([i, a]) => { if (a) note(rid + "#" + i, !!a.ok, p.updatedAt); });
  }
  return H;
}
function niveauxCompetences() {
  // moyenne sur 3 de chaque compétence, toutes matières (copies + tests)
  const st = {}, add = (c, v) => { if (!c || v == null || isNaN(v)) return; const x = st[c] ||= { s: 0, n: 0 }; x.s += v; x.n++; };
  for (const e of S.evals.filter(e => e.eleveId === sid())) for (const q of e.questions || []) if (typeof q.maitrise === "number") add(q.competence, q.maitrise);
  for (const r of S.results.filter(r => r.eleveId === sid() && r.total)) add(r.competence, r.score / r.total * 3);
  const out = {}; for (const c in st) out[c] = st[c].s / st[c].n; return out;
}
function chapitresFaibles() {
  // chapitres travaillés dont le dernier test est sous 60 % ou cités dans une copie avec des erreurs
  const res = {}; const revs = mesRevsToutes();
  for (const r of S.results.filter(r => r.eleveId === sid() && r.total)) {
    const rev = revs.find(x => x.id === r.revisionId); if (!rev?.chapitre) continue;
    const prev = res[rev.chapitre]; if (!prev || String(r.date) > prev.date) res[rev.chapitre] = { date: String(r.date), taux: r.score / r.total };
  }
  const faibles = new Set(Object.entries(res).filter(([, v]) => v.taux < 0.6).map(([k]) => k));
  for (const e of S.evals.filter(e => e.eleveId === sid())) if (e.chapitre && (e.questions || []).some(q => typeof q.maitrise === "number" && q.maitrise <= 1)) faibles.add(e.chapitre);
  return faibles;
}
function controlesAVenir(jours = 10) { const a = aujourdhui(), b = plusJ(a, jours); return (planning().controles || []).filter(c => c.date >= a && c.date <= b); }

/* ---------- Banque de questions ---------- */
function banqueQuestions() {
  const out = [], cours = mesCours();
  for (const r of mesRevsToutes()) {
    if (r.type === "annale") continue;
    const m = matiereDe(r), base = { matiere: m, chapitre: r.chapitre || null, comp: r.competence, titre: r.titre };
    (r.contenu?.questions || []).forEach((q, i) => out.push({ ...base, q, cle: r.id + "#" + i, origine: r.type === "chapitre" ? "fiche" : "perso" }));
    (r.contenu?.enClasse || []).forEach((b, bi) => (b.questions || []).forEach((q, i) => out.push({ ...base, q, cle: r.id + "_classe" + bi + "#" + i, origine: "classe", cours: b.titre || null, dateCours: b.date || null })));
  }
  out.push(...questionsBanque(mesRevsToutes()));
  // chapitres dont un cours photographié est en attente (pas encore de questions) : on renforce leur fiche
  const recents = new Set(cours.filter(c => c.chapitre && coursRecent(c.createdAt)).map(c => c.chapitre));
  out.forEach(x => { if (x.chapitre && recents.has(x.chapitre)) x.coursRecent = true; });
  return out.filter(x => x.q && x.q.q);
}
// Les cours du 1er trimestre ont été photographiés d'un coup : leur date est celle de la photo, pas de la leçon.
const FIN_RATTRAPAGE = "2026-12-22";
function coursRecent(date) { return !!date && date > FIN_RATTRAPAGE && (Date.now() - new Date(date)) < 21 * 864e5; }
function chapitresVus() {
  // un chapitre compte comme vu s'il y a un cours, une copie ou un test fait dessus
  const vus = new Set();
  for (const r of mesRevsToutes()) if (r.chapitre && r.type !== "annale" && ((r.contenu?.enClasse || []).length || r.type === "quiz" || r.type === "fiche")) vus.add(r.chapitre);
  for (const e of S.evals.filter(e => e.eleveId === sid())) if (e.chapitre) vus.add(e.chapitre);
  for (const c of mesCours()) if (c.chapitre) vus.add(c.chapitre);
  for (const c of planning().controles || []) if (c.chapitre) vus.add(c.chapitre);
  for (const r of S.results.filter(r => r.eleveId === sid())) { const rev = S.revs.find(x => x.id === r.revisionId); if (rev?.chapitre) vus.add(rev.chapitre); }
  return vus;
}
function choisirQuestions({ matiere = null, chapitre = null, n = 10 } = {}) {
  const H = historiqueQuestions(), niv = niveauxCompetences(), faibles = chapitresFaibles(), ctl = controlesAVenir(10);
  const demain = matieresDuJour(plusJ(aujourdhui(), 1));
  let pool = banqueQuestions();
  if (matiere) pool = pool.filter(x => x.matiere === matiere);
  if (!chapitre) { const vus = chapitresVus(), p1 = pool.filter(x => vus.has(x.chapitre)); if (p1.length) pool = p1; }
  if (chapitre) { const p2 = pool.filter(x => x.chapitre === chapitre); if (p2.length >= Math.min(n, 4)) pool = p2; }
  const cand = pool.map(x => {
    const h = H[x.cle]; let w = 1; const why = [];
    if (x.origine === "classe") { w += 2.5; why.push("classe"); if (coursRecent(x.dateCours)) w += 1.5; }
    if (x.coursRecent) { w += 1.2; why.push("classe"); }
    if (x.origine === "perso") { w += 1.5; why.push("copie"); }
    if (x.origine === "banque" && !h) { w += 1.5; why.push("nouvelle"); }
    if (!h) w += 1; else if (h.dernier === false) { w += 4; why.push("erreur"); } else w = Math.max(0.15, w - 0.6 * h.juste + 0.8 * h.faux);
    const nc = niv[x.comp]; if (nc != null && nc < 1.5) { w += 2; why.push("faible"); } else if (nc != null && nc < 2.2) w += 0.8;
    if (x.chapitre && faibles.has(x.chapitre)) { w += 2; why.push("faible"); }
    if (ctl.some(c => c.chapitre && c.chapitre === x.chapitre)) { w += 4; why.push("controle"); } else if (ctl.some(c => c.matiere === x.matiere)) { w += 1.2; why.push("controle"); }
    if (!matiere && demain.includes(x.matiere)) w += 0.8;
    return { ...x, w, why };
  });
  const pris = [], parRev = {};
  while (pris.length < n && cand.length) {
    const tot = cand.reduce((s, c) => s + c.w, 0); let r = Math.random() * tot, k = 0;
    for (; k < cand.length - 1; k++) { r -= cand[k].w; if (r <= 0) break; }
    const c = cand.splice(k, 1)[0], rev = c.cle.split("#")[0];
    if ((parRev[rev] || 0) >= 4 && cand.some(x => !x.cle.startsWith(rev + "#"))) continue;
    parRev[rev] = (parRev[rev] || 0) + 1; pris.push(c);
  }
  return pris;
}

/* ---------- Écran Interro adaptée (Réviser → Interro adaptée) ---------- */
function ouvrirInterro(cfg) { S.interroCfg = { matiere: null, chapitre: null, n: 10, ...cfg }; S.revMode = "interro"; try { localStorage.setItem("cr.revmode", "interro"); } catch (_) {} go("reviser"); }
function cleInterro(cfg) { return aujourdhui().replace(/-/g, "") + "-" + [cfg.matiere ? ABREV[cfg.matiere] : "tout", cfg.chapitre ? cfg.chapitre.split(":")[1] : "", cfg.n].filter(Boolean).join("-").replace(/[^A-Za-z0-9-]/g, ""); }
const VERSION_TIRAGE = 3;
function interroCommencee(key) {
  const id = sid() + "_adapt-" + key;
  if (Object.keys(S.progress.find(p => p.id === id)?.answers || {}).length) return true;
  try { return Object.keys(JSON.parse(localStorage.getItem("cr.p." + id) || "null")?.answers || {}).length > 0; } catch (_) { return false; }
}
// D'où vient la question : matière, puis cours ou chapitre
function sourceQuestion(x) { return [ABREV[x.matiere] || x.matiere, x.cours || x.titre].filter(Boolean).join(" · "); }
function viewInterro(s, modes) {
  const cfg = S.interroCfg ||= { matiere: null, chapitre: null, n: 10 };
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Révision personnalisée"), h("h2", null, "Interro adaptée")), modes),
    h("p", { class: "muted" }, "Les questions sont choisies pour toi : d'abord les cours vus en classe, les questions ratées, tes points faibles et les contrôles qui arrivent."));
  const selM = h("select", { "aria-label": "Matière" }, h("option", { value: "" }, "Toutes les matières"), MATIERES.map(m => h("option", { value: m, selected: cfg.matiere === m }, m)));
  const selC = h("select", { "aria-label": "Chapitre" }, h("option", { value: "" }, "Tous les chapitres"), (cfg.matiere ? chapitresDe(cfg.matiere) : []).map(([v, l]) => h("option", { value: v, selected: cfg.chapitre === v }, l)));
  const selN = h("select", { "aria-label": "Nombre de questions" }, [5, 10, 15].map(k => h("option", { value: k, selected: cfg.n === k }, k + " questions")));
  selM.onchange = () => { cfg.matiere = selM.value || null; cfg.chapitre = null; render(); };
  selC.onchange = () => { cfg.chapitre = selC.value || null; render(); };
  selN.onchange = () => { cfg.n = Number(selN.value); render(); };
  const reglages = h("div", { class: "card" }, h("div", { class: "form-row" }, selM, selC, selN));

  const p = planning(), key = cleInterro(cfg);
  let def = p.interros?.[key];
  // interro tirée avec les anciennes règles et pas commencée : on la retire au sort
  if (def && def.v !== VERSION_TIRAGE && !interroCommencee(key)) def = null;
  const corps = h("div", { class: "card" });
  if (!def) {
    const qs = choisirQuestions(cfg);
    if (!qs.length) { corps.append(h("p", { class: "muted" }, "Pas encore de questions pour ce choix. Les fiches et les cours vus en classe en ajouteront.")); return [head, reglages, corps]; }
    def = { v: VERSION_TIRAGE, sources: qs.map(x => x.cle), why: qs.map(x => x.why[0] || ""), matiere: cfg.matiere, chapitre: cfg.chapitre, comp: plusFrequent(qs.map(x => x.comp)), createdAt: new Date().toISOString() };
    // on garde les 40 dernières interros
    majPlanningSilencieux(pl => { pl.interros[key] = def; const ks = Object.keys(pl.interros).sort(); while (ks.length > 40) delete pl.interros[ks.shift()]; });
  }
  const banque = Object.fromEntries(banqueQuestions().map(x => [x.cle, x]));
  const qs = def.sources.map(k => banque[k]).filter(Boolean);
  const comptes = def.why.reduce((o, w) => (w && (o[w] = (o[w] || 0) + 1), o), {});
  const libel = { classe: "vu en classe", erreur: "déjà raté", faible: "point faible", controle: "pour le contrôle", copie: "erreur de copie", nouvelle: "nouvelle" };
  corps.append(h("div", { class: "head" }, h("h3", null, (cfg.matiere || "Toutes matières") + (cfg.chapitre ? " · " + cfg.chapitre.split(":")[1] : "") + ` · ${qs.length} questions`),
    h("button", { class: "btn small", type: "button", onclick: () => majPlanning(pl => { delete pl.interros[key]; }) }, "Autres questions")),
    h("div", { class: "pourquoi" }, Object.entries(comptes).map(([w, n]) => h("span", { class: "chip c2" }, `${n} ${libel[w] || w}`))),
    h("div", { class: "muted", style: "font-size:.85rem" }, qs.map((x, i) => (i ? " · " : "") + (i + 1) + ". " + (ABREV[x.matiere] || x.matiere) + (x.chapitre ? " " + x.chapitre.split(":")[1] : "")).join("")),
    renderQuiz({ id: "adapt-" + key, competence: def.comp, contenu: { questions: qs.map(x => ({ ...x.q, matiere: x.matiere, source: sourceQuestion(x) })) } }));
  return [head, reglages, corps];
}
function plusFrequent(a) { const c = {}; a.forEach(x => x && (c[x] = (c[x] || 0) + 1)); return Object.entries(c).sort((x, y) => y[1] - x[1])[0]?.[0] || null; }
function majPlanningSilencieux(fn) { const p = JSON.parse(JSON.stringify(planning())); p.controles ||= []; p.statuts ||= {}; p.perso ||= []; p.interros ||= {}; fn(p); saveProgres("planning", p); }

/* ---------- Génération des cartes de la semaine ---------- */
function pointsFaibles(nb = 2) {
  const niv = niveauxCompetences();
  const l = Object.entries(niv).filter(([c]) => COMP[c]).sort((a, b) => a[1] - b[1]).slice(0, nb).map(([c, v]) => ({ comp: c, niv: v }));
  return l;
}
function cartesSemaine(lundi) {
  const cartes = [], fin = plusJ(lundi, 7), num = Math.round(deIso(lundi) / 604800000);
  const add = c => cartes.push(c);
  const faibles = pointsFaibles(2);
  for (let k = 0; k < 7; k++) {
    const d = plusJ(lundi, k), jw = deIso(d).getDay(), vac = vacancesDe(d), demain = plusJ(d, 1);
    const matsDemain = matieresDuJour(demain);
    if (matsDemain.length) add({ id: "prep_" + d, date: d, type: "prep", titre: "Préparer les cours de " + JOURS[deIso(demain).getDay()], mats: matsDemain, duree: 15, texte: "Pour chaque matière : 5 questions sur ce que tu fais en ce moment." });
    if (aClasse(d)) {
      if (jw === 1 || jw === 3) add({ id: "dict_" + d, date: d, type: "dictee", titre: "Dictée du jour", duree: 15, texte: "Ta dictée conseillée, choisie selon tes fautes." });
      if (jw === 2 || jw === 4) add({ id: "interro_" + d, date: d, type: "interro", titre: "Interro adaptée", duree: 10, texte: "10 questions : cours vus en classe et erreurs à retravailler." });
      if (jw === 3) add({ id: "faible1_" + d, date: d, type: "faible", comp: faibles[0]?.comp, titre: "Point faible : " + (COMP[faibles[0]?.comp]?.label || "lire le sens profond d'un texte"), duree: 25, texte: "Mercredi après-midi : une fiche et son test sur ton point le plus fragile." });
      if (jw === 5) add({ id: "photos_" + d, date: d, type: "photos", titre: "Photographier les cours de la semaine", duree: 5, texte: "Les nouveaux chapitres : les questions de l'interro viendront de tes cours." });
    } else if (jw === 6) {
      const tour = ["Français", "Mathématiques", "Histoire-géographie-EMC", ["Physique-chimie", "SVT", "Technologie"][Math.abs(num) % 3]][Math.abs(num) % 4];
      add({ id: "brevet_" + d, date: d, type: "brevet", matiere: tour, titre: "Sujet du brevet : " + tour, duree: 45, texte: vac ? "Pendant les vacances : un sujet complet, au calme." : "Un sujet en conditions réelles, puis la correction." });
      add({ id: "faible2_" + d, date: d, type: "faible", comp: faibles[1]?.comp || faibles[0]?.comp, titre: "Point faible : " + (COMP[faibles[1]?.comp || faibles[0]?.comp]?.label || "accords et participe passé"), duree: 20, texte: "Une fiche ciblée et son test." });
    } else if (jw === 0) {
      add({ id: "bilan_" + d, date: d, type: "interro", titre: "Interro bilan de la semaine", duree: 15, n: 15, texte: "15 questions sur tout ce qui a été vu." });
    } else if (vac) {
      if (jw === 2 || jw === 4) add({ id: "vac_interro_" + d, date: d, type: "interro", titre: "Interro adaptée (vacances)", duree: 10, texte: "Pour garder le rythme sans y passer la journée." });
      if (jw === 3) add({ id: "vac_dict_" + d, date: d, type: "dictee", titre: "Dictée (vacances)", duree: 15 });
    }
  }
  // Contrôles annoncés : J-3 relire, J-2 interro ciblée, J-1 test de la fiche, J+3 photographier la copie
  for (const c of planning().controles || []) {
    const lab = "Contrôle de " + c.matiere + (c.titre ? " (" + c.titre + ")" : "") + " " + jourCourt(c.date);
    [[-3, "relire", "Relire la fiche et le cours", 20], [-2, "interro", "Interro ciblée", 15], [-1, "test", "Dernier tour : test de la fiche", 15], [3, "copie", "Photographier la copie corrigée", 5]].forEach(([dj, t, titre, duree]) => {
      const d = plusJ(c.date, dj); if (d < lundi || d >= fin) return;
      add({ id: `ctl_${c.id}_${t}`, date: d, type: "ctl-" + t, ctl: c, titre, sous: lab, duree });
    });
    if (c.date >= lundi && c.date < fin) add({ id: `ctl_${c.id}_jour`, date: c.date, type: "ctl-jour", ctl: c, titre: "Contrôle de " + c.matiere + (c.titre ? " (" + c.titre + ")" : ""), sous: "Le jour J : relis seulement « L'essentiel ».", duree: 0 });
  }
  if (typeof cartesPrepaSemaine === "function") cartesPrepaSemaine(lundi).forEach(add);
  if (typeof cartesPixSemaine === "function") cartesPixSemaine(lundi).forEach(add);
  for (const x of planning().perso || []) if (x.date >= lundi && x.date < fin) add({ ...x, type: "perso" });
  if (typeof cartesConversation === "function") cartesConversation(lundi).forEach(add);
  cartes.sort((a, b) => a.date.localeCompare(b.date) || ordreType(a) - ordreType(b));
  return typeof ajouterRecres === "function" ? ajouterRecres(cartes) : cartes;
}
function ordreType(c) { return ["ctl-jour", "ctl-test", "ctl-interro", "ctl-relire", "prep", "interro", "dictee", "faible", "brevet", "prepa", "pix", "pix-interro", "pix-memo", "ia", "conv", "photos", "ctl-copie", "perso"].indexOf(c.type); }

/* Ouvre une fiche, un test ou un sujet enregistré (liens des tâches du planning, 30/12/2026) */
function ouvrirRevision(id) {
  const r = (S.revs || []).find(x => x.id === id && x.eleveId === sid());
  if (!r) { alert("Ce contenu n'est pas encore chargé : rouvre l'application."); return; }
  const m = r.matiere || COMP[r.competence]?.mat || "Français";
  S.matiere = m; try { localStorage.setItem("cr.matiere", m); } catch (_) {}
  if (r.type === "annale") { S.revMode = "brevet"; go("reviser", r.id); return; }
  S.revMode = "perso"; try { localStorage.setItem("cr.revmode", "perso"); } catch (_) {}
  openRev = r.id; go("reviser", r.competence);
}
function ouvrirFiche(chapitre) { const [m] = chapitre.split(":"); S.matiere = m; try { localStorage.setItem("cr.matiere", m); } catch (_) {} S.revMode = "prog"; go("reviser", chapitre); }
function actionsCarte(c) {
  const b = (t, fn, cls = "btn small") => h("button", { class: cls, type: "button", onclick: fn }, t);
  switch (c.type) {
    case "prep": return c.mats.map(m => b(ABREV[m] || m, () => ouvrirInterro({ matiere: m, n: 5 })));
    case "interro": return [b("Commencer", () => ouvrirInterro({ n: c.n || 10 }), "btn small primary")];
    case "dictee": return [b("Ouvrir les dictées", () => go("dictee"), "btn small primary")];
    case "faible": return [b("Ouvrir", () => { if (c.comp && COMP[c.comp]) { S.matiere = COMP[c.comp].mat; S.revMode = "perso"; go("reviser", c.comp); } else ouvrirFiche("Français:F8"); }, "btn small primary")];
    case "brevet": return [b("Ouvrir les sujets", () => { S.matiere = c.matiere; S.revMode = "brevet"; go("reviser"); }, "btn small primary")];
    case "photos": return [b("Mes cours", () => go("cours"), "btn small primary")];
    case "ctl-relire": return [c.ctl.chapitre ? b("Ouvrir la fiche", () => ouvrirFiche(c.ctl.chapitre), "btn small primary") : b("Mes cours", () => go("cours"))];
    case "ctl-interro": return [b("Commencer", () => ouvrirInterro({ matiere: c.ctl.matiere, chapitre: c.ctl.chapitre || null, n: 10 }), "btn small primary")];
    case "ctl-test": return [c.ctl.chapitre ? b("Test de la fiche", () => ouvrirFiche(c.ctl.chapitre), "btn small primary") : b("Interro", () => ouvrirInterro({ matiere: c.ctl.matiere, n: 15 }), "btn small primary")];
    case "ctl-copie": return [b("Ajouter la copie", () => go("ajout"), "btn small primary")];
    case "prepa": return [b("Ouvrir", () => go("prepa", c.genre + ":" + c.doc), "btn small primary")];
    case "pix": case "ia": return [b("Ouvrir la fiche", () => go("numerique", c.doc), "btn small primary")];
    case "pix-interro": return [b("Commencer", () => { S.interroPix = null; S.interroPixN = c.n || 10; go("numerique", "interro"); }, "btn small primary")];
    case "pix-memo": return [b("Fiche mémo", () => go("numerique", "memo"), "btn small primary")];
    case "recre": return [b("Jouer", () => { PARTIE = null; go("recre", c.jeu); }, "btn small primary")];
    case "conv": return [b("Commencer", () => ouvrirConversation(c.langue, c.scene), "btn small primary")];
    case "perso": return (c.liens || []).map((l, i) => b(l.t, () => l.interro ? ouvrirInterro({ matiere: l.interro, n: l.n || 10 }) : ouvrirRevision(l.id), i ? "btn small" : "btn small primary"));
    default: return [];
  }
}

/* ---------- Écran Planning (kanban) ---------- */
function viewPlanning() {
  const today = aujourdhui();
  const lundi = S.planLundi ||= lundiDe(today);
  const p = planning(), t = typeSemaine(lundi), vac = vacancesDe(lundi) || vacancesDe(plusJ(lundi, 4));
  const cartes = cartesSemaine(lundi);
  // cartes Prépa / Pix / IA : cochées automatiquement quand le travail est enregistré
  const auto = new Set(cartes.filter(c => typeof c.auto === "function" && c.auto()).map(c => c.id));
  const st = id => p.statuts?.[id]?.s || (auto.has(id) ? "fait" : "afaire");
  const bouger = (c, s) => majPlanning(pl => { pl.statuts[c.id] = { s, at: new Date().toISOString() }; });

  const nav = h("div", { class: "form-row plan-nav" },
    h("button", { class: "btn small", type: "button", "aria-label": "Semaine précédente", onclick: () => { S.planLundi = plusJ(lundi, -7); render(); } }, "‹"),
    h("b", null, "Semaine du " + deIso(lundi).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })),
    h("button", { class: "btn small", type: "button", "aria-label": "Semaine suivante", onclick: () => { S.planLundi = plusJ(lundi, 7); render(); } }, "›"),
    lundi !== lundiDe(today) ? h("button", { class: "link", type: "button", onclick: () => { S.planLundi = lundiDe(today); render(); } }, "Cette semaine") : null,
    vac ? h("span", { class: "chip c1" }, vac[2]) : h("button", { class: "chip " + (t ? "c3" : "cn"), type: "button", title: "Changer A / B", onclick: () => majPlanning(pl => { pl.refLundi = lundi; pl.refType = t === "A" ? "B" : "A"; }) }, t ? "Semaine " + t + " (changer)" : "Semaine A ou B ? Touche pour choisir"));

  const total = cartes.length, faits = cartes.filter(c => st(c.id) === "fait").length;
  const head = h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Organisation"), h("h2", null, "Mon planning de révisions")),
    h("div", { class: "dict-prog", style: "min-width:180px" }, h("div", { class: "dict-track" }, h("div", { class: "dict-fill", style: `width:${total ? faits / total * 100 : 0}%` })), h("span", { class: "muted" }, `${faits}/${total} fait${faits > 1 ? "s" : ""}`))),
    h("p", { class: "muted" }, "Construit à partir de ton emploi du temps : chaque soir, tu prépares les cours du lendemain. Les contrôles annoncés ajoutent leurs propres révisions. La Prépa (1 h par semaine) et le programme Pix y sont aussi : leurs cartes se cochent toutes seules quand le travail est fait. Entre deux révisions, une carte « Récré » propose un défi de logique."), nav);

  const carte = c => {
    const s = st(c.id), retard = s !== "fait" && c.date < today && c.type !== "ctl-jour";
    return h("div", { class: "kcard" + (c.date === today ? " today" : "") + (c.type.startsWith("ctl") ? " ctl" : c.type === "recre" ? " recre" : "") + (s === "fait" ? " done" : "") },
      h("div", { class: "kmeta" }, h("span", null, c.date === today ? "Aujourd'hui" : jourCourt(c.date)), c.duree ? h("span", null, c.duree + " min") : null, retard ? h("span", { class: "chip c0" }, "en retard") : null),
      h("b", null, c.titre), c.sous ? h("span", { class: "muted", style: "font-size:.85rem" }, c.sous) : null,
      c.texte ? h("span", { class: "muted", style: "font-size:.85rem" }, c.texte) : null,
      s !== "fait" ? h("div", { class: "kact" }, ...actionsCarte(c)) : null,
      h("div", { class: "kmove" },
        s === "afaire" ? h("button", { class: "link", type: "button", onclick: () => bouger(c, "encours") }, "Je commence →") : null,
        s !== "fait" ? h("button", { class: "link", type: "button", onclick: () => bouger(c, "fait") }, "✓ Fait") : h("button", { class: "link", type: "button", onclick: () => bouger(c, "afaire") }, "↩ À refaire"),
        c.type === "perso" && S.role === "parent" ? h("button", { class: "link", type: "button", onclick: () => majPlanning(pl => { pl.perso = pl.perso.filter(x => x.id !== c.id); }) }, "Supprimer") : null));
  };
  const col = (titre, liste, vide) => h("div", { class: "kcol" }, h("div", { class: "khead" }, h("span", null, titre), h("span", { class: "chip cn" }, String(liste.length))),
    ...(liste.length ? liste.map(carte) : [h("p", { class: "muted", style: "font-size:.88rem" }, vide)]));
  const hier = plusJ(today, -1);
  const afaireTout = cartes.filter(c => st(c.id) === "afaire");
  const oubliees = afaireTout.filter(c => c.date < hier && c.type !== "ctl-copie");
  const afaire = afaireTout.filter(c => !oubliees.includes(c));
  const board = h("div", { class: "kanban" },
    col("À faire aujourd'hui", afaire.filter(c => c.date <= today), oubliees.length ? "Rien pour aujourd'hui." : "Rien pour aujourd'hui."),
    col("Cette semaine", afaire.filter(c => c.date > today), "Rien d'autre cette semaine."),
    col("En cours", cartes.filter(c => st(c.id) === "encours"), "Touche « Je commence » sur une carte."),
    col("Fait", cartes.filter(c => st(c.id) === "fait"), "Pas encore de carte terminée."));

  const note = oubliees.length && lundi === lundiDe(today) ? h("p", { class: "muted", style: "font-size:.85rem" }, `${oubliees.length} carte${oubliees.length > 1 ? "s" : ""} des jours précédents ne ${oubliees.length > 1 ? "sont" : "est"} plus affichée${oubliees.length > 1 ? "s" : ""} : pas de rattrapage, on repart d'aujourd'hui.`) : null;
  return [head, board, note, formControle(), formTache(), emploiDuTemps(lundi)].filter(Boolean);
}
function formControle() {
  const selM = h("select", { "aria-label": "Matière du contrôle" }, MATIERES.map(m => h("option", { value: m }, m)));
  const selC = h("select", { "aria-label": "Chapitre du contrôle" });
  const remplir = () => selC.replaceChildren(h("option", { value: "" }, "Chapitre : je ne sais pas"), ...chapitresDe(selM.value).map(([v, l]) => h("option", { value: v }, l)));
  selM.onchange = remplir; remplir();
  const date = h("input", { type: "date", "aria-label": "Date du contrôle", min: aujourdhui() });
  const titre = h("input", { type: "text", placeholder: "Précision (facultatif) : « évaluation sur Pythagore »", "aria-label": "Précision", autocomplete: "off" });
  const msg = h("span", { class: "muted" });
  const liste = (planning().controles || []).filter(c => c.date >= plusJ(aujourdhui(), -7)).sort((a, b) => a.date.localeCompare(b.date));
  return h("details", { class: "card" }, h("summary", { class: "link" }, `Annoncer un contrôle (${liste.length} prévu${liste.length > 1 ? "s" : ""})`),
    h("p", { class: "muted", style: "font-size:.88rem" }, "Le planning ajoute tout seul : relecture 3 jours avant, interro ciblée 2 jours avant, test la veille, puis la photo de la copie corrigée."),
    h("div", { class: "form-row" }, selM, selC), h("div", { class: "form-row" }, date, titre),
    h("div", { class: "form-row" }, h("button", { class: "btn small primary", type: "button", onclick: () => {
      if (!date.value) { msg.textContent = "Choisis la date du contrôle."; return; }
      majPlanning(pl => pl.controles.push({ id: Math.random().toString(36).slice(2, 9), matiere: selM.value, chapitre: selC.value || null, date: date.value, titre: titre.value.trim().slice(0, 80) }));
    } }, "Ajouter le contrôle"), msg),
    liste.length ? h("ul", { class: "ul" }, liste.map(c => h("li", null, `${jourCourt(c.date)} · ${c.matiere}${c.chapitre ? " · " + c.chapitre.split(":")[1] : ""}${c.titre ? " · " + c.titre : ""} `,
      h("button", { class: "link", type: "button", onclick: () => majPlanning(pl => { pl.controles = pl.controles.filter(x => x.id !== c.id); }) }, "Retirer")))) : null);
}
function formTache() {
  const titre = h("input", { type: "text", placeholder: "Ex. : exposé d'anglais à finir", "aria-label": "Tâche", autocomplete: "off" });
  const date = h("input", { type: "date", "aria-label": "Jour", value: aujourdhui() });
  return h("details", { class: "card" }, h("summary", { class: "link" }, "Ajouter une tâche (devoir, exposé…)"),
    h("div", { class: "form-row" }, titre, date, h("button", { class: "btn small primary", type: "button", onclick: () => { const t = titre.value.trim(); if (!t || !date.value) return; majPlanning(pl => pl.perso.push({ id: "perso_" + Math.random().toString(36).slice(2, 9), titre: t.slice(0, 80), date: date.value })); } }, "Ajouter")));
}
function emploiDuTemps(lundi) {
  const t = typeSemaine(lundi), jours = [1, 2, 3, 4, 5];
  return h("details", { class: "card" }, h("summary", { class: "link" }, "Mon emploi du temps" + (t ? " · semaine " + t : "")),
    h("div", { class: "edt" }, jours.map(j => h("div", { class: "edt-j" }, h("b", null, JOURS[j]),
      edt().filter(c => c.j === j && (!c.sem || !t || c.sem === t)).sort((a, b) => a.d.localeCompare(b.d)).map(c => h("div", { class: "edt-c" + (MATIERES.includes(c.m) ? "" : " autre") }, h("span", { class: "muted" }, c.d.replace(":", "h")), " ", c.m === "Histoire-géographie-EMC" ? "Histoire-géo" : c.m, c.sem && !t ? h("span", { class: "chip cn" }, c.sem) : null))))));
}


/* =====================================================================
   Contenu officiel éduscol (ajouté le 22/12/2026)
   Source : éduscol, ministère de l'Éducation nationale (contenus sous licence
   Etalab 2.0). Attendus reformulés pour l'élève ; liens vers les documents
   officiels vérifiés le 22/12/2026. Aucune IA dans l'application.
   ===================================================================== */
const ED = "https://eduscol.education.gouv.fr/sites/default/files/document/";
const LIENS_OFF = {
  frAttendus: ["Attendus de fin de 3e en français", ED + "17-francais-3e-attendus-eduscolpdf-74685.pdf"],
  frReperes: ["Repères de progression en français (cycle 4)", ED + "25-francais-c4-reperes-eduscol1114755pdf-74691.pdf"],
  frGrammaire: ["La grammaire du français : terminologie officielle", ED + "guide-la-grammaire-du-francais-terminologie-grammaticale-67998.pdf"],
  maAttendus: ["Attendus de fin de 3e en mathématiques", ED + "18-maths-3e-attendus-eduscol1114748pdf-74688.pdf"],
  maProblemes: ["Guide : résoudre des problèmes au collège", ED + "guide-resolution-de-problemes-mathematiques-au-college-73914.pdf"],
  pcReperes: ["Repères pour la physique-chimie au cycle 4", ED + "ra16c4phchreperesnd579777pdf-78090.pdf"],
  svtT1: ["SVT : la planète Terre, l'environnement et l'action humaine", ED + "ra16c4svtmetoeuvenseigt1planterrend560259pdf-77940.pdf"],
  svtT2: ["SVT : le vivant et son évolution", ED + "ra16c4svtmetoeuvenseigt2vivevond560546pdf-77856.pdf"],
  svtT3: ["SVT : le corps humain et la santé", ED + "ra16c4svtmetoeuvenseigt3corpshumnd562838pdf-77799.pdf"],
  teProg: ["Programme de technologie 2024 (en vigueur en 3e)", "https://www.education.gouv.fr/sites/default/files/document/Annexe%20%E2%80%94%20Programme%20de%20technologie%20du%20cycle%204-368016.pdf"],
  teGuide: ["Guide d'accompagnement du programme de technologie", ED + "guide-daccompagnement-du-programme-de-technologie-mai-2024pdf-106860.pdf"],
  hTh1: ["Histoire 3e : l'Europe, théâtre des guerres totales", ED + "c4his3th1leuropetheatremajeurguerrestotales-dm593802pdf-78228.pdf"],
  hTh2: ["Histoire 3e : le monde depuis 1945", ED + "c4his3th2lemondedepuis1945593805pdf-78231.pdf"],
  hTh3: ["Histoire 3e : une République repensée", ED + "c4his3th3francaisesfrancaisrepubliquerepensee-dm593817pdf-78234.pdf"],
  gTh1: ["Géographie 3e : dynamiques territoriales de la France", ED + "c4geo3th1dynamiquesterritorialesfrance558052pdf-78255.pdf"],
  gTh2: ["Géographie 3e : pourquoi et comment aménager le territoire", ED + "c4geo3th2pourquoietcommentamenagerleterritoire558053pdf-78258.pdf"],
  gTh3: ["Géographie 3e : la France et l'Union européenne", ED + "c4geo3th3lafranceetlue558054pdf-78261.pdf"],
  emc: ["Livret EMC 3e « Faire vivre la démocratie » (2026)", ED + "2026livretaccompagnementemc3e-127532.pdf"],
  angAttendus: ["Attendus de fin de 3e en anglais", "https://eduscol.education.gouv.fr/media/97281/download?attachment"],
  angLivret: ["Livret d'accompagnement anglais 6e-3e (2026)", ED + "2026livretaccompagnementanglais6e5e4e3e-127310.pdf"],
  angCulture: ["Anglais : thèmes culturels du cycle 4", "https://eduscol.education.gouv.fr/media/75306/download?attachment"],
  itaAttendus: ["Attendus de fin de 3e en italien", "https://eduscol.education.gouv.fr/media/97287/download?attachment"],
  itaLivret: ["Livret d'accompagnement italien 6e-3e (2026)", ED + "2026livret-accompagnementitalien6e-5e-4e-3e-128643.pdf"],
  itaCulture: ["Italien : thèmes culturels du cycle 4", "https://eduscol.education.gouv.fr/media/75318/download?attachment"],
  echReflexion: ["Grille officielle : sujet de réflexion", ED + "echelle-descriptive-du-sujet-de-reflexion-129886.pdf"],
  echImagination: ["Grille officielle : sujet d'imagination", ED + "echelle-descriptive-du-sujet-d-imagination-129889.pdf"]
};
const L = k => LIENS_OFF[k];
const R = (t, f) => [t, ED + f];

const OFFICIEL = {
  /* ---------- Français (attendus de fin de 3e) ---------- */
  "Français:F1": { a: ["Tu identifies la classe d'un mot (nom, adjectif, pronom, déterminant, adverbe…) et sa fonction dans la phrase.", "Tu reconnais l'attribut du COD, complément d'objet direct (« Je le trouve **courageux** »).", "Tu utilises les termes officiels de grammaire, ceux du brevet."], l: [L("frGrammaire"), L("frAttendus")] },
  "Français:F2": { a: ["Tu analyses une phrase complexe : juxtaposition, coordination, subordination.", "Tu donnes la fonction des propositions subordonnées (subordonnée relative, subordonnée complétive, subordonnée circonstancielle).", "Tu comprends comment fonctionne le pronom relatif (qui, que, dont, où, lequel…).", "Tu utilises la ponctuation pour organiser la phrase."], l: [L("frGrammaire"), L("frAttendus")] },
  "Français:F3": { a: ["Tu formes les temps simples et composés de l'indicatif, le subjonctif présent et passé, l'impératif.", "Tu connais la valeur des temps dans un récit (passé simple pour les actions de premier plan, imparfait pour l'arrière-plan).", "Tu utilises le subjonctif après souhait, ordre, doute et certaines conjonctions de subordination (pour que, bien que…).", "Tu construis la voix passive et tu expliques l'effet produit."], l: [L("frGrammaire"), L("frAttendus")] },
  "Français:F4": { a: ["Tu accordes dans les groupes nominaux longs, même avec une proposition subordonnée relative.", "Tu accordes le participe passé avec l'auxiliaire avoir quand le COD (complément d'objet direct) est placé avant le verbe (« les lettres **que** j'ai écrit**es** »).", "Tu accordes l'adjectif et le participe en apposition.", "Tu accordes le verbe dans les cas difficiles (sujet inversé, collectif, « chacun »)."], l: [L("frAttendus"), L("frReperes")] },
  "Français:F5": { a: ["Tu connais le sens des préfixes et suffixes fréquents et de quelques racines latines et grecques.", "Tu regroupes les mots en champs lexicaux et tu les classes par intensité.", "Tu analyses les nuances de sens et les expressions figées.", "Tu réemploies dans tes écrits le vocabulaire appris."], l: [L("frAttendus")] },
  "Français:F6": { a: ["Tu repères les procédés d'écriture (figures de style, rythme, sonorités) et tu expliques **l'effet** qu'ils produisent.", "Tu perçois ce que la langue littéraire apporte au sens du texte.", "Tu appuies chaque remarque sur une citation précise."], l: [L("frAttendus")] },
  "Français:F7": { a: ["Tu reconnais le discours direct, indirect et indirect libre, et tu passes de l'un à l'autre.", "Tu identifies le point de vue (narrateur, focalisation).", "Tu repères les marques d'organisation et de cohérence du texte."], l: [L("frAttendus")] },
  "Français:F8": { a: ["Tu appuies ton interprétation sur le texte (citations, indices).", "Tu comprends l'implicite : ce que le texte dit sans l'écrire.", "Tu repères les marques de modalisation (certitude, doute, jugement de l'auteur).", "Tu situes l'œuvre dans son époque pour mieux la comprendre."], l: [L("frAttendus")] },
  "Français:F9": { a: ["Tu distingues **convaincre** (raisonner) et **persuader** (toucher les émotions).", "Tu repères les procédés qui soutiennent une argumentation.", "Tu construis un texte argumentatif clair, avec des exemples précis et des paragraphes liés par des connecteurs."], l: [L("frAttendus"), L("echReflexion")] },
  "Français:F10": { a: ["Tu comprends pourquoi un auteur choisit de se raconter (autobiographie, mémoires, journal…).", "Tu repères comment il se met en scène et juge l'enfant qu'il a été.", "Tu relies le texte à l'époque de son auteur."], l: [R("Se raconter, se représenter : présentation officielle", "24rac4francaissechercher3epresentationglobaleseraconterserepresenter583205pdf-89886.pdf"), L("frAttendus")] },
  "Français:F11": { a: ["Tu identifies ce qu'un texte dénonce et par quels moyens (satire, ironie, caricature…).", "Tu expliques la portée critique d'un texte ou d'une image.", "Tu donnes ton avis argumenté sur la cible de la dénonciation."], l: [R("Dénoncer les travers de la société : corpus officiel", "ra16c4fra2avecautruidenoncerlestraverscorpus556028pdf-89928.pdf"), L("frAttendus")] },
  "Français:F12": { a: ["Tu analyses comment un poème renouvelle notre regard sur le monde.", "Tu étudies les formes poétiques (vers, prose, rythme, images).", "Tu lis un poème à voix haute en respectant son rythme."], l: [R("Visions poétiques du monde : questionnement officiel", "ra16c4fra3visionpoetiquepresentation555498pdf-89754.pdf"), L("frAttendus")] },
  "Français:F13": { a: ["Tu comprends comment des œuvres racontent l'engagement face au pouvoir.", "Tu relies les textes aux événements historiques étudiés en histoire.", "Tu débats de l'engagement en défendant une opinion argumentée."], l: [R("Agir dans la cité : questionnement officiel", "18rac4francaisagirsurlemonde3epresentationquestionnementagirdanscite583056pdf-89805.pdf"), L("frAttendus")] },
  "Français:F14": { a: ["Tu comprends comment la littérature imagine le progrès (espoirs et inquiétudes).", "Tu distingues les textes qui célèbrent la science et ceux qui la critiquent.", "Tu exprimes un avis nuancé sur un progrès scientifique."], l: [L("frAttendus")] },
  "Français:F15": { a: ["Au brevet : une dictée de 20 minutes (10 points), environ 600 signes.", "Tu maîtrises les accords, la conjugaison et l'orthographe des mots appris.", "En réécriture, tu fais toutes les modifications qu'entraîne un changement (personne, temps, nombre)."], l: [R("Dictée officielle du brevet 2026 (métropole)", "26genfrdme1-130773.pdf"), L("frAttendus")] },
  "Français:F16": { a: ["Au brevet : 1 h 30 de rédaction (40 points), sujet d'imagination ou de réflexion au choix.", "Tu planifies ton texte avant d'écrire et tu te relis avec une méthode.", "Tu écris un texte de 2 000 à 3 000 signes, organisé en paragraphes.", "Les correcteurs notent aussi l'orthographe, la syntaxe et le vocabulaire."], l: [L("echImagination"), L("echReflexion"), R("Rédaction officielle du brevet 2026 (métropole)", "26genfrrme1-130767.pdf")] },

  /* ---------- Mathématiques (attendus de fin de 3e) ---------- */
  "Mathématiques:M1": { a: ["Tu calcules avec les nombres relatifs et les fractions, y compris dans un problème.", "Tu respectes les priorités opératoires.", "Ces calculs reviennent dans la partie « automatismes » du brevet, sans calculatrice."], l: [R("Fractions : document officiel", "ra16c4mathfractionsdocmaitrecomp-calresoudre554225pdf-77607.pdf"), R("Fractions flash : entraînement au calcul rapide", "ra16c4mathfractionsflash2calculfractions554230pdf-93066.pdf"), L("maAttendus")] },
  "Mathématiques:M2": { a: ["Tu utilises les puissances (exposants positifs et négatifs) pour simplifier un produit.", "Tu résous des problèmes avec la notation scientifique.", "Tu résous des problèmes qui utilisent des racines carrées."], l: [R("Puissances flash : entraînement au calcul rapide", "ra16c4mathpuissancesflashnd555951pdf-93234.pdf"), L("maAttendus")] },
  "Mathématiques:M3": { a: ["Tu décomposes un nombre entier en produit de facteurs premiers.", "Tu rends une fraction irréductible.", "Tu résous des problèmes de divisibilité (engrenages, phénomènes qui se répètent)."], l: [R("Divisibilité et nombres premiers : document officiel", "ra16c4matharithmdocmaitrecomputiliser548128pdf-77625.pdf"), L("maAttendus")] },
  "Mathématiques:M4": { a: ["Tu développes (simple et double distributivité), factorises et réduis une expression.", "Tu factorises a² − b² et tu développes (a + b)(a − b).", "Tu détermines l'opposé d'une expression littérale."], l: [R("Calcul littéral : document officiel", "ra16c4mathnombrescalculcalcullitteraldocmaitre548358pdf-77631.pdf"), L("maAttendus")] },
  "Mathématiques:M5": { a: ["Tu résous une équation du premier degré.", "Tu résous une équation produit nul et une équation x² = a.", "Tu mets un problème en équation, en maths ou dans une autre matière."], l: [R("Calcul littéral : document officiel", "ra16c4mathnombrescalculcalcullitteraldocmaitre548358pdf-77631.pdf"), L("maAttendus")] },
  "Mathématiques:M6": { a: ["Tu modélises une situation de proportionnalité par une fonction linéaire.", "Tu utilises le lien entre pourcentage d'évolution et coefficient multiplicateur.", "Tu calcules avec des grandeurs composées (vitesse, débit) et tu vérifies les unités."], l: [R("Proportionnalité : document officiel", "ra16c4mathresoupropo555092pdf-77649.pdf"), L("maAttendus")] },
  "Mathématiques:M7": { a: ["Tu lis et construis des histogrammes.", "Tu calcules effectifs, fréquences, moyenne, médiane et étendue, et tu les interprètes."], l: [R("Traitement des données : document officiel", "ra16c4mathdocmaitre564036pdf-77637.pdf"), L("maAttendus")] },
  "Mathématiques:M8": { a: ["Tu calcules des probabilités pour une ou deux épreuves (arbre, tableau).", "Tu fais le lien entre fréquences observées et probabilité.", "Tu utilises l'événement contraire."], l: [R("Probabilités : document officiel", "ra16c4mathprobabilitedocmaitre563413pdf-77643.pdf"), L("maAttendus")] },
  "Mathématiques:M9": { a: ["Tu utilises le vocabulaire des fonctions (image, antécédent, f(x)).", "Tu passes d'une représentation à l'autre : formule, tableau, graphique.", "Tu lis une image et un antécédent sur un graphique ou un tableau."], l: [R("Fonctions : document officiel", "ra16c4mathdocmaitrecomprendreetutiliserfonctionsnd551033pdf-77655.pdf"), L("maAttendus")] },
  "Mathématiques:M10": { a: ["Tu représentes une fonction linéaire et une fonction affine.", "Tu interprètes les paramètres a et b d'après l'allure de la droite.", "Tu calcules un antécédent en résolvant une équation.", "Tu résous des problèmes modélisés par des fonctions."], l: [R("Fonctions : document officiel", "ra16c4mathdocmaitrecomprendreetutiliserfonctionsnd551033pdf-77655.pdf"), L("maAttendus")] },
  "Mathématiques:M11": { a: ["Tu calcules une longueur avec le théorème de Pythagore.", "Tu démontres qu'un triangle est rectangle (ou non) avec la réciproque.", "Tu rédiges : hypothèses, propriété utilisée, conclusion."], l: [R("Géométrie plane : document officiel", "ra16c4mathgeoplanedocmaitre574312pdf-77673.pdf"), L("maAttendus")] },
  "Mathématiques:M12": { a: ["Tu calcules des longueurs avec le théorème de Thalès.", "Tu utilises la proportionnalité dans les triangles semblables.", "Tu mènes un raisonnement à partir des propriétés d'une configuration."], l: [R("Géométrie plane : document officiel", "ra16c4mathgeoplanedocmaitre574312pdf-77673.pdf"), L("maAttendus")] },
  "Mathématiques:M13": { a: ["Tu utilises cosinus, sinus et tangente dans un triangle rectangle.", "Tu calcules une longueur ou la mesure d'un angle."], l: [R("Géométrie plane : document officiel", "ra16c4mathgeoplanedocmaitre574312pdf-77673.pdf"), L("maAttendus")] },
  "Mathématiques:M14": { a: ["Tu transformes une figure par translation, rotation et homothétie.", "Tu reconnais ces transformations dans des frises, des pavages et des rosaces.", "Tu les utilises pour calculer des longueurs, des aires et des angles."], l: [R("Géométrie plane : document officiel", "ra16c4mathgeoplanedocmaitre574312pdf-77673.pdf"), L("maAttendus")] },
  "Mathématiques:M15": { a: ["Tu calcules le volume d'une boule et d'assemblages de solides.", "Tu sais qu'un agrandissement de rapport k multiplie les aires par k² et les volumes par k³.", "Tu convertis des unités, y compris des grandeurs composées."], l: [R("Grandeurs et mesures : document officiel", "ra16mathc4docmaitregrandmesu610527pdf-77661.pdf"), L("maAttendus")] },
  "Mathématiques:M16": { a: ["Tu te repères sur une sphère (latitude, longitude).", "Tu relies les représentations d'un solide : perspective, vues, patron, sections planes."], l: [R("Géométrie dans l'espace : document officiel", "ra16c4mathgeoespacedocmaitre567469pdf-77667.pdf"), L("maAttendus")] },
  "Mathématiques:M17": { a: ["Tu écris un script avec boucles (« répéter », « répéter jusqu'à ») et conditions.", "Tu utilises une variable et tu crées un bloc personnalisé.", "Tu fais fonctionner plusieurs scripts en parallèle."], l: [R("Algorithmique et programmation : document officiel", "ra16c4mathalgorithmiqueetprogrammationnd551679pdf-77679.pdf"), L("maAttendus")] },
  "Mathématiques:M18": { a: ["Au brevet : 20 minutes d'automatismes sans calculatrice (6 points), puis 1 h 40 de problèmes (14 points).", "Tu expliques ta démarche : la rédaction et le raisonnement sont notés.", "Tu vérifies la cohérence d'un résultat (ordre de grandeur, unités)."], l: [L("maProblemes"), R("Sujet officiel du brevet 2026 (métropole)", "26genmatme1-130752.pdf"), L("maAttendus")] },

  /* ---------- Physique-chimie (attendus de fin de cycle 4) ---------- */
  "Physique-chimie:P1": { a: ["Tu décris la constitution de la matière : atomes, molécules, ions.", "Tu sais qu'un atome est constitué d'un noyau (protons, neutrons) et d'électrons.", "Tu utilises les symboles chimiques et le tableau périodique."], l: [R("L'histoire du modèle de l'atome", "ra16c4phchmatierehistoiremodeleatome680484pdf-78120.pdf"), L("pcReperes")] },
  "Physique-chimie:P2": { a: ["Tu mesures et interprètes le pH d'une solution (acide, neutre, basique).", "Tu associes le caractère acide à la présence d'ions H⁺.", "Tu respectes les règles de sécurité avec les produits acides et basiques."], l: [R("Agir contre les brûlures d'estomac", "ra16c4phchmatiereagirbruluresestomac680424pdf-78114.pdf"), R("Évaluation : le pH d'une solution", "ev16c4physchimph749610pdf-78192.pdf")] },
  "Physique-chimie:P3": { a: ["Tu distingues transformation physique et transformation chimique.", "Tu écris et équilibres une équation de réaction : rien ne se perd, les atomes se conservent.", "Tu identifies réactifs et produits par des tests."], l: [R("Je suis vernie ! (transformation chimique)", "ra16c4phchmatierejesuisvernie680431pdf-78117.pdf"), R("Organisation et transformations de la matière : progression", "ra16c4phchmatiereprogression680433pdf-78105.pdf")] },
  "Physique-chimie:P4": { a: ["Tu décris l'organisation de l'Univers et du système solaire.", "Tu utilises les ordres de grandeur des distances (année-lumière)."], l: [R("Quelle(s) représentation(s) du système solaire ?", "ra16c4phchmatiererepresentationssystemesol680437pdf-78123.pdf")] },
  "Physique-chimie:P5": { a: ["Tu caractérises un mouvement : trajectoire et vitesse (uniforme, accéléré, ralenti).", "Tu calcules une vitesse avec v = d / t et tu convertis les unités."], l: [R("Évaluation diagnostique : caractériser un mouvement", "ra16c4phchmouvementevaldiagnd593677pdf-78129.pdf"), R("Optimiser un lancer de Vortex", "ra16c4phchmouvementvortexnd593686pdf-78132.pdf")] },
  "Physique-chimie:P6": { a: ["Tu modélises une action par une force : point d'application, direction, sens, valeur.", "Tu identifies qui agit sur qui (F acteur/receveur).", "Tu représentes une force par un vecteur."], l: [R("Mouvement et interactions : progression", "ra16c4phchmouvementprogressionnd593681pdf-78126.pdf")] },
  "Physique-chimie:P7": { a: ["Tu distingues poids et masse, et tu utilises P = m × g.", "Tu expliques la gravitation : deux corps s'attirent à distance.", "Tu relies la gravitation au mouvement des planètes et des satellites."], l: [R("La sonde spatiale Rosetta", "ra16c4phchmouvementrosettand593683pdf-78135.pdf")] },
  "Physique-chimie:P8": { a: ["Tu identifies les sources, les formes et les conversions d'énergie.", "Tu sais que l'énergie se conserve : elle se transforme sans disparaître.", "Tu calcules une énergie cinétique (Ec = ½ m v²)."], l: [R("Le cycliste du mont Ventoux (énergie)", "ra16c4phchenergieventouxnd591914pdf-78147.pdf"), R("Voiture ou moto : qui atteint 320 km/h d'abord ?", "ra16c4phchenergiemotond591909pdf-78144.pdf")] },
  "Physique-chimie:P9": { a: ["Tu réalises et analyses des circuits électriques simples.", "Tu utilises la loi d'Ohm (U = R × I) et les lois des circuits en série et en dérivation.", "Tu relies puissance et énergie : P = U × I et E = P × t."], l: [R("Quelle bouilloire choisir ?", "ra16c4phchenergiebouilloiresnd591906pdf-78141.pdf"), R("Évaluation : la guirlande électrique", "ev16c4physchimguirlandeelectrique749598pdf-78183.pdf")] },
  "Physique-chimie:P10": { a: ["Tu caractérises un signal sonore ou lumineux (fréquence, vitesse de propagation).", "Tu sais que le son a besoin d'un milieu matériel pour se propager.", "Tu utilises d = v × t pour calculer une distance (orage, écho, ultrasons)."], l: [R("De l'orage dans l'air", "ra16c4phchoragesignal619708pdf-78159.pdf"), R("Des oreilles bien accordées et préservées", "ra16c4phchoreillessignal619710pdf-78162.pdf"), R("Le télémètre à ultrasons", "ra16c4phchtelemetreultrasons849413pdf-78168.pdf")] },

  /* ---------- SVT (attendus de fin de cycle 4) ---------- */
  "SVT:S1": { a: ["Tu sais que l'information génétique est portée par l'ADN des chromosomes, dans le noyau.", "Tu relies un gène, ses allèles et un caractère.", "Tu lis un caryotype et tu repères une anomalie."], l: [L("svtT2")] },
  "SVT:S2": { a: ["Tu expliques comment la méiose et la fécondation produisent la diversité génétique.", "Tu sais que chaque individu est génétiquement unique."], l: [L("svtT2")] },
  "SVT:S3": { a: ["Tu relies biodiversité, parenté entre espèces et évolution.", "Tu expliques le rôle des mutations et de la sélection naturelle."], l: [L("svtT2")] },
  "SVT:S4": { a: ["Tu expliques comment l'organisme se défend contre les micro-organismes.", "Tu relies vaccination, antibiotiques et hygiène à la santé de tous."], l: [L("svtT3")] },
  "SVT:S5": { a: ["Tu expliques le fonctionnement du système nerveux (message nerveux, cerveau).", "Tu relies sommeil, alcool, drogues et écrans au fonctionnement du cerveau."], l: [L("svtT3")] },
  "SVT:S6": { a: ["Tu relies les besoins des cellules à la digestion et à la circulation.", "Tu expliques le rôle du microbiote et d'une alimentation équilibrée."], l: [L("svtT3")] },
  "SVT:S7": { a: ["Tu expliques le fonctionnement des appareils reproducteurs à la puberté.", "Tu relies ces connaissances aux méthodes de contraception et à la prévention."], l: [L("svtT3")] },
  "SVT:S8": { a: ["Tu distingues météo et climat.", "Tu expliques les causes et les conséquences du changement climatique."], l: [L("svtT1")] },
  "SVT:S9": { a: ["Tu identifies les impacts de l'action humaine sur les écosystèmes et les ressources.", "Tu proposes des solutions pour une gestion durable."], l: [L("svtT1")] },
  "SVT:S10": { a: ["Tu expliques séismes et volcans par la tectonique des plaques.", "Tu relies aléa, enjeux et risque, et tu connais les mesures de prévention."], l: [L("svtT1")] },

  /* ---------- Technologie (programme 2024, en vigueur en 3e depuis la rentrée 2026) ---------- */
  "Technologie:T1": { a: ["Tu relies un objet à son besoin, à ses usages et à ses évolutions.", "Tu choisis un objet selon des critères de performance et d'impact sur l'environnement."], l: [L("teProg"), L("teGuide")] },
  "Technologie:T2": { a: ["Tu compares des matériaux selon leurs propriétés.", "Tu tiens compte de tout le cycle de vie d'un objet (fabrication, usage, recyclage)."], l: [L("teProg"), L("teGuide")] },
  "Technologie:T3": { a: ["Tu décris les chaînes d'énergie et d'information d'un objet, fonction par fonction.", "Tu identifies un dysfonctionnement et tu proposes une réparation."], l: [L("teProg"), L("teGuide")] },
  "Technologie:T4": { a: ["Tu décris comment une centrale convertit une ressource en énergie électrique.", "Tu compares les sources d'énergie (renouvelables ou non) et leurs impacts."], l: [R("Transformer la ressource solaire en énergie électrique", "13-ra16c4techtransfsolaireenergieelectriquev2618486pdf-77736.pdf"), R("Transport d'énergie d'une ligne LGV", "14-ra16c4techtransportenergietgvv2618488pdf-77733.pdf"), L("teProg")] },
  "Technologie:T5": { a: ["Tu conçois, programmes et testes l'algorithme d'une nouvelle fonctionnalité.", "Tu comprends et modifies un programme existant."], l: [R("Programmer un éclairage automatique", "07-ra16c4techprogeclairageautov2618474pdf-77718.pdf"), L("teProg")] },
  "Technologie:T6": { a: ["Tu expliques comment les données sont numérisées, stockées et transmises.", "Tu décris la circulation des données sur Internet."], l: [R("Comment les ordinateurs arrivent-ils à communiquer ?", "19-ra16c4techordinateurcommuniquev2618498pdf-77763.pdf"), L("teProg")] },
  "Technologie:T7": { a: ["Tu utilises des modèles et des simulations pour valider une solution.", "Tu mènes un projet en groupe, par exemple sur le développement durable."], l: [L("teProg"), L("teGuide")] },

  /* ---------- Histoire-géographie (programme de 3e) ---------- */
  "Histoire-géographie-EMC:H1": { a: ["Tu expliques pourquoi la Première Guerre mondiale est une guerre totale (soldats et civils).", "Repères : 1914-1918 ; 1916, Verdun ; 11 novembre 1918, armistice ; 1917, révolutions russes."], l: [L("hTh1")] },
  "Histoire-géographie-EMC:H2": { a: ["Tu compares les démocraties fragilisées et les régimes totalitaires (URSS de Staline, Allemagne nazie).", "Repères : 1924-1953, Staline au pouvoir ; 1933-1945, Hitler au pouvoir ; 1936, Front populaire."], l: [L("hTh1")] },
  "Histoire-géographie-EMC:H3": { a: ["Tu expliques pourquoi la Seconde Guerre mondiale est une guerre d'anéantissement (génocide des Juifs et des Tsiganes).", "Repères : 1939-1945 ; 8 mai 1945, fin de la guerre en Europe ; août 1945, Hiroshima et Nagasaki."], l: [L("hTh1")] },
  "Histoire-géographie-EMC:H4": { a: ["Tu décris la défaite, le régime de Vichy, la collaboration et la Résistance.", "Repères : 18 juin 1940, appel du général de Gaulle ; 1940-1944, régime de Vichy ; 1944-1945, Libération."], l: [L("hTh1")] },
  "Histoire-géographie-EMC:H5": { a: ["Tu expliques comment les colonies accèdent à l'indépendance et forment de nouveaux États.", "Repères : 1947, indépendance de l'Inde ; 1954-1962, guerre d'Algérie."], l: [L("hTh2")] },
  "Histoire-géographie-EMC:H6": { a: ["Tu décris le monde bipolaire de la guerre froide (blocs, crises, Berlin).", "Repère : 1961-1989, le mur de Berlin."], l: [L("hTh2")] },
  "Histoire-géographie-EMC:H7": { a: ["Tu expliques le projet européen et le monde depuis 1989 (enjeux et conflits).", "Repères : 1957, traités de Rome ; 1992, traité de Maastricht ; 2002, l'euro."], l: [L("hTh2")] },
  "Histoire-géographie-EMC:H8": { a: ["Tu expliques comment la République est refondée à la Libération et comment fonctionne la Ve République.", "Tu décris l'évolution de la place des femmes dans la société.", "Repères : 1944, droit de vote des femmes ; 1958, Ve République ; 1962, élection du président au suffrage universel direct ; 1975, loi Veil ; 1981, abolition de la peine de mort."], l: [L("hTh3")] },
  "Histoire-géographie-EMC:G1": { a: ["Tu décris une aire urbaine (ville-centre, banlieue, couronne périurbaine) et ses dynamiques.", "Tu situes les grandes aires urbaines françaises sur une carte."], l: [L("gTh1")] },
  "Histoire-géographie-EMC:G2": { a: ["Tu décris les espaces productifs (industriels, agricoles, touristiques, d'affaires) et leurs évolutions.", "Tu expliques l'effet de la mondialisation sur ces espaces."], l: [L("gTh1")] },
  "Histoire-géographie-EMC:G3": { a: ["Tu présentes les espaces de faible densité, leurs difficultés et leurs atouts."], l: [L("gTh1")] },
  "Histoire-géographie-EMC:G4": { a: ["Tu expliques pourquoi et comment les acteurs aménagent le territoire pour réduire les inégalités.", "Tu réalises un croquis ou un schéma (7 points au brevet)."], l: [L("gTh2")] },
  "Histoire-géographie-EMC:G5": { a: ["Tu situes les territoires ultramarins et tu expliques leurs contraintes et leurs atouts."], l: [L("gTh2")] },
  "Histoire-géographie-EMC:G6": { a: ["Tu présentes l'Union européenne comme un territoire de référence pour les Français.", "Tu expliques la place de la France et de l'Europe dans le monde."], l: [L("gTh3")] },
  "Histoire-géographie-EMC:E1": { a: ["Programme d'EMC 2024, axe « Les règles du jeu démocratique » : État de droit, Constitution, séparation des pouvoirs.", "Tu expliques comment une loi est fabriquée et le rôle de chaque institution."], l: [L("emc")] },
  "Histoire-géographie-EMC:E2": { a: ["Programme d'EMC 2024, axe « Les acteurs du jeu démocratique et leur engagement » : opinion publique, sondages, engagement collectif.", "Tu analyses un sondage (échantillon, commanditaire, biais)."], l: [L("emc")] },
  "Histoire-géographie-EMC:E3": { a: ["Tu identifies les valeurs et principes de la République (laïcité, article 1er de la Constitution) dans une situation.", "Tu fais preuve d'esprit critique face aux sources d'information."], l: [L("emc")] },
  "Histoire-géographie-EMC:R1": { a: ["Au brevet 2027 : analyse de documents (15 points) et développement construit (25 points, dont 7 pour un croquis, un schéma ou une frise).", "Tu organises ton texte : introduction, parties, connecteurs, exemples datés et localisés.", "L'orthographe et la syntaxe sont aussi évaluées."], l: [R("Sujet de référence officiel en histoire-géographie-EMC", "dnb-sujet-de-reference-histoire-geographie-emc-serie-generale-n01-129670.pdf"), R("Sujet officiel du brevet 2026 (métropole)", "26genhgemcme1-130758.pdf")] },

  /* ---------- Anglais (attendus de fin de 3e, niveaux A2 à B1) ---------- */
  "Anglais:A1": { a: ["Tu racontes un événement passé avec le prétérit et le present perfect.", "Tu repères les marqueurs de temps (ago, since, for, already, yet)."], l: [L("angAttendus"), L("angLivret")] },
  "Anglais:A2": { a: ["Tu exprimes des projets et des hypothèses (will, going to, if).", "Tu formules des intentions et des souhaits."], l: [L("angAttendus"), L("angLivret")] },
  "Anglais:A3": { a: ["Tu utilises les modaux pour la permission, l'obligation, le conseil et la probabilité (can, must, should, may, might)."], l: [L("angAttendus")] },
  "Anglais:A4": { a: ["En B1, tu utilises la voix passive.", "Tu rapportes les paroles de quelqu'un (discours indirect, questions indirectes)."], l: [L("angAttendus")] },
  "Anglais:A5": { a: ["Tu compares avec les comparatifs et les superlatifs.", "En B1, tu relies tes phrases avec des relatives (who, which, that, where)."], l: [L("angAttendus")] },
  "Anglais:A6": { a: ["Tu présentes un fait culturel du monde anglophone étudié en classe.", "Tu comprends un document sur une ville et tu en repères les informations principales."], l: [L("angCulture"), L("angAttendus")] },
  "Anglais:A7": { a: ["Tu donnes et justifies ton opinion sur un film ou une œuvre (critique simple en B1).", "Tu décris une image ou une scène."], l: [L("angCulture"), L("angAttendus")] },
  "Anglais:A8": { a: ["Tu comprends un document sur les libertés et les droits civiques.", "Tu réagis et nuances ton accord ou ton désaccord."], l: [L("angCulture"), L("angAttendus")] },
  "Anglais:A9": { a: ["Tu présentes un problème du monde (environnement…) et tu proposes des solutions.", "Tu listes avantages et inconvénients avec des connecteurs (because of, whereas)."], l: [L("angCulture"), L("angAttendus")] },
  "Anglais:A10": { a: ["A2 : tu écris un message ou un texte court relié par des connecteurs.", "B1 : tu écris un récit construit, une critique ou un essai simple en justifiant ton opinion."], l: [L("angAttendus"), L("angLivret")] },

  /* ---------- Italien (attendus de fin de 3e, niveaux A2 à B1) ---------- */
  "Italien:I1": { a: ["Tu te présentes et tu parles de tes habitudes au présent, verbes irréguliers compris."], l: [L("itaAttendus"), L("itaLivret")] },
  "Italien:I2": { a: ["Tu accordes articles, adjectifs et prépositions articulées (nel, sulla, dai…)."], l: [L("itaAttendus")] },
  "Italien:I3": { a: ["Tu racontes un événement passé avec le passato prossimo : bon auxiliaire, accord du participe avec essere.", "Tu combines passato prossimo et imperfetto dans un récit."], l: [L("itaAttendus"), L("itaLivret")] },
  "Italien:I4": { a: ["Tu décris le passé avec l'imperfetto et tu parles de tes projets avec le futur.", "En B1, tu formules des hypothèses (conditionnel, subjonctif)."], l: [L("itaAttendus")] },
  "Italien:I5": { a: ["Tu utilises les pronoms compléments et les possessifs pour éviter les répétitions."], l: [L("itaAttendus")] },
  "Italien:I6": { a: ["Tu échanges sur la vie quotidienne : poser et répondre à des questions, réagir simplement.", "Tu dis ce qui te plaît ou non (mi piace / non mi piace)."], l: [L("itaAttendus"), L("itaCulture")] },
  "Italien:I7": { a: ["Tu présentes une ville ou une région d'Italie étudiée en classe."], l: [L("itaCulture"), L("itaAttendus")] },
  "Italien:I8": { a: ["Tu présentes et donnes ton avis sur une œuvre, un film ou une chanson italienne.", "Tu compares avec des comparatifs et des superlatifs."], l: [L("itaCulture"), L("itaAttendus")] },
  "Italien:I9": { a: ["Tu présentes une fête ou une tradition italienne et tu la compares avec la France."], l: [L("itaCulture"), L("itaAttendus")] }
};

/* Le brevet 2027 de Raphaël (note de service du 11 septembre 2026) */
const EPREUVE_2027 = {
  "Français": "3 h, sur 20 (coefficient 2) : texte littéraire avec grammaire, compréhension et interprétation (50 points, 1 h 10), dictée (10 points, 20 min), rédaction au choix entre imagination et réflexion (40 points, 1 h 30).",
  "Mathématiques": "2 h, sur 20 (coefficient 2) : automatismes sans calculatrice (6 points, 20 min), puis raisonnement et résolution de problèmes avec calculatrice (14 points, 1 h 40).",
  "Histoire-géographie-EMC": "2 h. Histoire-géographie sur 40 (coefficient 1,5) : analyse de documents (15 points) et développement construit (25 points, dont 7 pour un croquis, un schéma ou une frise). EMC sur 20 (coefficient 0,5) : situation pratique avec un ou deux documents.",
  "Physique-chimie": "Épreuve de sciences, environ 1 h, sur 20 (coefficient 2) : deux matières sur trois (physique-chimie, SVT, technologie), 10 points chacune. Les deux matières sont annoncées deux mois avant l'examen.",
  "SVT": "Épreuve de sciences, environ 1 h, sur 20 (coefficient 2) : deux matières sur trois (physique-chimie, SVT, technologie), 10 points chacune. Les deux matières sont annoncées deux mois avant l'examen.",
  "Technologie": "Épreuve de sciences, environ 1 h, sur 20 (coefficient 2) : deux matières sur trois (physique-chimie, SVT, technologie), 10 points chacune. Les deux matières sont annoncées deux mois avant l'examen."
};
const NOTE_2027 = "À partir de 2027, les sujets portent sur le programme de 3e, et la maîtrise de la langue (orthographe, syntaxe, vocabulaire, organisation) est notée dans toutes les épreuves.";

/* Sujets officiels (éduscol) — série générale */
const SUJETS_OFFICIELS = {
  "Français": [["Sujets officiels 2026 (métropole)", [R("Grammaire et compréhension", "26genfrqgcme1-130764.pdf"), R("Dictée", "26genfrdme1-130773.pdf"), R("Rédaction", "26genfrrme1-130767.pdf")]],
    ["Autres sujets 2026 pour s'entraîner", [R("Amérique du Nord : grammaire et compréhension", "26genfrqgcan1-130638.pdf"), R("Amérique du Nord : rédaction", "26genfrran1-130629.pdf"), R("Asie : grammaire et compréhension", "26genfrqgcaa1-130656.pdf"), R("Asie : rédaction", "26genfrraa1-130650.pdf")]],
    ["Préparer 2027", [R("Sujet de référence n° 1", "dnb-sujet-de-reference-francais-serie-generale-n01-129664.pdf"), R("Sujet de référence n° 2", "dnb-sujet-de-reference-francais-serie-generale-n02-129667.pdf"), L("echImagination"), L("echReflexion")]]],
  "Mathématiques": [["Sujets officiels 2026", [R("Métropole", "26genmatme1-130752.pdf"), R("Amérique du Nord", "26genmatan1-130626.pdf"), R("Asie", "26genmataa1-131166.pdf"), R("Polynésie française", "26genmatpo1-130728.pdf")]],
    ["Préparer 2027", [R("Sujet de référence n° 1", "dnb-sujet-de-reference-mathematiques-serie-generale-n01-129658.pdf"), R("Sujet de référence n° 2", "dnb-sujet-de-reference-mathematiques-serie-generale-n02-129661.pdf"), R("Activités mentales (automatismes)", "ra16c4mathflashactivitesmentalesnd552030pdf-93042.pdf")]]],
  "Histoire-géographie-EMC": [["Sujets officiels 2026", [R("Métropole", "26genhgemcme1-130758.pdf"), R("Amérique du Nord", "26genhgemcan1-130623.pdf"), R("Asie", "26genhgemcaa1-130644.pdf")]],
    ["Préparer 2027", [R("Sujet de référence", "dnb-sujet-de-reference-histoire-geographie-emc-serie-generale-n01-129670.pdf")]]],
  "Physique-chimie": [["Sujets officiels 2026", [R("Métropole : physique-chimie et SVT", "26genscmeag1-130749.pdf"), R("Amérique du Nord : physique-chimie et SVT", "26genscan1-130617.pdf")]],
    ["Préparer 2027", [R("Sujet de référence en physique-chimie", "dnb-sujet-de-reference-physique-chimie-serie-generale-n01-129673.pdf")]]],
  "SVT": [["Sujets officiels 2026", [R("Métropole : physique-chimie et SVT", "26genscmeag1-130749.pdf"), R("Asie : SVT et technologie", "26genscaa1-130647.pdf"), R("Polynésie : SVT et technologie", "26genscpo1-130725.pdf")]],
    ["Préparer 2027", [R("Présentation des sujets de SVT", "dnb-sujet-de-reference-svt-preambule-129688.pdf"), R("Sujet de référence n° 1", "dnb-sujet-de-reference-svt-serie-generale-n01-129685.pdf"), R("Sujet de référence n° 2", "dnb-sujet-de-reference-svt-serie-generale-n02-129679.pdf"), R("Sujet de référence n° 3", "dnb-sujet-de-reference-svt-serie-generale-n03-129682.pdf")]]],
  "Technologie": [["Sujets officiels 2026", [R("Asie : SVT et technologie", "26genscaa1-130647.pdf"), R("Polynésie : SVT et technologie", "26genscpo1-130725.pdf")]],
    ["Préparer 2027", [R("Sujet de référence en technologie", "dnb-sujet-de-reference-technologie-serie-generale-n01-129676.pdf")]]],
  "Anglais": [["Ce qu'on attend en fin de 3e", [L("angAttendus"), L("angLivret")]]],
  "Italien": [["Ce qu'on attend en fin de 3e", [L("itaAttendus"), L("itaLivret")]]]
};
const PAGE_ANNALES = ["Toutes les annales officielles depuis 2018 (éduscol)", "https://eduscol.education.gouv.fr/5202/preparer-le-diplome-national-du-brevet-dnb-avec-les-sujets-des-annales"];

function carteOfficiel(f) {
  const o = OFFICIEL[f.chapitre]; if (!o) return null;
  return h("div", { class: "card officiel" },
    h("span", { class: "eyebrow" }, "Programme officiel · éduscol"),
    h("h3", null, "Ce qu'on attend de toi en fin de 3e"),
    h("ul", { class: "ul attendus" }, o.a.map(t => h("li", null, rt(t)))),
    o.l.length ? h("div", { class: "off-liens" }, h("b", { style: "font-size:.85rem" }, "Documents officiels"), h("ul", { class: "ul" }, o.l.map(([t, u]) => h("li", null, lienExt(u, t))))) : null,
    h("p", { class: "muted", style: "font-size:.78rem;margin:0" }, "Source : éduscol, ministère de l'Éducation nationale (licence Etalab 2.0)."));
}
function carteSujetsOfficiels(m) {
  const g = SUJETS_OFFICIELS[m];
  const box = h("div", { class: "card officiel" }, h("span", { class: "eyebrow" }, "Brevet 2027 · éduscol"), h("h3", null, "L'épreuve et les sujets officiels"));
  if (EPREUVE_2027[m]) box.append(h("p", null, EPREUVE_2027[m]));
  else if (m === "Anglais" || m === "Italien") box.append(h("p", null, "Pas d'épreuve écrite de langue au brevet : ton niveau est évalué en classe tout au long de l'année. Objectif en fin de 3e : niveau A2, et B1 pour aller plus loin."));
  box.append(h("p", { class: "muted", style: "font-size:.88rem" }, NOTE_2027));
  (g || []).forEach(([titre, liens]) => box.append(h("b", { style: "font-size:.9rem" }, titre), h("ul", { class: "ul" }, liens.map(([t, u]) => h("li", null, lienExt(u, t))))));
  if (EPREUVE_2027[m]) box.append(h("p", { style: "font-size:.88rem;margin:0" }, lienExt(PAGE_ANNALES[1], PAGE_ANNALES[0])));
  return box;
}


/* =====================================================================
   Module « Prépa ingénieur » (22/12/2026, demandé par David)
   1 h par semaine en plus du collège, sur le modèle des classes prépas :
   - semaine « DS » : un devoir surveillé d'1 h (maths, physique, techno) ;
   - semaine « khôlle » : 15 min de méthode, 30 min de défi, 15 min d'oral avec le parent.
   Contenus dans docs coll « revisions », type « prepa », champ genre :
   methode | ds | defi | kholle. Suivi dans progres/<eleve>_prepa.
   Aucune IA dans l'application.
   ===================================================================== */
const PREPA_REF = "2026-12-28"; // lundi de référence : semaine DS (la semaine du 21/12 est une semaine khôlle)
const PREPA_DEBUT = "2026-12-21"; // première semaine du module
const PREPA_GENRES = { methode: "Méthode", ds: "Devoir surveillé", defi: "Défi", kholle: "Khôlle" };
const DOMAINES = { maths: "Maths", physique: "Physique", inge: "Sciences de l'ingénieur", info: "Informatique", logique: "Logique" };

function prepaDocs(genre) {
  return S.revs.filter(r => r.eleveId === sid() && r.type === "prepa" && (!genre || r.genre === genre))
    .sort((a, b) => (Number(a.ordre) || 99) - (Number(b.ordre) || 99) || String(a.titre).localeCompare(String(b.titre)));
}
function prepaEtat() { const p = lireProgresLocal("prepa") || {}; return { semaines: {}, ds: {}, defis: {}, kholles: {}, methodes: {}, ...p }; }
async function prepaMaj(fn) { const p = JSON.parse(JSON.stringify(prepaEtat())); fn(p); await saveProgres("prepa", p); render(); }
function semaineType(lundi) { const n = Math.round((deIso(lundi) - deIso(PREPA_REF)) / 604800000); return Math.abs(n) % 2 === 0 ? "ds" : "kholle"; }
function prochain(genre, faits) { const l = prepaDocs(genre); return l.find(d => !faits[d.id]) || l[0] || null; }

function tachesSemaine(lundi, et) {
  const sem = et.semaines[lundi] || {};
  if (semaineType(lundi) === "ds") {
    const d = sem.ds ? prepaDocs("ds").find(x => x.id === sem.ds) : prochain("ds", et.ds);
    return [{ k: "ds", min: 60, doc: d, fait: !!sem.ds }];
  }
  return [
    { k: "methode", min: 15, doc: sem.methode ? prepaDocs("methode").find(x => x.id === sem.methode) : prochain("methode", et.methodes), fait: !!sem.methode },
    { k: "defi", min: 30, doc: sem.defi ? prepaDocs("defi").find(x => x.id === sem.defi) : prochain("defi", et.defis), fait: !!sem.defi },
    { k: "kholle", min: 15, doc: sem.kholle ? prepaDocs("kholle").find(x => x.id === sem.kholle) : prochain("kholle", et.kholles), fait: !!sem.kholle }
  ];
}
function semaineComplete(lundi, et) { return tachesSemaine(lundi, et).every(t => t.fait); }
function serieSemaines(et) {
  let lundi = lundiDe(aujourdhui()), n = 0;
  if (!semaineComplete(lundi, et)) lundi = plusJ(lundi, -7);
  while (lundi >= PREPA_DEBUT && semaineComplete(lundi, et)) { n++; lundi = plusJ(lundi, -7); }
  return n;
}
async function marquerFait(genre, doc, extra) {
  const lundi = lundiDe(aujourdhui());
  await prepaMaj(p => {
    p.semaines[lundi] = { ...(p.semaines[lundi] || {}), [genre]: doc.id };
    const cle = { methode: "methodes", ds: "ds", defi: "defis", kholle: "kholles" }[genre];
    p[cle][doc.id] = { ...(p[cle][doc.id] || {}), ...extra, date: new Date().toISOString() };
  });
}

function viewPrepa() {
  const et = prepaEtat(), lundi = lundiDe(aujourdhui()), type = semaineType(lundi);
  if (S.param) { const [g, id] = String(S.param).split(":"); const d = prepaDocs().find(x => x.id === id); if (d) return detailPrepa(g, d, et); }
  const out = [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "1 heure par semaine · sur le modèle des classes prépas"), h("h2", null, "Prépa ingénieur"))),
    h("p", { class: "muted" }, "Une semaine sur deux, un devoir surveillé d'1 h. L'autre semaine : une méthode (15 min), un défi (30 min) et une khôlle, un oral de 15 min avec ton parent. La régularité compte plus que la quantité."))];
  const taches = tachesSemaine(lundi, et), serie = serieSemaines(et);
  const hist = []; for (let i = 7; i >= 0; i--) { const l = plusJ(lundi, -7 * i); if (l < PREPA_DEBUT) continue; hist.push(h("span", { class: "pp-pt " + (semaineComplete(l, et) ? "ok" : i === 0 ? "cur" : "ko"), title: "Semaine du " + jourCourt(l) })); }
  out.push(h("div", { class: "grid g2" },
    h("div", { class: "card" }, h("span", { class: "eyebrow" }, `Semaine du ${jourCourt(lundi)} · ${type === "ds" ? "semaine DS" : "semaine khôlle"}`), h("h3", null, "Cette semaine"),
      h("div", { class: "pp-taches" }, taches.map(t => h("button", { class: "pp-tache" + (t.fait ? " fait" : ""), type: "button", disabled: !t.doc, onclick: () => t.doc && go("prepa", t.k + ":" + t.doc.id) },
        h("span", { class: "pp-ic" }, t.fait ? "✓" : t.min + "′"), h("span", null, h("b", null, PREPA_GENRES[t.k]), h("br"), h("small", null, t.doc ? t.doc.titre : "Bientôt disponible")))))),
    h("div", { class: "card stat" }, h("span", { class: "eyebrow" }, "Régularité"), h("span", { class: "big" }, serie, h("small", null, serie > 1 ? " semaines d'affilée" : " semaine complète")),
      h("div", { class: "pp-hist" }, hist), h("p", { class: "muted", style: "font-size:.85rem;margin:0" }, "Un point vert par semaine où tout est fait. En prépa, c'est la régularité qui fait la différence, comme l'entraînement pour un sportif."))));
  const sect = (g, titre, intro, carte) => { const l = prepaDocs(g); if (!l.length) return; out.push(h("section", null, h("h2", null, titre), intro ? h("p", { class: "muted" }, intro) : null, h("div", { class: "grid g2" }, l.map(carte)))); };
  const etatDe = (g, d) => ({ methode: et.methodes, ds: et.ds, defi: et.defis, kholle: et.kholles })[g][d.id];
  const carte = g => d => { const e = etatDe(g, d); return h("button", { class: "card pp-carte", type: "button", onclick: () => go("prepa", g + ":" + d.id) },
    h("span", { class: "eyebrow" }, [d.domaine ? DOMAINES[d.domaine] || d.domaine : PREPA_GENRES[g], d.niveau ? "★".repeat(d.niveau) : null, d.duree].filter(Boolean).join(" · ")),
    h("b", null, d.titre), d.resume ? h("span", { class: "muted", style: "font-size:.88rem" }, d.resume) : null,
    e ? h("span", { class: "chip c3" }, g === "ds" && e.total ? `${fmt(e.score)} / ${e.total}` : g === "kholle" && e.note != null ? `${fmt(e.note)} / 20` : g === "defi" ? ({ seul: "Réussi seul", indices: "Réussi avec indices", non: "À retenter" })[e.statut] || "Fait" : "Fait") : null); };
  sect("methode", "Méthodes de travail", "Les habitudes des élèves de prépa, une par semaine khôlle.", carte("methode"));
  sect("ds", "Devoirs surveillés", "1 h, sans aide, puis correction avec le barème.", carte("ds"));
  sect("defi", "Défis d'approfondissement", "Au-delà du programme : cherche d'abord seul, puis utilise les indices un par un.", carte("defi"));
  sect("kholle", "Khôlles", S.role === "parent" ? "Vous menez l'oral : la question et la grille de notation sont dans chaque khôlle." : "Le thème est annoncé : prépare-le, ton parent te posera les questions.", carte("kholle"));
  return out;
}

function retourPrepa() { return h("button", { class: "link", type: "button", onclick: () => go("prepa") }, "← Prépa ingénieur"); }
function blocTexte(titre, t, cls) { return t ? h("div", { class: "blk " + (cls || "") }, titre ? h("span", { class: "eyebrow" }, titre) : null, String(t).split("\n").map(l => h("p", null, rt(l)))) : null; }

function detailPrepa(g, d, et) {
  const c = d.contenu || {};
  const head = h("section", null, retourPrepa(), h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, [PREPA_GENRES[g], d.domaine ? DOMAINES[d.domaine] : null, d.niveau ? "★".repeat(d.niveau) : null, d.duree].filter(Boolean).join(" · ")), h("h2", null, d.titre))));
  if (g === "methode") return [head, h("div", { class: "card" },
    blocTexte("Pourquoi", c.pourquoi, "doc"),
    (c.etapes || []).length ? h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "La méthode"), h("ol", { class: "ul" }, c.etapes.map(s => h("li", null, rt(s))))) : null,
    blocTexte("Exemple", c.exemple), blocTexte("Le piège", c.piege, "warn"),
    c.action ? h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "Ton action cette semaine"), h("p", null, rt(c.action))) : null,
    h("div", null, et.methodes[d.id] ? h("span", { class: "chip c3" }, "Lue le " + dateFr(et.methodes[d.id].date)) : h("button", { class: "btn primary", type: "button", onclick: () => marquerFait("methode", d, {}) }, "Je l'ai lue, je l'applique cette semaine")))];
  if (g === "defi") return [head, detailDefi(d, et.defis[d.id])];
  if (g === "ds") return [head, detailDS(d, et.ds[d.id])];
  if (g === "kholle") return [head, detailKholle(d, et.kholles[d.id])];
  return [head];
}

function detailDefi(d, e) {
  const c = d.contenu || {}, box = h("div", { class: "card" });
  box.append(blocTexte(null, c.enonce, "hook"));
  if (c.visuel) box.append(renderVisuel(c.visuel));
  const zone = h("div", { style: "display:flex;flex-direction:column;gap:10px" }); let n = 0;
  const ind = c.indices || [];
  const bIndice = h("button", { class: "btn small", type: "button", onclick: () => { if (n < ind.length) { zone.append(h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, `Indice ${n + 1}`), h("p", null, rt(ind[n])))); n++; if (n >= ind.length) bIndice.disabled = true; } } }, "Un indice");
  const sol = h("div", { hidden: true }, blocTexte("Solution", c.solution, "ret"), blocTexte("Pour aller plus loin", c.plusLoin),
    h("p", { class: "muted" }, "Sois honnête : comment ça s'est passé ?"),
    h("div", { class: "form-row" }, [["seul", "Réussi seul"], ["indices", "Réussi avec indices"], ["non", "Pas réussi"]].map(([k, l]) => h("button", { class: "btn small" + (k === "seul" ? " primary" : ""), type: "button", onclick: () => marquerFait("defi", d, { statut: k, indices: n }) }, l))));
  box.append(h("p", { class: "muted", style: "font-size:.88rem" }, "Cherche au moins 10 minutes au brouillon avant de prendre un indice. Écris toutes tes pistes, même fausses : en prépa, on note aussi la démarche."),
    h("div", { class: "form-row" }, ind.length ? bIndice : null, h("button", { class: "btn small", type: "button", onclick: () => { sol.hidden = false; } }, "Voir la solution")), zone, sol);
  if (e) box.append(h("span", { class: "chip c3" }, ({ seul: "Réussi seul", indices: "Réussi avec indices", non: "À retenter" })[e.statut] || "Fait"));
  return box;
}

let _chrono = null;
function detailDS(d, e) {
  const c = d.contenu || {}, out = h("div", { style: "display:flex;flex-direction:column;gap:14px" });
  const total = (c.exercices || []).reduce((s, x) => s + (x.questions || []).reduce((t, q) => t + Number(q.pts || 0), 0), 0) + Number(c.ptsRedaction || 0);
  const aff = h("b", { class: "pp-chrono" }, "60:00");
  const tick = () => { const fin = Number(sessionStorage.getItem("ds_fin_" + d.id) || 0); if (!fin) return; const r = Math.max(0, fin - Date.now()); aff.textContent = String(Math.floor(r / 60000)).padStart(2, "0") + ":" + String(Math.floor(r % 60000 / 1000)).padStart(2, "0"); if (r === 0) { aff.textContent = "Temps écoulé : pose ton stylo"; } };
  clearInterval(_chrono); _chrono = setInterval(() => { if (!document.body.contains(aff)) { clearInterval(_chrono); return; } tick(); }, 1000); tick();
  out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, `${c.duree || "1 h"} · ${total} points · sans calculatrice sauf mention`),
    blocTexte("Consignes", c.consignes || "Travaille sur une copie, au propre. Justifie chaque réponse : un résultat sans explication ne rapporte pas de point.", "doc"),
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: () => { sessionStorage.setItem("ds_fin_" + d.id, String(Date.now() + 60 * 60000)); tick(); } }, "Lancer le chrono (1 h)"), aff)));
  (c.exercices || []).forEach((x, i) => out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, `Exercice ${i + 1} · ${(x.questions || []).reduce((t, q) => t + Number(q.pts || 0), 0)} points${x.domaine ? " · " + (DOMAINES[x.domaine] || x.domaine) : ""}`), h("h3", null, x.titre),
    blocTexte(null, x.enonce), x.visuel ? renderVisuel(x.visuel) : null,
    h("ol", { class: "ul" }, (x.questions || []).map(q => h("li", null, rt(q.q), h("small", { class: "muted" }, ` (${q.pts} pt${q.pts > 1 ? "s" : ""})`)))))));
  const coche = new Set(e?.coches || []), score = h("b");
  const items = []; (c.exercices || []).forEach((x, i) => (x.questions || []).forEach((q, j) => items.push({ k: i + "." + j, pts: Number(q.pts || 0), lib: `Ex. ${i + 1}, question ${j + 1}`, corr: q.corrige })));
  if (c.ptsRedaction) items.push({ k: "red", pts: Number(c.ptsRedaction), lib: "Rédaction et présentation", corr: c.critereRedaction || "Phrases complètes, unités, conclusions encadrées, copie propre." });
  const maj = () => score.textContent = `${items.reduce((s, it) => s + (coche.has(it.k) ? it.pts : 0), 0)} / ${total}`;
  const corr = h("div", { class: "card", hidden: !e }, h("h3", null, "Corrigé et barème"), h("p", { class: "muted" }, "Coche une question seulement si ta réponse est juste **et** justifiée."),
    items.map(it => h("div", { class: "blk" }, h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(it.k), onchange: ev => { ev.target.checked ? coche.add(it.k) : coche.delete(it.k); maj(); } }), h("span", null, h("b", null, it.lib), ` (${it.pts} pt${it.pts > 1 ? "s" : ""})`)), it.corr ? String(it.corr).split("\n").map(l => h("p", null, rt(l))) : null)),
    h("div", { class: "form-row" }, h("span", null, "Ta note : ", score), h("button", { class: "btn primary", type: "button", onclick: () => marquerFait("ds", d, { coches: [...coche], score: items.reduce((s, it) => s + (coche.has(it.k) ? it.pts : 0), 0), total }) }, "Enregistrer ma note")));
  maj();
  out.append(h("div", null, h("button", { class: "btn", type: "button", onclick: () => { corr.hidden = false; corr.scrollIntoView({ behavior: "smooth" }); } }, "J'ai fini : voir le corrigé")), corr);
  return out;
}

function detailKholle(d, e) {
  const c = d.contenu || {}, out = h("div", { style: "display:flex;flex-direction:column;gap:14px" });
  out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ce que tu dois préparer"), h("p", { class: "hook" }, rt(c.theme || d.titre)),
    (c.aReviser || []).length ? h("ul", { class: "ul" }, c.aReviser.map(t => h("li", null, rt(t)))) : null,
    h("p", { class: "muted", style: "font-size:.88rem" }, "Le jour de la khôlle : 15 minutes debout au tableau ou face à ton parent. Tu expliques à voix haute, tu écris au tableau ou sur une feuille, tu peux te tromper et te corriger. On note la clarté autant que le résultat.")));
  if (S.role !== "parent") { if (e) out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Ta khôlle"), h("p", null, `Note : ${fmt(e.note)} / 20`), e.commentaire ? h("p", null, rt(e.commentaire)) : null)); return out; }
  const grille = c.grille || [], coche = new Set(e?.coches || []), note = h("b"), com = h("textarea", { rows: 3, placeholder: "Un conseil pour la prochaine fois", "aria-label": "Commentaire" }); com.value = e?.commentaire || "";
  const tot = grille.reduce((s, g) => s + Number(g[1] || 0), 0) || 20;
  const calc = () => grille.reduce((s, g, k) => s + (coche.has(k) ? Number(g[1] || 0) : 0), 0) * 20 / tot;
  const maj = () => note.textContent = fmt(calc()) + " / 20";
  out.append(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Pour vous, parent · déroulé"),
    blocTexte("1. Question de cours (5 min)", c.questionCours, "doc"), blocTexte("Réponse attendue", c.reponseCours, "ret"),
    blocTexte("2. Exercice au tableau (10 min)", c.exercice, "doc"), blocTexte("Corrigé", c.corrigeExercice, "ret"),
    (c.relances || []).length ? h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Questions de relance s'il bloque"), h("ul", { class: "ul" }, c.relances.map(t => h("li", null, rt(t))))) : null,
    h("p", { class: "muted", style: "font-size:.88rem" }, "Conseil : laissez-le chercher en silence 1 à 2 minutes avant de relancer. Ne donnez pas la réponse : posez une question qui l'aide à avancer.")));
  out.append(h("div", { class: "card" }, h("h3", null, "Grille de notation"),
    grille.map((g, k) => h("label", { class: "crit" }, h("input", { type: "checkbox", checked: coche.has(k), onchange: ev => { ev.target.checked ? coche.add(k) : coche.delete(k); maj(); } }), h("span", null, rt(g[0])), h("span", { class: "num muted" }, g[1] + " pt" + (g[1] > 1 ? "s" : "")))),
    h("label", null, "Commentaire", com),
    h("div", { class: "form-row" }, h("span", null, "Note : ", note), h("button", { class: "btn primary", type: "button", onclick: () => marquerFait("kholle", d, { coches: [...coche], note: Math.round(calc() * 2) / 2, commentaire: com.value.trim() }) }, "Enregistrer la khôlle"))));
  maj();
  return out;
}

/* Cartes du Planning (22/12/2026) : semaine DS = DS d'1 h le dimanche ;
   semaine khôlle = méthode le lundi, défi le mercredi, khôlle avec le parent le dimanche. */
function cartesPrepaSemaine(lundi) {
  if (lundi < lundiDe(PREPA_DEBUT)) return [];
  const et = prepaEtat(), type = semaineType(lundi), out = [];
  const jour = { ds: 6, methode: 0, defi: 2, kholle: 6 }, noms = { ds: "Devoir surveillé (1 h, chrono)", methode: "Méthode", defi: "Défi d'approfondissement", kholle: "Khôlle orale avec ton parent" };
  tachesSemaine(lundi, et).forEach(t => {
    if (!t.doc) return;
    out.push({ id: `prepa_${lundi}_${t.k}`, date: plusJ(lundi, jour[t.k]), type: "prepa", genre: t.k, doc: t.doc.id, titre: "Prépa · " + noms[t.k], sous: t.doc.titre + (type === "ds" ? " · semaine DS" : " · semaine khôlle"), duree: t.min, auto: () => !!(prepaEtat().semaines[lundi] || {})[t.k] });
  });
  return out;
}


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
  if (typeof cartesNumerique === "function") out.push(...cartesNumerique());
  (etatCulture().lectures || []).forEach(l => (l.cartes || []).forEach((c, i) => { if (c.q && c.r) out.push({ id: "le:" + l.id + ":" + i, q: c.q, r: c.r, mat: l.matiere || "Lectures", src: l.titre, art: "le:" + l.id }); }));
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
  out.push(carteLectures(et));
  const mats = [...new Set(arts.map(a => a.matiere))];
  mats.forEach(m => out.push(h("section", null, h("h2", null, m), h("div", { class: "grid g2" }, arts.filter(a => a.matiere === m).map(a => h("button", { class: "card pp-carte", type: "button", onclick: () => go("culture", a.id) },
    h("span", { class: "eyebrow" }, [a.chapitre ? (a.chapitre.slice(a.chapitre.lastIndexOf(":") + 1) + " · ") : "", a.theme || ""].join("")), h("b", null, a.titre), a.resume ? h("span", { class: "muted", style: "font-size:.88rem" }, a.resume) : null,
    et.prod[a.id] ? h("span", { class: "chip c3" }, "Lu et rédigé") : et.lus[a.id] ? h("span", { class: "chip c2" }, "Lu") : null))))));
  if (!arts.length) out.push(h("p", { class: "muted" }, "Les premiers articles arrivent bientôt."));
  return out;
}
function detailCulture(a, et) {
  const c = a.contenu || {}, out = [];
  // chapitre = « Matière:ID » ; la matière peut différer de celle de l'article (ex. Histoire des arts → H1)
  const chM = a.chapitre ? a.chapitre.slice(0, a.chapitre.lastIndexOf(":")) : null, chId = a.chapitre ? a.chapitre.slice(a.chapitre.lastIndexOf(":") + 1) : null;
  const ch = chM && typeof CHAPITRES !== "undefined" ? (CHAPITRES[chM] || []).find(([id]) => id === chId) : null;
  out.push(h("section", null, h("button", { class: "link", type: "button", onclick: () => go("culture") }, "← Culture"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, [a.matiere, ch ? `${chM === a.matiere ? "" : chM + " "}${ch[0]} · ${ch[1]}` : null].filter(Boolean).join(" · ")), h("h2", null, a.titre)))));
  const art = h("div", { class: "card culture-art" });
  if (c.accroche) art.append(h("p", { class: "hook" }, rt(c.accroche)));
  (c.sections || []).forEach(s => art.append(h("h3", null, s.titre), ...String(s.texte || "").split("\n").map(l => h("p", null, rt(l)))));
  if ((c.saviezVous || []).length) art.append(h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Le savais-tu ?"), h("ul", { class: "ul" }, c.saviezVous.map(t => h("li", null, rt(t))))));
  if (c.lienCours) art.append(h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "Le lien avec ton cours"), h("p", null, rt(c.lienCours)), ch ? h("button", { class: "link", type: "button", onclick: () => { S.matiere = chM; S.revMode = "prog"; go("reviser", a.chapitre); } }, "Ouvrir la fiche du chapitre") : null));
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

/* « Mes lectures » (22/12/2026) : Raphaël note un article lu dans son magazine
   de sciences (Epsiloon) ou ailleurs : résumé en 5 lignes + 2 cartes qu'il écrit
   lui-même, qui rejoignent ses cartes du jour. Stocké dans progres culture.lectures. */
function carteLectures(et) {
  const lect = (et.lectures || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Mes lectures · Epsiloon et autres"), h("h3", null, "J'ai lu un article"),
    h("p", { class: "muted", style: "font-size:.88rem" }, "Après un article de ton magazine de sciences : résume-le en quelques lignes, relie-le à un chapitre, et écris 2 questions avec leurs réponses. Elles reviendront dans tes cartes du jour. Fabriquer ses propres questions est une des meilleures façons de retenir."));
  const f = h("div", { class: "lect-form", hidden: true });
  const titre = h("input", { type: "text", placeholder: "Titre de l'article", "aria-label": "Titre de l'article" });
  const source = h("input", { type: "text", placeholder: "Source (ex. Epsiloon n° …)", "aria-label": "Source" }); source.value = "Epsiloon";
  const mats = typeof CHAPITRES !== "undefined" ? Object.keys(CHAPITRES) : [];
  const mat = h("select", { "aria-label": "Matière" }, h("option", { value: "" }, "Matière la plus proche"), mats.map(m => h("option", { value: m }, m)));
  const res = h("textarea", { rows: 5, placeholder: "Résumé : de quoi parle l'article ? Qu'as-tu appris de surprenant ? (au moins 30 mots)", "aria-label": "Résumé" });
  const qs = [0, 1].map(i => [h("input", { type: "text", placeholder: `Question ${i + 1}`, "aria-label": `Question ${i + 1}` }), h("input", { type: "text", placeholder: `Réponse ${i + 1}`, "aria-label": `Réponse ${i + 1}` })]);
  const msg = h("span", { class: "muted save" });
  f.append(titre, source, mat, res, ...qs.flat(), h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    if (!titre.value.trim()) { msg.textContent = "Indique le titre."; return; }
    if (res.value.trim().split(/\s+/).length < 30) { msg.textContent = "Résumé : au moins 30 mots."; return; }
    if (qs.some(([q, r]) => !q.value.trim() || !r.value.trim())) { msg.textContent = "Écris 2 questions avec leurs réponses."; return; }
    const p = etatCulture(); p.lectures = p.lectures || [];
    p.lectures.push({ id: Date.now().toString(36), date: new Date().toISOString(), titre: titre.value.trim(), source: source.value.trim(), matiere: mat.value || "Lectures", resume: res.value.trim(), cartes: qs.map(([q, r]) => ({ q: q.value.trim(), r: r.value.trim() })) });
    msg.textContent = (await saveProgres("culture", p)) ? "Enregistré : tes 2 cartes rejoignent tes révisions." : "Gardé sur cet appareil.";
    setTimeout(render, 900);
  } }, "Enregistrer ma lecture"), msg));
  box.append(h("button", { class: "btn small", type: "button", onclick: e => { f.hidden = !f.hidden; e.target.textContent = f.hidden ? "Ajouter une lecture" : "Fermer"; } }, "Ajouter une lecture"), f);
  if (lect.length) box.append(h("p", { class: "muted", style: "font-size:.85rem;margin-top:10px" }, `${lect.length} lecture${lect.length > 1 ? "s" : ""} notée${lect.length > 1 ? "s" : ""}`),
    h("ul", { class: "ul" }, lect.slice(0, S.role === "parent" ? 20 : 5).map(l => h("li", null, h("b", null, l.titre), ` · ${l.source || ""} · ${dateFr(l.date)}`, S.role === "parent" ? h("p", { class: "muted", style: "font-size:.85rem" }, l.resume) : null))));
  return box;
}


/* =====================================================================
   Module « Numérique » (22/12/2026, demandé par David)
   1. Préparation de la certification Pix de 3e (16 compétences du CRCN,
      5 domaines). Le parent recopie les niveaux affichés sur le profil Pix
      de Raphaël ; l'application estime le score et propose la compétence
      de la semaine. Chaque compétence : fiche, mission pratique, quiz, cartes.
   2. « Travailler avec l'IA » : comprendre, quand, comment et pour quel gain,
      sans jamais utiliser d'IA dans l'application (exercices sur des
      exemples écrits à l'avance).
   Contenus : docs coll « revisions », type « numerique », genre pix|ia.
   Suivi : progres <eleve>_numerique {niveaux, majNiveaux, quiz, missions, prod}.
   ===================================================================== */
const PIX_DOMAINES = [
  ["1", "Information et données", [["1.1", "Mener une recherche et une veille d'information"], ["1.2", "Gérer des données"], ["1.3", "Traiter des données"]]],
  ["2", "Communication et collaboration", [["2.1", "Interagir"], ["2.2", "Partager et publier"], ["2.3", "Collaborer"], ["2.4", "S'insérer dans le monde numérique"]]],
  ["3", "Création de contenu", [["3.1", "Développer des documents textuels"], ["3.2", "Développer des documents multimédia"], ["3.3", "Adapter les documents à leur finalité"], ["3.4", "Programmer"]]],
  ["4", "Protection et sécurité", [["4.1", "Sécuriser l'environnement numérique"], ["4.2", "Protéger les données personnelles et la vie privée"], ["4.3", "Protéger la santé, le bien-être et l'environnement"]]],
  ["5", "Environnement numérique", [["5.1", "Résoudre des problèmes techniques"], ["5.2", "Construire un environnement numérique"]]]
];
const PIX_CODES = PIX_DOMAINES.flatMap(d => d[2].map(c => c[0]));
const PIX_PALIERS = [[0, "Pré-novice"], [64, "Novice 1"], [128, "Novice 2"], [256, "Indépendant 1"], [384, "Indépendant 2"], [512, "Avancé 1"], [640, "Avancé 2"], [768, "Expert 1"]];
const PIX_ATTENDU = 256, PIX_OBJECTIF = 512; // attendu en 3e (BO n° 6 du 5/02/2026) ; objectif « très bon niveau »
const PIX_LIEN = "https://app.pix.fr";

function etatNum() { const p = lireProgresLocal("numerique") || {}; return { niveaux: {}, quiz: {}, missions: {}, prod: {}, interros: [], ...p }; }
async function majNum(fn) { const p = JSON.parse(JSON.stringify(etatNum())); fn(p); return saveProgres("numerique", p); }
function docsNum(genre) {
  return S.revs.filter(r => r.eleveId === sid() && r.type === "numerique" && (!genre || r.genre === genre))
    .sort((a, b) => (Number(a.ordre) || 99) - (Number(b.ordre) || 99));
}
function scorePix(niv) { return Math.min(1024, PIX_CODES.reduce((s, c) => s + 8 * (Number(niv[c]) || 0), 0)); }
function palierPix(score) { let l = PIX_PALIERS[0][1]; PIX_PALIERS.forEach(([s, n]) => { if (score >= s) l = n; }); return l; }
function competenceSemaine(et) {
  // la plus faible, en évitant celles dont le quiz est déjà réussi à 80 % ou plus
  const docs = docsNum("pix"), ok = id => { const q = et.quiz[id]; return q && q.score / q.total >= .8; };
  const cand = docs.filter(d => !ok(d.id));
  return (cand.length ? cand : docs).sort((a, b) => (Number(et.niveaux[a.code]) || 0) - (Number(et.niveaux[b.code]) || 0) || (Number(a.ordre) || 0) - (Number(b.ordre) || 0))[0];
}
function barre(v, max, cls) { return h("div", { class: "nm-barre " + (cls || "") }, h("i", { style: `width:${Math.max(2, Math.min(100, 100 * v / max))}%` })); }

function viewNumerique() {
  const et = etatNum();
  if (S.param) { const d = docsNum().find(x => x.id === S.param); if (d) return detailNum(d, et); if (S.param === "niveaux") return saisieNiveaux(et); if (S.param === "memo") return viewMemoPix(); if (S.param === "interro") return viewInterroPix(); }
  const out = [h("section", null, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Certification Pix · intelligence artificielle"), h("h2", null, "Numérique"))),
    h("p", { class: "muted" }, "Un programme de 12 semaines jusqu'à la certification : 2 compétences par semaine (20 minutes chacune) et une leçon sur l'IA, déjà placées dans ton Planning. Le numérique, c'est un outil d'ingénieur : autant le maîtriser vraiment."))];
  // Carte certification
  const score = scorePix(et.niveaux), renseigne = Object.keys(et.niveaux).length > 0;
  out.push(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Certification Pix de 3e · entre mars et juin 2027"),
    h("h3", null, renseigne ? `Score estimé : ${score} pix · ${palierPix(score)}` : "Niveaux pas encore renseignés"),
    barre(score, 1024), h("div", { class: "nm-reperes" }, h("span", null, `Attendu en 3e : ${PIX_ATTENDU} pix (Indépendant 1)`), h("span", null, `Objectif de Raphaël : ${PIX_OBJECTIF} pix (Avancé 1)`)),
    h("p", { class: "muted", style: "font-size:.85rem" }, renseigne ? `Niveaux recopiés depuis le profil Pix le ${dateFr(et.majNiveaux)}. Estimation : 8 pix par niveau et par compétence.` : "Ouvrez le profil Pix de Raphaël (via l'ENT du collège) et recopiez le niveau de chaque compétence."),
    h("div", { class: "form-row" }, S.role === "parent" ? h("button", { class: "btn small primary", type: "button", onclick: () => go("numerique", "niveaux") }, "Mettre à jour les niveaux") : null,
      h("a", { class: "btn small", href: PIX_LIEN, target: "_blank", rel: "noopener" }, "Ouvrir Pix"))));
  out.push(carteProgrammePix(et));
  const sem = competenceSemaine(et);
  if (sem) out.push(h("button", { class: "card pp-carte nm-semaine", type: "button", onclick: () => go("numerique", sem.id) }, h("span", { class: "eyebrow" }, "En plus, si tu as du temps : ta compétence la plus fragile"), h("b", null, `${sem.code} · ${sem.titre}`), h("span", { class: "muted", style: "font-size:.88rem" }, "Lis la fiche, fais la mission sur ordinateur, réussis le quiz, puis travaille cette compétence sur Pix.")));
  // Compétences par domaine
  const pix = docsNum("pix");
  PIX_DOMAINES.forEach(([n, nom, comps]) => out.push(h("section", null, h("h2", null, `${n}. ${nom}`), h("div", { class: "grid g2" }, comps.map(([code, titre]) => {
    const d = pix.find(x => x.code === code), q = d && et.quiz[d.id], niv = Number(et.niveaux[code]) || 0;
    return h("button", { class: "card pp-carte", type: "button", disabled: !d, onclick: () => d && go("numerique", d.id) }, h("span", { class: "eyebrow" }, `${code} · niveau ${niv} / 8`), h("b", null, titre), barre(niv, 8, niv >= 4 ? "ok" : ""),
      q ? h("span", { class: "chip " + (q.score / q.total >= .8 ? "c3" : "c1") }, `Quiz : ${q.score} / ${q.total}`) : d ? null : h("span", { class: "muted", style: "font-size:.82rem" }, "Fiche à venir"));
  })))));
  // Cours IA
  const ia = docsNum("ia");
  if (ia.length) out.push(h("section", null, h("h2", null, "Travailler avec l'IA"),
    h("p", { class: "muted" }, "Comprendre comment marchent les IA génératives, quand elles font gagner du temps, quand elles font perdre des apprentissages, et comment s'en servir proprement. Les exercices se font sur des exemples préparés : on n'utilise pas d'IA ici."),
    h("div", { class: "grid g2" }, ia.map(d => { const q = et.quiz[d.id]; return h("button", { class: "card pp-carte", type: "button", onclick: () => go("numerique", d.id) }, h("span", { class: "eyebrow" }, `Leçon ${d.ordre}${d.duree ? " · " + d.duree : ""}`), h("b", null, d.titre), d.resume ? h("span", { class: "muted", style: "font-size:.88rem" }, d.resume) : null, q ? h("span", { class: "chip " + (q.score / q.total >= .8 ? "c3" : "c1") }, `Exercices : ${q.score} / ${q.total}`) : null); }))));
  return out;
}

function saisieNiveaux(et) {
  const champs = {};
  const out = [h("section", null, h("button", { class: "link", type: "button", onclick: () => go("numerique") }, "← Numérique"), h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Espace parent"), h("h2", null, "Niveaux Pix de Raphaël"))),
    h("p", { class: "muted" }, "Sur Pix, onglet « Compétences » : chaque compétence affiche un niveau de 0 à 8. Recopiez-les ici."))];
  const card = h("div", { class: "card" });
  PIX_DOMAINES.forEach(([n, nom, comps]) => { card.append(h("h3", null, `${n}. ${nom}`)); comps.forEach(([code, titre]) => {
    const s = h("select", { "aria-label": titre }, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(v => h("option", { value: v }, String(v)))); s.value = String(Number(et.niveaux[code]) || 0); champs[code] = s;
    card.append(h("label", { class: "nm-ligne" }, h("span", null, `${code} · ${titre}`), s)); }); });
  const msg = h("span", { class: "muted save" });
  card.append(h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    const ok = await majNum(p => { PIX_CODES.forEach(c => p.niveaux[c] = Number(champs[c].value)); p.majNiveaux = new Date().toISOString(); });
    msg.textContent = ok ? "Enregistré." : "Gardé sur cet appareil."; setTimeout(() => go("numerique"), 600);
  } }, "Enregistrer"), msg));
  out.push(card);
  return out;
}

function detailNum(d, et) {
  const c = d.contenu || {}, out = [];
  out.push(h("section", null, h("button", { class: "link", type: "button", onclick: () => go("numerique") }, "← Numérique"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, d.genre === "pix" ? `Compétence Pix ${d.code} · ${d.domaine || ""}` : `Travailler avec l'IA · leçon ${d.ordre}`), h("h2", null, d.titre)))));
  const art = h("div", { class: "card culture-art" });
  if (d.genre === "pix") art.append(h("p", { class: "muted", style: "font-size:.88rem" }, `Ton niveau actuel : ${Number(et.niveaux[d.code]) || 0} / 8 · visé : ${c.niveauVise || 4} / 8`));
  if (c.accroche) art.append(h("p", { class: "hook" }, rt(c.accroche)));
  (c.sections || []).forEach(s => art.append(h("h3", null, s.titre), ...String(s.texte || "").split("\n").map(l => h("p", null, rt(l)))));
  if ((c.points || []).length) art.append(h("div", { class: "blk ret" }, h("span", { class: "eyebrow" }, "À savoir faire"), h("ul", { class: "ul" }, c.points.map(t => h("li", null, rt(t))))));
  if ((c.pieges || []).length) art.append(h("div", { class: "blk memo" }, h("span", { class: "eyebrow" }, "Pièges fréquents"), h("ul", { class: "ul" }, c.pieges.map(t => h("li", null, rt(t))))));
  out.push(art);
  if (c.mission) {
    const fait = et.missions[d.id];
    out.push(h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Mission pratique" + (c.mission.duree ? " · " + c.mission.duree : "")), h("h3", null, c.mission.titre),
      h("ol", { class: "ul" }, (c.mission.etapes || []).map(t => h("li", null, rt(t)))),
      fait ? h("span", { class: "chip c3" }, `Faite le ${dateFr(fait)}`) : h("button", { class: "btn small primary", type: "button", onclick: async () => { await majNum(p => p.missions[d.id] = new Date().toISOString()); render(); } }, "Mission terminée")));
  }
  if ((c.quiz || []).length) out.push(quizNum(d, et));
  if (c.production) out.push(productionNum(d, et));
  if ((c.cartes || []).length) out.push(h("p", { class: "muted", style: "font-size:.85rem" }, `${c.cartes.length} cartes de cette ${d.genre === "pix" ? "fiche" : "leçon"} rejoignent tes cartes du jour (onglet Culture) dès que le quiz est fait.`));
  return out;
}

function quizNum(d, et) {
  const qs = d.contenu.quiz, rep = {}, prec = et.quiz[d.id];
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Quiz" + (prec ? ` · dernier score ${prec.score} / ${prec.total}` : "")), h("h3", null, "Vérifie que tu as compris"));
  const blocs = qs.map((q, i) => {
    const fb = h("div", { class: "nm-fb", hidden: true });
    // ordre des choix mélangé à chaque affichage (la bonne réponse ne reste pas à la même place)
    const ordre = q.choix.map((_, k) => k); for (let j = ordre.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [ordre[j], ordre[r]] = [ordre[r], ordre[j]]; }
    const opts = ordre.map(k => h("label", { class: "crit" }, h("input", { type: "radio", name: `q${d.id}${i}`, onchange: () => rep[i] = k }), h("span", null, rt(q.choix[k]))));
    return { el: h("div", { class: "nm-q" }, h("p", null, h("b", null, `${i + 1}. `), rt(q.q)), ...opts, fb), fb, q };
  });
  blocs.forEach(b => box.append(b.el));
  const msg = h("span", { class: "muted save" });
  box.append(h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    if (Object.keys(rep).length < qs.length) { msg.textContent = "Réponds à toutes les questions."; return; }
    let score = 0; const erreurs = [];
    blocs.forEach((b, i) => { const ok = rep[i] === b.q.bonne; if (ok) score++; else erreurs.push(i);
      b.fb.hidden = false; b.fb.className = "nm-fb " + (ok ? "ok" : "ko"); b.fb.replaceChildren(h("b", null, ok ? "Juste. " : `Non : la bonne réponse est « ${b.q.choix[b.q.bonne]} ». `), rt(b.q.expl || "")); });
    await majNum(p => p.quiz[d.id] = { score, total: qs.length, erreurs, date: new Date().toISOString(), essais: ((p.quiz[d.id] || {}).essais || 0) + 1 });
    msg.textContent = `${score} / ${qs.length}` + (score / qs.length >= .8 ? " : bravo, c'est acquis." : " : relis les explications et recommence dans quelques jours.");
  } }, "Valider mes réponses"), msg));
  return box;
}

function productionNum(d, et) {
  const p = d.contenu.production, sv = et.prod[d.id] || {};
  const ta = h("textarea", { rows: 6, placeholder: "Phrases complètes, au brouillon d'abord si tu veux.", "aria-label": "Ta réponse" }); ta.value = sv.texte || "";
  const msg = h("span", { class: "muted save" });
  return h("div", { class: "card" }, h("span", { class: "eyebrow" }, "À toi d'écrire"), h("p", { class: "hook" }, rt(p.consigne)), p.aide ? h("p", { class: "muted", style: "font-size:.88rem" }, rt(p.aide)) : null, ta,
    (p.criteres || []).length ? h("ul", { class: "ul", style: "font-size:.88rem" }, p.criteres.map(t => h("li", null, rt(t)))) : null,
    h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
      if (ta.value.trim().split(/\s+/).length < 20) { msg.textContent = "Écris au moins 20 mots."; return; }
      const ok = await majNum(q => q.prod[d.id] = { texte: ta.value.trim(), date: new Date().toISOString() });
      msg.textContent = ok ? "Enregistré : ton parent pourra le lire." : "Gardé sur cet appareil.";
    } }, "Enregistrer"), msg));
}

// Cartes des fiches Pix et leçons IA : ajoutées aux cartes du jour une fois le quiz fait
function cartesNumerique() {
  const et = etatNum(), out = [];
  docsNum().filter(d => et.quiz[d.id]).forEach(d => (d.contenu?.cartes || []).forEach((c, i) => out.push({ id: "nu:" + d.id + ":" + i, q: c.q, r: c.r, mat: "Numérique", src: d.titre, art: d.id })));
  return out;
}

/* ---------- Programme de révision Pix (22/12/2026) ----------
   12 semaines jusqu'à l'ouverture de la certification (15/03/2027), puis entretien.
   Chaque semaine : 1 à 3 compétences (mardi, jeudi, + mercredi pendant les vacances)
   et une leçon IA (vendredi). Les cartes apparaissent dans le Planning. */
const PROGRAMME_PIX = [
  ["2026-12-21", ["1.1", "1.2"], 1, "Information et données"],
  ["2026-12-28", ["1.3", "2.1"], 2, "Tableur et communication"],
  ["2027-01-04", ["2.2", "2.3"], 3, "Publier et collaborer"],
  ["2027-01-11", ["2.4", "3.1"], 4, "Identité numérique et traitement de texte"],
  ["2027-01-18", ["3.2", "3.3"], 5, "Multimédia et formats"],
  ["2027-01-25", ["3.4"], 6, "Programmer"],
  ["2027-02-01", ["4.1", "4.2"], null, "Sécurité et données personnelles"],
  ["2027-02-08", ["4.3", "5.1", "5.2"], null, "Santé, dépannage, environnement numérique"],
  ["2027-02-15", ["faibles"], null, "Révision ciblée : tes 3 compétences les plus faibles"],
  ["2027-02-22", ["faibles"], null, "Révision ciblée et parcours d'entraînement sur Pix"],
  ["2027-03-01", ["mixte"], null, "Entraînement : interros Pix mélangées"],
  ["2027-03-08", ["bilan"], null, "Bilan final avant la certification"]
];
const PIX_CERTIF_DEBUT = "2027-03-15", PIX_CERTIF_FIN = "2027-06-11";
function docPix(code) { return docsNum("pix").find(d => d.code === code); }
function docIA(n) { return docsNum("ia").find(d => Number(d.ordre) === n); }
function quizFaitDepuis(id, depuis) { const q = etatNum().quiz[id]; return !!(q && q.date && q.date.slice(0, 10) >= depuis); }
function pixFaibles(n = 3) { const et = etatNum(); return docsNum("pix").map(d => ({ d, v: (Number(et.niveaux[d.code]) || 0) * 10 + (et.quiz[d.id] ? 10 * et.quiz[d.id].score / et.quiz[d.id].total : 0) })).sort((a, b) => a.v - b.v).slice(0, n).map(x => x.d); }

// Cartes du Planning pour la semaine qui commence le lundi donné
function cartesPixSemaine(lundi) {
  const out = [], sem = PROGRAMME_PIX.find(s => s[0] === lundi), et = etatNum(), fin = plusJ(lundi, 7);
  const jours = [plusJ(lundi, 1), plusJ(lundi, 3), plusJ(lundi, 2)]; // mardi, jeudi, mercredi
  if (sem) {
    const [_, codes, ia, theme] = sem;
    if (codes[0] === "faibles") pixFaibles(3).forEach((d, i) => out.push({ id: `pix_${lundi}_${d.code}`, date: jours[i], type: "pix", doc: d.id, titre: `Pix ${d.code} : ${d.titre}`, sous: "Révision ciblée : relis la fiche, refais le quiz, puis entraîne-toi sur Pix.", duree: 20, auto: () => quizFaitDepuis(d.id, lundi) }));
    else if (codes[0] === "mixte") [plusJ(lundi, 1), plusJ(lundi, 3), plusJ(lundi, 5)].forEach((d, i) => out.push({ id: `pix_${lundi}_mixte${i}`, date: d, type: "pix-interro", titre: "Interro Pix mélangée", sous: "10 questions tirées des 16 compétences.", duree: 10, auto: () => (et.interros || []).some(x => x.date && x.date.slice(0, 10) === d) }));
    else if (codes[0] === "bilan") {
      out.push({ id: `pix_${lundi}_memo`, date: plusJ(lundi, 1), type: "pix-memo", titre: "Relire la fiche mémo Pix", sous: "Les points clés des 16 compétences sur une page.", duree: 15 });
      out.push({ id: `pix_${lundi}_bilan`, date: plusJ(lundi, 3), type: "pix-interro", titre: "Interro Pix bilan (20 questions)", n: 20, duree: 20, auto: () => (et.interros || []).some(x => x.date && x.date.slice(0, 10) >= lundi && x.total >= 20) });
    } else codes.forEach((code, i) => { const d = docPix(code); if (d) out.push({ id: `pix_${lundi}_${code}`, date: jours[i], type: "pix", doc: d.id, titre: `Pix ${code} : ${d.titre}`, sous: `Programme Pix · ${theme}. Fiche, quiz, puis la mission pratique.`, duree: 20, auto: () => quizFaitDepuis(d.id, lundi) }); });
    if (ia) { const d = docIA(ia); const jf = plusJ(lundi, 4), jour = ["2026-12-25", "2027-01-01"].includes(jf) ? plusJ(jf, 1) : jf; if (d) out.push({ id: `ia_${lundi}`, date: jour, type: "ia", doc: d.id, titre: `Travailler avec l'IA : ${d.titre}`, duree: Number(String(d.duree || "20").replace(/\D/g, "")) || 20, auto: () => quizFaitDepuis(d.id, lundi) }); }
  } else if (lundi > PROGRAMME_PIX[PROGRAMME_PIX.length - 1][0] && lundi <= PIX_CERTIF_FIN && !(et.dateCertif && et.dateCertif < lundi)) {
    out.push({ id: `pix_${lundi}_entretien`, date: plusJ(lundi, 2), type: "pix-interro", titre: "Entretien Pix : interro mélangée", sous: "10 minutes pour garder le niveau jusqu'à la certification.", duree: 10, auto: () => (et.interros || []).some(x => x.date && x.date.slice(0, 10) >= lundi) });
  }
  // Date de certification connue : J-7 fiche mémo, J-2 interro bilan, J-1 relire
  if (et.dateCertif) [[-7, "pix-memo", "Relire la fiche mémo Pix", 15], [-2, "pix-interro", "Interro Pix bilan (20 questions)", 20], [-1, "pix-memo", "Dernier tour : fiche mémo", 10]].forEach(([dj, type, titre, duree]) => {
    const d = plusJ(et.dateCertif, dj); if (d >= lundi && d < fin) out.push({ id: `pixc_${dj}`, date: d, type, titre, sous: "Certification Pix le " + jourCourt(et.dateCertif), duree, n: type === "pix-interro" ? 20 : undefined });
  });
  if (et.dateCertif && et.dateCertif >= lundi && et.dateCertif < fin) out.push({ id: "pixc_jour", date: et.dateCertif, type: "ctl-jour", titre: "Certification Pix", sous: "Environ 1 h 45. Lis chaque consigne jusqu'au bout.", duree: 0 });
  return out;
}

function carteProgrammePix(et) {
  const lundiAuj = lundiDe(aujourdhui());
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, "Mon programme Pix · 12 semaines"), h("h3", null, "Jusqu'à la certification"),
    h("p", { class: "muted", style: "font-size:.88rem" }, "Chaque semaine, les compétences du programme apparaissent dans ton Planning (mardi et jeudi, plus le mercredi en vacances) avec une leçon IA le vendredi. Une carte se coche toute seule quand le quiz est fait."));
  const ul = h("div", { class: "pp-prog" });
  PROGRAMME_PIX.forEach(([l, codes, ia, theme]) => {
    const fait = codes[0].length === 3 ? codes.every(c => { const d = docPix(c); return d && et.quiz[d.id]; }) : l < lundiAuj;
    ul.append(h("div", { class: "pp-sem" + (l === lundiAuj ? " now" : "") + (fait ? " ok" : "") }, h("span", { class: "muted" }, "Sem. du " + deIso(l).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })),
      h("b", null, codes[0].length === 3 ? codes.join(" · ") : theme.split(" :")[0]), h("span", { class: "muted", style: "font-size:.8rem" }, codes[0].length === 3 ? theme + (ia ? " · IA " + ia : "") : (theme.split(" : ")[1] || ""))));
  });
  box.append(ul);
  // date de la certification (fixée par le collège)
  const inp = h("input", { type: "date", min: PIX_CERTIF_DEBUT, max: PIX_CERTIF_FIN, "aria-label": "Date de la certification Pix" }); inp.value = et.dateCertif || "";
  const msg = h("span", { class: "muted save" });
  box.append(h("div", { class: "form-row", style: "margin-top:10px" }, h("label", { class: "muted", style: "font-size:.88rem" }, "Date de la certification (donnée par le collège) : "), inp,
    h("button", { class: "btn small", type: "button", onclick: async () => { const ok = await majNum(p => p.dateCertif = inp.value || null); msg.textContent = ok ? "Enregistré : le Planning ajoute J-7, J-2 et J-1." : "Gardé sur cet appareil."; } }, "Enregistrer"), msg),
    h("div", { class: "form-row" }, h("button", { class: "btn small primary", type: "button", onclick: () => go("numerique", "memo") }, "Fiche mémo Pix"), h("button", { class: "btn small", type: "button", onclick: () => go("numerique", "interro") }, "Interro Pix mélangée")));
  return box;
}

// Fiche mémo : l'essentiel des 16 compétences sur une page (imprimable)
function viewMemoPix() {
  const out = [h("section", null, h("button", { class: "link", type: "button", onclick: () => go("numerique") }, "← Numérique"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Fiche de révision"), h("h2", null, "Fiche mémo Pix")), h("button", { class: "btn small", type: "button", onclick: () => window.print() }, "Imprimer")),
    h("p", { class: "muted" }, "Les points clés et les définitions des 16 compétences. À relire avant chaque interro et la veille de la certification."))];
  PIX_DOMAINES.forEach(([n, nom, comps]) => {
    const card = h("div", { class: "card memo-pix" }, h("h3", null, `${n}. ${nom}`));
    comps.forEach(([code, titre]) => { const d = docPix(code); if (!d) return; const c = d.contenu || {};
      card.append(h("h4", null, `${code} · ${titre}`), h("ul", { class: "ul" }, (c.cartes || []).map(x => h("li", null, h("b", null, x.q + " "), rt(x.r)))),
        (c.pieges || []).length ? h("p", { class: "muted", style: "font-size:.85rem" }, "À éviter : " + c.pieges.join(" · ")) : null); });
    out.push(card);
  });
  const ia = docsNum("ia");
  if (ia.length) out.push(h("div", { class: "card memo-pix" }, h("h3", null, "Travailler avec l'IA"), h("ul", { class: "ul" }, ia.flatMap(d => (d.contenu?.cartes || []).map(x => h("li", null, h("b", null, x.q + " "), rt(x.r)))))));
  return out;
}

// Interro Pix mélangée : questions tirées au hasard, en priorité les compétences faibles et les questions ratées
function viewInterroPix() {
  const et = etatNum(), n = Number(S.interroPixN) || 10, docs = docsNum("pix");
  if (!S.interroPix) {
    const pool = [];
    docs.forEach(d => (d.contenu?.quiz || []).forEach((q, i) => { const qz = et.quiz[d.id]; const poids = 1 + (8 - (Number(et.niveaux[d.code]) || 0)) / 4 + (qz && (qz.erreurs || []).includes(i) ? 3 : 0) + (qz ? 0 : 1); pool.push({ d, q, i, w: poids * Math.random() }); }));
    S.interroPix = pool.sort((a, b) => b.w - a.w).slice(0, n);
  }
  const tirage = S.interroPix, rep = {};
  const box = h("div", { class: "card" }, h("span", { class: "eyebrow" }, `${tirage.length} questions · toutes compétences`), h("h3", null, "Interro Pix mélangée"));
  const blocs = tirage.map((t, i) => {
    const fb = h("div", { class: "nm-fb", hidden: true });
    const ordre = t.q.choix.map((_, k) => k).sort(() => Math.random() - .5);
    return { el: h("div", { class: "nm-q" }, h("span", { class: "muted", style: "font-size:.8rem" }, `Pix ${t.d.code}`), h("p", null, h("b", null, `${i + 1}. `), rt(t.q.q)),
      ...ordre.map(k => h("label", { class: "crit" }, h("input", { type: "radio", name: "ip" + i, onchange: () => rep[i] = k }), h("span", null, rt(t.q.choix[k])))), fb), fb, t };
  });
  blocs.forEach(b => box.append(b.el));
  const msg = h("span", { class: "muted save" });
  box.append(h("div", { class: "form-row" }, h("button", { class: "btn primary", type: "button", onclick: async () => {
    if (Object.keys(rep).length < tirage.length) { msg.textContent = "Réponds à toutes les questions."; return; }
    let score = 0;
    blocs.forEach((b, i) => { const ok = rep[i] === b.t.q.bonne; if (ok) score++; b.fb.hidden = false; b.fb.className = "nm-fb " + (ok ? "ok" : "ko"); b.fb.replaceChildren(h("b", null, ok ? "Juste. " : `Non : « ${b.t.q.choix[b.t.q.bonne]} ». `), rt(b.t.q.expl || "")); });
    await majNum(p => { p.interros = p.interros || []; p.interros.push({ date: new Date().toISOString(), score, total: tirage.length, rates: blocs.filter((b, i) => rep[i] !== b.t.q.bonne).map(b => b.t.d.code + ":" + b.t.i) });
      blocs.forEach((b, i) => { if (rep[i] !== b.t.q.bonne) { const q = p.quiz[b.t.d.id]; if (q) { q.erreurs = [...new Set([...(q.erreurs || []), b.t.i])]; } } }); });
    msg.textContent = `${score} / ${tirage.length}`;
  } }, "Valider"), h("button", { class: "btn small", type: "button", onclick: () => { S.interroPix = null; render(); } }, "Nouvelle interro"), msg));
  return [h("section", null, h("button", { class: "link", type: "button", onclick: () => { S.interroPix = null; go("numerique"); } }, "← Numérique"),
    h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, "Entraînement"), h("h2", null, "Interro Pix"))),
    h("div", { class: "form-row" }, [10, 20].map(k => h("button", { class: "btn small" + (k === n ? " primary" : ""), type: "button", onclick: () => { S.interroPixN = k; S.interroPix = null; render(); } }, k + " questions")))), box];
}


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


/* Contenu des visuels interactifs, par chapitre. s = partie de la fiche (0, 1 ou 2). Voir visuels.js pour les types. */
const HG = "Histoire-géographie-EMC:", FR = "Français:", PCH = "Physique-chimie:", SV = "SVT:", TE = "Technologie:", MA = "Mathématiques:";
const NOTE_FRONT = "Fond de carte : frontières d'aujourd'hui. Celles de l'époque étaient différentes.";
const UE_ANNEES = { FR: 1957, DE: 1957, IT: 1957, BE: 1957, NL: 1957, LU: 1957, GB: 1973, IE: 1973, DK: 1973, GR: 1981, ES: 1986, PT: 1986, AT: 1995, FI: 1995, SE: 1995, CY: 2004, CZ: 2004, EE: 2004, HU: 2004, LV: 2004, LT: 2004, MT: 2004, PL: 2004, SK: 2004, SI: 2004, BG: 2007, RO: 2007, HR: 2013 };
const EURO = "FR DE IT BE NL LU IE GR ES PT AT FI CY EE LV LT MT SK SI HR BG".split(" ");
const ELEMENTS = ["", "hydrogène (H)", "hélium (He)", "lithium (Li)", "béryllium (Be)", "bore (B)", "carbone (C)", "azote (N)", "oxygène (O)", "fluor (F)", "néon (Ne)", "sodium (Na)", "magnésium (Mg)", "aluminium (Al)", "silicium (Si)", "phosphore (P)", "soufre (S)", "chlore (Cl)", "argon (Ar)"];
const cercle = (x, y, r, a = "") => `<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`, ligne = (x1, y1, x2, y2, a = 'stroke="currentColor" stroke-width="2"') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${a}/>`;
const rect = (x, y, w, hh, a = "") => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" ${a}/>`, txt = (x, y, t, a = 'text-anchor="middle"') => `<text x="${x}" y="${y}" ${a}>${t}</text>`;
const boiteS = (x, y, w, t, c = 0) => rect(x, y, w, 44, `rx="10" fill="${COUL[c]}" fill-opacity=".14" stroke="${COUL[c]}" stroke-width="1.5"`) + txt(x + w / 2, y + 27, t);
const fleche = (x1, y1, x2, y2, c = "currentColor") => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, k) => (x2 - 10 * Math.cos(a + d)).toFixed(1) + "," + (y2 - 10 * Math.sin(a + d)).toFixed(1); return ligne(x1, y1, (x2 - 6 * Math.cos(a)).toFixed(1), (y2 - 6 * Math.sin(a)).toFixed(1), `stroke="${c}" stroke-width="2.5"`) + `<polygon points="${x2.toFixed ? x2.toFixed(1) : x2},${y2.toFixed ? y2.toFixed(1) : y2} ${p(.45)} ${p(-.45)}" fill="${c}"/>`; };
const sansDiac = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const pgcd = (a, b) => b ? pgcd(b, a % b) : a;

const VISUELS = {
  /* ===== Histoire ===== */
  [HG + "H1"]: [{ t: "carte", fond: "europe", titre: "L'Europe en guerre (1914-1918)", note: NOTE_FRONT + " La Pologne était partagée entre l'Allemagne, l'Autriche-Hongrie et la Russie.", hors: "Neutre, ou situation particulière",
    g: [{ n: "Alliés (Entente et pays qui la rejoignent)", c: 0, p: "FR GB IE RU BE RS ME IT RO GR PT UA BY LV LT EE MD FI".split(" ") }, { n: "Empires centraux et leurs alliés", c: 1, p: "DE AT HU CZ SK SI HR BA TR BG".split(" ") }],
    pts: [["sarajevo", "Sarajevo", "28 juin 1914 : l'assassinat de l'archiduc François-Ferdinand déclenche l'engrenage des alliances."], ["verdun", "Verdun", "Février-décembre 1916 : environ 300 000 morts français et allemands. Le symbole de la guerre de position."], ["somme", "La Somme", "1916 : offensive franco-britannique, plus d'un million de victimes (tués, blessés, disparus)."], ["gallipoli", "Gallipoli", "1915-1916 : échec des Alliés face à l'Empire ottoman. Des soldats venus d'Australie et de Nouvelle-Zélande y combattent."], ["tannenberg", "Tannenberg", "Août 1914 : victoire allemande contre la Russie, sur le front de l'Est."]] },
    { s: 1, t: "tri", titre: "Une guerre totale : qui est mobilisé, et comment ?", cats: ["L'économie", "Les esprits", "Les hommes"], items: [["Des femmes fabriquent des obus en usine.", 0, "Les « munitionnettes » : l'industrie travaille pour la guerre."], ["Une affiche appelle à souscrire à l'emprunt national.", 0, "L'État emprunte aux Français pour payer la guerre."], ["Les lettres des soldats sont lues et censurées.", 1, "La censure cache les mauvaises nouvelles."], ["Des livres d'école glorifient les soldats.", 1, "La propagande touche même les enfants."], ["Des tirailleurs venus des colonies combattent en France.", 2, "Les empires coloniaux fournissent des soldats."], ["8 millions de Français sont appelés sous les drapeaux.", 2, "La mobilisation concerne presque tous les hommes en âge de combattre."]] }],
  [HG + "H2"]: [{ t: "carte", fond: "europe", titre: "Les régimes politiques en Europe vers 1937", note: NOTE_FRONT, hors: "Autre situation",
    g: [{ n: "Démocraties", c: 0, p: "FR GB IE BE NL LU DK NO SE FI CH CZ SK IS".split(" ") }, { n: "Régimes totalitaires", c: 3, p: "DE IT RU UA BY GE AM KZ".split(" ") }, { n: "Régimes autoritaires", c: 1, p: "PT PL HU RO MD BG RS ME HR SI BA MK XK AL GR AT EE LV LT TR".split(" ") }, { n: "Guerre civile (1936-1939)", c: 2, p: ["ES"] }],
    pts: [["berlin", "Berlin", "Hitler, chancelier en janvier 1933, installe la dictature nazie en quelques mois."], ["moscou", "Moscou", "Staline dirige l'URSS : collectivisation, plans quinquennaux, Goulag, Grande Terreur de 1937-1938."], ["rome", "Rome", "Mussolini est au pouvoir depuis 1922 : l'Italie est fasciste."], ["nuremberg", "Nuremberg", "Ville des grands congrès nazis et des lois antisémites de septembre 1935."], ["guernica", "Guernica", "26 avril 1937 : l'aviation allemande et italienne bombarde la ville. Picasso en fait un tableau célèbre."], ["paris", "Paris", "1936 : le Front populaire gagne les élections. La démocratie tient."]] }],
  [HG + "H3"]: [{ t: "carte", fond: "europe", titre: "L'Europe dominée par l'Allemagne nazie (1942)", note: NOTE_FRONT + " La zone sud de la France n'est occupée qu'à partir de novembre 1942. L'URSS n'est occupée qu'à l'ouest.", hors: "Neutre, ou situation particulière",
    g: [{ n: "Allemagne, territoires annexés et alliés", c: 3, p: "DE AT IT HU RO BG SK HR BA FI".split(" ") }, { n: "Pays occupés", c: 1, p: "FR BE NL LU DK NO PL CZ RS ME SI GR AL MK XK EE LV LT BY UA MD".split(" ") }, { n: "Alliés en guerre", c: 0, p: ["GB", "RU"] }],
    pts: [["auschwitz", "Auschwitz-Birkenau", "Le plus grand centre de mise à mort : environ 1,1 million de personnes assassinées, dont près d'un million de Juifs."], ["treblinka", "Treblinka", "Centre de mise à mort en Pologne occupée : environ 900 000 Juifs assassinés en un peu plus d'un an."], ["stalingrad", "Stalingrad", "Février 1943 : l'armée allemande capitule. C'est un tournant de la guerre."], ["londres", "Londres", "Bombardée pendant le Blitz (1940-1941). De Gaulle y dirige la France libre."], ["normandie", "Normandie", "6 juin 1944 : débarquement allié."], ["berlin", "Berlin", "Prise par l'armée soviétique. L'Allemagne capitule les 7 et 8 mai 1945."]] }],
  [HG + "H4"]: [{ t: "carte", fond: "france", titre: "La France coupée en deux (1940-1942)", note: "Tracé simplifié. À l'est, l'Alsace et la Moselle sont annexées par l'Allemagne. En novembre 1942, toute la France est occupée.", hors: "Les régions actuelles servent de repère. En 1940, elles n'existaient pas.",
    lignes: [{ n: "Ligne de démarcation", c: 3, tirets: 1, k: ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "d10", "d11", "d12"] }],
    pts: [["vichy", "Vichy", "Siège du gouvernement du maréchal Pétain, en zone sud (zone « libre »)."], ["montoire", "Montoire", "24 octobre 1940 : Pétain serre la main d'Hitler et engage la France dans la collaboration."], ["drancy", "Drancy", "Camp d'internement près de Paris. La plupart des Juifs déportés de France y sont passés."], ["lyon", "Lyon", "Grande ville de la Résistance. Jean Moulin est arrêté tout près, à Caluire, en juin 1943."], ["vercors", "Le Vercors", "Un des grands maquis. Les Allemands l'écrasent en juillet 1944."], ["izieu", "Izieu", "6 avril 1944 : 44 enfants juifs et leurs éducateurs sont arrêtés. Les enfants sont déportés et assassinés."], ["oradour", "Oradour-sur-Glane", "10 juin 1944 : la division SS Das Reich massacre 643 habitants."]] }],
  [HG + "H5"]: [{ s: 1, t: "carte", fond: "monde", titre: "La décolonisation, année par année", consigne: "Fais glisser l'année : les pays devenus indépendants se colorent.", note: "Carte simplifiée : principaux pays devenus indépendants après 1945, frontières d'aujourd'hui.",
    annee: { min: 1945, max: 1990, v: 1947, mot: "Indépendance", compte: "pays colorés", leg: "Déjà indépendants", hors: "Pays non concerné par cette carte",
      de: { ID: 1945, PH: 1946, IN: 1947, PK: 1947, MM: 1948, LK: 1948, IL: 1948, LY: 1951, KH: 1953, LA: 1953, VN: 1954, MA: 1956, TN: 1956, SD: 1956, GH: 1957, MY: 1957, GN: 1958, CM: 1960, TG: 1960, SN: 1960, ML: 1960, MG: 1960, CD: 1960, SO: 1960, BJ: 1960, NE: 1960, BF: 1960, CI: 1960, TD: 1960, CF: 1960, CG: 1960, GA: 1960, NG: 1960, MR: 1960, CY: 1960, SL: 1961, TZ: 1961, KW: 1961, DZ: 1962, BI: 1962, RW: 1962, UG: 1962, JM: 1962, TT: 1962, KE: 1963, MW: 1964, ZM: 1964, GM: 1965, GY: 1966, BW: 1966, LS: 1966, SZ: 1968, GQ: 1968, BD: 1971, AE: 1971, QA: 1971, BS: 1973, GW: 1974, MZ: 1975, AO: 1975, PG: 1975, SR: 1975, DJ: 1977, ZW: 1980, BZ: 1981, NA: 1990 },
      etapes: [[1947, "L'Inde et le Pakistan sont indépendants du Royaume-Uni. La partition provoque des massacres et d'immenses déplacements de population."], [1954, "Après Diên Biên Phu, la France quitte l'Indochine. La guerre d'Algérie commence le 1er novembre."], [1956, "Le Maroc et la Tunisie, protectorats français, deviennent indépendants."], [1960, "« L'année de l'Afrique » : 17 pays africains deviennent indépendants, dont 14 anciennes possessions françaises."], [1962, "Accords d'Évian en mars, indépendance de l'Algérie en juillet."], [1975, "Fin de l'empire portugais : l'Angola et le Mozambique."]] } }],
  [HG + "H6"]: [{ t: "carte", fond: "monde", titre: "Les deux blocs et leurs crises", note: NOTE_FRONT + " L'Allemagne était coupée en deux : RFA à l'ouest (OTAN), RDA à l'est (pacte de Varsovie).", hors: "Ni dans l'OTAN, ni dans le pacte de Varsovie",
    g: [{ n: "OTAN (1949)", c: 0, p: "US CA GB FR IT BE NL LU NO DK IS PT GR TR ES".split(" ") }, { n: "Pacte de Varsovie (1955)", c: 3, p: "RU UA BY EE LV LT MD GE AM AZ KZ UZ TM KG TJ PL CZ SK HU RO BG AL".split(" ") }, { n: "Allemagne divisée", c: 1, p: ["DE"] }],
    pts: [["berlinM", "Berlin", "Blocus en 1948-1949, mur construit en août 1961, chute du mur le 9 novembre 1989."], ["coree", "Corée", "1950-1953 : le Nord communiste attaque le Sud, soutenu par les États-Unis et l'ONU. Le pays reste coupé en deux."], ["cuba", "Cuba", "Octobre 1962 : des missiles soviétiques sont installés près des États-Unis. Treize jours au bord de la guerre nucléaire."], ["vietnam", "Vietnam", "Les États-Unis s'engagent massivement à partir de 1965 et se retirent en 1973. Le pays est réuni sous un régime communiste en 1975-1976."], ["afghanistan", "Afghanistan", "Décembre 1979 : l'URSS envahit le pays. Elle s'en retire en 1989."]] }],
  [HG + "H7"]: [{ t: "carte", fond: "europe", titre: "La construction européenne, année par année", consigne: "Fais glisser l'année pour voir l'Europe s'agrandir.", note: "Frontières d'aujourd'hui. L'Allemagne de l'Est n'entre dans l'Europe unie qu'en 1990, avec la réunification.",
    annee: { min: 1957, max: 2026, v: 1957, mot: "Entrée", compte: "pays membres", leg: "Pays membres", hors: "N'est pas membre de l'Union européenne", de: UE_ANNEES, fin: { GB: 2020 },
      etapes: [[1957, "Traité de Rome : six pays créent la CEE (Communauté économique européenne)."], [1973, "Premier élargissement : Royaume-Uni, Irlande, Danemark."], [1986, "L'Espagne et le Portugal, redevenus démocratiques, rejoignent l'Europe."], [1995, "Autriche, Finlande et Suède : l'Union compte 15 pays."], [2004, "Dix pays entrent d'un coup, dont huit de l'ancien bloc de l'Est."], [2013, "La Croatie devient le 28e membre."], [2020, "Brexit : le Royaume-Uni quitte l'Union. Ils sont 27."]] } }],
  [HG + "H8"]: [{ s: 2, t: "tri", titre: "À quelle période appartient cette réforme ?", cats: ["1944-1946 : refonder", "1958-1968 : la Ve République de De Gaulle", "1974-1986 : une société qui change"], items: [["Droit de vote des femmes", 0, "Ordonnance d'avril 1944, premier vote en 1945."], ["Création de la Sécurité sociale", 0, "Octobre 1945."], ["Constitution de la IVe République", 0, "Octobre 1946."], ["Élection du président au suffrage universel direct", 1, "Référendum d'octobre 1962."], ["Loi Neuwirth, qui autorise la contraception", 1, "Décembre 1967."], ["Majorité à 18 ans", 2, "Juillet 1974, sous Valéry Giscard d'Estaing."], ["Loi Veil sur l'interruption volontaire de grossesse", 2, "Janvier 1975."], ["Abolition de la peine de mort", 2, "Octobre 1981, loi portée par Robert Badinter."], ["Première cohabitation", 2, "Mars 1986 : François Mitterrand président, Jacques Chirac Premier ministre."]] }],
  /* ===== Géographie ===== */
  [HG + "G1"]: [{ s: 1, t: "carte", fond: "france", titre: "Les plus grandes aires urbaines de métropole", note: "Populations arrondies des aires d'attraction, au sens de l'Insee : la ville, sa banlieue et les communes dont beaucoup d'habitants viennent y travailler.", hors: "Région de France métropolitaine",
    pts: [["paris", "Paris", "Environ 13 millions d'habitants : presque un habitant de métropole sur cinq. C'est une ville mondiale."], ["lyon", "Lyon", "Plus de 2 millions d'habitants."], ["marseille", "Marseille - Aix", "Près de 2 millions d'habitants. Un grand port sur la Méditerranée."], ["lille", "Lille", "Environ 1,5 million d'habitants, à la frontière belge."], ["toulouse", "Toulouse", "Environ 1,5 million d'habitants. L'aéronautique attire des actifs."], ["bordeaux", "Bordeaux", "Environ 1,4 million d'habitants. À deux heures de Paris en TGV."], ["nantes", "Nantes", "Environ 1 million d'habitants. Une métropole dynamique de l'ouest."]] }],
  [HG + "G2"]: [{ t: "carte", fond: "france", titre: "Produire en France : huit lieux à connaître", hors: "Région de France métropolitaine",
    pts: [["beauce", "La Beauce (agricole)", "Grandes parcelles de céréales, agriculture productiviste et très mécanisée."], ["bretagne", "La Bretagne (agricole)", "Première région d'élevage intensif et d'industrie agroalimentaire."], ["champagne", "La Champagne (agricole)", "Un vignoble de qualité, protégé par une appellation et vendu dans le monde entier."], ["lehavre", "Le Havre (industrie)", "Une zone industrialo-portuaire ouverte sur le commerce mondial."], ["valenciennes", "Valenciennes (industrie)", "Une ancienne région de mines et d'acier, reconvertie dans l'automobile et le ferroviaire."], ["toulouse", "Toulouse (technopôle)", "Airbus, des écoles d'ingénieurs et des laboratoires travaillent ensemble."], ["saclay", "Paris-Saclay (technopôle)", "Un grand pôle de recherche, d'universités et d'entreprises de haute technologie."], ["disneyland", "Marne-la-Vallée (tourisme)", "Disneyland Paris : un espace productif de services et de loisirs."]] }],
  [HG + "G3"]: [{ t: "carte", fond: "france", titre: "La diagonale des faibles densités", note: "Tracé simplifié : la réalité est faite d'un ensemble d'espaces discontinus.", hors: "Région de France métropolitaine",
    lignes: [{ n: "Diagonale des faibles densités", c: 1, large: 46, k: ["charleville", "chaumont", "nevers", "gueret", "aurillac", "auch"] }],
    pts: [["mende", "La Lozère", "Le département le moins peuplé de métropole : environ 77 000 habitants, 15 hab./km²."], ["gueret", "La Creuse", "Une population âgée et des services qui s'éloignent. Des néoruraux s'y installent aussi."], ["cevennes", "Les Cévennes", "Parc national : la nature protégée attire randonneurs et tourisme vert."], ["vanoise", "La Vanoise", "Haute montagne : peu d'habitants à l'année, beaucoup de touristes en hiver."], ["chaumont", "La Haute-Marne", "De grandes exploitations et des forêts, mais une population qui diminue."]] }],
  [HG + "G4"]: [{ s: 1, t: "carte", fond: "france", titre: "Les lignes à grande vitesse, année par année", consigne: "Fais glisser l'année : que remarques-tu autour de Paris ?", note: "Tracés simplifiés, d'une grande ville à l'autre.", hors: "Région de France métropolitaine",
    annee: { min: 1981, max: 2026, v: 1981, de: {}, mot: "", hors: "Région de France métropolitaine", leg: "Tracé des lignes", etapes: [[1981, "Paris - Lyon : la première ligne à grande vitesse française."], [1990, "La ligne Atlantique va vers Le Mans et Tours."], [1993, "La ligne Nord relie Paris à Lille. Le tunnel sous la Manche ouvre en 1994."], [2001, "La LGV Méditerranée met Marseille à trois heures de Paris."], [2007, "La LGV Est part vers Strasbourg. Elle est achevée en 2016."], [2011, "Rhin-Rhône : une des rares lignes qui ne passent pas par Paris."], [2017, "Rennes et Bordeaux sont desservies jusqu'au bout. Le réseau reste une étoile centrée sur Paris."]] },
    lignes: [{ an: 1981, k: ["paris", "lyon"] }, { an: 1990, k: ["paris", "lemans"] }, { an: 1990, k: ["paris", "tours"] }, { an: 1993, k: ["paris", "lille"] }, { an: 1993, k: ["lille", "calais"] }, { an: 2001, k: ["lyon", "avignon", "marseille"] }, { an: 2007, k: ["paris", "reims", "metz", "strasbourg"] }, { an: 2011, k: ["dijon", "besancon", "mulhouse"] }, { an: 2017, k: ["lemans", "rennes"] }, { an: 2017, k: ["tours", "bordeaux"] }] }],
  [HG + "G5"]: [{ t: "carte", fond: "monde", titre: "La France sur tous les océans", cadre: "-12 12 800 345", hors: "Touche les numéros pour trouver les territoires français.", g: [{ n: "France métropolitaine", c: 0, p: ["FR"] }],
    pts: [["guadeloupe", "Guadeloupe", "DROM des Antilles. Volcan actif : la Soufrière."], ["martinique", "Martinique", "DROM des Antilles. Volcan : la montagne Pelée, dont l'éruption de 1902 a détruit Saint-Pierre."], ["guyane", "Guyane", "DROM d'Amérique du Sud, couvert par la forêt amazonienne. Centre spatial de Kourou."], ["reunion", "La Réunion", "DROM de l'océan Indien. Volcan très actif : le Piton de la Fournaise."], ["mayotte", "Mayotte", "Département depuis 2011. Très jeune, très dense et pauvre, frappé par le cyclone Chido en décembre 2024."], ["polynesie", "Polynésie française", "118 îles dans le Pacifique, sur une surface grande comme l'Europe."], ["caledonie", "Nouvelle-Calédonie", "Statut particulier dans la République. Importantes ressources en nickel."], ["spm", "Saint-Pierre-et-Miquelon", "Au large du Canada : climat froid, tradition de pêche."], ["wallis", "Wallis-et-Futuna", "Petit archipel du Pacifique, qui a gardé des rois coutumiers."]] }],
  [HG + "G6"]: [{ t: "carte", fond: "europe", titre: "L'Union européenne et l'euro", hors: "N'est pas membre de l'Union européenne",
    g: [{ n: "Membres de l'UE qui utilisent l'euro (21)", c: 0, p: EURO }, { n: "Membres de l'UE sans l'euro (6)", c: 1, p: "SE DK PL CZ HU RO".split(" ") }],
    pts: [["bruxelles", "Bruxelles", "Commission européenne et Conseil. Une partie du travail du Parlement s'y déroule aussi."], ["strasbourgE", "Strasbourg", "Siège du Parlement européen, élu par les citoyens tous les cinq ans."], ["luxembourg", "Luxembourg", "Cour de justice de l'Union européenne."], ["francfort", "Francfort", "Banque centrale européenne, qui gère l'euro."]] }],
  /* ===== EMC et méthode ===== */
  [HG + "E1"]: [{ s: 2, t: "tri", titre: "Droit ou devoir ?", cats: ["Un droit", "Un devoir", "Les deux"], items: [["Exprimer son opinion", 0, "Liberté garantie, dans les limites de la loi (pas d'injure, pas d'appel à la haine)."], ["Payer ses impôts", 1, "Chacun contribue selon ses moyens, article 13 de la Déclaration de 1789."], ["Voter", 2, "Un droit, et un devoir civique. En France, on n'est pas puni si l'on s'abstient."], ["Se faire recenser à 16 ans", 1, "C'est obligatoire pour les jeunes Français."], ["Créer une association", 0, "Loi de 1901."], ["Respecter la loi", 1, "La loi est la même pour tous."], ["Être juré d'assises si on est tiré au sort", 1, "On ne peut pas refuser sans motif valable."]] }],
  [HG + "E2"]: [{ t: "tri", titre: "Protéger, dissuader ou intervenir ?", cats: ["Protéger le territoire", "Dissuader", "Intervenir à l'extérieur"], items: [["Des soldats patrouillent dans les gares.", 0, "Opération Sentinelle, contre le terrorisme."], ["Un sous-marin nucléaire lanceur d'engins navigue en secret.", 1, "Il garantit une riposte : personne n'a intérêt à attaquer."], ["Des casques bleus français surveillent un cessez-le-feu avec l'ONU.", 2, "Une opération de maintien de la paix."], ["Des militaires livrent de l'eau après un cyclone à Mayotte.", 0, "L'armée porte secours à la population."], ["Des avions surveillent le ciel français jour et nuit.", 0, "C'est la police du ciel."], ["Des Rafale peuvent porter l'arme nucléaire.", 1, "C'est la composante aérienne de la dissuasion."]] }],
  [HG + "E3"]: [{ s: 1, t: "tri", titre: "La laïcité en pratique : autorisé ou interdit ?", cats: ["Autorisé", "Interdit"], items: [["Un élève croit en Dieu, son voisin n'y croit pas.", 0, "Liberté de conscience : l'école accueille chacun."], ["Une élève porte un signe religieux très visible au collège public.", 1, "Loi du 15 mars 2004, dans les écoles, collèges et lycées publics."], ["Un passant porte un signe religieux dans la rue.", 0, "Dans la rue, la liberté est la règle. Seul le fait de cacher son visage est interdit par la loi."], ["Un professeur de collège public dit quelle religion il préfère.", 1, "Les agents publics doivent rester neutres."], ["On étudie l'histoire des religions en classe.", 0, "On apprend des faits, sans dire ce qu'il faut croire."], ["Un élève refuse un cours de SVT au nom de sa religion.", 1, "On ne peut pas contester un enseignement au nom de ses croyances."]] }],
  [HG + "R1"]: [{ t: "tri", titre: "Où va cette phrase ?", consigne: "Sujet : « Montre que la Première Guerre mondiale est une guerre totale. »", cats: ["Introduction", "Développement", "Conclusion"], items: [["La Première Guerre mondiale oppose les Alliés aux Empires centraux de 1914 à 1918.", 0, "On situe le sujet : quoi, qui, quand."], ["Nous verrons comment toute la société a été mobilisée.", 0, "On annonce le plan."], ["Par exemple, les « munitionnettes » fabriquent des obus en usine.", 1, "Un exemple précis appuie l'idée du paragraphe."], ["De plus, l'État contrôle l'information grâce à la censure.", 1, "Un connecteur ouvre une nouvelle idée."], ["Ainsi, cette guerre a touché les civils autant que les soldats.", 2, "On répond clairement au sujet."]] }],
  /* ===== Français ===== */
  [FR + "F1"]: [{ t: "texte", titre: "Une phrase passée au rayon X", texte: "[[Hier|Adverbe. Fonction : complément circonstanciel de temps.]], [[la|Article défini (déterminant). Il détermine le nom « chatte ».]] [[petite|Adjectif qualificatif. Fonction : épithète du nom « chatte ».]] [[chatte|Nom commun. Fonction : noyau du groupe sujet de « a ouvert ».]] [[de|Préposition. Elle introduit le complément du nom.]] [[Léa|Nom propre. Fonction : complément du nom « chatte ».]] [[a|Auxiliaire avoir. Il forme le passé composé avec « ouvert ».]] [[doucement|Adverbe. Fonction : complément circonstanciel de manière.]] [[ouvert|Participe passé du verbe ouvrir.]] [[la porte|Groupe nominal. Fonction : complément d'objet direct (COD) de « a ouvert » (elle a ouvert quoi ?).]].\nPuis [[elle|Pronom personnel. Il remplace « la petite chatte ». Fonction : sujet de « semblait ».]] semblait [[fière|Adjectif. Fonction : attribut du sujet « elle », après le verbe d'état « semblait ».]]." }],
  [FR + "F2"]: [{ s: 1, t: "tri", titre: "Comment ces propositions sont-elles reliées ?", cats: ["Juxtaposition", "Coordination", "Subordination"], items: [["Il pleut, je reste à la maison.", 0, "Une virgule, sans mot de liaison."], ["Il pleut, donc je reste à la maison.", 1, "« donc » est une conjonction de coordination."], ["Je reste à la maison parce qu'il pleut.", 2, "« parce que » introduit une proposition subordonnée circonstancielle de cause."], ["Le livre que tu m'as prêté est passionnant.", 2, "« que » est un pronom relatif : il introduit une proposition subordonnée relative."], ["Elle court vite, mais elle se fatigue.", 1, "« mais » coordonne deux propositions."], ["Le rideau se lève ; la salle se tait.", 0, "Le point-virgule juxtapose les propositions."]] }],
  [FR + "F3"]: [{ s: 1, t: "schema", titre: "Les temps du récit sur un axe", h: 200, svg: fleche(20, 120, 385, 120) + rect(95, 108, 150, 24, `rx="12" fill="${COUL[2]}" fill-opacity=".35"`) + cercle(50, 120, 7, `fill="${COUL[1]}"`) + cercle(170, 120, 8, `fill="${COUL[0]}"`) + cercle(295, 120, 7, `fill="${COUL[3]}"`) + txt(50, 160, "avant") + txt(170, 160, "le récit") + txt(295, 160, "après"),
    pts: [[50, 82, "Plus-que-parfait", "Une action déjà finie avant le récit : « Il avait oublié sa clé. »"], [120, 82, "Imparfait", "Le décor, l'habitude, ce qui dure : « La pluie tombait. »"], [170, 60, "Passé simple", "L'action de premier plan, délimitée : « Soudain, la porte claqua. »"], [295, 82, "Conditionnel présent", "Le futur vu depuis le passé : « Il savait qu'elle reviendrait. »"]] }],
  [FR + "F4"]: [{ t: "arbre", titre: "Accorder le participe passé, question par question", n: { q: "Quel auxiliaire vois-tu devant le participe passé ?", c: [["Aucun", { r: "Accorde-le comme un adjectif, avec le nom qu'il complète.", ex: "des fenêtres ouvertes" }], ["Être", { q: "Est-ce un verbe pronominal (se laver, se dire…) ?", c: [["Non", { r: "Accorde-le avec le sujet.", ex: "Elles sont parties." }], ["Oui", { q: "« se » est-il COD, ou est-ce un verbe toujours pronominal (s'enfuir, s'évanouir…) ?", c: [["Oui", { r: "Accord.", ex: "Elle s'est lavée. Elles se sont enfuies." }], ["Non, « se » est COI ou le COD est placé après", { r: "Pas d'accord avec le sujet.", ex: "Elles se sont parlé. Elle s'est lavé les mains." }]] }]] }], ["Avoir", { q: "Y a-t-il un complément d'objet direct (COD : verbe + qui ? quoi ?) ?", c: [["Non", { r: "Pas d'accord.", ex: "Elles ont dormi." }], ["Oui", { q: "Où est le COD ?", c: [["Après le verbe", { r: "Pas d'accord.", ex: "J'ai mangé les pommes." }], ["Avant le verbe", { r: "Accorde-le avec le COD.", ex: "Les pommes que j'ai mangées." }]] }]] }]] } }],
  [FR + "F5"]: [{ s: 1, t: "tri", titre: "Retrouve la racine", cats: ["Temps (chrono)", "Vie (bio)", "Eau (aqua, hydr)", "Loin (télé)"], items: [["chronomètre", 0, "Il mesure le temps."], ["anachronisme", 0, "Un objet placé dans la mauvaise époque."], ["antibiotique", 1, "Mot à mot : contre la vie (des bactéries)."], ["amphibie", 1, "Qui vit des deux côtés, sur terre et dans l'eau."], ["hydravion", 2, "Il se pose sur l'eau."], ["aquarelle", 2, "Une peinture diluée à l'eau."], ["télescope", 3, "Il permet d'observer loin."], ["télépathie", 3, "Communiquer à distance par la pensée."]] }],
  [FR + "F6"]: [{ t: "tri", titre: "Quelle figure de style ?", cats: ["Comparaison", "Métaphore", "Personnification", "Hyperbole"], items: [["La lune est une faucille d'or.", 1, "Deux éléments rapprochés sans outil de comparaison."], ["Ses yeux brillaient comme des étoiles.", 0, "L'outil est « comme »."], ["Le vent murmure à l'oreille des arbres.", 2, "Le vent agit comme un être humain."], ["Je meurs de faim depuis mille ans.", 3, "L'exagération est évidente."], ["Il est rapide tel un éclair.", 0, "L'outil est « tel »."], ["La ville s'endort et rêve.", 2, "La ville dort et rêve comme une personne."], ["Cet élève est un puits de science.", 1, "L'image est directe, sans « comme »."]] }],
  [FR + "F7"]: [{ s: 1, t: "tri", titre: "Où est placée la caméra ?", cats: ["Point de vue interne", "Point de vue externe", "Point de vue omniscient"], items: [["Paul entendit un pas. Était-ce son père ? Son cœur battait trop fort pour qu'il réfléchisse.", 0, "On est dans la tête de Paul, et seulement là."], ["Un homme en manteau gris descendit du train, posa sa valise et regarda sa montre.", 1, "On voit la scène comme un témoin, sans rien savoir de ses pensées."], ["Paul croyait être seul. Il ignorait que Marie, au même instant, pensait à lui.", 2, "Le narrateur connaît les pensées de tous les personnages."], ["La porte s'ouvrit. Quelqu'un entra, le visage caché par un foulard.", 1, "L'identité reste inconnue : on ne voit que l'extérieur."], ["Elle sentit la colère monter. Pourquoi se taisait-il ?", 0, "On suit les sensations et les questions d'un seul personnage."]] }],
  [FR + "F8"]: [{ s: 1, t: "texte", titre: "Détective : que dit le texte sans le dire ?", consigne: "Que ressent Marc ? Le texte ne l'écrit jamais. Touche les indices.", texte: "Marc posa son sac [[sans allumer la lumière|Il reste volontairement dans le noir : il s'isole.]]. Sur la table, [[deux assiettes|Quelqu'un d'autre devrait être là.]] attendaient [[depuis la veille|Personne n'a mangé, personne n'a rangé : l'absence dure.]]. Il en rangea [[une|Il accepte que l'autre ne revienne pas.]], [[lentement|Le geste est pénible : il lui coûte.]], puis s'assit. Dehors, la pluie [[frappait|Un verbe violent : le décor reflète ses sentiments.]] les vitres. [[« Tant mieux », dit-il à voix haute.|Antiphrase possible : il parle seul, pour se convaincre.]]", note: "Interprétation : Marc souffre d'une séparation qu'il refuse d'avouer. Chaque idée doit s'appuyer sur un mot du texte." }],
  [FR + "F9"]: [{ t: "tri", titre: "Thèse, argument ou exemple ?", cats: ["Thèse", "Argument", "Exemple"], items: [["Il faut lire chaque jour.", 0, "C'est l'opinion défendue."], ["Car la lecture enrichit le vocabulaire.", 1, "C'est une raison générale."], ["Ainsi, en lisant Jules Verne, j'ai appris les mots « nautile » et « scaphandre ».", 2, "C'est un cas précis, vécu."], ["Les écrans devraient être éteints une heure avant de dormir.", 0, "C'est une prise de position."], ["En effet, leur lumière retarde l'endormissement.", 1, "Une raison qui soutient la thèse."]] }],
  [FR + "F10"]: [{ s: 2, t: "tri", titre: "Quel « je » parle ?", cats: ["Le « je » adulte qui écrit", "Le « je » enfant qui vit la scène"], items: [["Je courais vers la rivière, les poches pleines de cailloux.", 1, "L'action passée est vécue par l'enfant."], ["Je comprends aujourd'hui pourquoi ma mère se taisait.", 0, "« aujourd'hui » et le présent : c'est l'adulte qui commente."], ["Je n'ose écrire ce qui suit.", 0, "Il parle de l'acte d'écrire."], ["J'avais huit ans et j'avais peur du noir.", 1, "On est au moment de l'enfance."], ["Ma mémoire me trompe peut-être sur ce point.", 0, "L'adulte doute de ses souvenirs."]] }],
  [FR + "F11"]: [{ s: 2, t: "tri", titre: "Dénoncer de face ou par un détour ?", cats: ["Directement", "Par un détour"], items: [["Zola, « J'accuse…! », lettre ouverte dans un journal (1898)", 0, "Il nomme ceux qu'il accuse dans l'affaire Dreyfus."], ["La Fontaine, Les Animaux malades de la peste", 1, "Des animaux représentent la cour et ses injustices."], ["Voltaire, Candide", 1, "Un conte philosophique plein d'ironie."], ["Montesquieu, Lettres persanes", 1, "Des voyageurs persans imaginaires s'étonnent des mœurs françaises."], ["Hugo, discours sur la misère à l'Assemblée (1849)", 0, "Il s'adresse aux députés et demande des lois."]] }],
  [FR + "F12"]: [{ s: 1, t: "calli", titre: "Écris ton calligramme", consigne: "Un calligramme est un poème qui dessine ce qu'il dit. Écris un vers, puis choisis une forme.", ex: "Il pleut des voix de femmes comme si elles étaient mortes", note: "Le vers proposé est d'Apollinaire (« Il pleut », Calligrammes, 1918). Remplace-le par le tien." }],
  [FR + "F13"]: [{ s: 2, t: "tri", titre: "De quoi témoigne cette œuvre ?", cats: ["La Grande Guerre", "La Résistance", "La Shoah"], items: [["Remarque, À l'Ouest rien de nouveau", 0, "Un jeune soldat allemand raconte les tranchées."], ["Dorgelès, Les Croix de bois", 0, "Roman d'un ancien combattant français, 1919."], ["Éluard, « Liberté »", 1, "Poème de 1942, diffusé dans la clandestinité."], ["Vercors, Le Silence de la mer", 1, "Premier livre des Éditions de Minuit, publié clandestinement en 1942."], ["Primo Levi, Si c'est un homme", 2, "Le récit d'un déporté juif italien à Auschwitz."], ["Anne Frank, Journal", 2, "Une adolescente juive cachée à Amsterdam."]] }],
  [FR + "F14"]: [{ s: 1, t: "tri", titre: "Rêve ou cauchemar ?", cats: ["Confiance dans le progrès", "Peur du progrès"], items: [["Jules Verne, De la Terre à la Lune", 0, "L'invention ouvre l'aventure."], ["Mary Shelley, Frankenstein", 1, "La créature échappe à son créateur."], ["Orwell, 1984", 1, "La technique sert à surveiller chacun."], ["Bradbury, Fahrenheit 451", 1, "Une société d'écrans brûle les livres."], ["Jules Verne, Vingt mille lieues sous les mers", 0, "Le Nautilus émerveille, même si son capitaine inquiète."]] }],
  [FR + "F15"]: [{ t: "texte", titre: "Réécriture : tout ce qui change", consigne: "On passe de « je » à « nous » : « Je suis arrivé fatigué, j'ai posé mon sac et je me suis assis. » Touche chaque changement.", texte: "Nous [[sommes|Le verbe s'accorde avec « nous ».]] [[arrivés|Participe passé avec être : il s'accorde avec le sujet, au pluriel.]] [[fatigués|L'adjectif s'accorde aussi.]], nous [[avons posé|L'auxiliaire change. Avec avoir et un COD placé après, « posé » ne change pas.]] [[notre|Le déterminant possessif suit la personne : mon devient notre.]] sac et nous [[nous sommes assis|« assis » prend déjà un s au singulier : il ne bouge pas.]]." }],
  [FR + "F16"]: [{ t: "schema", titre: "La courbe d'un bon récit", h: 210, svg: `<path d="M20 170 L90 165 L140 120 L190 135 L260 45 L310 120 L380 140" fill="none" stroke="${COUL[0]}" stroke-width="4" stroke-linejoin="round"/>` + ligne(20, 185, 385, 185, 'stroke="currentColor" stroke-opacity=".3"') + txt(200, 204, "le temps du récit"),
    pts: [[50, 146, "Situation initiale", "Qui, où, quand. Deux ou trois phrases, à l'imparfait."], [118, 118, "Élément perturbateur", "« Soudain… » : un problème casse la routine. On passe au passé simple."], [190, 112, "Péripéties", "Le personnage essaie, échoue, recommence. Ajoute des sensations et un court dialogue."], [260, 26, "Moment le plus fort", "La tension est maximale : des phrases courtes."], [360, 118, "Situation finale", "Le problème est réglé, ou non, et le personnage a changé."]] }],
  /* ===== Physique-chimie ===== */
  [PCH + "P1"]: [{ s: 1, t: "sim", titre: "Construis un atome ou un ion", p: [{ k: "z", n: "Protons", min: 1, max: 18, v: 11 }, { k: "e", n: "Électrons", min: 0, max: 18, v: 10 }], note: "Modèle simplifié : dans la réalité, les électrons ne tournent pas sur des cercles.",
    vue: p => { const c = [Math.min(p.e, 2), Math.min(Math.max(p.e - 2, 0), 8), Math.max(p.e - 10, 0)], q = p.z - p.e; let s = cercle(200, 110, 22, `fill="${COUL[3]}"`) + txt(200, 115, p.z + "+", 'text-anchor="middle" fill="#fff" font-weight="700"'); c.forEach((n, i) => { const r = 45 + i * 28; if (!n) return; s += cercle(200, 110, r, 'fill="none" stroke="currentColor" stroke-opacity=".3"'); for (let k = 0; k < n; k++) { const a = 2 * Math.PI * k / n - 1.57; s += cercle((200 + r * Math.cos(a)).toFixed(1), (110 + r * Math.sin(a)).toFixed(1), 6, `fill="${COUL[0]}"`); } });
      return { svg: svgBox(400, 220, s), txt: [`Élément : ${ELEMENTS[p.z]}`, q === 0 ? "Autant de protons que d'électrons : c'est un atome, neutre." : q > 0 ? `Il manque ${q} électron${q > 1 ? "s" : ""} : charge ${q > 1 ? q : ""}+, c'est un ion positif (cation).` : `Il y a ${-q} électron${q < -1 ? "s" : ""} en plus : charge ${q < -1 ? -q : ""}−, c'est un ion négatif (anion).`, "Change le nombre d'électrons : le nom de l'élément ne bouge pas."] }; } }],
  [PCH + "P2"]: [{ t: "sim", titre: "Le long de l'échelle de pH", p: [{ k: "ph", n: "pH", min: 0, max: 14, pas: .5, v: 7 }], note: "Valeurs approximatives. Couleurs du papier pH (indicateur universel).",
    vue: p => { const col = ["#d7191c", "#e34a33", "#f07c3e", "#fdae61", "#fed976", "#f3e96b", "#cfe36b", "#7fc97f", "#4db39a", "#3a9fc0", "#3f7fc4", "#4a60b8", "#5a4aa8", "#5e3a96", "#4b2a7b"], x = 30 + p.ph * 24.3; const ex = [[1, "suc gastrique"], [2.5, "jus de citron, vinaigre"], [4, "jus de tomate"], [5.5, "eau de pluie, café"], [7.5, "eau pure (7), lait, sang"], [9, "eau de mer, bicarbonate"], [11, "savon"], [12.5, "eau de Javel"], [14, "déboucheur"]].find(e => p.ph <= e[0])[1];
      return { svg: svgBox(400, 100, col.map((c, i) => rect(18 + i * 24.3, 40, 24.4, 26, `fill="${c}"`)).join("") + [0, 7, 14].map(i => txt(30 + i * 24.3, 86, i)).join("") + `<polygon points="${x},38 ${x - 8},22 ${x + 8},22" fill="currentColor"/>`), txt: [p.ph < 7 ? "Solution acide" : p.ph > 7 ? "Solution basique" : "Solution neutre", "Exemple proche : " + ex + ".", p.ph < 7 ? "Plus d'ions H⁺ que d'ions HO⁻. Si tu ajoutes de l'eau, le pH monte vers 7." : p.ph > 7 ? "Plus d'ions HO⁻ que d'ions H⁺. Si tu ajoutes de l'eau, le pH descend vers 7." : "Autant d'ions H⁺ que d'ions HO⁻."] }; } }],
  [PCH + "P3"]: [{ s: 1, t: "sim", titre: "Équilibre la combustion du méthane", consigne: "Règle les nombres pour avoir autant d'atomes de chaque sorte des deux côtés.", p: [["a", "CH₄"], ["b", "O₂"], ["c", "CO₂"], ["d", "H₂O"]].map(([k, n]) => ({ k, n, min: 1, max: 4, v: 1 })),
    vue: p => { const G = [["C", p.a], ["H", 4 * p.a], ["O", 2 * p.b]], D = [p.c, 2 * p.d, 2 * p.c + p.d], ok = G.every((g, i) => g[1] === D[i]); const pet = ok && [p.a, p.b, p.c, p.d].reduce(pgcd) === 1; let s = txt(120, 18, "avant") + txt(290, 18, "après"); G.forEach(([n, x], i) => { const y = 32 + i * 34; s += txt(200, y + 17, n, 'text-anchor="middle" font-weight="700" font-size="16"') + rect(180 - x * 10, y, x * 10, 22, `rx="4" fill="${COUL[0]}"`) + rect(220, y, D[i] * 10, 22, `rx="4" fill="${COUL[2]}"`) + txt(172 - x * 10, y + 16, x, 'text-anchor="end"') + txt(228 + D[i] * 10, y + 16, D[i], 'text-anchor="start"'); });
      return { svg: svgBox(400, 140, s), txt: [`${p.a > 1 ? p.a + " " : ""}CH₄ + ${p.b > 1 ? p.b + " " : ""}O₂ → ${p.c > 1 ? p.c + " " : ""}CO₂ + ${p.d > 1 ? p.d + " " : ""}H₂O`, pet ? "Équilibré ! Aucun atome n'est perdu ni créé." : ok ? "Équilibré, mais on peut simplifier avec des nombres plus petits." : "Pas encore équilibré : compare les barres de chaque ligne."] }; } }],
  [PCH + "P4"]: [{ t: "schema", titre: "Les huit planètes", w: 640, h: 190, svg: rect(0, 0, 640, 190, 'rx="14" fill="#15173a"') + `<path d="M0 20 Q34 95 0 170 Z" fill="#ffc83d"/>` + [[60, 4, "#b9a89a"], [105, 7, "#e6c07a"], [155, 8, "#4b8fe0"], [205, 5, "#d1603d"], [290, 34, "#d9a679"], [395, 28, "#e3cb93"], [495, 17, "#9fdce0"], [580, 16, "#4468d8"]].map(([x, r, c]) => cercle(x, 95, r, `fill="${c}"`)).join("") + `<ellipse cx="395" cy="95" rx="48" ry="9" fill="none" stroke="#e3cb93" stroke-width="3"/>`, note: "Tailles et distances ne sont pas à la même échelle : à l'échelle des distances, les planètes seraient invisibles.",
    pts: [[60, 135, "Mercure", "58 millions de km du Soleil. La plus petite, sans vraie atmosphère."], [105, 135, "Vénus", "108 millions de km. La plus chaude : environ 460 °C, à cause de l'effet de serre."], [155, 135, "Terre", "150 millions de km. De l'eau liquide en surface."], [205, 135, "Mars", "228 millions de km. Sa couleur vient de la rouille (oxyde de fer)."], [290, 155, "Jupiter", "778 millions de km. La plus grande : environ 11 fois le diamètre de la Terre."], [395, 155, "Saturne", "1,4 milliard de km. Ses anneaux sont faits de glace et de roches."], [495, 135, "Uranus", "2,9 milliards de km. Elle tourne couchée sur le côté."], [580, 135, "Neptune", "4,5 milliards de km. Le Soleil l'éclaire avec quatre heures de retard."]] }],
  [PCH + "P5"]: [{ s: 1, t: "sim", titre: "Chronophotographie : un point toutes les secondes", p: [{ k: "m", n: "Mouvement", choix: ["Uniforme", "Accéléré", "Ralenti"], v: "Uniforme" }, { k: "v", n: "Vitesse moyenne", min: 9, max: 90, pas: 9, v: 36, u: "km/h" }],
    vue: p => { const n = 7, L = 350 * p.v / 90, f = { Uniforme: t => t, "Accéléré": t => t * t, Ralenti: t => 1 - (1 - t) ** 2 }[p.m]; let s = ligne(20, 60, 385, 60, 'stroke="currentColor" stroke-opacity=".3"'); for (let i = 0; i <= n; i++) s += cercle((25 + L * f(i / n)).toFixed(1), 60, 7, `fill="${COUL[0]}" fill-opacity=".85"`); const ms = p.v / 3.6;
      return { svg: svgBox(400, 90, s), txt: [`${f1(p.v)} km/h = ${f1(ms)} m/s`, `En 7 s : d = v × t = ${f1(ms)} × 7 = ${f1(ms * 7)} m.`, p.m === "Uniforme" ? "Les écarts sont égaux : la vitesse est constante." : p.m === "Accéléré" ? "Les écarts grandissent : la vitesse augmente." : "Les écarts rétrécissent : la vitesse diminue."] }; } }],
  [PCH + "P6"]: [{ s: 1, t: "sim", titre: "Dessine une force", p: [{ k: "f", n: "Valeur", min: 10, max: 60, pas: 10, v: 30, u: "N" }, { k: "s", n: "Sens et direction", choix: ["→", "←", "↑", "↓"], v: "→" }], note: "Échelle : 1 carreau pour 10 N.",
    vue: p => { const [dx, dy, d, se] = { "→": [1, 0, "horizontale", "vers la droite"], "←": [-1, 0, "horizontale", "vers la gauche"], "↑": [0, -1, "verticale", "vers le haut"], "↓": [0, 1, "verticale", "vers le bas"] }[p.s], L = p.f * 1.8; let g = ""; for (let i = 0; i <= 22; i++) g += ligne(2 + i * 18, 0, 2 + i * 18, 252, 'stroke="currentColor" stroke-opacity=".1"'); for (let i = 0; i <= 14; i++) g += ligne(0, i * 18, 400, i * 18, 'stroke="currentColor" stroke-opacity=".1"');
      return { svg: svgBox(400, 252, g + cercle(200, 126, 22, `fill="${COUL[1]}" fill-opacity=".3" stroke="${COUL[1]}"`) + fleche(200, 126, 200 + dx * L, 126 + dy * L, COUL[0]) + cercle(200, 126, 4, 'fill="currentColor"')), txt: [`Une flèche de ${p.f / 10} carreau${p.f > 10 ? "x" : ""}`, "Point d'application : le point noir.", "Direction : " + d + ".", "Sens : " + se + ".", "Valeur : " + p.f + " N."] }; } }],
  [PCH + "P7"]: [{ t: "sim", titre: "Ta masse ne change pas, ton poids oui", p: [{ k: "m", n: "Masse", min: 10, max: 100, pas: 5, v: 50, u: "kg" }, { k: "a", n: "Où es-tu ?", choix: ["Lune", "Mars", "Terre", "Jupiter"], v: "Terre" }],
    vue: p => { const G = { Lune: 1.6, Mars: 3.7, Terre: 9.8, Jupiter: 24.8 }, mx = 2480; return { svg: svgBox(400, 150, Object.entries(G).map(([n, g], i) => txt(70, 27 + i * 34, n, 'text-anchor="end"') + rect(80, 10 + i * 34, (p.m * g / mx * 240).toFixed(1), 24, `rx="4" fill="${n === p.a ? COUL[0] : GRIS}"`) + txt(88 + p.m * g / mx * 240, 27 + i * 34, f1(p.m * g) + " N", "")).join("")), txt: [`P = m × g = ${p.m} × ${f1(G[p.a])} = ${f1(p.m * G[p.a])} N`, `La masse reste ${p.m} kg partout : c'est la quantité de matière.`] }; } }],
  [PCH + "P8"]: [{ s: 1, t: "sim", titre: "Pourquoi la vitesse compte double", p: [{ k: "v", n: "Vitesse de la voiture", min: 10, max: 130, pas: 10, v: 50, u: "km/h" }], note: "Voiture de 1 000 kg. Hauteur de chute équivalente, sans frottements.",
    vue: p => { const e = v => .5 * 1000 * (v / 3.6) ** 2 / 1000, X = v => 45 + v / 130 * 335, Y = v => 180 - e(v) / 660 * 160; let d = ""; for (let v = 0; v <= 130; v += 5) d += (v ? "L" : "M") + X(v).toFixed(1) + " " + Y(v).toFixed(1); const ms = p.v / 3.6;
      return { svg: svgBox(400, 215, ligne(45, 180, 385, 180, 'stroke="currentColor" stroke-opacity=".4"') + `<path d="${d}" fill="none" stroke="${COUL[0]}" stroke-width="3"/>` + ligne(X(p.v), 180, X(p.v), Y(p.v), `stroke="${COUL[1]}" stroke-dasharray="4 4" stroke-width="2"`) + cercle(X(p.v).toFixed(1), Y(p.v).toFixed(1), 7, `fill="${COUL[1]}"`) + [0, 50, 100, 130].map(v => txt(X(v), 197, v)).join("") + txt(215, 212, "vitesse (km/h)") + txt(48, 16, "énergie cinétique (kJ)", "")), txt: [`Ec ≈ ${f1(e(p.v))} kJ`, `Le choc équivaut à une chute d'environ ${f1(ms * ms / 19.6)} m.`, p.v <= 65 ? `À ${2 * p.v} km/h, l'énergie serait 4 fois plus grande.` : `À ${f1(p.v / 2)} km/h, elle serait 4 fois plus petite.`] }; } }],
  [PCH + "P9"]: [{ t: "sim", titre: "La loi d'Ohm en direct", p: [{ k: "u", n: "Tension U", min: 0, max: 12, v: 6, u: "V" }, { k: "r", n: "Résistance R", min: 10, max: 100, pas: 10, v: 50, u: "Ω" }],
    vue: p => { const i = p.u / p.r, o = Math.min(1, p.u * i / 6); return { svg: svgBox(400, 190, rect(70, 40, 260, 120, 'rx="6" fill="none" stroke="currentColor" stroke-width="2.5"') + rect(155, 145, 90, 30, 'fill="#fff"') + txt(200, 165, p.u + " V", 'text-anchor="middle" font-weight="700"') + ligne(155, 142, 155, 178) + ligne(245, 150, 245, 170) + rect(160, 28, 80, 24, `rx="4" fill="#fff" stroke="currentColor" stroke-width="2.5"`) + rect(160, 28, 80, 24, `rx="4" fill="${COUL[1]}" fill-opacity="${o.toFixed(2)}"`) + txt(200, 20, p.r + " Ω") + fleche(270, 40, 300, 40, COUL[0]) + txt(285, 62, "I", `text-anchor="middle" font-weight="700" fill="${COUL[0]}"`)), txt: [`I = {U} = ${p.u} ÷ ${p.r} = ${f1(i * 1000)} mA`.replace("{U}", "U ÷ R"), `Puissance : P = U × I = ${f2(p.u * i)} W. Plus elle est grande, plus la résistance chauffe.`] }; } }],
  [PCH + "P10"]: [{ t: "sim", titre: "Vois un son", p: [{ k: "f", n: "Fréquence", min: 1, max: 4.7, pas: .1, v: 2.6, f: x => f1(Math.round(10 ** x / 10) * 10) + " Hz" }, { k: "a", n: "Volume", min: 1, max: 10, v: 6 }],
    vue: p => { const F = Math.round(10 ** p.f / 10) * 10, n = 1 + (p.f - 1) * 4; let d = ""; for (let x = 0; x <= 380; x += 2) d += (x ? "L" : "M") + (10 + x) + " " + (70 - p.a * 5.5 * Math.sin(x / 380 * n * 2 * Math.PI)).toFixed(1); return { svg: svgBox(400, 140, ligne(10, 70, 390, 70, 'stroke="currentColor" stroke-opacity=".25"') + `<path d="${d}" fill="none" stroke="${COUL[0]}" stroke-width="3"/>`), txt: [F < 20 ? "Infrason : tu ne l'entends pas" : F > 20000 ? "Ultrason : tu ne l'entends pas, un chien ou une chauve-souris oui" : F < 300 ? "Son grave" : F < 2000 ? "Son moyen (la voix, la musique)" : "Son aigu", "Plus la fréquence augmente, plus les vagues sont serrées. Plus le volume augmente, plus elles sont hautes.", `Dans l'air, ce son avance à environ 340 m/s, quelle que soit sa fréquence.`] }; }, note: "Dessin de principe : le nombre de vagues n'est pas à l'échelle." }],
  /* ===== SVT ===== */
  [SV + "S1"]: [{ s: 1, t: "schema", titre: "Du corps au gène : zoom avant", w: 560, h: 190, svg: cercle(75, 95, 58, `fill="${COUL[2]}" fill-opacity=".15" stroke="${COUL[2]}" stroke-width="2"`) + cercle(80, 95, 24, `fill="${COUL[0]}" fill-opacity=".3" stroke="${COUL[0]}" stroke-width="2"`) + fleche(140, 95, 170, 95) + `<path d="M205 45 Q235 95 205 145 M245 45 Q215 95 245 145" stroke="${COUL[0]}" stroke-width="15" stroke-linecap="round" fill="none"/>` + fleche(265, 95, 295, 95) + (() => { let s = ""; for (let i = 0; i <= 24; i++) { const x = 305 + i * 10, a = i * .55, y = 28 * Math.sin(a); s += ligne(x, 95 - y, x, 95 + y, `stroke="${i > 9 && i < 17 ? COUL[1] : "#9a9ab0"}" stroke-width="3"`) + cercle(x, (95 - y).toFixed(1), 4, `fill="${COUL[0]}"`) + cercle(x, (95 + y).toFixed(1), 4, `fill="${COUL[2]}"`); } return s; })(),
    pts: [[45, 52, "La cellule", "Presque toutes tes cellules contiennent un noyau avec toute ton information génétique."], [80, 95, "Le noyau", "Il renferme 46 chromosomes."], [225, 28, "Le chromosome", "Un filament d'ADN très enroulé, visible quand la cellule se divise."], [345, 45, "L'ADN", "Une molécule en double hélice, comme une échelle vrillée."], [435, 45, "Le gène", "Une portion d'ADN (en orange) qui participe à un caractère, comme le groupe sanguin."]] }],
  [SV + "S2"]: [{ s: 2, t: "sim", titre: "Calcule les groupes sanguins possibles", p: [{ k: "a", n: "Parent 1", choix: ["AA", "AO", "BB", "BO", "AB", "OO"], v: "AO" }, { k: "b", n: "Parent 2", choix: ["AA", "AO", "BB", "BO", "AB", "OO"], v: "BO" }],
    vue: p => { const gr = (x, y) => { const s = [x, y].sort().join(""); return s === "OO" ? "O" : s === "AB" ? "AB" : s.includes("A") ? "A" : "B"; }, n = {}; let s = ""; [0, 1].forEach(i => { s += txt(200 + i * 80, 28, p.a[i], 'text-anchor="middle" font-weight="700" font-size="17"') + txt(140, 72 + i * 56, p.b[i], 'text-anchor="middle" font-weight="700" font-size="17"'); [0, 1].forEach(j => { const g = gr(p.a[i], p.b[j]); n[g] = (n[g] || 0) + 25; s += rect(162 + i * 80, 40 + j * 56, 76, 52, `rx="8" fill="${{ A: COUL[0], B: COUL[2], AB: COUL[1], O: "#9a9ab0" }[g]}" fill-opacity=".2"`) + txt(200 + i * 80, 63 + j * 56, [p.a[i], p.b[j]].sort().join(""), 'text-anchor="middle" font-weight="700"') + txt(200 + i * 80, 81 + j * 56, "groupe " + g); }); });
      return { svg: svgBox(400, 160, s), txt: ["Pour chaque enfant : " + Object.entries(n).map(([g, k]) => `${k} % groupe ${g}`).join(", "), "A et B sont dominants sur O. A et B s'expriment ensemble (AB).", "Ce sont des chances pour chaque naissance, pas une répartition garantie."] }; } }],
  [SV + "S3"]: [{ s: 1, t: "sim", titre: "La sélection naturelle à l'œuvre", consigne: "Des papillons clairs et sombres vivent sur des arbres. Les oiseaux mangent ceux qu'ils voient le mieux.", p: [{ k: "m", n: "Couleur des troncs", choix: ["Clairs", "Sombres"], v: "Sombres" }, { k: "g", n: "Générations", min: 0, max: 20, v: 0 }], note: "Simulation très simplifiée, inspirée de la phalène du bouleau en Angleterre.",
    vue: p => { let q = .1; if (p.m === "Clairs") q = .5; for (let i = 0; i < p.g; i++) { const w = p.m === "Sombres" ? 1.35 : 1 / 1.35; q = q * w / (q * w + 1 - q); } const n = Math.round(q * 40); let s = rect(0, 0, 400, 150, `rx="12" fill="${p.m === "Sombres" ? "#6b625c" : "#e9e4d8"}"`); for (let i = 0; i < 40; i++) { const x = 30 + (i % 10) * 38, y = 25 + Math.floor(i / 10) * 33, c = (i * 17) % 40 < n ? "#2e2a28" : "#fbf8ef"; s += `<path d="M${x} ${y} l-11 -8 v16 z M${x} ${y} l11 -8 v16 z" fill="${c}" stroke="#8a8078" stroke-width=".7"/>`; }
      return { svg: svgBox(400, 150, s), txt: [`Génération ${p.g} : ${Math.round(q * 100)} % de papillons sombres`, p.m === "Sombres" ? "Sur des troncs sombres, les papillons sombres sont cachés : ils survivent et se reproduisent davantage." : "Sur des troncs clairs, ce sont les papillons clairs qui sont avantagés.", "Aucun papillon ne change de couleur : c'est la population qui change."] }; } }],
  [SV + "S4"]: [{ s: 1, t: "tri", titre: "Quelle défense entre en action ?", cats: ["Barrière naturelle", "Réaction rapide", "Réaction ciblée"], items: [["La peau empêche les microbes d'entrer.", 0, "C'est la première ligne de défense."], ["Un phagocyte avale une bactérie.", 1, "La phagocytose commence en quelques heures, contre n'importe quel microbe."], ["Des anticorps se fixent sur un virus précis.", 2, "Ils sont produits par des cellules issues des lymphocytes B."], ["Les larmes nettoient l'œil.", 0, "Elles contiennent aussi une substance antibactérienne."], ["Un lymphocyte T détruit une cellule infectée.", 2, "Il reconnaît une cible bien définie."], ["La plaie devient rouge, chaude et gonflée.", 1, "C'est l'inflammation : elle attire les phagocytes."]] }],
  [SV + "S5"]: [{ t: "schema", titre: "Tu touches une casserole brûlante : l'arc réflexe", w: 480, h: 230, svg: boiteS(20, 160, 110, "Peau (main)", 1) + boiteS(185, 95, 120, "Moelle épinière", 0) + boiteS(350, 160, 110, "Muscle du bras", 3) + boiteS(185, 8, 120, "Cerveau", 2) + fleche(110, 158, 184, 125) + fleche(306, 125, 372, 158) + fleche(245, 94, 245, 54, COUL[2]),
    pts: [[75, 215, "Récepteur", "Des récepteurs de la peau détectent la chaleur."], [135, 128, "Nerf sensitif", "Il transmet un message électrique vers la moelle épinière."], [245, 152, "Centre nerveux", "La moelle épinière répond tout de suite, sans attendre le cerveau."], [355, 128, "Nerf moteur", "Il porte l'ordre de contraction."], [405, 215, "Effecteur", "Le muscle se contracte : ta main se retire."], [268, 74, "Le cerveau, un instant plus tard", "Tu ressens la douleur après avoir déjà retiré la main."]] }],
  [SV + "S6"]: [{ t: "schema", titre: "Le voyage d'un sandwich", h: 330, svg: `<g fill="none" stroke-linecap="round"><path d="M200 38 V95" stroke="${COUL[1]}" stroke-width="13"/><path d="M200 95 C235 92 262 112 246 142 C234 164 202 162 194 146" stroke="${COUL[1]}" stroke-width="26"/><path d="M192 150 C150 170 160 185 200 184 S256 200 208 208 S156 224 200 230 S246 240 206 250" stroke="${COUL[0]}" stroke-width="13"/><path d="M150 262 V184 C150 164 262 164 268 184 V256 C268 280 222 272 210 296" stroke="${COUL[2]}" stroke-width="14" stroke-opacity=".7"/></g>` + cercle(200, 28, 14, `fill="${COUL[3]}"`),
    pts: [[165, 28, "Bouche", "Les dents broient. La salive commence à découper l'amidon du pain."], [168, 72, "Œsophage", "Il pousse les aliments vers l'estomac."], [285, 126, "Estomac", "Il brasse les aliments. L'acide et les enzymes attaquent les protéines du jambon."], [205, 212, "Intestin grêle", "Fin de la digestion, puis les nutriments passent dans le sang à travers les villosités."], [295, 220, "Gros intestin", "Il récupère l'eau. Le microbiote y digère les fibres."]] }],
  [SV + "S7"]: [{ s: 1, t: "sim", titre: "Le cycle, jour par jour", p: [{ k: "j", n: "Jour du cycle", min: 1, max: 28, v: 1 }], note: "Repères moyens pour un cycle de 28 jours. Les cycles sont souvent plus courts, plus longs ou irréguliers.",
    vue: p => { const ep = j => j <= 5 ? 10 - 1.4 * (j - 1) : j <= 14 ? 4 + (j - 5) * .75 : Math.min(12, 10.7 + (j - 14) * .15); let s = ""; for (let j = 1; j <= 28; j++) { const e = ep(j) * 9; s += rect(14 + j * 12.6, (130 - e).toFixed(1), 10, e.toFixed(1), `rx="3" fill="${j === p.j ? COUL[0] : j <= 5 ? COUL[3] : GRIS}"`); } s += ligne(14, 131, 382, 131, 'stroke="currentColor" stroke-opacity=".4"') + cercle(14 + 14 * 12.6 + 5, 18, 7, `fill="${COUL[1]}"`) + txt(14 + 14 * 12.6 + 18, 23, "ovulation", "") + [1, 7, 14, 21, 28].map(j => txt(19 + j * 12.6, 148, j)).join("");
      return { svg: svgBox(400, 155, s), txt: [`Jour ${p.j} : ${p.j <= 5 ? "les règles" : p.j < 13 ? "un ovule mûrit dans l'ovaire" : p.j <= 15 ? "autour de l'ovulation" : "l'utérus est prêt à accueillir un embryon"}`, p.j <= 5 ? "La muqueuse de l'utérus s'élimine." : p.j < 13 ? "Les œstrogènes font épaissir la muqueuse de l'utérus." : p.j <= 15 ? "Un ovaire libère un ovule. Un pic d'hormones venues du cerveau déclenche l'ovulation." : "La progestérone maintient la muqueuse. Sans embryon, elle chute et un nouveau cycle commence.", "Les barres montrent l'épaisseur de la muqueuse."] }; } }],
  [SV + "S8"]: [{ s: 1, t: "sim", titre: "Le CO₂ dans l'air depuis 1960", p: [{ k: "a", n: "Année", min: 1960, max: 2020, pas: 10, v: 1960, f: x => String(x) }], note: "Moyennes annuelles arrondies, observatoire de Mauna Loa (Hawaï). ppm : parties par million.",
    vue: p => { const D = { 1960: 317, 1970: 326, 1980: 339, 1990: 354, 2000: 370, 2010: 390, 2020: 414 }, X = a => 50 + (a - 1960) / 60 * 325, Y = v => 160 - (v - 280) / 150 * 135; return { svg: svgBox(400, 190, [280, 330, 380, 430].map(v => ligne(50, Y(v), 385, Y(v), 'stroke="currentColor" stroke-opacity=".12"') + txt(44, Y(v) + 4, v, 'text-anchor="end"')).join("") + `<polyline points="${Object.entries(D).map(([a, v]) => X(+a).toFixed(1) + "," + Y(v).toFixed(1)).join(" ")}" fill="none" stroke="${COUL[0]}" stroke-width="3"/>` + cercle(X(p.a).toFixed(1), Y(D[p.a]).toFixed(1), 7, `fill="${COUL[1]}"`) + [1960, 1980, 2000, 2020].map(a => txt(X(a), 180, a)).join("") + txt(55, 18, "CO₂ (ppm)", "")), txt: [`${p.a} : environ ${D[p.a]} ppm`, `Soit ${Math.round((D[p.a] - 280) / 280 * 100)} % de plus qu'avant la révolution industrielle (environ 280 ppm).`, "Repère : l'axe vertical commence à 280, pas à 0."] }; } }],
  [SV + "S9"]: [{ t: "sim", titre: "Et si on retirait une espèce ?", p: [{ k: "e", n: "On retire", choix: ["Rien", "Herbe", "Lapin", "Renard"], v: "Rien" }], note: "Modèle simplifié : dans un vrai milieu, chaque animal a plusieurs proies et prédateurs.",
    vue: p => { const T = { Rien: [40, 26, 13, "Un équilibre", "Chaque niveau dépend de celui d'en dessous."], Herbe: [0, 5, 3, "Tout s'effondre", "Sans producteurs, les lapins n'ont plus de nourriture, puis les renards non plus."], Lapin: [50, 0, 4, "L'herbe gagne, les renards perdent", "Les renards doivent trouver d'autres proies ou partir."], Renard: [14, 46, 0, "Trop de lapins", "Sans prédateur, les lapins se multiplient, broutent toute l'herbe… et finissent par manquer de nourriture."] }[p.e]; return { svg: svgBox(400, 150, ["Herbe", "Lapins", "Renards"].map((n, i) => txt(80, 32 + i * 48, n, 'text-anchor="end"') + rect(92, 12 + i * 48, T[i] * 5.4, 30, `rx="5" fill="${COUL[[2, 1, 3][i]]}"`) + (T[i] ? "" : txt(98, 32 + i * 48, "absent", ""))).join("")), txt: [T[3], T[4]] }; } }],
  [SV + "S10"]: [{ t: "carte", fond: "monde", titre: "Séismes et volcans célèbres", consigne: "Regarde où ils se trouvent : la plupart dessinent le bord des plaques.", hors: "",
    pts: [["tohoku", "Japon, 2011 (séisme)", "Magnitude 9,1. Le tsunami provoque l'accident nucléaire de Fukushima."], ["chili", "Chili, 1960 (séisme)", "Magnitude 9,5 : le plus puissant jamais mesuré. Zone de subduction."], ["sumatra", "Sumatra, 2004 (séisme)", "Le tsunami fait plus de 220 000 morts autour de l'océan Indien."], ["haiti", "Haïti, 2010 (séisme)", "Magnitude 7,0. Un bilan très lourd : constructions fragiles et population dense."], ["turquie", "Turquie, 2023 (séisme)", "Magnitude 7,8. Deux plaques coulissent l'une contre l'autre."], ["vesuve", "Vésuve, 79 (volcan)", "Éruption explosive qui ensevelit Pompéi."], ["pelee", "Montagne Pelée, 1902 (volcan)", "Une nuée ardente détruit Saint-Pierre, en Martinique."], ["fournaise", "Piton de la Fournaise (volcan)", "Volcan effusif de La Réunion, au milieu d'une plaque : c'est un point chaud."], ["islande", "Islande (volcans)", "Ici, deux plaques s'écartent : la dorsale est visible à la surface."]] },
    { s: 1, t: "schema", titre: "Coupe d'un volcan", h: 230, svg: `<polygon points="60,190 175,60 225,60 340,190" fill="${COUL[1]}" fill-opacity=".22" stroke="currentColor" stroke-width="1.5"/><path d="M200 215 V62" stroke="${COUL[3]}" stroke-width="13"/><path d="M200 62 C205 36 235 40 250 24 M200 62 C195 36 165 40 150 24" stroke="${COUL[3]}" stroke-width="3" fill="none"/><path d="M222 60 L285 128" stroke="${COUL[3]}" stroke-width="6"/><ellipse cx="200" cy="212" rx="78" ry="16" fill="${COUL[3]}"/>`,
      pts: [[95, 212, "Chambre magmatique", "Le magma s'y accumule. Il contient des gaz, comme une boisson gazeuse."], [200, 135, "Cheminée", "Le magma remonte par ce conduit quand la pression augmente."], [170, 60, "Cratère", "L'ouverture par laquelle sortent gaz, cendres et lave."], [285, 112, "Coulée de lave", "Lave fluide : éruption effusive. Lave visqueuse : elle bouche le cratère et l'éruption est explosive."]] }],
  /* ===== Technologie ===== */
  [TE + "T1"]: [{ s: 1, t: "tri", titre: "Une trottinette électrique : range chaque phrase", cats: ["Fonction d'usage", "Fonction d'estime", "Fonction technique", "Contrainte"], items: [["Se déplacer en ville sans effort", 0, "C'est le service rendu à l'utilisateur."], ["Une peinture mate à la mode", 1, "Ce qui plaît, sans améliorer le service."], ["Freiner la roue", 2, "Une action interne nécessaire. Une solution : un frein à disque."], ["Ne pas dépasser 25 km/h", 3, "Imposé par la réglementation."], ["Stocker l'énergie électrique", 2, "Une solution : une batterie lithium-ion."], ["Coûter moins de 400 €", 3, "Une limite de prix fixée au départ."]] }],
  [TE + "T2"]: [{ t: "tri", titre: "Quelle famille de matériaux ?", cats: ["Métaux", "Plastiques", "Bois et fibres naturelles", "Verres et céramiques"], items: [["Le cuivre d'un câble", 0, "Il conduit très bien l'électricité."], ["Une bouteille en PET", 1, "Légère, moulable et recyclable."], ["Le carton d'emballage", 2, "Il vient du bois."], ["Une tasse en porcelaine", 3, "Dure, mais elle casse au choc."], ["Le cadre en aluminium d'un vélo", 0, "Léger et résistant à la corrosion."], ["Une planche de chêne", 2, "Renouvelable et isolante."]] }],
  [TE + "T3"]: [{ s: 2, t: "tri", titre: "Portail automatique : information ou énergie ?", cats: ["Chaîne d'information", "Chaîne d'énergie"], items: [["Le badge détecte la voiture.", 0, "Acquérir."], ["La carte électronique décide d'ouvrir.", 0, "Traiter."], ["Le voyant orange clignote.", 0, "Communiquer."], ["Le secteur fournit l'électricité.", 1, "Alimenter."], ["Le relais laisse passer le courant.", 1, "Distribuer."], ["Le moteur tourne.", 1, "Convertir l'énergie électrique en énergie mécanique."], ["La crémaillère entraîne le portail.", 1, "Transmettre."]] }],
  [TE + "T4"]: [{ s: 1, t: "schema", titre: "Dans une centrale thermique", w: 560, h: 200, svg: boiteS(15, 90, 110, "Chaudière", 3) + boiteS(165, 90, 100, "Turbine", 0) + boiteS(305, 90, 110, "Alternateur", 1) + boiteS(450, 90, 95, "Réseau", 2) + fleche(126, 112, 164, 112) + fleche(266, 112, 304, 112) + fleche(416, 112, 449, 112) + `<path d="M215 136 V175 H70 V138" fill="none" stroke="${COUL[2]}" stroke-width="2.5" stroke-dasharray="6 5"/>`,
    pts: [[70, 64, "Produire de la vapeur", "La chaleur vient du gaz, du charbon ou de la fission de l'uranium. Elle transforme l'eau en vapeur."], [215, 64, "Turbine", "La vapeur sous pression la fait tourner, comme le vent un moulin."], [360, 64, "Alternateur", "Il convertit l'énergie mécanique en énergie électrique."], [497, 64, "Réseau", "Un transformateur élève la tension, puis les lignes transportent l'électricité."], [145, 175, "Retour de l'eau", "La vapeur est refroidie, redevient liquide et repart vers la chaudière."]] }],
  [TE + "T5"]: [{ s: 1, t: "sim", titre: "Fais tourner l'algorithme du ventilateur", p: [{ k: "t", n: "Température mesurée", min: 15, max: 35, v: 22, u: "°C" }, { k: "s", n: "Seuil réglé", min: 20, max: 30, v: 25, u: "°C" }],
    vue: p => { const on = p.t > p.s, v = COUL[0]; return { svg: svgBox(400, 215, boiteS(125, 6, 150, "Lire la température") + ligne(200, 50, 200, 66) + `<polygon points="200,66 292,104 200,142 108,104" fill="${COUL[1]}" fill-opacity=".18" stroke="${COUL[1]}" stroke-width="1.5"/>` + txt(200, 109, `${p.t} > ${p.s} ?`) + `<path d="M108 104 H70 V165" fill="none" stroke="${on ? v : GRIS}" stroke-width="${on ? 4 : 2}"/><path d="M292 104 H330 V165" fill="none" stroke="${on ? GRIS : v}" stroke-width="${on ? 2 : 4}"/>` + txt(88, 97, "oui") + txt(312, 97, "non") + rect(15, 165, 110, 40, `rx="10" fill="${on ? v : GRIS}"`) + rect(275, 165, 110, 40, `rx="10" fill="${on ? GRIS : v}"`) + txt(70, 190, "MARCHE", `text-anchor="middle" fill="${on ? "#fff" : "#444"}"`) + txt(330, 190, "ARRÊT", `text-anchor="middle" fill="${on ? "#444" : "#fff"}"`)), txt: [on ? "Le ventilateur tourne" : "Le ventilateur est arrêté", p.t === p.s ? "Cas limite : la température est égale au seuil. Avec « > », la réponse est non. Avec « ≥ », ce serait oui !" : `La condition « température > ${p.s} » est ${on ? "vraie" : "fausse"}.`] }; } }],
  [TE + "T6"]: [{ t: "schema", titre: "De ta tablette au serveur", w: 580, h: 170, svg: boiteS(10, 65, 90, "Tablette", 0) + boiteS(150, 65, 90, "Box", 1) + boiteS(300, 65, 110, "Internet", 2) + boiteS(470, 65, 100, "Serveur", 3) + ligne(100, 87, 150, 87, 'stroke="currentColor" stroke-width="2" stroke-dasharray="4 5"') + fleche(240, 87, 299, 87) + fleche(410, 87, 469, 87),
    pts: [[55, 40, "Tablette", "Elle demande une page. Elle a une adresse IP sur ton réseau local."], [125, 125, "Wi-Fi", "Une liaison sans fil, par ondes radio."], [195, 40, "Box", "Elle contient un routeur, qui relie le réseau de la maison à Internet."], [355, 40, "Internet", "Des milliers de routeurs. Les paquets peuvent prendre des chemins différents."], [520, 40, "Serveur", "Un ordinateur qui envoie la page, découpée en paquets numérotés."]] }],
  [TE + "T7"]: [{ s: 1, t: "tri", titre: "Modéliser, simuler ou prototyper ?", cats: ["Modéliser", "Simuler", "Prototyper"], items: [["Dessiner la pièce en 3D sur ordinateur", 0, "On crée une représentation de l'objet."], ["Faire calculer où le support va plier", 1, "On teste le modèle sans rien fabriquer."], ["Imprimer la pièce en 3D pour l'essayer", 2, "On fabrique un premier objet réel."], ["Faire un croquis coté à la main", 0, "C'est aussi un modèle, plus rapide."], ["Lancer le programme sur un robot virtuel", 1, "On vérifie l'algorithme à l'écran."], ["Mesurer la masse de la coque découpée", 2, "On compare l'objet réel au cahier des charges."]] }],
  /* ===== Mathématiques ===== */
  [MA + "M1"]: [{ s: 1, t: "sim", titre: "Additionner deux fractions", p: [{ k: "a", n: "Première fraction : 1 sur", min: 2, max: 6, v: 2 }, { k: "b", n: "Deuxième fraction : 1 sur", min: 2, max: 6, v: 3 }],
    vue: p => { const m = p.a * p.b / pgcd(p.a, p.b), x = m / p.a, y = m / p.b, L = 360; let s = ""; const barre = (yy, n, k, c, d = 0) => { for (let i = 0; i < n; i++) s += rect((20 + i * L / n).toFixed(1), yy, (L / n - 2).toFixed(1), 28, `rx="3" fill="${i >= d && i < d + k ? c : GRIS}" ${i >= d && i < d + k ? "" : 'fill-opacity=".5"'}`); }; barre(8, p.a, 1, COUL[0]); barre(46, p.b, 1, COUL[1]); barre(98, m, x, COUL[0]); for (let i = x; i < x + y; i++) s += rect((20 + i * L / m).toFixed(1), 98, (L / m - 2).toFixed(1), 28, `rx="3" fill="${COUL[1]}"`); const g = pgcd(x + y, m);
      return { svg: svgBox(400, 135, s), txt: [`1/${p.a} + 1/${p.b} = ${x}/${m} + ${y}/${m} = ${x + y}/${m}${g > 1 ? ` = ${(x + y) / g === m / g ? 1 : (x + y) / g + "/" + m / g}` : ""}`, `Même découpage pour les deux barres : ${m} parts.`] }; } }],
  [MA + "M10"]: [{ s: 1, t: "sim", titre: "Pente et ordonnée à l'origine", p: [{ k: "a", n: "a (pente)", min: -3, max: 3, pas: .5, v: 1 }, { k: "b", n: "b (ordonnée à l'origine)", min: -4, max: 4, v: 2 }],
    vue: p => { const X = x => 200 + x * 25, Y = y => 125 - y * 20; let s = ""; for (let i = -7; i <= 7; i++) s += ligne(X(i), 5, X(i), 245, 'stroke="currentColor" stroke-opacity=".1"'); for (let i = -6; i <= 6; i++) s += ligne(25, Y(i), 375, Y(i), 'stroke="currentColor" stroke-opacity=".1"'); s += fleche(25, 125, 378, 125) + fleche(200, 245, 200, 4) + txt(372, 118, "x") + txt(212, 14, "y") + txt(X(1), 141, "1") + txt(190, Y(1) + 4, "1"); const c = `clip${Math.abs(p.a * 2)}${p.b + 4}`; s += `<clipPath id="${c}"><rect x="25" y="5" width="350" height="240"/></clipPath><g clip-path="url(#${c})">` + ligne(X(-7), Y(-7 * p.a + p.b), X(7), Y(7 * p.a + p.b), `stroke="${COUL[0]}" stroke-width="3.5"`) + ligne(X(0), Y(p.b), X(1), Y(p.b), `stroke="${COUL[2]}" stroke-width="3"`) + ligne(X(1), Y(p.b), X(1), Y(p.b + p.a), `stroke="${COUL[2]}" stroke-width="3"`) + "</g>" + cercle(X(0), Y(p.b), 6, `fill="${COUL[1]}"`); const aa = p.a === 0 ? "" : (p.a === 1 ? "" : p.a === -1 ? "−" : f1(p.a).replace("-", "−")) + "x", bb = p.b === 0 ? (p.a ? "" : "0") : p.a ? (p.b > 0 ? " + " + p.b : " − " + -p.b) : String(p.b).replace("-", "−");
      return { svg: svgBox(400, 250, s), txt: [`f(x) = ${aa}${bb}`, p.a > 0 ? "La droite monte." : p.a < 0 ? "La droite descend." : "La droite est horizontale : la fonction est constante.", `Point orange : f(0) = ${String(p.b).replace("-", "−")}. ` + (p.b ? "" : "La droite passe par l'origine : la fonction est linéaire.")] }; } }],
  [MA + "M11"]: [{ t: "sim", titre: "L'égalité de Pythagore en carrés", p: [{ k: "b", n: "AB", min: 2, max: 6, v: 3 }, { k: "c", n: "AC", min: 2, max: 6, v: 4 }],
    vue: p => { const u = 15, ax = 150, ay = 150, B = [ax, ay - p.b * u], C = [ax + p.c * u, ay], dx = C[0] - B[0], dy = C[1] - B[1]; const h2 = p.b ** 2 + p.c ** 2, r = Math.sqrt(h2), e = Number.isInteger(r); const s = rect(ax - p.b * u, ay - p.b * u, p.b * u, p.b * u, `fill="${COUL[0]}" fill-opacity=".25" stroke="${COUL[0]}"`) + rect(ax, ay, p.c * u, p.c * u, `fill="${COUL[1]}" fill-opacity=".25" stroke="${COUL[1]}"`) + `<polygon points="${B} ${C} ${C[0] + dy},${C[1] - dx} ${B[0] + dy},${B[1] - dx}" fill="${COUL[2]}" fill-opacity=".25" stroke="${COUL[2]}"/><polygon points="${ax},${ay} ${B} ${C}" fill="#fff" stroke="currentColor" stroke-width="2.5"/>` + rect(ax, ay - 9, 9, 9, 'fill="none" stroke="currentColor"') + txt(ax - 10, ay + 15, "A", 'font-weight="700"') + txt(B[0] - 12, B[1] - 4, "B", 'font-weight="700"') + txt(C[0] + 5, C[1] + 15, "C", 'font-weight="700"') + txt(ax - p.b * u / 2, ay - p.b * u / 2 + 5, p.b ** 2) + txt(ax + p.c * u / 2, ay + p.c * u / 2 + 5, p.c ** 2) + txt((B[0] + C[0] + dy) / 2, (B[1] + C[1] - dx) / 2 + 5, h2);
      return { svg: svgBox(400, 250, `<g transform="translate(20 0)">${s}</g>`), txt: [`BC² = AB² + AC² = ${p.b ** 2} + ${p.c ** 2} = ${h2}`, `BC = √${h2} ${e ? "= " + r : "≈ " + f2(r)}`] }; } }],
  [MA + "M12"]: [{ t: "sim", titre: "Fais glisser M sur [AB]", p: [{ k: "k", n: "AM", min: 1, max: 9, v: 4, u: "cm" }], note: "Les droites (MN) et (BC) sont parallèles. AB = 10 cm, AC = 8 cm, BC = 12 cm.",
    vue: p => { const A = [150, 22], B = [40, 205], C = [345, 205], k = p.k / 10, P = (Q) => [A[0] + (Q[0] - A[0]) * k, A[1] + (Q[1] - A[1]) * k].map(x => +x.toFixed(1)), M = P(B), N = P(C), g = 'font-weight="700" font-size="15"'; return { svg: svgBox(400, 230, `<polygon points="${A} ${B} ${C}" fill="${GRIS}" fill-opacity=".35" stroke="currentColor" stroke-width="2"/><polygon points="${A} ${M} ${N}" fill="${COUL[0]}" fill-opacity=".25" stroke="${COUL[0]}" stroke-width="3"/>` + txt(A[0] - 5, 16, "A", g) + txt(B[0] - 16, 220, "B", g) + txt(C[0] + 6, 220, "C", g) + txt(M[0] - 20, M[1] + 5, "M", g) + txt(N[0] + 8, N[1] + 5, "N", g)), txt: [`AM/AB = AN/AC = MN/BC = ${f1(k)}`, `AN = 8 × ${f1(k)} = ${f1(8 * k)} cm`, `MN = 12 × ${f1(k)} = ${f1(12 * k)} cm`] }; } }],
  [MA + "M13"]: [{ t: "sim", titre: "Change l'angle, regarde les rapports", p: [{ k: "a", n: "Angle au point B", min: 10, max: 75, pas: 5, v: 35, u: "°" }],
    vue: p => { const t = p.a * Math.PI / 180, L = 190, B = [70, 205], A = [70 + L * Math.cos(t), 205], C = [A[0], 205 - L * Math.sin(t)], g = 'font-weight="700" font-size="15"'; const r = [A, C].map(q => q.map(x => +x.toFixed(1))); return { svg: svgBox(400, 235, ligne(...B, ...r[0], `stroke="${COUL[2]}" stroke-width="4"`) + ligne(...r[0], ...r[1], `stroke="${COUL[1]}" stroke-width="4"`) + ligne(...B, ...r[1], `stroke="${COUL[0]}" stroke-width="4"`) + rect(r[0][0] - 10, 195, 10, 10, 'fill="none" stroke="currentColor"') + txt(56, 220, "B", g) + txt(r[0][0] + 6, 222, "A", g) + txt(r[1][0] + 6, r[1][1] + 2, "C", g) + rect(262, 30, 12, 12, `rx="3" fill="${COUL[0]}"`) + txt(280, 40, "hypoténuse BC", "") + rect(262, 50, 12, 12, `rx="3" fill="${COUL[1]}"`) + txt(280, 60, "côté opposé AC", "") + rect(262, 70, 12, 12, `rx="3" fill="${COUL[2]}"`) + txt(280, 80, "côté adjacent AB", "")), txt: [`Angle de ${p.a}°`, `cos = AB/BC ≈ ${f2(Math.cos(t))}`, `sin = AC/BC ≈ ${f2(Math.sin(t))}`, `tan = AC/AB ≈ ${f2(Math.tan(t))}`] }; } }]
};


/* Images d'illustration (23/12/2026), copiées dans images/ depuis Wikimedia Commons. Licence vérifiée sur chaque page. */
const DP = "Domaine public, via Wikimedia Commons.";
const IMAGES_FICHES = {
  [HG + "H1"]: { s: 0, titre: "Dans une tranchée de la Somme, juillet 1916", src: "h1-somme.jpg", alt: "Photographie en noir et blanc : un soldat britannique surveille depuis une tranchée boueuse pendant que d'autres dorment.", credit: "John Warwick Brooke, 1916. " + DP, q: [["Que font les soldats ?", "Un seul veille. Les autres dorment à même la terre, épuisés."], ["Qu'est-ce que la photo ne montre pas ?", "Le bruit, l'odeur, la peur et les blessés. Une photo d'armée est aussi un choix : l'auteur est photographe officiel."]] },
  [HG + "H3"]: { s: 2, titre: "Le débarquement en Normandie, 6 juin 1944", src: "h3-debarquement.jpg", alt: "Des soldats américains sortent d'une barge et avancent dans l'eau vers une plage.", credit: "Robert F. Sargent, garde-côtes des États-Unis. " + DP, q: [["Où se trouve le photographe ?", "Dans la barge, derrière les soldats : on voit la plage comme eux."], ["Pourquoi les hommes sont-ils si vulnérables ?", "Ils avancent à découvert, dans l'eau, avec un équipement lourd."]] },
  [HG + "H4"]: { s: 2, titre: "Charles de Gaulle, chef de la France libre", src: "h4-de-gaulle.jpg", alt: "Portrait en noir et blanc du général de Gaulle en uniforme.", credit: "Office of War Information, vers 1942. " + DP, q: [["À quoi sert ce portrait officiel ?", "Diffusé par les Alliés, il présente de Gaulle comme un chef militaire légitime, face au régime de Vichy."]] },
  [HG + "H6"]: { s: 1, titre: "La construction du mur de Berlin, 1961", src: "h6-mur.jpg", alt: "Des ouvriers est-allemands, avec des grues, construisent une portion courbe du mur de Berlin.", credit: "National Archives (États-Unis), 20 novembre 1961. " + DP, q: [["Qui construit le mur, et contre qui ?", "La RDA, pour empêcher ses propres habitants de fuir vers l'Ouest."]] },
  [HG + "E1"]: { s: 0, titre: "La Déclaration des droits de l'homme et du citoyen, 1789", src: "e1-declaration.jpg", alt: "Tableau représentant la Déclaration sur deux tables de pierre, entourées de deux figures allégoriques.", credit: "Peinture attribuée à Jean-Jacques-François Le Barbier. " + DP, q: [["À quoi ressemblent les deux tables ?", "Aux Tables de la Loi de Moïse : le peintre donne au texte un caractère sacré."], ["Quels symboles reconnais-tu ?", "Les chaînes brisées, le faisceau et le bonnet rouge de la liberté."]] },
  [HG + "G1"]: { s: 1, titre: "Paris, une métropole la nuit", src: "g1-paris.jpg", alt: "Vue panoramique de Paris à la tombée de la nuit.", credit: "Benh Lieu Song, 2008, CC BY-SA 4.0, via Wikimedia Commons (image réduite).", q: [["Quels signes montrent une forte densité ?", "Les immeubles serrés, les grands axes éclairés et un tissu urbain qui continue jusqu'à l'horizon."]] },
  [FR + "F6"]: { s: 0, titre: "Une personnification en image", src: "f6-hokusai.jpg", alt: "Estampe japonaise : une vague géante menace des barques, le mont Fuji au loin.", credit: "Hokusai, La Grande Vague de Kanagawa, vers 1831. " + DP, q: [["À quoi ressemble l'écume ?", "À des griffes. Une phrase possible : « La vague tend ses griffes vers les pêcheurs. »"], ["Trouve une hyperbole pour décrire la scène.", "Par exemple : « Une montagne d'eau allait avaler le monde. »"]] },
  [FR + "F8"]: { s: 0, titre: "Un tableau qui ne dit pas tout", src: "f8-vermeer.jpg", alt: "Une femme en bleu lit une lettre, debout, près d'une table.", credit: "Johannes Vermeer, La Femme en bleu lisant une lettre, vers 1662-1663. " + DP, q: [["Que sait-on, et que suppose-t-on ?", "On sait qu'elle lit une lettre. On suppose qu'elle est émue : lèvres entrouvertes, mains serrées sur la feuille."], ["Quel objet peut évoquer un absent ?", "La carte au mur et la chaise vide font penser à quelqu'un qui voyage. C'est une interprétation."]] },
  [FR + "F9"]: { s: 0, titre: "« J'accuse…! », un argumentaire célèbre", src: "f9-jaccuse.jpg", alt: "Une du journal L'Aurore avec le grand titre J'accuse…!", credit: "Émile Zola, L'Aurore, 13 janvier 1898. " + DP, q: [["Quelle thèse Zola défend-il ?", "Le capitaine Dreyfus est innocent, et l'armée le sait."], ["Pourquoi un titre aussi gros ?", "Pour frapper le lecteur : la mise en page sert l'argumentation."]] },
  [FR + "F10"]: { s: 1, titre: "L'autobiographie des peintres : l'autoportrait", src: "f10-van-gogh.jpg", alt: "Autoportrait de Vincent van Gogh.", credit: "Vincent van Gogh, Autoportrait, 1889. " + DP, q: [["Quel point commun avec l'autobiographie ?", "L'auteur, celui qui montre et celui qui est montré sont la même personne."], ["Est-ce la vérité ?", "C'est l'image que l'artiste choisit de donner de lui-même."]] },
  [FR + "F11"]: { s: 0, titre: "Dénoncer par la caricature : Gargantua", src: "f11-daumier.jpg", alt: "Caricature : un roi géant avale l'argent du peuple, monté sur une longue planche.", credit: "Honoré Daumier, 1831. " + DP, q: [["Qui est ce géant ?", "Le roi Louis-Philippe, représenté en ogre qui avale l'argent des pauvres."], ["Quels procédés vois-tu ?", "L'exagération, et une référence à Rabelais. Daumier a fait de la prison pour ce dessin."]] },
  [FR + "F12"]: { s: 1, titre: "Un calligramme d'Apollinaire", src: "f12-apollinaire.jpg", alt: "Poème dont les mots dessinent la tour Eiffel.", credit: "Guillaume Apollinaire, 1918. " + DP, q: [["Que dessinent les mots ?", "La tour Eiffel."], ["Qui parle dans le poème ?", "La tour elle-même. Elle se dit « la langue éloquente » que Paris tire aux Allemands : en 1918, c'est aussi un poème de guerre."]] },
  [FR + "F14"]: { s: 0, titre: "Le Voyage dans la Lune, 1902", src: "f14-melies.jpg", alt: "La Lune a un visage humain, un obus est planté dans son œil.", credit: "Georges Méliès, image du film. " + DP, q: [["Quel mélange crée l'effet comique ?", "Une invention sérieuse (l'obus spatial) et une Lune qui grimace comme une personne."], ["Quel livre a inspiré le cinéaste ?", "Notamment De la Terre à la Lune, de Jules Verne."]] },
  [PCH + "P4"]: { s: 0, titre: "Saturne photographiée par la sonde Cassini", src: "p4-saturne.jpg", alt: "La planète Saturne et ses anneaux.", credit: "NASA / JPL / Space Science Institute, 2008. " + DP, q: [["De quoi sont faits les anneaux ?", "De milliards de morceaux de glace et de roche, du grain de poussière au bloc de plusieurs mètres."]] },
  [SV + "S1"]: { s: 0, titre: "Un vrai caryotype humain", src: "s1-caryotype.png", alt: "Les 23 paires de chromosomes d'un homme, classées par taille.", credit: "National Human Genome Research Institute. " + DP, q: [["Combien de chromosomes comptes-tu ?", "46, rangés en 23 paires."], ["Quelle paire est différente ?", "La dernière : X et Y, chez cet homme."]] },
  [SV + "S3"]: { s: 1, titre: "La phalène du bouleau, claire et sombre", src: ["s3-phalene-claire.jpg", "s3-phalene-sombre.jpg"], alt: "Deux papillons de la même espèce, un clair tacheté et un noir.", credit: "Chiswick Chap, 2006, CC BY-SA 3.0, via Wikimedia Commons (images réduites).", q: [["Sont-ils de deux espèces différentes ?", "Non. C'est la même espèce : la différence vient d'une mutation."]] },
  [SV + "S4"]: { s: 1, titre: "Un globule blanc attrape des bactéries", src: "s4-phagocytose.jpg", alt: "Image au microscope électronique colorisée : une cellule immunitaire englobe des bactéries en bâtonnets.", credit: "Volker Brinkmann, 2005, CC BY 2.5, via Wikimedia Commons (image réduite).", q: [["Quelle réaction vois-tu ?", "La phagocytose : la cellule entoure les bactéries avant de les digérer."], ["Quelle est l'échelle ?", "Le trait mesure 5 micromètres, soit 5 millièmes de millimètre. Les couleurs sont ajoutées par ordinateur."]] }
};
for (const id in IMAGES_FICHES) (VISUELS[id] ||= []).unshift({ t: "image", ...IMAGES_FICHES[id], src: [].concat(IMAGES_FICHES[id].src).map(x => "images/" + x) });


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


/* =====================================================================
   Conversations guidées en anglais et en italien (23/12/2026, demandé par David)
   Aucune IA : chaque personnage suit un dialogue écrit à l'avance et réagit à des mots-clés.
   L'élève répond librement ; l'application vérifie ce qu'on attend de la réponse et signale
   les fautes fréquentes des francophones. Voix : synthèse du navigateur. Enregistrement de la
   voix : sur l'appareil seulement, jamais envoyé. Dictée vocale : désactivée par défaut, réglable
   par le parent, car le navigateur envoie alors le son à son propre service de reconnaissance.
   État : progres/<eleve>_conv { faites:{sceneId:{n,date,score}}, copies:[{scene,date,l:[…]}], micro }.
   Tour : d réplique, t traduction, c consigne, e éléments attendus [regex, libellé], m modèles, r réactions [regex, réplique], s réaction par défaut.
   ===================================================================== */
const SCENES = [
  { id: "en-ami", langue: "Anglais", niv: "Facile", titre: "Une nouvelle élève", qui: "Emma", lieu: "Emma arrive de Bristol pour un échange dans ton collège.", mots: ["I'm keen on… : j'adore", "I've got : j'ai", "once a week : une fois par semaine"], tours: [
    { d: "Hi! I'm Emma, I'm from Bristol. What's your name, and how old are you?", t: "Salut ! Je suis Emma, je viens de Bristol. Comment t'appelles-tu, et quel âge as-tu ?", c: "Donne ton prénom et ton âge.", e: [["\\b(i'?m|i am|my name|name's|call me)\\b", "te présenter (I'm…, My name is…)"], ["\\b(1[0-9]|(thir|four|fif|six|seven)teen)\\b", "dire ton âge"]], m: ["Hi Emma! I'm Raphaël and I'm fourteen.", "Hello! My name is Raphaël. I'm 14 years old."], s: "Nice to meet you!" },
    { d: "Have you got any brothers or sisters?", t: "As-tu des frères et sœurs ?", c: "Réponds avec I've got… ou I haven't got…", e: [["\\b(have|haven'?t|'ve|got|only child|no)\\b", "utiliser have got"]], m: ["Yes, I've got one sister. She's ten.", "No, I haven't. I'm an only child."], r: [["\\b(no|haven'?t|only)\\b", "Oh, you must have some peace and quiet at home!"], ["sister|brother", "Lucky you! I've got a little brother, he's so noisy."]], s: "I see!" },
    { d: "What do you like doing after school?", t: "Qu'aimes-tu faire après l'école ?", c: "Cite une activité avec like, love ou enjoy + verbe en -ing.", e: [["\\b(like|love|enjoy|keen|fond|prefer)\\b", "un verbe de goût (like, love, enjoy)"], ["\\w{3,}ing\\b", "un verbe en -ing"]], m: ["I like playing video games and reading about science.", "I love riding my bike with my friends."], r: [["game", "Cool! What a good way to relax. My favourite game is Minecraft."], ["foot|sport|bike|swim|run|tennis|basket", "Great, you're sporty! I play netball."], ["read|book|scien", "Nice, you must know a lot of things!"], ["music|guitar|piano|sing", "Brilliant! I play the drums, really badly."]], s: "That sounds fun!" },
    { d: "How often do you do it?", t: "Tu le fais tous les combien ?", c: "Indique une fréquence.", e: [["every|once|twice|times|often|usually|always|sometimes|week|weekend|day", "une fréquence (every day, twice a week…)"]], m: ["I do it twice a week.", "Almost every evening, after my homework."], s: "Good for you!" },
    { d: "I don't know anyone here. Now it's your turn: ask me a question!", t: "Je ne connais personne ici. À toi : pose-moi une question !", c: "Pose une question complète à Emma.", e: [["\\b(do|does|did|are|is|have|has|can|what|where|when|why|who|how|which)\\b", "un mot interrogatif ou un auxiliaire"], ["\\?", "le point d'interrogation"]], m: ["Do you like living in Bristol?", "What's your favourite subject at school?"], r: [["subject|school", "My favourite subject is history. But I hate getting up early!"], ["bristol|live|city|town|from", "Yes, Bristol is great. It's by the river, and there's street art everywhere."], ["food|eat|french", "I love French bread! But I miss my mum's roast dinner."], ["old|age", "I'm fifteen. My birthday's in March."]], s: "Good question! I'll tell you everything at lunch." },
    { d: "Shall we have lunch together tomorrow?", t: "On déjeune ensemble demain ?", c: "Accepte ou refuse poliment, et donne une précision.", e: [["yes|yeah|sure|of course|love to|great|good idea|sorry|can'?t|would", "accepter ou refuser poliment"], ["tomorrow|at|because|but|canteen|meet|see you|noon|twelve|half", "une précision (heure, lieu, raison)"]], m: ["Yes, I'd love to! Let's meet at the canteen at twelve.", "Sorry, I can't tomorrow, but I'm free on Friday."], r: [["sorry|can'?t", "No worries, another day then! Bye!"]], s: "Perfect. See you tomorrow, bye!" }] },
  { id: "en-cafe", langue: "Anglais", niv: "Facile", titre: "Commander au café", qui: "Tom", lieu: "Tu as faim. Tom est serveur dans un café de Londres.", mots: ["I'd like… : je voudrais", "a slice of : une part de", "to take away : à emporter"], tours: [
    { d: "Good afternoon! What can I get you?", t: "Bonjour ! Qu'est-ce que je vous sers ?", c: "Commande quelque chose à manger, poliment.", e: [["i'?d like|i would like|could i|can i|may i|i'?ll have", "une demande polie (I'd like…, Could I have…)"], ["please", "please"]], m: ["Good afternoon! I'd like a cheese sandwich, please.", "Hello, could I have a slice of chocolate cake, please?"], r: [["cake|muffin|scone|cookie|brownie", "Lovely choice, it's homemade."], ["sandwich|burger|soup|toast|salad", "Good choice, it's our bestseller."]], s: "No problem at all." },
    { d: "Anything to drink with that?", t: "Et avec ceci, à boire ?", c: "Commande une boisson, ou refuse poliment.", e: [["water|juice|tea|coffee|chocolate|lemonade|coke|cola|milk|smoothie|no|drink", "une boisson ou un refus"], ["please|thank", "please ou thank you"]], m: ["Yes, an orange juice, please.", "No, thank you. Just some tap water, please."], r: [["tea", "A proper British choice!"]], s: "Sure." },
    { d: "Eat in or take away?", t: "Sur place ou à emporter ?", c: "Choisis, et donne une raison.", e: [["eat in|here|take ?away|to go|sit", "sur place ou à emporter"]], m: ["Take away, please, because my train leaves soon.", "I'd like to eat in, please. I'm tired!"], r: [["away|go", "I'll put it in a bag for you."]], s: "Take any table you like." },
    { d: "That's nine pounds fifty, please. How would you like to pay?", t: "Cela fait 9,50 £. Comment souhaitez-vous payer ?", c: "Dis comment tu paies.", e: [["card|cash|phone|contactless", "un moyen de paiement (by card, in cash)"]], m: ["By card, please.", "In cash. Here you are."], r: [["cash", "Thank you. Here's your change."]], s: "Thank you, that's gone through." },
    { d: "Oh dear, I've brought you the wrong order! Is everything all right?", t: "Oh là là, je me suis trompé de commande ! Tout va bien ?", c: "Explique poliment le problème : ce n'est pas ce que tu as commandé.", e: [["sorry|excuse|afraid|actually|worry|problem", "une formule polie (I'm afraid…, Excuse me…)"], ["order|asked|wanted|wrong|not|didn'?t|mine", "le problème"]], m: ["I'm afraid this isn't what I ordered. I asked for a cheese sandwich.", "Excuse me, I didn't order this."], s: "I'm so sorry! Here's the right one, and a free cookie." },
    { d: "Have a lovely day!", t: "Passez une bonne journée !", c: "Remercie et dis au revoir.", e: [["thank|cheers", "un remerciement"], ["bye|too|see you|have a", "une formule pour partir"]], m: ["Thank you, you too! Goodbye!", "Thanks a lot. Have a nice day!"], s: "Cheers, bye!" }] },
  { id: "en-chemin", langue: "Anglais", niv: "Moyen", titre: "Perdu à Édimbourg", qui: "Mrs Campbell", lieu: "Ton téléphone n'a plus de batterie. Tu cherches le château.", mots: ["Could you tell me… : pourriez-vous me dire", "straight on : tout droit", "opposite : en face de"], tours: [
    { d: "Hello dear, are you lost?", t: "Bonjour mon petit, tu es perdu ?", c: "Dis que tu es perdu et demande le chemin du château.", e: [["lost|looking for|find|way|get to|where", "expliquer ce que tu cherches"], ["castle", "le château (the castle)"]], m: ["Yes, I'm lost. Could you tell me the way to the castle, please?", "Hello! I'm looking for the castle."], s: "Don't worry, it isn't far." },
    { d: "Go straight on, turn left at the church, and it's opposite the big bookshop. Can you say that back to me?", t: "Va tout droit, tourne à gauche à l'église, c'est en face de la grande librairie. Tu peux me le répéter ?", c: "Répète l'itinéraire avec tes mots.", e: [["straight", "tout droit (straight on)"], ["left", "à gauche (left)"], ["church", "l'église (church)"], ["opposite|bookshop|in front", "le repère final (opposite the bookshop)"]], m: ["So I go straight on, I turn left at the church and the castle is opposite the bookshop."], s: "That's it, well done!" },
    { d: "Do you want to walk or take the bus?", t: "Tu veux marcher ou prendre le bus ?", c: "Choisis et compare : c'est plus rapide, moins cher…", e: [["walk|foot|bus", "ton choix"], ["\\b\\w+er\\b|more|less|because", "une comparaison ou une raison (faster, cheaper, because)"]], m: ["I'd rather walk because it's cheaper.", "I'll take the bus, it's faster."], r: [["walk|foot", "Good idea, the view is wonderful."], ["bus", "Then take number 23, just over there."]], s: "Fine!" },
    { d: "Where do you come from? Your English is very good!", t: "D'où viens-tu ? Ton anglais est très bon !", c: "Remercie, puis dis d'où tu viens et depuis quand tu apprends l'anglais.", e: [["thank", "un remerciement"], ["from|france|french", "ton pays"], ["for|since|learn", "la durée (for four years, since…)"]], m: ["Thank you! I'm from France. I've been learning English for five years."], s: "Lovely! I went to Paris once, a long time ago." },
    { d: "What are you going to do after the castle?", t: "Que vas-tu faire après le château ?", c: "Parle de ton projet avec going to ou will.", e: [["going to|gonna|will|'ll", "un futur (going to, will)"]], m: ["I'm going to visit the museum and buy some souvenirs.", "I'll meet my parents at the station."], s: "What a nice plan! Enjoy Scotland, dear. Goodbye!" }] },
  { id: "en-weekend", langue: "Anglais", niv: "Moyen", titre: "Raconte ton week-end", qui: "Liam", lieu: "Lundi matin, Liam t'écrit. Tout se passe au passé.", mots: ["went : suis allé", "saw : ai vu", "ago : il y a"], tours: [
    { d: "Hey! How was your weekend? What did you do?", t: "Salut ! C'était comment, ton week-end ? Tu as fait quoi ?", c: "Raconte une chose au prétérit.", e: [["\\b(went|saw|played|watched|did|had|was|were|visited|ate|met|made|read|stayed|slept|bought|won|lost|\\w{3,}ed)\\b", "un verbe au prétérit (went, watched, played…)"]], m: ["It was great! I went to the cinema with my cousin.", "It was quiet. I stayed at home and played chess."], r: [["cinema|film|movie", "Nice! I haven't been to the cinema for ages."], ["home|stayed", "Sometimes that's the best kind of weekend."], ["match|foot|won|lost|played", "Awesome! I love a good game."]], s: "Sounds good!" },
    { d: "Who were you with?", t: "Tu étais avec qui ?", c: "Dis avec qui tu étais.", e: [["with|alone|myself|friend|family|mother|father|mum|dad|brother|sister|cousin", "la ou les personnes"]], m: ["I was with my father and my best friend.", "I was alone, but I called my friends."], s: "Cool." },
    { d: "And what was the best moment?", t: "Et c'était quoi, le meilleur moment ?", c: "Donne le meilleur moment et explique pourquoi.", e: [["best|when|moment|favourite", "le moment (The best moment was when…)"], ["because|so|it was", "une raison"]], m: ["The best moment was when we ate a huge pizza, because I was starving!"], s: "Ha ha, I wish I had been there!" },
    { d: "Was there anything you didn't like?", t: "Il y a quelque chose que tu n'as pas aimé ?", c: "Utilise une phrase négative au passé : I didn't…", e: [["didn'?t|did not|wasn'?t|weren'?t|was not|nothing|no\\b", "une négation au passé (didn't + verbe)"]], m: ["I didn't like the weather, it was raining.", "No, nothing! It was perfect."], s: "Fair enough." },
    { d: "By the way, ask me about my weekend!", t: "Au fait, demande-moi comment était mon week-end !", c: "Pose une question au passé avec did ou was.", e: [["\\b(did|was|were)\\b", "did, was ou were"], ["\\?", "le point d'interrogation"]], m: ["What did you do on Saturday?", "How was your weekend? Did you see your friends?"], s: "I tried surfing on Sunday. I fell twenty times! See you at school!" }] },
  { id: "en-avenir", langue: "Anglais", niv: "Moyen", titre: "Ton futur métier", qui: "Ms Patel", lieu: "Ms Patel est ingénieure. Elle visite ton collège.", mots: ["an engineer : un ingénieur", "to be good at : être doué en", "to design : concevoir"], tours: [
    { d: "Good morning! I'm an engineer. I design bridges. What would you like to be?", t: "Bonjour ! Je suis ingénieure, je conçois des ponts. Que voudrais-tu devenir ?", c: "Utilise I'd like to be a / an…", e: [["i'?d like|i would like|want to|dream", "exprimer un souhait (I'd like to…)"], ["\\ban? \\w+|don'?t know|not sure", "un métier avec a ou an"]], m: ["I'd like to be an engineer because I love science.", "I'm not sure yet, but I'd like to work with computers."], r: [["engineer", "Excellent! We need curious minds like yours."], ["not sure|don'?t know", "That's perfectly fine, you have time."]], s: "What an interesting job!" },
    { d: "What are you good at?", t: "En quoi es-tu doué ?", c: "Utilise I'm good at + nom ou verbe en -ing.", e: [["good at|best at|not bad at", "good at"]], m: ["I'm good at maths and at solving problems.", "I'm quite good at building things."], s: "Those skills are very useful." },
    { d: "And what do you find difficult?", t: "Et qu'est-ce que tu trouves difficile ?", c: "Nomme une difficulté et une solution.", e: [["difficult|hard|not good|bad|struggle|find|trouble", "une difficulté"], ["but|so|practi[sc]e|work|try|help|every", "ce que tu fais pour progresser"]], m: ["I find writing difficult, but I practise every week."], s: "That's exactly the right attitude." },
    { d: "Where will you be in ten years?", t: "Où seras-tu dans dix ans ?", c: "Imagine : utilise will ou might.", e: [["will|'ll|might|won'?t", "will ou might"]], m: ["In ten years, I'll be twenty-four. I'll live near the sea.", "I might work abroad, maybe in Canada."], s: "I hope you'll send me a postcard!" },
    { d: "Do you have a question for me about my job?", t: "As-tu une question sur mon métier ?", c: "Pose une question polie.", e: [["\\b(do|does|did|is|are|can|could|what|why|how|when|where|which)\\b", "une question complète"], ["\\?", "le point d'interrogation"]], m: ["What do you like most about your job?", "Is it difficult to become an engineer?"], r: [["difficult|hard|study|become", "It takes about five years of study, but it's worth it."], ["like|love|best|most", "Seeing people cross a bridge I designed. It's magical."]], s: "Good question! Every day is different, so I'm never bored." }] },
  { id: "en-debat", langue: "Anglais", niv: "Avancé", titre: "Débat : les téléphones au collège", qui: "Zoe", lieu: "Zoe pense qu'il faut autoriser les téléphones au collège. Et toi ?", mots: ["I agree : je suis d'accord", "however : cependant", "on the one hand : d'un côté"], tours: [
    { d: "I think phones should be allowed at school. Do you agree?", t: "Je pense que les téléphones devraient être autorisés au collège. Es-tu d'accord ?", c: "Donne ton avis et une raison.", e: [["i (don'?t |do not |totally |partly |completely )?(agree|think|believe|disagree)|opinion", "un avis (I agree, I don't think…)"], ["because|since|as\\b", "une raison (because)"]], m: ["I don't agree, because phones distract students.", "I partly agree, because they can be useful for research."], r: [["don'?t|disagree|not", "Really? I didn't expect that!"]], s: "I'm glad you think so!" },
    { d: "But phones help us learn. We can look things up in seconds!", t: "Mais les téléphones nous aident à apprendre. On trouve tout en quelques secondes !", c: "Réponds avec une nuance : however, but, although…", e: [["however|but|although|though|on the other hand|that'?s true|maybe", "une nuance (however, but)"]], m: ["That's true. However, people also check their messages in class.", "Maybe, but we already have computers at school."], s: "Hmm, you've got a point." },
    { d: "Can you give me an example?", t: "Peux-tu me donner un exemple ?", c: "Donne un exemple précis.", e: [["for example|for instance|such as|like|once|last|when", "introduire un exemple (for example)"]], m: ["For example, last week a phone rang during a test.", "For instance, some students film their classmates."], s: "OK, that would annoy me too." },
    { d: "So what rule would you make?", t: "Alors, quelle règle créerais-tu ?", c: "Propose une règle avec should, must ou would.", e: [["should|must|would|could|have to|can\\b|allowed", "un modal (should, must, would)"]], m: ["Students should leave their phones in a box during lessons.", "I would allow phones only at lunchtime."], s: "That's a fair compromise." },
    { d: "Let's finish. Can you sum up your opinion in one sentence?", t: "Terminons. Peux-tu résumer ton avis en une phrase ?", c: "Conclus avec to conclude, in short ou to sum up.", e: [["conclu|in short|sum up|finally|so\\b|all in all", "un connecteur de conclusion"], ["phone", "le sujet (phones)"]], m: ["To sum up, phones can be useful, but not during lessons."], s: "Great debate! You almost convinced me." }] },
  { id: "it-amico", langue: "Italien", niv: "Facile", titre: "Un nuovo amico", qui: "Marco", lieu: "Marco habite à Bologne. Il est ton nouveau correspondant.", mots: ["mi chiamo : je m'appelle", "ho … anni : j'ai … ans", "mi piace : j'aime"], tours: [
    { d: "Ciao! Mi chiamo Marco. E tu, come ti chiami? Quanti anni hai?", t: "Salut ! Je m'appelle Marco. Et toi, comment t'appelles-tu ? Quel âge as-tu ?", c: "Donne ton prénom et ton âge.", e: [["mi chiamo|sono", "te présenter (Mi chiamo…)"], ["ho .*anni|quattordici|quindici", "ton âge (Ho … anni)"]], m: ["Ciao Marco! Mi chiamo Raphaël e ho quattordici anni.", "Ciao! Sono Raphaël. Ho 14 anni."], s: "Piacere!" },
    { d: "Io abito a Bologna. Dove abiti?", t: "J'habite à Bologne. Où habites-tu ?", c: "Dis où tu habites.", e: [["abito|vivo", "abito ou vivo"], ["\\b(a|in|vicino)\\b", "la préposition (a + ville, in + pays)"]], m: ["Abito in Francia, in una città tranquilla.", "Vivo in Francia, vicino a una grande città."], s: "Che bello! Vorrei visitare la Francia." },
    { d: "Hai fratelli o sorelle?", t: "As-tu des frères ou des sœurs ?", c: "Réponds avec ho ou non ho.", e: [["\\bho\\b|figli[oa] unic", "ho, non ho, ou figlio unico"]], m: ["Sì, ho una sorella. Ha dieci anni.", "No, non ho fratelli. Sono figlio unico."], r: [["\\bno\\b|non ho|unic", "Allora la casa è tranquilla!"], ["sorell|fratell", "Anch'io ho un fratello. È molto simpatico."]], s: "Ho capito!" },
    { d: "Che cosa ti piace fare nel tempo libero?", t: "Qu'aimes-tu faire pendant ton temps libre ?", c: "Utilise mi piace + verbe à l'infinitif.", e: [["mi piace|mi piacciono|adoro|preferisco", "mi piace"], ["\\w+(are|ere|ire)\\b|calcio|musica|sport|videogioc|libri|film|scienz", "une activité"]], m: ["Mi piace giocare ai videogiochi e leggere.", "Mi piace andare in bicicletta con i miei amici."], r: [["calcio", "Anche a me! Tifo per il Bologna."], ["video|gioc", "Forte! Giochiamo insieme online?"], ["legg|libr", "Bravo! Io leggo soprattutto fumetti."]], s: "Interessante! A me piace suonare la chitarra." },
    { d: "Adesso fammi tu una domanda!", t: "Maintenant, pose-moi une question !", c: "Pose une question à Marco.", e: [["\\b(che|chi|come|dove|quando|quant\\w|qual\\w*|perch[eé]|hai|sei|ti|vuoi)\\b|cosa", "un mot interrogatif ou un verbe à « tu »"], ["\\?", "le point d'interrogation"]], m: ["Qual è la tua materia preferita?", "Ti piace vivere a Bologna?"], r: [["materia|scuola", "La mia materia preferita è la storia."], ["bologna|citt", "Sì, moltissimo! Bologna è bellissima, e si mangia benissimo."], ["anni", "Ho quindici anni."]], s: "Bella domanda! Ti rispondo domani con una foto." },
    { d: "Adesso devo andare. A presto!", t: "Maintenant je dois y aller. À bientôt !", c: "Dis au revoir.", e: [["ciao|presto|domani|arrivederci|dopo", "une formule pour partir (A presto!, Ciao!)"]], m: ["Ciao Marco, a presto!", "A domani! Buona serata!"], s: "Ciao ciao!" }] },
  { id: "it-gelato", langue: "Italien", niv: "Facile", titre: "In gelateria", qui: "Signora Rosa", lieu: "Il fait chaud à Rome. Tu entres chez un glacier.", mots: ["vorrei : je voudrais", "un cono : un cornet", "una coppetta : un petit pot"], tours: [
    { d: "Buongiorno! Che cosa desidera?", t: "Bonjour ! Que désirez-vous ?", c: "Salue et commande une glace avec vorrei.", e: [["buongiorno|salve|buonasera", "saluer"], ["vorrei|prendo|per me", "vorrei (je voudrais)"], ["gelato|cono|coppetta", "la glace (un gelato)"]], m: ["Buongiorno! Vorrei un gelato, per favore."], s: "Certo!" },
    { d: "Cono o coppetta?", t: "Cornet ou petit pot ?", c: "Choisis, poliment.", e: [["cono|coppetta", "cono ou coppetta"], ["per favore|grazie|per piacere", "une formule polie (per favore)"]], m: ["Un cono, per favore.", "Una coppetta, grazie."], s: "Benissimo." },
    { d: "Quali gusti vuole? Oggi abbiamo cioccolato, fragola, limone, pistacchio e nocciola.", t: "Quels parfums voulez-vous ? Aujourd'hui : chocolat, fraise, citron, pistache et noisette.", c: "Choisis deux parfums avec « e ».", e: [["cioccolato|fragola|limone|pistacchio|nocciola", "un parfum de la liste"], ["\\be\\b", "relier deux parfums avec « e »"]], m: ["Vorrei cioccolato e fragola, per favore.", "Limone e pistacchio, grazie."], r: [["pistacchio", "Ottima scelta! Il pistacchio viene dalla Sicilia."], ["cioccolato", "Il cioccolato è il più amato!"]], s: "Buonissimo!" },
    { d: "Vuole anche la panna?", t: "Voulez-vous aussi de la chantilly ?", c: "Accepte ou refuse, puis demande le prix : Quanto costa ?", e: [["\\b(s[iì]|no)\\b|grazie", "sì ou no"], ["quanto|quant'", "demander le prix (Quanto costa?)"]], m: ["Sì, grazie. Quanto costa?", "No, grazie. Quant'è?"], s: "Sono tre euro e cinquanta." },
    { d: "Ecco a Lei! Le piace?", t: "Voici ! Cela vous plaît ?", c: "Dis que c'est très bon, remercie et salue.", e: [["buon|squisit|delizios|piace", "ton avis (È buonissimo!)"], ["grazie", "grazie"]], m: ["È buonissimo! Grazie mille, arrivederci!", "Sì, mi piace molto. Grazie e buona giornata!"], s: "Grazie a Lei! Torni presto!" }] },
  { id: "it-strada", langue: "Italien", niv: "Moyen", titre: "Perso a Firenze", qui: "Signor Bianchi", lieu: "Tu cherches le Ponte Vecchio, à Florence.", mots: ["scusi : excusez-moi", "a destra : à droite", "sempre dritto : tout droit"], tours: [
    { d: "Buongiorno, posso aiutarti?", t: "Bonjour, je peux t'aider ?", c: "Demande où est le Ponte Vecchio, poliment.", e: [["scusi|buongiorno|per favore|s[iì]", "une formule polie (Scusi…)"], ["dov|cerco|come|arriv", "dov'è, cerco ou come arrivo"], ["ponte", "le pont (il Ponte Vecchio)"]], m: ["Buongiorno, scusi, dov'è il Ponte Vecchio?", "Sì, grazie! Cerco il Ponte Vecchio."], s: "Non è lontano!" },
    { d: "Vai sempre dritto, poi gira a destra dopo il museo. Hai capito? Ripeti!", t: "Va tout droit, puis tourne à droite après le musée. Tu as compris ? Répète !", c: "Répète l'itinéraire : vado…, giro…", e: [["dritto", "tout droit (sempre dritto)"], ["destra", "à droite (a destra)"], ["museo", "le musée (il museo)"]], m: ["Vado sempre dritto e poi giro a destra dopo il museo."], s: "Perfetto!" },
    { d: "Vuoi andare a piedi o in autobus?", t: "Tu veux y aller à pied ou en bus ?", c: "Choisis et explique avec perché.", e: [["piedi|autobus", "a piedi ou in autobus"], ["perch[eé]", "une raison (perché)"]], m: ["A piedi, perché è più bello.", "In autobus, perché sono stanco."], r: [["piedi", "Bravo! Così vedi la città."], ["autobus", "Allora prendi il numero sei."]], s: "Va bene." },
    { d: "Parli bene italiano! Da quanto tempo lo studi?", t: "Tu parles bien italien ! Depuis combien de temps l'étudies-tu ?", c: "Remercie et réponds avec da + durée.", e: [["grazie", "grazie"], ["\\bda\\b", "da + durée (da tre anni)"]], m: ["Grazie! Studio l'italiano da tre anni."], s: "Complimenti! Continua così." },
    { d: "Che cosa vuoi vedere a Firenze?", t: "Que veux-tu voir à Florence ?", c: "Utilise voglio ou vorrei + infinitif.", e: [["voglio|vorrei|mi piacerebbe", "voglio ou vorrei"], ["vedere|visitare|mangiare|comprare|andare|fare|\\w+(are|ere|ire)\\b", "un infinitif"]], m: ["Vorrei visitare la Galleria degli Uffizi.", "Voglio vedere il Duomo e mangiare un gelato."], r: [["uffizi|museo|galleria", "Agli Uffizi c'è la Nascita di Venere di Botticelli!"], ["duomo", "La cupola del Brunelleschi è un capolavoro!"]], s: "Ottima idea! Buon viaggio!" }] },
  { id: "it-weekend", langue: "Italien", niv: "Moyen", titre: "Il fine settimana", qui: "Giulia", lieu: "Lundi, Giulia t'écrit. On raconte au passato prossimo.", mots: ["sono andato : je suis allé", "ho visto : j'ai vu", "ieri : hier"], tours: [
    { d: "Ciao! Che cosa hai fatto nel fine settimana?", t: "Salut ! Qu'as-tu fait ce week-end ?", c: "Raconte une action au passato prossimo.", e: [["\\b(ho|abbiamo) \\w+(to|tto|so|sto|rso)\\b|\\b(sono|siamo) \\w+[aeio]t[oaie]\\b|\\b(ho|abbiamo) \\w+", "un passato prossimo (ho visto, sono andato…)"]], m: ["Sono andato al cinema con mio cugino.", "Ho giocato a scacchi e ho letto un libro."], r: [["cinema|film", "Bello! Quale film hai visto? Io adoro i film gialli."], ["gioc", "Che forte! Hai vinto?"], ["casa|dormit", "Anche riposare fa bene!"]], s: "Che bello!" },
    { d: "Con chi eri?", t: "Tu étais avec qui ?", c: "Réponds avec con.", e: [["\\bcon\\b|\\bcol\\b|solo|sola", "con… ou da solo"]], m: ["Ero con mio padre e il mio migliore amico.", "Ero da solo, ma ho chiamato i miei amici."], s: "Ho capito." },
    { d: "Che cosa hai mangiato di buono?", t: "Qu'as-tu mangé de bon ?", c: "Réponds avec ho mangiato.", e: [["mangiato|bevuto", "ho mangiato"], ["un[oa']?\\b|la|il|i|le|del\\w*|gli|pizza|pasta", "un aliment"]], m: ["Ho mangiato una pizza ai funghi.", "Ho mangiato la torta di mia nonna."], r: [["pizza", "La pizza! Sempre una buona idea."], ["pasta|lasagn", "Mmm, come a casa mia!"]], s: "Mmm, che fame!" },
    { d: "E com'era il tempo?", t: "Et quel temps faisait-il ?", c: "Décris le temps à l'imparfait : faceva, c'era, pioveva…", e: [["faceva|c'era|pioveva|nevicava|era\\b", "un imparfait (faceva freddo, c'era il sole)"]], m: ["Faceva freddo, ma c'era il sole.", "Pioveva tutto il giorno!"], s: "Qui invece c'era la nebbia." },
    { d: "Io sono andata al mare con mia sorella. Fammi una domanda!", t: "Moi, je suis allée à la mer avec ma sœur. Pose-moi une question !", c: "Pose une question au passé.", e: [["hai|sei|avete|siete|era|com'|dove|quando|che", "un verbe au passé ou un mot interrogatif"], ["\\?", "le point d'interrogation"]], m: ["Avete fatto il bagno?", "Com'era il mare?"], r: [["bagno|nuot", "No, l'acqua era gelata!"]], s: "È stato bellissimo, abbiamo camminato tanto. A domani!" }] },
  { id: "it-vacanze", langue: "Italien", niv: "Moyen", titre: "Progetti per le vacanze", qui: "Luca", lieu: "Luca prépare l'été avec toi. On parle au futur.", mots: ["andrò : j'irai", "farò : je ferai", "quest'estate : cet été"], tours: [
    { d: "Finalmente l'estate! Dove andrai in vacanza?", t: "Enfin l'été ! Où iras-tu en vacances ?", c: "Réponds avec andrò ou resterò.", e: [["andr[oòe]|rester[oòe]|partir[oòe]|vado", "un futur (andrò, resterò, partirò)"], ["\\b(a|al|in|da|dai|allo|alla)\\b", "un lieu avec sa préposition"]], m: ["Andrò al mare con la mia famiglia.", "Resterò a casa e andrò dai miei nonni."], r: [["mare", "Che fortuna! Io andrò in montagna."], ["montagna", "Anch'io! Forse ci vedremo."]], s: "Bella idea!" },
    { d: "Che cosa farai lì?", t: "Que feras-tu là-bas ?", c: "Donne deux activités au futur.", e: [["\\w+(er|ir|r)[òo]\\b|far[oò]", "un verbe au futur (farò, nuoterò, visiterò)"], ["\\be\\b|poi|anche", "relier deux idées (e, poi, anche)"]], m: ["Nuoterò tutti i giorni e leggerò molti libri.", "Visiterò la città e poi mangerò un gelato."], s: "Non ti annoierai di sicuro!" },
    { d: "Preferisci il mare o la montagna? Perché?", t: "Préfères-tu la mer ou la montagne ? Pourquoi ?", c: "Compare avec più… et explique avec perché.", e: [["preferisco|mi piace", "preferisco"], ["mare|montagna", "mare ou montagna"], ["perch[eé]|pi[uù]", "une raison ou une comparaison"]], m: ["Preferisco il mare perché è più divertente.", "Preferisco la montagna perché fa meno caldo."], s: "Capisco. Io amo camminare nei boschi." },
    { d: "Vuoi venire a trovarmi in Italia ad agosto?", t: "Veux-tu venir me voir en Italie en août ?", c: "Accepte ou refuse, puis pose une condition ou une question.", e: [["s[iì]\\b|volentieri|certo|purtroppo|non posso|mi piacerebbe|magari", "accepter ou refuser (Volentieri!, Purtroppo…)"], ["chied|genitori|se\\b|ma\\b|quando|\\?|devo", "une précision (devo chiedere ai miei genitori)"]], m: ["Volentieri! Ma devo chiedere ai miei genitori.", "Purtroppo non posso ad agosto. E a luglio?"], s: "Perfetto, allora ne parliamo presto. Ciao!" }] },
  { id: "it-scuola", langue: "Italien", niv: "Avancé", titre: "La scuola, che ne pensi?", qui: "Professoressa Conti", lieu: "Une professeure italienne interroge des élèves français sur l'école.", mots: ["secondo me : selon moi", "sono d'accordo : je suis d'accord", "invece : en revanche"], tours: [
    { d: "In Italia molti studenti vanno a scuola anche il sabato. Che ne pensi?", t: "En Italie, beaucoup d'élèves vont en cours aussi le samedi. Qu'en penses-tu ?", c: "Donne ton avis avec secondo me ou penso che, et une raison.", e: [["secondo me|penso|credo|per me|d'accordo", "un avis (Secondo me…)"], ["perch[eé]", "une raison (perché)"]], m: ["Secondo me è faticoso, perché abbiamo bisogno di riposo.", "Per me è una buona idea, perché i pomeriggi sono liberi."], s: "Interessante!" },
    { d: "Qual è la tua materia preferita, e quale trovi difficile?", t: "Quelle est ta matière préférée, et laquelle trouves-tu difficile ?", c: "Nomme les deux, avec ma ou invece.", e: [["preferit|piace", "la matière préférée"], ["difficile|fatico", "la matière difficile"], ["\\bma\\b|invece|mentre", "un mot d'opposition (ma, invece)"]], m: ["La mia materia preferita è la fisica, ma trovo difficile la grammatica."], s: "Con un po' di esercizio migliorerai." },
    { d: "A che ora ti alzi per andare a scuola?", t: "À quelle heure te lèves-tu pour aller au collège ?", c: "Utilise mi alzo alle…", e: [["mi alzo|mi sveglio", "mi alzo"], ["all[ea]|sett|sei|\\d", "l'heure (alle sette)"]], m: ["Mi alzo alle sette e un quarto.", "Mi sveglio alle sei e mezza."], s: "Presto! Anche i miei studenti si lamentano." },
    { d: "Se potessi cambiare una cosa nella tua scuola, che cosa cambieresti?", t: "Si tu pouvais changer une chose dans ton collège, que changerais-tu ?", c: "Réponds au conditionnel : cambierei, vorrei, sarebbe…", e: [["\\w+(rei|rebbe|remmo)\\b", "un conditionnel (cambierei, vorrei, sarebbe)"]], m: ["Cambierei gli orari: vorrei cominciare alle nove.", "Vorrei più laboratori di scienze."], s: "È una proposta sensata." },
    { d: "Grazie per la conversazione. Hai un consiglio per i miei studenti che studiano il francese?", t: "Merci pour cette conversation. As-tu un conseil pour mes élèves qui étudient le français ?", c: "Donne un conseil avec dovete, potete ou bisogna.", e: [["dov|pote|bisogna|consiglio|guard|ascolt|legg|parl", "un conseil (dovete, potete, bisogna)"]], m: ["Dovete ascoltare canzoni francesi ogni giorno.", "Bisogna parlare senza paura di sbagliare."], s: "Ottimo consiglio, glielo dirò. Arrivederci!" }] }
];
// Fautes fréquentes des francophones, signalées sans bloquer la conversation
const FAUTES = {
  Anglais: [["\\bi have (\\d+|\\w+teen)( years)?", "L'âge se dit avec be : I am fourteen."], ["\\bi am agree|\\bi'm agree", "On dit I agree, sans am."], ["\\b(he|she|it) (like|go|play|want|have|do|work|live|love)\\b", "Avec he, she ou it, le verbe prend un -s au présent (she likes, he goes)."], ["\\bdidn'?t \\w+(ed|ent|aw)\\b", "Après didn't, le verbe reste à la base verbale : I didn't go."], ["\\bsince (\\w+) (years|months|weeks|days)", "Une durée se dit avec for : for five years."], ["\\bmore (big|small|fast|cheap|easy|good|nice)\\b", "Un adjectif court prend -er : faster, cheaper. Pour good : better."], ["\\binformations\\b|\\bhomeworks\\b|\\badvices\\b", "Ce nom est indénombrable : pas de -s (homework, advice, information)."], ["\\bi want that (you|he|she)\\b", "On dit I want you to + verbe."], ["\\ba (engineer|apple|hour|orange|idea|example)\\b", "Devant un son voyelle, on met an."], ["\\bi (will|can|must|should) to\\b", "Après un modal, pas de to : I can go."], ["\\bpeople is\\b", "People est pluriel : people are."]],
  Italien: [["\\bsono (\\d+|quattordici|quindici|tredici) anni", "L'âge se dit avec avere : ho quattordici anni."], ["\\bmi piace (i|gli|le) \\w+", "Avec un pluriel, on dit mi piacciono : mi piacciono i libri."], ["\\bho andat|\\bho partit|\\bho arrivat|\\bho uscit", "Andare, partire, arrivare et uscire se conjuguent avec essere : sono andato."], ["\\bperche\\b", "N'oublie pas l'accent : perché."], ["\\bpiu\\b", "N'oublie pas l'accent : più."], ["\\bcitta\\b", "N'oublie pas l'accent : città."], ["\\bin (roma|bologna|firenze|parigi|milano|venezia|napoli)\\b", "Devant une ville, on met a : a Roma. « In » sert pour les pays."], ["\\ba (francia|italia|spagna)\\b", "Devant un pays, on met in : in Italia."], ["\\bd'accord\\b", "On écrit d'accordo."], ["\\bla mia (padre|fratello|nonno)|\\bil mio (padre|fratello|nonno)\\b", "Pas d'article devant la famille proche au singulier : mio padre."]]
};
const CODE_LANGUE = { Anglais: "en-GB", Italien: "it-IT" };

function etatConv() { return { faites: {}, copies: [], ...(lireProgresLocal("conv") || {}) }; }
function direLangue(txt, langue, vitesse = .9) {
  if (!window.speechSynthesis) return; speechSynthesis.cancel();
  const code = CODE_LANGUE[langue], u = new SpeechSynthesisUtterance(txt), vs = speechSynthesis.getVoices(); u.lang = code; u.rate = vitesse;
  const v = vs.find(x => x.lang.replace("_", "-") === code) || vs.find(x => x.lang.startsWith(code.slice(0, 2))); if (v) u.voice = v; speechSynthesis.speak(u);
}
// \b et \w tiennent compte des lettres accentuées (sì, farò, perché)
const _rx = {}; const rx = r => _rx[r] ||= new RegExp(r.replace(/\\b/g, "(?:(?<![\\p{L}\\d_])(?=[\\p{L}\\d_])|(?<=[\\p{L}\\d_])(?![\\p{L}\\d_]))").replace(/\\w/g, "[\\p{L}\\d_]"), "iu");
const propre = t => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
function analyserReponse(tour, texte, langue) {
  const x = propre(texte), manque = [], ok = []; tour.e.forEach(([r, lib]) => (rx(r).test(x) ? ok : manque).push(lib));
  const fautes = FAUTES[langue].filter(([r]) => rx(r).test(x)).map(f => f[1]);
  if (langue === "Anglais" && /(^|[\s,.!?])i([\s']|$)/.test(String(texte).replace(/[’‘]/g, "'"))) fautes.push("Le pronom I s'écrit toujours avec une majuscule.");
  return { ok, manque, fautes, mots: x.split(" ").filter(Boolean).length };
}
function reactionDe(tour, texte) { const x = propre(texte); return (tour.r || []).find(([r]) => rx(r).test(x))?.[1] || tour.s; }
function ouvrirConversation(langue, scene) { S.matiere = langue; S.revMode = "conv"; try { localStorage.setItem("cr.matiere", langue); localStorage.setItem("cr.revmode", "conv"); } catch (_) {} CONV = scene ? nouvelleConv(scene) : null; go("reviser"); }

let CONV = null; // conversation en cours : gardée si l'écran se redessine
function nouvelleConv(id) { const s = SCENES.find(x => x.id === id); return { id, eleve: sid(), i: 0, fil: [{ qui: 0, t: s.tours[0].d, tr: s.tours[0].t }], essai: null, aide: 0, parfaits: 0, brouillon: "", fin: false }; }
function viewConversation(s, modes) {
  const L = S.matiere, scenes = SCENES.filter(x => x.langue === L), e = etatConv();
  if (CONV && (CONV.eleve !== sid() || !scenes.some(x => x.id === CONV.id))) CONV = null;
  const tete = h("section", null, h("div", { class: "head" }, h("div", null, h("h2", null, "Conversation en " + L.toLowerCase())), modes));
  if (CONV) return [tete, ecranConv(scenes.find(x => x.id === CONV.id))];
  const conseil = sceneConseillee(L);
  return [tete, h("p", { class: "muted" }, "Choisis une situation et réponds avec tes mots. Les personnages suivent un dialogue écrit à l'avance : ils réagissent à tes mots-clés, et l'application t'aide à corriger."),
    h("div", { class: "scenes" }, scenes.map(x => h("button", { type: "button", class: "card scene", onclick: () => { CONV = nouvelleConv(x.id); render(); } }, h("span", { class: "kmeta" }, h("span", null, x.niv), h("span", null, `${x.tours.length} répliques`), e.faites[x.id] ? h("span", { class: "chip c3" }, `Faite, ${e.faites[x.id].score} %`) : x.id === conseil ? h("span", { class: "chip c2" }, "Conseillée") : null), h("b", null, x.titre), h("span", { class: "muted" }, x.lieu)))),
    e.copies.some(c => scenes.some(x => x.id === c.scene)) ? h("details", { class: "card" }, h("summary", { class: "link" }, "Relire mes dernières conversations"), e.copies.filter(c => scenes.some(x => x.id === c.scene)).slice(-5).reverse().map(c => h("div", { class: "conv-copie" }, h("b", null, scenes.find(x => x.id === c.scene).titre + " · " + dateFr(c.date)), c.l.map(m => h("p", { class: m.qui ? "moi" : "" }, m.t))))) : null,
    S.role === "parent" ? reglageMicro(e) : null].filter(Boolean);
}
function reglageMicro(e) {
  return h("div", { class: "card" }, h("h3", null, "Dictée vocale (réglage parent)"), h("p", { class: "muted" }, "Elle permet de répondre en parlant. Le navigateur envoie alors la voix à son propre service de reconnaissance (Google, dans Chrome). Elle est désactivée par défaut."),
    h("label", { class: "crit" }, h("input", { type: "checkbox", checked: !!e.micro, onchange: ev => { saveProgres("conv", { ...etatConv(), micro: ev.target.checked }); } }), "Autoriser la dictée vocale en anglais et en italien"));
}
function sceneConseillee(langue) { const f = etatConv().faites, l = SCENES.filter(x => x.langue === langue); return (l.find(x => !f[x.id]) || [...l].sort((a, b) => String(f[a.id].date).localeCompare(String(f[b.id].date)))[0]).id; }

function ecranConv(sc) {
  const L = sc.langue, boite = h("div", { class: "card conv" });
  const maj = (parler) => {
    const C = CONV, T = sc.tours[C.i], fil = h("div", { class: "fil", role: "log", "aria-live": "polite" }, C.fil.map(bulle));
    boite.replaceChildren(h("div", { class: "conv-tete" }, h("div", null, h("b", null, sc.qui), h("span", { class: "muted" }, sc.lieu)), h("button", { type: "button", class: "btn small", onclick: () => { stopVoix(); CONV = null; render(); } }, "Quitter")),
      C.i === 0 && !C.fin ? h("p", { class: "conv-mots" }, sc.mots.join("  ·  ")) : "", fil, C.fin ? bilanConv(C) : saisie(C, T));
    if (parler) direLangue(C.fil.filter(m => !m.qui).at(-1).t, L);
    if (C.i) boite.querySelector(".fil > :last-child")?.scrollIntoView({ block: "nearest" });
  };
  const bulle = m => m.qui ? h("div", { class: "bulle moi" }, h("p", null, m.t), (m.fautes || []).map(f => h("small", null, "À noter : " + f)))
    : h("div", { class: "bulle" }, h("p", { lang: CODE_LANGUE[L] }, m.t), m.vu ? h("small", null, m.tr) : null, h("div", { class: "bulle-a" }, h("button", { type: "button", class: "link", onclick: () => direLangue(m.t, L) }, "Écouter"), h("button", { type: "button", class: "link", onclick: () => direLangue(m.t, L, .6) }, "Lentement"), m.tr ? h("button", { type: "button", class: "link", onclick: () => { m.vu = !m.vu; maj(); } }, m.vu ? "Cacher la traduction" : "Traduire") : null));
  const avancer = (C, T, texte, a) => {
    C.fil.push({ qui: 1, t: texte, fautes: a.fautes }); if (!a.manque.length && !C.aide) C.parfaits++;
    const suite = sc.tours[C.i + 1], rep = reactionDe(T, texte); C.fil.push({ qui: 0, t: suite ? rep + " " + suite.d : rep, tr: suite ? suite.t : null });
    C.essai = null; C.aide = 0; C.brouillon = ""; if (suite) C.i++; else { C.fin = true; terminerConv(C, sc); } maj(true);
  };
  const saisie = (C, T) => {
    const ta = h("textarea", { rows: 2, lang: CODE_LANGUE[L], autocapitalize: "sentences", autocorrect: "off", spellcheck: "false", "aria-label": "Ta réponse", placeholder: L === "Anglais" ? "Write your answer…" : "Scrivi la tua risposta…", oninput: () => { C.brouillon = ta.value; } }); ta.value = C.brouillon;
    const envoyer = () => { const t = ta.value.trim(); if (!t) return; const a = analyserReponse(T, t, L); if (!a.manque.length || C.essai) avancer(C, T, t, a); else { C.essai = a; maj(); boite.querySelector("textarea")?.focus(); } };
    ta.addEventListener("keydown", ev => { if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); envoyer(); } });
    return h("div", { class: "conv-saisie" }, h("p", { class: "conv-c" }, h("b", null, `${C.i + 1}/${sc.tours.length} `), T.c),
      C.essai ? h("div", { class: "vi-info" }, C.essai.ok.length ? h("span", null, "Bien : " + C.essai.ok.join(", ") + ".") : null, h("b", null, "Il manque : " + C.essai.manque.join(", ") + "."), ...C.essai.fautes.map(f => h("span", null, "À corriger : " + f)), h("span", null, "Complète ta réponse, ou envoie-la telle quelle.")) : null,
      C.aide ? h("div", { class: "vi-info" }, h("span", null, "Exemple de réponse, à adapter :"), T.m.slice(0, C.aide).map(m => h("b", { lang: CODE_LANGUE[L] }, m)), h("div", { class: "bulle-a" }, h("button", { type: "button", class: "link", onclick: () => direLangue(T.m[Math.min(C.aide, T.m.length) - 1], L) }, "Écouter l'exemple"))) : null,
      ta, h("div", { class: "form-row" }, h("button", { type: "button", class: "btn primary", onclick: envoyer }, C.essai ? "Envoyer quand même" : "Envoyer"),
        C.aide < T.m.length ? h("button", { type: "button", class: "btn", onclick: () => { C.aide++; maj(); } }, C.aide ? "Un autre exemple" : "Besoin d'aide") : null, boutonDictee(L, t => { C.brouillon = (C.brouillon + " " + t).trim(); maj(); }), boutonEcho()));
  };
  const bilanConv = C => { const n = sc.tours.length, f = [...new Set(C.fil.flatMap(m => m.fautes || []))];
    return h("div", { class: "vi-info bilan" }, h("b", null, `Conversation terminée : ${C.parfaits} réponse${C.parfaits > 1 ? "s" : ""} complète${C.parfaits > 1 ? "s" : ""} sur ${n}, sans aide.`), f.length ? h("span", null, "À retenir pour la prochaine fois :") : h("span", null, "Aucune faute fréquente repérée. L'application ne vérifie pas tout : relis-toi à voix haute."), f.length ? h("ul", { class: "ul" }, f.map(x => h("li", null, x))) : null,
      h("div", { class: "form-row" }, h("button", { type: "button", class: "btn primary", onclick: () => { CONV = null; render(); } }, "Choisir une autre situation"), h("button", { type: "button", class: "btn", onclick: () => { CONV = nouvelleConv(sc.id); maj(true); } }, "Recommencer"))); };
  maj(); return boite;
}
function terminerConv(C, sc) {
  const e = JSON.parse(JSON.stringify(etatConv())), score = Math.round(C.parfaits / sc.tours.length * 100), at = new Date().toISOString(), av = e.faites[sc.id];
  e.faites[sc.id] = { n: (av?.n || 0) + 1, date: at, score: Math.max(score, av?.score || 0) };
  e.copies = [...e.copies, { scene: sc.id, date: at, l: C.fil.map(m => ({ qui: m.qui, t: m.t.slice(0, 400) })) }].slice(-12); saveProgres("conv", e);
}
function boutonDictee(L, recu) {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R || !etatConv().micro) return null;
  const b = h("button", { type: "button", class: "btn", onclick: () => { stopVoix(); const r = new R(); r.lang = CODE_LANGUE[L]; b.disabled = true; b.textContent = "Je t'écoute…"; const fin = t => { b.disabled = false; b.textContent = t; }; r.onresult = ev => recu(ev.results[0][0].transcript); r.onerror = () => fin("Je n'ai pas entendu, réessaie"); r.onend = () => fin("Répondre en parlant"); try { r.start(); } catch (_) { fin("Répondre en parlant"); } } }, "Répondre en parlant"); return b;
}
let _echo = null;
function boutonEcho() {
  // s'enregistrer puis se réécouter : le son reste en mémoire sur l'appareil
  if (!window.MediaRecorder || !navigator.mediaDevices) return null; const zone = h("span", { class: "echo" });
  const b = h("button", { type: "button", class: "btn", onclick: async () => {
    if (_echo?.state === "recording") { _echo.stop(); return; }
    try { stopVoix(); const flux = await navigator.mediaDevices.getUserMedia({ audio: true }), m = [], r = _echo = new MediaRecorder(flux); r.ondataavailable = ev => m.push(ev.data);
      r.onstop = () => { flux.getTracks().forEach(t => t.stop()); b.textContent = "M'enregistrer"; zone.replaceChildren(h("audio", { controls: true, src: URL.createObjectURL(new Blob(m, { type: r.mimeType })) })); };
      r.start(); b.textContent = "Arrêter l'enregistrement"; setTimeout(() => r.state === "recording" && r.stop(), 30000);
    } catch (_) { zone.textContent = "Micro non autorisé."; } } }, "M'enregistrer"); return h("span", { class: "echo-b" }, b, zone);
}
function cartesConversation(lundi) {
  // une conversation par semaine, le samedi : anglais et italien en alternance
  const n = Math.round(deIso(lundi) / 604800000), langue = Math.abs(n) % 2 ? "Anglais" : "Italien", d = plusJ(lundi, 5);
  if (lundi < "2026-12-21") return [];
  const faite = () => etatConv().copies.some(c => { const j = isoJ(new Date(c.date)); return j >= lundi && j < plusJ(lundi, 7) && c.scene.startsWith(langue === "Anglais" ? "en-" : "it-"); });
  return [{ id: "conv_" + lundi, date: d, type: "conv", langue, scene: sceneConseillee(langue), titre: "Conversation en " + langue.toLowerCase(), duree: 8, texte: SCENES.find(x => x.id === sceneConseillee(langue)).titre, auto: faite }];
}


/* Banque de questions et explications détaillées (23/12/2026).
   BANQUE : questions rédigées pour l'élève, par chapitre. Les réponses sont repérées par leur numéro :
   ajouter à la fin d'un chapitre, ne jamais supprimer ni changer l'ordre.
   DETAILS : explication complète des questions de la base, repérée par cleDetail(question) ;
   si le texte de la question change, son explication détaillée n'est plus affichée. */
const BANQUE = {
  "Mathématiques:M1": [
    {"q": "Calcule 3/4 × 8/9, en simplifiant.", "type": "qcm", "options": ["2/3", "27/32", "11/13", "24/13"], "answer": 0, "explication": "3/4 × 8/9 = 24/36 = 2/3.", "detail": "On multiplie les numérateurs entre eux et les dénominateurs entre eux, sans chercher un dénominateur commun. On peut simplifier avant : 3 avec 9, et 8 avec 4. Le piège 27/32 vient de la règle de la division."},
    {"q": "Quel est le résultat de 5 − 2 × (4 − 7) ?", "type": "qcm", "options": ["−1", "−9", "9", "11"], "answer": 3, "explication": "4 − 7 = −3, puis 2 × (−3) = −6, puis 5 − (−6) = 11.", "detail": "Parenthèses d'abord, multiplication ensuite, soustraction à la fin. Le piège −9 vient de (5 − 2) × (−3) : la multiplication est prioritaire sur la soustraction."},
    {"q": "Une recette demande 3/4 de litre de lait pour 6 personnes. Pour 2 personnes, il faut ___ de litre. (écris une fraction)", "type": "trou", "answer": ["1/4", "3/12"], "explication": "2 personnes, c'est trois fois moins : 3/4 ÷ 3 = 1/4.", "detail": "Diviser par 3, c'est multiplier par 1/3 : 3/4 × 1/3 = 3/12 = 1/4. Vérification : 3 fois 1/4 de litre redonne bien 3/4."},
    {"q": "Pour calculer 1/3 + 2/3 × 1/2, on commence par l'addition.", "type": "vf", "answer": false, "explication": "La multiplication est prioritaire : 2/3 × 1/2 = 1/3, puis 1/3 + 1/3 = 2/3.", "detail": "Les priorités sont les mêmes avec des fractions qu'avec des nombres entiers. Si tu fais l'addition d'abord, tu trouves 1 × 1/2 = 1/2, ce qui est faux."},
  ],
  "Mathématiques:M2": [
    {"q": "Une feuille de papier mesure 0,1 mm d'épaisseur. En mètre, cela fait :", "type": "qcm", "options": ["10⁻³ m", "10⁴ m", "10⁻⁴ m", "10⁻¹ m"], "answer": 2, "explication": "0,1 mm = 10⁻¹ × 10⁻³ m = 10⁻⁴ m.", "detail": "Milli veut dire 10⁻³. On remplace le préfixe, puis on ajoute les exposants : −1 + (−3) = −4. Un nombre de mètres plus petit que 1 a forcément un exposant négatif."},
    {"q": "Écris l'exposant : 10⁵ × 10⁻² = 10^___", "type": "trou", "answer": ["3"], "explication": "On ajoute les exposants : 5 + (−2) = 3.", "detail": "C'est 100 000 × 0,01 = 1 000, soit 10³. Ajouter un exposant négatif revient à soustraire. Si tu trouves −10, tu as multiplié les exposants."},
    {"q": "La distance entre la Terre et le Soleil est d'environ 150 000 000 km. En notation scientifique :", "type": "qcm", "options": ["1,5 × 10⁸ km", "15 × 10⁷ km", "1,5 × 10⁷ km", "0,15 × 10⁹ km"], "answer": 0, "explication": "Un seul chiffre non nul avant la virgule, puis 8 rangs.", "detail": "Pour passer de 1,5 à 150 000 000, on décale la virgule de 8 rangs vers la droite. 15 × 10⁷ est la même distance, mais ce n'est pas une notation scientifique, car 15 est plus grand que 10."},
    {"q": "(−1)¹⁰⁰ est égal à −1.", "type": "vf", "answer": false, "explication": "L'exposant 100 est pair, donc le résultat est positif : 1.", "detail": "Les facteurs −1 se regroupent deux par deux, et chaque paire donne +1. Avec un exposant impair, par exemple 101, il resterait un −1 tout seul et le résultat serait −1."},
  ],
  "Mathématiques:M3": [
    {"q": "Un fleuriste a 48 roses et 36 tulipes. Il veut faire le plus grand nombre de bouquets identiques, sans qu'il reste de fleur. Combien de bouquets ?", "type": "qcm", "options": ["12", "84", "144", "6"], "answer": 0, "explication": "Le PGCD de 48 et 36 est 12.", "detail": "48 = 2⁴ × 3 et 36 = 2² × 3², donc PGCD = 2² × 3 = 12. Chaque bouquet contient 4 roses et 3 tulipes. 6 bouquets marcheraient aussi, mais ce n'est pas le plus grand nombre. 144 est le PPCM."},
    {"q": "Une ampoule clignote toutes les 12 s, une autre toutes les 18 s. Elles viennent de clignoter ensemble. Dans combien de temps clignoteront-elles de nouveau ensemble ?", "type": "qcm", "options": ["36 s", "6 s", "30 s", "216 s"], "answer": 0, "explication": "Le PPCM de 12 et 18 est 36.", "detail": "Multiples de 12 : 12, 24, 36. Multiples de 18 : 18, 36. Le premier commun est 36. Le piège 216 = 12 × 18 est bien un multiple commun, mais pas le plus petit. 6 est le PGCD."},
    {"q": "Vrai ou faux : la somme de deux nombres premiers est toujours un nombre pair.", "type": "vf", "answer": false, "explication": "Contre-exemple : 2 + 3 = 5, qui est impair.", "detail": "Un seul contre-exemple suffit pour prouver qu'une affirmation avec « toujours » est fausse. En revanche, pour prouver qu'elle est vraie, des exemples ne suffisent jamais : il faut une démonstration."},
    {"q": "Rends la fraction irréductible : 84/126 = ___", "type": "trou", "answer": ["2/3"], "explication": "Le PGCD de 84 et 126 est 42 : 84 ÷ 42 = 2 et 126 ÷ 42 = 3.", "detail": "Avec les facteurs premiers : 84 = 2² × 3 × 7 et 126 = 2 × 3² × 7. On barre les facteurs communs 2, 3 et 7. Il reste 2 en haut et 3 en bas."},
  ],
  "Mathématiques:M4": [
    {"q": "Développe et réduis : −3(2x − 5)", "type": "qcm", "options": ["−6x + 15", "−6x − 5", "−6x − 15", "6x − 15"], "answer": 0, "explication": "−3 × 2x = −6x et −3 × (−5) = +15.", "detail": "Le facteur −3 multiplie chaque terme, avec son signe. Deux signes − donnent un +. Test avec x = 1 : −3 × (2 − 5) = 9 et −6 + 15 = 9."},
    {"q": "Pour prouver que la somme de trois entiers consécutifs est toujours un multiple de 3, on écrit :", "type": "qcm", "options": ["n + n + n = 3n", "3 + 4 + 5 = 12, donc c'est vrai", "1 + 2 + 3 = 6, et 6 est un multiple de 3", "n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)"], "answer": 3, "explication": "On utilise une lettre qui représente n'importe quel entier.", "detail": "Des exemples vérifient quelques cas, pas tous. Avec n, on traite tous les nombres d'un coup. Et 3(n + 1) est 3 multiplié par un entier : c'est la définition d'un multiple de 3."},
    {"q": "Factorise : 5x + 5 × 7 = 5(x + ___)", "type": "trou", "answer": ["7"], "explication": "Le facteur commun est 5 : il reste x et 7.", "detail": "Factoriser, c'est utiliser la distributivité à l'envers : k × a + k × b = k × (a + b). Vérifie toujours en développant : 5(x + 7) = 5x + 35."},
    {"q": "x × x + x + x est égal à :", "type": "qcm", "options": ["x² + 2x", "x⁴", "4x", "3x²"], "answer": 0, "explication": "x × x = x² et x + x = 2x.", "detail": "Le produit de deux x donne un carré, la somme de deux x donne un double. On ne peut pas aller plus loin : x² et 2x ne sont pas des termes semblables. Test avec x = 3 : 9 + 6 = 15."},
  ],
  "Mathématiques:M6": [
    {"q": "Un cycliste parcourt 15 km en 45 min. Quelle est sa vitesse moyenne ?", "type": "qcm", "options": ["20 km/h", "30 km/h", "33 km/h", "11,25 km/h"], "answer": 0, "explication": "45 min = 0,75 h, et 15 ÷ 0,75 = 20.", "detail": "v = d ÷ t, avec t en heures : 45 min = 45/60 h = 0,75 h, et non 0,45 h. Le piège 33 vient de 15 ÷ 0,45. Autre méthode : 5 km en 15 min, donc 20 km en 60 min."},
    {"q": "0,7 h = ___ min", "type": "trou", "answer": ["42"], "explication": "0,7 × 60 = 42 min.", "detail": "Une heure compte 60 minutes, pas 100. 0,7 h n'est donc pas 70 min. Pour passer des heures décimales aux minutes, on multiplie toujours par 60."},
    {"q": "90 km/h correspondent à :", "type": "qcm", "options": ["15 m/s", "324 m/s", "9 m/s", "25 m/s"], "answer": 3, "explication": "90 ÷ 3,6 = 25.", "detail": "90 km = 90 000 m et 1 h = 3 600 s, donc 90 000 ÷ 3 600 = 25 m/s. Pour passer de km/h à m/s, on divise par 3,6. Pour l'inverse, on multiplie. 324 est obtenu en se trompant de sens."},
    {"q": "Aller à 10 km/h puis revenir par le même chemin à 30 km/h donne une vitesse moyenne de 20 km/h.", "type": "vf", "answer": false, "explication": "On passe plus de temps à rouler lentement : la moyenne est de 15 km/h.", "detail": "Prends 30 km à l'aller : 3 h. Au retour : 1 h. En tout, 60 km en 4 h, soit 15 km/h. On ne fait jamais la moyenne des vitesses : on calcule distance totale ÷ temps total."},
  ],
  "Mathématiques:M11": [
    {"q": "Une échelle de 5 m est posée contre un mur vertical. Son pied est à 3 m du mur. À quelle hauteur touche-t-elle le mur ?", "type": "qcm", "options": ["8 m", "4 m", "√34 m", "2 m"], "answer": 1, "explication": "h² = 5² − 3² = 25 − 9 = 16, donc h = 4 m.", "detail": "L'échelle est l'hypoténuse, car l'angle droit est entre le mur et le sol. On cherche un côté de l'angle droit : on soustrait les carrés. Une réponse plus longue que l'échelle, comme √34 ≈ 5,8, est impossible."},
    {"q": "Le triangle RST est rectangle en S. Son hypoténuse est le segment [___].", "type": "trou", "answer": ["RT", "TR", "[RT]", "[TR]"], "explication": "L'hypoténuse est en face de l'angle droit S.", "detail": "Les côtés [RS] et [ST] touchent le sommet S : ce sont les côtés de l'angle droit. Le troisième côté, celui qui n'a pas la lettre S, est l'hypoténuse."},
    {"q": "Un triangle a pour côtés 7 cm, 8 cm et 11 cm. Que peut-on conclure ?", "type": "qcm", "options": ["Il est rectangle d'après la réciproque", "On ne peut rien dire", "Il est rectangle, car 7 + 8 > 11", "Il n'est pas rectangle, car 121 ≠ 113"], "answer": 3, "explication": "11² = 121 et 7² + 8² = 49 + 64 = 113.", "detail": "On compare le carré du plus grand côté à la somme des carrés des deux autres. Ils sont différents : le triangle n'est pas rectangle, d'après la contraposée de Pythagore. 7 + 8 > 11 prouve seulement que le triangle existe."},
    {"q": "Si BC² = 50, alors BC = 25.", "type": "vf", "answer": false, "explication": "BC = √50 ≈ 7,07.", "detail": "On cherche le nombre dont le carré vaut 50, pas sa moitié. Encadre pour vérifier : 7² = 49 et 8² = 64, donc BC est un peu plus grand que 7."},
  ],
  "Mathématiques:M12": [
    {"q": "ABC est un triangle, M est sur [AB], N est sur [AC] et (MN) // (BC). Quelle égalité est juste ?", "type": "qcm", "options": ["AM/AN = BC/MN", "AM/MB = MN/BC", "AB/AM = AN/AC", "AM/AB = AN/AC = MN/BC"], "answer": 3, "explication": "Petit triangle sur grand triangle, dans les trois rapports.", "detail": "En haut, les côtés de AMN ; en bas, les côtés correspondants de ABC. Toutes les longueurs partent de A : on utilise AB, pas MB. Mélanger les deux triangles est l'erreur la plus courante."},
    {"q": "ABC est un triangle, M est sur [AB], N est sur [AC], (MN) // (BC). AM = 4, AB = 10 et AC = 15. AN = ___", "type": "trou", "answer": ["6"], "explication": "AN = 15 × 4/10 = 6.", "detail": "On écrit AM/AB = AN/AC, soit 4/10 = AN/15, puis le produit en croix : AN = 4 × 15 ÷ 10 = 6. Vérifie : AN doit être plus petit que AC."},
    {"q": "Le théorème de Thalès sert à calculer une longueur. Sa réciproque sert à :", "type": "qcm", "options": ["calculer une aire", "calculer un angle", "prouver qu'un triangle est rectangle", "prouver que deux droites sont parallèles"], "answer": 3, "explication": "Rapports égaux et points alignés dans le même ordre : les droites sont parallèles.", "detail": "Regarde ce que demande l'énoncé. « Calculer une longueur » avec des parallèles : théorème. « Les droites sont-elles parallèles ? » : réciproque ou contraposée. « Triangle rectangle ? » : Pythagore."},
    {"q": "Deux triangles qui ont les mêmes angles ont forcément les mêmes longueurs.", "type": "vf", "answer": false, "explication": "Ils sont semblables, mais pas forcément égaux.", "detail": "Pense à une photo et à son agrandissement : les angles sont identiques, les longueurs sont proportionnelles. Il faut au moins une longueur égale pour que les triangles soient superposables."},
  ],
  "Mathématiques:M14": [
    {"q": "Pour décrire complètement une rotation, laquelle de ces phrases convient ?", "type": "qcm", "options": ["Rotation de 90°", "Rotation de centre O", "Rotation de centre O, d'angle 90°, dans le sens horaire", "Rotation de O vers A"], "answer": 2, "explication": "Il faut le centre, l'angle et le sens.", "detail": "Si l'une des trois informations manque, on peut construire plusieurs images. Dans une copie, prends l'habitude d'écrire les trois dans une même phrase."},
    {"q": "Une homothétie de centre O transforme A en A'. OA = 4 cm, OA' = 10 cm, et A' est du même côté que A. Son rapport est ___", "type": "trou", "answer": ["2,5", "2.5", "5/2"], "explication": "k = OA' ÷ OA = 10 ÷ 4 = 2,5.", "detail": "On divise la longueur d'arrivée par la longueur de départ. Le rapport est positif, car A et A' sont du même côté du centre. À l'envers, tu trouverais 0,4, une réduction."},
    {"q": "L'aiguille des minutes d'une horloge tourne pendant 20 minutes. De quel angle a-t-elle tourné ?", "type": "qcm", "options": ["20°", "120°", "60°", "200°"], "answer": 1, "explication": "360° en 60 min, donc 6° par minute : 20 × 6 = 120°.", "detail": "20 minutes représentent un tiers d'heure, donc un tiers de tour : 360 ÷ 3 = 120°. C'est une rotation dans le sens horaire, dont le centre est celui de l'horloge."},
    {"q": "Une homothétie de rapport −1,5 est une réduction, car −1,5 est plus petit que 1.", "type": "vf", "answer": false, "explication": "On regarde |k| = 1,5, qui est supérieur à 1 : c'est un agrandissement.", "detail": "Le signe indique seulement de quel côté du centre se trouve l'image. La taille dépend de la valeur sans le signe : les longueurs sont multipliées par 1,5."},
  ],
  "Mathématiques:M15": [
    {"q": "Une maquette de voiture est à l'échelle 1/10. La vraie voiture a une surface à peindre de 12 m². Quelle est celle de la maquette ?", "type": "qcm", "options": ["0,12 m²", "120 m²", "0,012 m²", "1,2 m²"], "answer": 0, "explication": "Les aires sont multipliées par (1/10)² = 1/100 : 12 ÷ 100 = 0,12 m².", "detail": "Le rapport 1/10 concerne les longueurs. Pour une aire, on l'élève au carré. 1,2 m² est l'erreur classique : avoir divisé seulement par 10. 0,012 serait pour un volume."},
    {"q": "Une boîte est agrandie avec un rapport 3. Son volume de 2 L devient ___ L", "type": "trou", "answer": ["54"], "explication": "2 × 3³ = 2 × 27 = 54 L.", "detail": "Le volume est multiplié par k³, soit 3 × 3 × 3 = 27. Le litre est une unité de volume, c'est l'indice qui te dit d'utiliser le cube."},
    {"q": "L'aire d'une figure passe de 5 cm² à 80 cm² lors d'un agrandissement. Quel est le rapport k ?", "type": "qcm", "options": ["16", "75", "8", "4"], "answer": 3, "explication": "80 ÷ 5 = 16 = k², donc k = 4.", "detail": "16 est le coefficient des aires, pas celui des longueurs. Pour trouver k, on cherche le nombre positif dont le carré vaut 16. Une longueur de 3 cm deviendrait donc 12 cm."},
    {"q": "1 m² est égal à 100 cm².", "type": "vf", "answer": false, "explication": "1 m² = 100 cm × 100 cm = 10 000 cm².", "detail": "Une aire multiplie deux longueurs, donc le changement d'unité se fait deux fois. Pour les volumes, il se fait trois fois : 1 m³ = 1 000 000 cm³."},
  ],
  "Physique-chimie:P1": [
    {"q": "L'atome d'aluminium a pour numéro atomique Z = 13. L'ion aluminium Al³⁺ possède :", "type": "qcm", "options": ["13 protons et 16 électrons", "16 protons et 13 électrons", "13 protons et 10 électrons", "10 protons et 13 électrons"], "answer": 2, "explication": "Trois électrons perdus : 13 − 3 = 10. Les protons ne changent pas.", "detail": "La charge 3+ signifie qu'il y a trois charges positives de plus que de négatives. L'atome a donc perdu trois électrons. Si le nombre de protons changeait, ce ne serait plus de l'aluminium."},
    {"q": "Quelle est la bonne écriture du symbole du fer ?", "type": "qcm", "options": ["Fr", "Fe", "FE", "fe"], "answer": 1, "explication": "Une majuscule, puis une minuscule : Fe.", "detail": "Un symbole mal écrit change de sens : Co est le cobalt, CO la molécule de monoxyde de carbone. Fe vient du latin ferrum. Fr est le francium."},
    {"q": "Un atome neutre possède 17 électrons. Son numéro atomique Z est égal à ___", "type": "trou", "answer": ["17"], "explication": "Atome neutre : autant de protons que d'électrons, donc Z = 17.", "detail": "Z est le nombre de protons. Pour un ion, le raisonnement serait différent : il faudrait tenir compte de la charge. Z = 17 est le chlore."},
    {"q": "Un ion sodium Na⁺ et un atome de sodium Na ont le même noyau.", "type": "vf", "answer": true, "explication": "Seul le nombre d'électrons change.", "detail": "L'atome a perdu un électron, qui se trouve autour du noyau. Le noyau, avec ses 11 protons et ses 12 neutrons, n'est pas touché. C'est vrai pour toutes les réactions chimiques."},
  ],
  "Physique-chimie:P2": [
    {"q": "On dilue une solution de pH 2 avec beaucoup d'eau. Quel pH peut-on obtenir ?", "type": "qcm", "options": ["1", "9", "13", "5"], "answer": 3, "explication": "Le pH augmente et se rapproche de 7 sans le dépasser.", "detail": "L'eau ajoutée rend la solution moins acide. pH 1 serait plus acide qu'au départ, et 9 ou 13 seraient basiques : ajouter une eau neutre ne peut pas rendre une solution basique."},
    {"q": "Quel test permet de reconnaître le dioxyde de carbone ?", "type": "qcm", "options": ["Il trouble l'eau de chaux", "Il fait « pop » près d'une flamme", "Il bleuit le sulfate de cuivre", "Il rallume une bûchette incandescente"], "answer": 0, "explication": "Le CO₂ trouble l'eau de chaux.", "detail": "Chaque test a son espèce : la petite détonation reconnaît le dihydrogène, la bûchette qui se rallume le dioxygène, et le sulfate de cuivre anhydre qui devient bleu l'eau."},
    {"q": "Dans une solution basique, l'ion majoritaire est l'ion ___ (son nom).", "type": "trou", "answer": ["hydroxyde", "ion hydroxyde", "hydroxydes"], "explication": "L'ion HO⁻ s'appelle l'ion hydroxyde.", "detail": "Hydroxyde rappelle hydrogène (H) et oxygène (O). Ne le confonds pas avec l'ion hydrogène H⁺, majoritaire dans les solutions acides."},
    {"q": "Sur un graphique, le pH de la salive passe sous 5,5 entre la 5ᵉ et la 25ᵉ minute après un repas. Sous 5,5, l'émail est attaqué. Quelle phrase est juste ?", "type": "qcm", "options": ["L'émail n'est jamais attaqué", "L'émail est attaqué pendant 25 min", "L'émail est attaqué pendant 20 min", "L'émail est attaqué pendant 5 min"], "answer": 2, "explication": "25 − 5 = 20 minutes sous le seuil.", "detail": "Pour lire un seuil, repère les deux endroits où la courbe le traverse, puis calcule l'écart. 25 est l'instant où l'attaque s'arrête, pas sa durée. Dans ta réponse, cite toujours les valeurs lues."},
  ],
  "Physique-chimie:P6": [
    {"q": "Un livre est posé sur une table. L'énoncé dit : « Nommer les forces qui agissent sur le livre. » Quelle réponse convient ?", "type": "qcm", "options": ["F Terre/livre et F table/livre", "10 N et 10 N", "F livre/table", "Verticale, vers le bas"], "answer": 0, "explication": "On nomme chaque force sous la forme F acteur/receveur.", "detail": "Le livre est le receveur, il est donc à droite de la barre. « Verticale, vers le bas » serait la réponse à « décrire ». Nommer = dire qui agit sur qui. Décrire = point d'application, direction, sens, valeur.", "contexte": "« F A/B » se lit « force exercée par A sur B »."},
    {"q": "Un ballon qui roule seul sur l'herbe finit par s'arrêter parce qu'il n'a plus de force en lui.", "type": "vf", "answer": false, "explication": "Il s'arrête à cause des frottements de l'herbe et de l'air.", "detail": "Un objet ne contient pas de force : une force est toujours exercée par un acteur sur un receveur. Sans frottements, le ballon continuerait en ligne droite à la même vitesse."},
    {"q": "Échelle : 1 cm pour 5 N. Une flèche de 3,5 cm représente une force de ___ N.", "type": "trou", "answer": ["17,5", "17.5"], "explication": "3,5 × 5 = 17,5 N.", "detail": "C'est la proportionnalité dans l'autre sens : on connaît la longueur, on cherche la valeur, donc on multiplie. Pour trouver la longueur à partir de la valeur, on diviserait."},
    {"q": "Quel mot décrit le sens d'une force ?", "type": "qcm", "options": ["Horizontale", "Oblique", "Vers la droite", "Verticale"], "answer": 2, "explication": "« Vers la droite » dit de quel côté agit la force.", "detail": "Horizontale, verticale et oblique décrivent une direction, c'est-à-dire une droite. Sur chaque droite, il y a deux sens possibles, comme deux voies sur une route."},
  ],
  "Physique-chimie:P7": [
    {"q": "Un astronaute a une masse de 80 kg. Sur Mars, g = 3,7 N/kg. Quels sont sa masse et son poids sur Mars ?", "type": "qcm", "options": ["80 kg et 784 N", "296 kg et 80 N", "30 kg et 296 N", "80 kg et 296 N"], "answer": 3, "explication": "Masse inchangée : 80 kg. Poids : 80 × 3,7 = 296 N.", "detail": "La masse ne dépend pas du lieu. Le poids, oui : P = m × g. 784 N est son poids sur Terre (80 × 9,8). Vérifie les unités : masse en kg, poids en N."},
    {"q": "La Terre attire la Lune, mais elle la repousse aussi un peu, sinon la Lune tomberait.", "type": "vf", "answer": false, "explication": "La gravitation est toujours attractive.", "detail": "La Lune ne s'écrase pas parce qu'elle avance vite sur son orbite : elle tombe sans cesse autour de la Terre. C'est comme une fronde : la corde tire, elle ne repousse jamais."},
    {"q": "Si la distance entre deux astres augmente, l'attraction gravitationnelle entre eux :", "type": "qcm", "options": ["diminue", "devient répulsive", "reste la même", "augmente"], "answer": 0, "explication": "Plus ils sont éloignés, moins ils s'attirent.", "detail": "La gravitation dépend de deux choses : les masses (plus elles sont grandes, plus l'attraction est forte) et la distance (plus elle est grande, plus l'attraction est faible)."},
    {"q": "Un sac a un poids de 49 N sur Terre. Avec g = 9,8 N/kg, sa masse est de ___ kg.", "type": "trou", "answer": ["5"], "explication": "m = P ÷ g = 49 ÷ 9,8 = 5 kg.", "detail": "On part de P = m × g et on isole m en divisant par g. Ordre de grandeur : la masse en kg est environ dix fois plus petite que le poids en N. Multiplier donnerait 480 kg, impossible pour un sac."},
  ],
  "Physique-chimie:P8": [
    {"q": "Un scooter roule à 36 km/h. Avec le conducteur, sa masse est de 200 kg. Son énergie cinétique est :", "type": "qcm", "options": ["1 000 J", "20 000 J", "129 600 J", "10 000 J"], "answer": 3, "explication": "36 km/h = 10 m/s, et ½ × 200 × 10² = 10 000 J.", "detail": "Convertis d'abord : 36 ÷ 3,6 = 10 m/s. Puis ½ × 200 × 100 = 10 000. Sans conversion, tu trouves 129 600 J. Sans le ½, 20 000 J. Sans le carré, 1 000 J."},
    {"q": "Un skieur descend une piste. À mi-pente, son énergie potentielle a diminué. Où est passée cette énergie ?", "type": "qcm", "options": ["En énergie lumineuse", "En énergie chimique", "En énergie cinétique, et un peu en chaleur à cause des frottements", "Elle a disparu"], "answer": 2, "explication": "L'énergie change de forme, elle ne disparaît pas.", "detail": "Le skieur descend, donc Ep baisse ; il va plus vite, donc Ec augmente. Les frottements de la neige et de l'air transforment le reste en chaleur : l'énergie totale est conservée."},
    {"q": "La couche de gaz à effet de serre laisse passer une grande partie de la lumière visible du Soleil, mais retient une partie de l'infrarouge émis par le sol.", "type": "vf", "answer": true, "explication": "C'est le principe de l'effet de serre.", "detail": "La lumière visible entre et chauffe le sol. Le sol chaud émet de l'infrarouge, dont une partie est absorbée puis renvoyée. Plus il y a de CO₂, plus cette partie est grande."},
    {"q": "Le transfert de chaleur de proche en proche, sans déplacement de matière, s'appelle la ___.", "type": "trou", "answer": ["conduction"], "explication": "Exemple : le manche d'une cuillère métallique qui chauffe.", "detail": "Trois modes à connaître : conduction (de proche en proche), convection (la matière chaude se déplace), rayonnement (par la lumière, même dans le vide)."},
  ],
  "SVT:S1": [
    {"q": "Le groupe sanguin : A et B sont dominants sur O. Une personne est du groupe B. Quels sont ses génotypes possibles ?", "type": "qcm", "options": ["BB ou BO", "BB seulement", "BO seulement", "AB ou BB"], "answer": 0, "explication": "Un seul allèle B suffit pour être du groupe B.", "detail": "O est récessif : il est caché en présence de B. Il faut citer les deux possibilités. AB donnerait le groupe AB, car A s'exprimerait aussi."},
    {"q": "Quelle phrase utilise bien les mots gène et allèle ?", "type": "qcm", "options": ["A est un gène, B est un chromosome", "L'allèle du groupe sanguin existe en trois gènes", "Le gène du groupe sanguin existe en trois allèles : A, B et O", "Un allèle contient plusieurs gènes"], "answer": 2, "explication": "Un gène existe en plusieurs versions, les allèles.", "detail": "Pense à un parfum de glace : le gène serait « le parfum », les allèles « vanille, chocolat, fraise ». Le chromosome est beaucoup plus grand et porte des centaines de gènes."},
    {"q": "Une mutation est une modification de l'ADN d'un gène ; elle peut créer un nouvel allèle.", "type": "vf", "answer": true, "explication": "Les allèles différents viennent de mutations.", "detail": "Une mutation peut être sans effet, défavorable ou favorable. Elle n'est transmise aux enfants que si elle touche les cellules qui donnent les gamètes."},
    {"q": "Un caryotype humain montre 45 chromosomes au lieu de 46 : il en manque ___.", "type": "trou", "answer": ["1", "un"], "explication": "46 − 45 = 1.", "detail": "Pour justifier une anomalie, donne toujours les chiffres : « On compte 45 chromosomes au lieu de 46. » S'il y en a 47, il y en a un de trop : on parle de trisomie."},
  ],
  "SVT:S2": [
    {"q": "Deux parents du groupe A ont un enfant du groupe O. Quels sont leurs génotypes ?", "type": "qcm", "options": ["AA et AA", "OO et AA", "AA et AO", "AO et AO"], "answer": 3, "explication": "L'enfant est OO : chaque parent lui a donné un O.", "detail": "Raisonne à partir de l'enfant. Il a reçu un allèle de chaque parent, donc les deux possèdent O. Comme ils sont du groupe A, ils ont aussi un A : AO tous les deux."},
    {"q": "Après une mitose, une cellule humaine donne :", "type": "qcm", "options": ["deux cellules à 23 chromosomes", "deux cellules à 46 chromosomes", "quatre cellules à 23 chromosomes", "une cellule à 92 chromosomes"], "answer": 1, "explication": "La mitose conserve le nombre de chromosomes.", "detail": "La cellule copie d'abord son ADN, puis partage les copies : 46 et 46. C'est la méiose qui donne quatre cellules à 23 chromosomes, les gamètes."},
    {"q": "La méiose et la fécondation ensemble gardent le nombre de 46 chromosomes d'une génération à l'autre.", "type": "vf", "answer": true, "explication": "La méiose divise par deux, la fécondation additionne : 23 + 23 = 46.", "detail": "Sans la méiose, l'enfant aurait 92 chromosomes, ses propres enfants 184… Les deux mécanismes se compensent. Et le hasard de chacun rend chaque enfant unique."},
    {"q": "Un couple a déjà deux filles. La probabilité que le troisième enfant soit un garçon est de ___ (écris une fraction).", "type": "trou", "answer": ["1/2", "0,5", "50 %", "50%"], "explication": "Chaque naissance est indépendante : une chance sur deux.", "detail": "Le hasard n'a pas de mémoire, comme à pile ou face. À chaque fécondation, le spermatozoïde porte X ou Y avec la même probabilité, quels que soient les enfants précédents."},
  ],
  "Technologie:T3": [
    {"q": "Un portail automatique : quel élément appartient à la chaîne d'information ?", "type": "qcm", "options": ["Le détecteur de présence", "Les engrenages", "Le moteur", "La batterie"], "answer": 0, "explication": "Il acquiert une information : quelqu'un est là.", "detail": "Demande-toi si l'élément mesure ou décide (information), ou s'il fournit, transforme ou transmet de l'énergie (énergie). Moteur, batterie et engrenages font agir le portail."},
    {"q": "Dans l'expression « fonction principale » (FP), on décrit :", "type": "qcm", "options": ["à quoi sert l'objet", "la pièce utilisée", "la couleur de l'objet", "son prix"], "answer": 0, "explication": "La fonction principale dit à quel besoin l'objet répond.", "detail": "On l'écrit avec un verbe à l'infinitif : « permettre à l'utilisateur de se déplacer ». Les fonctions techniques disent ensuite comment on y arrive, et les solutions techniques quelles pièces on choisit."},
    {"q": "Pour un vélo électrique : fonction technique « convertir l'énergie électrique en mouvement ». Solution technique : le ___.", "type": "trou", "answer": ["moteur", "moteur électrique"], "explication": "Le moteur convertit l'énergie électrique en énergie mécanique.", "detail": "Une fonction technique est une action (un verbe), une solution technique est un composant (un nom). Pour « stocker l'énergie », la solution serait la batterie."},
    {"q": "Dans une lampe automatique, le capteur de lumière allume directement l'ampoule sans passer par un autre élément.", "type": "vf", "answer": false, "explication": "Il envoie une information, qui est traitée avant de commander la lampe.", "detail": "Suis le chemin : le capteur acquiert, la carte programmable traite, un ordre est communiqué, puis l'interrupteur commandé distribue l'énergie à la lampe."},
  ],
  "Technologie:T4": [
    {"q": "Quel est le point commun entre une éolienne, un barrage et une centrale nucléaire ?", "type": "qcm", "options": ["Ils dépendent du vent", "Ils émettent beaucoup de CO₂", "Ils brûlent un combustible", "Ils utilisent un alternateur"], "answer": 3, "explication": "Dans les trois cas, quelque chose tourne et entraîne un alternateur.", "detail": "Seule la façon de tourner change : le vent, la chute d'eau ou la vapeur. Le panneau photovoltaïque est l'exception. Aucun des trois ne brûle de combustible."},
    {"q": "Quelle proposition cite une énergie renouvelable ET pilotable ?", "type": "qcm", "options": ["Le charbon", "Le vent", "Le Soleil", "L'eau d'un barrage"], "answer": 3, "explication": "On ouvre les vannes quand on en a besoin, et la pluie remplit le barrage.", "detail": "Deux questions différentes : est-ce que ça se renouvelle ? Est-ce qu'on peut décider quand produire ? Le vent et le Soleil se renouvellent mais ne se commandent pas. Le charbon se commande mais s'épuise."},
    {"q": "Une centrale produit 300 MJ d'électricité à partir de 1 000 MJ d'énergie chimique. Son rendement est de ___ %.", "type": "trou", "answer": ["30"], "explication": "300 ÷ 1 000 = 0,30, soit 30 %.", "detail": "Le rendement compare l'énergie utile (l'électricité) à l'énergie reçue. Les 700 MJ restants ne disparaissent pas : ils partent surtout en chaleur. Un rendement ne dépasse jamais 100 %."},
    {"q": "Le nucléaire est une énergie renouvelable parce qu'il émet très peu de CO₂.", "type": "vf", "answer": false, "explication": "L'uranium s'épuise : il n'est pas renouvelable.", "detail": "Renouvelable parle de la ressource (se reconstitue-t-elle ?), bas carbone parle des émissions. Le nucléaire est bas carbone, mais son combustible est extrait du sol en quantité limitée."},
  ],
  "Français:F1": [
    {"q": "« Dès que la nuit tombe, les chats sortent. » « Dès que » est :", "type": "qcm", "options": ["un adverbe", "un pronom relatif", "une préposition", "une locution conjonctive de subordination"], "answer": 3, "explication": "Elle introduit une proposition subordonnée circonstancielle de temps.", "detail": "« Dès que » n'a pas d'antécédent : ce n'est pas un pronom relatif. Une locution conjonctive est une conjonction en plusieurs mots : parce que, bien que, afin que. Avec « dès » seul, suivi d'un nom, ce serait une préposition."},
    {"q": "« Paul, que ses amis admirent, reste modeste. » Quel est l'antécédent de « que » ?", "type": "qcm", "options": ["admirent", "ses amis", "modeste", "Paul"], "answer": 3, "explication": "« Que » remplace « Paul » : ses amis admirent Paul.", "detail": "Remplace le pronom par le nom qui précède et vérifie que la phrase a du sens. L'antécédent est presque toujours juste avant le pronom relatif. « Ses amis » est le sujet de « admirent »."},
    {"q": "« Elle devient célèbre. » « célèbre » est ___ du sujet. (un mot)", "type": "trou", "answer": ["attribut"], "explication": "Après le verbe d'état « devenir », c'est un attribut du sujet.", "detail": "Verbes d'état : être, paraître, sembler, devenir, demeurer, rester, avoir l'air, passer pour. Ils relient une qualité au sujet. Ne réponds pas « épithète » : l'épithète est collée au nom, sans verbe."},
    {"q": "« Nature » et « classe grammaticale » veulent dire la même chose.", "type": "vf", "answer": true, "explication": "Ce sont deux noms pour la même idée : nom, verbe, adjectif, pronom…", "detail": "Au brevet, l'erreur la plus fréquente est de répondre par une fonction (sujet, COD) quand on demande la nature. Astuce : la nature se trouve dans le dictionnaire, la fonction se trouve dans la phrase."},
  ],
  "Français:F3": [
    {"q": "« Quand il arriva, elle ___ depuis une heure. » Quelle forme montre que son départ est antérieur ?", "type": "qcm", "options": ["partait", "est partie", "partira", "était partie"], "answer": 3, "explication": "Plus-que-parfait : était partie.", "detail": "Le récit est au passé simple (« arriva »). L'action qui a eu lieu avant se met au plus-que-parfait : auxiliaire à l'imparfait + participe passé. Le passé composé « est partie » irait avec un récit au présent."},
    {"q": "Relève la phrase où le présent a une valeur de narration.", "type": "qcm", "options": ["Il joue au foot le samedi.", "Hier, je marchais tranquillement ; tout à coup, un sanglier surgit et fonce sur moi.", "Je t'appelle demain.", "Le Soleil se lève à l'est."], "answer": 1, "explication": "Un présent au milieu d'un récit au passé rend l'action vivante.", "detail": "Les autres : présent de vérité générale (le Soleil), présent à valeur de futur proche (demain), présent d'habitude (le samedi). Pour justifier, cite l'indice : ici « hier » et l'imparfait « marchais » montrent que l'action est passée."},
    {"q": "Mets à la voix active, au même temps : « La lettre fut lue par Anne. » Anne ___ la lettre.", "type": "trou", "answer": ["lut"], "explication": "« Fut lue » est un passé simple passif : à l'actif, « lut ».", "detail": "Pour trouver le temps d'un verbe passif, regarde l'auxiliaire être : « fut » est au passé simple. Le complément d'agent (« par Anne ») devient le sujet. « A lu » serait du passé composé."},
    {"q": "« J'ai vécu » est au plus-que-parfait.", "type": "vf", "answer": false, "explication": "C'est un passé composé : auxiliaire au présent + participe passé.", "detail": "Regarde l'auxiliaire : au présent (j'ai), c'est un passé composé ; à l'imparfait (j'avais vécu), c'est un plus-que-parfait. Ce petit détail change tout le repérage des actions dans un récit."},
  ],
  "Français:F5": [
    {"q": "Dans le mot « immortalité », le radical est :", "type": "qcm", "options": ["-al", "mort", "-ité", "im-"], "answer": 1, "explication": "Le sens principal est celui de « mort ».", "detail": "im- (préfixe, le contraire) + mort (radical) + -al + -ité (suffixes) : la qualité de ce qui ne meurt pas. Au brevet, on attend le découpage ET l'explication du sens."},
    {"q": "Que veut dire « amer » dans « Il garde un souvenir amer de son échec » ?", "type": "qcm", "options": ["Qui a un goût désagréable", "Douloureux, triste", "Joyeux", "Oublié"], "answer": 1, "explication": "C'est le sens figuré.", "detail": "Au sens propre, amer décrit un goût (le café sans sucre). Appliqué à un souvenir, qu'on ne goûte pas, il décrit une émotion. Le contexte permet toujours de choisir le bon sens."},
    {"q": "Trouve l'adverbe formé sur l'adjectif « prudent » : ___", "type": "trou", "answer": ["prudemment"], "explication": "Adjectif en -ent : adverbe en -emment.", "detail": "Prudent donne prudemment, violent donne violemment : on écrit « emm » mais on prononce « amm ». Avec un adjectif en -ant, on écrit -amment : élégant, élégamment."},
    {"q": "Le suffixe « -phobe » dans « xénophobe » signifie « qui aime ».", "type": "vf", "answer": false, "explication": "-phobe signifie « qui déteste » ou « qui craint ».", "detail": "Son contraire est -phile, « qui aime » : cinéphile, bibliophile. Xéno veut dire étranger : un xénophobe rejette les étrangers."},
  ],
  "Français:F6": [
    {"q": "« Sa main était froide comme le marbre. » Quel est l'effet produit le plus juste ?", "type": "qcm", "options": ["L'auteur aime la sculpture", "La comparaison suggère une froideur proche de la mort", "La main est en pierre", "L'auteur fait rire le lecteur"], "answer": 1, "explication": "L'image du marbre évoque la froideur, la rigidité et la mort.", "detail": "Trois étapes : nommer la figure (comparaison avec « comme »), citer, puis dire ce qu'elle fait ressentir. S'arrêter à « c'est une comparaison » ne donne qu'une partie des points."},
    {"q": "« Le silence assourdissant de la foule » contient :", "type": "qcm", "options": ["une anaphore", "une hyperbole", "une énumération", "un oxymore"], "answer": 3, "explication": "« Silence » et « assourdissant » se contredisent et sont côte à côte.", "detail": "L'oxymore réunit deux mots opposés dans un même groupe. L'effet : montrer que ce silence est si pesant qu'on le ressent comme un bruit. L'antithèse, elle, oppose deux idées plus éloignées dans la phrase."},
    {"q": "« Va, je ne te hais point » (Corneille, Le Cid) veut dire « je t'aime ». Cette figure s'appelle une ___.", "type": "trou", "answer": ["litote"], "explication": "On dit moins pour faire entendre plus.", "detail": "Chimène ne peut pas avouer son amour à celui qui a tué son père : elle le dit à moitié. L'hyperbole ferait l'inverse et l'antiphrase dirait le contraire."},
    {"q": "« La ville dort » est une personnification.", "type": "vf", "answer": true, "explication": "Dormir est une action d'être vivant, attribuée à une ville.", "detail": "L'effet : la ville paraît calme et vivante à la fois. On peut aussi y voir une métonymie (la ville pour ses habitants) : en français, une réponse justifiée est toujours meilleure qu'un nom tout seul."},
  ],
  "Français:F8": [
    {"q": "Quelle réponse est la mieux justifiée ? « Il fit les cent pas, regarda l'horloge, puis la porte. Quel sentiment éprouve le personnage ? »", "type": "qcm", "options": ["Il fait les cent pas.", "Je pense qu'il est triste.", "Il est impatient, car il « fit les cent pas » et « regarda l'horloge » : il surveille le temps qui passe.", "Il est impatient."], "answer": 2, "explication": "Elle affirme, cite et explique.", "detail": "« Il est impatient » est juste, mais sans preuve. « Je pense qu'il est triste » ne s'appuie pas sur le texte. « Il fait les cent pas » recopie sans interpréter. Modèle à retenir : j'affirme, car « citation », ce qui montre que…"},
    {"q": "« Il me tendit la main ; je la regardai sans bouger. » Que comprend-on entre les lignes ?", "type": "qcm", "options": ["Le narrateur refuse de saluer cet homme", "Le narrateur n'a pas vu la main", "Le narrateur est paralysé", "Le narrateur admire sa main"], "answer": 0, "explication": "Ne pas serrer une main tendue est un refus.", "detail": "Le texte ne dit pas « je refusai » : c'est implicite. Les indices sont « regardai » (il l'a donc vue) et « sans bouger ». Relie-les à ce que tu sais de la vie : ne pas répondre à un salut, c'est rejeter quelqu'un."},
    {"q": "Un contresens, c'est comprendre l'inverse de ce que dit le texte.", "type": "vf", "answer": true, "explication": "Il vient souvent d'une négation ou d'une ironie mal lue.", "detail": "Pour l'éviter, relis la phrase entière et celle d'avant, repère les négations (ne… guère, à peine, loin de) et demande-toi qui parle. « Il n'était pas peu fier » veut dire qu'il était très fier."},
    {"q": "Quand on recopie les mots exacts d'un texte, on les place entre ___.", "type": "trou", "answer": ["guillemets", "des guillemets"], "explication": "Les guillemets montrent que les mots sont ceux de l'auteur.", "detail": "Intègre la citation dans ta phrase : L'auteur se sent seul, car il parle d'une « maison vide ». Une citation seule, posée sans phrase, ne prouve rien."},
  ],
  "Français:F10": [
    {"q": "« Je revois encore cette cuisine où, enfant, je lisais en cachette. » Quel est le temps de l'écriture ?", "type": "qcm", "options": ["« je lisais »", "« Je revois »", "« en cachette »", "« enfant »"], "answer": 1, "explication": "« Je revois » est au présent : c'est l'adulte qui écrit.", "detail": "Une autobiographie a deux époques : le moment où l'on écrit (présent, l'adulte) et le moment raconté (passé, l'enfant). Repérer les deux « je » permet d'analyser le recul de l'auteur."},
    {"q": "Pourquoi peut-on écrire sur soi ? Quelle liste correspond à des buts de l'autobiographie ?", "type": "qcm", "options": ["Inventer, faire peur, vendre", "Donner des ordres", "Expliquer une science", "Se connaître, témoigner, se justifier, transmettre"], "answer": 3, "explication": "Chaque auteur a son but.", "detail": "Montaigne veut se connaître, Rousseau se justifier, Primo Levi témoigner. Pour une question sur le but d'un texte, cherche ce que l'auteur veut obtenir du lecteur."},
    {"q": "Quand l'auteur, le narrateur et le personnage principal sont une seule et même personne, le texte est une ___.", "type": "trou", "answer": ["autobiographie"], "explication": "C'est la définition de l'autobiographie.", "detail": "Auto = soi-même, bio = vie, graphie = écriture. Si quelqu'un d'autre raconte cette vie, c'est une biographie. Si le personnage est inventé, c'est un roman."},
    {"q": "Un journal intime est écrit au jour le jour, alors qu'une autobiographie est écrite longtemps après les faits.", "type": "vf", "answer": true, "explication": "C'est la différence principale entre les deux genres.", "detail": "Dans un journal, l'auteur ne connaît pas la suite : Anne Frank ignore son avenir, ce qui rend la lecture bouleversante. Dans une autobiographie, il regarde sa vie en connaissant déjà la fin."},
  ],
  "Français:F11": [
    {"q": "Un humoriste dit : « Nos députés travaillent tellement qu'ils dorment à l'Assemblée. » C'est :", "type": "qcm", "options": ["une métaphore", "de l'ironie", "une description objective", "un compliment sincère"], "answer": 1, "explication": "Il fait semblant de féliciter pour critiquer.", "detail": "L'indice est la contradiction entre « travaillent tellement » et « dorment ». Quand un éloge semble absurde, cherche la critique cachée."},
    {"q": "La Fontaine ouvre Le Loup et l'Agneau par : « La raison du plus fort est toujours la meilleure. » Que dénonce-t-il ?", "type": "qcm", "options": ["L'injustice du pouvoir fondé sur la force", "La bêtise des agneaux", "La faim des loups", "Le manque d'eau"], "answer": 0, "explication": "Celui qui est fort impose sa loi, même quand il a tort.", "detail": "Dans Le Loup et l'Agneau, l'agneau a de bons arguments, mais il est mangé quand même. La morale constate une injustice : La Fontaine ne l'approuve pas. La lire comme un conseil serait un contresens."},
    {"q": "Un récit court et plaisant qui illustre une leçon, comme la fable ou le conte philosophique, s'appelle un ___.", "type": "trou", "answer": ["apologue"], "explication": "Fable, parabole, conte philosophique : trois formes d'apologue.", "detail": "Il convainc par l'exemple et non par un long discours. À la fin, demande-toi quelle leçon l'histoire démontre, et si elle est dite clairement ou laissée au lecteur."},
    {"q": "Dans un texte satirique, il suffit de dire que « c'est drôle » pour expliquer l'effet produit.", "type": "vf", "answer": false, "explication": "Il faut dire de qui on rit et ce que l'auteur dénonce.", "detail": "La satire a une cible. Réponse complète : « L'auteur exagère le ventre du banquier pour se moquer de sa richesse et dénoncer les inégalités. » Procédé, cible, critique."},
  ],
  "Français:F15": [
    {"q": "Réécris au pluriel : « Le cheval blessé s'est arrêté. » Les chevaux blessés se sont ___.", "type": "trou", "answer": ["arrêtés"], "explication": "Le participe s'accorde avec « les chevaux » : masculin pluriel.", "detail": "Compte les changements : le → les, cheval → chevaux, blessé → blessés, s'est → se sont, arrêté → arrêtés. Cinq modifications : au brevet, chacune rapporte ou coûte des points."},
    {"q": "Réécris avec « nous » : « Je me suis levé tôt et j'ai pris mon sac. »", "type": "qcm", "options": ["Nous nous sommes levés tôt et nous avons pris notre sac.", "Nous se sommes levés tôt et nous avons pris nos sac.", "Nous nous sommes levés tôt et nous avons pris mon sac.", "Nous nous sommes levé tôt et nous avons pris mon sac."], "answer": 0, "explication": "Levés s'accorde, et « mon » devient « notre ».", "detail": "Il ne faut pas oublier les mots liés à la personne : me → nous, mon → notre. « Pris » ne change pas, car avec avoir le COD « sac » est placé après."},
    {"q": "Quelle phrase est correcte ?", "type": "qcm", "options": ["Les fleurs que j'ai cueillies sont fanés.", "Les fleurs que j'ai cueillies sont fanées.", "Les fleurs que j'ai cueillis sont fanées.", "Les fleurs que j'ai cueilli sont fanées."], "answer": 1, "explication": "Le COD « que », mis pour « fleurs », est placé avant : cueillies.", "detail": "Avec l'auxiliaire avoir, on accorde le participe passé avec le COD s'il est avant le verbe. Avec l'auxiliaire être, on l'accorde avec le sujet : « les fleurs sont fanées ». Deux règles différentes dans la même phrase."},
    {"q": "Dans « Ils les regardent », on ajoute un s à « regardent » parce qu'il y a « les » devant.", "type": "vf", "answer": false, "explication": "Le verbe s'accorde avec son sujet « ils » : -ent.", "detail": "« Les » est ici un pronom personnel COD (complément d'objet direct), pas un déterminant. Demande « qui est-ce qui regarde ? » : ils. Un verbe à la 3e personne du pluriel ne se termine jamais par -s."},
  ],
  "Histoire-géographie-EMC:H1": [
    {"q": "Quelle phrase explique le mieux que 14-18 est une guerre totale ?", "type": "qcm", "options": ["Les soldats vivent dans les tranchées.", "Il y a eu beaucoup de morts.", "Les États mobilisent les soldats, mais aussi l'économie, les civils et les esprits par la propagande.", "La guerre a duré quatre ans."], "answer": 2, "explication": "Totale veut dire que toute la société est mobilisée.", "detail": "Les autres phrases sont vraies, mais elles parlent de la durée ou de la violence. Pour expliquer, donne un exemple par domaine : munitionnettes (économie), emprunts (argent), affiches (esprits)."},
    {"q": "Que se passe-t-il en Russie en octobre 1917 ?", "type": "qcm", "options": ["Staline devient tsar", "La Russie entre en guerre", "Lénine et les bolcheviks prennent le pouvoir", "Le tsar gagne la guerre"], "answer": 2, "explication": "C'est la révolution bolchevique.", "detail": "Il y a deux révolutions : en février, le tsar abdique ; en octobre, les bolcheviks prennent le pouvoir. Ils signent ensuite la paix avec l'Allemagne, à Brest-Litovsk, en mars 1918."},
    {"q": "Le 11 novembre 1918 est la date du traité de paix avec l'Allemagne.", "type": "vf", "answer": false, "explication": "C'est l'armistice. Le traité de Versailles est signé le 28 juin 1919.", "detail": "Armistice : on arrête de tirer. Traité : on fixe les conditions de la paix. Confondre les deux est une erreur classique dans les copies."},
    {"q": "L'extermination organisée d'un peuple s'appelle un ___.", "type": "trou", "answer": ["génocide"], "explication": "Exemple en 1915 : le génocide des Arméniens par l'Empire ottoman.", "detail": "Trois éléments dans la définition : une extermination, volontaire et organisée, d'un peuple. Dans ta réponse, nomme toujours qui le commet, qui en est victime, et quand."},
  ],
  "Histoire-géographie-EMC:H2": [
    {"q": "Quel moyen un régime totalitaire utilise-t-il pour contrôler la jeunesse ?", "type": "qcm", "options": ["Des élections libres", "Le droit de grève", "Des organisations comme les Jeunesses hitlériennes", "La liberté de la presse"], "answer": 2, "explication": "L'encadrement commence dès l'enfance.", "detail": "On y apprend l'obéissance, le sport et l'idéologie du parti. En URSS, il existait les Pionniers et les Komsomols. Les trois autres réponses sont des libertés démocratiques."},
    {"q": "Pourquoi la crise de 1929 aide-t-elle Hitler à prendre le pouvoir ?", "type": "qcm", "options": ["Elle provoque la guerre", "Elle supprime les élections", "Elle rend les Allemands plus riches", "Le chômage massif pousse des électeurs vers un parti qui promet du travail et désigne des coupables"], "answer": 3, "explication": "Le désespoir économique favorise les partis extrémistes.", "detail": "Expliquer, c'est relier une cause et une conséquence : crise, chômage (6 millions), colère, vote nazi, puis nomination de Hitler en janvier 1933."},
    {"q": "Le Front populaire est une dictature française des années 1930.", "type": "vf", "answer": false, "explication": "C'est une alliance de partis de gauche élue démocratiquement en 1936.", "detail": "Elle montre qu'une démocratie en crise peut répondre par des réformes sociales : congés payés, semaine de 40 heures. C'est l'inverse de la solution nazie."},
    {"q": "L'admiration organisée autour d'un dirigeant (portraits, statues, slogans) s'appelle le ___ de la personnalité.", "type": "trou", "answer": ["culte"], "explication": "On parle du culte de la personnalité de Staline ou de Hitler.", "detail": "Le chef est présenté comme un sauveur qui ne se trompe jamais. Face à une affiche, décris (portrait géant, foule), puis explique le but : obtenir l'obéissance."},
  ],
  "Histoire-géographie-EMC:R1": [
    {"q": "Quelle phrase explique, au lieu de seulement décrire ?", "type": "qcm", "options": ["Les femmes travaillent dans les usines, car les hommes sont mobilisés au front.", "Il y a des usines en France.", "Les usines fabriquent des obus.", "Les femmes travaillent dans les usines."], "answer": 0, "explication": "« Car » introduit la cause.", "detail": "Pour chaque fait, ajoute une cause (car, à cause de) ou une conséquence (donc, c'est pourquoi). C'est ce qui sépare une copie moyenne d'une bonne copie."},
    {"q": "Sujet : « Montrez que la ville s'étale. » Quelle problématique convient ?", "type": "qcm", "options": ["Comment et pourquoi les espaces urbains gagnent-ils sur la campagne ?", "La ville, c'est quoi ?", "J'habite en ville.", "Quelles sont les villes de France ?"], "answer": 0, "explication": "Elle reprend le sujet sous forme de question.", "detail": "Une bonne problématique utilise les mots du sujet et demande une explication (comment, pourquoi, en quoi). La conclusion devra y répondre directement."},
    {"q": "Dans un développement construit, un exemple précis comporte au moins une date, un lieu ou un ___ (une personne ou un groupe qui agit).", "type": "trou", "answer": ["acteur", "acteurs"], "explication": "Date, lieu, acteur : les trois appuis d'un exemple.", "detail": "« Des gens ont fait des lois » ne vaut rien. « En 1936, le gouvernement de Léon Blum crée les congés payés » donne la date, l'acteur et le fait."},
    {"q": "Dans l'introduction, il faut déjà donner tous les exemples.", "type": "vf", "answer": false, "explication": "L'introduction situe le sujet et pose la question.", "detail": "Les exemples viennent dans les paragraphes. Si tu dis tout au début, tu te répètes ensuite. Deux ou trois lignes suffisent."},
  ],
  "Histoire-géographie-EMC:G1": [
    {"q": "Quelle phrase relie correctement les idées ?", "type": "qcm", "options": ["La ville s'étale, donc il y a plus de champs.", "Le logement est moins cher en périurbain, donc des familles s'y installent et les trajets s'allongent.", "Les gens s'installent en périurbain, donc ils ont moins de voitures.", "Le métro est partout en périurbain."], "answer": 1, "explication": "Cause (prix), conséquence (installation), autre conséquence (trajets).", "detail": "En géographie, on raisonne en chaîne. Prix, installation, trajets, voiture, pollution : si tu relies trois maillons, ta réponse est solide."},
    {"q": "Quelle mesure peut limiter l'étalement urbain ?", "type": "qcm", "options": ["Construire des lotissements dans les champs", "Supprimer les transports en commun", "Élargir les autoroutes", "Rénover et densifier les quartiers existants"], "answer": 3, "explication": "On reconstruit la ville sur elle-même.", "detail": "Densifier, c'est loger plus d'habitants sur la même surface, par exemple sur d'anciennes usines. Les autres propositions favorisent la voiture et l'extension de la ville."},
    {"q": "Aujourd'hui, une grande majorité des Français vivent dans l'aire d'influence d'une ville.", "type": "vf", "answer": true, "explication": "Plus de 9 habitants sur 10 vivent dans une aire d'attraction d'une ville, selon l'Insee.", "detail": "Cela ne veut pas dire qu'ils habitent en ville : beaucoup vivent dans des communes périurbaines, dont une partie des habitants travaille dans le pôle."},
    {"q": "Un quartier où les habitants sont séparés selon leurs revenus illustre la ___ socio-spatiale.", "type": "trou", "answer": ["ségrégation"], "explication": "Les riches et les pauvres ne vivent pas dans les mêmes quartiers.", "detail": "Socio = social (revenus), spatiale = dans l'espace. La gentrification l'accentue, car elle pousse les plus modestes plus loin. La mixité sociale est son contraire."},
  ],
  "Histoire-géographie-EMC:E1": [
    {"q": "Des élèves veulent agir contre le gaspillage à la cantine. Quelle action est la plus précise et réaliste ?", "type": "qcm", "options": ["Peser les restes pendant une semaine avec le CVC, afficher les résultats et proposer deux tailles de portion.", "Il faut arrêter de gaspiller.", "Fermer la cantine.", "Voter une loi à l'Assemblée."], "answer": 0, "explication": "Elle dit qui, quoi, comment et pendant combien de temps.", "detail": "« Il faut » n'est pas une action. Vérifie trois points : est-ce que des élèves peuvent le faire, avec quels moyens, et à quel problème cela répond ?"},
    {"q": "Avant d'autoriser un produit dont les dangers sont mal connus, on prend des mesures par prudence. Quel principe est appliqué ?", "type": "qcm", "options": ["La laïcité", "La liberté d'expression", "L'indivisibilité", "Le principe de précaution"], "answer": 3, "explication": "Dans le doute, on évite un dommage grave pour la santé ou l'environnement.", "detail": "Il est inscrit dans la Charte de l'environnement (2004), qui a valeur constitutionnelle depuis 2005. Prévention : le risque est connu. Précaution : le risque est possible, mais pas certain."},
    {"q": "Dans un collège public, un élève peut porter un signe religieux ostensible, au nom de la liberté.", "type": "vf", "answer": false, "explication": "La loi de 2004 l'interdit dans les écoles, collèges et lycées publics.", "detail": "Le but est de garder l'école neutre, pour que chacun s'y sente libre. L'élève garde sa liberté de croire. Les signes discrets restent autorisés."},
    {"q": "Liberté, Égalité, ___ : la devise de la République.", "type": "trou", "answer": ["Fraternité", "fraternité"], "explication": "La fraternité est la valeur de l'entraide et du rassemblement.", "detail": "En situation pratique, relie l'action à une valeur précise : don à une association = fraternité ; rampe d'accès pour un fauteuil = égalité ; débat dans un journal = liberté."},
  ],
  "Anglais:A1": [
    {"q": "Choisis la bonne phrase.", "type": "qcm", "options": ["Where you went yesterday?", "Where do you went yesterday?", "Where did you went yesterday?", "Where did you go yesterday?"], "answer": 3, "explication": "Did + sujet + base verbale.", "detail": "Le passé est déjà dans did. Mettre went en plus marque le passé deux fois. Avec be, on dirait Where were you yesterday?, sans did."},
    {"q": "My brother ___ (watch) TV every evening. (présent simple)", "type": "trou", "answer": ["watches"], "explication": "He, she, it : on ajoute -s, ou -es après ch, sh, s, x, o.", "detail": "My brother = he. Every evening indique une habitude, donc présent simple. L'oubli du -s à la 3e personne est l'erreur la plus fréquente des copies. En question, il disparaît : Does he watch…?"},
    {"q": "Complète : « I ___ him since primary school. »", "type": "qcm", "options": ["am knowing", "know", "knew", "have known"], "answer": 3, "explication": "Since + point de départ, et c'est encore vrai : present perfect.", "detail": "Le français dit « je le connais depuis », au présent : ne traduis pas mot à mot. know – knew – known. Know ne s'emploie pas à la forme en -ing."},
    {"q": "« Yesterday, she has bought a new phone » est correct.", "type": "vf", "answer": false, "explication": "Yesterday impose le prétérit : she bought.", "detail": "Cherche d'abord le marqueur de temps. Yesterday, last week, in 2019, ago : prétérit. Ever, never, just, yet, since, for (jusqu'à maintenant) : present perfect."},
  ],
  "Anglais:A3": [
    {"q": "À l'entrée d'un musée, un panneau montre un appareil photo barré. Quelle phrase convient ?", "type": "qcm", "options": ["You mustn't take photos.", "You might take photos.", "You don't have to take photos.", "You should take photos."], "answer": 0, "explication": "Mustn't exprime l'interdiction.", "detail": "Don't have to voudrait dire que ce n'est pas obligatoire, mais qu'on peut. Un panneau d'interdiction se traduit toujours par mustn't ou can't."},
    {"q": "My sister ___ (have to) get up at 6 every day.", "type": "trou", "answer": ["has to"], "explication": "My sister = she : has to.", "detail": "Have to n'est pas un modal : il se conjugue et prend une marque à la 3e personne. À la question : Does she have to get up? et à la négation : She doesn't have to."},
    {"q": "« He isn't answering. He ___ be asleep. » (je suis presque sûr)", "type": "qcm", "options": ["mustn't", "can't", "must", "should to"], "answer": 2, "explication": "Must exprime ici une déduction : il doit dormir.", "detail": "Le même mot, must, sert à l'obligation et à la déduction forte. Can't be dirait qu'il ne dort sûrement pas. Et jamais de to après un modal."},
    {"q": "« When I was five, I could read » veut dire « je savais lire à cinq ans ».", "type": "vf", "answer": true, "explication": "Could est le passé de can.", "detail": "Selon la phrase, could signifie « savait/pouvait » (passé), « pourrait » (possibilité) ou une demande polie : Could you help me? C'est l'indice when I was five qui montre le passé."},
  ],
  "Anglais:A6": [
    {"q": "Quelle phrase est écrite correctement ?", "type": "qcm", "options": ["The taxis is yellow.", "The taxi's are yellow.", "The taxis are yellow.", "The taxi are yellow."], "answer": 2, "explication": "Pluriel : -s sans apostrophe, et are.", "detail": "L'apostrophe + s marque la possession (New York's parks) ou is (It's big). Elle ne sert jamais à faire un pluriel."},
    {"q": "London is ___ (big) than Dublin.", "type": "trou", "answer": ["bigger"], "explication": "Comparatif d'un adjectif court : -er + than.", "detail": "Big double le g, car il se termine par consonne + voyelle + consonne : big, bigger, the biggest. Avec un adjectif long : more famous than."},
    {"q": "What does a visitor find on Ellis Island today?", "type": "qcm", "options": ["Wall Street", "A museum about immigration", "The White House", "The Statue of Liberty"], "answer": 1, "explication": "Ellis Island is now the National Museum of Immigration.", "detail": "The Statue of Liberty is on Liberty Island, just next to it. Entre 1892 et 1954, environ 12 millions de personnes y ont été contrôlées avant d'entrer aux États-Unis."},
    {"q": "Washington D.C. is the capital of the USA.", "type": "vf", "answer": true, "explication": "New York est la plus grande ville, mais pas la capitale.", "detail": "Piège classique : la ville la plus connue n'est pas toujours la capitale. Australie : Canberra. Canada : Ottawa. D.C. = District of Columbia."},
  ],
  "Anglais:A7": [
    {"q": "Choisis la bonne phrase : « Emma Stone joue dans ce film. Elle adore son rôle. »", "type": "qcm", "options": ["She loves its role.", "She loves his role.", "She loves her role.", "She love her role."], "answer": 2, "explication": "Le possesseur est une femme : her.", "detail": "En anglais, his/her dépend de la personne qui possède, pas de l'objet. En français, « son rôle » peut être celui d'un homme ou d'une femme. Et n'oublie pas le -s de loves."},
    {"q": "Look! The actors ___ (rehearse) on stage. (présent en be + -ing)", "type": "trou", "answer": ["are rehearsing"], "explication": "Look! = maintenant : are + rehearsing.", "detail": "Le sujet pluriel demande are. Rehearse perd son e devant -ing. Le présent simple they rehearse décrirait une habitude : every Monday."},
    {"q": "Quelle phrase donne un avis argumenté ?", "type": "qcm", "options": ["The film is in English.", "It's a film.", "I found the plot gripping because we never know who is lying.", "I like it."], "answer": 2, "explication": "Elle donne un avis et une raison avec because.", "detail": "Pour gagner des points à l'écrit, enchaîne toujours opinion + because + exemple. Gripping = captivant. Varie : In my opinion, I was moved by, I would recommend it."},
    {"q": "« It was shot in Ireland » veut dire que le film a été tourné en Irlande.", "type": "vf", "answer": true, "explication": "To shoot a film = tourner un film.", "detail": "shoot – shot – shot. Was shot est un passif au prétérit. Attention au contexte : to shoot veut aussi dire tirer avec une arme."},
  ],
  "Italien:I3": [
    {"q": "Marta e Lucia ___ alle dieci. (arrivare)", "type": "qcm", "options": ["sono arrivate", "sono arrivati", "hanno arrivato", "è arrivata"], "answer": 0, "explication": "Verbe de déplacement : essere. Deux filles : féminin pluriel, -e.", "detail": "Deux questions à se poser : quel auxiliaire ? Quel accord ? Si Marco était avec elles, on écrirait arrivati : comme en français, le masculin l'emporte."},
    {"q": "Noi ___ ___ una pizza. (mangiare, passato prossimo : deux mots)", "type": "trou", "answer": ["abbiamo mangiato"], "explication": "Noi + avere : abbiamo. Participe en -ato, sans accord.", "detail": "Avere au présent : ho, hai, ha, abbiamo, avete, hanno. Avec avere, le participe reste en -o, même si le sujet est au pluriel."},
    {"q": "« Tu as écrit une lettre » :", "type": "qcm", "options": ["Hai scritto una lettera", "Sei scritto una lettera", "Ha scritto una lettera", "Hai scrivuto una lettera"], "answer": 0, "explication": "Scrivere a un participe irrégulier : scritto. Tu : hai.", "detail": "Comme en français, écrire donne « écrit », pas « écrivu ». Même famille : leggere, letto ; dire, detto. Ha scritto voudrait dire « il ou elle a écrit »."},
    {"q": "« Siamo stati al cinema » veut dire « nous avons été au cinéma ».", "type": "vf", "answer": true, "explication": "Essere se conjugue avec essere : siamo stati.", "detail": "Ne traduis pas « avons » par abbiamo. Et stati s'accorde avec noi : masculin pluriel ici, state pour un groupe de filles."},
  ],
  "Italien:I6": [
    {"q": "Complète : « Mi ___ la matematica, ma non mi ___ i compiti. »", "type": "qcm", "options": ["piace / piacciono", "piace / piace", "piacciono / piace", "piaccio / piaci"], "answer": 0, "explication": "La matematica est au singulier, i compiti au pluriel.", "detail": "Piacere s'accorde avec la chose aimée. Pense « les devoirs me plaisent ». Pour le degré : mi piace molto, non mi piace per niente."},
    {"q": "La lezione comincia ___ otto. (à huit heures)", "type": "trou", "answer": ["alle"], "explication": "A + le (le ore) = alle : alle otto.", "detail": "Pour dire l'heure qu'il est : sono le otto. Pour dire à quelle heure : alle otto. Avec une heure : all'una. Avec midi : a mezzogiorno."},
    {"q": "Quel est le pluriel de « la lezione difficile » ?", "type": "qcm", "options": ["le leziona difficila", "i lezioni difficili", "le lezione difficile", "le lezioni difficili"], "answer": 3, "explication": "Les mots en -e font leur pluriel en -i, au masculin comme au féminin.", "detail": "L'article reste féminin : le. Récapitulatif : -o → -i, -a → -e, -e → -i. L'adjectif suit sa propre terminaison : la lezione nuova, le lezioni nuove."},
    {"q": "« Finisco alle quattro » vient du verbe finire, qui ajoute -isc- à certaines personnes.", "type": "vf", "answer": true, "explication": "Finisco, finisci, finisce, finiamo, finite, finiscono.", "detail": "-isc- apparaît avec io, tu, lui/lei et loro, mais pas avec noi et voi. Même modèle : capire (capisco), preferire (preferisco)."},
  ],
  "Italien:I7": [
    {"q": "Complète : « Quest'estate andiamo ___ Italia, ___ Roma. »", "type": "qcm", "options": ["a / in", "in / in", "in / a", "nell' / da"], "answer": 2, "explication": "In devant un pays ou une région, a devant une ville.", "detail": "Vado in Francia, in Toscana, a Parigi, a Napoli. Le français distingue aussi : en Italie, à Rome. C'est l'une des erreurs les plus fréquentes à l'oral."},
    {"q": "Dans quelle ville peut-on voir le Colisée et la fontaine de Trevi ?", "type": "qcm", "options": ["Pisa", "Venezia", "Firenze", "Roma"], "answer": 3, "explication": "Les deux monuments sont à Rome.", "detail": "Associe un monument à chaque ville : Firenze, il Duomo ; Venezia, il Ponte di Rialto ; Pisa, la Torre pendente ; Milano, il Duomo aussi."},
    {"q": "L'Italia ha la forma di uno ___. (une botte)", "type": "trou", "answer": ["stivale"], "explication": "Lo stivale = la botte.", "detail": "On dit uno stivale, car le mot commence par s + consonne. La Sicile est juste devant la pointe (la punta), et les Pouilles forment le talon (il tacco)."},
    {"q": "Le Vatican est un État indépendant situé à l'intérieur de Rome.", "type": "vf", "answer": true, "explication": "C'est le plus petit État du monde.", "detail": "Il a été reconnu par les accords du Latran en 1929. L'Italie entoure aussi un autre petit État indépendant : la république de Saint-Marin."},
  ],
  "Italien:I8": [
    {"q": "« Il regista » d'un film, c'est :", "type": "qcm", "options": ["le réalisateur", "l'acteur", "le musicien", "le caissier"], "answer": 0, "explication": "Il regista dirige il film.", "detail": "Faux ami : ne pense pas à « régisseur » ni à « registre ». Mots de la même page : l'attore, l'attrice, lo sceneggiatore, la colonna sonora."},
    {"q": "La Gioconda ___ ___ dipinta da Leonardo. (« a été », deux mots)", "type": "trou", "answer": ["è stata"], "explication": "Passif au passé, sujet féminin : è stata dipinta.", "detail": "Essere au passato prossimo : è stato au masculin, è stata au féminin. Il David è stato scolpito da Michelangelo. Da introduit celui qui fait l'action."},
    {"q": "Il neorealismo est un mouvement du cinéma italien d'après-guerre qui montre la vie des gens ordinaires.", "type": "vf", "answer": true, "explication": "Exemple : Ladri di biciclette (Vittorio De Sica, 1948).", "detail": "Les réalisateurs tournent dans la rue, souvent avec des acteurs non professionnels, pour montrer la pauvreté après 1945. En français : Le Voleur de bicyclette."},
    {"q": "Que fête-t-on en Italie le 25 avril ?", "type": "qcm", "options": ["L'unité italienne", "La naissance de la République", "La Libération de 1945", "Le début du Carnaval"], "answer": 2, "explication": "Festa della Liberazione : la fin de l'occupation nazie et du fascisme.", "detail": "On y chante souvent « Bella ciao ». La République est fêtée le 2 juin (1946) et l'unité date du 17 mars 1861."},
  ],
};
const DETAILS = {
  // Mêmes explications pour les questions dont les termes ont été complétés le 30/12/2026
  4218291779: "Une action qui se répète est une habitude. Le présent d'énonciation parle de ce qui se passe au moment où on parle : « Je mange, je te rappelle. » Cherche toujours l'indice de temps dans la phrase.",
  2955535927: "Ce n'est vrai ni seulement aujourd'hui, ni pour une seule personne : c'est toujours vrai. Gnomique est le mot savant pour vérité générale. Jussif veut dire qui exprime un ordre.",
  2043704055: "Le présent peut remplacer l'impératif : « Tu rentres ! » équivaut à « Rentre ! ». Les indices sont le point d'exclamation et « tout de suite ». La valeur dépend toujours de la situation.",
  3348729571: "On entend la différence avec un autre verbe : « il faut que tu fasses », pas « que tu fais ». Le subjonctif exprime ce qui est voulu, souhaité ou craint, et non un fait certain.",
  1369379624: "« Contents » donne une qualité du sujet à travers le verbe « sont ». Il s'accorde avec lui : masculin pluriel, donc -s. Dans « des professeurs contents », sans verbe, il serait épithète.",
  1284286587: "Léa offre quoi ? Un livre : c'est le COD. Elle offre à qui ? À son frère : c'est le COI, introduit par une préposition. Une même phrase peut avoir les deux.",
  3252957309: "« Délicieux » dit comment est le sujet « ce gâteau », par l'intermédiaire d'un verbe d'état (être, sembler, paraître, devenir, rester…). Après ces verbes, il n'y a jamais de COD.",
  3033300143: "Deux tests : on peut le supprimer (Nous jouons) et le déplacer (Nous jouons le soir). C'est donc un complément circonstanciel. Le sujet est « nous », même si « le soir » est en tête.",
  3938310082: "Le verbe est le moteur de la phrase : toutes les autres fonctions s'organisent autour. Si tu cherches le sujet avant le verbe, tu risques de te tromper dans les phrases où il est inversé.",
  3565878697: "« Last summer » situe l'action à un moment terminé. Avec une date ou un moment passé précis, on utilise le prétérit : go devient went. Le present perfect (have gone) ne s'emploie jamais avec last, ago, yesterday ou in 2020.",
  2621535633: "Have you ever… ? demande si c'est arrivé au moins une fois dans ta vie. Structure : have + sujet + ever + participe passé. eat – ate – eaten : la 3e colonne, pas la 2e.",
  3611863490: "Since + point de départ (2020, Monday, I was ten). For + durée (three years, two hours). En français on dit « depuis » dans les deux cas : c'est le piège.",
  2380478773: "« Ten years » est une durée, on peut la compter : for. Since demanderait une date : since 2016. En français, « elle joue depuis dix ans » est au présent, mais l'anglais met le present perfect.",
  3581006148: "Just se place entre have et le participe passé : I have just finished. Le français utilise « venir de », l'anglais le present perfect, car le résultat est encore tout frais.",
  1669646183: "Yesterday est un moment précis et terminé : le prétérit est obligatoire. I have seen him, sans date, serait correct. Dès que tu dis quand, passe au prétérit.",
  3968347735: "go – went – gone. Went sert au prétérit (I went), gone après have (he has gone). À noter : he has gone to Paris = il y est encore ; he has been to Paris = il y est allé et revenu.",
  2502544313: "Au prétérit négatif : didn't + base verbale. Did porte déjà la marque du passé, donc see reste à la base. I didn't saw est l'erreur la plus fréquente.",
  4190385114: "Yet se place à la fin. Dans une question, il veut dire « déjà » ; dans une négation, « pas encore » : I haven't finished yet. Dans une phrase affirmative, « déjà » se dit already.",
  44371133: "Never se place entre l'auxiliaire et le participe : have never been. Never est déjà négatif, donc on n'ajoute pas not. Been to = aller et revenir.",
  849322044: "L'ordre : mot interrogatif, did, sujet, base verbale. Did a pris la marque du passé, die ne change donc pas. When he died ? garde l'ordre d'une affirmation : ce n'est pas une question.",
  751218379: "L'anglais dit littéralement « il fut né » : was born. Avec be, pas besoin de did. He is born est la traduction mot à mot du français, elle est fausse pour une date passée.",
  3613071758: "Get est un verbe ordinaire : il a besoin de did pour poser une question au passé. Et il reste à la base : How did he get rich? et non did he got.",
  54271461: "Ago veut dire « il y a » et se place après la durée : two years ago. C'est un moment terminé, donc prétérit. Comme go est irrégulier, on dit went, pas goed.",
  2701148399: "Name after = donner le nom de. Was named est un passif : was + participe passé. En français : « L'aéroport a été baptisé en son honneur ».",
  3705138304: "What + did + he + do + for a living? Il y a deux « do » : did est l'auxiliaire de la question, do est le verbe faire. Il faut garder les deux.",
  1459044487: "He est une 3e personne du singulier : has. Puis le participe passé : make – made – made. Il est vivant et peut encore tourner : le bilan reste ouvert, donc present perfect.",
  1289067244: "Une personne morte ne peut plus rien ajouter à sa carrière : période terminée, donc prétérit. win – won – won. Never se place juste avant le verbe.",
  3659857347: "In 1954 est une date : prétérit obligatoire. Sans la date, on peut dire He made ou, pour un vivant, He has made. Repère d'abord l'indice de temps, choisis le temps ensuite.",
  3456057464: "Exemples : I have seen, she has eaten. Le participe passé est la 3e colonne des verbes irréguliers, ou la forme en -ed des réguliers : I have worked.",
  1432189575: "Spielberg = he, donc has. Après has vient le participe passé : won. « Have won » irait avec I, you, we ou they.",
  2753913345: "I have lost my keys : je les ai perdues et je ne les ai toujours pas. I lost my keys yesterday : je raconte un fait passé. Demande-toi si on parle du résultat aujourd'hui ou du moment passé.",
  3303311724: "Un modal est invariable : jamais de -s à la 3e personne, jamais de to après. She can swim. Les modaux : can, could, may, might, must, should, will, would.",
  2478438330: "Mustn't = c'est interdit. Don't have to = ce n'est pas obligatoire, tu as le choix. Les deux semblent proches en français, mais le sens est très différent.",
  3917048898: "Should donne un conseil : You should rest. Must donne un ordre ou une forte obligation. Might exprime une possibilité : tu te reposeras peut-être.",
  3647643219: "Might = il se peut que. On n'est pas sûr, d'où le conseil de prendre un manteau. Can't voudrait dire que c'est impossible, mustn't que c'est interdit : absurde pour la neige !",
  2496340208: "Don't have to = on n'est pas obligé, on peut venir habillé comme on veut. Si c'était interdit, on dirait We mustn't wear a uniform.",
  2605374814: "Le modal ne prend jamais de -s : he must go, she can swim, it may rain. En revanche, have to se conjugue : he has to go.",
  2818410754: "Could est plus poli que can, comme « pourriez-vous » par rapport à « pouvez-vous ». Could est aussi le passé de can : When I was six, I could swim.",
  2305057831: "Can n'a pas de futur : on ne peut pas dire I will can. On le remplace par be able to : I'll be able to. Will est suivi de la base verbale, donc be.",
  1229885529: "Can't be = c'est forcément faux. Le contraire est must be = c'est forcément vrai : That must be true. Mustn't be ne s'emploie pas pour une déduction.",
  3674770403: "Sujet + modal + base verbale + complément. Pas de to entre should et drink. En français, « tu devrais boire » suit exactement le même ordre.",
  3713375747: "Classe-les sur une échelle de certitude : might et could (peut-être), may (probable), must (sûrement), will (certain). Dans la réalité, les nuances sont fines, mais c'est l'échelle vue en classe.",
  3663417889: "Deux règles : le modal ne prend pas de -s, et le verbe qui suit est à la base, sans to ni -s. He could play. Une seule faute dans la phrase et elle est fausse.",
  1823712705: "Adjectif composé : couleur + partie du corps + -ed, reliés par un trait d'union. A long-haired boy, a blue-eyed woman. Attention : eye reste au singulier.",
  1524196799: "Too + adjectif = trop : too young, too old. Too en fin de phrase veut dire « aussi » : me too. To, avec un seul o, est la préposition ou la marque de l'infinitif.",
  2839681119: "Although introduit une opposition : Although he is short, he could play James Bond. Because donne une raison. Repère si les deux idées se contredisent ou s'expliquent.",
  1804334515: "Enough se place après l'adjectif (sporty enough), mais avant un nom (enough money). Le français met « assez » devant dans les deux cas : d'où l'erreur fréquente enough sporty.",
  3393677464: "Le surnom vient des années 1920, chez un journaliste qui parlait de courses de chevaux. The Windy City est Chicago, the Emerald Isle est l'Irlande, et Big Ben est à Londres.",
  751604026: "Tube, à cause de la forme des tunnels. Son nom officiel est the Underground. À New York, on dit the subway, et à Paris the metro.",
  3432569671: "Sydney est la plus grande ville d'Australie, connue pour son opéra, mais la capitale est Canberra. Même piège aux États-Unis : la capitale est Washington, pas New York.",
  4091780296: "Sky (ciel) + scrape (gratter) + -er (celui qui fait). L'Empire State Building est un skyscraper. Décomposer un mot anglais aide souvent à le comprendre.",
  2629131423: "« Il y a » = there is + singulier, there are + pluriel. Museums est au pluriel, donc there are. It has veut dire « cela possède », pas « il y a ».",
  1821041157: "L'anglais britannique et l'américain ont des mots différents : flat/apartment, lift/elevator, underground/subway, biscuit/cookie. Les deux sont corrects, mais reste cohérent dans un même texte.",
  3104533678: "Ellis Island est dans la baie de New York, près de la statue de la Liberté. Environ 12 millions d'immigrants y sont passés entre 1892 et 1954. C'est aujourd'hui un musée.",
  870747332: "On dit famous for + ce qui rend célèbre. Le français dit « célèbre pour » : même logique. N'oublie pas is, car famous est un adjectif : London is famous for…",
  2174278033: "CN vient de Canadian National, une compagnie de chemins de fer. La tour mesure 553 mètres. Toronto est la plus grande ville du Canada, mais la capitale est Ottawa.",
  4035697908: "Is located (ou is situated) = est situé. On ajoute on the east coast : on pour une côte. Pour une région, on dit in : in the north-east.",
  2018248261: "Le mot New prête à confusion, mais New Jersey est un État, avec son propre gouverneur. Pour retenir les cinq : Manhattan et Staten Island sont des îles, le Bronx est au nord, Queens et Brooklyn à l'est.",
  2235981634: "Nick + name : le nom en plus. Le 's marque la possession : New York's nickname = le surnom de New York. Ne le confonds pas avec le -s du pluriel, qui n'a pas d'apostrophe.",
  2347136231: "Financial est l'adjectif de finance. Un district est un quartier avec une activité précise. À Wall Street se trouve la Bourse de New York, là où a commencé le krach de 1929.",
  3742537154: "Adjectif court : the + adjectif + -est. Quand il finit par consonne + y, le y devient i : busy, busiest. Avec un adjectif long, on utilise the most : the most famous.",
  2580700972: "Elle se trouve sur Liberty Island, dans la baie, au sud de Manhattan : les bateaux d'immigrants la voyaient en arrivant. C'est un cadeau de la France, inauguré en 1886.",
  2942342275: "Is divided est un passif : be + participe passé. Into marque la transformation ou la division en parties. Five se place avant le nom, qui prend un -s : boroughs.",
  1603446568: "Ils avaient quitté l'Église d'Angleterre et étaient persécutés. To + verbe exprime le but : to escape = pour échapper à. C'est la réponse type à une question en why.",
  3960274111: "Le nom du bateau prend une majuscule et l'article the : the Mayflower. Cross se conjugue ici au prétérit régulier : crossed, car 1620 est une date passée.",
  1689386496: "Teach somebody to do something = apprendre à quelqu'un à faire quelque chose. teach – taught – taught. Sans l'aide des Amérindiens, la colonie n'aurait sans doute pas survécu.",
  1756366760: "Le jeudi s'écrit Thursday, avec une majuscule, comme tous les jours en anglais. Ne le confonds pas avec Tuesday (mardi). On dit in November, mais on Thursday.",
  3411552742: "Speak est irrégulier : speak (base), spoke (prétérit), spoken (participe passé). I spoke yesterday, mais I have spoken. Speaked n'existe pas.",
  1896984929: "Suis la logique : on traverse, on arrive, on souffre l'hiver, on reçoit de l'aide au printemps, on fait la fête après la récolte. Tous les verbes sont au prétérit, car le récit est terminé.",
  3262270629: "Faux ami : a director dirige un film. Le directeur d'école se dit headmaster ou principal. Le producteur (producer), lui, s'occupe de l'argent.",
  3109672100: "Trailer désigne aussi une remorque, mais au cinéma c'est la bande-annonce. Autrefois, elle passait après le film, à la traîne, d'où son nom. Scénario se dit script ou screenplay.",
  3341491536: "However = cependant : la première idée est positive, la seconde négative. Because donne une cause, so une conséquence. However est suivi d'une virgule.",
  1110149214: "To be set in = l'histoire se passe à. To be shot in = le film est tourné à. Un film peut être set in Paris mais shot in Prague.",
  1569327406: "La première cérémonie a eu lieu à Hollywood le 16 mai 1929 et a duré un quart d'heure. 1895 est la date de la première projection payante des frères Lumière.",
  3249437627: "Actually = en fait, en réalité. « Actuellement » se dit currently ou at the moment. Autres faux amis : library (bibliothèque), eventually (finalement).",
  3301234514: "Les studios s'y sont installés dans les années 1910, pour le soleil et les décors variés. Le nom Hollywood désigne aujourd'hui toute l'industrie du cinéma américain.",
  2724825760: "The plot est l'enchaînement des événements. Ne confonds pas avec the setting (le cadre : lieu et époque) et the character (le personnage).",
  688921151: "Sub (sous) + titles (titres), comme subway (sous la voie). Regarder un film en anglais avec les sous-titres anglais est un excellent entraînement.",
  2977030402: "1895 : les frères Lumière à Paris. Années 1910 : les studios à Hollywood. 1927 : The Jazz Singer, premier film parlant. 1929 : premiers Oscars.",
  2439187298: "Have to se conjugue comme have : she has to, they have to. Le sujet the screenwriter = he ou she. À la question : Does he have to… ?, et has redevient have.",
  2809834529: "Extras (pluriel) = they, donc don't, pas doesn't. Don't have to exprime l'absence d'obligation, mustn't l'interdiction. La phrase avec mustn't dirait qu'ils n'ont pas le droit de jouer.",
  4243070591: "Right now = en ce moment précis : présent en be + -ing. They va avec are. Il faut les deux morceaux : they shooting sans be est l'erreur la plus fréquente.",
  3456609628: "À l'origine, blockbuster désignait une bombe capable de détruire un pâté de maisons. Le mot décrit aujourd'hui un film qui fait exploser le box-office.",
  788283985: "Who (has) done it? = qui l'a fait ? Le mot désigne une énigme policière, comme chez Agatha Christie. Un film d'horreur se dit a horror film.",
  981435815: "À la voix passive, le film devient le sujet et le réalisateur est introduit par by. À l'actif : Alfred Hitchcock directed it. En français : « Il a été réalisé par… ».",
  3519746045: "« Rapidement » vient de l'adjectif « rapide » + -ment. Il précise un verbe (il court rapidement) et ne s'accorde jamais. Attention : tous les mots en -ment ne sont pas des adverbes, « un bâtiment » est un nom.",
  3169841188: "Léa offre quoi ? Un livre : c'est le COD. Elle offre à qui ? À son frère : c'est le COI, introduit par une préposition. Une même phrase peut avoir les deux.",
  1887717196: "« Délicieux » dit comment est le sujet « ce gâteau », par l'intermédiaire d'un verbe d'état (être, sembler, paraître, devenir, rester…). Après ces verbes, il n'y a jamais de COD.",
  2844068038: "Invariable veut dire que le mot ne change ni avec le genre, ni avec le nombre. On écrit « sans » partout. Le déterminant, le pronom et l'adjectif varient : le/les, il/ils, grand/grande.",
  3473078392: "Deux tests : on peut le supprimer (Nous jouons) et le déplacer (Nous jouons le soir). C'est donc un complément circonstanciel. Le sujet est « nous », même si « le soir » est en tête.",
  446441498: "Compare : « Le chat dort » (sujet) et « Je vois le chat » (COD). Le mot « chat » est toujours un nom, mais sa fonction change. Nature = carte d'identité, fonction = rôle joué dans la phrase.",
  2695655140: "Épithète : l'adjectif est collé au nom, sans verbe entre les deux. Si on écrit « cet arbre est grand », il devient attribut du sujet, à cause du verbe « est ».",
  3748806748: "« Je mange une pomme » : je mange quoi ? Une pomme. Pas de préposition, donc complément d'objet direct. Avec « à » ou « de » (je parle à Léa), ce serait un COI.",
  1698389617: "On peut l'enlever : « la maison » reste correct. Il précise le nom « maison », avec la préposition « de ». C'est un complément du nom, et non un COI, qui dépendrait d'un verbe.",
  1893925929: "Le verbe est le moteur de la phrase : toutes les autres fonctions s'organisent autour. Si tu cherches le sujet avant le verbe, tu risques de te tromper dans les phrases où il est inversé.",
  1670668784: "Cherche un nom juste avant « que » qu'il pourrait remplacer. Ici, il n'y a que le verbe « pense » : pas d'antécédent. Compare avec « le livre que je lis », où « que » remplace « livre » : pronom relatif.",
  2696949556: "« Leur » remplace « à eux ». Test : au singulier, on dirait « il lui donne ». Si on peut le remplacer par « lui », c'est un pronom, sans s. Devant un nom (leurs maisons), c'est un déterminant et il s'accorde.",
  1897223809: "Tu n'as donc jamais à te demander s'il faut un s ou un e à « toujours », « avec » ou « mais ». Il faut seulement connaître leur orthographe par cœur.",
  711175192: "« Car » explique, comme « en effet ». Ne confonds pas ces sept petits mots avec les conjonctions de subordination (que, quand, si, parce que), qui introduisent une proposition subordonnée.",
  3147512321: "« Contents » donne une qualité du sujet à travers le verbe « sont ». Il s'accorde avec lui : masculin pluriel, donc -s. Dans « des professeurs contents », sans verbe, il serait épithète.",
  229432190: "Commence par l'antécédent, car c'est le cas le plus fréquent. Exemples : « le film que j'aime » (pronom relatif), « je sais que tu viens » (conjonction de subordination), « Que c'est beau ! » (adverbe exclamatif), « Qu'il entre ! » (marqueur du subjonctif).",
  1796690197: "Trois personnes n'en font qu'une : celui qui écrit, celui qui dit « je » et celui dont on raconte la vie. Si l'un des trois est inventé, on passe au roman ou à l'autofiction.",
  69353686: "Rousseau veut y montrer « un homme dans toute la vérité de la nature ». Montaigne a écrit les Essais, Sartre Les Mots, et Hugo n'a pas écrit Les Confessions. Saint Augustin avait déjà utilisé ce titre.",
  1458950117: "L'auteur s'engage à raconter sa vie avec sincérité, et le lecteur lui fait confiance. L'expression vient de Philippe Lejeune. La sincérité n'est pas la vérité parfaite : la mémoire peut se tromper.",
  3705931047: "Rétro veut dire en arrière, comme dans rétroviseur. L'auteur adulte se retourne vers son enfance. C'est pourquoi on trouve des temps du passé pour les souvenirs et du présent pour les commentaires.",
  4080422785: "Dans Si c'est un homme (1947), Levi raconte sa déportation pour que personne n'oublie et pour comprendre. Témoigner, c'est dire ce qu'on a vu, au nom aussi de ceux qui ne peuvent plus parler.",
  4277269869: "Dire « je » ne suffit pas. Il faut que l'auteur, le narrateur et le personnage soient la même personne réelle. Dans L'Étranger de Camus, le « je » est Meursault, un personnage inventé.",
  1856840528: "Il y a deux « je » : l'enfant qui vit la scène et l'adulte qui l'écrit. L'adulte peut se moquer, regretter ou expliquer. Repère ce recul grâce au présent et aux mots de jugement.",
  2701118947: "Le livre est en deux parties, « Lire » et « Écrire ». Sartre y raconte avec ironie comment, enfant, il est devenu écrivain. Il a refusé le prix Nobel la même année.",
  1573896318: "Auto (soi-même) + fiction (invention). L'auteur garde souvent son nom, mais il invente une partie des événements. Il ne respecte donc pas tout à fait le pacte autobiographique.",
  1833572879: "Appuie-toi sur les siècles : Montaigne est à la Renaissance (XVIe), Rousseau aux Lumières (XVIIIe), Sartre et Ernaux sont de notre époque. Annie Ernaux a reçu le prix Nobel en 2022.",
  1082787267: "Un déterminant (« le lecteur ») parlerait de lui à la troisième personne. Sans déterminant et entre virgules, on s'adresse à lui. L'effet : une conversation intime, comme avec un ami.",
  242876955: "Un essai n'invente pas d'histoire : l'auteur y donne ses idées, ses doutes, ses exemples. Dans « essayer », il y a l'idée de tenter sans prétendre tout savoir.",
  2593155548: "En s'observant honnêtement, Montaigne découvre des peurs et des contradictions que tout le monde partage. Il écrit que chaque homme porte en lui « la forme entière de l'humaine condition ».",
  104722344: "« Matière » veut dire ici sujet, ce dont le livre est fait. L'idée est nouvelle au XVIe siècle : on écrivait surtout sur Dieu, les rois ou les héros, pas sur soi.",
  3657775294: "Reprendre les mots de la question montre que tu y réponds. Chaque citation est une preuve entre guillemets. Et sans l'effet produit, la réponse reste une simple liste.",
  1173210443: "Il ne nie pas le vol, mais il choisit des mots légers pour le rendre petit. Puis il retourne la situation : on a eu tort de le juger. C'est une plaidoirie, comme un avocat qui défend son client.",
  1701955136: "Ne confonds pas « je volai » (passé simple, une action précise et terminée) et « je volais » (imparfait, une habitude ou un décor). À la 3e personne, on entend la différence : il vola, il volait.",
  4290699516: "Exemple : « Il marchait dans la rue. Soudain, un chien surgit. » Le présent fait surgir l'action sous nos yeux, comme un zoom au cinéma. L'action reste pourtant passée.",
  1575776045: "« Qui » remplace « bagatelles », le nom placé juste avant : c'est son antécédent. Une subordonnée qui a un antécédent est relative. Fonction : complément de l'antécédent « bagatelles ».",
  3316734225: "Les Lumières défendent la raison, la liberté et l'égalité : Voltaire, Diderot, Montesquieu, Rousseau. En parlant longuement de ses émotions, Rousseau annonce aussi le romantisme du XIXe siècle.",
  3901389092: "En juin 1815, Napoléon part affronter ses ennemis en Belgique. Il est battu à Waterloo le 18 juin et revient vaincu. Le sacre (1804) et la Russie (1812) ont eu lieu bien avant.",
  547921013: "Le participe présent (en -ant) indique une action et ne s'accorde pas : « des femmes portant un manteau ». L'adjectif verbal, lui, s'accorde, car il décrit : « des histoires passionnantes ».",
  3761976013: "Subjectif = lié au sujet, à celui qui regarde, avec ses émotions. Objectif = neutre, comme un rapport de mesure. Dans un texte, les adjectifs de jugement trahissent la subjectivité.",
  3045082262: "Dans les Mémoires, l'auteur raconte sa vie, mais surtout les grands événements dont il a été témoin. L'histoire d'une personne rencontre l'Histoire avec un grand H. Le mot est ici masculin pluriel, avec une majuscule.",
  2886617180: "Tout est pareil, sauf quelques détails : c'est là que l'œil se pose. La tête inclinée et l'absence des aides de camp disent la défaite sans la nommer. Quand un auteur répète une scène, cherche ce qui a changé.",
  2652791129: "La date et la formule d'adresse ouvrent la lettre, la formule de congé et la signature la ferment. Au brevet, ne signe jamais de ton vrai nom : utilise celui du personnage ou celui donné par le sujet.",
  998991695: "Réflexif vient de réfléchir : elle se regarde comme dans un miroir. Quand une question ne trouve pas de réponse dans le texte, demande-toi à qui elle s'adresse vraiment.",
  3816972634: "Le COD désigne autre chose que le sujet (je vois un chat). Ici « cette vie » et « le lot » sont la même chose, reliées par « était » : c'est donc un attribut du sujet.",
  1834704219: "« Épistolaire » vient du latin epistola, lettre, comme « épître ». Un roman épistolaire est un roman fait de lettres. Le journal d'Anne Frank en prend la forme avec « Chère Kitty ».",
  1554873880: "Le radical est « sombr- » (sombre, assombrir). On ajoute -er pour former un verbe. Pour analyser un mot, cherche d'abord sa famille, puis ce qui est ajouté avant ou après.",
  148210575: "L'histoire plaît, la leçon instruit : « instruire et plaire », disait La Fontaine. La leçon peut être dite clairement (la morale) ou rester implicite, comme dans beaucoup de contes philosophiques.",
  2317149855: "Candide est un jeune homme naïf à qui on a appris que « tout est au mieux ». Ses malheurs montrent le contraire. Voltaire y critique la guerre, l'esclavage et l'intolérance.",
  1552697524: "Faire rire n'est pas son but final : c'est une arme pour dénoncer. Demande-toi toujours qui est visé et quel défaut est montré. Les Guignols ou les dessins de presse en sont des exemples actuels.",
  1758287950: "Jean Valjean est condamné au bagne pour avoir volé un pain. Fantine et Cosette montrent la misère des femmes et des enfants. Hugo veut émouvoir pour faire changer la société.",
  1465697542: "Au XVIIIe siècle, un livre pouvait être interdit et brûlé, et son auteur emprisonné : Voltaire a connu la Bastille. Un pays lointain ou imaginaire permet de critiquer la France sans la nommer.",
  16409178: "Le lion représente souvent le roi, le renard le courtisan rusé. Les Animaux malades de la peste dénonce une justice qui épargne les puissants. L'enfant suit l'histoire, l'adulte comprend la critique.",
  3973335358: "« Quel temps magnifique ! » sous une pluie battante : c'est de l'ironie. Les indices sont le décalage avec la situation, l'exagération ou le ton. Si on les manque, on fait un contresens.",
  62663291: "Le pamphlet attaque ouvertement, avec des mots forts. L'apologue, lui, passe par une histoire. « Napoléon le Petit » de Victor Hugo est un pamphlet célèbre contre Napoléon III.",
  3232925457: "Un nez trop long, un ventre énorme : l'exagération attire l'œil sur le défaut visé. Daumier dessinait le roi Louis-Philippe en forme de poire. Elle fait rire et réfléchir en même temps.",
  2175977638: "Repère les siècles : La Fontaine au XVIIe (Louis XIV), Voltaire au XVIIIe (Lumières), Hugo puis Maupassant au XIXe. Boule de suif se passe pendant la guerre de 1870.",
  2851512905: "Tout le poème prépare la pointe : elle surprend et fait comprendre la critique. Pour analyser une épigramme, commence par le dernier vers et demande-toi ce qu'il révèle.",
  2721561622: "On utilise un mot positif pour dire un reproche : c'est l'outil principal de l'ironie. L'hyperbole exagère, la litote en dit moins, la métaphore compare.",
  2514942891: "« Boucherie » évoque un massacre, « héroïque » la gloire : les deux mots se contredisent et sont côte à côte. L'effet : montrer que l'héroïsme de la guerre est un mensonge.",
  3333569179: "Litote : « Ce n'est pas mauvais » pour dire « c'est très bon ». Hyperbole : « C'est le meilleur gâteau du monde ». L'une baisse le volume, l'autre le monte.",
  2960640768: "Satirique (qui critique en se moquant) ne doit pas être confondu avec satyrique, avec un y, qui vient des satyres de la mythologie. Les procédés habituels : ironie, caricature, exagération.",
  1037434009: "Sans le contexte, on ne sait pas qui est visé. Ensuite on décrit ce qu'on voit, puis seulement on interprète. Passer directement au message sans preuve est l'erreur la plus fréquente.",
  3120976720: "Avec l'auxiliaire être, le participe s'accorde avec le sujet : « ils » donne -s. Il faut changer tout ce qui dépend du sujet : le verbe (est devient sont) et le participe (venue devient venus).",
  2535642042: "Après « il faut », le verbe est à l'infinitif. Test avec un verbe du 3e groupe : « il faut vendre », et pas « il faut vendu ». Si « vendre » marche, on écrit -er.",
  168665195: "Chanter est en cours quand l'autre action arrive : l'imparfait pose le décor, le passé simple raconte ce qui se produit. Test : « il chantait quand il arriva », et non « il chanta ».",
  2466173067: "Remplace par « lui » : « je lui donne la parole ». C'est donc un pronom, qui ne prend jamais de s, même s'il désigne plusieurs personnes. « Leurs » avec s est toujours devant un nom.",
  3919647619: "« Quelle » se place devant un nom et s'accorde avec lui. « Qu'elle » peut se remplacer par « qu'il » : « je veux qu'elle vienne ». Ici, « qu'il belle journée » ne marche pas.",
  3000330505: "Souligne d'abord les mots qui changent, puis recopie le reste à l'identique. Chaque mot modifié sans raison ou mal recopié fait perdre des points.",
  3314150765: "Une correction claire évite les ratures illisibles : si le correcteur ne peut pas lire, il compte une erreur. Pense aussi à réécrire le mot entier plutôt qu'une lettre par-dessus une autre.",
  2468464812: "À l'oral, « mangé » et « manger » sont identiques, mais « vendu » et « vendre » ne le sont pas. « Il a vendu » donne « il a mangé », et « il va vendre » donne « il va manger ».",
  3428120995: "Avec avoir, le participe s'accorde avec le COD seulement s'il est placé avant. J'ai vu quoi ? « Que », mis pour « participes », placé avant : vus. Si le COD est après (j'ai vu les participes), pas d'accord.",
  501481081: "Une relecture par type d'erreur est plus efficace qu'une seule lecture globale : ton œil ne cherche qu'une chose à la fois. Les accords viennent en premier, car ce sont les fautes les plus nombreuses.",
  1419088652: "« S'est » : on peut dire « je me suis aperçu ». C'est donc le verbe s'apercevoir. « Ses affaires » : on peut dire « mes affaires ». « Ces » montrerait des affaires du doigt.",
  3846675893: "« Quant à » est toujours suivi de à, au ou aux. « Quand » parle du temps (= lorsque). « Qu'en » se décompose en « que… en » : « Qu'en penses-tu ? ».",
  1594562921: "Sans le e, g devant a se lirait comme dans « gare ». On garde donc le e devant a et o : je rangeais, nous rangeons. Il disparaît devant i : nous rangions.",
  636476638: "Test : « Le maître lui distribue les cahiers ». « Leur » = à eux. Devant un verbe, c'est un pronom invariable. On écrirait « leurs cahiers », car là il est devant un nom.",
  2899276603: "« Pour que » est suivi du subjonctif présent : que je m'arrête, qu'ils s'arrêtent. Le sujet « ils » impose -ent, qu'on n'entend pas. Une 3e personne du pluriel ne se termine jamais par -s ou -e seul.",
  3356088047: "Pour chaque verbe, demande « qui est-ce qui ? » et vérifie la terminaison. Puis regarde chaque nom et ses adjectifs. Garder les accents pour la fin évite de perdre du temps sur les détails.",
  2126906213: "On entend la différence avec un autre verbe : « il faut que tu fasses », pas « que tu fais ». Le subjonctif exprime ce qui est voulu, souhaité ou craint, et non un fait certain.",
  279225517: "L'imparfait peint le tableau : décor, habitudes, actions qui durent. Le passé simple raconte les événements qui font avancer l'histoire. « Il pleuvait (décor) quand la porte s'ouvrit (événement). »",
  3923875394: "À la voix passive, le sujet subit l'action. On peut la remettre à l'actif : « Le gardien ferme la porte ». « Il est arrivé » est un passé composé actif : on ne peut pas ajouter « par quelqu'un ».",
  3929157498: "Le conditionnel adoucit la demande : « je veux » serait brusque. Il peut aussi exprimer une hypothèse (si j'avais le temps, je viendrais) ou une information non confirmée. C'est la situation qui décide.",
  3381559814: "Le plus-que-parfait est « le passé du passé » : auxiliaire à l'imparfait + participe passé. Il avait fini d'abord, elle arriva ensuite. Le passé composé, lui, s'emploie avec le présent.",
  2640387192: "Mets la phrase à la 3e personne : « il chanta » (passé simple) ou « il chantait » (imparfait). Si tu entends « a », écris -ai ; si tu entends « ait », écris -ais.",
  3167475558: "Impersonnel veut dire sans personne grammaticale : pas de je, tu, il. Il y a deux autres modes impersonnels au programme : le participe et le gérondif.",
  2444052998: "L'auxiliaire être porte le temps : « est mangée » (présent), « était mangée » (imparfait), « sera mangée » (futur). Le participe s'accorde avec le sujet. Pour trouver le temps, regarde seulement « être ».",
  2641172099: "C'était vrai hier et ce sera vrai demain. On trouve ce présent dans les lois scientifiques, les définitions et les proverbes. Test : on peut ajouter « toujours » devant ou derrière.",
  347821415: "Place-les sur une frise : passé lointain, passé, maintenant, avenir. Le plus-que-parfait se situe avant une autre action passée : « il avait mangé quand elle arriva ».",
  760997455: "Une action qui se répète est une habitude. Le présent d'énonciation parle de ce qui se passe au moment où on parle : « Je mange, je te rappelle. » Cherche toujours l'indice de temps dans la phrase.",
  1876180664: "Ce n'est vrai ni seulement aujourd'hui, ni pour une seule personne : c'est toujours vrai. Gnomique est le mot savant pour vérité générale. Jussif veut dire qui exprime un ordre.",
  837678456: "À la 3e personne du pluriel, le passé simple se termine par -rent : ils firent, ils vinrent, ils allèrent. Ne confonds pas « ils firent » (faire) et « ils furent » (être).",
  406301251: "Aller au passé simple : j'allai, tu allas, il alla. À la 1re personne, un seul s fait la différence. Remplace par « il » : « il alla » donne j'allai, « il allait » donne j'allais.",
  851087800: "Le présent peut remplacer l'impératif : « Tu rentres ! » équivaut à « Rentre ! ». Les indices sont le point d'exclamation et « tout de suite ». La valeur dépend toujours de la situation.",
  3781720428: "Radical fais- + -ions. On l'entend « fe-sions », mais on écrit bien « ai ». Au présent, on écrit « nous faisons », sans i : une seule lettre change le temps.",
  1821321299: "Un préfixe se place avant le radical et change le sens : re-lire = lire de nouveau. Un suffixe se place après et change souvent la classe : lire, lis-ible.",
  2433723897: "On retrouve chrono dans chronologie (l'ordre du temps) et anachronisme (erreur d'époque). Bio signifie la vie, graph l'écriture, géo la terre. Connaître ces racines permet de deviner des dizaines de mots.",
  172315357: "Un antonyme est un mot de sens contraire. L'avare garde tout, le généreux donne. « Gentil » est proche de généreux, et « riche » parle de l'argent possédé, pas de l'envie de donner.",
  2237901896: "Le sens propre est le sens concret : une bague en or. Ici, le cœur n'est pas en métal : l'or évoque une grande valeur. Le sens figuré est une image.",
  1722557598: "Un mot composé réunit deux mots qui existent seuls. Les trois autres sont des dérivés : chant + eur, im + possible, lente + ment. Attention à l'accord : des porte-clés, le verbe ne bouge pas.",
  14922096: "Le préfixe in- change de forme selon la lettre qui suit : illisible, impossible, irréel, incapable. Le sens reste le même : le contraire.",
  2805026675: "Maison, demeure et baraque désignent un logement, mais « demeure » est soutenu et « baraque » familier. En rédaction, choisis le synonyme qui convient au ton.",
  387020155: "Le radical est la partie commune à toute la famille : chant, chanteur, chantonner, déchanter. Enlève le préfixe et le suffixe pour le trouver.",
  3271468955: "Une biographie raconte la vie de quelqu'un. Avec auto (soi-même), on obtient autobiographie : écrire sa propre vie. Trois racines grecques, et tout le chapitre est dans le mot.",
  2509964304: "On part du radical « croy- » (croire), on ajoute -able (qu'on peut croire), in- (le contraire), puis -ment pour former un adverbe : d'une manière qu'on ne peut pas croire.",
  1596449135: "Beaucoup d'adjectifs savants viennent du latin, alors que le nom courant a changé de forme : peinture/pictural, eau/aquatique, mer/maritime. Il faut les apprendre par deux.",
  3928477719: "Des mots peuvent se ressembler sans être parents. Vérifie toujours le sens : vision, visible et visuel parlent tous de « voir », alors que visqueux veut dire gluant.",
  2921220700: "Légal = conforme à la loi ; illégal = contraire à la loi. Même famille : légiférer (faire des lois), législatif. Le nom courant « loi » et l'adjectif savant ont la même origine latine.",
  621842962: "Le sens les relie : fébrile veut dire qui a de la fièvre, ou agité. Le radical a changé avec le temps : fièvr- dans le mot courant, fébr- dans le mot savant.",
  1602991943: "La comparaison dit « comme une fleur ». Ici, l'outil a disparu : on affirme directement qu'elle est une fleur. L'effet est plus fort, car les deux images se confondent.",
  125830851: "On n'a pas vraiment mille choses à faire : le nombre exagère pour montrer qu'on est débordé. Hyper veut dire « au-dessus ». La litote ferait l'inverse : « Je ne manque pas d'occupations ».",
  2087426361: "Il se coupe souvent en deux moitiés de 6 syllabes, les hémistiches. Un vers de 8 syllabes est un octosyllabe, un vers de 10 un décasyllabe. N'oublie pas de compter le e devant une consonne.",
  366891880: "AABB : suivies ou plates. ABAB : croisées. ABBA : embrassées, car les deux A entourent les deux B comme des bras. Écris les lettres en face des vers, tu ne te tromperas plus.",
  3307491312: "Pathétique vient de pathos, souffrance. Le comique fait rire, le polémique attaque, l'épique raconte des exploits. Dans la langue courante, « c'est pathétique » est un reproche, mais pas en littérature.",
  855585761: "Hurler est une action humaine ou animale. Appliquée au vent, elle le rend vivant et menaçant. Après avoir nommé la figure, explique cet effet : c'est lui qui rapporte les points.",
  1162327779: "4 + 4 + 3 + 3 = 14 vers. Trois quatrains feraient déjà 12 vers. Un quatrain a 4 vers, un tercet en a 3. Le dernier vers est souvent une chute.",
  1713039186: "L'anaphore martèle une idée, comme un slogan. Dans « Liberté », Éluard répète « J'écris ton nom ». Attention, en grammaire, le mot a un autre sens : une reprise par un pronom.",
  3517535548: "Allitération = consonnes, assonance = voyelles. Chez Racine, « Pour qui sont ces serpents qui sifflent sur vos têtes ? », les s font entendre le sifflement. Le son imite le sens.",
  306127634: "Nommer la figure n'est que la moitié du travail. Termine toujours par « L'auteur veut ainsi montrer que… » ou « Cela donne l'impression que… ».",
  335705510: "Voir, rougir, pâlir : chaque verbe est plus fort que le précédent. L'effet : on suit la montée de l'émotion de Phèdre, qui tombe amoureuse malgré elle. Une énumération sans progression ne serait pas une gradation.",
  1089955513: "Le même mot revient au début de chaque vers : c'est la définition de l'anaphore. L'effet : montrer que le mot liberté est écrit partout, dans toute la vie.",
  1542220542: "Un crépuscule ne dort pas et n'a pas d'amis. En lui donnant des traits humains, Vigny rend la nature douce et rassurante. Cherche toujours le verbe : c'est souvent lui qui révèle la personnification.",
  1237235675: "L'antithèse oppose deux idées dans la phrase. L'oxymore va plus loin : il colle les deux mots dans un même groupe, comme « une obscure clarté ». L'effet ici : montrer le trouble de l'amour.",
  503215209: "Comparaison : « rusé comme un renard ». Métaphore : « ce renard m'a encore eu ». Cherche l'outil (comme, tel, pareil à, ressembler) : s'il est absent, c'est une métaphore.",
  3818631207: "« Il regarda sa montre pour la dixième fois. » L'explicite : il regarde sa montre. L'implicite : il s'impatiente. Lire l'implicite, c'est faire une enquête à partir des indices.",
  346811959: "Affirmer : je réponds à la question. Citer : je donne la preuve, entre guillemets. Expliquer : je dis ce que montre cette preuve. L'explication est l'étape la plus souvent oubliée.",
  1237993140: "Une citation est une preuve : on n'en change pas un mot. Si tu coupes un passage, mets des crochets […]. Choisis-la courte : quelques mots bien choisis valent mieux que trois lignes.",
  478997049: "La situation est catastrophique et les mots sont joyeux. Ce décalage est l'indice de l'ironie. Si on prenait la phrase au premier degré, on ferait un contresens.",
  3415734313: "Un champ lexical est un ensemble de mots sur le même thème. Ici, nuit et froid évoquent le danger, la solitude ou la mort. Cite deux ou trois de ces mots pour prouver ton idée.",
  2251892674: "Interpréter n'est pas inventer. Une bonne interprétation part d'un mot du texte et l'explique. Si tu ne trouves aucune preuve, ton idée est peut-être un contresens.",
  2194322368: "Des points de suspension peuvent montrer une hésitation, des exclamations la colère ou la joie, des phrases très courtes la peur. La ponctuation est une preuve qu'on peut citer.",
  417389729: "Explicite = exprimé avec des mots. Implicite = suggéré, à deviner. Même famille que « expliquer » : l'auteur déplie son idée au lieu de la cacher.",
  3567522407: "Repère le décalage entre les mots et la situation. Voltaire appelle la guerre « belle » pour montrer son horreur. L'ironie demande la complicité du lecteur.",
  4177881232: "L'affirmation répond, la citation prouve, l'explication montre le lien. La dernière étape reprend les mots de la question : elle évite le hors-sujet.",
  2607316795: "On présente d'abord les documents, puis on pose la question à laquelle on répond. Les ressemblances viennent avant les différences. Comparer, c'est toujours faire les deux.",
  3932451202: "Comparer, c'est tenir les deux bouts : un élément du texte ET un élément de l'image. Exemple : « Le texte parle de \"la tête inclinée\", et sur l'image le personnage a le regard baissé. »",
  3646628097: "La consigne attend une démonstration : au moins deux points communs prouvés et une différence. « Oui » tout seul n'est pas une réponse. Commence plutôt par « L'image illustre en partie le texte, car… ».",
  2116025228: "Le même homme, à deux moments opposés de sa vie. David peint un héros pour la gloire de Bonaparte, Dumas décrit un vaincu. L'image ne sert pas seulement à montrer : elle a aussi une intention.",
  532206069: "À 16 ans, on se fait recenser à la mairie, garçons et filles. Cette démarche permet de passer la Journée défense et citoyenneté, puis d'être inscrit automatiquement sur les listes électorales à 18 ans.",
  564291542: "18 ans est l'âge de la majorité. En 1974, il a été abaissé de 21 à 18 ans. Pour voter, il faut aussi avoir la nationalité française et être inscrit sur les listes électorales.",
  2002717357: "L'impôt paie les écoles, les hôpitaux, les routes, la police. Chacun contribue selon ses moyens : c'est un principe de solidarité inscrit dans la Déclaration de 1789 (article 13).",
  1091176161: "Depuis le traité de Maastricht (1992), un citoyen de l'Union européenne vote dans la commune où il habite. L'élection présidentielle et les législatives restent réservées aux Français.",
  3381115507: "Elle affirme que « les hommes naissent et demeurent libres et égaux en droits ». 1905 est la date de la séparation des Églises et de l'État, 1958 celle de la Ve République.",
  3839249607: "En France, on ne paie pas d'amende si on ne vote pas, contrairement à la Belgique. C'est un devoir moral : des citoyens se sont battus pour ce droit, et l'abstention affaiblit la démocratie.",
  288765582: "La nationalité est le lien avec un État. La citoyenneté donne des droits politiques, comme voter ou être élu. Un Français de 14 ans a la nationalité, mais il n'est pas encore pleinement citoyen.",
  4005220096: "La naturalisation est demandée par un adulte étranger qui vit en France, parle français et adhère aux valeurs de la République. On peut aussi être français par la filiation ou par la naissance et la résidence.",
  3490539950: "Pendant cette journée, on découvre la défense, les droits et les devoirs, et on passe un test de lecture. L'attestation est demandée pour s'inscrire au baccalauréat ou au permis de conduire.",
  3142554481: "Suis les âges : 16 ans (recensement), entre 16 et 18 ans (JDC), 18 ans (majorité, donc droit de vote). Chaque étape permet la suivante.",
  3205306901: "Une association réunit des bénévoles autour d'une cause. L'engagement politique passe par un parti ou un vote, le syndical défend les travailleurs. Relie toujours l'action à une valeur : ici la fraternité, la solidarité.",
  1918550953: "Institution = organisme de l'État ou public : école, police, hôpital, armée. Ces personnes servent tous les citoyens sans distinction. Un bénévole, lui, n'est pas payé et agit dans une association.",
  281958536: "L'État ne reconnaît ni ne finance aucune religion (loi de 1905), et chacun est libre de croire, de ne pas croire ou de changer d'avis. La laïcité protège les croyants comme les non-croyants.",
  2673845250: "L'abstention se calcule sur les personnes inscrites sur les listes électorales. Un chiffre précis comme celui-ci est un excellent exemple à placer dans une copie sur l'engagement ou la démocratie.",
  2422667203: "S'abstenir, c'est ne pas participer. Le vote blanc est différent : on se déplace et on met un bulletin vide, pour dire qu'aucun candidat ne convient.",
  945888851: "Une action réaliste précise qui fait quoi, comment et pour qui : « Nous organisons une collecte de vêtements au collège, avec le CVC, pour une association locale. » « Il faut aider les gens » est trop vague.",
  2556286301: "L'article 15 de la Constitution de 1958 le dit clairement. Le Premier ministre dirige le gouvernement, et le ministre des Armées applique les décisions. Un civil élu commande donc aux militaires : c'est un principe démocratique.",
  487799659: "Le président Jacques Chirac annonce la fin du service obligatoire en 1996, et la loi est votée en 1997. Depuis, l'armée est formée de professionnels volontaires. Suspendu ne veut pas dire supprimé : il pourrait être rétabli.",
  3077848406: "Elle a été lancée en janvier 2015, après les attentats de Paris. Des soldats patrouillent dans les gares, les lieux touristiques ou près des lieux de culte. La défense ne se joue donc pas seulement à l'étranger.",
  3529360862: "On s'y engage pour une mission utile à la société (solidarité, environnement, sport…), de 6 à 12 mois, entre 16 et 25 ans, avec une indemnité. Ne le confonds pas avec la JDC, qui dure une journée et qui est obligatoire.",
  3064507590: "Dissuader, c'est décourager. L'idée est que personne n'attaque un pays capable de riposter très fortement. L'arme existe donc pour ne pas servir. Seul le président peut décider de son emploi.",
  637771440: "Elle concerne les filles et les garçons de nationalité française. On y découvre les métiers de la défense, les droits et devoirs du citoyen, et on passe un test de lecture. L'attestation sert ensuite pour les examens et le permis.",
  533393241: "L'engagement ne se limite pas à l'armée. Un collégien peut être délégué, bénévole dans une association, membre du CVC ou jeune sapeur-pompier. Pour devenir militaire, il faut en général au moins 17 ans, avec l'accord des parents avant la majorité.",
  4143796736: "Le mot est formé avec le début des deux mots : OPération EXtérieure. La France intervient par exemple avec l'ONU ou ses alliés, pour maintenir la paix ou lutter contre le terrorisme. Sentinelle, elle, se passe sur le territoire national.",
  3219735576: "La loi du 1er juillet 1901 permet à toute personne de créer une association à but non lucratif. Retiens les deux grandes lois voisines : 1901 pour les associations, 1905 pour la laïcité.",
  1089516690: "Les étapes suivent l'âge : cours d'EMC au collège, recensement à la mairie à 16 ans, JDC avant 18 ans, puis engagement libre. Seules les étapes de l'enseignement, du recensement et de la JDC sont obligatoires.",
  3120308177: "Péri veut dire autour, comme dans périmètre. La couronne périurbaine entoure la ville et sa banlieue : des villages où l'on habite, mais dont beaucoup d'habitants travaillent en ville.",
  2323707308: "Le pendule va et revient sans cesse, comme les travailleurs entre la maison et le travail. Ces déplacements provoquent embouteillages et pollution, surtout aux heures de pointe.",
  1377345361: "Quand la ville s'étend, des maisons, des routes et des zones commerciales remplacent les champs. Les distances augmentent, donc l'usage de la voiture aussi. C'est un problème de développement durable.",
  3660490970: "Du mot anglais gentry, la petite noblesse. Des ménages aisés rénovent un quartier populaire bien placé, les loyers montent et les habitants modestes doivent partir plus loin.",
  3932358432: "Les maisons sont dispersées et les bus peu nombreux : il faut une voiture pour travailler, faire ses courses ou aller au collège. Cela coûte cher et émet du CO₂.",
  796179753: "Elle regroupe les bureaux, les administrations, les commerces, la culture et les gares. C'est pourquoi elle attire chaque jour des milliers de travailleurs venus de la banlieue et du périurbain.",
  1381592711: "Le paysage se ressemble (champs, maisons), mais la vie est différente : dans le périurbain, au moins 40 % des actifs travaillent dans le pôle urbain. L'espace rural isolé dépend peu de la ville.",
  1976420399: "Les lignes actuelles passent presque toutes par Paris. Le Grand Paris Express relie les banlieues entre elles, sans passer par le centre. Il facilite les trajets et transforme les quartiers traversés.",
  1319303142: "Étalement vient d'étaler, comme de la confiture sur une tartine : la ville couvre de plus en plus d'espace. Solution possible : construire plus dense, ou reconstruire la ville sur la ville.",
  39242869: "La densité est le nombre d'habitants par km². Immeubles serrés au centre, pavillons et grands ensembles en banlieue, maisons avec jardin en périurbain, villages éloignés ensuite.",
  3929845195: "Va du centre vers l'extérieur : ville-centre + banlieue = pôle urbain. Pôle urbain + couronne périurbaine = aire urbaine, qu'on appelle aujourd'hui aire d'attraction d'une ville.",
  4165634975: "Dans une copie, donne la définition puis une conséquence : fatigue, coût, embouteillages, pollution. C'est ce lien entre les idées qui rapporte des points.",
  3575479050: "Le mitage décrit des constructions éparpillées dans la campagne. L'étalement urbain, lui, est l'avancée continue de la ville. Les deux font reculer les terres agricoles.",
  295012439: "Raisonne par étapes : des ménages aisés arrivent, le quartier devient à la mode, les loyers augmentent, les ménages modestes partent. La ségrégation, c'est la séparation des habitants selon leurs revenus.",
  2247200138: "Une métropole concentre les pouvoirs politiques, économiques et culturels : sièges sociaux, universités, aéroports. Lyon, Toulouse, Lille ou Marseille en profitent aussi, pendant que des villes moyennes peinent.",
  582365244: "C'est un compromis : plus d'espace pour moins cher, contre des trajets plus longs. Quand tu expliques un choix, donne toujours un avantage et une contrainte.",
  2409372900: "La périurbanisation est l'installation de citadins dans des villages autour de la ville. Les indices : grande maison, jardin, campagne, voiture. Sevran et Aubervilliers sont en banlieue.",
  3620076325: "On ne construit pas plus loin, on transforme ce qui existe : c'est reconstruire la ville sur elle-même. Le but est d'améliorer la vie des habitants et de limiter l'étalement urbain.",
  3334258005: "Un choix se prouve : « Je choisis Sevran, car le loyer est faible et le RER direct, même si les trajets sont longs. » Le « même si » montre que tu as vu la limite.",
  1266595421: "On part du profil : revenus élevés, donc le loyer n'est pas un obstacle, et peu de temps, donc il faut être près du travail. Le meilleur logement dépend toujours de la personne.",
  3256646574: "Un armistice arrête les combats, un traité de paix met fin à la guerre : Versailles, le 28 juin 1919. Le 8 mai 1945 est la fin de la Seconde Guerre mondiale en Europe.",
  4114038564: "Les soldats au front, les femmes et les ouvriers dans les usines, les savants, les colonies, l'argent des emprunts, la propagande : tout sert la guerre. Cite toujours au moins deux domaines.",
  459803005: "Verdun dure dix mois, de février à décembre 1916. Environ 700 000 victimes (morts, blessés, disparus) pour un gain de terrain presque nul : c'est le symbole de la violence de masse.",
  1262991562: "En 1915, l'Empire ottoman, allié de l'Allemagne, organise la déportation et l'assassinat des Arméniens. Génocide : extermination volontaire et organisée d'un peuple. Environ 1,2 million de morts.",
  3636316301: "Le surnom évoque aussi le courage. Il rappelle les conditions de vie : boue, froid, rats, poux, manque d'hygiène. Les grognards étaient les soldats de Napoléon.",
  543279853: "Fin 1914, le front se bloque : les deux camps s'enterrent face à face. On distingue trois phases : guerre de mouvement (1914), de position (1915-1917), puis de nouveau de mouvement (1918).",
  224041465: "Ils restent neutres jusqu'en avril 1917. La guerre sous-marine allemande coule des navires américains, ce qui les pousse à s'engager aux côtés de l'Entente. Leur arrivée compense la sortie de la Russie.",
  2222877639: "Il rend l'Alsace-Moselle à la France, déclare l'Allemagne responsable et lui impose de lourdes réparations. Les Allemands le vivent comme une humiliation : Hitler s'en servira plus tard.",
  1155710977: "Le mot vient de munitions. Leur travail est dur et dangereux. C'est un bon exemple de la mobilisation des civils : sans elles, pas d'obus au front.",
  2788140907: "Un repère par étape : 1914, l'avancée allemande est stoppée sur la Marne ; 1916, Verdun ; 1917, entrée des États-Unis ; 11 novembre 1918, armistice.",
  1399210844: "Entente (ou Triple-Entente) : ceux qui s'entendent avec la France. L'Italie était liée à l'Alliance avant la guerre, mais elle rejoint l'Entente en 1915.",
  3717097551: "1916 est au milieu de la guerre. Associe toujours la date à une idée : « Verdun, 1916, montre la violence de masse. » Une date seule ne prouve rien.",
  885075525: "Nommer les acteurs exacts est essentiel : l'Empire ottoman, pas les Turcs d'aujourd'hui ni les Russes. Les victimes sont des civils de ce même empire, accusés d'aider l'ennemi russe.",
  556369706: "Gueules cassées : soldats blessés au visage. Poilus : soldats français. Koulaks : paysans dits riches en URSS. Le mot munitionnette contient munition, c'est l'indice.",
  2254394074: "Censurer, c'est supprimer (une lettre de poilu, un article). Faire de la propagande, c'est convaincre (affiches, journaux). Les deux ensemble s'appellent le bourrage de crâne.",
  3272989964: "Placer les événements sur une frise t'aide à les expliquer : la révolution russe entraîne la sortie de la Russie, et l'armistice précède toujours le traité de paix.",
  2153383465: "Le krach de 1929 provoque un chômage massif en Allemagne : 6 millions de chômeurs. Hitler en profite. Il est nommé chancelier le 30 janvier 1933, puis il supprime les libertés en quelques mois.",
  2485075373: "Le goulag est le système des camps de travail forcé soviétiques. Opposants, paysans et simples suspects y sont envoyés. La police politique nazie, elle, s'appelle la Gestapo.",
  3475314532: "Les accords de Matignon (juin 1936) apportent aussi la semaine de 40 heures et des hausses de salaires. Le vote des femmes date de 1944 et l'école gratuite de 1881.",
  1916113851: "Les Juifs perdent la citoyenneté allemande et n'ont plus le droit d'épouser des non-Juifs. C'est l'antisémitisme inscrit dans la loi : une étape avant les violences et, plus tard, le génocide.",
  2388786531: "Le Front populaire est l'alliance des gauches (socialistes, communistes, radicaux) face à la crise et à l'extrême droite. Blum devient chef du gouvernement en juin 1936. Jaurès a été assassiné en 1914.",
  3004895923: "Total veut dire qui contrôle tout. Un seul parti, un chef, pas d'opposition, pas de presse libre. Plusieurs partis et des élections libres sont au contraire la marque d'une démocratie.",
  103411236: "Le 24 octobre 1929, les actions s'effondrent à New York. La crise gagne ensuite l'Europe, car les banques américaines retirent leur argent. La France est touchée vers 1931.",
  3426801119: "L'antisémitisme est la haine des Juifs. Le racisme nazi place les « Aryens » au-dessus et désigne les Juifs comme des ennemis. Ne confonds pas avec le fascisme, qui est un type de régime.",
  1108798803: "Lénine meurt en 1924. Staline écarte ses rivaux et s'impose à la fin des années 1920. Ses outils : parti unique, propagande, culte de la personnalité, terreur.",
  3910165891: "Suis les causes : la crise de 1929 crée le chômage, ce qui aide Hitler en 1933, qui persécute les Juifs dès 1935. En France, la peur du fascisme unit la gauche en 1936.",
  1995869085: "Le plan fixe combien d'acier ou de charbon produire en 5 ans, avec priorité à l'industrie lourde. C'est l'État qui décide, pas les entreprises : on parle d'économie dirigée.",
  4208416800: "Dans un kolkhoze, les paysans mettent en commun terres, outils et bétail. Ceux qui refusent sont déportés. Cette collectivisation désorganise les campagnes et entraîne une terrible famine en 1932-1933.",
  1603367921: "Réprimer, c'est punir par la force. La propagande cherche à convaincre, l'encadrement organise la population (Jeunesses hitlériennes), le culte du chef le fait admirer. Un régime totalitaire utilise les quatre.",
  568847660: "Son parti est arrivé en tête aux élections de 1932, et le président Hindenburg le nomme. Ce n'est qu'ensuite, avec l'incendie du Reichstag et les pleins pouvoirs, qu'il installe la dictature.",
  315205663: "Elles sont annoncées à Nuremberg, la ville des grands rassemblements nazis. Après la guerre, c'est aussi là que les dirigeants nazis seront jugés. Même nom, deux événements différents.",
  82654921: "Les congés payés donnent deux semaines de vacances par an. La semaine de 40 heures réduit la durée hebdomadaire. Les conventions collectives sont des accords entre patrons et salariés.",
  538516422: "On attend un vrai texte, avec une introduction, des paragraphes et une conclusion. Une liste de dates montre que tu connais des faits, mais pas que tu sais les relier.",
  1179891260: "Une partie = une grande idée. Avec 2 ou 3 parties, tu as la place d'expliquer et de donner des exemples. Au-delà, chaque idée devient trop courte.",
  3838842550: "Il convient quand le sujet raconte une évolution, par exemple « La Première Guerre mondiale de 1914 à 1918 ». Si le sujet parle d'aspects différents, choisis plutôt un plan thématique.",
  2226709869: "Sans exemple, l'idée n'est pas prouvée ; sans idée, l'exemple ne sert à rien. Modèle : « Les civils sont touchés. Par exemple, en 1915, l'Empire ottoman extermine les Arméniens. »",
  2481083942: "La conclusion répond en une ou deux phrases à la question posée dans l'introduction. On n'y ajoute pas d'exemple nouveau. L'annonce du plan se fait au début.",
  333958479: "La consigne dit « rédige un développement construit ». Les puces conviennent au brouillon. Sur la copie, relie tes idées avec d'abord, de plus, enfin, par conséquent.",
  885878490: "« Pendant la bataille de Verdun, en 1916 » vaut mieux que « pendant une grande bataille ». Prépare trois ou quatre repères précis par chapitre : date, lieu, acteur, chiffre.",
  2534320042: "Thématique : un thème par paragraphe, par exemple les soldats, puis les civils, puis l'économie. Chronologique : une étape par paragraphe. Le sujet te guide vers l'un ou l'autre.",
  4178764249: "L'introduction situe le sujet (quand, où, qui), puis pose la question. En deux ou trois lignes, le lecteur doit savoir de quoi tu vas parler.",
  2574733023: "L'analyse du sujet est l'étape la plus rentable : souligne les mots-clés, les dates et le lieu. Un hors-sujet, même bien écrit, ne rapporte presque rien. Garde cinq minutes pour relire.",
  341167707: "Exemple : « De 1914 à 1918, l'Entente et l'Alliance s'affrontent. En quoi cette guerre est-elle d'une violence nouvelle ? » On situe d'abord, on questionne ensuite.",
  938588257: "Décrire : « Les soldats vivent dans la boue. » Expliquer : « … car le front est bloqué et ils doivent s'abriter des obus. » Ajoute « car », « donc » ou « c'est pourquoi » à chaque idée.",
  1669511607: "La réponse d'abord, l'ouverture ensuite. L'ouverture relie le sujet à la suite de l'histoire. Évite la question vague comme « Que se passera-t-il ensuite ? ».",
  1325315332: "Une copie s'écrit dans une langue soignée. Remplace « plein de » par « de nombreux », « il y a » par « on observe », et « des trucs » par le mot précis.",
  2973752803: "« Ont pris » marche, donc c'est un participe passé en -é. Après avoir, il ne s'accorde pas avec le sujet : « les civils ont participé », sans s.",
  1125181012: "Ajoute un petit retrait (alinéa) au début de chaque paragraphe. À l'intérieur, reste sur la même idée : affirmation, explication, exemple.",
  259845073: "Mangiare a un COD possible (manger quelque chose), il prend avere : ho mangiato. Le français fait pareil : j'ai mangé. Mangiare après ho serait un infinitif.",
  3072087784: "Partire est un verbe de déplacement : auxiliaire essere. Le participe s'accorde avec le sujet féminin : partita. Le è prend un accent, car c'est le verbe être.",
  2201100204: "Fare vient du latin facere, d'où fatto, avec deux t. Ho fatto i compiti = j'ai fait mes devoirs. Les participes irréguliers les plus utiles : fatto, detto, visto, preso, messo.",
  3049368472: "Différence avec le français : on dit « j'ai été », mais en italien « je suis été » : sono stato. Une fille dirait sono stata, car avec essere on accorde.",
  495101809: "Un groupe de garçons = masculin pluriel, terminaison -i : arrivati. Pour des filles, ce serait arrivate. L'auxiliaire est essere, car arrivare est un verbe de déplacement.",
  1967831207: "Aller, venir, partir, arriver, sortir, entrer : ces verbes prennent essere, comme en français (je suis allé). On dit donc sono andato, jamais ho andato.",
  1412583562: "Vedere a deux participes, visto et veduto. Visto est le plus courant. Comme il se construit avec avere, il ne s'accorde pas avec le sujet : Maria ha visto un film.",
  368595612: "Io ho, puis -ire devient -ito : dormito. Dormire prend avere, comme en français « j'ai dormi ». N'oublie pas le h de ho, qui ne se prononce pas.",
  322790004: "Uscire prend essere, donc accord avec le ragazze, féminin pluriel : -e, uscite. Récapitulatif des terminaisons : -o, -a, -i, -e.",
  2985778803: "Repère de temps, auxiliaire, participe, lieu. Al = a + il : al mare. Une fille dirait sono andata.",
  1324504461: "Io demande sono. Raphaël est un garçon : andato, avec -o. Le piège est ho andato : aller est un verbe de déplacement, donc essere.",
  2166178087: "Mia sorella = lei : è (avec accent). Partire devient partito, puis partita au féminin. Compare avec « ma sœur est partie » : même logique.",
  323347551: "Les participes irréguliers s'apprennent en phrase : ho visto un film, ho preso il treno, ho fatto un giro. Vidato et vedito n'existent pas.",
  4198950436: "Avec avere, le participe reste en -o quel que soit le sujet : lei ha mangiato, loro hanno mangiato. C'est seulement avec essere qu'on accorde avec le sujet : lei è andata.",
  3959346802: "Naître prend essere, comme en français (il est né). Le participe de nascere est nato. Pour une chanteuse, on écrirait è nata.",
  2617658740: "L'auxiliaire et le participe restent collés : ho fatto. Fare un giro = faire un tour. In bicicletta = à vélo : l'italien dit « en ».",
  808589796: "Io ho, tu hai, lui/lei ha, loro hanno : ces quatre formes gardent un h muet, qui les distingue de o (ou), ai (aux), a (à), anno (année).",
  2225376817: "Verbe en -are, participe en -ato : visitare, visitato. Avec avere, il ne s'accorde pas avec Tiziano. Récapitulatif : -are, -ato ; -ere, -uto ; -ire, -ito.",
  3989135086: "Amico commence par une voyelle : au singulier l'amico, au pluriel gli amici. Le amiche serait féminin. Gli s'emploie aussi devant z et s + consonne : gli studenti.",
  3950492684: "Essere au présent : sono, sei, è, siamo, siete, sono. La question s'adresse à tu : sei. À une fille, on dirait sei andata.",
  1712354562: "Stato est le participe de essere et de stare. Ici, on a un passif au passé : « a été reçu » (passé en classe supérieure). En français on dit « a été », en italien « est été ».",
  2609467788: "Beaucoup de verbes en -ndere font -so : prendere, preso ; scendere, sceso. Presto existe, mais c'est un adverbe : tôt, vite.",
  299527103: "Alzarsi est pronominal : mi alzo, ti alzi, si alza. Le pronom se place avant le verbe, comme en français : je me lève.",
  2953521569: "L'heure est au pluriel (sono le due, sono le tre), sauf pour une heure, midi et minuit : è l'una, è mezzogiorno, è mezzanotte.",
  1131549491: "Mezza = demie. Un quarto = un quart, meno un quarto = moins le quart, in punto = pile. Sono le otto e mezza : il est huit heures et demie.",
  4080462599: "Il compito, i compiti = le devoir, les devoirs. Fare i compiti = faire ses devoirs. Les copains se disent i compagni ou gli amici, les comptes i conti.",
  2661175909: "En Italie, on note sur 10 et il faut 6 pour avoir la moyenne, qu'on appelle la sufficienza. Un 7 est donc une bonne note, un 5 est insuffisant.",
  645602136: "Piacere s'accorde avec ce qui plaît, pas avec la personne : mi piace la musica, mi piacciono le scienze. Littéralement : « les sciences me plaisent ».",
  346950660: "L'heure est féminine pluriel, car on sous-entend le ore, les heures. Sono le due e un quarto = deux heures et quart. Pour demander : Che ore sono ?",
  978827549: "L'intervallo, avec l' devant la voyelle, est la pause entre deux cours. On entend aussi la ricreazione. Durante l'intervallo mangio la merenda.",
  3635977608: "Vestirsi : mi vesto, ti vesti, si veste. À la 1re personne, la terminaison est -o. Attention, vesto n'a pas de -isc-, contrairement à finisco ou capisco.",
  1394696418: "Svegliarsi = se réveiller, alzarsi = se lever, fare colazione = prendre le petit déjeuner. On se réveille avant de se lever.",
  3068593967: "Voi siete = vous êtes. Récite toujours les six formes : sono, sei, è, siamo, siete, sono. L'adjectif s'accorde aussi : stressati, masculin pluriel.",
  817667707: "Sportivo commence par s + consonne, d'où lo au singulier et gli au pluriel. Tous les mots passent au pluriel : sportivi, incredibili.",
  1172104285: "Piove = il pleut, nevica = il neige. L'italien n'a pas besoin de sujet « il ». Fa caldo et fa freddo existent, mais pas fa pioggia.",
  1079002056: "È avec accent = est ; e sans accent = et. La colazione est le petit déjeuner, le déjeuner se dit il pranzo et le dîner la cena.",
  3434368183: "Les mots en -ista ont une seule forme au singulier pour les deux genres : il turista, la turista. Au pluriel : i turisti, le turiste. L'article et l'adjectif donnent le genre.",
  1193474234: "Verbes en -ire : -ite à la 2e personne du pluriel. Aprite le orecchie = ouvrez les oreilles. -ate serait pour les -are, -ete pour les -ere.",
  821111436: "Rome est la capitale depuis 1871, après Turin et Florence. Milan est la capitale économique. Roma se trouve dans la région du Latium, il Lazio.",
  1090216837: "Florence est le berceau de la Renaissance, grâce aux Médicis. Associe chaque ville à sa région : Milano-Lombardia, Napoli-Campania, Venezia-Veneto.",
  4224118842: "« Il y a » = c'è + singulier, ci sono + pluriel. Musei est au pluriel : ci sono molti musei. C'è un museo au singulier. Molti s'accorde aussi.",
  3105654297: "Avant 1861, l'Italie était divisée en plusieurs États. Garibaldi et Cavour en sont les acteurs. 1946 est la naissance de la République italienne, par référendum.",
  4240011330: "Le Vésuve domine la baie de Naples. Il a détruit Pompéi en 79. Les autres volcans italiens connus sont l'Etna, en Sicile, et le Stromboli, sur une île.",
  1988616364: "L'Italie a deux grandes îles : la Sardegna, à l'ouest, et la Sicilia, à la pointe de la botte. La Corse, juste au nord de la Sardaigne, est française.",
  689328244: "Mezzogiorno veut dire midi, et le midi indique le sud, comme « le Midi » en France. C'est la partie de l'Italie la moins industrialisée.",
  355778650: "Trovarsi = se trouver : mi trovo, ti trovi, si trova. Venezia est une 3e personne du singulier : si trova. Nel = in + il, devant un nom de région masculin.",
  3674666401: "On dit famoso per, célèbre pour. Milano est féminin en italien, comme presque toutes les villes : famosa. La moda = la mode.",
  299491373: "Suis la botte de haut en bas : la Lombardie, la Toscane, le Latium, la Campanie, puis la Sicile, où se trouve Palerme.",
  1067047330: "Le but d'un document publicitaire est de donner envie. Ici, on montre la beauté du pays pour que les gens y passent leurs vacances. Lo scopo è + infinitif : c'est la structure à réutiliser.",
  697954608: "Scopri est la forme tu de scoprire, au présent et à l'impératif : « découvre ». Un slogan s'adresse souvent directement au spectateur avec tu.",
  1717493750: "All'estero = a + l'estero. Le mot ressemble à « été », qui se dit l'estate. Retiens estero avec « étranger » : les deux mots partagent l'idée d'extérieur.",
  2029141117: "In + article se contracte : nel, nello, nella, nei, negli, nelle. Musei est masculin pluriel avec l'article i, donc nei. In seul ne suffit pas, car il faut l'article.",
  1367821754: "Michel-Ange a sculpté le David dans un seul bloc de marbre, haut de plus de 5 mètres. Il est à la Galleria dell'Accademia de Florence. Bernini a aussi fait un David, mais au XVIIe siècle.",
  3924580967: "Au XVe siècle, les riches banquiers Médicis paient les artistes : Botticelli, Léonard, Michel-Ange. Rinascimento veut dire renaissance, le retour à l'Antiquité.",
  3536619932: "Lo sfondo = le fond. Pour décrire une image : in primo piano (au premier plan), al centro, a destra, a sinistra, sullo sfondo (à l'arrière-plan).",
  3531475562: "Les cendres ont recouvert la ville en quelques heures et l'ont conservée. On y voit encore des rues, des fresques et des boulangeries. L'Etna, lui, est en Sicile.",
  3957323446: "Le Caravage éclaire ses personnages par une lumière forte sur un fond noir, comme un projecteur au théâtre. Chiaroscuro = chiaro (clair) + scuro (sombre).",
  1732683461: "Léonard de Vinci l'a apportée en France quand François Ier l'a invité, en 1516. En italien, on l'appelle la Gioconda. Florence garde au musée des Offices La Naissance de Vénus.",
  1386486830: "L'italien, le français, l'espagnol, le portugais et le roumain sont des langues romanes : elles viennent du latin. Voilà pourquoi tant de mots se ressemblent : notte, nuit, noche.",
  1146208076: "Piano veut dire ici plan. Le mot a d'autres sens : doucement, étage, ou l'instrument. In primo piano vedo… = au premier plan je vois…",
  2739526817: "Il quadro = le tableau peint. La pittura désigne la peinture en général. Il quadro rappresenta… = le tableau représente… : une phrase toute prête pour l'oral.",
  1848584220: "Le Colisée est antique (80). Botticelli peint vers 1485. Michel-Ange termine le David en 1504, puis peint le plafond de la chapelle Sixtine de 1508 à 1512.",
  2279416084: "Une colonna est une colonne : sur la pellicule, le son était une colonne à côté des images. Ennio Morricone en a composé des centaines, dont celles de Sergio Leone.",
  673686476: "Le film (1964) lance Clint Eastwood et le western spaghetti, tourné par des Italiens. Regista = réalisateur, attore = acteur. Dario Argento est connu pour ses gialli et ses films d'horreur.",
  334545846: "Le général dalla Chiesa a été envoyé à Palerme pour lutter contre la mafia. Elle l'a assassiné en 1982, après une centaine de jours : d'où le titre. Un film peut raconter des faits réels.",
  477593426: "Perché sert à poser la question et à y répondre : Perché ti piace ? Perché è romantico. L'accent est aigu : é. En français, on a deux mots, pourquoi et parce que.",
  117778113: "Depuis 1929, l'éditeur Mondadori publie des romans policiers à couverture jaune. Le mot giallo est resté pour le genre. Un dessin animé se dit un cartone animato.",
  3357346921: "Le film (1974) raconte avec humour et tristesse la vie d'un émigré. Des millions d'Italiens sont partis travailler en Suisse, en France, en Belgique ou en Amérique.",
  3866197452: "Partigiano = partisan, celui qui prend parti et combat. Ils luttent contre l'occupant allemand et contre les fascistes italiens. Le mot est l'équivalent des résistants en France.",
  4124510297: "Ne te fie pas seulement à la musique : écoute les paroles. Un homme dit adieu à celle qu'il aime et parle de sa mort. Le contraste entre le rythme et le texte rend le chant plus fort.",
  2067384328: "En 1943, l'Italie signe l'armistice et l'armée allemande occupe le nord. La Résistance dure jusqu'à la libération, fêtée le 25 avril en Italie.",
  3225813933: "Il fiore : ceux qui passeront diront que c'est la fleur du partisan mort pour la liberté. Une fleur fragile qui repousse chaque année : le symbole de ce qui ne meurt pas.",
  1020587764: "Cioè vient de ciò è, « cela est ». L'accent sur le è est obligatoire. Très utile à l'oral quand il te manque un mot : tu expliques avec cioè.",
  1057208716: "Règle des signes : deux nombres de même signe donnent un produit positif, deux nombres de signes contraires un produit négatif. Ici (−) × (−) donne +, puis 6 × 2 = 12. Ne confonds pas avec l'addition : (−6) + (−2) = −8.",
  3277744520: "Enlever une dette, c'est s'enrichir : 5 − (−3) devient 5 + 3 = 8. Transforme toujours la soustraction en addition de l'opposé avant de calculer, tu éviteras de répondre 2.",
  692619614: "On ne peut ajouter que des parts de même taille. On met donc tout en sixièmes : 1/2 = 3/6 et 1/3 = 2/6. Le piège est 2/5 : on n'additionne jamais les dénominateurs.",
  1416638598: "La multiplication est prioritaire sur l'addition, même si elle est écrite après. On calcule 3 × 4 = 12, puis 2 + 12 = 14. Répondre 20, c'est avoir calculé de gauche à droite.",
  3072604198: "Diviser par une fraction, c'est multiplier par son inverse : on garde la première, on retourne la seconde. L'inverse de 4/5 est 5/4. Le piège est 8/15, qui est le résultat de la multiplication sans avoir retourné la fraction.",
  2534681725: "Le carré porte sur toute la parenthèse : (−3)² = (−3) × (−3) = 9. Sans parenthèses, c'est différent : −3² = −(3 × 3) = −9. Un carré n'est jamais négatif.",
  2410553253: "6 est le plus grand diviseur commun de 12 et 18 : 12 ÷ 6 = 2 et 18 ÷ 6 = 3. On divise toujours le haut et le bas par le même nombre. 2/3 est irréductible car 2 et 3 n'ont plus de diviseur commun que 1.",
  2415532911: "Deux nombres sont inverses si leur produit vaut 1. Attention : l'inverse de 4 est 1/4, alors que son opposé est −4. Ce sont deux idées différentes.",
  2846422910: "Les signes sont contraires. On garde le signe du nombre le plus éloigné de zéro (−8), puis on fait la différence des distances : 8 − 5 = 3. Image : il fait −8 °C, la température monte de 5 °C, il fait −3 °C.",
  858743916: "Sur une droite graduée, les nombres augmentent de gauche à droite. −5 est bien plus à gauche que −0,5. Pour les négatifs, c'est l'inverse de l'intuition : plus la distance à zéro est grande, plus le nombre est petit.",
  288042942: "Ordre des priorités : puissances, puis multiplications et divisions, puis additions et soustractions. −6 − 6 × 9 = −6 − 54 = −60. Le piège est de calculer −6 − 6 = −12 en premier.",
  747507344: "Compte les facteurs négatifs. Ils s'annulent deux par deux : (−) × (−) = (+). Avec 5 facteurs, il en reste un tout seul, donc le résultat est négatif. Avec 4 ou 6 facteurs, il serait positif.",
  1237011037: "Deux signes − qui se suivent deviennent un + : 12 − (−6) = 12 + 6. L'opposé de −6 est +6. Cette étape écrite sur la copie évite la plupart des erreurs de signe.",
  3073421899: "On multiplie par l'inverse du second nombre : 2/3 × 5/3 = (2 × 5)/(3 × 3) = 10/9. Si tu trouves 6/15, tu as oublié de retourner la fraction. Si tu trouves 9/10, tu as retourné la mauvaise.",
  3784792281: "Au dixième, on garde un seul chiffre après la virgule. Le chiffre suivant (7) décide : de 0 à 4 on garde, de 5 à 9 on ajoute 1. Donc 2,4705 donne 2,5. 2,47 est l'arrondi au centième.",
  576410135: "L'angle droit est en A, donc l'hypoténuse est [BC]. BC² = AB² + AC² = 36 + 64 = 100, et BC = √100 = 10. Le piège est de s'arrêter à 100 : c'est BC², pas BC.",
  2703182617: "L'hypoténuse n'existe que dans un triangle rectangle. Elle est toujours en face de l'angle droit et c'est le plus long côté. Astuce : elle porte les deux lettres qui ne sont pas celle de l'angle droit.",
  3458946810: "On compare le carré du plus grand côté à la somme des carrés des deux autres : 13² = 169 et 5² + 12² = 25 + 144 = 169. C'est égal, donc le triangle est rectangle d'après la réciproque.",
  1598985771: "Le théorème dit : si le triangle est rectangle, alors l'égalité est vraie. Donc si l'égalité est fausse, il n'est pas rectangle : c'est la contraposée. La réciproque sert au contraire à prouver qu'il est rectangle.",
  1600132076: "Ici on cherche un côté de l'angle droit, pas l'hypoténuse : on soustrait. AC² = BC² − AB² = 100 − 36 = 64, donc AC = 8. Avec une addition, tu trouverais √136, plus long que l'hypoténuse : impossible.",
  1790381582: "L'égalité de Pythagore n'est vraie que s'il y a un angle droit. Sur ta copie, commence toujours par écrire « Le triangle … est rectangle en … ». Sans cette phrase, la rédaction est incomplète.",
  88902581: "6² + 8² = 36 + 64 = 100 et 10² = 100 : l'égalité est vraie. Quand on multiplie les côtés du triangle 3-4-5 par un même nombre, l'angle droit reste, car un agrandissement conserve les angles.",
  1597748691: "Attention : on ajoute les carrés, pas les longueurs. 3² + 4² = 9 + 16 = 25, et 25 = 5². Répondre 7 serait croire que 3² + 4² = (3 + 4)², ce qui est faux.",
  3740401029: "Une corde à 13 nœuds forme un triangle de côtés 3, 4 et 5. Comme 3² + 4² = 5², l'angle entre les côtés 3 et 4 est droit. Les maçons utilisent ainsi la réciproque de Pythagore sans calculatrice.",
  4117166727: "On calcule les deux membres séparément, puis on compare. N'écris jamais l'égalité BC² = AB² + AC² au début : c'est justement ce qu'on doit vérifier. La conclusion nomme la réciproque et le sommet de l'angle droit.",
  4149811436: "Le triangle est rectangle en B. Les deux côtés de l'angle droit contiennent donc la lettre B : [AB] et [BC]. L'hypoténuse est le côté qui ne contient pas B : [AC].",
  2677457468: "L'angle droit est en H, donc [AB] est l'hypoténuse. AB² = AH² + BH² = 9 + 16 = 25, puis AB = √25 = 5 cm. N'oublie ni la racine carrée, ni l'unité.",
  782441269: "29² = 841 et 19² + 22² = 361 + 484 = 845. Les deux nombres sont proches mais différents : le triangle n'est pas rectangle, d'après la contraposée. « Presque égal » ne suffit jamais en mathématiques.",
  134834199: "Théorème : je sais que c'est rectangle, je calcule une longueur. Réciproque : je connais les trois longueurs, je prouve l'angle droit. Regarde ce que tu sais au départ pour choisir.",
  362887794: "Seul le plus grand côté peut être l'hypoténuse, c'est pourquoi on le repère d'abord. Si les deux résultats sont égaux, on conclut avec la réciproque. S'ils sont différents, avec la contraposée.",
  303617963: "Thalès donne AM/AB = AN/AC = MN/BC. On utilise AM/AB = MN/BC : 2/6 = MN/9, donc MN = 9 × 2 ÷ 6 = 3. Vérification : MN doit être plus petit que BC, car AMN est une réduction de ABC.",
  2368277666: "Dès que tu vois deux droites parallèles et des longueurs à trouver, pense à Thalès. Pour prouver un angle droit, c'est la réciproque de Pythagore. Pour calculer un angle, c'est la trigonométrie.",
  3898637730: "Si les droites étaient parallèles, les deux rapports seraient égaux. Or 0,4 ≠ 0,5. Donc elles ne sont pas parallèles : c'est la contraposée du théorème de Thalès.",
  3998815224: "Un rapport de 3 veut dire que chaque longueur est multipliée par 3 : 4 × 3 = 12 cm. Le piège est 7 cm : un agrandissement multiplie, il n'ajoute pas.",
  1329542530: "Semblables veut dire même forme, pas même taille. Les angles sont égaux deux à deux, et les longueurs sont proportionnelles. Comme une photo et son agrandissement.",
  2777236472: "Dans le papillon, les deux triangles sont de part et d'autre du point où les droites se coupent. L'égalité des trois rapports est la même que dans la configuration emboîtée, à condition d'avoir des parallèles.",
  2831673999: "La condition de Thalès, c'est deux droites parallèles coupées par deux sécantes. L'angle droit concerne Pythagore et la trigonométrie. Sur ta copie, écris toujours quelles droites sont parallèles.",
  2576873249: "Le théorème part des parallèles pour obtenir des rapports égaux. La réciproque fait le chemin inverse : des rapports égaux vers les parallèles. N'oublie pas la condition : points alignés dans le même ordre.",
  1008948619: "Les rayons du soleil sont parallèles : bâton et tour forment avec leur ombre des triangles semblables. Hauteur / ombre est constant : 2/3 = h/30, donc h = 30 × 2 ÷ 3 = 20 m. Vérification : la hauteur est plus petite que l'ombre dans les deux cas.",
  1144659594: "Le correcteur attend d'abord les conditions (alignements et parallèles), ensuite l'égalité des rapports, puis le calcul. Un bon résultat sans justification perd des points au brevet.",
  3890398995: "Il faut deux droites sécantes (elles se coupent) et deux droites parallèles qui les traversent. Trois points alignés ne suffisent pas : c'est le parallélisme qui rend les rapports égaux.",
  2802478875: "Dans 5/11 = 4/EF, les produits en croix sont égaux : 5 × EF = 11 × 4 = 44, donc EF = 44 ÷ 5 = 8,8 cm. Vérifie : 5 ÷ 11 ≈ 0,45 et 4 ÷ 8,8 ≈ 0,45.",
  1627487193: "Les deux conditions sont là : les points sont alignés dans le même ordre et les rapports sont égaux. Si l'ordre des points n'était pas le même, l'égalité des rapports ne suffirait pas.",
  2181211230: "Les droites se croisent en un point, et chaque triangle est d'un côté de ce point. Dans l'autre configuration, dite emboîtée, le petit triangle est à l'intérieur du grand.",
  387771634: "On calcule les deux rapports séparément, puis on compare les résultats. N'écris pas l'égalité au départ, puisque c'est elle qu'on veut vérifier. Si les rapports étaient différents, on conclurait avec la contraposée.",
  110046596: "La translation déplace tous les points dans la même direction, le même sens et de la même longueur, comme un tiroir qu'on ouvre. La rotation fait tourner, la symétrie retourne, l'homothétie change la taille.",
  948182873: "Multiplier une longueur par 0,5, c'est la diviser par 2 : la figure rétrécit. Entre 0 et 1, c'est une réduction. Au-dessus de 1, c'est un agrandissement.",
  1777191553: "Le centre dit autour de quoi on tourne, l'angle dit de combien, le sens dit de quel côté. Oublier le sens laisse deux images possibles. C'est une erreur fréquente dans les copies.",
  4087023350: "Toutes les longueurs sont multipliées par |k| = 2 : 5 × 2 = 10 cm. Le piège est 25 cm : on n'élève pas au carré une longueur. Le carré sert pour les aires.",
  520774626: "Translation, rotation et symétries déplacent la figure sans la déformer. L'homothétie la réduit ou l'agrandit. Elle conserve quand même les angles, l'alignement et le parallélisme.",
  1093551808: "Une rotation, c'est tourner une feuille sur la table : la figure change de place, mais ses angles, ses longueurs et son aire ne changent pas.",
  4065536100: "Avec k = −1, la distance au centre est multipliée par 1 (elle ne change pas) et le signe − fait passer de l'autre côté du centre. C'est exactement un demi-tour, donc une symétrie centrale.",
  256255550: "Le centre est à une distance 0 de lui-même : multiplier 0 par n'importe quel rapport donne toujours 0. Il ne bouge donc pas, on dit qu'il est invariant.",
  130568249: "En mathématiques, le sens direct (ou anti-horaire) est contraire à celui des aiguilles d'une montre. L'autre s'appelle sens horaire, ou indirect.",
  1745632674: "O, M et M' sont alignés et OM' = 2 × OM. On trace donc la demi-droite avant de reporter la longueur. Avec un rapport négatif, il faudrait prolonger de l'autre côté de O.",
  362608496: "C'est la première chose à tracer : la droite qui passe par le centre et le point. L'image est forcément dessus. Si ce n'est pas le cas sur ta figure, la construction est fausse.",
  1555103336: "Le rapport −2 donne deux informations. Le 2 : la distance est doublée, 3 × 2 = 6 cm. Le signe − : l'image passe de l'autre côté du centre. N'écris jamais une longueur négative.",
  568605502: "Invariant veut dire « qui ne varie pas ». Le centre est à 0 cm de lui-même, et 0 × k = 0. C'est le seul point fixe de l'homothétie (sauf si k = 1).",
  1478122083: "0,75 est entre 0 et 1 : chaque longueur garde seulement les trois quarts de sa taille. Un côté de 8 cm devient 6 cm. Pour un agrandissement, il faudrait un rapport supérieur à 1.",
  161023091: "Tourner ne déforme rien : longueurs, angles et aires sont les mêmes avant et après. Seul l'endroit où se trouve la figure change. Pense à une aiguille d'horloge : elle garde sa longueur.",
  3029868333: "« Tourner de 90° autour de O » peut se faire vers la gauche ou vers la droite : on obtient deux images différentes. Écris donc toujours centre, angle et sens. La seule exception est 180°, où les deux sens donnent la même image.",
  841623937: "A tourne autour de O comme le bout d'une aiguille d'horloge : il reste à la même distance du centre. On peut donc construire A' avec le compas, en gardant l'écartement OA.",
  2524384014: "180°, c'est un demi-tour. Le point et son image sont alignés avec O, à la même distance de chaque côté : c'est la définition de la symétrie centrale. C'est aussi une homothétie de rapport −1.",
  276055782: "Une aire est le produit de deux longueurs, et chacune est multipliée par 3 : 3 × 3 = 9. Un carré de 1 cm devient un carré de 3 cm, qui contient bien 9 petits carrés.",
  4246843568: "Un volume est le produit de trois longueurs, chacune multipliée par 2 : 2 × 2 × 2 = 8. Un cube d'arête 2 contient 8 petits cubes d'arête 1. Retiens : longueurs k, aires k², volumes k³.",
  2184004721: "Volume d'une pyramide = aire de la base × hauteur ÷ 3. Sans la division par 3, tu obtiens 60 cm³, le volume du prisme de même base : la pyramide n'en occupe que le tiers.",
  576767244: "Aire du disque = π × rayon² = 3,14 × 10 × 10 = 314 cm². Le piège est 62,8 : c'est 2 × π × rayon, le périmètre du cercle. L'aire a une unité au carré.",
  364303554: "Un cube de 10 cm d'arête (1 dm) contient exactement 1 litre. En cm³ : 10 × 10 × 10 = 1 000 cm³. Et 1 cm³ correspond à 1 mL.",
  730163162: "Le rapport des aires est k² = (1/2)² = 1/4. Les aires sont donc divisées par 4. Exemple : un carré de 2 cm a une aire de 4 cm² ; réduit de moitié, son côté mesure 1 cm et son aire 1 cm².",
  1531602348: "Une photo agrandie montre le même visage : la forme ne change pas. Les angles et le parallélisme sont conservés. Seules les longueurs, les aires et les volumes changent.",
  981607364: "On empile des disques identiques sur toute la hauteur : aire du disque × hauteur, soit π × r² × h. Pour un cône ou une pyramide, il faut en plus diviser par 3.",
  1458522599: "Volume d'un cube = arête³ = 3 × 3 × 3 = 27 cm³. Le piège est 9 : c'est 3², l'aire d'une face. Le petit 3 de cm³ rappelle qu'on multiplie trois longueurs.",
  2791791208: "Tout ramener à la même unité : 1 cm³ = 0,001 L, et 1 m³ = 1 000 dm³ = 1 000 L. Pour les volumes, chaque unité vaut 1 000 fois la suivante, et pas 10 fois.",
  1144068317: "Pour une aire, on multiplie par k² : 3² = 9. Répondre 3, c'est le coefficient des longueurs. Répondre 27, c'est celui des volumes. Demande-toi d'abord : longueur, aire ou volume ?",
  2023645813: "k = longueur finale ÷ longueur initiale. Si k est plus petit que 1, la longueur finale est plus petite : c'est une réduction. Ici chaque longueur est divisée par 2.",
  3317573193: "0,2 mm² est une aire (regarde l'unité), donc on multiplie par k² = 10² = 100 : 0,2 × 100 = 20 mm². Avec seulement × 10, tu trouverais 2 mm² : c'est l'erreur classique.",
  2555136990: "Longueur, largeur et hauteur sont toutes les trois doublées : 2 × 2 × 2 = 8. Attention à ne pas calculer 2 × 3 = 6 : 2³ n'est pas 2 × 3.",
  1485333972: "Un triangle équilatéral agrandi reste équilatéral : ses angles font toujours 60°. L'agrandissement change la taille, jamais la forme.",
  3521647169: "10⁴ × 10³ = (10 × 10 × 10 × 10) × (10 × 10 × 10) : il y a 4 + 3 = 7 facteurs. Pour un produit, on ajoute les exposants. On ne les multiplie que pour une puissance de puissance.",
  1048226385: "On place la virgule après le premier chiffre non nul : 5,2. On l'a décalée de 4 rangs vers la droite, donc l'exposant est −4. Un petit nombre (inférieur à 1) a toujours un exposant négatif.",
  3703339080: "√36 est le nombre positif dont le carré est 36 : c'est 6. (−6)² vaut aussi 36, mais par définition une racine carrée n'est jamais négative. Et ce n'est pas la moitié : 18 est faux.",
  656625847: "Un exposant négatif donne l'inverse, pas un nombre négatif : 2⁻³ = 1/2³ = 1/8 = 0,125. Le piège est −8 ou −6. Le signe − de l'exposant ne change pas le signe du nombre.",
  2438232780: "On cherche le plus grand carré parfait qui divise 18 : c'est 9. √18 = √9 × √2 = 3√2. Vérification : (3√2)² = 9 × 2 = 18.",
  652496205: "Suis la suite : 5³ = 125, 5² = 25, 5¹ = 5. On divise par 5 à chaque fois, donc 5⁰ = 5 ÷ 5 = 1. C'est vrai pour tout nombre non nul.",
  1657391890: "La racine carrée ne se partage pas dans une addition. √9 + √16 = 3 + 4 = 7. En revanche, elle se partage dans une multiplication : √(9 × 16) = 3 × 4 = 12.",
  1468686797: "Multiplier par 10³, c'est multiplier par 1 000 : 3,2 × 1 000 = 3 200. On décale la virgule de 3 rangs vers la droite et on complète avec des zéros. On n'ajoute pas trois zéros au bout de « 3,2 ».",
  2138130805: "(10²)³ = 10² × 10² × 10² = 10^(2 + 2 + 2) = 10⁶. Puissance d'une puissance : on multiplie les exposants. Ne confonds pas avec 10² × 10³ = 10⁵, où on les ajoute.",
  4043502343: "Plus l'exposant est grand, plus le nombre est grand. Attention : 10⁻³ n'est pas négatif, il vaut 0,001. Et 10⁰ vaut 1, pas 0.",
  1530106857: "L'exposant −2 veut dire 1/10², soit 1/100 = 0,01. Le chiffre 1 est au deuxième rang après la virgule. Le piège est −100 : une puissance de 10 est toujours positive.",
  892163052: "a³ ÷ a³ = 1, et avec la règle des exposants a³⁻³ = a⁰. Donc a⁰ = 1. Ce n'est pas 0, car on ne multiplie pas a par zéro.",
  4144640483: "Pour un quotient, on soustrait les exposants : 4 − (−2) = 4 + 2 = 6. Le piège est 3², obtenu en oubliant que soustraire −2 revient à ajouter 2.",
  3910530305: "Le premier nombre doit avoir un seul chiffre non nul avant la virgule. 12,5 est trop grand : 12,5 = 1,25 × 10, donc 12,5 × 10³ = 1,25 × 10⁴.",
  693410921: "Les préfixes vont de trois en trois : milli 10⁻³ (millième), micro 10⁻⁶ (millionième), nano 10⁻⁹ (milliardième). Un cheveu mesure environ 80 micromètres, soit 80 × 10⁻⁶ m.",
  3902643867: "Teste les petits nombres premiers : 29 n'est divisible ni par 2, ni par 3, ni par 5, et 7 × 7 = 49 dépasse 29, donc on peut s'arrêter. Les autres tombent : 21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11.",
  707888975: "60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. On continue tant qu'un facteur n'est pas premier. Dans 2 × 3 × 10, le 10 n'est pas premier : la décomposition n'est pas finie.",
  2737313088: "Divisible par 3 : la somme des chiffres est un multiple de 3. Ici 4 + 7 + 1 = 12, et 12 = 3 × 4. Le dernier chiffre est 1 : 471 n'est divisible ni par 2, ni par 5, ni par 10.",
  2805786758: "Le PGCD de 36 et 48 est 12 : 36 ÷ 12 = 3 et 48 ÷ 12 = 4. Les autres réponses sont égales à 3/4, mais elles se simplifient encore. Irréductible veut dire qu'on ne peut plus simplifier.",
  1621742123: "On prend les facteurs premiers communs, avec le plus petit exposant : 2 (une fois) et 3 (une fois), donc 6. 12 divise 24 mais pas 18. 3 et 2 sont communs, mais ce ne sont pas les plus grands.",
  2454274010: "La définition dit exactement deux diviseurs. 1 n'est divisible que par 1 : un seul diviseur. Le plus petit nombre premier est donc 2.",
  3318573428: "Tout nombre pair plus grand que 2 a au moins trois diviseurs : 1, 2 et lui-même. Il n'est donc pas premier. Attention, tous les impairs ne sont pas premiers : 9 = 3 × 3.",
  1674415784: "Compte de 5 en 5 : 5, 10, 15, 20… Le chiffre des unités alterne entre 5 et 0. Si c'est 0, le nombre est en plus divisible par 10 et par 2.",
  3887821564: "45 = 9 × 5 = 3 × 3 × 5 = 3² × 5. Tous les facteurs, 3 et 5, sont premiers. Vérifie toujours en remultipliant : 9 × 5 = 45.",
  1418010449: "On divise par 2 tant que c'est possible, puis par 3, puis par 5, etc. On s'arrête quand le quotient est premier. Tous les diviseurs utilisés forment la décomposition.",
  2146627887: "91 est un piège classique : il n'est divisible ni par 2, ni par 3, ni par 5. Mais 91 = 7 × 13. Pense à tester aussi 7 avant de conclure.",
  433470971: "Un multiple de C est C multiplié par un entier : il contient au moins 2, 3 et 11. Ici 2 × 3² × 11 = C × 3. En revanche 2 × 11 et 3 × 11 sont des diviseurs de C : ne confonds pas multiple (plus grand) et diviseur (plus petit).",
  3573315096: "Division euclidienne : a = b × q + r, avec r plus petit que b. Ici 24 × 39 = 936 et il reste 6. Comme 6 est plus petit que 24, la division est finie. Le reste n'est pas nul : 24 ne divise pas 942.",
  2369012388: "À chaque retour au départ, chaque roue a fait un nombre entier de tours. Le nombre de dents passées est donc un multiple commun, et la première fois, c'est le plus petit. PPCM = « quand est-ce que ça se retrouve ? », PGCD = « comment partager en groupes ? ».",
  699067110: "Facteur commun veut dire présent dans les deux décompositions. On les multiplie pour obtenir le PGCD, puis on répond par une phrase : « On peut faire … bouquets, avec … fleurs chacun. »",
  4147941862: "Le 3 multiplie les deux termes de la parenthèse : 3 × x = 3x et 3 × (−4) = −12. L'erreur classique est 3x − 4 : le second terme a été oublié. Test avec x = 5 : 3 × 1 = 3 et 15 − 12 = 3.",
  197653718: "(x + 3)² = (x + 3)(x + 3) = x² + 3x + 3x + 9 = x² + 6x + 9. Le double produit 2 × x × 3 = 6x ne doit pas être oublié. Test avec x = 1 : 4² = 16 et 1 + 6 + 9 = 16.",
  975519436: "On reconnaît une différence de deux carrés : x² − 5². Elle se factorise en (x + 5)(x − 5). En développant, −5x et +5x s'annulent. (x − 5)² donnerait x² − 10x + 25 : ce n'est pas pareil.",
  1255172051: "4x = 4 × x et 8 = 4 × 2 : on met 4 en facteur, ce qui donne 4(x + 2). Vérifie en développant : 4x + 8. 4(x + 8) donnerait 4x + 32.",
  1584521641: "Quatre produits : x × x, x × 3, 2 × x, 2 × 3. On obtient x² + 3x + 2x + 6, puis on réduit : x² + 5x + 6. Répondre x² + 6, c'est oublier les deux produits croisés.",
  3807955829: "Un contre-exemple suffit pour prouver que c'est faux : avec a = 1 et b = 1, (1 + 1)² = 4 mais 1² + 1² = 2. La bonne formule est a² + 2ab + b².",
  2866532808: "Un signe − devant une parenthèse, c'est multiplier par −1 : chaque terme change de signe. 2x devient −2x et −5 devient +5. L'erreur courante est de ne changer que le premier terme.",
  4213150195: "(x − 1)² = (x − 1)(x − 1) = x² − x − x + 1 = x² − 2x + 1. Le terme du milieu apparaît deux fois, d'où le 2.",
  2626709424: "Factoriser, c'est faire apparaître une multiplication : 4x + 8 devient 4(x + 2). Développer fait le contraire : 4(x + 2) devient 4x + 8. Factoriser = des facteurs = un produit.",
  1427373250: "On fait les quatre produits dans l'ordre pour n'en oublier aucun, puis on regroupe les termes en x : 4x + x = 5x. x² et 5x ne se regroupent pas : ce ne sont pas des termes semblables.",
  3028172747: "Les quatre produits : a × 3a = 3a², a × (−2) = −2a, 7 × 3a = 21a, 7 × (−2) = −14. Puis −2a + 21a = 19a. Pense que a × a donne a², pas 2a.",
  1268677693: "Le signe − devant la parenthèse change 3c en −3c et −9 en +9. Donc 8 − 3c + 9 = 17 − 3c. Si tu trouves −1, tu as oublié de changer le signe de 9.",
  1043426307: "On multiplie les nombres entre eux (2 × 4 = 8) et les lettres entre elles (a × a² = a³, car a est écrit trois fois). Ne multiplie pas les exposants ici : a = a¹, et 1 + 2 = 3.",
  3152267434: "On enlève la parenthèse en changeant tous les signes : 7b + 5b + 6 = 12b + 6. Le piège est 2b, obtenu en calculant 7b − 5b sans tenir compte du double signe −.",
  1156066291: "Un + devant une parenthèse ne change rien : 5 + (x − 3) = 5 + x − 3. C'est le signe − qui change tous les signes : 5 − (x − 3) = 5 − x + 3.",
  2226585482: "25 % veut dire 25 pour 100, soit un quart. Un quart de 80, c'est 80 ÷ 4 = 20. Attention, 25 % n'est pas 25 : un pourcentage est toujours calculé « de » quelque chose.",
  976595940: "10 % de 50 € font 5 €, donc 50 + 5 = 55 €. En une seule étape : augmenter de 10 %, c'est multiplier par 1,10. Le piège est 60 € : on a ajouté 10 euros au lieu de 10 %.",
  1168199136: "2 h 30 min = 2,5 h, et pas 2,30 h. Vitesse = distance ÷ durée = 200 ÷ 2,5 = 80 km/h. Vérification : 80 km en 1 h, 160 km en 2 h, et 40 km de plus dans la demi-heure.",
  3403645259: "Il faut les deux conditions : une droite, et qui passe par l'origine. Si la quantité est nulle, le prix est nul. Une droite qui ne passe pas par l'origine correspond à une fonction affine, pas à la proportionnalité.",
  722156698: "En 1 s, on fait 10 m ; en 3 600 s, on fait 36 000 m, soit 36 km. De m/s vers km/h, on multiplie par 3,6. Dans l'autre sens, on divise par 3,6.",
  2014256814: "Prends 100 € : après +20 %, 120 €. Puis −20 % se calcule sur 120, soit −24 €, et il reste 96 €. Les deux pourcentages ne portent pas sur la même somme : ils ne se compensent pas.",
  3420892431: "Une heure compte 60 minutes : 45 ÷ 60 = 0,75. 45 minutes sont trois quarts d'heure, et 3/4 = 0,75. Le piège serait d'écrire 0,45 h.",
  3362929074: "Si on enlève 30 %, il reste 70 % du prix, soit 0,70. Un article à 50 € soldé à −30 % coûte 50 × 0,7 = 35 €. Multiplier par 0,3 donnerait la réduction, pas le nouveau prix.",
  3559609392: "Si tu roules à 60 km/h pendant 2 h, tu parcours 60 × 2 = 120 km. Les unités doivent être cohérentes : des km/h avec des heures, des m/s avec des secondes. On en tire v = d ÷ t et t = d ÷ v.",
  3815120971: "On convertit d'abord pour ne pas mélanger heures et minutes. Puis on fait les totaux et une seule division. Faire la moyenne des vitesses est faux, car on ne passe pas le même temps à chaque vitesse.",
  3007384832: "Le noyau, au centre, rassemble les protons (positifs) et les neutrons (sans charge). On les appelle les nucléons. Les électrons, négatifs, se déplacent autour. Retiens : les électrons ne sont jamais dans le noyau.",
  1016034918: "Z est le numéro atomique : le nombre de protons, qui donne son identité à l'élément. A est le nombre total de nucléons (protons + neutrons). Le nombre de neutrons se calcule avec A − Z.",
  3859084360: "Un électron est négatif. En perdre un, c'est perdre du négatif : il reste une charge + en trop. Les protons ne bougent jamais dans une réaction chimique, seul le nombre d'électrons change.",
  723704096: "L'atome de fer a 26 protons et 26 électrons. La charge 2+ indique qu'il a perdu 2 électrons : 26 − 2 = 24. Le piège est 28 : le signe + ne veut pas dire qu'on ajoute des électrons.",
  1974407667: "Un anion a gagné un ou plusieurs électrons, qui sont négatifs : il est donc négatif, comme Cl⁻. Un cation est positif, comme Na⁺. Astuce : le t de cation ressemble à un +.",
  1919216476: "L'atome contient des charges + (protons) et des charges − (électrons), mais en nombre égal : elles se compensent. Neutre ne veut pas dire « sans charges ». Un ion, lui, n'est pas neutre.",
  4000697331: "Dans une transformation chimique, les atomes se réorganisent comme des briques qu'on démonte et qu'on remonte autrement. Aucun élément n'est perdu ni créé : c'est la loi de conservation, et la masse totale ne change pas.",
  2384491135: "A = 23 est le nombre de nucléons, Z = 11 le nombre de protons. Neutrons = A − Z = 23 − 11 = 12. C'est le sodium. Ne confonds pas avec les électrons : il y en a 11, comme les protons.",
  291133883: "Un électron porte une charge négative. L'atome neutre qui en gagne un devient négatif : Cl⁻. S'il en avait gagné deux, on écrirait 2−, comme pour O²⁻.",
  1114034920: "Si le noyau était une bille au centre d'un stade, les électrons seraient dans les tribunes. Une molécule contient plusieurs atomes, et une cellule contient des milliards de molécules.",
  2156178403: "Protons et neutrons ont presque la même masse et sont serrés au centre : le noyau contient presque toute la masse de l'atome. Les électrons, 2 000 fois plus légers, sont autour.",
  1707004430: "Dans l'écriture du noyau, le nombre du haut est A = 23 (protons + neutrons) et celui du bas est Z = 11 (protons). On soustrait : 23 − 11 = 12 neutrons. L'erreur courante est d'inverser A et Z.",
  2137742761: "Z = 26 donne 26 protons, donc 26 charges positives. Pour que l'atome soit neutre, il faut 26 charges négatives, donc 26 électrons. Ce ne serait plus vrai pour l'ion Fe²⁺, qui n'en a que 24.",
  1403209958: "Le Z donne toujours les protons : 8. La charge 2− signifie deux électrons de plus que de protons : 8 + 2 = 10. Un signe − veut dire des électrons gagnés, pas perdus.",
  936285036: "Cation = positif = électrons perdus. Anion = négatif = électrons gagnés. Raisonne avec la charge de l'électron : si tu ajoutes du négatif, le résultat ne peut pas devenir positif.",
  1801699744: "Si l'atome était plein, les particules rebondiraient. Or presque toutes passent tout droit, et quelques-unes seulement sont déviées : elles sont passées près d'un noyau minuscule et positif.",
  1366948358: "L'échelle de pH va de 0 à 14. En dessous de 7 : acide. À 7 : neutre. Au-dessus de 7 : basique. Attention, plus le pH est petit, plus la solution est acide.",
  2607267809: "Dans l'eau pure, il y a autant d'ions H⁺ que d'ions HO⁻ : elle est neutre, pH = 7. La valeur 5,5 correspond au pH de la peau ou de la pluie, légèrement acides.",
  4046819363: "Une solution basique contient plus d'ions hydroxyde HO⁻ que d'ions hydrogène H⁺. Les deux ions sont toujours présents dans l'eau : c'est celui qui est majoritaire qui compte.",
  2190440475: "Diluer, c'est ajouter de l'eau : les ions H⁺ sont moins concentrés, la solution devient moins acide, donc son pH monte. Il ne dépasse pas 7, car ajouter de l'eau neutre ne peut pas rendre la solution basique.",
  3793214978: "Le pH est un simple nombre, sans unité. On écrit « pH = 3 », jamais « 3 pH » ni « 3 g/L ». On le mesure avec un pH-mètre ou du papier pH.",
  1059080933: "Verser de l'eau dans un acide concentré dégage beaucoup de chaleur d'un coup : l'eau peut bouillir et projeter de l'acide. On verse donc lentement l'acide dans l'eau, avec gants, lunettes et blouse.",
  2178994352: "Son pH est d'environ 12, bien au-dessus de 7. Il ne faut jamais la mélanger à un acide (vinaigre, détartrant) : cela dégage du dichlore, un gaz toxique.",
  621608168: "À pH 7, les ions H⁺ et HO⁻ sont en quantités égales : aucun ne l'emporte. Neutre ne veut pas dire « sans ions ».",
  335861958: "Ce sont les ions hydrogène H⁺. Plus il y en a, plus la solution est acide et plus le pH est bas. Leurs opposés sont les ions hydroxyde HO⁻, responsables du caractère basique.",
  1285752587: "Le plus acide a le pH le plus petit : citron (2,5), café (5), eau pure (7), eau de Javel (12). Le piège est de croire qu'un grand pH veut dire très acide.",
  3567749998: "Compare toujours à 7. Comme 9 est plus grand que 7, la solution est basique : les ions HO⁻ y sont majoritaires. C'est le cas de l'eau savonneuse.",
  2013596784: "Acide veut dire que les ions H⁺ sont plus nombreux que les ions HO⁻. Attention au vocabulaire : HO⁻ s'appelle l'ion hydroxyde, H⁺ l'ion hydrogène.",
  3309584182: "Le gramme par litre mesure une concentration en masse. Le pH, lui, n'a pas d'unité : c'est un nombre, comme une note sur une échelle de 0 à 14.",
  608996447: "Dans la publicité, « neutre pour la peau » veut dire qui respecte la peau, dont le pH vaut environ 5,5. En chimie, neutre veut dire pH = 7. Le même mot a deux sens.",
  2960842915: "Range simplement les pH du plus petit au plus grand : 1, 3, 7, 11, 13. On passe des acides (moins de 7) à l'eau neutre, puis aux bases (plus de 7).",
  719131358: "Ajouter des H⁺ rend la solution plus acide, et plus acide signifie pH plus petit. C'est comme une balançoire : quand les H⁺ montent, le pH descend.",
  3833458897: "Le newton (N), en hommage à Isaac Newton. Le kilogramme mesure une masse, le joule une énergie, le watt une puissance. L'unité te dit souvent de quelle grandeur on parle.",
  3342719569: "L'aimant attire sans toucher. Dans les trois autres cas, l'acteur touche le receveur : ce sont des actions de contact. Les actions à distance à connaître : gravitation, magnétique et électrique.",
  604438902: "Le point d'application (où ?), la direction (quelle droite ?), le sens (de quel côté ?) et la valeur (combien de newtons ?). L'oubli le plus fréquent est de confondre direction et sens.",
  3610936438: "1 cm représente 20 N. On cherche combien de fois 20 N il y a dans 60 N : 60 ÷ 20 = 3, donc 3 cm. C'est de la proportionnalité.",
  605871836: "Le ressort du dynamomètre s'allonge quand on tire, et la graduation donne la valeur en newtons. La balance, elle, donne une masse en kilogrammes.",
  469783726: "Une action mécanique peut mettre en mouvement, modifier la vitesse ou la trajectoire, ou déformer. Une raquette fait les trois : elle dévie la balle, l'accélère et l'écrase un instant.",
  4219649638: "La masse (en kg) est la quantité de matière. Le poids (en N) est la force d'attraction de la Terre : P = m × g. Dans la vie courante on dit « je pèse 50 kg », mais en physique c'est une masse.",
  4255129581: "Trait plein pour le contact, pointillés pour la distance. Pour un ballon posé au sol : trait plein entre le sol et le ballon, pointillés entre la Terre et le ballon.",
  1531549714: "Du grec dynamis (force) et metron (mesure), comme dans « dynamique ». Il contient un ressort : plus la force est grande, plus il s'allonge.",
  1103987413: "On part du point où la force agit, on trace la droite d'action, on ajoute la pointe de la flèche pour le sens, et la longueur traduit la valeur selon l'échelle.",
  1226915843: "Demande-toi : l'acteur touche-t-il le receveur ? L'aimant agit à travers l'air, sans toucher. Le pied, la main et le marteau touchent l'objet.",
  2212978725: "On écrit par exemple F = 5 N. Le symbole est un N majuscule, car il vient d'un nom propre, mais le mot newton s'écrit avec une minuscule.",
  923438895: "Où ? Suivant quelle droite ? De quel côté ? Combien ? Ces quatre questions, dans cet ordre, décrivent complètement une force et permettent de tracer la flèche.",
  2815602225: "La direction est une droite : verticale, horizontale, oblique. Sur cette droite, il y a deux sens possibles. Pour le poids : direction verticale, sens vers le bas.",
  3658995825: "1 cm pour 50 N, donc 200 ÷ 50 = 4 cm. Vérifie : 4 × 50 = 200 N. Si tu trouves 0,25, tu as divisé à l'envers.",
  1746976388: "Dans une interaction, chacun est à la fois acteur et receveur. Les deux forces ont la même valeur et des sens opposés. L'attraction de la Lune soulève l'eau des océans : ce sont les marées.",
  2945062419: "Le poids est une force, donc il se mesure en newtons. Le kg est l'unité de la masse, et N/kg celle de l'intensité de la pesanteur g.",
  3452683021: "P = m × g = 10 × 9,8 = 98 N. Vérifie l'ordre de grandeur : le poids en newtons vaut environ dix fois la masse en kilogrammes sur Terre.",
  241037179: "La masse mesure la quantité de matière : elle est la même partout. C'est le poids qui est six fois plus faible sur la Lune, car g y vaut 1,6 N/kg au lieu de 9,8.",
  1587723300: "La Terre attire tout vers son centre. Où que tu sois sur le globe, « en bas » veut dire « vers le centre de la Terre ». Direction : verticale. Sens : vers le bas.",
  4117221804: "Isaac Newton la publie en 1687 : la même loi explique la chute d'une pomme et le mouvement de la Lune. Galilée avait étudié la chute des corps, Einstein a complété la théorie en 1915.",
  2359625851: "À 400 km d'altitude, la gravité vaut encore environ 90 % de celle du sol. Les astronautes flottent parce que la station tombe sans cesse autour de la Terre, avec eux dedans.",
  1268833531: "La Lune attire l'eau des océans, qui se soulève. Quand le Soleil est aligné avec la Lune, leurs effets s'ajoutent : ce sont les grandes marées.",
  1675257046: "g est l'intensité de la pesanteur : la force exercée par la Terre sur chaque kilogramme. Attention : ce g n'est pas le symbole du gramme.",
  2194655683: "9,8 N/kg veut dire que la Terre attire chaque kilogramme avec une force de 9,8 N. Au collège, on arrondit souvent à 10. Cette valeur change selon l'astre.",
  1890880740: "Plus l'astre est massif, plus g est grand en général. Un même objet de 10 kg pèse 16 N sur la Lune et 248 N sur Jupiter, mais sa masse reste 10 kg.",
  2382649819: "Attractive veut dire que les objets s'attirent. La gravitation ne repousse jamais, contrairement aux aimants, qui peuvent faire les deux.",
  1538055671: "Plus les masses sont grandes, plus l'attraction est forte. Elle dépend aussi de la distance : plus les objets sont éloignés, plus elle est faible. La vitesse et la charge n'interviennent pas.",
  4277388003: "La gravitation est universelle : elle existe entre tous les objets qui ont une masse. Entre deux petits objets, elle est des milliards de fois trop faible pour qu'on la remarque, les frottements suffisent à les retenir.",
  1448712914: "La planète entraîne la sonde dans son propre mouvement autour du Soleil, un peu comme un train qui te donne de l'élan. La sonde repart plus vite, sans dépenser de carburant.",
  4044146309: "De contact voudrait dire que les objets se touchent. Or la Terre retient la Lune à 384 000 km de distance, à travers le vide.",
  645985506: "Le joule (J) mesure une énergie. Le watt mesure une puissance, c'est-à-dire une énergie par seconde : 1 W = 1 J/s. Le newton mesure une force, le volt une tension.",
  4252259164: "Ec = ½ × m × v². Si v devient 2v, alors v² devient (2v)² = 4v². C'est pourquoi rouler deux fois plus vite multiplie par quatre l'énergie à dissiper au freinage.",
  2771445053: "Ec = ½ × m × v² = 0,5 × 2 × 3² = 0,5 × 2 × 9 = 9 J. Deux oublis fréquents : le carré de la vitesse (tu trouves 3 J) et le ½ (tu trouves 18 J).",
  3841339308: "Pour une conversion, dis toujours ce qui entre et ce qui sort. Il entre de la lumière, il sort de l'électricité. La première réponse décrit une lampe : c'est l'inverse.",
  1938693395: "L'énergie de position dépend de l'altitude. La balle descend, donc cette énergie diminue. En même temps, sa vitesse augmente, donc son énergie cinétique augmente.",
  566095713: "L'énergie ne se crée pas et ne se perd pas : elle change de forme ou passe d'un objet à un autre. Quand un vélo freine, l'énergie du mouvement devient de la chaleur dans les freins.",
  1687990003: "Dans tout appareil, des frottements ou le courant électrique échauffent la matière. Cette énergie existe toujours, mais elle n'est pas utile. C'est pourquoi un téléphone chauffe quand il travaille.",
  1290496072: "Seule la vitesse est au carré, pas la masse. v doit être en m/s et m en kg pour obtenir des joules. Pour passer de km/h à m/s, on divise par 3,6.",
  1824015443: "On retrouve la racine kiné- dans kinésithérapeute (qui soigne par le mouvement) et cinéma (image en mouvement). Pas de mouvement, pas d'énergie cinétique.",
  3478082916: "Suis l'eau : elle est retenue en hauteur, elle tombe et prend de la vitesse, elle fait tourner la turbine, qui entraîne l'alternateur. C'est lui qui produit l'électricité.",
  3976035746: "Em = Ep + Ec. L'énergie potentielle de position dépend de l'altitude, l'énergie cinétique dépend de la vitesse. « Potentielle » veut dire en réserve, prête à servir.",
  3476150007: "Un objet lâché descend (Ep diminue) et va de plus en plus vite (Ec augmente). Ce que l'une perd, l'autre le gagne : sans frottements, la somme ne change pas.",
  1279160959: "Comme deux vases communicants : à la descente, Ep se vide dans Ec. En réalité, il y a des frottements : une partie devient de la chaleur et l'énergie mécanique diminue un peu.",
  2782032181: "La conduction et la convection ont besoin de matière. Le rayonnement est de la lumière, visible ou infrarouge : elle traverse le vide. C'est ainsi que la chaleur du Soleil nous parvient.",
  4203986573: "L'eau chaude du fond monte, l'eau froide descend : la matière se déplace et emporte la chaleur. La conduction, c'est la queue métallique de la casserole qui chauffe sans bouger.",
  2402531758: "Dans la conduction, l'agitation se transmet de voisin à voisin, comme une file de personnes qui se passent un seau sans bouger. Dans la convection, c'est la matière chaude elle-même qui se déplace.",
  168472632: "Notre œil ne voit pas l'infrarouge, mais il existe. Ne pas voir de lumière ne veut pas dire qu'il n'y en a pas : une caméra thermique montrerait la tasse très clairement.",
  3227034720: "Émettre, c'est envoyer. Tout objet émet de la lumière selon sa température : infrarouge s'il est tiède, visible s'il est très chaud, comme le métal rougi au feu.",
  654824576: "Le sol, à environ 15 °C, n'est pas assez chaud pour briller. Il émet donc de l'infrarouge, jour et nuit. C'est cet infrarouge que les gaz à effet de serre retiennent en partie.",
  310781533: "Le diazote et le dioxygène forment 99 % de l'air sec, mais ils laissent passer l'infrarouge. Le CO₂ l'absorbe et en renvoie une partie vers le sol, même s'il est présent en très petite quantité.",
  845216272: "L'effet de serre est naturel et utile : sans lui, il ferait environ −18 °C en moyenne. C'est son augmentation, due aux activités humaines, qui provoque le réchauffement.",
  1310601594: "46 chromosomes, rangés en 23 paires. Le piège est 23 : c'est le nombre de paires, ou le nombre de chromosomes d'un gamète. Précise toujours l'unité : chromosomes ou paires.",
  197276569: "Un gène est un morceau d'ADN qui porte une information, comme une recette dans un livre. Le chromosome est le livre entier : il contient des centaines de gènes.",
  424158211: "Le gène dit de quoi on parle (le groupe sanguin), l'allèle dit quelle version (A, B ou O). Comme une question et ses réponses possibles. Ne mets jamais gène à la place d'allèle.",
  3978674489: "Une fille est XX, un garçon XY. La mère donne toujours un X. C'est donc le chromosome du père, X ou Y, qui détermine le sexe.",
  3645469131: "L'ADN forme les chromosomes, qui se trouvent dans le noyau de chaque cellule. L'expérience de transfert de noyau le montre : c'est le noyau qui porte le programme génétique.",
  2497665233: "À la fécondation, l'ovule apporte 23 chromosomes et le spermatozoïde 23. Chaque paire contient donc un chromosome maternel et un paternel. Voilà pourquoi tu ressembles à tes deux parents.",
  2295276791: "Un allèle récessif est caché dès qu'un allèle dominant est présent. Pour qu'il s'exprime, il faut deux exemplaires identiques. Exemple : le groupe O demande le génotype OO.",
  3237935871: "Du grec karyon, noyau. Le caryotype classe les chromosomes par paires, de la plus grande à la plus petite. Il permet de voir le sexe et les anomalies, comme la trisomie 21.",
  1589101524: "Deux brins s'enroulent l'un autour de l'autre. Les barreaux de l'échelle sont des paires de bases : A avec T, C avec G.",
  4260190389: "Emboîte-les : la cellule contient un noyau, le noyau contient des chromosomes, un chromosome porte de nombreux gènes. Le gène est donc le plus petit.",
  2455294141: "A est dominant sur O : un seul A suffit pour être du groupe A. Il faut donc citer tous les génotypes possibles, AA et AO. Oublier l'un des deux fait perdre des points.",
  1667698022: "Le phénotype résulte des gènes et du milieu. Deux vrais jumeaux ont les mêmes gènes, mais leur bronzage ou leur musculature peuvent être différents. Ces changements dus au milieu ne se transmettent pas aux enfants.",
  697359709: "Trisomie veut dire trois exemplaires. Le chromosome 21 est présent trois fois au lieu de deux : 46 + 1 = 47. On le voit sur le caryotype.",
  2120735190: "Une seule chose vient de la lapine à laquelle ressemble le petit : le noyau. On en déduit que le programme génétique s'y trouve. La mère porteuse nourrit l'embryon, mais ne change pas ses caractères.",
  2118909044: "Un même gène existe en plusieurs versions, les allèles. Tu en possèdes deux pour chaque gène, un par chromosome de la paire. Ils peuvent être identiques ou différents.",
  804355359: "Une personne AB a les marqueurs A et B sur ses globules rouges. Aucun ne masque l'autre : on dit codominants. En revanche, A et B sont tous deux dominants sur O.",
  1084684032: "Un spermatozoïde ne contient qu'un chromosome de chaque paire : 23. Ainsi 23 (père) + 23 (mère) = 46 à la fécondation. S'il en avait 46, le nombre doublerait à chaque génération.",
  2201771996: "La méiose fabrique les gamètes : elle n'a lieu que dans les testicules et les ovaires. Partout ailleurs, les cellules se divisent par mitose, pour grandir ou se réparer.",
  3022021119: "L'ovule apporte toujours un X. Le spermatozoïde apporte un X (fille) ou un Y (garçon), avec une chance sur deux. C'est donc lui qui fait la différence.",
  2732934285: "Fais le tableau de croisement : AA, AO, AO, OO. Une seule case sur quatre donne OO, le groupe O. Les trois autres donnent le groupe A : 3/4.",
  301455244: "23 chromosomes de l'ovule et 23 du spermatozoïde. La fécondation rétablit les 46 chromosomes, en 23 paires.",
  2484041320: "Chaque parent peut produire plus de 8 millions de gamètes différents (2²³). La rencontre se fait au hasard. Deux frères partagent en moyenne la moitié de leurs allèles, jamais tout.",
  698484031: "Une seule cellule-œuf se sépare en deux : même ADN, donc même sexe. Les faux jumeaux viennent de deux ovules fécondés par deux spermatozoïdes : ils se ressemblent comme de simples frères et sœurs.",
  458698288: "La fécondation est la rencontre des deux gamètes. Leurs noyaux fusionnent et forment la première cellule du futur individu, avec 46 chromosomes.",
  1200589156: "Un gamète contient la moitié des chromosomes. Chez l'humain : l'ovule et le spermatozoïde. Attention à l'accent grave et au genre : un gamète.",
  3448618633: "La méiose fabrique les gamètes, qui se rencontrent (fécondation), ce qui forme une cellule-œuf. Elle se divise ensuite par mitoses pour donner l'embryon.",
  458431194: "On ne peut partager équitablement que ce qui a été copié. La cellule double d'abord son ADN, puis sépare les deux copies : chaque cellule-fille reçoit exactement la même information.",
  1610177945: "La mitose est une photocopie : 46 chromosomes au départ, 46 dans chaque cellule-fille. La méiose divise par deux : 46 au départ, 23 dans chaque gamète.",
  1869911641: "La cellule copie tout son ADN avant de se diviser. La quantité est donc multipliée par deux, puis elle revient à la valeur de départ après la division. Le nombre de chromosomes, lui, reste de 46.",
  289311067: "Les deux chromatides sont des copies identiques de la même molécule d'ADN. Un chromosome à deux chromatides compte toujours pour un seul chromosome.",
  83168412: "Le nombre de cellules double à chaque division : 2, 4, 8, 16, 32. Compte les flèches, pas les nombres : il y a 5 étapes. Le piège est de diviser 32 par 2.",
  2355586972: "46 ÷ 2 = 23. À la méiose, les deux chromosomes d'une même paire se séparent et chaque gamète n'en reçoit qu'un.",
  1518526609: "23 paires feraient 46 chromosomes. Dans un gamète, les chromosomes sont seuls, il n'y a plus de paires. On dit donc 23 chromosomes, sans le mot paire.",
  1479259393: "Une femme a deux chromosomes X. Quand la paire se sépare, chaque ovule reçoit forcément un X. Seuls les hommes, XY, peuvent transmettre un Y.",
  1080915742: "Pour la première paire, 2 choix (A ou a). Pour la seconde, 2 choix (B ou b). On multiplie : 2 × 2 = 4 combinaisons. Un gamète reçoit un seul allèle de chaque gène.",
  4222375946: "Chaque paire ajoute un choix entre deux : 2 × 2 × 2 = 2³ = 8. Le piège est 3 × 2 = 6. Avec 23 paires, on obtient 2²³, plus de 8 millions de gamètes.",
  2375559084: "La mère donne toujours X. Si le père donne X, l'enfant est XX ; s'il donne Y, l'enfant est XY. Une chance sur deux à chaque naissance, quels que soient les enfants précédents.",
  3506456074: "Un capteur mesure une grandeur (température, lumière, présence) et l'envoie sous forme de signal. Il ne décide de rien : c'est le microcontrôleur qui traite l'information.",
  3585504173: "Convertir, c'est changer une énergie de forme. Le moteur reçoit de l'énergie électrique et donne de l'énergie mécanique (un mouvement). Il appartient à la chaîne d'énergie.",
  2328332263: "Alimenter, c'est fournir l'énergie au départ de la chaîne : pile, batterie, prise de courant, panneau solaire. Sans cette fonction, rien ne marche.",
  2246364592: "C'est le cerveau du système : il reçoit les informations des capteurs, applique le programme et envoie les ordres. Exemples : une carte micro:bit ou Arduino.",
  3834721134: "Transmettre, c'est porter le mouvement jusqu'à l'endroit utile : engrenages, courroie, chaîne de vélo. L'énergie reste mécanique, elle ne change pas de forme.",
  660262094: "Il détecte une position et envoie une information (« le portail est ouvert »). Il ne fournit ni ne convertit d'énergie pour agir : il est donc dans la chaîne d'information.",
  3948221332: "La chaîne d'information est comme un chef d'orchestre : elle observe, décide, puis donne l'ordre. La chaîne d'énergie exécute l'action. L'ordre arrive en général à la fonction distribuer.",
  2095295217: "Le relais agit comme un robinet ou un interrupteur commandé : selon l'ordre reçu, il laisse passer l'énergie ou il l'arrête. Il ne la fabrique pas et ne la transforme pas.",
  2556066336: "Acquérir (capteur), traiter (microcontrôleur), communiquer (voyant, écran, signal vers le relais). Comme toi : tu vois, tu réfléchis, tu parles.",
  2126125313: "L'énergie arrive (alimenter), on l'envoie ou on la coupe (distribuer), on la change de forme (convertir), on l'amène là où elle agit (transmettre). Exemple d'un portail : secteur, relais, moteur, engrenages.",
  333825051: "La résistance chauffante convertit l'énergie électrique en énergie thermique. Le minuteur règle la durée et l'interrupteur ouvre ou ferme le circuit : ils ne chauffent pas.",
  1228873908: "Un schéma sert à comprendre comment ça marche. On garde les éléments utiles, avec des formes simples, des flèches et une légende. Trop de détails cacheraient l'essentiel.",
  3099635568: "Deux conversions dans le même appareil : le moteur transforme l'énergie électrique en mouvement (l'hélice pousse l'air) et la résistance la transforme en chaleur. Le moteur seul soufflerait de l'air froid.",
  3047211925: "Il détecte la température de la vapeur et ouvre le circuit : c'est une sécurité et une économie d'énergie. Capteur dit ce qu'il fait (mesurer), thermostat est le nom de l'objet qui coupe à une température donnée.",
  1919300699: "Suis le courant : il vient de la prise, passe si le levier ferme le circuit, traverse la résistance, qui chauffe. La chaleur est le résultat final, donc elle vient en dernier.",
  3880157515: "L'alternateur reçoit un mouvement de rotation (énergie mécanique) et donne de l'électricité, grâce à des aimants qui tournent près de bobines de cuivre. Le moteur fait exactement l'inverse.",
  4260702465: "Renouvelable veut dire que la nature la reconstitue au moins aussi vite qu'on l'utilise. Le charbon, le gaz et l'uranium sont extraits du sol : leurs réserves s'épuisent.",
  1318099943: "La France produit environ les deux tiers de son électricité avec le nucléaire. L'hydraulique vient ensuite. Attention : le nucléaire émet très peu de CO₂, mais il n'est pas renouvelable.",
  2648950979: "Le panneau photovoltaïque transforme directement la lumière en électricité, sans rien faire tourner. Les trois autres font tourner une turbine ou des pales reliées à un alternateur.",
  1670826551: "Intermittent veut dire qui s'arrête et reprend : pas de vent, pas d'électricité. Le solaire l'est aussi. Renouvelable et intermittent sont deux idées différentes : un barrage est renouvelable mais pilotable.",
  2201581461: "La fission de l'uranium dégage de la chaleur, qui produit de la vapeur, qui fait tourner la turbine puis l'alternateur. Seule la source de chaleur change par rapport au charbon.",
  2951820683: "Charbon, pétrole et gaz contiennent du carbone. En brûlant, ce carbone s'associe au dioxygène de l'air et forme du CO₂, un gaz à effet de serre.",
  3719005243: "Pilotable veut dire qu'on augmente ou qu'on baisse la production quand on veut, comme un robinet. C'est utile le soir, quand tout le monde rentre et allume ses appareils.",
  1630603291: "Les noyaux d'uranium se cassent (fission) et libèrent beaucoup de chaleur. On ne le brûle pas : il n'y a pas de combustion, donc pas de CO₂ émis par la réaction.",
  2335034234: "Suis l'énergie : de position (eau en hauteur), cinétique (chute), mécanique (turbine), électrique (alternateur). La turbine vient toujours avant l'alternateur, car elle l'entraîne.",
  4043398916: "Le charbon stocke de l'énergie chimique. Il brûle (thermique), chauffe l'eau en vapeur (pression), qui fait tourner la turbine (mécanique), puis l'alternateur (électrique).",
  1478884246: "La turbine tourne, mais ne produit pas d'électricité toute seule : elle fournit le mouvement. C'est l'alternateur, placé sur le même axe, qui le convertit en électricité.",
  747474072: "On consomme en quelques siècles ce que la nature a mis environ 300 millions d'années à former. Une énergie est renouvelable si elle se reconstitue à l'échelle d'une vie humaine.",
  4279172449: "Il y a deux circuits d'eau. Le premier, fermé, devient vapeur et fait tourner la turbine. Le second vient de la rivière et refroidit cette vapeur, sans se mélanger, pour qu'elle redevienne liquide.",
  114678802: "La turbine est une roue à pales. La vapeur sous pression la pousse et la fait tourner. Elle transforme donc l'énergie de pression en énergie mécanique.",
};

function cleDetail(q) { return hashStr(q.q + "|" + (q.options || q.items || []).join("|")) >>> 0; }
function detailQuestion(q) { return q.detail || DETAILS[cleDetail(q)] || null; }

// Questions de la banque, pour les chapitres présents dans le carnet de l'élève
function questionsBanque(revs) {
  const fiches = Object.fromEntries(revs.filter(r => r.type === "chapitre").map(r => [r.chapitre, r]));
  return Object.entries(BANQUE).flatMap(([chapitre, qs]) => {
    const r = fiches[chapitre];
    return r ? qs.map((q, i) => ({ q, cle: "banque-" + chapitre + "#" + i, origine: "banque", matiere: matiereDe(r), chapitre, comp: r.competence, titre: r.titre })) : [];
  });
}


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
