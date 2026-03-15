import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Mail, MapPin, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-secondary text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-poppins font-bold text-xl">EatWell</span>
                <span className="font-poppins font-bold text-xl text-primary"> UNN</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm mb-4 max-w-md">
              Affordable food solutions for UNN students. Find cheap meals, halal food, 
              student cafeterias, and grocery stores near Lobachevsky State University.
            </p>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Nizhny Novgorod, Russia</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/affordable" className="hover:text-primary transition-colors">Affordable Meals</Link></li>
              <li><Link to="/halal" className="hover:text-primary transition-colors">Halal Food</Link></li>
              <li><Link to="/cafeterias" className="hover:text-primary transition-colors">Campus Cafeterias</Link></li>
              <li><Link to="/grocery" className="hover:text-primary transition-colors">Grocery Stores</Link></li>
              <li><Link to="/recipes" className="hover:text-primary transition-colors">Student Recipes</Link></li>
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-poppins font-semibold mb-4">Tools</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/map" className="hover:text-primary transition-colors">Food Map</Link></li>
              <li><Link to="/budget" className="hover:text-primary transition-colors">Budget Planner</Link></li>
              <li><Link to="/smart-finder" className="hover:text-primary transition-colors">Smart Meal Finder</Link></li>
              <li><Link to="/between-classes" className="hover:text-primary transition-colors">Quick Meals</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 EatWell UNN. All rights reserved.
            </p>
            
            {/* Credit Section */}
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by
              </p>
              <p className="text-white font-medium mt-1">Ahzam Zafar</p>
              <p className="text-gray-500 text-xs">Student ID: s25380705</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
