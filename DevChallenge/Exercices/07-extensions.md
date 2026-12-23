# Extensions du challenge

Choisis une extension et documente les décisions prises. Réutilise les fonctions et les tests des étapes précédentes.

## Exercice 31 — Filtrer par trimestre

Ajoute un filtre qui sélectionne les modules et notes d’un trimestre. Prévois une option « Tous ».

**Vérification attendue** — Le trimestre 2 montre Web pour le jeu de référence. « Tous » réaffiche les trois modules.

## Exercice 32 — Rechercher un module

Ajoute une recherche par fragment de nom. Ignore la casse et définis comment les accents doivent être traités.

**Vérification attendue** — `web` retrouve Web. Un terme absent affiche un résultat vide clair. Effacer la recherche restaure la liste entière.

## Exercice 33 — Calculer des statistiques par module

Affiche le nombre de notes, le minimum et le maximum. Définis ce que chaque champ affiche quand aucune note n’existe.

**Vérification attendue** — Maths affiche `2` notes, un minimum de `4` et un maximum de `6`. Un module vide affiche un effectif `0` et aucun minimum ni maximum numérique.

## Exercice 34 — Exporter une sélection en CSV

Exporte les notes visibles avec des en-têtes stables. Préserve les accents et échappe les guillemets ou séparateurs présents dans un nom de module.

**Vérification attendue** — Exporter le trimestre 2 produit l’en-tête suivi de la seule note de Web. Un nom contenant des guillemets reste lisible dans une seule cellule.

## Exercice 35 — Réaliser une revue de livraison

Choisis une extension réalisée et rédige une courte note de livraison. Indique le changement, les étapes de vérification et les limites restantes.

**Vérification attendue** — Un autre membre de l’équipe peut suivre la note et retrouver le même résultat avec une base de test.
