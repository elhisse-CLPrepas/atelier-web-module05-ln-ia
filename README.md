# Atelier Web LN-IA — Module 05

Application autonome du parcours S17–S20, distincte du support de projection S20. Identité Web, favicon code/versionnement et image OG propres. S20 : lundi 30 novembre 2026 à 19 h 00 GMT.

Lire [DEPLOIEMENT.md](DEPLOIEMENT.md) pour GitHub Pages et cPanel. Construire : `node tools/build.mjs`. Servir : `python -m http.server 8091 --directory dist`. La liste publique est explicite dans `deployment.json` ; les documents personnels et fichiers de travail sont exclus.

L'application comprend le parcours, les ressources, le laboratoire JSON à sept scénarios, la progression locale et les supports S20 actuels (22 vues et paquet de trois documents). Les réponses de progression restent dans le navigateur. Le cache est isolé par portée et révision ; utiliser HTTPS ou localhost.

Accès local : [ouvrir l’application sur le port 8080](http://127.0.0.1:8080/). Pour relancer : `python -m http.server 8080 --bind 127.0.0.1 --directory dist` après le build, depuis ce dossier. Les essais précédents sur le port 8091 restent consignés dans leur bilan.

L’accueil présente désormais le replay S19 (lien Drive repris du message de préparation S20), une carte avec relief 3D et une animation d’entrée brève, ainsi que les affiches S19 et S20 copiées sans modification depuis `../AFFICHES`. L’animation respecte la réduction des mouvements. La carte est une présentation locale du replay ; les métadonnées Open Graph de l’application décrivent l’ensemble du site. Elles ne modifient pas l’aperçu propre au fichier Drive.

Voir [le bilan des boutons et liens](docs/recette-replay/bilan.md) et [les résultats locaux détaillés](docs/recette-replay/resultats.json). Les corrections portent aussi sur l’état accessible du menu d’accueil et sur les liens de navigation S20 visibles sur mobile.

Publication du 30 novembre 2026 : **[ouvrir l’application sur GitHub Pages](https://elhisse-clprepas.github.io/atelier-web-module05-ln-ia/)**. Le commit applicatif `f03e4ff` est déployé avec succès ; 11 ressources HTTP et 43 contrôles de navigation/interface sont réussis sur la vraie URL publique. La lecture vidéo Drive reste NON TESTÉE. Voir la [preuve de déploiement](docs/preuve-deploiement-pages-S20.md), qui distingue les essais techniques de la validation pédagogique.

Historique : un premier commit conserve l'ancienne application avant séparation. Les commits suivants distinguent l'identité, les supports et la préparation des deux hébergements. Le rapport de livraison précise ce qui est effectivement publié ; les observations lecteur ne sont pas inventées.
