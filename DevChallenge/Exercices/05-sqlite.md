# Données et SQLite

Travaille sur une base jetable ou une copie. Les exercices de migration doivent fonctionner sur une base déjà remplie.

## Exercice 21 — Inspecter le schéma réel

Relève les colonnes et contraintes de `subjects` et `grades` à l’aide des commandes de lecture `PRAGMA table_info` et `PRAGMA foreign_key_list`.

**Vérification attendue** — Ton relevé distingue la clé primaire, l’unicité du nom et la référence `grades.subject_id`.

## Exercice 22 — Trier les notes avec une requête

Écris une requête de lecture affichant chaque note avec son trimestre et son module. Trie par trimestre, nom du module puis identifiant de la note.

**Vérification attendue** — Plusieurs exécutions renvoient les lignes dans le même ordre, y compris lorsque deux notes ont la même valeur.

## Exercice 23 — Détecter les notes sans module

Écris une requête de diagnostic qui repère les notes dont `subject_id` est vide ou ne correspond à aucun module.

**Vérification attendue** — Sur des données de test contenant une note orpheline et une note valide, seule la note orpheline apparaît dans le rapport.

## Exercice 24 — Introduire un poids sans perdre les anciennes notes

Prépare une migration qui ajoute un poids égal à `1` par défaut. Préserve les identifiants et les scores existants.

**Vérification attendue** — Une base avec quatre notes possède toujours les quatre mêmes identifiants et scores après migration. Les quatre poids valent `1`. La procédure de démarrage peut être répétée.

## Exercice 25 — Annuler un lot incomplet

Crée un petit import de notes qui utilise une transaction. Annule le lot si une ligne échoue.

**Vérification attendue** — Un lot de deux notes valides ajoute deux lignes. Un lot d’une note valide et d’une ligne invalide ajoute zéro ligne.
