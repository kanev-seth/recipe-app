import { Router } from 'express';
import { RecipeController } from '../controllers/recipeController';

const router = Router();
const recipeController = new RecipeController();

// GET /api/recipes - Get all recipes with pagination
router.get('/recipes', (req, res) => recipeController.getAllRecipes(req, res));

// GET /api/recipes/search - Search recipes with filters
router.get('/recipes/search', (req, res) => recipeController.searchRecipes(req, res));

export default router;

