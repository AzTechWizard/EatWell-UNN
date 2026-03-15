import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import AffordableMeals from "./pages/AffordableMeals";
import HalalFood from "./pages/HalalFood";
import CampusCafeterias from "./pages/CampusCafeterias";
import GroceryStores from "./pages/GroceryStores";
import StudentRecipes from "./pages/StudentRecipes";
import FoodMap from "./pages/FoodMap";
import BudgetPlanner from "./pages/BudgetPlanner";
import SmartMealFinder from "./pages/SmartMealFinder";
import BetweenClasses from "./pages/BetweenClasses";
import About from "./pages/About";
import SearchResults from "./pages/SearchResults";

function App() {
  return (
    <div className="App min-h-screen flex flex-col">
      <BrowserRouter>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/affordable" element={<AffordableMeals />} />
            <Route path="/halal" element={<HalalFood />} />
            <Route path="/cafeterias" element={<CampusCafeterias />} />
            <Route path="/grocery" element={<GroceryStores />} />
            <Route path="/recipes" element={<StudentRecipes />} />
            <Route path="/map" element={<FoodMap />} />
            <Route path="/budget" element={<BudgetPlanner />} />
            <Route path="/smart-finder" element={<SmartMealFinder />} />
            <Route path="/between-classes" element={<BetweenClasses />} />
            <Route path="/about" element={<About />} />
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="bottom-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
