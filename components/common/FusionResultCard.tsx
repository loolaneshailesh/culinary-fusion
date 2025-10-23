
import React from 'react';
import type { FusionResult } from '../../types';

interface FusionResultCardProps {
  result: FusionResult;
}

const EdibilityMeter: React.FC<{ score: number }> = ({ score }) => {
    const percentage = (score / 10) * 100;
    let colorClass = 'bg-green-500';
    if (score < 4) colorClass = 'bg-red-500';
    else if (score < 7) colorClass = 'bg-yellow-500';

    return (
        <div className="w-full bg-gray-200 rounded-full h-4 my-2">
            <div
                className={`h-4 rounded-full ${colorClass} transition-all duration-500`}
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
};

const FusionResultCard: React.FC<FusionResultCardProps> = ({ result }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 animate-fade-in-up">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col items-center">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2 text-center">
                Behold: {result.dishName}
            </h3>
            <img 
                src={result.imageUrl} 
                alt={result.dishName}
                className="w-full h-auto object-cover rounded-xl shadow-md border-4 border-white aspect-square"
            />
            {result.warning && (
                 <div className="mt-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700 w-full rounded-r-lg">
                    <p className="font-bold">Warning</p>
                    <p>{result.warning}</p>
                </div>
            )}
        </div>
        
        <div className="space-y-6">
            <div>
                <h4 className="text-xl font-bold text-orange-600 mb-2">Description</h4>
                <p className="text-gray-700 leading-relaxed">{result.description}</p>
            </div>
            <div>
                <h4 className="text-xl font-bold text-orange-600 mb-2">Taste Profile</h4>
                <p className="text-gray-700 leading-relaxed">{result.tasteProfile}</p>
            </div>
            <div>
                <h4 className="text-xl font-bold text-orange-600 mb-2">Texture</h4>
                <p className="text-gray-700 leading-relaxed">{result.texture}</p>
            </div>
            <div>
                 <h4 className="text-xl font-bold text-orange-600 mb-2">Edibility Score: {result.edibilityScore}/10</h4>
                 <EdibilityMeter score={result.edibilityScore} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default FusionResultCard;
   