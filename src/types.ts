export enum Tab {
  RECIPE_FINDER = 'RECIPE_FINDER',
  PANTRY_CHEF = 'PANTRY_CHEF',
  FOOD_FUSION = 'FOOD_FUSION',
  RECIPE_MODIFIER = 'RECIPE_MODIFIER',
}

export interface Recipe {
  recipeName: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  ingredients: string[];
  instructions: string[];
}

export interface FusionResult {
  dishName: string;
  description: string;
  tasteProfile: string;
  texture: string;
  edibilityScore: number;
  warning: string | null;
  imageUrl: string;
}
