import { describe, expect, it } from 'vitest';
import { DISH_BY_ID } from '../data/dishes';
import { buildBasket, formatBasketText } from '../engine/basket';

describe('panier et liste de courses', () => {
  it('additionne les quantités d’un même ingrédient entre plusieurs plats', () => {
    const a = DISH_BY_ID['pasta-pomodoro-basilic'];
    const b = DISH_BY_ID['pasta-norma'];
    const basket = buildBasket([a, b], { adults: 1, children: 0 }, new Set());
    const tomates = basket.items.find((i) => i.ingredient === 'tomate' && i.unit === 'g');
    expect(tomates?.qty).toBe(300);
    expect(tomates?.dishes).toEqual([a.name, b.name]);
  });

  it('retire les ingrédients déjà présents dans le frigo', () => {
    const dish = DISH_BY_ID['pasta-pomodoro-basilic'];
    const basket = buildBasket([dish], { adults: 1, children: 0 }, new Set(['tomate']));
    expect(basket.items.find((i) => i.ingredient === 'tomate')).toBeUndefined();
    expect(basket.alreadyHave).toContain('Tomate');
  });

  it('ne compte pas les basiques ni les ingrédients facultatifs', () => {
    const dish = DISH_BY_ID['spaghetti-aglio-olio'];
    const basket = buildBasket([dish], { adults: 1, children: 0 }, new Set());
    expect(basket.items.some((i) => i.ingredient === 'huile-olive')).toBe(false);
    expect(basket.items.some((i) => i.ingredient === 'parmesan')).toBe(false);
  });

  it('le texte de la liste contient chaque article', () => {
    const basket = buildBasket([DISH_BY_ID['lablabi']], { adults: 2, children: 0 }, new Set());
    const text = formatBasketText(basket);
    expect(text.startsWith('Liste de courses')).toBe(true);
    expect(text).toContain('Pois chiche');
  });
});
