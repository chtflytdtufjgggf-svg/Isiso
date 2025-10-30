
import React from 'react';
import { Language } from '../types';

interface LanguageSwitcherProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ language, onLanguageChange }) => {
  const switchLanguage = (lang: Language) => {
    if (language !== lang) {
      onLanguageChange(lang);
    }
  };

  return (
    <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-full p-1">
      <button
        onClick={() => switchLanguage('en')}
        className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-300 ${
          language === 'en' ? 'bg-white dark:bg-gray-900 text-orange-500 shadow' : 'text-gray-600 dark:text-gray-300'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => switchLanguage('ar')}
        className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-300 ${
          language === 'ar' ? 'bg-white dark:bg-gray-900 text-orange-500 shadow' : 'text-gray-600 dark:text-gray-300'
        }`}
      >
        AR
      </button>
    </div>
  );
};

export default LanguageSwitcher;
