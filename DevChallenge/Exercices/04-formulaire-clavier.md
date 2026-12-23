# Exercice 4 — Rendre les formulaires utilisables au clavier

Les champs des formulaires de notes et de modules doivent rester compréhensibles sans leur texte indicatif et utilisables sans souris.

[Fichier à consulter](../public/index.html)

## Travail demandé

1. Associe un libellé visible à `subjectSelect`, `score`, `newSubject` et `trimestre-select`. Garde les identifiants utilisés par JavaScript.
2. Ajoute un style de focus visible pour les champs, les sélecteurs et les boutons. Utilise `Tab` et `Maj+Tab` pour parcourir les contrôles.
3. Crée un module et une note entièrement au clavier. Dans les outils d’accessibilité du navigateur, vérifie le nom annoncé pour chaque champ.

## Vérification attendue

Les quatre contrôles ont un nom explicite et les deux boutons sont accessibles au clavier. Le focus est visible et la création d’un module puis d’une note fonctionne toujours.

## Indice

Commence par associer chaque `label` à l’`id` du champ. Un `placeholder` peut donner un exemple de saisie, tandis que le libellé nomme le champ.
