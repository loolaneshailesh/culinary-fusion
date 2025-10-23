import React, { useState, useCallback } from 'react';
import RecipeFinder from './components/RecipeFinder';
import FoodFusionLab from './components/FoodFusionLab';
import RecipeModifier from './components/RecipeModifier';
import PantryChef from './components/PantryChef';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.RECIPE_FINDER);

  const renderTabContent = useCallback(() => {
    switch (activeTab) {
      case Tab.RECIPE_FINDER:
        return <RecipeFinder />;
      case Tab.PANTRY_CHEF:
        return <PantryChef />;
      case Tab.RECIPE_MODIFIER:
        return <RecipeModifier />;
      case Tab.FOOD_FUSION:
        return <FoodFusionLab />;
      default:
        return null;
    }
  }, [activeTab]);

  const getTabClass = (tab: Tab) => {
    return activeTab === tab
      ? 'bg-orange-500 text-white'
      : 'bg-white text-gray-700 hover:bg-orange-100';
  };
  
  const RecipeBookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 6V4a2 2 0 00-2-2H6a2 2 0 00-2 2v2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4" />
    </svg>
  );

  const FridgeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 10h14" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 14h1" />
    </svg>
  );

  const MixingBowlIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 17.657A8.001 8.001 0 0012 2C6.477 2 2 6.477 2 12c0 4.418 3.582 8 8 8a7.96 7.96 0 005.657-2.343" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 8l4 4-4 4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12.5 12H22" />
    </svg>
  );

  const FusionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.07 4.93a10 10 0 00-14.14 0" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.93 19.07a10 10 0 0014.14 0" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 20v2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.93 4.93l1.41 1.41" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.66 17.66l1.41 1.41" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 12h2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.93 19.07l1.41-1.41" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.66 6.34l1.41-1.41" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-orange-50 font-sans text-gray-800 relative overflow-hidden">
      <div className="floating-food-bg" aria-hidden="true">
        <span>🍕</span>
        <span>🍔</span>
        <span>🍓</span>
        <span>🥑</span>
        <span>🥦</span>
        <span>🌮</span>
        <span>🍩</span>
        <span>🍣</span>
        <span>🍜</span>
      </div>
      <header className="bg-white/70 backdrop-blur-md shadow-md p-4 sticky top-0 z-10">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center">
          <h1 className="text-3xl font-bold text-orange-600 tracking-tight">
            Culinary Fusion AI
          </h1>
          <nav className="mt-4 sm:mt-0 flex flex-wrap justify-center sm:flex-nowrap space-x-2 p-1 bg-gray-200/50 rounded-full">
            <button
              onClick={() => setActiveTab(Tab.RECIPE_FINDER)}
              className={`px-4 py-2 rounded-full font-semibold transition-colors duration-300 flex items-center ${getTabClass(Tab.RECIPE_FINDER)}`}
            >
              <RecipeBookIcon />
              Recipe Finder
            </button>
            <button
              onClick={() => setActiveTab(Tab.PANTRY_CHEF)}
              className={`px-4 py-2 rounded-full font-semibold transition-colors duration-300 flex items-center ${getTabClass(Tab.PANTRY_CHEF)}`}
            >
              <FridgeIcon />
              Pantry Chef
            </button>
            <button
              onClick={() => setActiveTab(Tab.RECIPE_MODIFIER)}
              className={`px-4 py-2 rounded-full font-semibold transition-colors duration-300 flex items-center ${getTabClass(Tab.RECIPE_MODIFIER)}`}
            >
              <MixingBowlIcon />
              Recipe Modifier
            </button>
            <button
              onClick={() => setActiveTab(Tab.FOOD_FUSION)}
              className={`px-4 py-2 rounded-full font-semibold transition-colors duration-300 flex items-center ${getTabClass(Tab.FOOD_FUSION)}`}
            >
              <FusionIcon />
              Food Fusion Lab
            </button>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-8 relative z-0">
        {renderTabContent()}
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm relative z-0">
        <p>Powered by Google Gemini. Creations may be fictional. Always use caution when mixing foods.</p>
      </footer>
    </div>
  );
};

export default App;
