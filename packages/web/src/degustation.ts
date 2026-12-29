// Idées de dégustation : suggestions d’usage, jamais d’ingrédients supposés ni d’allégations de santé.
export const moments = [
  { id: "matin", label: "Au petit-déjeuner" },
  { id: "dessert", label: "Au goûter, en dessert" },
  { id: "verre", label: "Dans un verre" },
  { id: "cuisine", label: "En cuisine" },
] as const;
export type Moment = (typeof moments)[number]["id"];

export const tastings: Record<string, { moment: Moment; quality?: string; serving: string }> = {
  "gelee-cafe-bourbon-pointu": {
    moment: "dessert",
    serving: "Déposez-en une cuillère sur une brioche tiède ou une boule de glace à la vanille.",
  },
  patate: {
    moment: "dessert",
    serving: "Étalez-la sur une brioche dorée ou glissez-la dans une crêpe.",
  },
  mangue: {
    moment: "matin",
    serving: "Mélangez-en une cuillère dans un yaourt nature, ou tartinez-la sur du pain grillé.",
  },
  citron: {
    moment: "matin",
    serving: "Essayez-la sur une tartine beurrée ou avec un fromage frais.",
  },
  banane: {
    moment: "dessert",
    serving: "Garnissez-en une crêpe encore chaude ou un gâteau roulé.",
  },
  ananas: {
    moment: "matin",
    serving: "Servez-la avec un fromage blanc ou sur une tranche de pain de mie grillée.",
  },
  faham: {
    moment: "verre",
    quality: "Une saveur florale qui change des sirops fruités.",
    serving: "Essayez-le avec de l’eau pétillante et des glaçons pour laisser ressortir son parfum.",
  },
  "fleur-jaune": {
    moment: "verre",
    quality: "Un sirop à découvrir pour ses notes florales.",
    serving: "Versez-en un filet sur une salade de fruits ou dans une limonade maison.",
  },
  clitoria: {
    moment: "verre",
    quality: "Une touche florale pour varier les boissons sans alcool.",
    serving: "Servez-le dans un verre transparent avec de l’eau pétillante et des glaçons.",
  },
  "ail-gingembre": {
    moment: "cuisine",
    quality: "Le caractère de l’ail rencontre le piquant du gingembre et les notes terreuses du curcuma.",
    serving: "Essayez-en un filet dans une marinade ou une vinaigrette au citron.",
  },
  ail: {
    moment: "cuisine",
    quality: "Un contraste sucré-salé qui met en valeur le goût de l’ail.",
    serving: "Badigeonnez-en des légumes rôtis ou ajoutez-en à une sauce au yaourt.",
  },
  bissap: {
    moment: "verre",
    quality: "Des notes florales et acidulées qui rappellent l’hibiscus.",
    serving: "Allongez-le d’eau bien fraîche et ajoutez quelques feuilles de menthe.",
  },
  nigelle: {
    moment: "cuisine",
    quality: "Un profil épicé qui change des parfums classiques.",
    serving: "Essayez-en un filet dans une vinaigrette, avec du citron et de l’huile d’olive.",
  },
  orthosiphon: {
    moment: "verre",
    quality: "Des notes végétales pour qui aime les saveurs herbacées.",
    serving: "Goûtez-le dilué dans de l’eau fraîche ou ajoutez-en un trait à un thé glacé.",
  },
};

export type Recette = {
  id: string;
  name: string;
  productId: string;
  moment: Moment;
  time: string;
  serves: string;
  ingredients: string[];
  steps: string[];
};

export const recettes: Recette[] = [
  {
    id: "bissap-petillant",
    name: "Bissap pétillant à la menthe",
    productId: "bissap",
    moment: "verre",
    time: "5 min",
    serves: "2 verres",
    ingredients: ["4 c. à soupe de sirop de bissap", "40 cl d’eau pétillante bien fraîche", "Quelques feuilles de menthe", "Des glaçons"],
    steps: ["Répartissez les glaçons et la menthe dans deux verres.", "Versez deux cuillères de sirop dans chacun.", "Allongez d’eau pétillante, remuez et goûtez avant d’ajouter du sirop."],
  },
  {
    id: "brioche-patate-douce",
    name: "Brioche dorée, crème de patate douce violette",
    productId: "patate",
    moment: "dessert",
    time: "10 min",
    serves: "2 personnes",
    ingredients: ["4 tranches de brioche", "1 œuf", "10 cl de lait", "Une noix de beurre", "4 c. à café de crème de patate douce violette"],
    steps: ["Battez l’œuf avec le lait.", "Trempez rapidement les tranches de brioche.", "Faites-les bien dorer au beurre des deux côtés.", "Servez avec la crème de patate douce par-dessus."],
  },
  {
    id: "yaourt-mangue-passion",
    name: "Yaourt croquant mangue passion",
    productId: "mangue",
    moment: "matin",
    time: "5 min",
    serves: "2 personnes",
    ingredients: ["2 yaourts nature", "4 c. à café de confiture mangue passion", "4 c. à soupe de granola"],
    steps: ["Versez les yaourts dans deux bols.", "Ajoutez la confiture et mélangez à peine, pour garder des rubans.", "Parsemez de granola juste avant de servir."],
  },
  {
    id: "legumes-rotis-ail",
    name: "Légumes rôtis laqués à l’ail",
    productId: "ail",
    moment: "cuisine",
    time: "45 min",
    serves: "4 personnes",
    ingredients: ["800 g de carottes et de courge", "2 c. à soupe d’huile d’olive", "2 c. à soupe de sirop d’ail", "Sel et poivre"],
    steps: ["Préchauffez le four à 200 °C.", "Coupez les légumes en morceaux de même taille, puis mélangez-les avec l’huile, le sel et le poivre.", "Enfournez 30 minutes environ.", "Badigeonnez de sirop et remettez 5 minutes au four, en surveillant : le sucre colore vite."],
  },
  {
    id: "coupe-cafe-bourbon",
    name: "Coupe vanille et café Bourbon Pointu",
    productId: "gelee-cafe-bourbon-pointu",
    moment: "dessert",
    time: "5 min",
    serves: "2 personnes",
    ingredients: ["4 boules de glace à la vanille", "4 c. à café de gelée de café Bourbon Pointu", "2 biscuits sablés"],
    steps: ["Répartissez la glace dans deux coupes.", "Déposez la gelée par petites touches.", "Émiettez les sablés dessus et servez aussitôt."],
  },
  {
    id: "vinaigrette-ail-gingembre",
    name: "Vinaigrette citron, ail et gingembre",
    productId: "ail-gingembre",
    moment: "cuisine",
    time: "5 min",
    serves: "4 personnes",
    ingredients: ["3 c. à soupe d’huile d’olive", "1 c. à soupe de jus de citron", "1 c. à soupe de sirop ail gingembre curcuma", "Sel et poivre"],
    steps: ["Mélangez le jus de citron, le sirop, le sel et le poivre.", "Versez l’huile en filet en fouettant.", "Servez sur une salade croquante ou des crudités."],
  },
];
