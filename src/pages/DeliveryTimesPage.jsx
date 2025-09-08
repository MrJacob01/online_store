import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function DeliveryTimesPage({ setCurrentPage }) {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentPage('user')}
          className="flex items-center text-gray-600 hover:text-blue-600 mr-4 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-1" /> Назад
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Время доставки</h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <ul className="space-y-1 text-sm text-gray-700">
          <li>Пн–Пт: 10:00 – 20:00</li>
          <li>Сб: 11:00 – 18:00</li>
          <li>Вс: Выходной</li>
        </ul>
        <p className="text-xs text-gray-500 mt-2">Точное время согласуем после оформления заказа.</p>
      </div>
    </div>
  );
}
