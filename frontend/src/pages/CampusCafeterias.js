import React from 'react';
import { Building, Clock, MapPin, Star, Utensils } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { cafeterias } from '../data/mockData';

export default function CampusCafeterias() {
  return (
    <div className="min-h-screen bg-paper" data-testid="cafeterias-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-blue-500/10 text-blue-600 border-0">
              On Campus
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Campus Cafeterias
          </h1>
          <p className="text-textMuted max-w-2xl">
            University canteens and cafeterias. The cheapest and most convenient food options on campus.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
          <h3 className="font-poppins font-semibold text-blue-800 mb-2">
            Student Cafeterias
          </h3>
          <p className="text-blue-700 text-sm">
            All university cafeterias accept student cards and offer discounted prices for UNN students. 
            Meals are prepared fresh daily with traditional Russian cuisine.
          </p>
        </div>

        {/* Cafeteria Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {cafeterias.map(cafe => (
            <Card key={cafe.id} className="overflow-hidden hover:shadow-lg transition-all" data-testid={`cafeteria-card-${cafe.id}`}>
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="sm:w-48 h-48 sm:h-auto shrink-0">
                  <img 
                    src={cafe.image} 
                    alt={cafe.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <CardContent className="p-5 flex-1">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-poppins font-semibold text-lg text-secondary">
                        {cafe.name}
                      </h3>
                      <p className="text-sm text-textMuted">{cafe.nameRu}</p>
                    </div>
                    <div className="flex items-center gap-1 bg-accent/10 px-2 py-1 rounded-full">
                      <Star className="w-3.5 h-3.5 text-accent fill-current" />
                      <span className="text-sm font-medium">{cafe.rating}</span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-textMuted">
                      <MapPin className="w-4 h-4" />
                      <span>{cafe.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-textMuted">
                      <Clock className="w-4 h-4" />
                      <span>{cafe.openHours}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      Avg {cafe.avgPrice}₽
                    </Badge>
                    <span className="text-sm text-textMuted">{cafe.distance} km from main gate</span>
                  </div>

                  {/* Popular Dishes */}
                  <div>
                    <p className="text-xs text-textMuted uppercase tracking-wide mb-2">Popular Dishes</p>
                    <div className="flex flex-wrap gap-1.5">
                      {cafe.popularDishes?.map((dish, idx) => (
                        <span 
                          key={idx}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {dish}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Typical Prices Section */}
        <div className="mt-12">
          <h2 className="font-poppins text-2xl font-bold text-secondary mb-6">
            Typical Cafeteria Prices
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Soup (Борщ, Solyanka)', price: '50-80₽', icon: '🍲' },
              { name: 'Main Course (Kotleta, Fish)', price: '80-120₽', icon: '🍽️' },
              { name: 'Side Dish (Rice, Grechka)', price: '30-50₽', icon: '🍚' },
              { name: 'Kompot / Tea', price: '20-40₽', icon: '🍵' },
            ].map((item, idx) => (
              <Card key={idx} className="bg-white">
                <CardContent className="p-4 text-center">
                  <span className="text-3xl mb-2 block">{item.icon}</span>
                  <h4 className="font-medium text-secondary mb-1">{item.name}</h4>
                  <p className="text-primary font-semibold">{item.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
