# Prise en main

Observe l’application sur une base de données de développement et repère le trajet suivi par les données.

## Exercice 1 — Démarrer l’application

Depuis `DevChallenge`, installe les dépendances avec `npm ci`, puis lance `node server.js`. Ouvre `http://localhost:3000`.

**Vérification attendue** — La page « Système de notes » s’affiche et le terminal indique le port utilisé.

## Exercice 2 — Construire un jeu de données de référence

Crée les modules Maths et Réseau au trimestre 1, puis Web au trimestre 2. Saisis `4` et `6` en Maths, `3` en Réseau et `5` en Web.

**Vérification attendue** — Les trois modules apparaissent. Les moyennes sont `5.00`, `3.00` et `5.00`, dans cet ordre si tu affiches Maths, Réseau puis Web.

## Exercice 3 — Suivre une note dans le code

Dans les outils développeur du navigateur, observe la requête d’ajout d’une note. Retrouve le gestionnaire dans `public/app.js`, puis la route correspondante dans `server.js`.

**Vérification attendue** — Ton relevé indique la méthode et le chemin, les deux clés envoyées et la table qui reçoit la note.

## Exercice 4 — Relier les tables

Dessine la relation entre `subjects` et `grades`. Écris une requête de lecture qui affiche le nom du module à côté de chaque note dans une copie de la base.

**Vérification attendue** — La requête donne quatre lignes pour le jeu de référence et rattache les notes `4` et `6` au même module.

## Exercice 5 — Vérifier la persistance

Arrête et relance le serveur depuis le même dossier, puis recharge la page. Compare les données obtenues avant et après le redémarrage.

**Vérification attendue** — Les quatre notes et leurs trois modules sont toujours présents. Ton compte rendu indique le chemin du fichier SQLite utilisé.
