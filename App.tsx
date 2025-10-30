
import React, { useState, useEffect, useCallback } from 'react';
import { Recipe, Language } from './types';
import { UI_TEXTS } from './constants';
import { fetchRecipe } from './services/geminiService';
import RecipeCard from './components/RecipeCard';
import LoadingSpinner from './components/LoadingSpinner';
import LanguageSwitcher from './components/LanguageSwitcher';
import { ChefHat } from './components/Icons';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ar');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleGetRecipe = useCallback(async () => {
    setLoading(true);
    setError(null);
    setRecipe(null);
    try {
      const newRecipe = await fetchRecipe(language);
      setRecipe(newRecipe);
    } catch (err) {
      setError(UI_TEXTS[language].errorMessage);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [language]);

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    setRecipe(null);
    setError(null);
  };

  const currentTexts = UI_TEXTS[language];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-500">
      <div className="container mx-auto p-4 sm:p-6 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <ChefHat className="w-8 h-8 text-orange-500" />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {currentTexts.title}
            </h1>
          </div>
          <LanguageSwitcher language={language} onLanguageChange={handleLanguageChange} />
        </header>

        <main className="flex flex-col items-center">
          <div className="w-full max-w-2xl text-center mb-8">
            <p className="text-lg mb-6">{currentTexts.subtitle}</p>
            <button
              onClick={handleGetRecipe}
              disabled={loading}
              className="px-8 py-4 bg-orange-500 text-white font-bold rounded-lg shadow-lg hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-300 dark:focus:ring-orange-800 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
            >
              {loading ? currentTexts.loadingButton : currentTexts.getRecipeButton}
            </button>
          </div>
          
          <div className="w-full max-w-4xl mt-8">
            {loading && <LoadingSpinner />}
            {error && <div className="text-center p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">{error}</div>}
            {recipe && <RecipeCard recipe={recipe} language={language} />}
            {!recipe && !loading && !error && (
                 <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
                    <ChefHat className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400 text-xl">{currentTexts.initialMessage}</p>
                </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
