import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Utensils, Leaf, Building, ShoppingCart, ChefHat, Moon, Sparkles, Wallet, ArrowRight, Star, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { FoodCard } from '../components/FoodCard';
import { restaurants } from '../data/mockData';

const featureCards = [
  { icon: Utensils, title: 'Affordable Meals', desc: 'Budget-friendly food options', path: '/affordable', color: 'bg-primary' },
  { icon: Leaf, title: 'Halal Restaurants', desc: 'Certified halal food', path: '/halal', color: 'bg-halal' },
  { icon: Building, title: 'Campus Cafeterias', desc: 'Quick meals on campus', path: '/cafeterias', color: 'bg-blue-500' },
  { icon: ShoppingCart, title: 'Grocery Stores', desc: 'Cook your own meals', path: '/grocery', color: 'bg-orange-500' },
  { icon: ChefHat, title: 'Student Recipes', desc: 'Easy dorm cooking', path: '/recipes', color: 'bg-purple-500' },
  { icon: Moon, title: 'Late Night Food', desc: 'Open after midnight', path: '/affordable?filter=late', color: 'bg-indigo-500' },
  { icon: Sparkles, title: 'Smart Meal Finder', desc: 'AI-powered suggestions', path: '/smart-finder', color: 'bg-pink-500' },
  { icon: Wallet, title: 'Budget Planner', desc: 'Track your spending', path: '/budget', color: 'bg-teal-500' },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const popularSpots = restaurants.filter(r => r.type !== 'grocery').slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-white to-accent/5 py-16 md:py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="text-center md:text-left">
              <Badge className="bg-primary/10 text-primary border-0 mb-4 font-medium">
                For UNN Students
              </Badge>
              <h1 className="font-poppins text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-secondary mb-4 md:mb-6 tracking-tight" data-testid="hero-headline">
                Find <span className="text-primary">Affordable Food</span> Near UNN
              </h1>
              <p className="text-base md:text-lg text-textMuted mb-6 md:mb-8 max-w-lg mx-auto md:mx-0">
                Discover cheap meals, halal food, student cafeterias, and grocery stores near campus. 
                Eat well without breaking your budget.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="mb-4 md:mb-6">
                <div className="relative max-w-md mx-auto md:mx-0">
                  <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search meals under 300₽..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 md:pl-12 pr-20 md:pr-24 h-12 md:h-14 rounded-full bg-white shadow-lg border-0 text-sm md:text-base focus:ring-2 focus:ring-primary/30"
                    data-testid="hero-search-input"
                  />
                  <Button 
                    type="submit"
                    className="absolute right-1.5 md:right-2 top-1/2 -translate-y-1/2 rounded-full bg-primary hover:bg-primary-hover px-4 md:px-6 h-9 md:h-10 text-sm"
                    data-testid="hero-search-btn"
                  >
                    Search
                  </Button>
                </div>
              </form>

              <Button 
                onClick={() => navigate('/affordable')}
                className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                data-testid="explore-btn"
              >
                Explore Food Options
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Right Image */}
            <div className="hidden md:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=500&fit=crop"
                  alt="Delicious food"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-textMuted">Average meal</p>
                    <p className="font-poppins font-bold text-xl text-secondary">200₽</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <span className="font-semibold">4.5+ rated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-10 md:py-16 bg-paper" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="font-poppins text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-3 md:mb-4">
              What are you looking for?
            </h2>
            <p className="text-sm md:text-base text-textMuted max-w-2xl mx-auto">
              Quick access to all the food options around Lobachevsky University
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {featureCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Card 
                  key={idx}
                  className="cursor-pointer group hover:shadow-lg transition-all border-gray-100 hover:border-primary/20"
                  onClick={() => navigate(card.path)}
                  data-testid={`feature-card-${idx}`}
                >
                  <CardContent className="p-3 md:p-6 text-center">
                    <div className={`w-10 h-10 md:w-14 md:h-14 ${card.color} rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-2 md:mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                    </div>
                    <h3 className="font-poppins font-semibold text-sm md:text-base text-secondary mb-0.5 md:mb-1">{card.title}</h3>
                    <p className="text-xs md:text-sm text-textMuted hidden sm:block">{card.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Student Food Spots */}
      <section className="py-10 md:py-16" data-testid="popular-spots-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <div>
              <h2 className="font-poppins text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-1 md:mb-2">
                Popular Student Spots
              </h2>
              <p className="text-sm md:text-base text-textMuted">Top-rated places near campus</p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => navigate('/affordable')}
              className="hidden md:flex rounded-full border-primary text-primary hover:bg-primary hover:text-white"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularSpots.map((place) => (
              <FoodCard 
                key={place.id} 
                place={place} 
                onClick={() => navigate(`/place/${place.id}`)}
              />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Button 
              onClick={() => navigate('/affordable')}
              className="rounded-full bg-primary hover:bg-primary-hover"
            >
              View All Places
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-10 md:py-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
            <div>
              <p className="font-poppins text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 md:mb-2">15+</p>
              <p className="text-xs md:text-sm text-gray-400">Food Places</p>
            </div>
            <div>
              <p className="font-poppins text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 md:mb-2">6</p>
              <p className="text-xs md:text-sm text-gray-400">Halal Options</p>
            </div>
            <div>
              <p className="font-poppins text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 md:mb-2">100₽</p>
              <p className="text-xs md:text-sm text-gray-400">Cheapest Meal</p>
            </div>
            <div>
              <p className="font-poppins text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 md:mb-2">0.1km</p>
              <p className="text-xs md:text-sm text-gray-400">Nearest Spot</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
