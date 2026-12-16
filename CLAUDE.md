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

## Règles
- L'utilisateur, David, n'est pas développeur : expliquer en français simple, faire valider chaque étape.
- Mineur : garder les garde-fous (consigne système, pas de chat libre, quota, journal, mention IA). Données minimales, pas de nom de famille, hébergement UE.
- L'utilisateur relit l'analyse d'une copie avant qu'elle entre dans les statistiques.
- Charte graphique : voir le document « charte-ui-plateforme-raphael » du projet Claude (style iPad, teinte indigo, toujours en mode clair).
