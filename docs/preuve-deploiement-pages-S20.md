# Preuve de déploiement GitHub Pages — S20

Date : 30 novembre 2026. Mandat explicite : commit, configuration et déploiement de `app-module-05`.

- Dépôt : [elhisse-CLPrepas/atelier-web-module05-ln-ia](https://github.com/elhisse-CLPrepas/atelier-web-module05-ln-ia), branche `main`.
- Commit applicatif déployé : [`f03e4ffd9078369e2e48f4937afce753d899c094`](https://github.com/elhisse-CLPrepas/atelier-web-module05-ln-ia/commit/f03e4ffd9078369e2e48f4937afce753d899c094).
- Configuration Pages : source `workflow` (GitHub Actions), déjà présente et vérifiée. Workflow `.github/workflows/deploy.yml` réutilisé, environnement `github-pages`, artefact `dist`, permissions Pages et OIDC.
- [Exécution Actions 46513497627](https://github.com/elhisse-CLPrepas/atelier-web-module05-ln-ia/actions/runs/46513497627) : **RÉUSSI**. Build, dépôt de l’artefact et déploiement réussis sur le commit indiqué.
- URL publique : **https://elhisse-clprepas.github.io/atelier-web-module05-ln-ia/**.
- Révision du worker publiée et comparée au build : `cdae20f414627495`.

## Contrôle public réel

| Contrôle | Observé | Statut |
|---|---|---|
| Accueil, S20, affiches S19/S20, image OG, ressources JSON, manifeste, worker, laboratoire, guide et présentation | 11 réponses HTTP 200 | RÉUSSI |
| Replay en tête de page et image OG sous le préfixe du dépôt | Présents dans le HTML public | RÉUSSI |
| Version du worker | Identique au build local | RÉUSSI |
| Navigation, liens locaux, ancres, copie de prompt, filtre S19, progression, mobile à 390 px, réduction des mouvements, laboratoire et console | 43 contrôles réussis dans un navigateur isolé sur l’URL publique | RÉUSSI |
| Lecture effective du fichier vidéo et droits Drive | L’ouverture vers le bon fichier est testée ; lecture avec le compte du lecteur non réalisée | NON TESTÉ |
| Installation, hors connexion et mise à jour d’une installation existante | Non réalisés dans cette recette | NON TESTÉ |
| Essais lecteur et validation pédagogique | À recueillir puis soumettre au pilote | NON TESTÉ |

Preuves inspectables : [HTTP et comparaison du worker](recette-replay/controle-public.json), [essais publics détaillés](recette-replay/public/resultats.json), [capture ordinateur](recette-replay/public/desktop.png), [capture mobile](recette-replay/public/mobile.png). Les preuves locales précédentes restent conservées séparément.

## Reprise

Le commit de documentation suivant conserve cette preuve et le paramètre de sortie distinct pour les tests publics. Il utilise `[skip ci]` : aucun fichier de l’application publiée n’y change. La version applicative effectivement déployée reste le commit `f03e4ff` ci-dessus.

Premier geste : ouvrir l’URL publique, contrôler la lecture Drive avec le compte destinataire, puis exécuter si nécessaire la recette PWA. En cas d’ancienne version sur un appareil déjà installé, relever sa version de worker avant de tester sa mise à jour. La publication technique ne décide pas de la validation pédagogique.
