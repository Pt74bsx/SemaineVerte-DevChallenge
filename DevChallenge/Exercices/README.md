# Exercices de prise en main

## Exercice 1 — Construire un jeu de données de référence

Lance l’application en suivant le [guide d’installation](../README.md#installation). Utilise une base de développement vide pour pouvoir créer les modules de l’exercice.

Crée les modules Maths et Réseau au trimestre 1, puis Web au trimestre 2. Saisis `4` et `6` en Maths, `3` en Réseau et `5` en Web.

**Vérification attendue** — Les trois modules apparaissent. Les moyennes sont `5.00`, `3.00` et `5.00`, dans cet ordre si tu affiches Maths, Réseau puis Web.

## Exercice 2 — Suivre une note du formulaire à SQLite

Pars du jeu de données de l’exercice 1. Ouvre l’onglet **Réseau** des outils de développement du navigateur, puis ajoute une note de `3` en Maths.

1. Repère la requête d’ajout. Relève sa méthode, son chemin, les deux clés envoyées et l’identifiant renvoyé.
2. Retrouve l’appel dans `public/app.js`, puis le code qui enregistre la note dans `server.js`. Note le nom de la table SQLite utilisée.

**Vérification attendue** — Le navigateur envoie `POST /grades` avec `subject_id` et `score`, et le serveur répond avec `id`. La note apparaît dans le tableau et la moyenne de Maths passe de `5.00` à `4.33` après recalcul.
