import React, { useState, useMemo } from 'react';
import { Sparkles, Wallet, Utensils, Clock, Search, ArrowRight, Leaf, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Slider } from '../components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { FoodCard } from '../components/FoodCard';
import { restaurants } from '../data/mockData';

const foodTypes = [
  { id: 'any', label: 'Any', icon: Utensils },
  { id: 'halal', label: 'Halal', icon: Leaf },
  { id: 'vegetarian', label: 'Vegetarian', icon: Leaf },
];

const mealTimes = [
  { id: 'breakfast', label: 'Breakfast', time: '07:00 - 10:00' },
  { id: 'lunch', label: 'Lunch', time: '11:00 - 14:00' },
  { id: 'dinner', label: 'Dinner', time: '17:00 - 21:00' },
  { id: 'late', label: 'Late Night', time: '21:00 - 02:00' },
];

export default function SmartMealFinder() {
  const [budget, setBudget] = useState([300]);
  const [foodType, setFoodType] = useState('any');
  const [mealTime, setMealTime] = useState('lunch');
  const [hasSearched, setHasSearched] = useState(false);

  const results = useMemo(() => {
    if (!hasSearched) return [];
    
    return restaurants.filter(place => {
      if (place.type === 'grocery') return false;
      if (place.avgPrice > budget[0]) return false;
      
      if (foodType === 'halal' && !place.isHalal) return false;
      if (foodType === 'vegetarian') {
        // Include halal-friendly places and cafes for vegetarian
        if (!place.isHalal && place.cuisine !== 'Vegetarian') return false;
      }
      
      // Filter by meal time (check if open during that time)
      const openHour = parseInt(place.openHours.split(':')[0]);
      const closeHour = parseInt(place.openHours.split(' - ')[1]?.split(':')[0] || '23');
      
      if (mealTime === 'breakfast' && openHour > 10) return false;
      if (mealTime === 'lunch' && (openHour > 12 || closeHour < 14)) return false;
      if (mealTime === 'dinner' && closeHour < 19) return false;
      if (mealTime === 'late' && closeHour < 22) return false;
      
      return true;
    }).sort((a, b) => b.rating - a.rating);
  }, [budget, foodType, mealTime, hasSearched]);

  const handleSearch = () => {
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen bg-paper" data-testid="smart-finder-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-pink-500/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-pink-500/10 text-pink-600 border-0">
              AI-Powered
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Smart Meal Finder
          </h1>
          <p className="text-textMuted max-w-2xl">
            Tell us your preferences and we'll find the perfect meal for you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Finder Controls */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-gray-100">
              <CardHeader>
                <CardTitle className="font-poppins flex items-center gap-2">
                  <Search className="w-5 h-5 text-primary" />
                  Find Your Meal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Budget Slider */}
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Wallet className="w-4 h-4 text-primary" />
                    Budget: {budget[0]}₽
                  </Label>
                  <Slider
                    value={budget}
                    onValueChange={setBudget}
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

                {/* Food Type */}
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Utensils className="w-4 h-4 text-primary" />
                    Food Type
                  </Label>
                  <RadioGroup value={foodType} onValueChange={setFoodType} className="grid grid-cols-3 gap-2">
                    {foodTypes.map(type => (
                      <div key={type.id}>
                        <RadioGroupItem
                          value={type.id}
                          id={type.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={type.id}
                          className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                            foodType === type.id 
                              ? 'border-primary bg-primary/10' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <type.icon className={`w-5 h-5 ${foodType === type.id ? 'text-primary' : 'text-gray-400'}`} />
                          <span className="text-xs font-medium">{type.label}</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Meal Time */}
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-primary" />
                    Meal Time
                  </Label>
                  <RadioGroup value={mealTime} onValueChange={setMealTime} className="space-y-2">
                    {mealTimes.map(time => (
                      <div key={time.id}>
                        <RadioGroupItem
                          value={time.id}
                          id={time.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={time.id}
                          className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${
                            mealTime === time.id 
                              ? 'border-primary bg-primary/10' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="font-medium">{time.label}</span>
                          <span className="text-xs text-textMuted">{time.time}</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <Button 
                  onClick={handleSearch}
                  className="w-full bg-primary hover:bg-primary/90 rounded-full h-12 text-base"
                  data-testid="find-meals-btn"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Find Meals
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {!hasSearched ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-10 h-10 text-pink-500" />
                </div>
                <h3 className="font-poppins font-semibold text-xl text-secondary mb-2">
                  Ready to Find Your Perfect Meal?
                </h3>
                <p className="text-textMuted max-w-md mx-auto">
                  Set your budget, food preferences, and meal time, then click "Find Meals" to see personalized recommendations.
                </p>
              </div>
            ) : results.length > 0 ? (
              <>
                {/* Results Summary */}
                <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-100">
                  <div className="flex items-center gap-4 flex-wrap">
                    <Badge className="bg-primary/10 text-primary border-0">
                      <Wallet className="w-3 h-3 mr-1" />
                      Budget: {budget[0]}₽
                    </Badge>
                    <Badge className="bg-pink-100 text-pink-600 border-0">
                      <Utensils className="w-3 h-3 mr-1" />
                      {foodTypes.find(t => t.id === foodType)?.label}
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-600 border-0">
                      <Clock className="w-3 h-3 mr-1" />
                      {mealTimes.find(t => t.id === mealTime)?.label}
                    </Badge>
                  </div>
                  <p className="text-textMuted mt-3">
                    Found <span className="font-semibold text-secondary">{results.length}</span> matching places
                  </p>
                </div>

                {/* Results Grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {results.map(place => (
                    <FoodCard key={place.id} place={place} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="font-poppins font-semibold text-xl text-secondary mb-2">
                  No Matches Found
                </h3>
                <p className="text-textMuted max-w-md mx-auto mb-4">
                  Try increasing your budget or changing your preferences to see more options.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => setBudget([400])}
                  className="rounded-full"
                >
                  Increase Budget to 400₽
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
