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

## Exercice 3 — Comparer deux façons de calculer la moyenne annuelle

Reprends les données après l’exercice 2. Tu dois avoir trois notes en Maths (`4`, `6` et `3`), une note de `3` en Réseau et une note de `5` en Web.

1. Calcule la moyenne de chaque module, puis celle du trimestre 1 en donnant le même poids à Maths et à Réseau.
2. Calcule deux moyennes annuelles. Pour la première, utilise les trois moyennes de modules. Pour la seconde, utilise directement les cinq notes. Garde les valeurs exactes jusqu’à l’arrondi final.
3. Compare les deux résultats au tableau et explique lequel l’application affiche.

**Vérification attendue** — Le trimestre 1 affiche **3,67** et la moyenne annuelle affichée est **4,11**. La moyenne directe des cinq notes donne **4,20**, car elle donne plus de poids à Maths, qui compte trois notes.

Les fiches suivantes sont disponibles dans le [dossier des exercices](./).
