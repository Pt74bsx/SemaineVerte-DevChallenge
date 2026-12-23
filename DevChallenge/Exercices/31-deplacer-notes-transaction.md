# Exercice 31 — Déplacer un lot de notes dans une transaction SQLite

[Fichier de départ](../server.js)

## Travail demandé

1. Prépare deux modules et deux notes dans une base jetable. Écris une opération qui réaffecte les deux notes au module cible.
2. Fais échouer le second déplacement avec un identifiant inexistant et annule la transaction.
3. Recommence avec deux identifiants valides et observe la répartition finale.

## Vérification attendue

Après l’échec simulé, aucune note n’a changé de module. Avec un lot valide, les deux notes sont associées au module cible en gardant leurs identifiants et leurs scores.

## Indice

Demande à SQLite combien de lignes ont été modifiées après chaque mise à jour. Une mise à jour qui touche zéro ligne peut ne pas produire d’erreur SQL.
