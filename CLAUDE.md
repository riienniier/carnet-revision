# Carnet de révision — consignes pour Claude

Ce dépôt (branche `main`, publiée par GitHub Pages) remplace l'ancien projet commercial ScolarIA (Expo + Gemini), abandonné le 16/12/2026 :
l'objectif est désormais une plateforme sur-mesure pour **un seul élève** (Raphaël, 3e) et son parent (David).
L'ancien code reste dans le dépôt privé `ScolarIA-App` (branche `master`).

## Architecture
- Application web installable (PWA) en HTML/CSS/JS sans étape de compilation, publiée par GitHub Pages depuis la racine de la branche `main`.
- Les écrans viennent du prototype `dev/proto.html` (artifact Claude). `dev/build.py` le transforme en `app.js`/`app.css`
  en y ajoutant `dev/src/shim.js` (Supabase à la place des services de l'artifact) et `dev/src/overrides.js`.
  Pour modifier un écran : modifier le prototype ou `dev/src/`, relancer `python3 dev/build.py` (adapter les chemins), vérifier `node --check app.js`.
- Supabase (projet « scolaria app », région Paris) : tables `eleves`, `docs` (documents JSON par collection), `journal_ia` ;
  fonction `prive.peut_voir` pour la sécurité ligne par ligne ; stockage privé `copies/<eleve_id>/…`.
- IA : **aucun appel depuis l'application** (choix du 16/12/2026 : solution gratuite). Les fiches, tests et analyses de copies sont produits par Claude dans le projet claude.ai « suivi scolaire raphael » et insérés dans la table `docs` via le connecteur Supabase. La fonction serveur `ia` (API Claude) reste déployée mais inutilisée faute de clé `ANTHROPIC_API_KEY`.

## Modules ajoutés le 16/12/2026 (soir) — `dev/src/extras.js`
- **Dictées** (onglet « Dictées ») : textes dans `docs` coll `dictees` (titre, auteur, oeuvre, annee, niveau 1-5, notions, texte, pieges[{mot,cat,explication}], motsDonnes, contexte). Lecture par la synthèse vocale du navigateur, saisie sur la tablette, correction mot à mot, erreurs classées (accords, pp, homo, conj, usage, accents, ponct, oubli). Profil dans `progres/<eleve>_dictees` (niveau, historique, mots pièges) ; brouillons dans `progres/<eleve>_dd_<id>`. Note aussi enregistrée dans `resultats` (compétence ECR-DICT).
- **Mes cours** (onglet) : photos du cahier dans le stockage `copies/<eleve>/cours/…`, fiche dans `docs` coll `cours` (matiere, chapitre, titre, remarque, photos, statut a_integrer|integre). Le parent les envoie à Claude (partage Android) ; Claude ajoute `contenu.enClasse[]` (titre, date, resume, points, exemples, attention, questions) à la fiche du chapitre, puis passe le cours en `integre`.
- **Sujets du brevet** (Réviser → « Sujets du brevet ») : `revisions` de type `annale` (contenu : epreuve, duree, points, source, lienSource, consigne, documents[], methode[], questions[], redactions[{sujet, points, criteres[[texte, pts]], modele}]).
- **Vidéos** (dans chaque fiche, `carteVideos`) : `contenu.videos[]` = {titre, url, auteur, source}. YouTube est intégré via youtube-nocookie.com (sans cookies, sans suggestions d'autres chaînes) ; Lumni est tenté en intégration ; les autres sites s'affichent en lien. Le parent peut ajouter (lien ou code « Intégrer ») ou retirer une vidéo. Sources vérifiées : Yvan Monka (maths), Les Bons Profs (sciences, histoire-géo, EMC, français), Lelivrescolaire.fr, Prof de Techno de Léo. Lumni n'est pas accessible depuis l'environnement de Claude.

## Modules ajoutés le 17/12/2026 — `dev/src/planning.js`
- **Interro adaptée** (Réviser → « Interro adaptée ») : aucune IA ; tire au hasard pondéré parmi les questions existantes (fiches, `contenu.enClasse[].questions` des cours photographiés, tests ciblés issus des copies). Poids : cours vus en classe et récents, questions ratées, compétences faibles (copies + tests), chapitres sous 60 %, contrôles annoncés dans les 10 jours. Définition de chaque interro dans `progres/<eleve>_planning.interros`, réponses dans `progres/<eleve>_adapt-<clé>`.
- **Planning** (onglet, kanban À faire aujourd'hui / Cette semaine / En cours / Fait) : cartes générées depuis l'emploi du temps (`EDT_DEFAUT`, semaines A/B, sans noms de professeurs ni salles) et le calendrier zone C ; contrôles annoncés (J-3 relire, J-2 interro ciblée, J-1 test, J+3 photo de la copie) ; tâches libres. État dans `progres/<eleve>_planning` (refLundi/refType, controles, statuts, perso, interros). Emploi du temps modifiable en écrivant `progres/<eleve>_edt` {cours:[{j,d,f,m,sem}]}.

- **Ajouter une copie** (Copies → « + Ajouter une copie », `viewAjout` dans `overrides.js`) : photo, galerie, PDF ou glisser-déposer ; pages dans le stockage `copies/<eleve>/copies/…`, fiche dans `docs` coll `cours` avec `genre:"copie"`, `statut:"a_analyser"`. Le parent l'envoie à Claude (« Copies à analyser » dans l'espace parent) ; après validation de l'analyse par David, Claude insère l'évaluation puis passe la copie en `statut:"integre"`.
- **Traitement automatique** (17/12/2026, demandé par David) : fonction serveur Supabase `a-traiter` (lecture seule, sans JWT, protégée par une clé vérifiée par `public.verifier_cle_claude` ; clé dans `prive.reglages`, lisible seulement côté administrateur) qui liste les cours/copies non intégrés et redirige vers chaque page par un lien signé de 2 minutes. Une tâche planifiée claude.ai « Carnet de Raphaël : analyse du soir » (19 h 41, Paris) les analyse et enregistre les résultats.

- **Accueil « Toutes les matières »** (17/12/2026, `overrides.js` : `viewDashTout`, option `__tout` du menu matière, visible seulement sur l'Accueil, mémorisée dans `cr.tout`) : moyenne générale (moyenne des matières), moyenne par matière (touchable), priorités et erreurs toutes matières, savoir-faire communs (même compétence dans plusieurs matières), dernières copies.

- **Détection automatique de la matière** (17/12/2026, `extras.js` : `selectMatiereAuto`, `matiereEnvoyee`, `aideAuto`) : dans « Ajouter une copie » et « Mes cours », le choix par défaut « 🔍 Détection automatique » enregistre `matiere:"À détecter"`, `matiereAuto:true`. Claude lit la matière sur la page au moment de l'analyse (toujours, même si une matière a été choisie) et corrige la fiche `cours` avant d'analyser.

- **Contenu officiel éduscol** (22/12/2026, `dev/src/officiel.js`, concaténé après planning.js) : `OFFICIEL[chapitre]` = attendus de fin de 3e reformulés + liens vers les documents officiels, affichés dans chaque fiche (`carteOfficiel`) ; `SUJETS_OFFICIELS` + `EPREUVE_2027` (note de service du 11/09/2026) affichés en tête de « Sujets du brevet » (`carteSujetsOfficiels`). Contenus éduscol sous licence Etalab 2.0. À partir de la session 2027, les sujets portent sur le programme de 3e ; technologie et EMC suivent leurs programmes 2024 en 3e depuis la rentrée 2026.

- **Prépa ingénieur** (22/12/2026, onglet « Prépa », `dev/src/prepa.js`) : 1 h par semaine sur le modèle des classes prépas, pour préparer la spécialité SI au lycée puis les concours. Semaines alternées (référence `PREPA_REF` = 28/12/2026, semaine DS) : semaine DS = un devoir surveillé d'1 h avec chrono, corrigé et barème à cocher ; semaine khôlle = méthode (15 min) + défi d'approfondissement à indices (30 min) + khôlle orale de 15 min menée par le parent (question de cours, exercice, relances, grille sur 20, visibles par le parent seulement). Contenus : `docs` coll `revisions`, `type:"prepa"`, `genre` methode|ds|defi|kholle, `matiere:"Prépa"`, id `prepa-<clé>` (m1-m6, ds1-ds2, d1-d8, k1-k4 le 22/12). Suivi et régularité dans `progres/<eleve>_prepa` {semaines, ds, defis, kholles, methodes}.

## Règles
- L'utilisateur, David, n'est pas développeur : expliquer en français simple, faire valider chaque étape.
- Mineur : garder les garde-fous (consigne système, pas de chat libre, quota, journal, mention IA). Données minimales, pas de nom de famille, hébergement UE.
- Depuis le 17/12/2026, à la demande de David : les analyses de copies et les cours sont enregistrés directement dans l'application, sans validation préalable dans la conversation ; David relit dans l'application (onglet Copies) et signale les corrections.
- Charte graphique : voir le document « charte-ui-plateforme-raphael » du projet Claude (style iPad, teinte indigo, toujours en mode clair).
