# Exercice 28 — Signaler clairement un nom de module déjà utilisé

[Fichier de départ](../server.js)

## Travail demandé

1. Sur une base de test, crée un module nommé Web, puis envoie à nouveau le même nom.
2. Fais renvoyer une réponse HTTP 409 avec un message compréhensible pour le doublon.
3. Vérifie que les autres erreurs SQLite ne sont pas toutes transformées en doublons.

## Vérification attendue

Le premier Web est enregistré. La seconde requête renvoie 409, et la liste contient toujours un seul Web.

## Indice

La table `subjects` impose déjà l’unicité du nom. Appuie-toi sur cette contrainte pour garantir le résultat, même si deux requêtes arrivent en même temps.
