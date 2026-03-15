import React, { useState, useMemo } from 'react';
import { Leaf, BadgeCheck, Circle, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { FoodCard } from '../components/FoodCard';
import { halalRestaurants } from '../data/mockData';

const halalFilters = [
  { id: 'all', label: 'All Halal', icon: Leaf },
  { id: 'certified', label: 'Halal Certified', icon: BadgeCheck },
  { id: 'friendly', label: 'Halal Friendly', icon: Circle },
];

const priceFilters = [
  { id: 'all', label: 'Any Price' },
  { id: 'under300', label: 'Under 300₽', max: 300 },
  { id: 'under200', label: 'Under 200₽', max: 200 },
];

export default function HalalFood() {
  const [halalFilter, setHalalFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');

  const filteredPlaces = useMemo(() => {
    return halalRestaurants.filter(place => {
      if (halalFilter !== 'all' && place.halalStatus !== halalFilter) return false;
      
      if (priceFilter !== 'all') {
        const priceConfig = priceFilters.find(p => p.id === priceFilter);
        if (priceConfig?.max && place.avgPrice > priceConfig.max) return false;
      }
      
      return true;
    });
  }, [halalFilter, priceFilter]);

  const certifiedCount = halalRestaurants.filter(r => r.halalStatus === 'certified').length;
  const friendlyCount = halalRestaurants.filter(r => r.halalStatus === 'friendly').length;

  return (
    <div className="min-h-screen bg-paper" data-testid="halal-food-page">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-halal/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-halal rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-halal/10 text-halal border-0">
              {halalRestaurants.length} Halal Options
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Halal Food Near UNN
          </h1>
          <p className="text-textMuted max-w-2xl">
            Find verified halal and halal-friendly restaurants near campus. 
            All listings are checked for halal compliance.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Halal Info Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <Card className="border-halal/20 bg-halal/5">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-halal rounded-xl flex items-center justify-center shrink-0">
                <BadgeCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-poppins font-bold text-2xl text-halal">{certifiedCount}</p>
                <p className="text-sm text-textMuted">Halal Certified</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-blue-500/20 bg-blue-50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shrink-0">
                <Circle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-poppins font-bold text-2xl text-blue-600">{friendlyCount}</p>
                <p className="text-sm text-textMuted">Halal Friendly</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-purple-500/20 bg-purple-50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-poppins font-bold text-2xl text-purple-600">{halalRestaurants.length}</p>
                <p className="text-sm text-textMuted">Vegetarian Available</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            {/* Halal Status Filter */}
            <div>
              <p className="text-sm font-medium text-secondary mb-2">Halal Status</p>
              <div className="flex flex-wrap gap-2">
                {halalFilters.map(filter => {
                  const Icon = filter.icon;
                  return (
                    <Button
                      key={filter.id}
                      variant={halalFilter === filter.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setHalalFilter(filter.id)}
                      className={`rounded-full ${
                        halalFilter === filter.id 
                          ? 'bg-halal hover:bg-halal/90' 
                          : 'border-halal/30 text-halal hover:bg-halal/10'
                      }`}
                      data-testid={`halal-filter-${filter.id}`}
                    >
                      <Icon className="w-4 h-4 mr-1" />
                      {filter.label}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <p className="text-sm font-medium text-secondary mb-2">Price Range</p>
              <div className="flex flex-wrap gap-2">
                {priceFilters.map(filter => (
                  <Button
                    key={filter.id}
                    variant={priceFilter === filter.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPriceFilter(filter.id)}
                    className={`rounded-full ${
                      priceFilter === filter.id 
                        ? 'bg-primary hover:bg-primary/90' 
                        : ''
                    }`}
                    data-testid={`price-filter-${filter.id}`}
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-textMuted">
            Showing <span className="font-medium text-secondary">{filteredPlaces.length}</span> halal places
          </p>
        </div>

        {filteredPlaces.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlaces.map(place => (
              <FoodCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl">
            <div className="w-20 h-20 bg-halal/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-halal" />
            </div>
            <h3 className="font-poppins font-semibold text-xl mb-2">No results</h3>
            <p className="text-textMuted">Try adjusting your filters</p>
          </div>
        )}

        {/* Halal Legend */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-poppins font-semibold text-lg mb-4">Understanding Halal Labels</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Badge className="bg-halal text-white shrink-0">
                <BadgeCheck className="w-3 h-3 mr-1" />
                Certified
              </Badge>
              <p className="text-sm text-textMuted">
                Restaurant has official halal certification. All meat is sourced from certified halal suppliers.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className="bg-blue-500 text-white shrink-0">
                <Circle className="w-3 h-3 mr-1" />
                Friendly
              </Badge>
              <p className="text-sm text-textMuted">
                Restaurant offers halal options or vegetarian alternatives. May have non-halal items on menu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
