# Exercice 17 — Compter les notes, y compris pour les modules vides

[Fichier de départ](../server.js)

## Travail demandé

1. Écris une requête de lecture qui affiche une ligne par module avec son nombre de notes.
2. Ajoute un module Projet sans note au jeu de référence de l’exercice 1 et vérifie le résultat.

## Vérification attendue

Maths donne 2, Réseau et Web donnent chacun 1, Projet donne 0. Aucun changement n’est écrit dans la base.

## Indice

Associe une jointure externe à un compteur portant sur l’identifiant de la note.
