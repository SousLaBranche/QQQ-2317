---
name: ajouter-produit
description: Ajouter une confiture, une gelée ou un sirop à la boutique Les Secrets de Céline, avec prix, formats, photo et textes partout où il faut. À utiliser aussi pour retirer un produit ou changer un prix.
---

# Ajouter un produit

## 1. Réunir les informations

Il faut : le nom, le type (confiture, gelée ou sirop), le prix de chaque format et une photo. Demander en une seule fois ce qui manque. Ne rien inventer, surtout ni prix, ni ingrédient, ni bienfait santé.

## 2. Ajouter au catalogue

Dans `packages/web/src/catalog.ts`, copier un produit du même type et l'adapter.

- `id` : court, sans accent, unique, définitif.
- `price` : en centimes (4,50 € = `450`).
- Confiture ou gelée : `category: "confitures"`, `price` est le prix du pot de 60 g. Le pot de 100 g est créé tout seul à 7,50 €, sauf si `price100g` donne un autre prix.
- Gelée : ajouter `kind: "gelée"`.
- Sirop : `category: "sirops"`, un seul format.
- `image` : déposer le fichier dans `packages/web/public/images`, puis écrire `/images/nom.webp`. `generated: true` si le visuel est reconstitué, rien si c'est une vraie photo.

## 3. Compléter les autres endroits

Chercher où un produit du même type est cité, car ces listes ne se remplissent pas toutes seules :

```bash
grep -rnE "\bcitron\b|\bnigelle\b" packages/web/src
```

- **Texte de dégustation** : liste `tastings`. Sans lui, un sirop n'apparaît pas dans le Guide des sirops et rien ne le signale.
- **Produits phares** (`featuredIds` dans `boutique.tsx`) et **coffrets par défaut** (`coffrets.ts`) : seulement si Aaron le demande. Le nouveau produit est déjà proposé dans les coffrets personnalisés.
- **`design.md`** : mettre à jour le nombre de produits et les prix.

## 4. Vérifier dans un navigateur

Lancer `bun run dev`, puis contrôler à 390 px et 1440 px :

- la carte, la photo et la fiche ;
- le prix de chaque format, dans la fiche et dans le panier ;
- la recherche ;
- le Guide des sirops, pour un sirop ;
- le coffret personnalisé.

## Retirer un produit ou changer un prix

- **Retirer** : chercher son `id` avec `grep` et enlever chaque mention. S'il est dans un coffret par défaut, demander à Aaron par quoi le remplacer, sinon le coffret ne marche plus.
- **Changer un prix** : le modifier dans `catalog.ts`, puis chercher l'ancien prix dans `design.md` et les textes du site.
