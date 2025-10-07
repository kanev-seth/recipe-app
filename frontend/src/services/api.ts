import axios from 'axios';
import { PaginatedResponse, SearchResponse, SearchFilters } from '@/types/recipe.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const recipeApi = {
  /**
   * Get all recipes with pagination
   */
  getRecipes: async (page: number = 1, limit: number = 15): Promise<PaginatedResponse> => {
    const response = await apiClient.get<PaginatedResponse>('/recipes', {
      params: { page, limit },
    });
    return response.data;
  },

  /**
   * Search recipes with filters
   */
  searchRecipes: async (filters: SearchFilters): Promise<SearchResponse> => {
    const response = await apiClient.get<SearchResponse>('/recipes/search', {
      params: filters,
    });
    return response.data;
  },
};

