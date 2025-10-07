import { X, ChevronDown, ChevronUp, Clock, Users, ChefHat, Sparkles, ImageIcon } from 'lucide-react';
import { Recipe } from '@/types/recipe.types';
import { Button } from './ui/Button';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { StarRating } from './StarRating';

interface RecipeDrawerProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

export function RecipeDrawer({ recipe, isOpen, onClose }: RecipeDrawerProps) {
  const [isTimeExpanded, setIsTimeExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Reset states when recipe changes or drawer closes
  useEffect(() => {
    if (!isOpen) {
      setIsTimeExpanded(false);
      setImageLoaded(false);
      setImageError(false);
    }
  }, [isOpen, recipe?.id]);

  if (!recipe) return null;

  // Generate dynamic food image URL using Unsplash API
  const getImageUrl = () => {
    const cuisine = recipe.cuisine?.toLowerCase() || 'food';
    const title = recipe.title?.toLowerCase().split(' ').slice(0, 3).join(' ') || 'recipe';
    // Using Unsplash Source for beautiful food photography
    return `https://source.unsplash.com/800x500/?${cuisine},${encodeURIComponent(title)},food,dish`;
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity z-40",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed right-0 top-0 h-full w-full md:w-[650px] bg-gradient-to-br from-white via-purple-50/30 to-violet-50/30 shadow-2xl transition-transform duration-300 ease-in-out z-50 overflow-y-auto border-l border-purple-200",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-xl border-b border-purple-100 p-6 flex items-start justify-between shadow-sm z-10">
          <div className="flex-1">
            <div className="flex items-start gap-3 mb-2">
              <div className="p-2 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl">
                <ChefHat className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{recipe.title}</h2>
                {recipe.cuisine && (
                  <div className="flex items-center gap-2 text-purple-700 font-medium">
                    <span className="text-lg">🌍</span>
                    {recipe.cuisine}
                  </div>
                )}
              </div>
            </div>
            {recipe.rating && (
              <div className="mt-3">
                <StarRating rating={recipe.rating} />
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="ml-4"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Recipe Image */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-violet-100 animate-fadeInScale group">
            {!imageError ? (
              <>
                <img
                  src={getImageUrl()}
                  alt={recipe.title}
                  className={cn(
                    "w-full h-64 object-cover transition-all duration-700",
                    imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
                  )}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 border-4 border-purple-300 border-t-purple-600 rounded-full animate-spin"></div>
                      <p className="text-purple-600 font-medium animate-pulse">Loading image...</p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="glass rounded-xl p-3 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-white" />
                    <span className="text-white font-semibold text-sm">Curated food photography</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full h-64 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-purple-50 via-violet-50 to-fuchsia-50 animate-gradientShift">
                <div className="text-7xl animate-float">🍽️</div>
                <p className="text-purple-600 font-bold text-lg gradient-text-animated">Delicious Recipe</p>
                <p className="text-gray-500 text-sm">Image preview</p>
              </div>
            )}
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            {recipe.total_time && (
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-100 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-purple-300 cursor-pointer group animate-fadeIn relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-violet-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-purple-600 mb-1">
                    <Clock className="w-5 h-5 transition-all duration-300 group-hover:rotate-[360deg]" />
                    <span className="text-sm font-semibold uppercase tracking-wide">Total Time</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-purple-700">{recipe.total_time} min</p>
                </div>
              </div>
            )}
            {recipe.serves && (
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border border-purple-100 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-purple-300 cursor-pointer group animate-fadeIn relative overflow-hidden" style={{ animationDelay: '100ms' }}>
                <div className="absolute inset-0 bg-gradient-to-br from-violet-400/20 to-fuchsia-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-purple-600 mb-1">
                    <Users className="w-5 h-5 transition-all duration-300 group-hover:scale-110" />
                    <span className="text-sm font-semibold uppercase tracking-wide">Serves</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-purple-700">{recipe.serves.replace(' servings', '')}</p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          {recipe.description && (
            <div className="bg-white p-5 rounded-xl border border-purple-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-purple-300 group animate-fadeIn hover-lift shine-effect relative overflow-hidden" style={{ animationDelay: '200ms' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200/30 to-violet-200/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-0"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-purple-600 transition-all duration-500 group-hover:scale-125 group-hover:rotate-[360deg] animate-pulse" />
                  <h3 className="font-bold text-lg text-gray-900 transition-all duration-300 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-violet-600 group-hover:bg-clip-text">About This Recipe</h3>
                </div>
                <p className="text-gray-700 leading-relaxed transition-all duration-300 group-hover:text-gray-900 group-hover:tracking-wide">
                  {recipe.description}
                </p>
              </div>
            </div>
          )}

          {/* Time Breakdown */}
          {(recipe.prep_time || recipe.cook_time) && (
            <div className="bg-white rounded-xl border border-purple-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-purple-200 animate-fadeIn" style={{ animationDelay: '300ms' }}>
              <div
                className="flex items-center justify-between cursor-pointer hover:bg-purple-50 p-4 transition-all duration-300 group"
                onClick={() => setIsTimeExpanded(!isTimeExpanded)}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg transition-all duration-300 group-hover:bg-purple-200 group-hover:scale-110">
                    <Clock className="w-5 h-5 text-purple-600 transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 transition-colors duration-300 group-hover:text-purple-700">Time Breakdown</h3>
                    <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
                      Click to {isTimeExpanded ? 'hide' : 'show'} details
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="transition-transform duration-300 group-hover:scale-110">
                  {isTimeExpanded ? (
                    <ChevronUp className="w-5 h-5 text-purple-600 transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-purple-600 transition-transform duration-300 group-hover:translate-y-0.5" />
                  )}
                </Button>
              </div>

              {/* Expanded Time Details */}
              {isTimeExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-purple-100 bg-gradient-to-br from-purple-50/50 to-violet-50/50">
                  <div className="pt-4 space-y-3">
                    {recipe.prep_time && (
                      <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                        <span className="text-gray-700 font-medium flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                          Prep Time
                        </span>
                        <span className="font-bold text-gray-900">{recipe.prep_time} min</span>
                      </div>
                    )}
                    {recipe.cook_time && (
                      <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                        <span className="text-gray-700 font-medium flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-violet-400"></span>
                          Cook Time
                        </span>
                        <span className="font-bold text-gray-900">{recipe.cook_time} min</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Nutrition Information */}
          {recipe.nutrients && (
            <div className="bg-white p-5 rounded-xl border border-purple-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-purple-300 group animate-fadeIn hover-lift shine-effect relative overflow-hidden" style={{ animationDelay: '400ms' }}>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-green-200/30 to-emerald-200/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-green-100 rounded-lg transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-green-200 group-hover:to-emerald-200 group-hover:scale-125 group-hover:rotate-12 animate-glow">
                    <span className="text-xl transition-all duration-500 group-hover:scale-125 animate-wiggle">🥗</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 transition-all duration-300 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-emerald-600 group-hover:bg-clip-text">Nutrition Facts</h3>
                </div>
              <div className="border border-purple-100 rounded-xl overflow-hidden">
                <table className="w-full">
                  <tbody className="divide-y divide-purple-50">
                    {recipe.nutrients.calories && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-red-400"></span>
                          Calories
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.calories}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.carbohydrateContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                          Carbohydrates
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.carbohydrateContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.proteinContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                          Protein
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.proteinContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.fatContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                          Total Fat
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.fatContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.saturatedFatContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-700 flex items-center gap-2 pl-8">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-300"></span>
                          Saturated Fat
                        </td>
                        <td className="px-4 py-3 text-right text-gray-600 font-medium">
                          {recipe.nutrients.saturatedFatContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.cholesterolContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-pink-400"></span>
                          Cholesterol
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.cholesterolContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.sodiumContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                          Sodium
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.sodiumContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.fiberContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-400"></span>
                          Fiber
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.fiberContent}
                        </td>
                      </tr>
                    )}
                    {recipe.nutrients.sugarContent && (
                      <tr className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                          Sugar
                        </td>
                        <td className="px-4 py-3 text-right text-gray-700 font-bold">
                          {recipe.nutrients.sugarContent}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

