# S20-M5 — Atelier LN-IA — Module 05

**Version :** V2.1 — **Statut :** PHASE FINALE — À VALIDER
**Base :** V1 validée par le pilote humain le 7 août 2026
**Objectif :** PWA statique déployable, à publier

**Base V2 :** validation humaine accordée par le pilote le 7 août 2026.
**Clôture Module 05 :** décision humaine à consigner après la recette de séance 20.
**Publication :** non effectuée.

## Progression intégrée

- séances 17 et 18 : mini-site V1, HTML, CSS, JavaScript, responsive et interaction ;
- séance 19 : version V2 avec JSON, `fetch()`, validation du schéma et gestion des erreurs ;
- séance 20 : manifeste, icônes, service worker, cache `lnia-module05-v2`, hors connexion, recette et preuve.

## Phase finale — Séance 20

La page `seance-20.html` regroupe la mission finale, le protocole de recette, la preuve et les trois décisions possibles. Le guide interactif et la présentation sont embarqués dans `supports/seance-20/` afin que le produit reste autonome au déploiement.

## Nouveauté V2

Le dossier `laboratoire-seance-19-v2/` intègre la manipulation JSON de la séance 19 : succès, tableau vide, erreur 404, JSON invalide, réponse non-tableau, schéma invalide et lien dangereux.

La démonstration PHP n’appartient pas au paquet statique déployable. Elle reste expliquée mais désactivée.

## Lancement local

Servir le dossier parent par HTTP puis ouvrir :

```text
http://localhost:8080/app-module-05/
```

Ne pas valider le mode hors connexion par double-clic `file://`.

## Conditions avant statut PRÊT À DÉPLOYER

- recette navigateur complétée ;
- mobile, clavier et zoom contrôlés ;
- manifeste et worker observés ;
- hors connexion réellement testé ;
- aucun secret ni donnée personnelle ;
- preuve 20 complétée ;
- décision humaine consignée.

La prochaine étape est la recette humaine de clôture. Le déploiement, le commit et le push seront préparés seulement après la décision du pilote.

Publication

```text
URL : https://clprepas.com/app-module05/
DÉPLOIEMENT : à EXÉCUTER
CONTRÔLE PUBLIC : PREPARATION  DE LA VERSION A EXÉCUTER
```
