import { useState } from 'react';
import { DISH_BY_ID } from '../data/dishes';
import { buildBasket, formatBasketText } from '../engine/basket';
import type { Guests } from '../engine/scale';
import type { Dish } from '../types';

interface Props {
  dishes: Dish[];
  guests: Guests;
  pantry: Set<string>;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function BasketPanel({ dishes, guests, pantry, onRemove, onClear }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  const basket = buildBasket(dishes, guests, pantry);
  const text = formatBasketText(basket);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Liste copiée. Tu peux la coller dans tes notes ou une messagerie.');
    } catch {
      setMessage('Copie impossible sur cet appareil. Sélectionne la liste ci-dessous et copie-la.');
    }
  };

  return (
    <section className="card basket">
      <h2>Mon panier ({dishes.length} plat{dishes.length > 1 ? 's' : ''})</h2>

      <ul className="basket-dishes">
        {dishes.map((d) => (
          <li key={d.id}>
            <span>{d.name}</span>
            <button className="ghost" onClick={() => onRemove(d.id)} aria-label={`Retirer ${d.name}`}>Retirer</button>
          </li>
        ))}
      </ul>

      <h3>Liste de courses</h3>
      {basket.items.length === 0 ? (
        <p className="muted small">Rien à acheter : tous les ingrédients sont déjà dans ton frigo.</p>
      ) : (
        <ul className="basket-items">
          {basket.items.map((it) => (
            <li key={`${it.ingredient}-${it.unit}`}>
              <strong>{it.qty} {it.unit === 'piece' ? '' : it.unit === 'cs' ? 'c. à soupe' : it.unit === 'cc' ? 'c. à café' : it.unit === 'pincee' ? 'pincée' : it.unit}</strong>{' '}
              {it.name}
              <span className="muted small"> · {it.dishes.length} plat{it.dishes.length > 1 ? 's' : ''}</span>
              {it.estimatedTnd !== null && <span className="muted small"> · ~{it.estimatedTnd} TND</span>}
            </li>
          ))}
        </ul>
      )}

      {basket.alreadyHave.length > 0 && (
        <p className="small muted">Déjà dans ton frigo, non achetés : {basket.alreadyHave.join(', ')}.</p>
      )}
      {basket.estimatedTotalTnd > 0 && (
        <p className="small muted">Estimation indicative des articles au poids : ~{basket.estimatedTotalTnd} TND.</p>
      )}

      <div className="row-actions">
        <button onClick={copy} disabled={basket.items.length === 0}>Copier la liste</button>
        <button className="ghost" onClick={onClear}>Vider le panier</button>
      </div>
      {message && <p className="small">{message}</p>}
      <details>
        <summary>Voir le texte à copier</summary>
        <pre className="basket-text">{text}</pre>
      </details>
    </section>
  );
}

export { DISH_BY_ID };
