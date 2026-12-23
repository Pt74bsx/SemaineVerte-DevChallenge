# Exercice 30 — Paginer la lecture des notes de manière stable

[Fichier de départ](../server.js)

## Travail demandé

1. Sur une base jetable de cinq notes, prépare une lecture par pages de deux résultats maximum en utilisant un ordre stable.
2. Valide les paramètres de page et de taille. Compare les identifiants obtenus sur les trois premières pages.

## Vérification attendue

Les trois pages contiennent 2, 2 et 1 note. Aucun identifiant ne se répète. Une page négative renvoie HTTP 400.

## Indice

L’ordre SQL doit être explicite avant d’appliquer `LIMIT` et `OFFSET`. Un identifiant unique permet de départager les lignes.
