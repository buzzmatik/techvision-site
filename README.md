# TechVision Cameroun - Projet GIT KEYCE

## Stratégie de branchement
- `main` : branche finale stable (code propre et validé)
- `dev` : branche d'intégration globale (avant publication)
- `test/frontend` : branche de tests intermédiaires
- `feature/html-structure` : structure HTML des pages
- `feature/css-theme` : charte graphique CSS
- `feature/js-interactions` : interactions dynamiques JS

## Flux de travail
feature/* → test/frontend → dev → main

## Étapes suivies
1. Création de la structure HTML
2. Ajout de la charte CSS
3. Ajout des interactions JS
4. Tests d'intégration
5. Fusion vers dev puis main

## Commandes Git utilisées
- git init
- git branch / git checkout / git switch
- git add / git commit
- git merge
- git log / git status
- git push / git pull