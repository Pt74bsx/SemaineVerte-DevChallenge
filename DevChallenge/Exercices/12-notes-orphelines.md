# Exercice 12 — Repérer les notes sans module avec SQLite

[Fichier de départ](../server.js)

## Travail demandé

1. Repère la relation entre `grades.subject_id` et `subjects.id`. Écris une requête de lecture avec `LEFT JOIN` pour chercher les notes dont le module est absent.
2. Sur une base temporaire ou un petit jeu de données simulées, prépare une note liée à un module, une note avec `subject_id` nul et une note avec un identifiant de module inexistant.
3. Affiche l’identifiant et le score des seules notes orphelines.

## Vérification attendue

La note valide est absente du résultat. Les deux notes orphelines apparaissent une seule fois chacune. La requête ne modifie aucune ligne.

## Indice

Après la jointure, contrôle si la clé `subjects.id` est nulle. Le nom affiché du module est moins fiable pour ce contrôle.
