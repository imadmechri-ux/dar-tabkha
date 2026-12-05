import { DISH_BY_ID } from '../data/dishes';
import { INGREDIENT_BY_ID } from '../data/ingredients';
import type { Dish, DishIngredient } from '../types';
import { BASICS } from './basics';
import { type Guests, scaleIngredient } from './scale';

export interface BasketItem {
  ingredient: string;
  name: string;
  category: string;
  unit: DishIngredient['unit'];
  qty: number;
  /** Plats qui demandent cet ingrédient. */
  dishes: string[];
  estimatedTnd: number | null;
}

export interface Basket {
  items: BasketItem[];
  /** Ingrédients déjà présents dans le frigo, retirés de la liste. */
  alreadyHave: string[];
  estimatedTotalTnd: number;
}

const CATEGORY_ORDER = ['legume', 'fruit', 'viande', 'poisson', 'laitier', 'feculent', 'epice', 'condiment', 'autre'];

function estimate(priceHint: number | undefined, qty: number, unit: DishIngredient['unit']): number | null {
  if (!priceHint) return null;
  if (unit === 'g' || unit === 'ml') return Math.round(((priceHint * qty) / 1000) * 10) / 10;
  return null;
}

/**
 * Liste de courses pour une sélection de plats : quantités additionnées, ingrédients du frigo retirés.
 * Les ingrédients facultatifs et les basiques (sel, poivre, huile) ne sont pas comptés.
 */
export function buildBasket(dishes: Dish[], guests: Guests, pantry: Set<string>): Basket {
  const map = new Map<string, BasketItem>();
  const have = new Set<string>();

  for (const dish of dishes) {
    for (const i of dish.ingredients) {
      if (i.optional || BASICS.has(i.ingredient)) continue;
      if (pantry.has(i.ingredient)) {
        have.add(i.ingredient);
        continue;
      }
      const key = `${i.ingredient}|${i.unit}`;
      const qty = scaleIngredient(i, guests);
      const cur = map.get(key);
      if (cur) {
        cur.qty += qty;
        if (!cur.dishes.includes(dish.name)) cur.dishes.push(dish.name);
      } else {
        const ing = INGREDIENT_BY_ID[i.ingredient];
        map.set(key, {
          ingredient: i.ingredient,
          name: ing?.name ?? i.ingredient,
          category: ing?.category ?? 'autre',
          unit: i.unit,
          qty,
          dishes: [dish.name],
          estimatedTnd: null,
        });
      }
    }
  }

  const items = [...map.values()]
    .map((it) => ({ ...it, estimatedTnd: estimate(INGREDIENT_BY_ID[it.ingredient]?.priceHint, it.qty, it.unit) }))
    .sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) || a.name.localeCompare(b.name, 'fr'));

  const alreadyHave = [...have].map((id) => INGREDIENT_BY_ID[id]?.name ?? id);
  const estimatedTotalTnd = Math.round(items.reduce((sum, it) => sum + (it.estimatedTnd ?? 0), 0) * 10) / 10;
  return { items, alreadyHave, estimatedTotalTnd };
}

const UNIT_LABELS: Record<DishIngredient['unit'], string> = { g: 'g', ml: 'ml', piece: '', cs: 'c. à soupe', cc: 'c. à café', pincee: 'pincée' };

/** Texte prêt à copier dans une liste de courses. */
export function formatBasketText(basket: Basket): string {
  const lines = basket.items.map((it) => {
    const qty = `${it.qty}${UNIT_LABELS[it.unit] ? ' ' + UNIT_LABELS[it.unit] : ''}`.trim();
    return `- ${qty ? qty + ' ' : ''}${it.name}`;
  });
  return ['Liste de courses', ...lines].join('\n');
}

export function dishesByIds(ids: string[]): Dish[] {
  return ids.map((id) => DISH_BY_ID[id]).filter((d): d is Dish => Boolean(d));
}
