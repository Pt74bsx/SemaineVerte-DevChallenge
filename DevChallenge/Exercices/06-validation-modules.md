# Exercice 6 — Valider un module avant son enregistrement

Cet exercice concerne `POST /subjects`. Le serveur doit vérifier le nom et le trimestre avant d’écrire dans SQLite.

[Fichier à consulter](../server.js)

## Travail demandé

1. Supprime les espaces du début et de la fin du nom. Un nom vide après cette étape doit être rejeté.
2. Accepte les trimestres entiers de `1` à `4`, y compris un choix transmis sous forme de chaîne par le formulaire actuel. Rejette les décimaux et les valeurs hors limites.
3. Essaie une requête valide et trois requêtes invalides sur une base de test, puis vérifie la liste des modules.

## Vérification attendue

Le nom `  Web  ` est enregistré comme `Web` si le module n’existe pas déjà et que le trimestre vaut `"2"`. Un nom composé uniquement d’espaces, le trimestre `5` et le trimestre `2.5` donnent HTTP `400` et n’ajoutent aucune ligne.

## Indice

Vérifie que le nom est bien une chaîne avant d’utiliser `trim()`. Pour les cas invalides, garde un message d’erreur lisible par l’interface.
