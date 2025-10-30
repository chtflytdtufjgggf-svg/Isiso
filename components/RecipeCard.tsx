
import React from 'react';
import { Recipe, Language } from '../types';
import { UI_TEXTS } from '../constants';

interface RecipeCardProps {
  recipe: Recipe;
  language: Language;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, language }) => {
  const currentTexts = UI_TEXTS[language];
  const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(recipe.recipeName)}/800/400`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-fade-in">
      <img src={imageUrl} alt={recipe.recipeName} className="w-full h-64 object-cover" />
      <div className="p-6 md:p-8">
        <h2 className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">{recipe.recipeName}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{recipe.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-semibold mb-4 border-b-2 border-orange-400 pb-2">{currentTexts.ingredientsHeader}</h3>
            <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-200 marker:text-orange-500">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="text-xl font-semibold mb-4 border-b-2 border-orange-400 pb-2">{currentTexts.instructionsHeader}</h3>
            <ol className="space-y-4 list-decimal list-inside text-gray-700 dark:text-gray-200">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="pl-2">
                  <span className="font-semibold">{language === 'ar' ? `الخطوة ${index + 1}:` : `Step ${index + 1}:`}</span> {instruction}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
