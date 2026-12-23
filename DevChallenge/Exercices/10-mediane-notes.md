# Exercice 10 — Calculer la médiane des notes d’un module

[Fichier de départ](../public/app.js)

## Travail demandé

1. Écris une fonction qui reçoit les notes d’un module et renvoie la médiane. Trie les valeurs numériquement sans modifier le tableau fourni.
2. Pour un nombre pair de valeurs, calcule la moyenne des deux valeurs centrales. Renvoie `null` pour une liste vide.
3. Affiche la médiane à côté de la moyenne du module, avec deux décimales.

## Vérification attendue

`[6, 3, 4]` donne `4`, `[6, 4]` donne `5` et `[]` donne `null`. Après le calcul, le tableau d’origine reste dans le même ordre.

## Indice

Trie une copie. Le milieu d’un tableau de quatre valeurs se situe entre les positions 1 et 2 si elles sont numérotées à partir de zéro.
