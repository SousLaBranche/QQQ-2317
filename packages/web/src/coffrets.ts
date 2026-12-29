import { purchasableProducts, type Product } from "./catalog";

export type Coffret = {
  id: string;
  name: string;
  label: string;
  image: string;
  defaultIds: readonly string[];
  giftFee: number;
};

export const coffrets: readonly Coffret[] = [
  { id: "duo-soleil", name: "Duo Soleil", label: "Le petit cadeau", image: "/images/coffret-duo-soleil-confitures.webp", defaultIds: ["mangue", "fleur-jaune"], giftFee: 240 },
  { id: "gouter-creole", name: "Goûter Créole", label: "Le coffret à l’honneur", image: "/images/coffret-gouter-creole-confitures.webp", defaultIds: ["ananas-100g", "patate", "bissap"], giftFee: 390 },
  { id: "signature-celine", name: "Signature Céline", label: "Le duo signature", image: "/images/coffret-signature-celine-confitures.webp", defaultIds: ["banane-100g", "faham"], giftFee: 440 },
];

export const jams = purchasableProducts.filter((product) => product.category === "confitures");
export const syrups = purchasableProducts.filter((product) => product.category === "sirops");
const byId = new Map(purchasableProducts.map((product) => [product.id, product]));

export type CoffretLine = {
  id: string;
  name: string;
  image: string;
  price: number;
  contents: Product[];
  personalized: boolean;
};

export const flavor = (product: Product) => `${product.category === "sirops" ? "Sirop " : ""}${product.name} (${product.size})`;

export function buildCoffret(coffret: Coffret, ids: readonly string[]): CoffretLine | undefined {
  if (ids.length !== coffret.defaultIds.length) return;
  const products = ids.map((id) => byId.get(id));
  if (!products.every((product, index): product is Product => product?.category === (index === ids.length - 1 ? "sirops" : "confitures"))) return;
  const canonical = [...ids.slice(0, -1).sort(), ids[ids.length - 1]].join(":");
  const defaultKey = [...coffret.defaultIds.slice(0, -1).sort(), coffret.defaultIds[coffret.defaultIds.length - 1]].join(":");
  const personalized = canonical !== defaultKey;
  return {
    id: `coffret:${coffret.id}:${canonical}`,
    name: `Coffret ${coffret.name}${personalized ? " personnalisé" : ""}`,
    price: coffret.giftFee + products.reduce((total, product) => total + product.price, 0),
    contents: products,
    image: coffret.image,
    personalized,
  };
}

export function resolveCartItem(id: string): Product | CoffretLine | undefined {
  if (!id.startsWith("coffret:")) return byId.get(id);
  const [, model, ...ids] = id.split(":");
  const coffret = coffrets.find((entry) => entry.id === model);
  const item = coffret && buildCoffret(coffret, ids);
  return item?.id === id ? item : undefined;
}
