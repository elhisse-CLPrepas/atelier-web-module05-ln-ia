# Instructions de production — Atelier S20 LN-IA

**Référence :** lundi 30 novembre 2026, 19 h 00 GMT (UTC+0) · Module 05.  
**Parcours :** reprendre V1, lire, observer, corriger V2, vérifier, publier sur GitHub Pages et contrôler le résultat public.  
**Pilotage :** Prof. Abderrahman EL HISSE. La décision pédagogique appartient au pilote.

## 1. Utiliser les trois fichiers ensemble

1. Lire ce fichier pour connaître la procédure et les sorties attendues.
2. Donner `PROMPT-MAITRE-PRODUCTION-S20.md` à l’assistant avec les vrais fichiers et paramètres du projet.
3. Placer `AGENTS.md` à la racine du projet de travail pour conserver les missions et règles de reprise. Si un fichier AGENTS existe, fusionner les consignes utiles sans l’écraser.

Ces documents décrivent la production à réaliser pendant l’atelier. Leur présence ne prouve pas que le projet a été publié.

## 2. Préparer le point de départ

Renseigner avant la production :

```text
Projet / public / besoin :
Source du contenu et droit d’utilisation :
Racine locale du projet :
Plan S17 / contenu S18 / preuves S17 à S19 :
V1 S19 / fiche cible / index du portfolio :
Type : page simple / application statique / Vite / PWA :
Contrat JSON et fichier, si applicable :
Compte GitHub / dépôt / branche de référence :
URL Pages prévue, puis URL réellement retournée :
Mandat de publication et périmètre autorisé :
```

Inventorier les pièces présentes et manquantes. Conserver les originaux et les observations antérieures. Un exercice fictif reste identifié comme tel. Le rendez-vous de S21 n’est pas fixé ici.

S17 apporte le plan ; S18 le contenu étayé ; S19 la première page et les acquis techniques ; S20 apporte la correction vérifiée, le paquet et la preuve. Les affiches techniques du module illustrent ce parcours ; leurs anciens noms de preuves ne remplacent pas les chemins d’automne.

## 3. Déroulement et points de contrôle

| Étape | Travail | Sortie et condition de passage |
|---|---|---|
| A · Inventorier | Ouvrir les sources, V1, fiche et preuves | Inventaire réel et parcours choisi |
| B · Lire V1 | Relire structure, contenu, action, lien et rendu | Diagnostic de lecture distinct du test utilisateur |
| C · Observer V1 | Faire expliquer le projet puis ouvrir la fiche sans aide | Contexte daté, mots, gestes et titre atteint |
| D · Corriger V2 | Choisir un écart observé et modifier un élément ciblé | V1 intacte, V2 distincte, avant/après et motif |
| E · Rejouer | Redonner la même tâche et vérifier le paquet déplacé | Second résultat réel, comparaison et limites |
| F · Recetter | Vérifier le build et les capacités réellement présentes | Tableau RÉUSSI / ÉCHEC / NON TESTÉ et corrections |
| G · Préparer Pages | Contrôler dépôt, branche, chemins et sortie à publier | Différence relue, configuration et workflow contrôlés |
| H · Déployer | Publier dans le dépôt identifié, selon le mandat | Exécution GitHub Actions et URL retournée consignées |
| I · Vérifier en public | Ouvrir l’URL, liens, mobile et capacités PWA prévues | Contrôle public daté, écarts et prochain geste |
| J · Transmettre | Rouvrir les quatre preuves et compléter le relais | README, index, bilan et décision du pilote |

Les phases A–E constituent le socle lecteur. JSON et PWA s’ajoutent selon le projet ; les marquer « non applicable » si elles n’existent pas. Le déploiement demandé est un objectif de ce parcours de production, distinct de la validation pédagogique.

## 4. Lecture de V1 et boucle de correction

Conserver `04-WEB/page-simple-v1.html` ou `.md` et sa fiche. Pour une application complète, garder aussi son arborescence ou une référence Git vérifiable ; l’import d’une page simple dans le carnet ne convertit pas une application Vite.

La lecture critique vérifie le titre, le besoin, la promesse étayée, l’action, la destination et le rendu mobile. Elle produit des hypothèses. Le test lecteur apporte les observations réelles.

Consigne neutre : **« Expliquez ce projet puis ouvrez la fiche proposée. »** Ne pas indiquer le bouton pendant le geste. Noter lecteur, date, appareil, largeur, navigateur, mots, hésitations et titre atteint. Si V1 fonctionne, garder ce succès et choisir un autre point réel à améliorer.

Produire V2 dans un fichier distinct. Écrire : fait observé → élément modifié → extrait avant/après → motif → effet attendu. Rejouer la même tâche. Avec le même lecteur, noter l’effet d’apprentissage possible. Un échec entraîne un diagnostic et un nouvel essai, sans effacer la trace précédente.

## 5. Vérifications locales

Pour une page simple : ouvrir les deux versions, atteindre la fiche, déplacer une copie du dossier puis rejouer les liens. Pour une application JSON : servir par HTTP et vérifier chargement, succès, vide et erreur.

S19 V2 emploie trois ressources avec `id, titre, description, categorie, niveau, question, reponse, lien`. Le laboratoire intégré à `app-module-05` emploie six ressources et un contrat anglais enrichi. Ne pas échanger les JSON sans adapter le validateur. Jouer succès, vide, 404, syntaxe invalide, non-tableau, schéma invalide et lien dangereux ; revenir ensuite au succès.

Pour le projet Vite de cet atelier, depuis sa racine :

```powershell
npm ci
npm run build
npm run check
npm run preview -- --host 127.0.0.1
```

Lire l’adresse affichée par Vite. Contrôler `dist/`, les ressources, les téléchargements et les chemins. Pour un autre projet, examiner `package.json` et employer uniquement les scripts qui existent ; ne pas inventer un résultat de test.

Pour une PWA : vérifier manifeste, icônes, `start_url`, `scope`, worker actif, page contrôlée et cache. Préparer les ressources, couper le réseau, recharger et ouvrir une fiche prévue. Revenir en ligne, appliquer une nouvelle version et rejouer. Consigner séparément les résultats techniques. `file://` ne démontre pas le fonctionnement PWA.

## 6. Déploiement GitHub Pages, étape par étape

### 6.1 Identifier et préparer la destination

Choisir le vrai dépôt, sa visibilité et la branche de travail. Examiner `git status`, la branche et `git remote -v`. Si le dossier n’est pas un dépôt Git, l’initialiser uniquement dans la racine du projet choisi. Ajouter un distant seulement après avoir identifié l’adresse réelle. Ne pas remplacer un distant existant par supposition.

Pour un site de dépôt, l’adresse attendue a la forme `https://COMPTE.github.io/DEPOT/`. Pour un dépôt de site personnel, la racine peut être `https://COMPTE.github.io/`. Ces formes servent à configurer ; l’URL réellement produite par GitHub fait foi.

### 6.2 Adapter les chemins et les métadonnées

Pour un projet Vite classique de dépôt, configurer `base: '/DEPOT/'` ; à la racine d’un site personnel, utiliser `/`. Ce pack portable utilise volontairement `base: './'` : conserver ce choix pour ses entrées hors ligne et vérifier les chemins sous le préfixe du dépôt. Éviter les liens `/assets/...` qui ignorent ce préfixe.

Dans ce pack, renseigner `site.config.json.publicUrl` avec l’URL HTTPS décidée. `indexable` relève d’une décision de visibilité distincte. Reconstruire puis contrôler les balises et les liens. Pour une PWA, vérifier aussi la portée du worker et les URL du manifeste sous ce même sous-dossier.

### 6.3 Configurer GitHub Pages

Dans le dépôt GitHub : **Settings → Pages → Build and deployment → Source → GitHub Actions**. Examiner le workflow existant avant d’en créer un autre.

Ce pack fournit `.github/workflows/deploy.yml`, déclenché manuellement par `workflow_dispatch`. Il installe les dépendances, construit, contrôle et publie **`dist/`**. Il utilise `contents: read`, `pages: write`, `id-token: write` et l’environnement `github-pages`.

Si le projet est une simple arborescence statique sans build, sélectionner uniquement son dossier public. Pour `app-module-05`, publier son contenu comme une application autonome selon l’adresse retenue ; ne pas supposer que le build du pack pédagogique transforme l’application d’origine. GitHub Pages sert des fichiers statiques et n’exécute pas PHP.

### 6.4 Relire, versionner et transférer

Relire les différences et la liste des fichiers avant l’envoi : sources utiles, lockfile, documents à publier et workflow. Exclure `node_modules`, `.env`, secrets, sauvegardes privées et fichiers temporaires. Dans ce pack, conserver les PDF/PPTX déjà générés dans `public/supports`, car le workflow Node ne les régénère pas.

Utiliser des chemins explicitement choisis :

```text
git status
git diff
git add CHEMINS_CHOISIS_ET_RELUS
git diff --cached
git commit -m "S20 : correction V2 et recette vérifiée"
git push DISTANT BRANCHE_REELLE
```

Les termes en capitales sont à remplacer ; ne pas exécuter ces lignes telles quelles. Ne pas utiliser de force push pour contourner un écart. En cas de conflit, le résoudre en conservant le travail utile puis refaire les vérifications.

### 6.5 Exécuter et surveiller

Dans **Actions**, choisir le workflow puis **Run workflow** sur la branche autorisée. Lire l’état de chaque étape. Un transfert Git réussi ne prouve pas le déploiement. Conserver le commit, le lien de l’exécution, son résultat et l’URL de l’environnement `github-pages`. Si une étape échoue, lire son journal, corriger la cause, reconstruire et relancer.

### 6.6 Contrôler l’URL publique

Ouvrir l’URL retournée dans un contexte neuf : accueil, navigation, styles, images, téléchargements et fiche cible. Vérifier les réponses HTTP utiles, le clavier et une petite largeur. Rejouer la tâche lecteur sur cette version publique si possible. Pour une PWA, refaire la recette sous la vraie portée publique ; distinguer ressources mises en cache et liens externes.

En cas de 404, vérifier d’abord l’URL, l’artefact et le dossier publié. Sans styles, vérifier `base` et les chemins. Si une ancienne version persiste, comparer le commit déployé, le worker actif et la version du cache. Ne pas annoncer « publié et vérifié » avant ce contrôle réel.

## 7. Livrables et clôture

Conserver `README.md`, les trois fichiers de pilotage, V1/V2 et leur fiche sous `04-WEB/`, puis sous `06-PORTFOLIO/` : `preuve-S17.md` à `preuve-S20.md`, `index-portfolio.md`, `preuves-module-05.md` et `relais-S21.md`. Ajouter `preuve-S20-pwa.md` si ce parcours est réalisé, et `preuve-deploiement-pages-S20.md` pour l’URL, le commit, l’exécution Actions, les contrôles publics et les limites.

Le README explique l’ouverture, la construction, les tests, le déploiement et la reprise. Le pilote date sa décision pédagogique. Distinguer : **production**, **recette locale**, **déploiement**, **contrôle public** et **validation pédagogique**. Une étape non exécutée garde ce statut.

## Références vérifiées pour cette procédure

- [GitHub : workflows personnalisés pour Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub : configurer la source de publication](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Vite : déploiement statique et GitHub Pages](https://vite.dev/guide/static-deploy.html)
