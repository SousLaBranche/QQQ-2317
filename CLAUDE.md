# Les Secrets de Céline

Boutique en ligne de confitures, gelée, sirops et coffrets artisanaux de La Réunion. Aaron s'occupe du site ; Céline fabrique et vend les produits. Le site a été créé avec Runable.

## Travailler avec Aaron

- Répondre en français, avec des mots simples.
- Vérifier avant d'affirmer. Le contredire clairement s'il se trompe. Dire ce qui est inconnu au lieu de le supposer.

## Apparence

- Lire `design.md` avant tout changement visuel. Il décrit le style en place.
- Version de référence : le thème beige avec les photos et étiquettes d'origine, plus les recettes et l'aide à la commande (commit `76e2989` de la PR 1). Aaron l'a jugée parfaite et veut la garder.
- Pas d'images 3D : Aaron les a refusées, elles ne font pas professionnel.
- Ne pas refaire les étiquettes, les photos ou la mise en page sans demande d'Aaron.

## Contenu

- Ne jamais inventer ingrédients, allergènes, dates, conservation, provenance, certification ou adresse. Demander à Céline par Aaron.
- Aucune allégation de santé, surtout pour les sirops de plantes. Les textes `botanicalDrafts` de `syrup-guide.tsx` sont des brouillons, visibles en développement seulement : ne pas les publier.
- Un visuel reconstitué garde `generated: true`, qui affiche la mention « Visuel reconstitué ».

## Code

- Tout le site est dans `packages/web`. `packages/mobile` et `packages/desktop` sont des modèles Runable vides.
- Produits et prix, en centimes : `packages/web/src/catalog.ts`. Coffrets : `coffrets.ts`. Livraison : `delivery.ts`.
- Ne pas modifier les fichiers dont le nom, ou le dossier, commence par `__` : ils appartiennent à Runable et `bun run lint` refuse le changement.
- Ne pas renommer les commandes de `package.json` : le déploiement de Runable en dépend.
- Images dans `packages/web/public/images`, appelées par `/images/nom.webp`.
- Ne pas changer l'`id` d'un produit : les paniers enregistrés chez les clients l'utilisent.
- Le paiement SumUp est coupé exprès (`newCheckoutsEnabled = false` dans `shop.ts`), car il ne compte ni la livraison ni les coffrets. Ne pas le rallumer sans l'accord d'Aaron.

## Vérifier

- `bun run dev` lance le site.
- `.claude/hooks/verifier.sh` contrôle le style et les types à la fin de chaque travail. On peut aussi le lancer à la main : `echo '{}' | .claude/hooks/verifier.sh`.
- Ne pas se fier à `bun run typecheck` : côté site, il ne lit aucun fichier, et il échoue à cause du modèle mobile.
- Il n'y a pas de tests. Après un changement visible, ouvrir le site dans un navigateur à 390 px et 1440 px et essayer le panier.
