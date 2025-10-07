import { supabase } from '../config/supabase';
import { Recipe, PaginatedResponse, SearchFilters } from '../types/recipe.types';

export class RecipeService {
  /**
   * Get all recipes with pagination and sorting by rating
   */
  async getAllRecipes(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Recipe>> {
    const offset = (page - 1) * limit;
    
    // Get total count
    const { count, error: countError } = await supabase
      .from('recipes')
      .select('*', { count: 'exact', head: true });
    
    if (countError) {
      throw new Error(`Failed to get count: ${countError.message}`);
    }
    
    // Get paginated data, sorted by rating descending
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .order('rating', { ascending: false, nullsFirst: false })
      .range(offset, offset + limit - 1);
    
    if (error) {
      throw new Error(`Failed to fetch recipes: ${error.message}`);
    }
    
    return {
      page,
      limit,
      total: count || 0,
      data: data || [],
    };
  }
  
  /**
   * Search recipes with filters
   */
  async searchRecipes(filters: SearchFilters): Promise<Recipe[]> {
    let query = supabase.from('recipes').select('*');
    
    // Title filter (partial match, case-insensitive)
    if (filters.title) {
      query = query.ilike('title', `%${filters.title}%`);
    }
    
    // Cuisine filter (partial match, case-insensitive)
    if (filters.cuisine) {
      query = query.ilike('cuisine', `%${filters.cuisine}%`);
    }
    
    // Rating filter (supports operators: >=, <=, =, >, <)
    if (filters.rating) {
      query = this.applyNumericFilter(query, 'rating', filters.rating);
    }
    
    // Total time filter (supports operators)
    if (filters.total_time) {
      query = this.applyNumericFilter(query, 'total_time', filters.total_time);
    }
    
    // Calories filter (from JSONB nutrients field)
    if (filters.calories) {
      query = this.applyCaloriesFilter(query, filters.calories);
    }
    
    // Sort by rating descending (same as default listing)
    query = query.order('rating', { ascending: false, nullsFirst: false });
    
    // Execute query
    const { data, error } = await query;
    
    if (error) {
      throw new Error(`Failed to search recipes: ${error.message}`);
    }
    
    return data || [];
  }
  
  /**
   * Apply numeric filter with operators (>=, <=, =, >, <)
   */
  private applyNumericFilter(query: any, field: string, filterValue: string): any {
    const operatorMatch = filterValue.match(/^(>=|<=|>|<|=)(.+)$/);
    
    if (operatorMatch) {
      const [, operator, value] = operatorMatch;
      const numValue = parseFloat(value);
      
      if (isNaN(numValue)) {
        return query;
      }
      
      switch (operator) {
        case '>=':
          return query.gte(field, numValue);
        case '<=':
          return query.lte(field, numValue);
        case '>':
          return query.gt(field, numValue);
        case '<':
          return query.lt(field, numValue);
        case '=':
          return query.eq(field, numValue);
        default:
          return query;
      }
    } else {
      // No operator, treat as exact match
      const numValue = parseFloat(filterValue);
      if (!isNaN(numValue)) {
        return query.eq(field, numValue);
      }
    }
    
    return query;
  }
  
  /**
   * Apply calories filter from JSONB nutrients field
   */
  private applyCaloriesFilter(query: any, filterValue: string): any {
    const operatorMatch = filterValue.match(/^(>=|<=|>|<|=)(.+)$/);
    
    if (operatorMatch) {
      const [, operator, value] = operatorMatch;
      const numValue = parseFloat(value);
      
      if (isNaN(numValue)) {
        return query;
      }
      
      // For JSONB filtering, we need to use filter with proper syntax
      // We'll filter in the application layer after fetching
      // This is a limitation - for production, consider extracting calories to a separate column
      // For now, we'll fetch and filter in memory
      return query;
    }
    
    return query;
  }
  
  /**
   * Filter recipes by calories in application layer
   * (Used as post-processing for JSONB field filtering)
   */
  filterByCalories(recipes: Recipe[], filterValue: string): Recipe[] {
    const operatorMatch = filterValue.match(/^(>=|<=|>|<|=)(.+)$/);
    
    if (!operatorMatch) {
      return recipes;
    }
    
    const [, operator, value] = operatorMatch;
    const targetCalories = parseFloat(value);
    
    if (isNaN(targetCalories)) {
      return recipes;
    }
    
    return recipes.filter(recipe => {
      if (!recipe.nutrients || !recipe.nutrients.calories) {
        return false;
      }
      
      // Extract numeric value from "389 kcal" format
      const caloriesMatch = recipe.nutrients.calories.match(/(\d+\.?\d*)/);
      if (!caloriesMatch) {
        return false;
      }
      
      const calories = parseFloat(caloriesMatch[1]);
      
      switch (operator) {
        case '>=':
          return calories >= targetCalories;
        case '<=':
          return calories <= targetCalories;
        case '>':
          return calories > targetCalories;
        case '<':
          return calories < targetCalories;
        case '=':
          return calories === targetCalories;
        default:
          return false;
      }
    });
  }
}

