# Exercice 26 — Indiquer que la liste des notes est en cours de chargement

[Fichier de départ](../public/app.js)

## Travail demandé

1. Ajoute un état de chargement pendant la requête de lecture des notes et conserve les données déjà affichées jusqu’à la réponse.
2. Simule une requête retardée, puis une requête qui échoue.
3. Vérifie que l’indicateur disparaît après chaque réponse ou erreur.

## Vérification attendue

L’indicateur est visible pendant le délai. Il disparaît aussi si la requête échoue, et l’ancien tableau reste lisible.

## Indice

Place le retrait de l’indicateur dans un bloc `finally`.
