export interface Nutrients {
  calories?: string;
  carbohydrateContent?: string;
  cholesterolContent?: string;
  fiberContent?: string;
  proteinContent?: string;
  saturatedFatContent?: string;
  sodiumContent?: string;
  sugarContent?: string;
  fatContent?: string;
}

export interface Recipe {
  id?: number;
  cuisine: string | null;
  title: string;
  rating: number | null;
  prep_time: number | null;
  cook_time: number | null;
  total_time: number | null;
  description: string | null;
  nutrients: Nutrients | null;
  serves: string | null;
  created_at?: string;
}

export interface PaginatedResponse<T> {
  page: number;
  limit: number;
  total: number;
  data: T[];
}

export interface SearchFilters {
  calories?: string;
  title?: string;
  cuisine?: string;
  total_time?: string;
  rating?: string;
}

