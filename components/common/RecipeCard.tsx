
import React from 'react';
import type { Recipe } from '../../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const UsersIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 12a4 4 0 110-8 4 4 0 010 8z" />
    </svg>
  );

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 animate-fade-in-up">
      <h3 className="text-4xl font-extrabold text-gray-900 mb-2">{recipe.recipeName}</h3>
      <p className="text-gray-600 italic mb-6">{recipe.description}</p>
      
      <div className="flex flex-wrap gap-4 md:gap-8 mb-8 pb-6 border-b border-gray-200">
        {recipe.prepTime && <div className="flex items-center text-gray-700"><ClockIcon /><strong>Prep:</strong><span className="ml-1.5">{recipe.prepTime}</span></div>}
        {recipe.cookTime && <div className="flex items-center text-gray-700"><ClockIcon /><strong>Cook:</strong><span className="ml-1.5">{recipe.cookTime}</span></div>}
        {recipe.servings && <div className="flex items-center text-gray-700"><UsersIcon /><strong>Serves:</strong><span className="ml-1.5">{recipe.servings}</span></div>}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h4 className="text-2xl font-bold text-orange-600 mb-4">Ingredients</h4>
          <ul className="space-y-2">
            {recipe.ingredients.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-orange-500 font-bold mr-2">&#8226;</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="text-2xl font-bold text-orange-600 mb-4">Instructions</h4>
          <ol className="space-y-4">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="bg-orange-500 text-white rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm mr-4 flex-shrink-0">{index + 1}</span>
                <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
   