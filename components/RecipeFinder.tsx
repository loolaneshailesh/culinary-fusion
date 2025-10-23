
import React, { useState } from 'react';
import type { Recipe } from '../types';
import { generateRecipe } from '../services/geminiService';
import Spinner from './common/Spinner';
import RecipeCard from './common/RecipeCard';

const RecipeFinder: React.FC = () => {
  const [dishName, setDishName] = useState('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dishName.trim()) {
      setError('Please enter a dish name.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecipe(null);
    try {
      const result = await generateRecipe(dishName);
      setRecipe(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Recipe Finder</h2>
        <p className="text-gray-600 mb-6">Enter the name of a dish you'd like to cook, and let AI be your guide!</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={dishName}
            onChange={(e) => setDishName(e.target.value)}
            placeholder="e.g., Classic Lasagna"
            className="flex-grow w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition-shadow"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
            disabled={isLoading}
          >
            {isLoading ? 'Searching...' : 'Get Recipe'}
          </button>
        </form>
      </div>

      <div className="mt-8">
        {isLoading && <Spinner message="Crafting your recipe..." />}
        {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
        {recipe && <RecipeCard recipe={recipe} />}
      </div>
    </div>
  );
};

export default RecipeFinder;
   