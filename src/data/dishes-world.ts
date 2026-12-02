import type { Dish } from '../types';

// Cuisines française, chinoise et thaïlandaise. Adaptées au halal (sans porc, sans alcool).
// Valeurs nutritionnelles : estimations ; verified: false.
const ALL_MEALS: Dish['mealTypes'] = ['dejeuner', 'diner'];

function dish(p: Omit<Dish, 'verified' | 'reheatable'> & { reheatable?: boolean }): Dish {
  return { verified: false, reheatable: false, ...p };
}

export const WORLD_DISHES: Dish[] = [
  // ───────────── Française ─────────────
  dish({
    id: 'soupe-oignon-gratinee', name: 'Soupe à l’oignon gratinée', cuisine: 'francais', mealTypes: ['diner'], timeMinutes: 50, spice: 0,
    steps: ['Faire caraméliser les oignons dans le beurre.', 'Mouiller au bouillon et laisser mijoter 20 minutes.', 'Verser en bol, poser une tranche de pain et du gruyère, gratiner.'],
    ingredients: [
      { ingredient: 'oignon', qty: 1, unit: 'piece' }, { ingredient: 'beurre', qty: 10, unit: 'g' },
      { ingredient: 'bouillon', qty: 350, unit: 'ml' }, { ingredient: 'pain', qty: 40, unit: 'g' },
      { ingredient: 'gruyere', qty: 30, unit: 'g' }, { ingredient: 'thym', qty: 0.5, unit: 'cc' },
    ],
    nutrition: { kcal: 420, protein: 18, carbs: 42, fat: 18 },
    diet: ['vegetarien', 'sans-porc', 'halal'], sportRoles: ['recuperation'], reheatable: true,
  }),
  dish({
    id: 'quiche-epinards-chevre', name: 'Quiche aux épinards et au chèvre', cuisine: 'francais', mealTypes: ALL_MEALS, timeMinutes: 60, spice: 0,
    steps: ['Préparer une pâte brisée avec la farine et le beurre froid.', 'Mélanger œufs, crème, épinards cuits et chèvre émietté.', 'Garnir la pâte et cuire 30 minutes à 180 °C.'],
    ingredients: [
      { ingredient: 'farine', qty: 60, unit: 'g' }, { ingredient: 'beurre', qty: 30, unit: 'g' },
      { ingredient: 'oeuf', qty: 2, unit: 'piece' }, { ingredient: 'creme-fraiche', qty: 80, unit: 'ml' },
      { ingredient: 'epinard', qty: 120, unit: 'g' }, { ingredient: 'chevre', qty: 50, unit: 'g' },
    ],
    nutrition: { kcal: 520, protein: 18, carbs: 36, fat: 34 },
    diet: ['vegetarien', 'sans-porc', 'halal'], sportRoles: [], reheatable: true,
  }),
  dish({
    id: 'poulet-moutarde-thym', name: 'Poulet à la moutarde et au thym', cuisine: 'francais', mealTypes: ALL_MEALS, timeMinutes: 35, spice: 0,
    steps: ['Dorer le poulet dans l’huile.', 'Faire revenir oignon, ail et champignons.', 'Ajouter la crème, la moutarde et le thym, mijoter 10 minutes.'],
    ingredients: [
      { ingredient: 'poulet', qty: 150, unit: 'g' }, { ingredient: 'champignon', qty: 80, unit: 'g' },
      { ingredient: 'creme-fraiche', qty: 80, unit: 'ml' }, { ingredient: 'moutarde', qty: 1, unit: 'cc' },
      { ingredient: 'thym', qty: 1, unit: 'cc' }, { ingredient: 'oignon', qty: 0.5, unit: 'piece' },
      { ingredient: 'ail', qty: 1, unit: 'piece' }, { ingredient: 'huile-olive', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 480, protein: 42, carbs: 10, fat: 28 },
    diet: ['sans-gluten', 'sans-porc', 'halal'], sportRoles: ['post-effort', 'recuperation'], reheatable: true,
  }),
  dish({
    id: 'ratatouille', name: 'Ratatouille', cuisine: 'francais', mealTypes: ALL_MEALS, timeMinutes: 50, spice: 0,
    steps: ['Faire dorer aubergine et courgette séparément.', 'Faire revenir oignon, poivron et ail, ajouter la tomate et le thym.', 'Réunir les légumes et mijoter 20 minutes.'],
    ingredients: [
      { ingredient: 'aubergine', qty: 0.5, unit: 'piece' }, { ingredient: 'courgette', qty: 0.5, unit: 'piece' },
      { ingredient: 'poivron', qty: 0.5, unit: 'piece' }, { ingredient: 'tomate', qty: 150, unit: 'g' },
      { ingredient: 'oignon', qty: 0.5, unit: 'piece' }, { ingredient: 'ail', qty: 1, unit: 'piece' },
      { ingredient: 'thym', qty: 0.5, unit: 'cc' }, { ingredient: 'huile-olive', qty: 2, unit: 'cs' },
    ],
    nutrition: { kcal: 260, protein: 4, carbs: 24, fat: 16 },
    diet: ['vegetarien', 'vegan', 'sans-gluten', 'sans-lactose', 'sans-porc', 'halal'], sportRoles: ['leger'], reheatable: true,
  }),
  dish({
    id: 'croque-monsieur-dinde', name: 'Croque-monsieur à la dinde', cuisine: 'francais', mealTypes: ['dejeuner'], timeMinutes: 15, spice: 0,
    steps: ['Étaler la moutarde sur une tranche de pain.', 'Poser la dinde et le gruyère, refermer.', 'Dorer au beurre à la poêle, puis au four 3 minutes.'],
    ingredients: [
      { ingredient: 'pain', qty: 60, unit: 'g' }, { ingredient: 'dinde', qty: 60, unit: 'g' },
      { ingredient: 'gruyere', qty: 30, unit: 'g' }, { ingredient: 'moutarde', qty: 1, unit: 'cc' },
      { ingredient: 'beurre', qty: 5, unit: 'g' },
    ],
    nutrition: { kcal: 520, protein: 32, carbs: 40, fat: 24 },
    diet: ['sans-porc', 'halal'], sportRoles: ['post-effort'],
  }),

  // ───────────── Chinoise ─────────────
  dish({
    id: 'riz-saute-oeuf', name: 'Riz sauté aux œufs', cuisine: 'chinois', mealTypes: ALL_MEALS, timeMinutes: 15, spice: 0,
    steps: ['Battre les œufs et les cuire brouillés.', 'Faire sauter le riz froid avec l’oignon.', 'Ajouter les œufs et la sauce soja, mélanger vivement.'],
    ingredients: [
      { ingredient: 'riz', qty: 80, unit: 'g' }, { ingredient: 'oeuf', qty: 2, unit: 'piece' },
      { ingredient: 'oignon', qty: 0.25, unit: 'piece' }, { ingredient: 'sauce-soja', qty: 1, unit: 'cs' },
      { ingredient: 'huile-olive', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 460, protein: 16, carbs: 62, fat: 16 },
    diet: ['vegetarien', 'sans-porc', 'halal'], sportRoles: ['pre-effort'], reheatable: false,
  }),
  dish({
    id: 'nouilles-sautees-poulet', name: 'Nouilles sautées au poulet et légumes', cuisine: 'chinois', mealTypes: ALL_MEALS, timeMinutes: 20, spice: 0,
    steps: ['Cuire les nouilles, puis les rincer.', 'Faire sauter le poulet, puis les légumes au gingembre et à l’ail.', 'Ajouter les nouilles et la sauce soja, mélanger 2 minutes.'],
    ingredients: [
      { ingredient: 'nouilles-oeuf', qty: 90, unit: 'g' }, { ingredient: 'poulet', qty: 120, unit: 'g' },
      { ingredient: 'carotte', qty: 0.5, unit: 'piece' }, { ingredient: 'poivron', qty: 0.5, unit: 'piece' },
      { ingredient: 'sauce-soja', qty: 1, unit: 'cs' }, { ingredient: 'gingembre', qty: 1, unit: 'cc' },
      { ingredient: 'ail', qty: 1, unit: 'piece' }, { ingredient: 'huile-olive', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 560, protein: 36, carbs: 66, fat: 16 },
    diet: ['sans-porc', 'halal'], sportRoles: ['post-effort'], reheatable: true,
  }),
  dish({
    id: 'boeuf-brocoli-soja', name: 'Bœuf sauté au brocoli et à la sauce soja', cuisine: 'chinois', mealTypes: ALL_MEALS, timeMinutes: 20, spice: 0,
    steps: ['Couper le bœuf en fines lanières.', 'Saisir la viande à feu vif, la réserver.', 'Sauter le brocoli au gingembre et à l’ail, remettre le bœuf avec la sauce soja.'],
    ingredients: [
      { ingredient: 'boeuf', qty: 120, unit: 'g' }, { ingredient: 'brocoli', qty: 150, unit: 'g' },
      { ingredient: 'sauce-soja', qty: 1, unit: 'cs' }, { ingredient: 'gingembre', qty: 1, unit: 'cc' },
      { ingredient: 'ail', qty: 1, unit: 'piece' }, { ingredient: 'riz', qty: 60, unit: 'g' },
      { ingredient: 'huile-olive', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 520, protein: 38, carbs: 52, fat: 16 },
    diet: ['sans-porc', 'halal', 'sans-lactose'], sportRoles: ['post-effort'], reheatable: false,
  }),
  dish({
    id: 'tofu-saute-legumes', name: 'Tofu sauté aux légumes', cuisine: 'chinois', mealTypes: ALL_MEALS, timeMinutes: 20, spice: 0,
    steps: ['Couper le tofu en cubes et le dorer à la poêle.', 'Sauter le brocoli et la carotte au gingembre.', 'Ajouter le tofu et la sauce soja, servir sur du riz.'],
    ingredients: [
      { ingredient: 'tofu', qty: 150, unit: 'g' }, { ingredient: 'brocoli', qty: 120, unit: 'g' },
      { ingredient: 'carotte', qty: 0.5, unit: 'piece' }, { ingredient: 'sauce-soja', qty: 1, unit: 'cs' },
      { ingredient: 'gingembre', qty: 1, unit: 'cc' }, { ingredient: 'ail', qty: 1, unit: 'piece' },
      { ingredient: 'riz', qty: 60, unit: 'g' }, { ingredient: 'huile-olive', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 470, protein: 24, carbs: 58, fat: 14 },
    diet: ['sans-porc', 'halal', 'sans-lactose'], sportRoles: ['post-effort'], reheatable: false,
  }),

  // ───────────── Thaïlandaise ─────────────
  dish({
    id: 'pad-thai', name: 'Pad thaï aux crevettes', cuisine: 'thailandais', mealTypes: ALL_MEALS, timeMinutes: 25, spice: 1,
    steps: ['Faire tremper les nouilles de riz dans l’eau tiède 20 minutes.', 'Sauter les crevettes et l’ail, ajouter l’œuf brouillé.', 'Ajouter les nouilles, la sauce de poisson, le miel et le jus de citron vert. Garnir de cacahuètes.'],
    ingredients: [
      { ingredient: 'nouilles-riz', qty: 90, unit: 'g' }, { ingredient: 'crevette', qty: 120, unit: 'g' },
      { ingredient: 'oeuf', qty: 1, unit: 'piece' }, { ingredient: 'citron-vert', qty: 0.5, unit: 'piece' },
      { ingredient: 'arachide', qty: 15, unit: 'g' }, { ingredient: 'nuoc-mam', qty: 1, unit: 'cs' },
      { ingredient: 'miel', qty: 1, unit: 'cs' }, { ingredient: 'ail', qty: 1, unit: 'piece' },
      { ingredient: 'huile-olive', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 560, protein: 30, carbs: 70, fat: 18 },
    diet: ['sans-gluten', 'sans-lactose', 'sans-porc', 'halal'], sportRoles: ['post-effort'], reheatable: false,
  }),
  dish({
    id: 'curry-vert-poulet', name: 'Curry vert au poulet', cuisine: 'thailandais', mealTypes: ALL_MEALS, timeMinutes: 30, spice: 3,
    steps: ['Faire revenir la pâte de curry vert dans un peu de lait de coco.', 'Ajouter le poulet et le reste du lait de coco, mijoter 15 minutes.', 'Ajouter l’aubergine, le citron vert et le basilic.'],
    ingredients: [
      { ingredient: 'poulet', qty: 150, unit: 'g' }, { ingredient: 'lait-coco', qty: 150, unit: 'ml' },
      { ingredient: 'pate-curry-vert', qty: 1, unit: 'cs' }, { ingredient: 'aubergine', qty: 0.5, unit: 'piece' },
      { ingredient: 'basilic', qty: 5, unit: 'piece' }, { ingredient: 'citron-vert', qty: 0.25, unit: 'piece' },
    ],
    nutrition: { kcal: 520, protein: 38, carbs: 14, fat: 34 },
    diet: ['sans-gluten', 'sans-lactose', 'sans-porc', 'halal'], sportRoles: ['post-effort', 'recuperation'], reheatable: true,
  }),
  dish({
    id: 'tom-yum-crevettes', name: 'Tom yum aux crevettes', cuisine: 'thailandais', mealTypes: ALL_MEALS, timeMinutes: 20, spice: 3,
    steps: ['Porter le bouillon à ébullition avec la citronnelle et le gingembre.', 'Ajouter les champignons, la tomate et le piment 5 minutes.', 'Ajouter les crevettes, la sauce de poisson et le citron vert, puis la coriandre.'],
    ingredients: [
      { ingredient: 'crevette', qty: 120, unit: 'g' }, { ingredient: 'champignon', qty: 60, unit: 'g' },
      { ingredient: 'citronnelle', qty: 1, unit: 'cc' }, { ingredient: 'gingembre', qty: 1, unit: 'cc' },
      { ingredient: 'citron-vert', qty: 0.5, unit: 'piece' }, { ingredient: 'piment', qty: 0.5, unit: 'piece' },
      { ingredient: 'nuoc-mam', qty: 1, unit: 'cs' }, { ingredient: 'tomate', qty: 80, unit: 'g' },
      { ingredient: 'bouillon', qty: 400, unit: 'ml' }, { ingredient: 'coriandre', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 220, protein: 26, carbs: 14, fat: 6 },
    diet: ['sans-gluten', 'sans-lactose', 'sans-porc', 'halal'], sportRoles: ['leger', 'recuperation'], reheatable: false,
  }),
  dish({
    id: 'tom-kha-gai', name: 'Soupe de coco au poulet (tom kha)', cuisine: 'thailandais', mealTypes: ['dejeuner', 'diner'], timeMinutes: 25, spice: 2,
    steps: ['Faire infuser citronnelle et gingembre dans le lait de coco chaud.', 'Ajouter le poulet en fines lamelles et les champignons, cuire 8 minutes.', 'Assaisonner de sauce de poisson et de citron vert, servir avec la coriandre.'],
    ingredients: [
      { ingredient: 'lait-coco', qty: 200, unit: 'ml' }, { ingredient: 'poulet', qty: 100, unit: 'g' },
      { ingredient: 'champignon', qty: 60, unit: 'g' }, { ingredient: 'citronnelle', qty: 1, unit: 'cc' },
      { ingredient: 'gingembre', qty: 1, unit: 'cc' }, { ingredient: 'citron-vert', qty: 0.5, unit: 'piece' },
      { ingredient: 'nuoc-mam', qty: 1, unit: 'cc' }, { ingredient: 'coriandre', qty: 1, unit: 'cs' },
    ],
    nutrition: { kcal: 420, protein: 26, carbs: 12, fat: 30 },
    diet: ['sans-gluten', 'sans-lactose', 'sans-porc', 'halal'], sportRoles: ['recuperation'], reheatable: true,
  }),
];
