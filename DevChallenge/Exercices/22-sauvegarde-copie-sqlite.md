# Exercice 22 — Vérifier une sauvegarde SQLite sur une copie

[Fichier de départ](../server.js)

## Travail demandé

1. Sur un jeu de développement, note les nombres de modules et de notes, puis arrête proprement le serveur.
2. Copie la base arrêtée vers un dossier de test séparé et vérifie la copie sans modifier la base d’origine.

## Vérification attendue

La copie contient le même nombre de lignes par table et un module choisi conserve son nom ainsi que ses notes associées.

## Indice

Travaille serveur arrêté et ouvre la copie en lecture seule pour éviter de fausser le contrôle.
