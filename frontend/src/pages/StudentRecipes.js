import React from 'react';
import { ChefHat, Clock, Users, DollarSign, Leaf, CheckCircle } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { recipes } from '../data/mockData';

export default function StudentRecipes() {
  return (
    <div className="min-h-screen bg-paper" data-testid="recipes-page">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 via-white to-primary/5 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-purple-500/10 text-purple-600 border-0">
              Easy & Cheap
            </Badge>
          </div>
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-secondary mb-3">
            Student Recipes
          </h1>
          <p className="text-textMuted max-w-2xl">
            Simple, budget-friendly recipes you can cook in a dorm kitchen. 
            All recipes cost less than 200₽ per serving.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Recipe Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-all" data-testid={`recipe-card-${recipe.id}`}>
              {/* Image */}
              <div className="h-48 relative">
                <img 
                  src={recipe.image} 
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {recipe.isVegetarian && (
                    <Badge className="bg-halal text-white border-0">
                      <Leaf className="w-3 h-3 mr-1" />
                      Vegetarian
                    </Badge>
                  )}
                  {recipe.isHalal && (
                    <Badge className="bg-primary text-white border-0">
                      Halal
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="font-semibold text-primary">{recipe.cost}₽</span>
                </div>
              </div>

              <CardContent className="p-5">
                {/* Title */}
                <h3 className="font-poppins font-semibold text-lg text-secondary mb-1">
                  {recipe.name}
                </h3>
                <p className="text-sm text-textMuted mb-4">{recipe.nameRu}</p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4 text-sm text-textMuted">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{recipe.cookingTime} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{recipe.servings} servings</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {recipe.difficulty}
                  </Badge>
                </div>

                {/* Ingredients Preview */}
                <div className="mb-4">
                  <p className="text-xs text-textMuted uppercase tracking-wide mb-2">Ingredients</p>
                  <div className="flex flex-wrap gap-1">
                    {recipe.ingredients.slice(0, 4).map((ing, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                        {ing.split(' - ')[0]}
                      </span>
                    ))}
                    {recipe.ingredients.length > 4 && (
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-500">
                        +{recipe.ingredients.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Steps Preview */}
                <div>
                  <p className="text-xs text-textMuted uppercase tracking-wide mb-2">Quick Steps</p>
                  <div className="space-y-1">
                    {recipe.steps.slice(0, 3).map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{step}</span>
                      </div>
                    ))}
                    {recipe.steps.length > 3 && (
                      <p className="text-xs text-primary ml-6">
                        +{recipe.steps.length - 3} more steps
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-purple-50 rounded-2xl p-6 border border-purple-100">
          <h3 className="font-poppins font-semibold text-lg text-purple-800 mb-4">
            Dorm Cooking Tips
          </h3>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm text-purple-700">
            <li className="flex items-start gap-2">
              <span className="text-purple-500">•</span>
              Keep basic spices: salt, pepper, soy sauce, and vegetable oil
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">•</span>
              Rice cooker is the best investment for dorm cooking
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">•</span>
              Cook in batches on weekends to save time during the week
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500">•</span>
              Eggs are your best friend - cheap protein for any meal
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
