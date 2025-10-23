
import React, { useState } from 'react';
import type { FusionResult } from '../types';
import { analyzeAndVisualizeFoodFusion } from '../services/geminiService';
import Spinner from './common/Spinner';
import FusionResultCard from './common/FusionResultCard';

const FoodFusionLab: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [fusionResult, setFusionResult] = useState<FusionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('');

  const handleAddIngredient = () => {
    if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim())) {
      setIngredients([...ingredients, currentIngredient.trim()]);
      setCurrentIngredient('');
    }
  };
  
  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ing => ing !== ingredientToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredients.length < 2) {
      setError('Please add at least two ingredients to mix.');
      return;
    }
    setIsLoading(true);
    setFusionResult(null);
    setError(null);
    try {
      setLoadingMessage('Analyzing taste profile...');
      const result = await analyzeAndVisualizeFoodFusion(ingredients);
      setLoadingMessage('Generating visualization...'); // This message won't be seen much as the image is part of the same response.
      setFusionResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Food Fusion Lab</h2>
        <p className="text-gray-600 mb-6">What happens when you mix...?</p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input
            type="text"
            value={currentIngredient}
            onChange={(e) => setCurrentIngredient(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddIngredient())}
            placeholder="e.g., Chocolate, Pickles"
            className="flex-grow w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition-shadow"
            disabled={isLoading}
          />
          <button
            onClick={handleAddIngredient}
            className="bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors disabled:bg-gray-400"
            disabled={isLoading || !currentIngredient.trim()}
          >
            Add Ingredient
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6 min-h-[40px]">
          {ingredients.map((ing) => (
            <div key={ing} className="bg-orange-100 text-orange-800 text-sm font-medium px-3 py-1.5 rounded-full flex items-center animate-pop-in">
              {ing}
              <button onClick={() => handleRemoveIngredient(ing)} className="ml-2 text-orange-600 hover:text-orange-800 focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 transition-transform transform hover:scale-102 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
          disabled={isLoading || ingredients.length < 2}
        >
          {isLoading ? 'Fusing...' : 'Mix Foods & Visualize!'}
        </button>
      </div>

      <div className="mt-8">
        {isLoading && <Spinner message={loadingMessage} />}
        {error && <div className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</div>}
        {fusionResult && <FusionResultCard result={fusionResult} />}
      </div>
    </div>
  );
};

export default FoodFusionLab;
   