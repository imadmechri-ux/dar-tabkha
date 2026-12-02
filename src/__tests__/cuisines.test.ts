import { describe, expect, it } from 'vitest';
import { DISHES } from '../data/dishes';
import { suggestDishes } from '../engine/suggest';
import { newProfile } from '../profiles/store';

describe('choix des cuisines', () => {
  it('ne propose que les cuisines choisies', () => {
    const r = suggestDishes({
      meal: 'diner', guests: { adults: 1, children: 0 }, pantry: new Set(), profiles: [newProfile('Moi')],
      limit: 200, cuisines: ['chinois', 'thailandais'],
    });
    expect(r.suggestions.length).toBeGreaterThan(0);
    expect(r.suggestions.every((s) => ['chinois', 'thailandais'].includes(s.dish.cuisine))).toBe(true);
  });

  it('sans choix, toutes les cuisines sont proposées', () => {
    const r = suggestDishes({ meal: 'diner', guests: { adults: 1, children: 0 }, pantry: new Set(), profiles: [newProfile('Moi')], limit: 200 });
    const cuisines = new Set(r.suggestions.map((s) => s.dish.cuisine));
    expect(cuisines.size).toBeGreaterThan(2);
  });

  it('chaque cuisine proposée a au moins trois plats', () => {
    const counts: Record<string, number> = {};
    for (const d of DISHES) counts[d.cuisine] = (counts[d.cuisine] ?? 0) + 1;
    for (const c of ['tunisien', 'italien', 'francais', 'chinois', 'thailandais']) {
      expect(counts[c] ?? 0, c).toBeGreaterThanOrEqual(3);
    }
  });
});
