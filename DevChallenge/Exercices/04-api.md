# API Express

Vérifie les routes sur un serveur local lancé avec une base de test. Ajoute des tests ou des exemples de requêtes avec tes résultats.

## Exercice 16 — Rédiger un contrat de lecture

Décris les champs renvoyés par `GET /subjects` et `GET /grades`, avec un exemple de réponse vide et un exemple rempli.

**Vérification attendue** — Sur une base vide, les deux routes répondent en HTTP `200` avec un tableau vide. Les exemples remplis correspondent aux champs du serveur.

## Exercice 17 — Valider la création de modules

Normalise les espaces du nom et vérifie que le trimestre est un entier compris entre `1` et `4`. Renvoie une erreur claire pour les données invalides.

**Vérification attendue** — Un nom constitué d’espaces et un trimestre `5` donnent `400` sans ajouter de module. Un module valide est bien créé.

## Exercice 18 — Valider la création de notes

Vérifie que la note est un nombre fini entre `1` et `6` et que le module existe. Décris le choix des réponses HTTP.

**Vérification attendue** — Une note `4.5` pour un module existant est enregistrée. Une note `6.5` donne `400`. Un identifiant de module valide mais inconnu donne `404`.

## Exercice 19 — Réparer la modification d’une note

Corrige la requête de modification et renvoie un résultat cohérent selon que la note existe et que la mise à jour réussit.

**Vérification attendue** — Changer `4` en `5` est observable au prochain `GET /grades`. L’identifiant d’une note absente donne `404`.

## Exercice 20 — Attendre la suppression réelle d’une note

Réponds uniquement après la fin de l’opération SQLite. Distingue la note absente de la suppression réussie.

**Vérification attendue** — Après la réussite, un `GET /grades` ne contient plus la note. Répéter la même suppression donne `404`.
