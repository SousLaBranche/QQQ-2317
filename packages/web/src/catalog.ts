export type Product = {
  id: string;
  name: string;
  category: "confitures" | "sirops";
  price: number;
  price100g?: number;
  kind?: "gelée";
  size: string;
  note: string;
  // Communiqués par Aaron, à faire valider par Céline. Absent = à demander à Céline.
  ingredients?: string;
  image?: string;
  imageFit?: "contain";
  generated?: boolean;
  color: string;
};
export const products: Product[] = [
  {
    id: "gelee-cafe-bourbon-pointu",
    name: "Gelée de café Bourbon Pointu",
    category: "confitures",
    kind: "gelée",
    price: 750,
    price100g: 1450,
    size: "60 g",
    note: "Le café Bourbon Pointu et la vanille Bourbon réunis dans une gelée à savourer sur une brioche ou avec un dessert.",
    image: "/images/gelee-cafe-bourbon-pointu-titre-noir.webp",
    generated: true,
    color: "#e9decb",
  },
  {
    id: "patate",
    name: "Crème de patate douce violette",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "La douceur, dans une couleur inattendue.",
    ingredients: "patate douce violette, sucre de canne, eau, citron galet, vanille",
    image: "/images/patate-style-coffrets.webp",
    generated: true,
    color: "#dcd1df",
  },
  {
    id: "mangue",
    name: "Mangue passion",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Une rencontre ensoleillée et pleine de caractère.",
    ingredients: "mangue, fruit de la passion, sucre de canne, eau",
    image: "/images/mangue-style-coffrets.webp",
    generated: true,
    color: "#eddfb4",
  },
  {
    id: "citron",
    name: "Citron",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Une touche de soleil à l’heure du petit-déjeuner.",
    ingredients: "citron, sucre de canne, eau",
    image: "/images/citron-style-coffrets.webp",
    generated: true,
    color: "#e4e5c7",
  },
  {
    id: "banane",
    name: "Banane passion",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Un duo gourmand aux accents tropicaux.",
    ingredients: "banane, fruit de la passion, sucre de canne, eau",
    image: "/images/banane-style-coffrets.webp",
    generated: true,
    color: "#e9ddbd",
  },
  {
    id: "ananas",
    name: "Ananas mangue papaye",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Trois fruits, une invitation au voyage.",
    ingredients: "ananas, mangue, papaye, sucre de canne, eau",
    image: "/images/ananas-style-coffrets.webp",
    generated: true,
    color: "#e8d2b8",
  },
  {
    id: "faham",
    name: "Faham",
    category: "sirops",
    price: 1500,
    size: "100 ml",
    note: "Une saveur à découvrir, tout simplement.",
    ingredients: "eau, faham, sucre de canne",
    image: "/images/faham-titre-agrandi.webp",
    generated: true,
    color: "#d5ded1",
  },
  {
    id: "fleur-jaune",
    name: "Fleur jaune",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une parenthèse florale dans votre verre.",
    ingredients: "eau, fleurs jaunes, sucre de canne",
    image: "/images/fleur-jaune-style-coffrets.webp",
    generated: true,
    color: "#eee0b4",
  },
  {
    id: "clitoria",
    name: "Fleur Bleuet",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Un sirop aux notes florales à découvrir.",
    image: "/images/fleur-bleuet-style-coffrets.webp",
    generated: true,
    color: "#d8dce9",
  },
  {
    id: "ail-gingembre",
    name: "Sirop ail gingembre curcuma",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Trois plantes, une association pleine de caractère !\n\nUne association de trois ingrédients emblématiques de la tradition végétale. L'ail, le gingembre et le curcuma sont appréciés pour leur richesse en composés naturels, notamment l'allicine, les gingérols et les curcuminoïdes.",
    ingredients: "eau, ail, gingembre, curcuma, sucre de canne",
    image: "/images/ail-gingembre-style-coffrets.webp",
    generated: true,
    color: "#e7d8be",
  },
  {
    id: "ail",
    name: "Ail",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une recette qui sort des sentiers battus.",
    ingredients: "eau, ail, sucre de canne",
    image: "/images/ail-style-coffrets.webp",
    generated: true,
    color: "#e5e1d5",
  },
  {
    id: "bissap",
    name: "Bissap",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une escapade aux notes florales.",
    ingredients: "eau, bissap, sucre de canne",
    image: "/images/bissap-style-coffrets.webp",
    generated: true,
    color: "#e3cdd0",
  },
  {
    id: "nigelle",
    name: "Nigelle",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une saveur singulière pour les curieux.",
    ingredients: "eau, nigelle, sucre de canne",
    image: "/images/nigelle-style-coffrets.webp",
    generated: true,
    color: "#dbd7cf",
  },
  {
    id: "orthosiphon",
    name: "Orthosiphon",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une découverte végétale à savourer.",
    ingredients: "eau, orthosiphon, sucre de canne",
    image: "/images/orthosiphon-style-coffrets.webp",
    generated: true,
    color: "#dbe0d0",
  },
];
// Keep the original IDs for the 60 g pots so existing carts still work.
export const productFormats = new Map(
  products.map((product) => [
    product.id,
    product.category === "confitures"
      ? [product, { ...product, id: `${product.id}-100g`, size: "100 g", price: product.price100g ?? 750 }]
      : [product],
  ]),
);
export const purchasableProducts = Array.from(productFormats.values()).flat();
export const money = (cents: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(cents / 100);
