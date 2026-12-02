import { RECIPES_AESTHETIC } from './aesthetic';
import { RECIPES_SEASONAL } from './seasonal';
import { RECIPES_WORLD } from './world';
import { RECIPES_BREAKFAST } from './breakfast';
import { RECIPES_EXTRA } from './extra';
import { RECIPES_FUSION_SPORT } from './fusion-sport';
import { RECIPES_ITALIEN } from './italien';
import { RECIPES_TUNISIEN } from './tunisien';
import type { RecipeDetail } from './types';

export type { RecipeDetail, RecipeStep } from './types';

/** Recettes détaillées, indexées par l'identifiant du plat. */
export const RECIPES: Record<string, RecipeDetail> = {
  ...RECIPES_TUNISIEN,
  ...RECIPES_ITALIEN,
  ...RECIPES_FUSION_SPORT,
  ...RECIPES_EXTRA,
  ...RECIPES_BREAKFAST,
  ...RECIPES_AESTHETIC,
  ...RECIPES_SEASONAL,
  ...RECIPES_WORLD,
};
