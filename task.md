# Série de visuels — Céline

- Bissap validé ; générer une version avec SIRET, puis nigelle, orthosiphon, Faham, citron, banane passion, ananas mangue papaye, mangue passion.
- Références : photo ail pour bouteille/emblème, patate douce pour pot, bissap validé pour ambiance.
- Texte : Les Secrets de Céline ; 06 93 86 73 50 ; SIRET : 95127208700010 (transcription de l’étiquette fournie) ; 100 ml sirops, 70 g confitures.
- Ne pas inventer adresse, ingrédients, dates, conservation, provenance ou certification.
- Format carré bord à bord ; préserver photos existantes non sélectionnées.
- Vérifier images puis associer catalogue, fiches, panier ; signaler visuels reconstitués ; build/lint et tests navigateur ; livrer site et fichiers.

Terminé : huit images créées et relues (textes nom/téléphone/SIRET/contenance), catalogue et fiches associés, cadres carrés uniquement pour ces huit nouveaux visuels. Photos non sélectionnées conservées. Mentions discrètes « Visuel reconstitué ». Build et lint réussis ; huit images chargées et carrées, fiche/panier Faham 10 €, mobile sans débordement et zéro erreur navigateur. ZIP des huit PNG disponible.

## Harmonisation complète — terminée

- 13 PNG harmonisés relus : serif classique sur les étiquettes, aucun code/date vertical latéral, DDM de face conservées sur les références concernées.
- 13 JPG intégrés sous /images/*-harmonise.jpg ; retrait des options contain pour supprimer les bandes grises. Site Poppins/Cormorant inchangé.
- Catalogue agrandi : 3 colonnes desktop (images 424 px à 1440 px), 2 tablette, 1 mobile (358 px à 390 px).
- Build et lint réussis. Navigateur : 13 images chargées/carrées, aucune erreur JS ni débordement à 900/390 px ; fiche et panier Faham 10 € vérifiés.
- ZIP : /home/user/Celine-visuels-harmonises.zip (13 PNG).

## Retouches v3

- Mangue passion : pot remis à la taille des autres (scene inchangée).
- Patate douce : scène refaite, plus appétissante, pot à la taille des autres ; textes d’étiquette conservés.
- Hero : nouvelle photo générée (fruits tropicaux, lumière dorée), fichier hero-tropicale.jpg.
- boutique.css supprimé par erreur puis restauré depuis la feuille de styles servie (attention : format normalisé par le navigateur).
- Paiement : SumUp retenu, en attente des clés API de la cliente.

## Tailles harmonisées (v4)

- Référence de taille : pot de la confiture de Citron (grand pot).
- Crème de patate douce et Mangue passion regrandis pour s'aligner sur le pot Citron (même largeur, même hauteur, même ligne de pose).
- Sirops inchangés (validés par la cliente).
- Build et lint OK, 13 visuels chargés sans erreur.

## v5 — alignement des pots, inversion des images, thème beige

- Les 5 pots de confiture ont désormais la même taille, le même cadrage et la même position que le pot Citron (repère : couvercle à 21 % de la hauteur, largeur ~37 %, socle à 69 %, centré). Sirops inchangés.
- Image du hero et image de la section « Les vraies douceurs de Céline » inversées (hero-tropicale.jpg ↔ douceurs-ambiance.jpg), textes alternatifs mis à jour.
- Thème : tout le vert remplacé par une famille beige/or. Surfaces vert forêt → beige #ded1b4, texte foncé #3a3126, accents verts → taupe chaud, or conservé pour les boutons. Contraste rétabli sur les blocs hero, bandeau, contact, toast, pastille et panier.
- Build et lint OK ; vérifié desktop 1440 et mobile 390 (aucun débordement, aucune erreur).