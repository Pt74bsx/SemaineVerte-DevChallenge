# Tests et diagnostics

Utilise `node:test`. Lance `npm test` depuis `DevChallenge` et garde les tests indépendants des données de travail.

## Exercice 26 — Tester les données vides

Ajoute ou précise un contrôle du rendu sans module et sans note. Vérifie la liste et le récapitulatif.

**Vérification attendue** — Le test passe avec des tableaux vides et échoue si le récapitulatif final disparaît.

## Exercice 27 — Tester la précision du calcul

Ajoute un test de moyenne avec des décimales et un autre qui détecte un arrondi intermédiaire.

**Vérification attendue** — Le test vérifie à la fois la valeur calculée et l’affichage à deux décimales.

## Exercice 28 — Tester le formulaire avec des champs manquants

Simule un nom de module vide puis un trimestre non choisi. Observe les appels réseau et le retour à l’utilisateur.

**Vérification attendue** — Pour chaque cas, un retour est affiché et aucune requête `POST /subjects` n’est envoyée.

## Exercice 29 — Tester une écriture sur une base isolée

Démarre l’API dans un dossier temporaire. Crée un module puis une note et relis ces données via l’API.

**Vérification attendue** — Les deux éléments sont retrouvés dans la base de test. L’arrêt du serveur et le nettoyage fonctionnent même si une assertion échoue.

## Exercice 30 — Ajouter une vérification à GitHub Actions

Prépare un workflow de lecture qui installe les dépendances verrouillées et exécute `npm test` sur une pull request.

**Vérification attendue** — Le workflow réussit sur les tests valides et signale un échec si une assertion est volontairement inversée sur une branche de test.
