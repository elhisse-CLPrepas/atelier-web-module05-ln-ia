# Replay S19 et affiches S19/S20 — recette locale

Date : 30 novembre 2026. Projet : `app-module-05`, branche `main`. Destination : dépôt `elhisse-CLPrepas/atelier-web-module05-ln-ia`. Après les essais locaux, publication autorisée puis exécutée : voir la [preuve de déploiement](../preuve-deploiement-pages-S20.md).

## Production

- Carte replay en tête d’accueil, avec lien Drive repris à l’identique du message `message-annonce-replay-S19-preparation-S20.md`. L’affiche S19 sert de visuel éditorial local ; ce n’est pas une miniature extraite de la vidéo.
- Effet de relief 3D, badge éclair et animation d’entrée de 1,8 seconde jouée une fois. Désactivation avec `prefers-reduced-motion`.
- Affiches S19 (JSON et PWA) et S20 (V1, correction, V2 et relais Module 06) conservées intégralement et accessibles en grand. Le cadre d’automne est explicité à côté des références historiques illustrées.
- Replay également disponible dans les ressources. Métadonnées OG du site mises à jour ; image de partage existante conservée. Les métadonnées du fichier Drive dépendent de Drive.
- Correctifs : `aria-expanded` du menu remis à `false` après navigation ; navigation de clôture S20 visible sur petit écran.

## Essais et preuves

Commande de build : `node tools/build.mjs`. Serveur de `dist` : `http://127.0.0.1:8091/`.

Le script `tools/check-links-ui.mjs` utilise un Chromium de test isolé via Playwright ; il n’emploie ni le profil ni les données personnelles du navigateur. Il vérifie les destinations HTTP des liens locaux d’accueil et de S20, les ancres d’accueil, l’ouverture du replay, la copie des prompts, le filtre S19, la persistance puis la remise à zéro de progression, le menu mobile, le débordement à 390 px, la réduction des animations, la navigation S20 et le chargement du laboratoire. Résultats exacts : [resultats.json](resultats.json). Captures : [ordinateur](desktop.png), [mobile](mobile.png).

Les premiers essais ont détecté la navigation S20 masquée sur mobile : correction ciblée puis nouvel essai. Un premier relevé trop précoce de l’onglet replay a été corrigé dans le test ; le contrôle final distingue la requête vers la bonne URL de la lecture distante.

## Limites et reprise

La lecture du replay et ses droits Drive sont NON TESTÉS : vérifier avec le compte du lecteur. Aucun succès hors connexion, installation PWA ou validation pédagogique n’est déduit de ces essais. La recette publique a été exécutée séparément : [résultats publics](public/resultats.json), [contrôles HTTP](controle-public.json).

Pour rejouer : démarrer le serveur, puis `node tools/check-links-ui.mjs CHEMIN/playwright-core/index.mjs`. Le module Playwright doit déjà être installé. Les preuves des essais lecteurs restent à recueillir. Avant toute publication ultérieure, relire les différences puis suivre `DEPLOIEMENT.md`.
