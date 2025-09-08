import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

export default function SettingsPage({ setCurrentPage }) {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('ru');

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentPage('user')}
          className="flex items-center text-gray-600 hover:text-blue-600 mr-4 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-1" /> Назад
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Настройки</h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <label className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Уведомления</span>
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
        </label>
        <label className="block">
          <span className="text-sm text-gray-700">Язык</span>
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className="mt-1 px-3 py-2 border rounded w-full">
            <option value="ru">Русский</option>
            <option value="uz">Oʻzbekcha</option>
            <option value="en">English</option>
          </select>
        </label>
      </div>
    </div>
  );
}
