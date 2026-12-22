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
try{S.studentId=localStorage.getItem("cr.student");S.matiere=localStorage.getItem("cr.matiere");S.revMode=localStorage.getItem("cr.revmode");const nv=JSON.parse(localStorage.getItem("cr.nav")||"null");if(Array.isArray(nv)&&["dash","copies","reviser","programme","parent","dictee","cours","planning","prepa","culture","numerique"].includes(nv[0])){S.view=nv[0];S.param=nv[1]??null;}}catch(e){}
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
const TABS=[["dash","Accueil"],["copies","Copies"],["reviser","Réviser"],["planning","Planning"],["prepa","Prépa"],["culture","Culture"],["numerique","Numérique"],["dictee","Dictées"],["cours","Mes cours"],["programme","Programme"]];
const ICONS={numerique:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>',culture:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',prepa:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M7 10.5v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/>',planning:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',dictee:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',cours:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',parent:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',dash:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',copies:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',ajout:'<path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2"/><circle cx="12" cy="12" r="3.5"/>',reviser:'<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h7M8 11h5"/>',programme:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'};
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
  const map={dash:viewDash,copies:viewCopies,copie:viewCopie,ajout:viewAjout,reviser:viewReviser,programme:viewProgramme,dictee:viewDictee,cours:viewCours,planning:viewPlanning,prepa:viewPrepa,culture:viewCulture,numerique:viewNumerique};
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
  const rm=["perso","brevet","interro"].includes(S.revMode)?S.revMode:"prog";const modes=h("div",{class:"seg"},[["prog","Programme de 3e"],["interro","Interro adaptée"],["brevet","Sujets du brevet"],["perso","Mes points faibles"]].map(([k,l])=>h("button",{type:"button","aria-pressed":String(rm===k),onclick:()=>{S.revMode=k;try{localStorage.setItem("cr.revmode",k)}catch(_){}go("reviser");}},l)));
  if(rm==="interro")return viewInterro(s,modes);if(rm==="brevet")return viewAnnales(s,modes);if(prog)return viewProgrammeComplet(s,modes);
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
  if(f){if((f.contenu?.enClasse||[]).length)panel.append(carteEnClasse(f));if((f.contenu?.videos||[]).length||S.role==="parent")panel.append(carteVideos(f));const co=carteOfficiel(f);if(co)panel.append(co);panel.append(h("div",{class:"card"},renderChapitre(f.contenu)));if((f.contenu?.questions||[]).length)panel.append(h("div",{class:"card"},h("h3",null,"Test du chapitre"),renderQuiz(f)));}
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
  function fb(q,ok,extra){return h("p",{class:"fb "+(ok?"ok":"ko")},h("b",null,ok?"Juste. ":"Pas tout à fait. "),extra?extra+" ":null,rt(q.explication||""));}
  function build(){root.replaceChildren(...qs.map((q,i)=>{const a=ans[i];const box=h("div",{class:"q"});const lab={qcm:"Choix multiple",vf:"Vrai ou faux",trou:"Complète",ordre:"Remets dans l'ordre"}[q.type];
    box.append(h("span",{class:"qtype"},`${i+1} / ${qs.length} · ${lab}`),h("b",null,rt(q.q)));
    if(q.type==="qcm"||q.type==="vf"){const opts=q.type==="vf"?["Vrai","Faux"]:q.options.map(String);const good=q.type==="vf"?([true,"true","vrai","Vrai"].includes(q.answer)?0:1):Number(q.answer);
      const o=h("div",{class:"opts"});opts.forEach((t,j)=>{const b=h("button",{type:"button",id:`${r.id}_${i}_${j}`},t);if(a){b.disabled=true;if(j===good)b.classList.add("right");else if(j===a.v)b.classList.add("wrong");}else b.addEventListener("click",()=>answer(i,j,j===good));o.append(b);});box.append(o);
      if(a)box.append(fb(q,a.ok,a.ok?null:`Réponse : ${opts[good]}.`));}
    else if(q.type==="trou"){const acc=(Array.isArray(q.answer)?q.answer:[q.answer]).map(String);const inp=h("input",{type:"text",id:`${r.id}_${i}_t`,autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":"Ta réponse"});const ok1=()=>{const v=inp.value.trim();if(v)answer(i,v,acc.some(x=>normTxt(x)===normTxt(v)));};inp.addEventListener("keydown",e=>{if(e.key==="Enter")ok1();});
      if(a){inp.value=a.v;inp.disabled=true;}box.append(h("div",{class:"trou"},inp,a?null:h("button",{class:"btn primary",type:"button",onclick:ok1},"Valider")));if(a)box.append(fb(q,a.ok,a.ok?null:`Réponse attendue : ${acc[0]}.`));}
    else{const items=q.items.map(String);const mix=items.map((t,k)=>[hashStr(t+i),k]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);const pick=a?[...a.v]:[];const seq=h("div",{class:"seq"}),pool=h("div",{class:"ord"});
      const paint=()=>{seq.replaceChildren(...pick.map((k,n)=>h("span",null,`${n+1}. `,items[k])));pool.replaceChildren(...mix.map(k=>{const b=h("button",{type:"button",disabled:!!(a||pick.includes(k))},items[k]);if(!a)b.addEventListener("click",()=>{pick.push(k);if(pick.length===items.length)answer(i,pick,pick.every((x,n)=>x===n));else paint();});return b;}));};paint();
      box.append(h("p",{class:"muted",style:"font-size:.88rem"},"Touche les étiquettes dans le bon ordre."),pool,seq);if(!a)box.append(h("button",{class:"link",type:"button",onclick:()=>{pick.length=0;paint();}},"Effacer"));else box.append(fb(q,a.ok,a.ok?null:"Bon ordre : "+items.join(" → ")+"."));}
    return box;}));}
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
  pp: { label: "Participe passé", tip: "Avec être : accord avec le sujet. Avec avoir : accord seulement si le COD est placé avant. Remplace par « mordre / mordu » pour choisir -er ou -é.", fiche: "F4" },
  homo: { label: "Homophones (a/à, ces/ses, on/ont…)", tip: "Remplace le mot par un autre pour tester : a → avait, son → leur, on → il, ces → ce, ou → ou bien.", fiche: "F4" },
  conj: { label: "Conjugaison (é/er/ait, terminaisons)", tip: "Identifie le temps et la personne, puis vérifie la terminaison : -ais/-ait/-aient à l'imparfait, -ai au passé simple avec je.", fiche: "F3" },
  usage: { label: "Orthographe des mots", tip: "Ce sont des mots à mémoriser. Cherche un mot de la même famille (dent → dentiste, temps → temporel) et relis la liste de tes mots pièges.", fiche: "F5" },
  accents: { label: "Accents", tip: "Prononce le mot lentement : é fermé, è ouvert. L'accent circonflexe remplace souvent un s ancien (forêt → forestier).", fiche: "F5" },
  ponct: { label: "Ponctuation et majuscules", tip: "Écoute bien les signes dictés. Majuscule après un point et aux noms propres.", fiche: "F15" },
  oubli: { label: "Mots oubliés ou en trop", tip: "Relis ta dictée en suivant le texte avec ton doigt pendant la relecture : chaque mot entendu doit être écrit une fois.", fiche: "F15" }
};
const NIVEAUX = ["", "Découverte", "Facile", "Brevet", "Brevet +", "Expert"];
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
function voixFr() {
  if (VOIX) return VOIX;
  const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  VOIX = vs.find(v => v.lang === "fr-FR" && /google/i.test(v.name)) || vs.find(v => v.lang === "fr-FR") || vs.find(v => /^fr/i.test(v.lang)) || null;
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
function groupes(texte) {
  // Découpe en groupes de souffle : à chaque ponctuation, ou tous les 7 mots environ
  const out = []; let cur = [];
  const parts = normDict(texte).replace(/\s+/g, " ").trim().split(" ");
  parts.forEach(w => {
    cur.push(w);
    const nbMots = cur.length, fin = /[.,;:!?]$/.test(w);
    if (fin || nbMots >= 7) { out.push(cur.join(" ")); cur = []; }
  });
  if (cur.length) out.push(cur.join(" "));
  // Évite les groupes d'un seul petit mot
  return out.reduce((a, g) => { if (a.length && g.split(" ").length === 1 && !/[.!?]$/.test(a[a.length - 1])) a[a.length - 1] += " " + g; else a.push(g); return a; }, []);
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
      h("li", null, "Lance la dictée : chaque groupe de mots est lu deux fois, avec la ponctuation. Tu peux faire répéter."),
      h("li", null, "Écoute la relecture finale et corrige ta copie."),
      h("li", null, "Touche « Corriger » : note sur 10 comme au brevet (−0,5 par faute, −0,25 pour la ponctuation), fautes expliquées, et la prochaine dictée s'adapte à tes erreurs.")),
      h("p", { class: "muted", style: "font-size:.88rem" }, "Astuce : désactive la correction automatique du clavier de la tablette (Paramètres → Clavier), sinon elle corrige à ta place."))];
}
function listeDictees(prof) {
  const best = {}; prof.historique.forEach(x => { best[x.id] = Math.max(best[x.id] ?? -1, x.note); });
  return h("div", { class: "grid g2" }, mesDictees().map(d => h("button", { class: "card row-btn", type: "button", style: "text-align:left;display:flex;flex-direction:column;gap:6px", onclick: () => go("dictee", "d:" + d.id) },
    h("span", { class: "eyebrow" }, `Niveau ${d.niveau} · ${NIVEAUX[d.niveau]}`), h("b", null, d.titre),
    h("span", { class: "muted" }, `${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""}`),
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
  const gs = groupes(d.texte); let idx = 0, enCours = false, vitesse = 0.8;
  const pos = h("span", { class: "num" }, `Groupe 1 / ${gs.length}`);
  const bar = h("div", { class: "dict-fill", style: "width:0%" });
  const majPos = () => { pos.textContent = `Groupe ${Math.min(idx + 1, gs.length)} / ${gs.length}`; bar.style.width = (idx / gs.length * 100) + "%"; };
  async function lireGroupe(i) { await dire(aDicter(gs[i]), vitesse); await pause(900); await dire(aDicter(gs[i]), vitesse); }
  async function lancer() {
    if (enCours) return; enCours = true; btnGo.textContent = "Pause"; ta.focus();
    while (enCours && idx < gs.length) {
      majPos(); await lireGroupe(idx);
      if (!enCours) break;
      await pause(1200 + gs[idx].split(" ").length * 1100);
      if (enCours) idx++;
    }
    enCours = false; btnGo.textContent = idx >= gs.length ? "Dictée terminée" : "Reprendre"; majPos();
  }
  const btnGo = h("button", { class: "btn primary", type: "button", onclick: () => { if (enCours) { enCours = false; stopVoix(); btnGo.textContent = "Reprendre"; } else { if (idx >= gs.length) idx = 0; lancer(); } } }, "Lancer la dictée");
  const ctrl = h("div", { class: "form-row dict-ctrl" },
    h("button", { class: "btn", type: "button", onclick: () => { stopVoix(); enCours = false; btnGo.textContent = "Reprendre"; dire(d.texte.replace(/\s+/g, " "), 0.95); } }, "1. Écouter le texte en entier"),
    btnGo,
    h("button", { class: "btn small", type: "button", onclick: () => { stopVoix(); enCours = false; btnGo.textContent = "Reprendre"; idx = Math.max(0, idx - 1); majPos(); lireGroupe(idx); } }, "⏮ Groupe précédent"),
    h("button", { class: "btn small", type: "button", onclick: () => { stopVoix(); enCours = false; btnGo.textContent = "Reprendre"; lireGroupe(Math.min(idx, gs.length - 1)); } }, "↺ Répéter"),
    h("button", { class: "btn small", type: "button", onclick: () => { stopVoix(); enCours = false; btnGo.textContent = "Reprendre"; idx = Math.min(gs.length - 1, idx + 1); majPos(); lireGroupe(idx); } }, "Groupe suivant ⏭"),
    h("button", { class: "btn", type: "button", onclick: () => { stopVoix(); enCours = false; btnGo.textContent = "Reprendre"; dire(gs.map(aDicter).join(", "), 0.9); } }, "3. Relecture finale"),
    h("select", { "aria-label": "Vitesse", onchange: e => { vitesse = Number(e.target.value); } }, [["0.7", "Lent"], ["0.8", "Normal"], ["0.95", "Rapide"]].map(([v, l]) => h("option", { value: v, selected: v === "0.8" }, l))));
  const resBox = h("div");
  const btnCorr = h("button", { class: "btn primary big", type: "button", onclick: async () => {
    if (tokens(ta.value).filter(t => !estPonct(t)).length < Math.min(15, gs.length)) { resBox.replaceChildren(h("p", { class: "notice err" }, "Écris d'abord toute la dictée avant de la corriger.")); return; }
    stopVoix(); enCours = false; btnCorr.disabled = true;
    const res = corrigerDictee(d, ta.value);
    const niv = await enregistrerDictee(d, res, ta.value);
    resBox.replaceChildren(resultatDictee(d, res, niv)); resBox.scrollIntoView({ behavior: "smooth", block: "start" });
  } }, "Corriger ma dictée");
  return h("div", { style: "display:flex;flex-direction:column;gap:14px" },
    h("div", { class: "card" }, h("div", { class: "head" }, h("div", null, h("span", { class: "eyebrow" }, `Niveau ${d.niveau} · ${NIVEAUX[d.niveau]}`), h("h3", null, d.titre),
      h("p", { class: "muted" }, `D'après ${d.auteur}, ${d.oeuvre}${d.annee ? " (" + d.annee + ")" : ""}`)),
      h("button", { class: "link", type: "button", onclick: () => go("dictee", "toutes") }, "← Toutes les dictées")),
      d.contexte ? h("p", { class: "muted" }, d.contexte) : null, (d.motsDonnes || []).length ? h("p", null, h("b", null, "Mots donnés au tableau : "), d.motsDonnes.join(", ")) : null,
      h("div", { class: "dict-prog" }, h("div", { class: "dict-track" }, bar), pos), ctrl, ta, etat, h("div", null, btnCorr)),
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
    (r.contenu?.enClasse || []).forEach((b, bi) => (b.questions || []).forEach((q, i) => out.push({ ...base, q, cle: r.id + "_classe" + bi + "#" + i, origine: "classe", dateCours: b.date || null })));
  }
  // chapitres dont un cours photographié est en attente (pas encore de questions) : on renforce leur fiche
  const recents = new Set(cours.filter(c => c.chapitre && (Date.now() - new Date(c.createdAt)) < 21 * 864e5).map(c => c.chapitre));
  out.forEach(x => { if (x.chapitre && recents.has(x.chapitre)) x.coursRecent = true; });
  return out.filter(x => x.q && x.q.q);
}
function choisirQuestions({ matiere = null, chapitre = null, n = 10 } = {}) {
  const H = historiqueQuestions(), niv = niveauxCompetences(), faibles = chapitresFaibles(), ctl = controlesAVenir(10);
  const demain = matieresDuJour(plusJ(aujourdhui(), 1));
  let pool = banqueQuestions();
  if (matiere) pool = pool.filter(x => x.matiere === matiere);
  if (chapitre) { const p2 = pool.filter(x => x.chapitre === chapitre); if (p2.length >= Math.min(n, 4)) pool = p2; }
  const cand = pool.map(x => {
    const h = H[x.cle]; let w = 1; const why = [];
    if (x.origine === "classe") { w += 2.5; why.push("classe"); if (x.dateCours && (Date.now() - new Date(x.dateCours)) < 21 * 864e5) w += 1.5; }
    if (x.coursRecent) { w += 1.2; why.push("classe"); }
    if (x.origine === "perso") { w += 1.5; why.push("copie"); }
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
  const corps = h("div", { class: "card" });
  if (!def) {
    const qs = choisirQuestions(cfg);
    if (!qs.length) { corps.append(h("p", { class: "muted" }, "Pas encore de questions pour ce choix. Les fiches et les cours vus en classe en ajouteront.")); return [head, reglages, corps]; }
    def = { sources: qs.map(x => x.cle), why: qs.map(x => x.why[0] || ""), matiere: cfg.matiere, chapitre: cfg.chapitre, comp: plusFrequent(qs.map(x => x.comp)), createdAt: new Date().toISOString() };
    // on garde les 40 dernières interros
    majPlanningSilencieux(pl => { pl.interros[key] = def; const ks = Object.keys(pl.interros).sort(); while (ks.length > 40) delete pl.interros[ks.shift()]; });
  }
  const banque = Object.fromEntries(banqueQuestions().map(x => [x.cle, x]));
  const qs = def.sources.map(k => banque[k]).filter(Boolean);
  const comptes = def.why.reduce((o, w) => (w && (o[w] = (o[w] || 0) + 1), o), {});
  const libel = { classe: "vu en classe", erreur: "déjà raté", faible: "point faible", controle: "pour le contrôle", copie: "erreur de copie" };
  corps.append(h("div", { class: "head" }, h("h3", null, (cfg.matiere || "Toutes matières") + (cfg.chapitre ? " · " + cfg.chapitre.split(":")[1] : "") + ` · ${qs.length} questions`),
    h("button", { class: "btn small", type: "button", onclick: () => majPlanning(pl => { delete pl.interros[key]; }) }, "Autres questions")),
    Object.keys(comptes).length ? h("div", { class: "pourquoi" }, Object.entries(comptes).map(([w, n]) => h("span", { class: "chip c2" }, `${n} ${libel[w] || w}`))) : null,
    h("div", { class: "muted", style: "font-size:.85rem" }, qs.map((x, i) => (i ? " · " : "") + (i + 1) + ". " + (ABREV[x.matiere] || x.matiere) + (x.chapitre ? " " + x.chapitre.split(":")[1] : "")).join("")),
    renderQuiz({ id: "adapt-" + key, competence: def.comp, contenu: { questions: qs.map(x => x.q) } }));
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
  return cartes.sort((a, b) => a.date.localeCompare(b.date) || ordreType(a) - ordreType(b));
}
function ordreType(c) { return ["ctl-jour", "ctl-test", "ctl-interro", "ctl-relire", "prep", "interro", "dictee", "faible", "brevet", "prepa", "pix", "pix-interro", "pix-memo", "ia", "photos", "ctl-copie", "perso"].indexOf(c.type); }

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
    h("p", { class: "muted" }, "Construit à partir de ton emploi du temps : chaque soir, tu prépares les cours du lendemain. Les contrôles annoncés ajoutent leurs propres révisions. La Prépa (1 h par semaine) et le programme Pix y sont aussi : leurs cartes se cochent toutes seules quand le travail est fait."), nav);

  const carte = c => {
    const s = st(c.id), retard = s !== "fait" && c.date < today && c.type !== "ctl-jour";
    return h("div", { class: "kcard" + (c.date === today ? " today" : "") + (c.type.startsWith("ctl") ? " ctl" : "") + (s === "fait" ? " done" : "") },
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
  "Français:F1": { a: ["Tu identifies la classe d'un mot (nom, adjectif, pronom, déterminant, adverbe…) et sa fonction dans la phrase.", "Tu reconnais l'attribut du COD (« Je le trouve **courageux** »).", "Tu utilises les termes officiels de grammaire, ceux du brevet."], l: [L("frGrammaire"), L("frAttendus")] },
  "Français:F2": { a: ["Tu analyses une phrase complexe : juxtaposition, coordination, subordination.", "Tu donnes la fonction des propositions subordonnées (relative, complétive, circonstancielle).", "Tu comprends comment fonctionne le pronom relatif (qui, que, dont, où, lequel…).", "Tu utilises la ponctuation pour organiser la phrase."], l: [L("frGrammaire"), L("frAttendus")] },
  "Français:F3": { a: ["Tu formes les temps simples et composés de l'indicatif, le subjonctif présent et passé, l'impératif.", "Tu connais la valeur des temps dans un récit (premier plan / arrière-plan).", "Tu utilises le subjonctif après souhait, ordre, doute et certaines conjonctions (pour que, bien que…).", "Tu construis la voix passive et tu expliques l'effet produit."], l: [L("frGrammaire"), L("frAttendus")] },
  "Français:F4": { a: ["Tu accordes dans les groupes nominaux longs, même avec une relative.", "Tu accordes le participe passé avec avoir quand le COD est placé avant (« les lettres **que** j'ai écrit**es** »).", "Tu accordes l'adjectif et le participe en apposition.", "Tu accordes le verbe dans les cas difficiles (sujet inversé, collectif, « chacun »)."], l: [L("frAttendus"), L("frReperes")] },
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
demarrer();
