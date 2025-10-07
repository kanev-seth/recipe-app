import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number | null;
  maxStars?: number;
}

export function StarRating({ rating, maxStars = 5 }: StarRatingProps) {
  if (rating === null) {
    return <span className="text-sm text-gray-500">No rating</span>;
  }

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1.5 group">
      <div className="flex items-center gap-0.5">
        {/* Full stars */}
        {[...Array(fullStars)].map((_, i) => (
          <Star 
            key={`full-${i}`} 
            className="w-5 h-5 fill-amber-400 text-amber-400 transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer"
            style={{ transitionDelay: `${i * 50}ms` }}
          />
        ))}
        
        {/* Half star */}
        {hasHalfStar && (
          <div className="relative transition-all duration-300 hover:scale-125 hover:rotate-12 cursor-pointer">
            <Star className="w-5 h-5 text-amber-400" />
            <div className="absolute top-0 left-0 overflow-hidden w-1/2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
          </div>
        )}
        
        {/* Empty stars */}
        {[...Array(emptyStars)].map((_, i) => (
          <Star 
            key={`empty-${i}`} 
            className="w-5 h-5 text-gray-300 transition-all duration-300 hover:scale-125 hover:text-gray-400 cursor-pointer"
            style={{ transitionDelay: `${(fullStars + (hasHalfStar ? 1 : 0) + i) * 50}ms` }}
          />
        ))}
      </div>
      
      <span className="ml-1 text-sm font-bold text-gray-900 bg-purple-50 px-2 py-0.5 rounded-full transition-all duration-300 group-hover:bg-purple-100 group-hover:scale-110">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

