import React from 'react';
import { Star, MapPin, Clock, Leaf, BadgeCheck, Percent } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';

export const FoodCard = ({ place, onClick }) => {
  const isGrocery = place.type === 'grocery';
  
  return (
    <Card 
      className="food-card group cursor-pointer overflow-hidden border-gray-100 hover:border-primary/20"
      onClick={() => onClick && onClick(place)}
      data-testid={`food-card-${place.id}`}
    >
      {/* Image */}
      <div className="relative h-36 sm:h-44 overflow-hidden">
        <img 
          src={place.image} 
          alt={place.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-wrap gap-1 sm:gap-2">
          {place.isHalal && (
            <Badge className="bg-halal text-white border-0 shadow-md text-xs" data-testid="halal-badge">
              <Leaf className="w-3 h-3 mr-0.5 sm:mr-1" />
              <span className="hidden sm:inline">{place.halalStatus === 'certified' ? 'Halal Certified' : 'Halal Friendly'}</span>
              <span className="sm:hidden">Halal</span>
            </Badge>
          )}
          {place.studentDiscount && (
            <Badge className="bg-accent text-black border-0 shadow-md text-xs" data-testid="discount-badge">
              <Percent className="w-3 h-3 mr-0.5 sm:mr-1" />
              <span className="hidden sm:inline">Student Deal</span>
              <span className="sm:hidden">Deal</span>
            </Badge>
          )}
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 bg-white/95 backdrop-blur-sm rounded-full px-2 sm:px-3 py-0.5 sm:py-1 shadow-md">
          <span className="font-semibold text-secondary text-xs sm:text-sm">
            {isGrocery ? 'From' : 'Avg'} {place.avgPrice}₽
          </span>
        </div>
      </div>

      <CardContent className="p-3 sm:p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-1.5 sm:mb-2">
          <div className="min-w-0">
            <h3 className="font-poppins font-semibold text-sm sm:text-base text-secondary group-hover:text-primary transition-colors line-clamp-1">
              {place.name}
            </h3>
            <p className="text-xs sm:text-sm text-textMuted truncate">{place.nameRu}</p>
          </div>
          
          {/* Rating */}
          <div className="flex items-center gap-0.5 sm:gap-1 bg-accent/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full shrink-0">
            <Star className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-accent fill-current" />
            <span className="text-xs sm:text-sm font-medium">{place.rating}</span>
          </div>
        </div>

        {/* Info Row */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-textMuted mb-2 sm:mb-3">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <MapPin className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span>{place.distance} km</span>
          </div>
          <div className="flex items-center gap-0.5 sm:gap-1">
            <Clock className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="truncate">{place.openHours}</span>
          </div>
        </div>

        {/* Popular Items */}
        <div className="flex flex-wrap gap-1 sm:gap-1.5">
          {(isGrocery ? place.popularItems : place.popularDishes)?.slice(0, 3).map((item, idx) => (
            <span 
              key={idx}
              className="text-[10px] sm:text-xs bg-gray-100 text-gray-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full"
            >
              {item.length > 15 ? item.substring(0, 15) + '...' : item}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export const FoodCardCompact = ({ place, onClick }) => {
  return (
    <div 
      className="flex items-center gap-4 p-3 bg-white rounded-xl border border-gray-100 hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer"
      onClick={() => onClick && onClick(place)}
      data-testid={`food-card-compact-${place.id}`}
    >
      <img 
        src={place.image} 
        alt={place.name}
        className="w-16 h-16 rounded-lg object-cover"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-secondary truncate">{place.name}</h4>
          {place.isHalal && (
            <Leaf className="w-4 h-4 text-halal shrink-0" />
          )}
        </div>
        <div className="flex items-center gap-3 text-sm text-textMuted mt-1">
          <span className="font-medium text-primary">{place.avgPrice}₽</span>
          <span>{place.distance} km</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-accent fill-current" />
            <span>{place.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
