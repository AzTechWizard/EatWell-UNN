# EatWell UNN - Student Food Discovery Platform

A modern, responsive website to help students at Lobachevsky State University of Nizhny Novgorod find affordable food, halal restaurants, cheap groceries, and budget-friendly meal options near campus.

## Features

- **Affordable Meals** - Find cheap food options with price filters
- **Halal Food** - Dedicated section for halal certified and halal-friendly restaurants
- **Campus Cafeterias** - University canteen listings with prices
- **Grocery Stores** - Budget shopping options near campus
- **Student Recipes** - Easy, cheap recipes for dorm cooking
- **Interactive Food Map** - Leaflet-based map with all food locations
- **Budget Planner** - Track monthly food spending with localStorage
- **Smart Meal Finder** - Get recommendations based on budget, food type, and time
- **Quick Meals** - Find food based on time between classes

## Tech Stack

- React 19
- Tailwind CSS
- Leaflet for maps
- Shadcn/UI components
- LocalStorage for data persistence

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push the `frontend` folder to your GitHub repository
2. Go to [Vercel](https://vercel.com) and import your repository
3. Set the **Root Directory** to `frontend`
4. Vercel will auto-detect the settings from `vercel.json`
5. Click Deploy

### Option 2: Deploy via Vercel CLI

```bash
cd frontend
npx vercel
```

### Environment Variables (Optional)

If you have a backend API, set this in Vercel:
- `REACT_APP_BACKEND_URL` - Your backend API URL

## Local Development

```bash
cd frontend
yarn install
yarn start
```

## Build

```bash
yarn build
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ui/           # Shadcn components
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   └── FoodCard.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── AffordableMeals.js
│   │   ├── HalalFood.js
│   │   ├── CampusCafeterias.js
│   │   ├── GroceryStores.js
│   │   ├── StudentRecipes.js
│   │   ├── FoodMap.js
│   │   ├── BudgetPlanner.js
│   │   ├── SmartMealFinder.js
│   │   ├── BetweenClasses.js
│   │   ├── About.js
│   │   └── SearchResults.js
│   ├── data/
│   │   └── mockData.js   # Sample restaurant data
│   ├── App.js
│   ├── App.css
│   └── index.css
├── vercel.json           # Vercel configuration
├── package.json
└── tailwind.config.js
```

## Created By

**Ahzam Zafar**  
Student ID: s25380705  
Lobachevsky State University of Nizhny Novgorod
