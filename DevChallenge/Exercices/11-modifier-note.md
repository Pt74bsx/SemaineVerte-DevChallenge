# Exercice 11 — Modifier une note existante

[Fichier de départ](../server.js)

## Travail demandé

1. Sur une base de développement, observe la route `PUT /grades/:id`. Corrige la requête SQL pour qu’elle modifie la note de l’identifiant demandé.
2. Ajoute un moyen de saisir une nouvelle note depuis le tableau. Si le module reste le même, conserve son identifiant.
3. Après la mise à jour, recharge les données du tableau et vérifie les moyennes.

## Vérification attendue

Sur les données de l’exercice 1, remplacer le `4` de Maths par `2` conserve les identifiants de la note et du module. L’effectif reste à deux et la moyenne de Maths passe de `5,00` à `4,00`.

## Indice

Confirme la réussite de l’écriture dans le callback SQLite avant de rafraîchir le tableau.
