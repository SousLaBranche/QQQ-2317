import { useEffect, useRef, useState } from "react";
import { ArrowRight, Gift, Plus, SlidersHorizontal, X } from "lucide-react";
import { money } from "../../catalog";
import { buildCoffret, coffrets, flavor, jams, syrups, type Coffret, type CoffretLine } from "../../coffrets";

function CoffretBuilder({ model, onClose, onAdd }: {
  model: Coffret;
  onClose: () => void;
  onAdd: (line: CoffretLine) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [ids, setIds] = useState([...model.defaultIds]);
  const line = buildCoffret(model, ids);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  return (
    <dialog ref={dialog} className="coffret-builder" aria-labelledby="coffret-builder-title" onCancel={(event) => { event.preventDefault(); close(); }}>
      <button className="close-dialog" aria-label="Fermer la personnalisation" onClick={close}><X /></button>
      <div className="eyebrow"><Gift size={17} aria-hidden="true" /> À COMPOSER</div>
      <h2 id="coffret-builder-title">Personnaliser mon coffret</h2>
      <p>{model.name} · {ids.length === 3 ? "Deux pots et un sirop" : "Un pot et un sirop"}</p>
      <form onSubmit={(event) => { event.preventDefault(); if (line) { onAdd(line); close(); } }}>
        {ids.map((id, index) => {
          const isSyrup = index === ids.length - 1;
          return (
            <label key={index}>
              {isSyrup ? "Sirop" : ids.length === 3 ? `Pot ${index + 1} — saveur et format` : "Pot — saveur et format"}
              <select value={id} onChange={(event) => setIds((old) => old.map((value, slot) => slot === index ? event.target.value : value))}>
                {(isSyrup ? syrups : jams).map((product) => (
                  <option key={product.id} value={product.id}>{flavor(product)} · {money(product.price)}</option>
                ))}
              </select>
            </label>
          );
        })}
        {line && (
          <div className="coffret-current-price" aria-live="polite" aria-atomic="true">
            <span>Total du coffret <strong>{money(line.price)}</strong></span>
            <small>Dont {money(model.giftFee)} pour la boîte cadeau et sa préparation. Livraison non comprise.</small>
          </div>
        )}
        <button className="button forest" disabled={!line}><Plus size={18} aria-hidden="true" /> Ajouter au panier</button>
      </form>
    </dialog>
  );
}

export function Coffrets({ onAdd }: { onAdd: (line: CoffretLine) => void }) {
  const [editing, setEditing] = useState<Coffret | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  function edit(coffret: Coffret, trigger: HTMLButtonElement) {
    opener.current = trigger;
    setEditing(coffret);
  }
  function close() {
    setEditing(null);
    opener.current?.focus();
  }
  return (
    <section id="coffrets" className="coffrets" aria-labelledby="coffrets-title">
      <div className="shell">
        <div className="coffrets-intro">
          <div>
            <div className="eyebrow"><Gift size={18} aria-hidden="true" /> DES SAVEURS À OFFRIR</div>
            <h2 id="coffrets-title">Les coffrets de Céline</h2>
            <p>Choisissez un coffret prêt à offrir ou personnalisez-le avec vos confitures et sirops préférés.</p>
          </div>
          <button className="button forest" onClick={(event) => edit(coffrets[0], event.currentTarget)}>Composer mon coffret <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
        <div className="coffrets-grid">
          {coffrets.map((coffret) => {
            const line = buildCoffret(coffret, coffret.defaultIds);
            if (!line) return null;
            return (
              <article key={coffret.id} className={`coffret-card ${coffret.id}`}>
                <img src={coffret.image} alt={`Illustration du coffret ${coffret.name}`} width={572} height={752} loading="lazy" />
                <div className="coffret-card-copy">
                  <div className="eyebrow">{coffret.label}</div>
                  <div className="coffret-card-title"><h3>{coffret.name}</h3><strong>{money(line.price)}</strong></div>
                  <ul>{line.contents.map((product) => <li key={product.id}>{flavor(product)}</li>)}</ul>
                  <div className="coffret-actions">
                    <button className="button forest" aria-label={`Ajouter le coffret ${coffret.name} au panier`} onClick={() => onAdd(line)}><Plus size={16} aria-hidden="true" /> Ajouter au panier</button>
                    <button className="coffret-edit" aria-label={`Personnaliser le coffret ${coffret.name}`} onClick={(event) => edit(coffret, event.currentTarget)}><SlidersHorizontal size={16} aria-hidden="true" /> Personnaliser</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="coffrets-note">Visuels d’illustration · Prix hors livraison</p>
      </div>
      {editing && <CoffretBuilder model={editing} onClose={close} onAdd={onAdd} />}
    </section>
  );
}
