export type Product = {
  id: string;
  name: string;
  category: "confitures" | "sirops";
  price: number;
  price100g?: number;
  kind?: "gelée";
  size: string;
  note: string;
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
    image: "/images/v2/gelee-cafe-bourbon-pointu.webp",
    generated: true,
    color: "#f7c4ae",
  },
  {
    id: "patate",
    name: "Crème de patate douce violette",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "La douceur, dans une couleur inattendue.",
    image: "/images/v2/patate.webp",
    generated: true,
    color: "#ffc62e",
  },
  {
    id: "mangue",
    name: "Mangue passion",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Une rencontre ensoleillée et pleine de caractère.",
    image: "/images/v2/mangue.webp",
    generated: true,
    color: "#c3a0ea",
  },
  {
    id: "citron",
    name: "Citron",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Une touche de soleil à l’heure du petit-déjeuner.",
    image: "/images/v2/citron.webp",
    generated: true,
    color: "#ffae94",
  },
  {
    id: "banane",
    name: "Banane passion",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Un duo gourmand aux accents tropicaux.",
    image: "/images/v2/banane.webp",
    generated: true,
    color: "#ffc9d6",
  },
  {
    id: "ananas",
    name: "Ananas mangue papaye",
    category: "confitures",
    price: 450,
    size: "60 g",
    note: "Trois fruits, une invitation au voyage.",
    image: "/images/v2/ananas.webp",
    generated: true,
    color: "#6fcfbd",
  },
  {
    id: "faham",
    name: "Faham",
    category: "sirops",
    price: 1500,
    size: "100 ml",
    note: "Une saveur à découvrir, tout simplement.",
    image: "/images/v2/faham.webp",
    generated: true,
    color: "#a9d59b",
  },
  {
    id: "fleur-jaune",
    name: "Fleur jaune",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une parenthèse florale dans votre verre.",
    image: "/images/v2/fleur-jaune.webp",
    generated: true,
    color: "#a6dcf5",
  },
  {
    id: "clitoria",
    name: "Fleur Bleuet",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Un sirop aux notes florales à découvrir.",
    image: "/images/v2/clitoria.webp",
    generated: true,
    color: "#ffd45c",
  },
  {
    id: "ail-gingembre",
    name: "Sirop ail gingembre curcuma",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Trois plantes, une association pleine de caractère !\n\nUne association de trois ingrédients emblématiques de la tradition végétale. L'ail, le gingembre et le curcuma sont appréciés pour leur richesse en composés naturels, notamment l'allicine, les gingérols et les curcuminoïdes.",
    image: "/images/v2/ail-gingembre.webp",
    generated: true,
    color: "#ffb35c",
  },
  {
    id: "ail",
    name: "Ail",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une recette qui sort des sentiers battus.",
    image: "/images/v2/ail.webp",
    generated: true,
    color: "#cdb8ea",
  },
  {
    id: "bissap",
    name: "Bissap",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une escapade aux notes florales.",
    image: "/images/v2/bissap.webp",
    generated: true,
    color: "#8fd6cd",
  },
  {
    id: "nigelle",
    name: "Nigelle",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une saveur singulière pour les curieux.",
    image: "/images/v2/nigelle.webp",
    generated: true,
    color: "#f2d2b4",
  },
  {
    id: "orthosiphon",
    name: "Orthosiphon",
    category: "sirops",
    price: 700,
    size: "100 ml",
    note: "Une découverte végétale à savourer.",
    image: "/images/v2/orthosiphon.webp",
    generated: true,
    color: "#c9e29a",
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
