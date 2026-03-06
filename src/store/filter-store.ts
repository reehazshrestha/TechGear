import { create } from 'zustand';

interface FilterState {
  selectedCategory: string | null;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  setCategory: (category: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: FilterState['sortBy']) => void;
  clearFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  selectedCategory: null,
  searchQuery: '',
  sortBy: 'featured',
  setCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSortBy: (sort) => set({ sortBy: sort }),
  clearFilters: () => set({ selectedCategory: null, searchQuery: '', sortBy: 'featured' }),
}));
