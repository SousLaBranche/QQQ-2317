import { ArrowLeft, ArrowRight } from "lucide-react";
import { products, type Product } from "../../catalog";

const tastings: Record<string, { quality: string; serving: string }> = {
  faham: {
    quality: "Une saveur florale qui change des sirops fruités.",
    serving: "Essayez-le avec de l’eau pétillante et des glaçons pour laisser ressortir son parfum.",
  },
  "fleur-jaune": {
    quality: "Un sirop à découvrir pour ses notes florales.",
    serving: "Versez-en un filet sur une salade de fruits ou dans une limonade maison.",
  },
  clitoria: {
    quality: "Une touche florale pour varier les boissons sans alcool.",
    serving: "Servez-le dans un verre transparent avec de l’eau pétillante et des glaçons.",
  },
  "ail-gingembre": {
    quality: "Le caractère de l’ail rencontre le piquant du gingembre et les notes terreuses du curcuma.",
    serving: "Essayez-en un filet dans une marinade ou une vinaigrette au citron.",
  },
  ail: {
    quality: "Un contraste sucré-salé qui met en valeur le goût de l’ail.",
    serving: "Badigeonnez-en des légumes rôtis ou ajoutez-en à une sauce au yaourt.",
  },
  bissap: {
    quality: "Des notes florales et acidulées qui rappellent l’hibiscus.",
    serving: "Allongez-le d’eau bien fraîche et ajoutez quelques feuilles de menthe.",
  },
  nigelle: {
    quality: "Un profil épicé qui change des parfums classiques.",
    serving: "Essayez-en un filet dans une vinaigrette, avec du citron et de l’huile d’olive.",
  },
  orthosiphon: {
    quality: "Des notes végétales pour qui aime les saveurs herbacées.",
    serving: "Goûtez-le dilué dans de l’eau fraîche ou ajoutez-en un trait à un thé glacé.",
  },
};

declare const __SHOW_GUIDE_DRAFTS__: boolean;

// Client-supplied copy for review in the development preview only.
const botanicalDrafts: Partial<Record<string, { title: string; description: string }>> = __SHOW_GUIDE_DRAFTS__ ? {
  "ail-gingembre": {
    title: "Sirop ail, gingembre & curcuma",
    description: "Une association végétale traditionnellement appréciée pour le confort digestif. Le gingembre est étudié pour son intérêt contre les nausées, tandis que l'ail et le curcuma contiennent des composés antioxydants. Un trio naturel qui accompagne une routine bien-être.",
  },
  ail: {
    title: "Sirop d'ail",
    description: "L'ail est particulièrement étudié pour son intérêt dans le maintien de la santé cardiovasculaire. Ses composés soufrés, notamment l'allicine, font l'objet de recherches sur la tension artérielle et certains paramètres métaboliques. Un ingrédient traditionnel reconnu pour sa richesse naturelle.",
  },
  nigelle: {
    title: "Sirop de nigelle",
    description: "La nigelle est étudiée pour son intérêt potentiel sur l'équilibre glycémique et certains paramètres cardiovasculaires. Elle contient notamment de la thymoquinone, un composé aux propriétés antioxydantes et anti-inflammatoires étudiées. Une graine traditionnelle au potentiel botanique remarquable.",
  },
  orthosiphon: {
    title: "Sirop d'orthosiphon",
    description: "L'orthosiphon, également appelé thé de Java, est traditionnellement utilisé pour favoriser l'élimination urinaire. Il accompagne traditionnellement le drainage et l'élimination de l'eau par les urines. Une plante reconnue dans la phytothérapie traditionnelle pour le confort urinaire.",
  },
  faham: {
    title: "Sirop de Faham",
    description: "Le Faham est une orchidée emblématique de La Réunion, traditionnellement utilisée dans les préparations créoles pour le confort digestif et respiratoire. Ses composés aromatiques, notamment les coumarines, lui confèrent son parfum caractéristique. Un véritable héritage végétal réunionnais.",
  },
  "fleur-jaune": {
    title: "Sirop de fleur jaune",
    description: "La fleur jaune réunionnaise (Hypericum lanceolatum) est une plante traditionnellement appréciée dans la pharmacopée créole. Elle contient des flavonoïdes et des polyphénols étudiés pour leurs propriétés antioxydantes. Une plante du patrimoine local qui met à l'honneur la tradition botanique réunionnaise.",
  },
  clitoria: {
    title: "Sirop de bleuet",
    description: "Le bleuet est une fleur appréciée pour ses pigments naturels et ses composés végétaux. Ses anthocyanes et flavonoïdes présentent une activité antioxydante étudiée en laboratoire. Une préparation florale délicate qui valorise la richesse des plantes.",
  },
} : {};

export function SyrupGuide({ onDiscover }: { onDiscover: (product: Product) => void }) {
  return (
    <section className="syrup-guide shell" id="guide-des-sirops" aria-labelledby="syrup-guide-title">
      <a className="syrup-guide-back" href="/?categorie=sirops#collection">
        <ArrowLeft size={16} aria-hidden="true" /> Retour aux sirops de la boutique
      </a>
      <div className="syrup-guide-heading">
        <div className="eyebrow green"><span className="tiny-line" /> SAVEURS & DÉGUSTATION</div>
        <h1 id="syrup-guide-title">Guide des sirops</h1>
        {__SHOW_GUIDE_DRAFTS__ ? (
          <p><strong>Aperçu éditorial — à vérifier avant publication.</strong> Les études et usages traditionnels mentionnés concernent les plantes elles-mêmes, et non les sirops Les Secrets de Céline. Ils ne démontrent aucun effet de nos sirops sur la santé.</p>
        ) : (
          <p>Découvrez le caractère de chaque sirop et des idées pour le savourer, au verre ou en cuisine.</p>
        )}
      </div>
      <div className="syrup-guide-grid">
        {products.filter((product) => product.category === "sirops").map((product) => {
          const tasting = tastings[product.id];
          const draft = botanicalDrafts[product.id];
          if (!tasting) return null;
          return (
            <article key={product.id} className="syrup-guide-card" style={{ borderInlineStartColor: product.color }}>
              <h3>{draft?.title ?? product.name}</h3>
              {draft ? <p>{draft.description}</p> : (
                <>
                  <p>{tasting.quality}</p>
                  <p><strong>À essayer :</strong> {tasting.serving}</p>
                </>
              )}
              <button type="button" className="syrup-guide-link" onClick={() => onDiscover(product)} aria-label={`Voir la fiche ${product.name}`}>
                Voir le sirop <ArrowRight size={14} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
