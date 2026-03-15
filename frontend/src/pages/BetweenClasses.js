import React, { useState, useMemo } from 'react';
import { Clock, Zap, Coffee, Utensils, Timer } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { FoodCardCompact } from '../components/FoodCard';
import { quickFoodByTime, restaurants } from '../data/mockData';

const timeOptions = [
  { id: 10, label: '10 min', desc: 'Grab-and-go snacks', icon: Zap, color: 'bg-red-500' },
  { id: 20, label: '20 min', desc: 'Street food or takeaway', icon: Coffee, color: 'bg-orange-500' },
  { id: 30, label: '30 min', desc: 'Cafeteria meals', icon: Utensils, color: 'bg-primary' },
];

const quickSnacks = [
  { name: 'Coffee + Croissant', place: 'Coffee House UNN', time: 5, price: 150 },
  { name: 'Sandwich', place: 'SPAR Express', time: 3, price: 100 },
  { name: 'Samsa (pastry)', place: 'Eastern Delights', time: 5, price: 80 },
];

export default function BetweenClasses() {
  const [selectedTime, setSelectedTime] = useState(20);

  const availablePlaces = useMemo(() => {
    return restaurants.filter(r => 
      r.type !== 'grocery' && 
      r.timeToServe <= selectedTime && 
      r.distance <= 0.5
    ).sort((a, b) => a.timeToServe - b.timeToServe);
  }, [selectedTime]);

  return (
    <div className="min-h-screen bg-paper" data-testid="between-classes-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-orange-500/10 text-orange-600 border-0">
              Quick Meals
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Meal Between Classes
          </h1>
          <p className="text-textMuted max-w-2xl">
            Find food that fits your break time. Select how long you have between lectures.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Time Selector */}
        <div className="mb-8">
          <h2 className="font-poppins text-xl font-semibold text-secondary mb-4">
            How much time do you have?
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {timeOptions.map(option => {
              const Icon = option.icon;
              const isSelected = selectedTime === option.id;
              return (
                <Card 
                  key={option.id}
                  className={`cursor-pointer transition-all ${
                    isSelected 
                      ? 'ring-2 ring-primary border-primary' 
                      : 'hover:shadow-md border-gray-100'
                  }`}
                  onClick={() => setSelectedTime(option.id)}
                  data-testid={`time-option-${option.id}`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 ${option.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-poppins font-bold text-2xl text-secondary mb-1">
                      {option.label}
                    </h3>
                    <p className="text-sm text-textMuted">{option.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Results */}
          <div className="lg:col-span-2">
            <Card className="border-gray-100">
              <CardHeader>
                <CardTitle className="font-poppins flex items-center gap-2">
                  <Timer className="w-5 h-5 text-primary" />
                  Available in {selectedTime} minutes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {availablePlaces.length > 0 ? (
                  <div className="space-y-3">
                    {availablePlaces.map(place => (
                      <div key={place.id} className="flex items-center gap-4" data-testid={`quick-place-${place.id}`}>
                        <FoodCardCompact place={place} />
                        <Badge variant="outline" className="shrink-0 bg-primary/10 text-primary border-primary/20">
                          ~{place.timeToServe} min
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Clock className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                    <p className="text-textMuted">No places found for this time frame</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Tips */}
          <div className="space-y-6">
            {/* Ultra Quick Options */}
            {selectedTime <= 10 && (
              <Card className="border-orange-200 bg-orange-50">
                <CardHeader>
                  <CardTitle className="font-poppins text-lg text-orange-800">
                    <Zap className="w-5 h-5 inline mr-2" />
                    Ultra Quick Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {quickSnacks.map((snack, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div>
                          <p className="font-medium text-secondary">{snack.name}</p>
                          <p className="text-xs text-textMuted">{snack.place}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-primary font-semibold">{snack.price}₽</p>
                          <p className="text-xs text-textMuted">{snack.time} min</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Time Tips */}
            <Card className="border-gray-100">
              <CardHeader>
                <CardTitle className="font-poppins text-lg">Time-Saving Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-textMuted">
                  {selectedTime <= 10 && (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500">•</span>
                        Grab pre-made food from SPAR or Pyaterochka
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500">•</span>
                        Order ahead via phone for shawarma
                      </li>
                    </>
                  )}
                  {selectedTime === 20 && (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500">•</span>
                        Fast food places serve in 8-10 minutes
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-orange-500">•</span>
                        Campus cafeterias are the fastest option
                      </li>
                    </>
                  )}
                  {selectedTime >= 30 && (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        You have time for a proper sit-down meal
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        Student canteens offer full meals under 200₽
                      </li>
                    </>
                  )}
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    Always check the queue before ordering
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Distance Note */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> Only showing places within 500m of campus to ensure you make it back on time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
