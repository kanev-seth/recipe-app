import { Request, Response } from 'express';
import { RecipeService } from '../services/recipeService';
import { SearchFilters } from '../types/recipe.types';

const recipeService = new RecipeService();

export class RecipeController {
  /**
   * GET /api/recipes
   * Get all recipes with pagination and sorting
   */
  async getAllRecipes(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      
      // Validate pagination parameters
      if (page < 1 || limit < 1 || limit > 100) {
        res.status(400).json({
          error: 'Invalid pagination parameters. Page must be >= 1, limit must be between 1 and 100',
        });
        return;
      }
      
      const result = await recipeService.getAllRecipes(page, limit);
      res.json(result);
    } catch (error) {
      console.error('Error in getAllRecipes:', error);
      res.status(500).json({
        error: 'Failed to fetch recipes',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
  
  /**
   * GET /api/recipes/search
   * Search recipes with filters
   */
  async searchRecipes(req: Request, res: Response): Promise<void> {
    try {
      const filters: SearchFilters = {
        calories: req.query.calories as string,
        title: req.query.title as string,
        cuisine: req.query.cuisine as string,
        total_time: req.query.total_time as string,
        rating: req.query.rating as string,
      };
      
      // Remove undefined filters
      Object.keys(filters).forEach(key => {
        if (filters[key as keyof SearchFilters] === undefined) {
          delete filters[key as keyof SearchFilters];
        }
      });
      
      console.log('🔍 Searching with filters:', filters);
      
      let results = await recipeService.searchRecipes(filters);
      console.log(`📊 Found ${results.length} recipes before calorie filter`);
      
      // Apply calories filter in application layer if present
      if (filters.calories) {
        results = recipeService.filterByCalories(results, filters.calories);
        console.log(`📊 Found ${results.length} recipes after calorie filter`);
      }
      
      res.json({
        data: results,
        total: results.length,
      });
    } catch (error) {
      console.error('❌ Error in searchRecipes:', error);
      res.status(500).json({
        error: 'Failed to search recipes',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
}

