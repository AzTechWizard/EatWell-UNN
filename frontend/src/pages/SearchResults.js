import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { FoodCard } from '../components/FoodCard';
import { restaurants } from '../data/mockData';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = useMemo(() => {
    if (!query.trim()) return [];
    
    const lowerQuery = query.toLowerCase();
    
    // Handle price queries like "under 200" or "under 300"
    const priceMatch = lowerQuery.match(/under\s*(\d+)/i);
    const maxPrice = priceMatch ? parseInt(priceMatch[1]) : null;
    
    // Remove price part from search terms for text matching
    const cleanQuery = lowerQuery.replace(/under\s*\d+/i, '').trim();
    const searchTerms = cleanQuery ? cleanQuery.split(' ').filter(t => t.length > 0) : [];
    
    return restaurants.filter(place => {
      // If price filter exists, check price first
      if (maxPrice !== null && place.avgPrice > maxPrice) {
        return false;
      }
      
      // If only price filter (no other terms), return all matching price
      if (searchTerms.length === 0 && maxPrice !== null) {
        return true;
      }
      
      // Text search
      const searchableText = [
        place.name,
        place.nameRu,
        place.cuisine,
        place.type,
        place.address,
        ...(place.popularDishes || []),
        ...(place.popularItems || []),
        ...(place.tags || []),
        place.isHalal ? 'halal' : '',
        'food', 'restaurant', 'cafe', 'meal',
      ].join(' ').toLowerCase();

      return searchTerms.length === 0 || searchTerms.some(term => searchableText.includes(term));
    });
  }, [query]);

  return (
    <div className="min-h-screen bg-paper" data-testid="search-results-page">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Search className="w-6 h-6 text-primary" />
            <h1 className="font-poppins text-2xl md:text-3xl font-bold text-secondary">
              Search Results
            </h1>
          </div>
          <p className="text-textMuted">
            {results.length} results for "<span className="text-secondary font-medium">{query}</span>"
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {results.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(place => (
              <FoodCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-poppins font-semibold text-xl text-secondary mb-2">
              No Results Found
            </h3>
            <p className="text-textMuted max-w-md mx-auto mb-4">
              We couldn't find any food places matching "{query}". 
              Try different keywords or browse our categories.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-sm text-textMuted">Try searching:</span>
              {['halal', 'cheap lunch', 'under 200', 'cafeteria'].map(suggestion => (
                <a
                  key={suggestion}
                  href={`/search?q=${encodeURIComponent(suggestion)}`}
                  className="text-sm text-primary hover:underline"
                >
                  {suggestion}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
