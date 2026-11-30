# Atelier Web LN-IA — publication indépendante

Identité autonome du Module 05, différente du support de présentation S20. Le favicon associe une fenêtre Web, le code et trois versions reliées. L’image de partage relie JSON, DOM, PWA et versionnement.

## GitHub Pages

Destination : https://elhisse-clprepas.github.io/atelier-web-module05-ln-ia/ . Source : dépôt `elhisse-CLPrepas/atelier-web-module05-ln-ia`, branche `main`, Pages → GitHub Actions. Le workflow construit uniquement la liste publique de `deployment.json`. Aucun dossier Challenge personnel n’est exporté.

```powershell
node tools/build.mjs
python -m http.server 8091 --directory dist
```

## cPanel

URL choisie : https://clprepas.com/atelier-WEB-M05-LN-IA/ . Le chemin respecte la casse indiquée. Le dossier physique dans cPanel reste à identifier. Exécuter `node tools/build.mjs --cpanel`. Décompresser **le contenu** de l’archive de livraison dans le dossier affecté au domaine ou sous-domaine ; conserver `index.html` à sa racine. Le paquet ne contient aucun identifiant. Ne pas écraser un autre site : choisir d’abord le dossier cible. L’archive préparée sans URL permet la recette mais les métadonnées canoniques demandent l’URL définitive.

Après transfert : ouvrir l’URL, vérifier JSON, laboratoire, installation, mode hors connexion après première visite et image de partage. GitHub Pages et cPanel possèdent chacun leur stockage et leur cache : aucune synchronisation des réponses personnelles n’est automatique. PHP n’est pas exécuté par GitHub Pages.

## Limites

Le socle et le laboratoire sont précachés. Les supports volumineux (PDF et présentation) sont mis en cache à leur consultation : les ouvrir une fois en ligne avant de compter sur leur accès hors connexion. Une page non consultée affiche le secours hors ligne.

Le cache est isolé par URL de portée et révision du contenu. Les anciens caches historiques d’une autre application ne sont pas supprimés. Les observations de participants restent à recueillir ; la publication technique ne vaut pas validation pédagogique.
