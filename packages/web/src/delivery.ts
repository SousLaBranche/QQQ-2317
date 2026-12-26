export const DELIVERY_EXPANSION = "La livraison sera bientôt disponible dans toutes les communes de La Réunion.";

export const deliveryZones = [
  { code: "97412", name: "Saint-Joseph", fee: 500 },
  { code: "97416", name: "Saint-Pierre", fee: 500 },
  { code: "97405", name: "Petite-Île", fee: null },
];

export const DELIVERY_LOCATIONS = new Intl.ListFormat("fr").format(deliveryZones.map((zone) => zone.name));
