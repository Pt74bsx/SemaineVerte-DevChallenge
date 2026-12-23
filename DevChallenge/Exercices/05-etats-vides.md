# Exercice 5 — Afficher deux états vides utiles

À l’ouverture du tableau des notes, une base vide et une base qui contient des modules sans notes appellent des actions différentes.

[Fichier à consulter](../public/app.js)

## Travail demandé

1. Sur une base de test vide, observe ce que renvoient `GET /subjects` et `GET /grades`.
2. Prévois un message qui invite à créer un module quand la liste des modules est vide. Si un module existe et qu’il n’y a aucune note, invite plutôt à ajouter une note.
3. Vérifie la transition après la création du premier module, puis de la première note. Conserve le calcul actuel des moyennes.

## Vérification attendue

Une base vide affiche « Ajoute un module pour commencer ». Après le premier module, le message devient « Ajoute une première note ». Après la première note, ces messages disparaissent et le tableau affiche la note.

## Indice

Les modules et les notes sont chargés par deux requêtes distinctes. Attends de connaître les deux résultats avant de choisir un message.
