import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../utils/translations';

const Language = ({ isOpen, onClose }) => {
  const { language, changeLanguage, t } = useLanguage();

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-8 w-96">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">{t('navbar.language')}</h2>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(translations).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleLanguageChange(key)}
              className={`p-4 rounded-lg font-semibold transition duration-300 text-sm ${
                language === key
                  ? 'bg-linear-to-r from-green-600 to-green-700 text-white shadow-lg scale-105 hover:from-green-700 hover:to-green-800'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              {value.name}
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-linear-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 text-gray-800 font-semibold py-2 rounded-lg transition duration-300 hover:shadow-md"
        >
          {t('auth.close')}
        </button>
      </div>
    </div>
  );
};

export default Language;
