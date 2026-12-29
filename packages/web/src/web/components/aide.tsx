import { money } from "../../catalog";
import { DELIVERY_EXPANSION, DELIVERY_LOCATIONS, deliveryZones } from "../../delivery";

const steps = [
  { title: "Remplissez votre panier", text: "Choisissez vos pots, vos sirops ou un coffret, puis votre commune de livraison." },
  { title: "Envoyez-le à Céline", text: "Par téléphone, ou par e-mail avec le détail du panier déjà rédigé pour vous." },
  { title: "Céline vous confirme", text: "Elle valide la commande avec vous et convient du créneau de livraison." },
];

const fees = deliveryZones
  .map((zone) => `${zone.name} : ${zone.fee === null ? "tarif à confirmer" : money(zone.fee)}`)
  .join(" · ");

const questions = [
  { q: "Où livrez-vous, et à quel prix ?", a: `La livraison est proposée à ${DELIVERY_LOCATIONS}. ${fees}. Ces forfaits sont indicatifs : Céline confirme le tarif et le créneau. ${DELIVERY_EXPANSION}` },
  { q: "Puis-je payer en ligne ?", a: "Non, pas pour le moment. Passez commande par téléphone ou par e-mail : Céline vous indiquera comment régler." },
  { q: "Quels formats proposez-vous ?", a: "Les confitures et la gelée existent en pots de 60 g et de 100 g. Les sirops sont en bouteilles de 100 ml." },
  { q: "Puis-je composer mon propre coffret ?", a: "Oui. Choisissez un coffret, puis « Personnaliser » : vous sélectionnez chaque pot et le sirop, et le prix se met à jour." },
  { q: "Où trouver les ingrédients et les allergènes ?", a: "Les ingrédients figurent sur la fiche de la plupart des produits. Pour les allergènes, la conservation ou un ingrédient non indiqué, demandez à Céline avant votre achat, au 06 93 86 73 50 ou par e-mail." },
  { q: "Les photos montrent-elles les vrais produits ?", a: "Ce sont des images d’illustration, créées avec l’aide de l’IA à partir des produits de Céline. La couleur et l’étiquette du pot ou de la bouteille peuvent légèrement varier." },
];

export function CommentCommander() {
  return (
    <section className="commander shell" id="commander" aria-labelledby="commander-title">
      <div className="eyebrow green">SIMPLE ET DIRECT</div>
      <h2 id="commander-title">Comment commander ?</h2>
      <ol>{steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
  );
}

export function Questions() {
  return (
    <section className="questions shell" id="questions" aria-labelledby="questions-title">
      <div>
        <div className="eyebrow green">BON À SAVOIR</div>
        <h2 id="questions-title">Vos questions</h2>
      </div>
      <div>
        {questions.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  );
}
