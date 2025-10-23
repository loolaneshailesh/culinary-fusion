
import React, { useState } from 'react';
import type { Recipe } from '../types';
import { modifyRecipe } from '../services/geminiService';
import Spinner from './common/Spinner';
import RecipeCard from './common/RecipeCard';

const RecipeModifier: React.FC = () => {
  const [originalRecipe, setOriginalRecipe] = useState('');
  const [modification, setModification] = useState('');
  const [modifiedRecipe, setModifiedRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalRecipe.trim()) {
      setError('Please paste the original recipe.');
      return;
    }
    if (!modification.trim()) {
      setError('Please describe how you want to modify the recipe.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setModifiedRecipe(null);
    try {
      const result = await modifyRecipe(originalRecipe, modification);
      setModifiedRecipe(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Recipe Modifier</h2>
        <p className="text-gray-600 mb-6">Paste a recipe and tell the AI how to change it. Make it healthier, vegan, or just more exciting!</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="original-recipe" className="block text-sm font-medium text-gray-700 mb-2">
              Original Recipe
            </label>
            <textarea
              id="original-recipe"
              value={originalRecipe}
              onChange={(e) => setOriginalRecipe(e.target.value)}
              placeholder="Paste the full recipe here, including ingredients and instructions..."
              className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition-shadow resize-y"
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label htmlFor="modification-request" className="block text-sm font-medium text-gray-700 mb-2">
              How should I modify it?
            </label>
            <input
              id="modification-request"
              type="text"
              value={modification}
              onChange={(e) => setModification(e.target.value)}
              placeholder="e.g., Make it gluten-free, double the servings"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition-shadow"
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 transition-transform transform hover:scale-102 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
            disabled={isLoading}
          >
            {isLoading ? 'Remixing...' : 'Modify Recipe'}
          </button>
        </form>
      </div>

      <div className="mt-8">
        {isLoading && <Spinner message="Applying your modifications..." />}
        {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
        {modifiedRecipe && <RecipeCard recipe={modifiedRecipe} />}
      </div>
    </div>
  );
};

export default RecipeModifier;
