# Les Secrets de Céline — Design

Référence tropicale fournie par la cliente. Boutique web lumineuse, chaleureuse et éditoriale.

Logo officiel fourni par Céline : monogramme floral doré dans l’en-tête, à côté du nom en texte ; logo complet avec signature en bas de page. Palette et mise en page conservées.

## Collection harmonisée — mise à jour validée

Les 14 visuels produits sont reconstitués et signalés comme tels. Étiquettes en une seule famille serif classique, inspirée de Times New Roman ; typographies du site inchangées. Suppression des codes/dates verticaux latéraux, conservation des DDM de face présentes sur les références. Images carrées bord à bord, bouteilles entières, sans bandes grises. Catalogue agrandi : trois colonnes sur grand écran, deux sur tablette et une sur mobile pour mieux lire les étiquettes sans ouvrir la fiche.

Palette effective (thème beige validé par la cliente) : ivoire #faf9f4, beige #ded1b4, texte foncé #3a3126, beige clair #f0eadb, or #ead891. Le vert forêt initial a été entièrement remplacé par le beige ; les accents verts sont passés en taupe chaud. Poppins pour le corps, Cormorant Garamond pour les titres. Hero asymétrique mêlant texte sur beige et recadrage de la référence, explicitement image d’ambiance. Photos de produits uniquement issues des photos réelles fournies. Catalogue aéré, images rectangulaires, coins 8 px, pas d’ombres lourdes. Largeur 1320 px, espacements 24/48/80 px.
Accueil avec navigation, collection filtrable/recherchable, fiches en dialogue, panier latéral persistant, histoire et contact. Responsive mobile. Commandes par téléphone ou e-mail ; la création de nouvelles sessions SumUp est désactivée. Livraison limitée aux communes du barème local.
Catalogue confirmé après dédoublonnage : 5 confitures, au choix en 60 g à 4,50 € ou 100 g à 7,50 €, et une gelée de café Bourbon Pointu en 60 g à 7,50 € ou 100 g à 14,50 € (sélecteur sur la carte et la fiche, lignes séparées au panier), 8 sirops 100 ml à 7 €, sauf Faham 15 €. Aucune allégation de santé ni ingrédients inventés. API oRPC checkout et statut, table commandes. Pages dans src/web/pages ; catalogue partagé dans src/catalog.ts ; procédures dans src/api/routes/shop.ts.

Le lien « Guide des sirops » mène à la page dédiée `/guide-des-sirops`, distincte du catalogue, avec un lien de retour vers les sirops. En production, huit fiches présentent les saveurs et des idées de dégustation. Dans l’aperçu de développement uniquement, sept fiches affichent les textes botaniques transmis, à vérifier avant publication ; le Bissap reste inchangé. Fonds beige clair, filets chauds et titres Cormorant Garamond, deux colonnes sur grand écran et une sur mobile. Chaque fiche ouvre la fiche produit existante sans quitter la page.

Forfaits indicatifs par commune au panier : Saint-Joseph et Saint-Pierre à 5 € ; Petite-Île avec tarif à confirmer auprès de Céline. Extension aux autres communes annoncée. Total recalculé sans frais kilométriques quand un forfait est disponible. Tableau des forfaits sur l’accueil.

## Étiquettes des confitures et des sirops

Les 14 visuels individuels (gelée comprise) utilisent la même police serif grasse, inspirée du pot « Crème Patate Douce » du coffret Goûter Créole. Le titre de l’étiquette Faham est agrandi pour un meilleur équilibre visuel. Sur l’étiquette de la gelée, « Gelée de café » et « Bourbon Pointu » sont en noir ; « Vanille Bourbon » reste en rouge. Le pot individuel reprend l’illustration de patate douce et vanille extraite du coffret, agrandie pour occuper davantage l’étiquette. Le logo La Réunion et le ruban « Fabrication artisanale » sont conservés, sans réintroduire les petites mentions retirées des confitures. Les autres mentions des sirops, les images des coffrets et la typographie du site sont inchangées.

## Produits phares

Ordre des rubriques : Tout découvrir (ouvert par défaut), Les confitures, Les sirops, Produits phares. La sélection Produits phares reste composée de la gelée de café Bourbon Pointu, de la crème de patate douce violette et du sirop ail gingembre curcuma. Les cartes d’origine sont réutilisées avec leurs visuels, formats et tarifs, sans sortir les produits de leurs catégories.

## Identité « lambrequin » (proposition en cours, remplace la palette et les visuels décrits plus haut)

Aaron a donné carte blanche pour refaire les images, les étiquettes et le site. Motif central : la dentelle des toits créoles (lambrequin), présente en haut de chaque étiquette et entre les grandes sections du site (`/images/v2/lambrequin.svg`, utilisé en masque CSS).

- **Couleurs** : mangue #ffc62e, bissap #8c0f35, encre #3d0a1e, goyave #ffc9d6, lagon #8fd6cd, fond blanc. Chaque produit a sa couleur de scène (`color` dans `catalog.ts`).
- **Caractères** : Caprasimo pour les titres, les noms de produits et les étiquettes ; Figtree pour le reste. Fichiers dans `public/fonts` (licence OFL).
- **Étiquettes** : bandeau « Les Secrets de Céline », lambrequin, illustration en papier découpé, nom du produit. Le logo La Réunion, le ruban « Fabrication artisanale », le SIRET et les mentions légales n’y figurent pas : à décider et à compléter avant impression.
- **Images** : rendus 3D de synthèse dans `/images/v2`, à présenter comme des illustrations tant que les nouvelles étiquettes ne sont pas imprimées. Aucun ingrédient ni bienfait ajouté.
- **Accueil** : affiche, envies, gamme complète (4 colonnes, 2 sur mobile), coffrets, gelée en vedette, recettes, histoire, commande, questions, contact. « Tout découvrir » et « Produits phares » restent des onglets.
- **Contenus** : dégustations et recettes dans `src/degustation.ts` ; recettes à essayer par Céline avant publication.

Références étudiées : La Chambre aux Confitures et Sous Chef (organisation), Jammed (une palette et un fruit par parfum), TRIP (entrée par envie), Momofuku Goods et Fly By Jing (recettes à côté des produits).

## Lisibilité web

Fond beige et typographies conservés. Texte principal noir doux et textes secondaires brun-noir, paragraphes à 15 px, petites légendes à 11–13 px. Titres légèrement renforcés. Texte clair conservé sur les boutons et les visuels foncés.

## Brand & Colors

One token set, consumed per platform:

- **Web & desktop**: CSS variables in `packages/web/src/web/styles.css` (desktop loads the web UI).
- **Mobile**: `Colors.light` / `Colors.dark` in `packages/mobile/constants/theme.ts`, read via `useColors()`; `userInterfaceStyle: "automatic"` follows the system light/dark setting.

| Token | Light | Dark | Use |
|-------|-------|------|-----|
| primary | #1F1F1F | #E5E5E5 | Buttons, active tab, accents |
| background | #FFFFFF | #0A0A0A | Page/screen background |
| card | #FFFFFF | #1A1A1A | Cards, surfaces |
| foreground | #171717 | #FAFAFA | Primary text |
| mutedForeground | #737373 | #A3A3A3 | Secondary text |
| border | #E5E5E5 | #262626 | Hairlines |
| destructive | #DC2626 | #EF4444 | Delete / errors |

## Typography

Name the display + body pairing here. Web: set font families in `styles.css` (self-hosted files go in `packages/web/public/fonts/`). Mobile: system font by default; load custom fonts with `useFonts` from `expo-font` and reference them via `Fonts` in `constants/theme.ts`.

## Pages & Screens

List each page/screen, its route file, and what it shows. Example:

- **Web — Home** (`packages/web/src/web/pages/index.tsx`) — what the user sees first.
- **Mobile — Home** (`packages/mobile/app/(tabs)/index.tsx`) — main tab.
- Add web pages under `src/web/pages/` (+ route in `app.tsx`); mobile tabs under `app/(tabs)/`, stack/modal screens under `app/`.

## Key User Flows

1. Describe the primary flow end to end (open → action → result).
2. ...

## Architecture

- **API**: typed oRPC client (`lib/api.ts` in each package) → the backend in `@template/web`. Query/mutation hooks live in `queries/` (one file per feature); pages/screens call them with `@tanstack/react-query`.
- **State/sync**: TanStack Query with optimistic updates for instant-feel interactions.
- **Auth / payments / uploads**: see `skills/app/references/` when those features are needed.

## Coffrets à offrir

Section sur l’accueil entre la collection et l’histoire, accessible depuis la navigation. Trois photos distinctes issues de la maquette validée, tons dorés, bordeaux et vert foncé sur kraft, avec mention « Visuels d’illustration ». Titres Cormorant Garamond, interface Poppins, cartes ivoire séparées par des filets et Goûter Créole mis en avant. Chaque composition est disponible telle quelle ou personnalisable via un dialogue. Les saveurs et formats du catalogue alimentent le configurateur ; le prix recalcule le total des produits et conserve le forfait cadeau propre à chaque modèle. Les coffrets restent des lignes groupées et persistantes dans le panier, avec détail dans l’e-mail de commande. Pas de modification du paiement ni des livraisons.
