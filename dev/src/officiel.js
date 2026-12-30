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
