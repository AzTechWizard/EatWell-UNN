import React from 'react';
import { ShoppingCart, Clock, MapPin, Star, Tag } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { groceryStores } from '../data/mockData';

const commonPrices = [
  { item: 'Bread (Хлеб)', price: '35-50₽', category: 'Bakery' },
  { item: 'Eggs 10pc', price: '80-100₽', category: 'Dairy' },
  { item: 'Milk 1L', price: '60-80₽', category: 'Dairy' },
  { item: 'Chicken 1kg', price: '180-250₽', category: 'Meat' },
  { item: 'Rice 1kg', price: '70-90₽', category: 'Grains' },
  { item: 'Pasta 500g', price: '50-70₽', category: 'Grains' },
  { item: 'Potatoes 1kg', price: '30-50₽', category: 'Vegetables' },
  { item: 'Onions 1kg', price: '25-40₽', category: 'Vegetables' },
];

export default function GroceryStores() {
  return (
    <div className="min-h-screen bg-paper" data-testid="grocery-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-orange-500/10 text-orange-600 border-0">
              Budget Shopping
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Grocery Stores
          </h1>
          <p className="text-textMuted max-w-2xl">
            Affordable supermarkets near campus. Cook your own meals and save money!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Store Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {groceryStores.map(store => (
            <Card key={store.id} className="overflow-hidden hover:shadow-lg transition-all" data-testid={`grocery-card-${store.id}`}>
              <div className="h-40 relative">
                <img 
                  src={store.image} 
                  alt={store.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-poppins font-semibold text-lg text-white">
                    {store.name}
                  </h3>
                  <p className="text-sm text-white/80">{store.nameRu}</p>
                </div>
              </div>
              
              <CardContent className="p-4">
                {/* Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-textMuted">
                      <MapPin className="w-4 h-4" />
                      <span>{store.address}</span>
                    </div>
                    <span className="text-primary font-medium">{store.distance} km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-textMuted">
                    <Clock className="w-4 h-4" />
                    <span>{store.openHours}</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="font-medium">{store.rating}</span>
                    <span className="text-sm text-textMuted">({store.reviews})</span>
                  </div>
                </div>

                {/* Sample Prices */}
                <div>
                  <p className="text-xs text-textMuted uppercase tracking-wide mb-2">Sample Prices</p>
                  <div className="space-y-1">
                    {store.popularItems?.slice(0, 3).map((item, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Price Guide */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Tag className="w-6 h-6 text-primary" />
            <h2 className="font-poppins text-2xl font-bold text-secondary">
              Student Grocery Price Guide
            </h2>
          </div>
          
          <p className="text-textMuted mb-6">
            Average prices at local supermarkets. Prices may vary by store and season.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {commonPrices.map((item, idx) => (
              <div key={idx} className="bg-paper rounded-xl p-4">
                <Badge variant="outline" className="mb-2 text-xs">
                  {item.category}
                </Badge>
                <h4 className="font-medium text-secondary">{item.item}</h4>
                <p className="text-primary font-semibold text-lg">{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-primary/5 rounded-2xl p-6 border border-primary/10">
          <h3 className="font-poppins font-semibold text-lg text-secondary mb-4">
            Money-Saving Tips
          </h3>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm text-textMuted">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Check for evening discounts on bread and prepared foods
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Buy in bulk for items like rice, pasta, and grains
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Compare prices between stores - Pyaterochka is usually cheapest
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Use store loyalty cards for additional discounts
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
