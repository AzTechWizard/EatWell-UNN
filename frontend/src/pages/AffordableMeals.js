import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Slider } from '../components/ui/slider';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { FoodCard } from '../components/FoodCard';
import { restaurants } from '../data/mockData';

export default function AffordableMeals() {
  const [priceRange, setPriceRange] = useState([500]);
  const [maxDistance, setMaxDistance] = useState([2]);
  const [openNow, setOpenNow] = useState(false);
  const [studentDiscount, setStudentDiscount] = useState(false);
  const [selectedType, setSelectedType] = useState('all');

  const foodPlaces = restaurants.filter(r => r.type !== 'grocery');
  const foodTypes = ['all', 'fast-food', 'cafeteria', 'restaurant', 'cafe'];

  const filteredPlaces = useMemo(() => {
    return foodPlaces.filter(place => {
      if (place.avgPrice > priceRange[0]) return false;
      if (place.distance > maxDistance[0]) return false;
      if (openNow && !place.isOpen) return false;
      if (studentDiscount && !place.studentDiscount) return false;
      if (selectedType !== 'all' && place.type !== selectedType) return false;
      return true;
    }).sort((a, b) => a.avgPrice - b.avgPrice);
  }, [priceRange, maxDistance, openNow, studentDiscount, selectedType]);

  const clearFilters = () => {
    setPriceRange([500]);
    setMaxDistance([2]);
    setOpenNow(false);
    setStudentDiscount(false);
    setSelectedType('all');
  };

  const activeFiltersCount = [
    priceRange[0] < 500,
    maxDistance[0] < 2,
    openNow,
    studentDiscount,
    selectedType !== 'all'
  ].filter(Boolean).length;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Max Price: {priceRange[0]}₽</Label>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={500}
          min={100}
          step={50}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-textMuted mt-1">
          <span>100₽</span>
          <span>500₽</span>
        </div>
      </div>

      {/* Distance */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Max Distance: {maxDistance[0]} km</Label>
        <Slider
          value={maxDistance}
          onValueChange={setMaxDistance}
          max={2}
          min={0.1}
          step={0.1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-textMuted mt-1">
          <span>0.1 km</span>
          <span>2 km</span>
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Food Type</Label>
        <div className="flex flex-wrap gap-2">
          {foodTypes.map(type => (
            <Badge
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              className={`cursor-pointer capitalize ${
                selectedType === type 
                  ? 'bg-primary text-white' 
                  : 'hover:bg-primary/10'
              }`}
              onClick={() => setSelectedType(type)}
            >
              {type === 'all' ? 'All Types' : type.replace('-', ' ')}
            </Badge>
          ))}
        </div>
      </div>

      {/* Switches */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="open-now" className="text-sm">Open Now</Label>
          <Switch id="open-now" checked={openNow} onCheckedChange={setOpenNow} />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="student-discount" className="text-sm">Student Discount</Label>
          <Switch id="student-discount" checked={studentDiscount} onCheckedChange={setStudentDiscount} />
        </div>
      </div>

      {activeFiltersCount > 0 && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-paper" data-testid="affordable-meals-page">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-2">
            Affordable Meals
          </h1>
          <p className="text-textMuted">
            Find cheap food options near UNN campus
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-poppins font-semibold text-lg">Filters</h3>
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary">{activeFiltersCount} active</Badge>
                )}
              </div>
              <FilterContent />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <p className="text-textMuted">
                {filteredPlaces.length} places found
              </p>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="rounded-full">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <Badge className="ml-2 bg-primary">{activeFiltersCount}</Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-[80vh] rounded-t-3xl">
                  <SheetHeader className="mb-6">
                    <SheetTitle>Filter Options</SheetTitle>
                  </SheetHeader>
                  <FilterContent />
                </SheetContent>
              </Sheet>
            </div>

            {/* Results Count - Desktop */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-textMuted">
                Showing <span className="font-medium text-secondary">{filteredPlaces.length}</span> affordable places
              </p>
            </div>

            {/* Results Grid */}
            {filteredPlaces.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPlaces.map(place => (
                  <FoodCard key={place.id} place={place} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-poppins font-semibold text-xl mb-2">No results found</h3>
                <p className="text-textMuted mb-4">Try adjusting your filters</p>
                <Button onClick={clearFilters} variant="outline" className="rounded-full">
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
