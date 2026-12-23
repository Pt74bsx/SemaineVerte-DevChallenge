# Exercice 29 — Permettre d’annuler la suppression d’une note

[Fichier de départ](../public/app.js)

## Travail demandé

1. Ajoute une confirmation avant l’envoi de `DELETE /grades/:id`. Élabore un message indiquant la note concernée.
2. Simule d’abord un refus, puis une confirmation, et observe les appels réseau.

## Vérification attendue

Annuler laisse la note affichée et n’envoie aucune requête `DELETE`. Confirmer déclenche une seule demande sur l’identifiant attendu.

## Indice

Place la confirmation avant l’appel à `fetch()` et fais un retour immédiat en cas de refus.
