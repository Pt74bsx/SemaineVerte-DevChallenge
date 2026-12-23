# Exercice 13 — Gérer un échec d’enregistrement dans le formulaire

[Fichier de départ](../public/app.js)

## Travail demandé

1. Simule une réponse HTTP `500` lors de l’envoi de `POST /grades`, sans contacter une vraie base.
2. Vérifie le statut de la réponse dans le code du formulaire. Affiche une erreur compréhensible en cas d’échec et garde la valeur saisie pour permettre une nouvelle tentative.
3. Ajoute un test qui simule une réponse en erreur et une réponse réussie.

## Vérification attendue

En cas de réponse `500`, le message d’erreur s’affiche, la note saisie reste visible et le tableau n’est pas rechargé. Une nouvelle tentative réussie recharge les notes une seule fois.

## Indice

Vérifie `response.ok`. Une réponse HTTP `500` reçue par `fetch()` ne rejette pas automatiquement la promesse.
