import React from 'react';
import { ArrowLeft, Mail, Phone } from 'lucide-react';

export default function SupportPage({ setCurrentPage }) {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentPage('user')}
          className="flex items-center text-gray-600 hover:text-blue-600 mr-4 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-1" /> Назад
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Поддержка</h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-sm text-gray-600 mb-3">
          Нужна помощь? Свяжитесь с нами удобным способом.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <a href="mailto:support@tgshop.com" className="flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-lg border hover:bg-gray-50">
            <Mail className="w-4 h-4 text-blue-600" /> Email
          </a>
          <a href="tel:+998909219885" className="flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-lg border hover:bg-gray-50">
            <Phone className="w-4 h-4 text-blue-600" /> Позвонить
          </a>
        </div>
      </div>
    </div>
  );
}
