# Exercice 33 — Construire un jeu de données pour les notes aux bornes

[Fichier de départ](../tests/grades-view.test.js)

## Travail demandé

1. Ajoute une fixture contenant la note minimale 1, la note maximale 6 et la valeur décimale 4,5 dans un même module.
2. Vérifie que les trois scores sont rendus et que la moyenne affichée utilise les valeurs numériques.
3. Compare le résultat à un calcul manuel.

## Vérification attendue

Les trois notes sont conservées. La moyenne affichée est 3,83, puisque (1 + 6 + 4,5) / 3 vaut environ 3,8333.

## Indice

Vérifie le tableau du module concerné pour ne pas confondre sa moyenne avec la ligne récapitulative.
