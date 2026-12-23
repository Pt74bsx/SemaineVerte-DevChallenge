# Calcul des moyennes

Isole les calculs du rendu HTML. Utilise les valeurs numériques complètes jusqu’à l’affichage.

## Exercice 11 — Isoler la moyenne simple

Écris une fonction qui calcule la moyenne d’une liste de nombres et renvoie `null` si elle est vide.

**Vérification attendue** — `[4, 6]` donne `5`, `[3]` donne `3` et `[]` donne `null`.

## Exercice 12 — Calculer une moyenne pondérée

Écris une fonction qui multiplie chaque note par son poids puis divise la somme obtenue par le total des poids. Gère une liste vide ou un total de poids nul.

**Vérification attendue** — `4` de poids `1` et `6` de poids `3` donnent `5.5`. Un total de poids nul donne `null`.

## Exercice 13 — Calculer les moyennes trimestrielles

Regroupe les moyennes de modules par trimestre et compte chaque module avec la même importance.

**Vérification attendue** — Pour les moyennes Maths `5`, Réseau `3` et Web `5`, les trimestres 1 et 2 donnent `4` et `5`. Les trimestres 3 et 4 sont identifiés comme vides.

## Exercice 14 — Distinguer les deux moyennes annuelles

Calcule la moyenne de toutes les notes et la moyenne des moyennes de modules, puis donne un nom explicite à chaque résultat.

**Vérification attendue** — Avec le jeu de référence, les deux calculs donnent respectivement `4.5` et `13 / 3`. Ton résultat indique la règle employée.

## Exercice 15 — Arrondir seulement pour l’affichage

Centralise le formatage à deux décimales et définis un texte pour une valeur absente.

**Vérification attendue** — `4.125` s’affiche `4.13`, `5` s’affiche `5.00`, et `null` s’affiche `—`. La valeur présente en mémoire reste `4.125`.
