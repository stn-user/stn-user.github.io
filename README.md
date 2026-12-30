# Site vitrine — Ultimate Software

Site statique HTML/CSS/JavaScript, sans compilation ni dépendance npm. Les liens
de pages et les ressources sont relatifs pour fonctionner depuis la racine
`https://stn-user.github.io/`.

## Prévisualisation locale

Depuis ce dossier :

```powershell
python -m http.server 8000
```

Ouvrir ensuite `http://127.0.0.1:8000/`. Arrêter le serveur avec `Ctrl+C`.

## Publication GitHub Pages

Le workflow `.github/workflows/deploy.yml` déploie le contenu du dépôt à chaque
push sur `main`. Dans les paramètres du dépôt GitHub, choisir **Settings →
Pages → Build and deployment → Source: GitHub Actions**.

Avant la publication, vérifier les mentions légales et confirmer l’URL publique
Google Play. Ajouter la vidéo définitive si souhaité.

## Captures Famili-IA

La galerie utilise quatre captures réelles dans `assets/screenshots/` :
`ecran-1.png` (accueil), `ecran-2.png` (inventaire), `ecran-3.png` (recherche)
et `ecran-4.png` (assistant). Pour les remplacer, déposez les nouvelles images
PNG sous ces mêmes noms dans ce dossier ; les pages les afficheront directement.
Le script `npm run screenshots:play-store` du projet voisin `../famili-ia`
génère ces captures brutes (824 × 1830) en plus des visuels marketing Google Play.

## Contact

`contact.html` propose un formulaire sans backend : après validation, il ouvre
un brouillon dans l’application de messagerie du visiteur. Le site ne reçoit
ni n’enregistre les champs saisis.
