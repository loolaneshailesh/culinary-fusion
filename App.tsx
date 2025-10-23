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
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" clipRule="evenodd" />
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17v-2h2v2h-2zm2-4h-2V7h2v8z" />
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20v2H6.5A2.5 2.5 0 0 1 4 19.5z" />
        <path d="M4 4h16v13H6.5A2.5 2.5 0 0 1 4 14.5V4z" />
        <path d="M8 8h8" />
        <path d="M8 12h5" />
    </svg>
  );

  const FridgeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 10h14" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 14h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 14h1" />
    </svg>
  );

  const MixingBowlIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 12c0-4.418-3.582-8-8-8s-8 3.582-8 8c0 3.465 2.213 6.42 5.281 7.522" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 15.5L22 20" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12c0 4.418 3.582 8 8 8s8-3.582 8-8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4V2" />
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
          <nav className="mt-4 sm:mt-0 flex space-x-2 p-1 bg-gray-200/50 rounded-full">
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