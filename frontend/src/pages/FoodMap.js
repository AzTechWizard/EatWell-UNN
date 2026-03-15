import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Leaf, Building, ShoppingCart, Utensils, Star, Clock } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { restaurants } from '../data/mockData';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom marker icons
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const markerColors = {
  restaurant: '#2ecc71',
  'fast-food': '#e67e22',
  cafeteria: '#3498db',
  cafe: '#9b59b6',
  grocery: '#e74c3c',
};

const filterOptions = [
  { id: 'all', label: 'All', icon: MapPin, color: 'bg-gray-500' },
  { id: 'restaurant', label: 'Restaurants', icon: Utensils, color: 'bg-halal' },
  { id: 'cafeteria', label: 'Cafeterias', icon: Building, color: 'bg-blue-500' },
  { id: 'grocery', label: 'Grocery', icon: ShoppingCart, color: 'bg-red-500' },
  { id: 'halal', label: 'Halal', icon: Leaf, color: 'bg-primary' },
];

// Component to recenter map
const RecenterMap = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 15);
  }, [center, map]);
  return null;
};

export default function FoodMap() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedPlace, setSelectedPlace] = useState(null);
  
  // UNN center coordinates
  const unnCenter = [56.3287, 43.9412];

  const filteredPlaces = restaurants.filter(place => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'halal') return place.isHalal;
    return place.type === selectedFilter || 
           (selectedFilter === 'restaurant' && (place.type === 'restaurant' || place.type === 'fast-food' || place.type === 'cafe'));
  });

  return (
    <div className="min-h-screen bg-paper" data-testid="food-map-page">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-poppins text-2xl md:text-3xl font-bold text-secondary">
              Food Map
            </h1>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map(filter => {
              const Icon = filter.icon;
              return (
                <Button
                  key={filter.id}
                  variant={selectedFilter === filter.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`rounded-full ${
                    selectedFilter === filter.id 
                      ? `${filter.color} text-white hover:opacity-90` 
                      : ''
                  }`}
                  data-testid={`map-filter-${filter.id}`}
                >
                  <Icon className="w-4 h-4 mr-1" />
                  {filter.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Map */}
          <div className="lg:col-span-2 h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-gray-200">
            <MapContainer 
              center={unnCenter} 
              zoom={15} 
              className="h-full w-full"
              scrollWheelZoom={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <RecenterMap center={unnCenter} />
              
              {/* UNN Marker */}
              <Marker position={unnCenter}>
                <Popup>
                  <div className="text-center p-2">
                    <strong className="text-lg">UNN Campus</strong>
                    <p className="text-sm text-gray-600">Lobachevsky State University</p>
                  </div>
                </Popup>
              </Marker>

              {/* Place Markers */}
              {filteredPlaces.map(place => (
                <Marker 
                  key={place.id}
                  position={[place.lat, place.lng]}
                  icon={createCustomIcon(markerColors[place.type] || '#2ecc71')}
                  eventHandlers={{
                    click: () => setSelectedPlace(place),
                  }}
                >
                  <Popup>
                    <div className="p-1 min-w-[200px]">
                      <div className="flex items-start gap-2 mb-2">
                        <img 
                          src={place.image} 
                          alt={place.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-semibold text-secondary">{place.name}</h4>
                          <p className="text-xs text-gray-500">{place.nameRu}</p>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-primary font-semibold">{place.avgPrice}₽</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-accent fill-current" />
                            <span>{place.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{place.openHours}</span>
                        </div>
                        {place.isHalal && (
                          <Badge className="bg-halal text-white text-xs">Halal</Badge>
                        )}
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Places List */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm border border-gray-100 h-fit max-h-[300px] lg:max-h-[600px] overflow-y-auto">
            <h3 className="font-poppins font-semibold text-base sm:text-lg mb-3 sm:mb-4">
              {filteredPlaces.length} Places Found
            </h3>
            <div className="space-y-2 sm:space-y-3">
              {filteredPlaces.map(place => (
                <div 
                  key={place.id}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                    selectedPlace?.id === place.id 
                      ? 'bg-primary/10 border-primary/30' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  } border`}
                  onClick={() => setSelectedPlace(place)}
                  data-testid={`map-place-${place.id}`}
                >
                  <img 
                    src={place.image} 
                    alt={place.name}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-secondary text-sm truncate">{place.name}</h4>
                      {place.isHalal && <Leaf className="w-3 h-3 text-halal shrink-0" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-textMuted">
                      <span className="text-primary font-medium">{place.avgPrice}₽</span>
                      <span>•</span>
                      <span>{place.distance} km</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map Legend */}
        <div className="mt-6 bg-white rounded-2xl p-4 border border-gray-100">
          <h4 className="font-medium text-secondary mb-3">Map Legend</h4>
          <div className="flex flex-wrap gap-4">
            {Object.entries(markerColors).map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: color }}
                ></div>
                <span className="text-sm text-textMuted capitalize">{type.replace('-', ' ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
