import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { recipeApi } from '@/services/api';
import { Recipe, SearchFilters } from '@/types/recipe.types';
import { RecipeTable } from '@/components/RecipeTable';
import { RecipeDrawer } from '@/components/RecipeDrawer';
import { Pagination } from '@/components/Pagination';
import { LoadingState, NoResults, NoData, ErrorState } from '@/components/EmptyStates';

function App() {
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [debouncedFilters, setDebouncedFilters] = useState<SearchFilters>({});

  // Debounce filters
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
      setPage(1); // Reset to page 1 when filters change
    }, 500);

    return () => clearTimeout(timer);
  }, [filters]);

  // Determine if we should use search or regular fetch
  const hasFilters = Object.keys(debouncedFilters).length > 0;

  // Fetch recipes (paginated, no filters)
  const recipesQuery = useQuery({
    queryKey: ['recipes', page, itemsPerPage],
    queryFn: () => recipeApi.getRecipes(page, itemsPerPage),
    enabled: !hasFilters,
  });

  // Search recipes (with filters)
  const searchQuery = useQuery({
    queryKey: ['recipes', 'search', debouncedFilters],
    queryFn: () => recipeApi.searchRecipes(debouncedFilters),
    enabled: hasFilters,
  });

  const handleRowClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    // Small delay before clearing to allow animation to finish
    setTimeout(() => setSelectedRecipe(null), 300);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setPage(1); // Reset to page 1 when changing items per page
  };

  const handleFiltersChange = (newFilters: SearchFilters) => {
    console.log('🔍 Filters changed:', newFilters);
    setFilters(newFilters);
  };

  const handleHeaderClick = () => {
    // Reset all filters and go back to main page
    setFilters({});
    setPage(1);
    setIsDrawerOpen(false);
    setSelectedRecipe(null);
  };

  // Determine which data to use
  const isLoading = hasFilters ? searchQuery.isLoading : recipesQuery.isLoading;
  const isError = hasFilters ? searchQuery.isError : recipesQuery.isError;
  const error = hasFilters ? searchQuery.error : recipesQuery.error;

  let recipes: Recipe[] = [];
  let totalRecipes = 0;

  if (hasFilters && searchQuery.data) {
    recipes = searchQuery.data.data;
    totalRecipes = searchQuery.data.total || recipes.length;
    console.log(`📊 Search results: ${recipes.length} recipes found`);
  } else if (!hasFilters && recipesQuery.data) {
    recipes = recipesQuery.data.data;
    totalRecipes = recipesQuery.data.total;
  }

  const totalPages = Math.ceil(totalRecipes / itemsPerPage);

  return (
    <div className="min-h-screen">
      {/* Header with gradient */}
      <header className="border-b border-purple-200 glass sticky top-0 z-30 shadow-sm transition-all duration-300 hover:shadow-2xl animate-fadeIn shine-effect relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-violet-500/10 to-fuchsia-500/10 animate-gradientShift pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-300/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse pointer-events-none" style={{animationDelay: '1s'}}></div>
        <div className="container mx-auto px-6 py-6 relative z-10">
          <div className="flex items-center justify-between">
            <div className="animate-slideInFromRight">
              <h1 
                onClick={handleHeaderClick}
                className="text-5xl font-bold flex items-center gap-3 transition-all duration-300 hover:scale-105 cursor-pointer drop-shadow-lg group"
              >
                <span className="text-6xl transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 animate-float drop-shadow-2xl">🍳</span>
                <span className="bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:via-violet-700 group-hover:to-fuchsia-700 transition-all duration-500 animate-shimmerSweep" style={{backgroundSize: '200% 100%'}}>
                  Recipe Collection
                </span>
              </h1>
              <p className="text-gray-700 mt-3 text-base font-semibold flex items-center gap-2 transition-all duration-300 hover:text-gray-900 hover:tracking-wide">
                <span className="transition-all duration-300 hover:scale-150 animate-pulse">✨</span>
                <span className="transition-all duration-300 hover:text-purple-600">Discover and explore delicious recipes from around the world</span>
              </p>
            </div>
            <div className="hidden lg:flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-100 to-violet-100 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:scale-110 hover:from-purple-200 hover:to-violet-200 animate-fadeInScale animate-glow cursor-pointer group border-2 border-purple-200 hover:border-purple-400">
                <span className="text-3xl transition-transform duration-300 group-hover:scale-125 animate-heartbeat">📚</span>
                <div className="flex flex-col">
                  <span className="font-bold text-purple-700 text-2xl transition-all duration-300 group-hover:scale-110">{totalRecipes.toLocaleString()}</span>
                  <span className="text-xs text-gray-600 font-semibold uppercase tracking-wider">Total Recipes</span>
                </div>
              </div>
              <div className="text-xs text-gray-500 animate-pulse">🔥 Updated daily</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-10">
        <div className="space-y-6">
          {/* Loading State */}
          {isLoading && <LoadingState />}

          {/* Error State */}
          {isError && (
            <ErrorState
              message={error instanceof Error ? error.message : 'Failed to load recipes'}
            />
          )}

          {/* No Data */}
          {!isLoading && !isError && recipes.length === 0 && !hasFilters && <NoData />}

          {/* No Results (when filtering) */}
          {!isLoading && !isError && recipes.length === 0 && hasFilters && <NoResults />}

          {/* Table with Data */}
          {!isLoading && !isError && recipes.length > 0 && (
            <>
              <RecipeTable
                recipes={recipes}
                onRowClick={handleRowClick}
                onFiltersChange={handleFiltersChange}
              />
              
              {/* Only show pagination for non-filtered results */}
              {!hasFilters && (
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  totalItems={totalRecipes}
                  itemsPerPage={itemsPerPage}
                  onPageChange={handlePageChange}
                  onItemsPerPageChange={handleItemsPerPageChange}
                />
              )}

              {/* For filtered results, show count */}
              {hasFilters && (
                <div className="text-center text-sm text-muted-foreground py-4">
                  Found {totalRecipes} {totalRecipes === 1 ? 'recipe' : 'recipes'}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Recipe Detail Drawer */}
      <RecipeDrawer
        recipe={selectedRecipe}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}

export default App;

