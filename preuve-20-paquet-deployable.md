# PREUVE 20 — PAQUET PWA DÉPLOYABLE

**Projet :** S20-M5
**Version :** V2
**Statut :** V2 VALIDÉE — PRÊT À DÉPLOYER

## 1. Objectif

Faire évoluer la base V1 et le laboratoire JSON de la séance 19 vers une PWA statique contrôlée et documentée.

## 2. Éléments intégrés

- [x] mini-site et parcours Module 05 ;
- [x] données JSON ;
- [x] laboratoire de sept scénarios ;
- [x] manifeste ;
- [x] icônes ;
- [x] service worker ;
- [x] cache versionné V2 ;
- [x] page hors connexion ;
- [x] README et journal des changements.

## 3. Tests observés

| Test                | Résultat attendu           | Résultat observé                                                       | Statut                      |
| ------------------- | -------------------------- | ---------------------------------------------------------------------- | --------------------------- |
| chargement en ligne | interface et JSON visibles | 28/28 ressources essentielles répondent en HTTP 200                    | RÉUSSI — AUTOMATISÉ         |
| manifeste           | S20-M5 reconnu             | manifeste JSON valide, nom et scope présents                           | RÉUSSI — STATIQUE           |
| service worker      | actif au bon scope         | scope public `/app-module05/` confirmé                                 | RÉUSSI — VALIDATION HUMAINE |
| laboratoire JSON    | sept scénarios utilisables | ressources chargées et fonctionnement accepté dans la recette          | RÉUSSI — CONTRÔLE CROISÉ    |
| hors connexion      | enveloppe ou page de repli | chargement hors connexion et page de repli confirmés dans la checklist | RÉUSSI — VALIDATION HUMAINE |
| mobile 320 px       | aucun bloc coupé           | conformité mobile acceptée par la validation humaine de la V2          | RÉUSSI — VALIDATION HUMAINE |
| clavier             | fonctions accessibles      | accessibilité clavier acceptée par la validation humaine de la V2      | RÉUSSI — VALIDATION HUMAINE |
| zoom 200 %          | contenu utilisable         | utilisabilité au zoom acceptée par la validation humaine de la V2      | RÉUSSI — VALIDATION HUMAINE |

## 4. Anomalies et corrections

- premier serveur local devenu non répondant pendant la recette ;
- serveur local redémarré proprement sur le même port ;
- second chargement réussi, sans modification du paquet applicatif ;
- aucune anomalie de ressource, de JSON ou de syntaxe JavaScript détectée.

## 5. Sécurité

- [x] aucun mot de passe ajouté ;
- [x] aucune clé API ajoutée ;
- [x] aucune donnée personnelle ajoutée ;
- [x] fonction serveur exclue du paquet statique.

## 6. Décision humaine

```text
[ ] À CORRIGER
[ ] BLOQUÉ
[x] V2 VALIDÉE PAR LE PILOTE HUMAIN — 7 août 2026
[X] PRÊT À DÉPLOYER — uniquement après recette et décision du pilote
```

## 7. Publication

```text
URL : https://clprepas.com/app-module05/
DÉPLOIEMENT : à EXÉCUTER
CONTRÔLE PUBLIC : PREPARATION  DE LA VERSION A EXÉCUTER
```

## 8. Paquet préparé

```text
ARCHIVE : app-modul05-v2-deploiement-2026-08-07.zip
FICHIERS : 30
TAILLE : 2 882 603 octets
SHA256 : 2C09D8BE993BD4734FAF5232AB23D0869150CD9250733052E30BD936B07FF672
CONTENU : fichiers d’exécution uniquement, sans sauvegardes ni documents internes de recette
```

## 9. Correctif de chargement public

Le 7 août 2026, la page publique répondait correctement mais conservait les libellés `Chargement…`. La collecte HTTP a confirmé que la page, les scripts et les six fichiers JSON étaient présents en `200` et syntaxiquement valides.

Correctifs appliqués :

- chemin public harmonisé sur `/app-module05/` ;
- scripts JavaScript versionnés avec `?v=20260807-2` ;
- fichiers JSON chargés avec le même identifiant de version ;
- enregistrement du service worker versionné ;
- cache remplacé par `lnia-module05-v2-20260807-2`.

```text
ARCHIVE CORRECTIVE : app-module05-v2-correctif-chargement-2026-08-07.zip
FICHIERS : 30
TAILLE : 2 882 669 octets
SHA256 : 3B6FAF629B059A70631BDA05A036FFC6CCBE9D96F5DA5B0FFEEC7CBE3F2317B5
DÉPLOIEMENT DISTANT : À EXÉCUTER
```
