import { money } from "../../catalog";
import { DELIVERY_EXPANSION, deliveryZones } from "../../delivery";

export function DeliveryMethod() {
  return (
    <p>
      Le forfait de livraison dépend de la commune, pas du kilométrage ni du nombre d’articles.
      Si le forfait est affiché, le panier l’ajoute au sous-total des produits. Céline confirme le tarif et le créneau selon la tournée.
    </p>
  );
}

export function DeliveryGuide() {
  return (
    <details className="delivery-guide shell" id="bareme-livraison">
      <summary>Livraison locale : communes et tarifs</summary>
      <div className="delivery-guide-body">
        <DeliveryMethod />
        <section className="delivery-table-wrap" aria-label="Communes desservies">
          <table className="delivery-table">
            <caption>Forfaits indicatifs de livraison locale</caption>
            <thead>
              <tr><th scope="col">Commune</th><th scope="col">Livraison</th></tr>
            </thead>
            <tbody>
              {deliveryZones.map((zone) => (
                <tr key={zone.code}><th scope="row">{zone.name}</th><td>{zone.fee === null ? "À confirmer" : money(zone.fee)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
        <p>{DELIVERY_EXPANSION}</p>
      </div>
    </details>
  );
}
