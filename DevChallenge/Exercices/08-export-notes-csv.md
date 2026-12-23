# Exercice 8 — Exporter les notes d’un trimestre en CSV

Prépare un export à partir des données de `GET /grades`. L’exercice travaille la sélection par trimestre et le format CSV, sans changer les données en base.

[Fichier à consulter](../public/app.js)

## Travail demandé

1. Sélectionne les notes du trimestre choisi et génère un CSV dont la première ligne est `module,trimestre,note`.
2. Teste un module dont le nom contient une virgule et des guillemets. Assure-toi qu’il reste dans une seule cellule.
3. Teste un trimestre sans note et vérifie que l’export contient encore l’en-tête.

## Vérification attendue

Avec les données de l’exercice 1, l’export du trimestre `2` contient l’en-tête et la ligne `Web,2,5`. Un module nommé `Atelier, "Web"` serait représenté par `"Atelier, ""Web"""` dans la première colonne. Un trimestre vide donne seulement l’en-tête.

## Indice

Entoure de guillemets les champs qui contiennent une virgule, un guillemet ou un saut de ligne. Double les guillemets déjà présents dans un champ.
