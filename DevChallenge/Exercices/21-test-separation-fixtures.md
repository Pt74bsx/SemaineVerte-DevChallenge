# Exercice 21 — Isoler les données des tests du tableau des notes

[Fichier de départ](../tests/grades-view.test.js)

## Travail demandé

1. Prépare deux jeux de données différents pour deux instances simulées de la vue.
2. Vérifie que rendre une instance ne modifie ni les éléments simulés ni les données de l’autre. Exécute les tests deux fois de suite.

## Vérification attendue

Une instance contenant Maths ne fait jamais apparaître Maths dans l’instance contenant seulement Web. Les résultats sont identiques à chaque exécution.

## Indice

Crée les objets de test à l’intérieur de chaque cas et utilise des données distinctes pour déceler les partages involontaires.
