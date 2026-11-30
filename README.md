# Atelier Web LN-IA — Module 05

Application autonome du parcours S17–S20, distincte du support de projection S20. Identité Web, favicon code/versionnement et image OG propres. S20 : lundi 30 novembre 2026 à 19 h 00 GMT.

Lire [DEPLOIEMENT.md](DEPLOIEMENT.md) pour GitHub Pages et cPanel. Construire : `node tools/build.mjs`. Servir : `python -m http.server 8091 --directory dist`. La liste publique est explicite dans `deployment.json` ; les documents personnels et fichiers de travail sont exclus.

L'application comprend le parcours, les ressources, le laboratoire JSON à sept scénarios, la progression locale et les supports S20 actuels (22 vues et paquet de trois documents). Les réponses de progression restent dans le navigateur. Le cache est isolé par portée et révision ; utiliser HTTPS ou localhost.

Historique : un premier commit conserve l'ancienne application avant séparation. Les commits suivants distinguent l'identité, les supports et la préparation des deux hébergements. Le rapport de livraison précise ce qui est effectivement publié ; les observations lecteur ne sont pas inventées.

