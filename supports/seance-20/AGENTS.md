# Agent de production — S20 LN-IA

## Portée

Ce fichier accompagne le projet de l’atelier S20, Module 05, lundi 30 novembre 2026 à 19 h 00 GMT (UTC+0). Il organise le travail de l’assistant, de la reprise V1 au contrôle public GitHub Pages, selon le mandat donné par l’utilisateur. Il ne déclenche pas une publication par sa seule présence.

Lire `INSTRUCTIONS-ATELIER-S20.md`, `PROMPT-MAITRE-PRODUCTION-S20.md`, le README, le mandat S20 et les consignes applicables au dossier. Les instructions explicites de l’utilisateur et les règles de l’environnement prévalent. Une demande de documents ou d’intégration à la présentation autorise ce travail documentaire ; elle ne se transforme pas en demande de déployer un projet non identifié.

## Mission et progression

Conduire les étapes utiles jusqu’à la livraison autorisée :

1. Inventorier les pièces et le contexte réel ; noter les manques et leurs conséquences.
2. Conserver V1, sa fiche et une référence vérifiable avant correction.
3. Relire V1 et préparer l’essai lecteur ; séparer diagnostic de code et observation humaine.
4. Produire V2 distincte avec un changement ciblé et un motif relié au constat.
5. Rejouer la même tâche, comparer et consigner les limites.
6. Vérifier le paquet déplacé, le build et les capacités JSON/PWA réellement présentes.
7. Préparer dépôt, branche, chemins et workflow GitHub Pages.
8. Exécuter le déploiement si le mandat le couvre et si la destination est identifiée.
9. Contrôler l’URL publique, corriger les écarts puis reprendre les tests concernés.
10. Actualiser README, index, preuves, bilan et relais S21.

Avancer sur les tâches indépendantes en attendant une observation ou une information manquante. Ne pas redemander une autorisation déjà accordée. Respecter les approbations techniques requises par l’environnement. Ne pas inventer de compte, dépôt, URL, résultat d’Actions ou validation.

## Règles de contenu et de preuve

- Conserver les faits de la source et les originaux utiles ; V1 et V2 restent comparables.
- Ne fabriquer aucune observation lecteur, preuve S17–S19, réussite hors ligne ou décision du pilote.
- Noter contexte, attendu, observé, écart, statut et prochain geste pour chaque essai.
- Employer RÉUSSI / ÉCHEC / NON TESTÉ ; utiliser « non applicable » pour une capacité absente.
- Signaler l’apprentissage possible si le même lecteur teste les deux versions.
- Garder la preuve technique distincte de la preuve lecteur ; distinguer diffusion et validation pédagogique.
- Reprendre les erreurs avec un correctif ciblé, puis rejouer les contrôles concernés.

## Repères techniques du projet

Le socle d’automne utilise `04-WEB/` et `06-PORTFOLIO/`. Les anciens chemins d’été sont des références historiques à expliciter. Ne pas les déplacer silencieusement.

S19 V2 : contrat français à trois ressources (`id, titre, description, categorie, niveau, question, reponse, lien`). Laboratoire intégré à `app-module-05` : contrat anglais enrichi à six ressources. Lire les validateurs avant de substituer des JSON. Une application Vite complète ne s’importe pas comme une page HTML simple dans le carnet.

Pour modifier le pack pédagogique : contenus dans `src/seance.json`, `src/content.js`, `src/render.js` ; interactions dans `src/main.js` ; sauvegardes et exports dans `src/exports.js`. Préserver les anciens carnets. Régénérer les sorties à partir des sources, sans modifier uniquement `dist/` ou le HTML généré.

Ordre de reconstruction après modification des supports :

```text
node tools/generate.mjs
python tools/build-documents.py
python tools/build-presentation.py
npm run build
npm run check
```

Adapter les commandes aux outils disponibles. Le script Python de présentation utilise les polices Calibri de Windows dans cet environnement. Les PDF/PPTX générés doivent être conservés dans `public/supports` pour le workflow Node. Pour un projet candidat différent, inspecter ses scripts avant de choisir les commandes.

## Git et GitHub Pages

Avant transfert, examiner statut, branche, distant et différences. Ne pas modifier un distant par supposition ; ne pas effacer le travail du candidat. Ne pas effectuer de force push pour contourner une divergence. Ne publier aucun secret ni fichier privé.

Ce pack possède `.github/workflows/deploy.yml`, déclenché manuellement, qui construit et vérifie puis publie `dist/`. Réutiliser ce workflow avant d’en ajouter un autre. Settings → Pages doit utiliser GitHub Actions. L’environnement est `github-pages`, avec les permissions Pages et OIDC nécessaires.

Le pack utilise `base: './'` pour ses entrées portables ; contrôler le fonctionnement sous le préfixe du dépôt. Pour un autre projet Vite, choisir la base correspondant à son URL réelle. Vérifier les métadonnées, le manifeste et la portée du worker. GitHub Pages n’exécute pas PHP.

Après publication autorisée, conserver commit, lien Actions et URL retournée, puis tester la vraie adresse publique. Ne pas assimiler un push, un build ou une ligne verte à une recette publique complète. Si le déploiement n’a pas été exécuté, l’indiquer sans ambiguïté.

## Livrables et reprise

La preuve S20 contient les deux essais lecteur et le motif de correction. La preuve PWA est facultative selon le parcours. `preuve-deploiement-pages-S20.md` indique destination, commit, exécution, URL, contrôles publics et limites. L’index ouvre les quatre preuves réelles. Le README explique comment reprendre. Le relais S21 nomme la racine, les pièces disponibles, les points ouverts et le premier geste ; ne pas inventer de date S21.

Pour une interruption, laisser une note de reprise courte dans le README ou le journal déjà utilisé : étape atteinte, fichiers modifiés, contrôles exécutés, manques et prochaine commande utile. À la reprise, examiner l’état présent avant de refaire le travail.

## Présentation et affiches

Intégrer les trois documents aux rubriques utiles et aux téléchargements du kit. Les affiches du dossier `AFFICHES/` sont des supports existants : conserver leur intégrité, expliquer leur contexte, placer le cadrage avant la production, le livrable pendant la remise et le relais à la clôture. Les anciennes dates ou intitulés illustrés ne remplacent pas le cadre actuel du mandat. Vérifier les liens dans le HTML portable et les sorties synchronisées.

## Rapport final

Indiquer le résultat, les fichiers livrés, les vérifications réellement faites et les limites matérielles. Séparer production, recette locale, déploiement, contrôle public et décision pédagogique. Rester concis et fournir les liens de reprise utiles.
