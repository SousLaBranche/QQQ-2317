import { useState } from "react";
import { ArrowLeft, ArrowRight, Clock, Users } from "lucide-react";
import { products, type Product } from "../../catalog";
import { moments, recettes, type Moment, type Recette } from "../../degustation";

const productOf = (recette: Recette) => products.find((product) => product.id === recette.productId);

export function RecettesApercu() {
  return (
    <section className="recettes-apercu shell" aria-labelledby="recettes-apercu-title">
      <div className="section-heading">
        <div>
          <div className="eyebrow green">DU POT À L’ASSIETTE</div>
          <h2 id="recettes-apercu-title">Et si on cuisinait avec ?</h2>
        </div>
        <a className="text-link" href="/recettes">Toutes les idées recettes <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="recettes-apercu-grid">
        {recettes.slice(0, 3).map((recette) => (
          <a key={recette.id} className="recette-teaser" href={`/recettes#${recette.id}`}>
            <img src={productOf(recette)?.image} alt="" width={600} height={600} loading="lazy" />
            <span className="recette-meta"><Clock size={14} aria-hidden="true" /> {recette.time}</span>
            <h3>{recette.name}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}

export function RecettesPage({ onDiscover }: { onDiscover: (product: Product) => void }) {
  const [moment, setMoment] = useState<Moment | null>(null);
  return (
    <section className="recettes shell" aria-labelledby="recettes-title">
      <a className="syrup-guide-back" href="/#collection"><ArrowLeft size={16} aria-hidden="true" /> Retour à la boutique</a>
      <div className="syrup-guide-heading">
        <div className="eyebrow green"><span className="tiny-line" /> DU POT À L’ASSIETTE</div>
        <h1 id="recettes-title">Idées recettes</h1>
        <p>Des préparations simples pour savourer les confitures et les sirops de Céline. Les quantités sont un point de départ : ajustez-les à votre goût.</p>
      </div>
      <fieldset className="moment-chips" aria-label="Filtrer les recettes par moment">
        <button aria-pressed={!moment} onClick={() => setMoment(null)}>Toutes</button>
        {moments.map(({ id, label }) => (
          <button key={id} aria-pressed={moment === id} onClick={() => setMoment(id)}>{label}</button>
        ))}
      </fieldset>
      <div className="recettes-list">
        {recettes.filter((recette) => !moment || recette.moment === moment).map((recette) => {
          const product = productOf(recette);
          if (!product) return null;
          return (
            <article key={recette.id} id={recette.id} className="recette">
              <button className="recette-product" onClick={() => onDiscover(product)} aria-label={`Voir le produit ${product.name}`}>
                <img src={product.image} alt="" width={600} height={600} loading="lazy" />
                <span>Voir le produit <ArrowRight size={14} aria-hidden="true" /></span>
              </button>
              <div>
                <h2>{recette.name}</h2>
                <p className="recette-meta">
                  <Clock size={14} aria-hidden="true" /> {recette.time}
                  <Users size={14} aria-hidden="true" /> {recette.serves}
                </p>
                <div className="recette-body">
                  <div>
                    <h3>Il vous faut</h3>
                    <ul>{recette.ingredients.map((line) => <li key={line}>{line}</li>)}</ul>
                  </div>
                  <div>
                    <h3>Préparation</h3>
                    <ol>{recette.steps.map((line) => <li key={line}>{line}</li>)}</ol>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
