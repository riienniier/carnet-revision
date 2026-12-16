# Carnet de révision

Application web installable (tablette Android) pour le suivi scolaire et les révisions du brevet d'un élève de 3e.

- **Scanner** une copie corrigée au téléphone → analyse par compétence, erreurs fréquentes, priorités.
- **Programme de 3e** chapitre par chapitre, toutes matières : rappel de 4e, cours, approfondissement, pont vers la seconde, test de 10 questions.
- **Tests interactifs** (choix multiple, vrai/faux, phrase à compléter, remise en ordre), sauvegardés à chaque réponse.
- **Espace parent** : création du compte élève, journal et coût des appels à l'IA.

## Organisation

| Dossier | Contenu |
|---|---|
| `/` | l'application publiée (GitHub Pages) : `index.html`, `app.js`, `app.css`, `sw.js`, manifeste, icônes |
| `dev/src/` | le code propre à l'application : connexion Supabase, espace parent |
| `dev/proto.html` | le prototype (artifact Claude « Carnet de révision ») dont l'application est construite |
| `dev/build.py` | reconstruit `app.js` / `app.css` / `index.html` à partir du prototype et de `dev/src/` |
| `dev/supabase/` | schéma de la base et fonctions serveur (`ia`, `creer-eleve`) |

## Services
- **Supabase** (région Paris) : comptes, base avec sécurité ligne par ligne, photos des copies (stockage privé).
- **IA** : API Claude d'Anthropic, appelée uniquement par la fonction serveur `ia` avec le secret `ANTHROPIC_API_KEY`. Aucune clé dans l'application.

## Garde-fous (utilisateur mineur)
Consigne système limitée au contenu scolaire adapté à 14 ans, pas de discussion libre avec l'IA, accès réservé à l'élève et à son parent, quota de 40 appels par jour, journal de chaque appel visible par le parent, mention « contenu rédigé par une IA » sur chaque écran.
