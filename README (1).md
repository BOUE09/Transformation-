# Torrents d'Amour, Tribu Siméon et Gad

Application de la Tribu Siméon et Gad (Vases d'Honneur, Assemblée Abondance de Grâces) :
visites, missions d'appel, intercession, entraide (Solidarité), actions, équipes et administration.

Application web installable sur Android et iPhone (PWA), hébergée gratuitement par GitHub Pages,
avec les données partagées dans Firebase Firestore.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `index.html` | L'application complète |
| `manifest.webmanifest` | Nom, icône et ouverture en plein écran sur le téléphone |
| `sw.js` | Démarrage rapide et installation (ne garde jamais les données de la base) |
| `icons/` | Icônes SG SIMGAD pour Android et iPhone |
| `.nojekyll` | Indique à GitHub Pages de publier les fichiers tels quels |
| `firestore.rules` | Règles de la base Firestore, à coller dans la console Firebase |

## Mise en service

1. **Firebase** : créer un projet sur console.firebase.google.com, puis une base Firestore
   (région européenne, par exemple `europe-west9`). Coller le contenu de `firestore.rules`
   dans l'onglet Règles et publier.
2. **Configuration** : dans `index.html`, remplacer la ligne `window.FIREBASE_CONFIG = null;`
   par la configuration du projet (Paramètres du projet > Vos applications > Web).
3. **GitHub Pages** : Settings > Pages > Source : *Deploy from a branch*, branche `main`,
   dossier `/ (root)`. L'adresse est `https://<utilisateur>.github.io/<dépôt>/`.
4. **Installation** : ouvrir l'adresse dans Chrome (Android) ou Safari (iPhone), puis
   « Installer l'application » ou Partager > « Sur l'écran d'accueil ».

## Mettre à jour l'application

Remplacer `index.html` dans le dépôt. Pour que les téléphones prennent la nouvelle version
plus vite, changer aussi la valeur `VERSION` en haut de `sw.js`.

## Sécurité

Les règles actuelles laissent la base ouverte en lecture et en écriture : réservé à un groupe
de confiance. Les mots de passe sont stockés sous forme d'empreinte et les sujets de prière
sont chiffrés. Une sécurisation avec Firebase Authentication est prévue.
