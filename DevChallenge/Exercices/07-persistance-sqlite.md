# Exercice 7 — Vérifier la persistance des données dans SQLite

Le serveur utilise `./database.sqlite`. Ce chemin est relatif au dossier de travail du processus.

[Fichier à consulter](../server.js)

## Travail demandé

1. Sur une copie de développement, démarre le serveur depuis `DevChallenge`. Crée un module `Persistance` au trimestre `3` avec une note `5`.
2. Relève l’emplacement du fichier SQLite et les identifiants du module et de la note obtenus via `GET /subjects` et `GET /grades`.
3. Arrête complètement le serveur, puis relance-le depuis le même dossier. Relis les deux routes et compare les données.

## Vérification attendue

Après redémarrage, le module et la note sont toujours présents avec les mêmes identifiants. La note `5` référence toujours le module `Persistance`.

## Indice

Recharge la page après redémarrage. Pour distinguer les données dans SQLite d’une valeur gardée à l’écran, compare aussi les réponses HTTP avant et après.
