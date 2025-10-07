import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import { Recipe, SearchFilters } from '@/types/recipe.types';
import { StarRating } from './StarRating';
import { Input } from './ui/Input';
import { cn } from '@/lib/utils';
import { Search, ChefHat, Globe, Clock, Users, Filter, X, Sparkles, ChevronUp } from 'lucide-react';
import { Button } from './ui/Button';

interface RecipeTableProps {
  recipes: Recipe[];
  onRowClick: (recipe: Recipe) => void;
  onFiltersChange: (filters: SearchFilters) => void;
}

export function RecipeTable({ recipes, onRowClick, onFiltersChange }: RecipeTableProps) {
  // Local filter state (not applied yet)
  const [pendingFilters, setPendingFilters] = useState<SearchFilters>({});
  const [appliedFilters, setAppliedFilters] = useState<SearchFilters>({});
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    setPendingFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const applyFilters = () => {
    const cleanedFilters = { ...pendingFilters };
    // Remove empty filters
    Object.keys(cleanedFilters).forEach((k) => {
      if (!cleanedFilters[k as keyof SearchFilters]) {
        delete cleanedFilters[k as keyof SearchFilters];
      }
    });
    setAppliedFilters(cleanedFilters);
    onFiltersChange(cleanedFilters);
  };

  const clearFilters = () => {
    setPendingFilters({});
    setAppliedFilters({});
    onFiltersChange({});
  };

  const hasActiveFilters = Object.keys(appliedFilters).length > 0;
  const hasPendingChanges = JSON.stringify(pendingFilters) !== JSON.stringify(appliedFilters);

  const columns = useMemo<ColumnDef<Recipe>[]>(
    () => [
      {
        accessorKey: 'title',
        header: () => (
          <div className="flex items-center gap-2 group">
            <ChefHat className="w-4 h-4 text-purple-600 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125" />
            <span className="transition-colors duration-300 group-hover:text-purple-700">Recipe</span>
          </div>
        ),
        cell: ({ getValue }) => (
          <div className="min-w-[200px] max-w-xs truncate font-semibold text-gray-900 group-hover:text-purple-700 transition-all duration-300" title={getValue() as string}>
            {getValue() as string}
          </div>
        ),
      },
      {
        accessorKey: 'cuisine',
        header: () => (
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-purple-600" />
            <span>Cuisine</span>
          </div>
        ),
        cell: ({ getValue }) => {
          const cuisine = getValue() as string;
          return (
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium transition-all duration-300 hover:bg-purple-100 hover:scale-105 hover:shadow-sm">
              <span className="transition-transform duration-300 group-hover:rotate-12">🌍</span>
              {cuisine || 'N/A'}
            </div>
          );
        },
      },
      {
        accessorKey: 'rating',
        header: 'Rating',
        cell: ({ getValue }) => <StarRating rating={getValue() as number | null} />,
      },
      {
        accessorKey: 'total_time',
        header: () => (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-600" />
            <span>Time</span>
          </div>
        ),
        cell: ({ getValue }) => {
          const time = getValue() as number | null;
          return (
            <div className="flex items-center gap-2 text-gray-700 font-medium transition-all duration-300 group-hover:text-purple-700">
              <div className="w-2 h-2 rounded-full bg-purple-400 transition-all duration-300 group-hover:scale-150 group-hover:bg-purple-600"></div>
              {time ? `${time} min` : 'N/A'}
            </div>
          );
        },
      },
      {
        accessorKey: 'serves',
        header: () => (
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-600" />
            <span>Serves</span>
          </div>
        ),
        cell: ({ getValue }) => (
          <div className="text-gray-700 font-medium whitespace-nowrap">
            {getValue() as string || 'N/A'}
          </div>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: recipes,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-4">
      {/* Filter Control Bar */}
      <div className="flex items-center justify-between gap-4 p-4 bg-gradient-to-r from-purple-50 via-violet-50 to-purple-50 rounded-2xl border border-purple-200 shadow-lg animate-fadeIn">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-purple-600 to-violet-600 rounded-xl shadow-lg animate-glow">
            <Filter className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <span>Smart Filters</span>
              {hasActiveFilters && (
                <span className="px-2 py-0.5 bg-purple-600 text-white text-xs rounded-full animate-pulse">
                  {Object.keys(appliedFilters).length} active
                </span>
              )}
            </h3>
            <p className="text-sm text-gray-600">Set your filters and click Apply to search</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className="transition-all duration-300 hover:scale-105"
          >
            {isFilterExpanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-1" />
                Hide Filters
              </>
            ) : (
              <>
                <Filter className="w-4 h-4 mr-1" />
                Show Filters
              </>
            )}
          </Button>
          
          {hasPendingChanges && (
            <Button
              size="sm"
              onClick={applyFilters}
              className="animate-bounce"
            >
              <Sparkles className="w-4 h-4 mr-1" />
              Apply Filters
            </Button>
          )}
          
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="transition-all duration-300 hover:scale-105"
            >
              <X className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden bg-white shadow-xl shadow-purple-100/50 border border-purple-100 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-200/50 animate-fadeInScale">
        <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-purple-50 via-violet-50 to-purple-50">
            <tr>
              {table.getHeaderGroups()[0].headers.map((header) => (
                <th
                  key={header.id}
                  className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wide"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
            {/* Filter row */}
            {isFilterExpanded && (
              <tr className="bg-gradient-to-r from-purple-50/50 via-white to-violet-50/50 border-t border-b border-purple-100 animate-fadeIn">
                <th className="px-6 py-4">
                  <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 transition-all duration-300 group-hover:scale-125" />
                    <Input
                      placeholder="Search recipes..."
                      value={pendingFilters.title || ''}
                      onChange={(e) => handleFilterChange('title', e.target.value)}
                      className="h-11 pl-10 bg-white/80 backdrop-blur-sm"
                    />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="relative group">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12" />
                    <Input
                      placeholder="Cuisine..."
                      value={pendingFilters.cuisine || ''}
                      onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                      className="h-11 pl-10 bg-white/80 backdrop-blur-sm"
                    />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <Input
                    placeholder="e.g., >=4.5"
                    value={pendingFilters.rating || ''}
                    onChange={(e) => handleFilterChange('rating', e.target.value)}
                    className="h-11 text-center bg-white/80 backdrop-blur-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">Use: &gt;=4.5 or &lt;3</p>
                </th>
                <th className="px-6 py-4">
                  <div className="relative group">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 transition-all duration-300 group-hover:scale-125 group-hover:rotate-[360deg]" />
                    <Input
                      placeholder="e.g., <=60"
                      value={pendingFilters.total_time || ''}
                      onChange={(e) => handleFilterChange('total_time', e.target.value)}
                      className="h-11 pl-10 bg-white/80 backdrop-blur-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">Minutes: &lt;=60 or &gt;30</p>
                  </div>
                </th>
                <th className="px-6 py-4">
                  {/* No filter for serves */}
                </th>
              </tr>
            )}
          </thead>
          <tbody className="divide-y divide-purple-50">
            {table.getRowModel().rows.map((row, index) => (
              <tr
                key={row.id}
                onClick={() => onRowClick(row.original)}
                className={cn(
                  "cursor-pointer transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-violet-50 group hover:shadow-md hover:scale-[1.01] hover:-translate-y-0.5"
                )}
                style={{ 
                  animationDelay: `${index * 50}ms`,
                  animation: 'fadeIn 0.5s ease-out forwards'
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-6 py-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </div>
  );
}

