import { Search, Database, AlertCircle } from 'lucide-react';

export function NoResults() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-2xl border border-purple-100 shadow-sm transition-all duration-500 hover:shadow-2xl animate-fadeInScale hover-lift shine-effect relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-transparent to-violet-50 opacity-0 hover:opacity-100 transition-opacity duration-700"></div>
      <div className="relative z-10">
        <div className="p-4 bg-purple-100 rounded-full mb-4 transition-all duration-500 hover:bg-gradient-to-br hover:from-purple-200 hover:to-violet-200 hover:scale-125 hover:rotate-[360deg] animate-glow">
          <Search className="w-12 h-12 text-purple-600 transition-transform duration-500 hover:scale-125" />
        </div>
        <h3 className="text-2xl font-bold mb-2 text-gray-900 transition-all duration-300 hover:text-transparent hover:bg-gradient-to-r hover:from-purple-600 hover:to-violet-600 hover:bg-clip-text hover:scale-105 gradient-text-animated">No recipes found</h3>
        <p className="text-gray-600 text-center max-w-md transition-all duration-300 hover:text-gray-900 hover:tracking-wide">
          We couldn't find any recipes matching your search criteria. Try adjusting your filters or search terms.
        </p>
        <div className="mt-6 text-4xl transition-all duration-500 hover:scale-150 cursor-pointer animate-wiggle">🔍</div>
      </div>
    </div>
  );
}

export function NoData() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-2xl border border-purple-100 shadow-sm">
      <div className="p-4 bg-purple-100 rounded-full mb-4">
        <Database className="w-12 h-12 text-purple-600" />
      </div>
      <h3 className="text-2xl font-bold mb-2 text-gray-900">No recipes available</h3>
      <p className="text-gray-600 text-center max-w-md">
        There are no recipes in the database yet. Please import recipe data to get started.
      </p>
      <div className="mt-6 text-4xl">📚</div>
    </div>
  );
}

export function ErrorState({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-2xl border border-red-100 shadow-sm">
      <div className="p-4 bg-red-100 rounded-full mb-4">
        <AlertCircle className="w-12 h-12 text-red-600" />
      </div>
      <h3 className="text-2xl font-bold mb-2 text-gray-900">Something went wrong</h3>
      <p className="text-gray-600 text-center max-w-md">
        {message || 'An error occurred while loading recipes. Please try again later.'}
      </p>
      <div className="mt-6 text-4xl">⚠️</div>
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="flex items-center justify-center py-20 animate-fadeIn">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-purple-200 rounded-full"></div>
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0 shadow-lg"></div>
          <div className="absolute inset-0 bg-purple-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
        </div>
        <p className="text-gray-700 font-semibold flex items-center gap-2 animate-pulse">
          <span className="text-2xl animate-bounce">🍳</span>
          Loading delicious recipes...
        </p>
      </div>
    </div>
  );
}

