# Interface et accessibilité

Travaille dans `public/`. Conserve les requêtes et les calculs existants.

## Exercice 6 — Nommer les champs du formulaire

Ajoute des libellés associés au sélecteur de module, à la note, au nom du module et au trimestre.

**Vérification attendue** — Chaque champ a un nom explicite dans l’arbre d’accessibilité. Cliquer un libellé active son champ.

## Exercice 7 — Rendre le focus visible

Ajoute un style `:focus-visible` cohérent pour les champs, les listes et les boutons.

**Vérification attendue** — Avec `Tab`, tu repères l’élément actif à chaque étape et peux atteindre les deux boutons d’ajout.

## Exercice 8 — Adapter la page aux petits écrans

Fais passer les éléments des formulaires sur plusieurs lignes lorsque la fenêtre est étroite. Garde les tableaux lisibles.

**Vérification attendue** — À 360 px de large, les boutons restent utilisables et la page ne défile pas horizontalement à cause des formulaires.

## Exercice 9 — Expliquer les états vides

Ajoute un message quand aucun module n’existe et un message distinct quand des modules existent mais qu’aucune note n’a été saisie.

**Vérification attendue** — Les deux situations affichent des instructions différentes. Le message disparaît après le premier ajout concerné.

## Exercice 10 — Ajouter une confirmation de suppression

Affiche une confirmation avant de supprimer une note. Mentionne la note ou son module dans le message.

**Vérification attendue** — Annuler garde la note et n’envoie aucune requête `DELETE`. Confirmer envoie une seule requête.
