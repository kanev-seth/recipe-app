import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Select } from './ui/Select';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: PaginationProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 border-t border-purple-100 bg-gradient-to-r from-purple-50 to-violet-50 transition-all duration-300 hover:from-purple-100 hover:to-violet-100 animate-fadeIn rounded-b-2xl shadow-lg">
      {/* Results info */}
      <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md group border border-purple-100">
        <div className="p-2 bg-gradient-to-br from-purple-100 to-violet-100 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
          <span className="text-xl transition-transform duration-300 group-hover:scale-125">📊</span>
        </div>
        <div className="text-sm font-semibold">
          <span className="text-gray-600">Showing </span>
          <span className="text-purple-600 text-lg transition-all duration-300 group-hover:text-purple-700">{startItem}-{endItem}</span>
          <span className="text-gray-600"> of </span>
          <span className="text-purple-600 text-lg transition-all duration-300 group-hover:text-purple-700">{totalItems.toLocaleString()}</span>
        </div>
      </div>

      {/* Center controls */}
      <div className="flex items-center gap-4">
        {/* Items per page selector */}
        <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl shadow-sm border border-purple-100 transition-all duration-300 hover:scale-105 hover:shadow-md group">
          <span className="text-sm text-gray-700 font-semibold transition-all duration-300 group-hover:text-purple-600">Rows:</span>
          <Select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="w-16 h-8 text-sm font-bold shine-effect"
          >
            <option value={15}>15</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </Select>
        </div>

        {/* Page navigation */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="shadow-sm group"
          >
            <ChevronLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="hidden sm:inline">Previous</span>
          </Button>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 animate-glow">
            <span className="text-sm font-bold text-white">Page</span>
            <span className="text-lg font-black text-white px-2 py-1 bg-white/20 rounded-lg backdrop-blur-sm">{currentPage}</span>
            <span className="text-sm font-bold text-white/80">of</span>
            <span className="text-lg font-black text-white">{totalPages}</span>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="shadow-sm group"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

