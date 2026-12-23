# Exercice 24 — Rechercher un module par nom

[Fichier de départ](../public/app.js)

## Travail demandé

1. Ajoute un champ de recherche qui filtre les tableaux affichés dès que le texte change.
2. Ignore la casse et les espaces autour de la recherche. Garde les notes et les moyennes telles quelles.
3. Efface la recherche et contrôle le retour à la liste complète.

## Vérification attendue

La saisie de «  MATH  » retrouve Maths. Une recherche effacée réaffiche tous les modules. Aucun appel d’écriture n’est envoyé.

## Indice

Normalise le texte du filtre et le nom du module avant de tester si l’un contient l’autre.
