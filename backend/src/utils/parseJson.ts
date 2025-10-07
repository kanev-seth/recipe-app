import { Recipe } from '../types/recipe.types';

/**
 * Converts NaN, "NaN", undefined, or empty strings to null
 */
export function sanitizeValue(value: any): any {
  if (value === undefined || value === null || value === '' || value === 'NaN') {
    return null;
  }
  
  if (typeof value === 'number' && isNaN(value)) {
    return null;
  }
  
  if (typeof value === 'string' && value.toLowerCase() === 'nan') {
    return null;
  }
  
  return value;
}

/**
 * Parse and sanitize a recipe object, handling NaN values
 */
export function parseRecipe(rawRecipe: any): Recipe {
  return {
    cuisine: sanitizeValue(rawRecipe.cuisine),
    title: rawRecipe.title || 'Untitled Recipe',
    rating: sanitizeValue(parseFloat(rawRecipe.rating)),
    prep_time: sanitizeValue(parseInt(rawRecipe.prep_time)),
    cook_time: sanitizeValue(parseInt(rawRecipe.cook_time)),
    total_time: sanitizeValue(parseInt(rawRecipe.total_time)),
    description: sanitizeValue(rawRecipe.description),
    nutrients: rawRecipe.nutrients ? sanitizeNutrients(rawRecipe.nutrients) : null,
    serves: sanitizeValue(rawRecipe.serves),
  };
}

/**
 * Sanitize nutrients object
 */
function sanitizeNutrients(nutrients: any): any {
  if (!nutrients || typeof nutrients !== 'object') {
    return null;
  }
  
  const sanitized: any = {};
  for (const [key, value] of Object.entries(nutrients)) {
    sanitized[key] = sanitizeValue(value);
  }
  
  return sanitized;
}

/**
 * Parse an array of recipes from JSON
 */
export function parseRecipesJson(data: any[]): Recipe[] {
  if (!Array.isArray(data)) {
    throw new Error('Invalid JSON: Expected an array of recipes');
  }
  
  return data.map(parseRecipe);
}

