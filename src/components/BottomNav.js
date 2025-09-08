import React from 'react';
import { Grid3X3, ShoppingCart, Heart, User } from 'lucide-react';

export default function BottomNav({ currentPage, setCurrentPage, cartCount = 0, wishlistCount = 0 }) {
  const navItems = [
    { key: 'catalog', icon: Grid3X3, label: 'Catalog' },
    { key: 'cart', icon: ShoppingCart, label: 'Cart', count: cartCount },
    { key: 'wishlist', icon: Heart, label: 'Saved', count: wishlistCount },
    { key: 'user', icon: User, label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-sm mx-auto">
        <div className="grid grid-cols-4 py-2">
          {navItems.map(({ key, icon: Icon, label, count }) => (
            <button
              key={key}
              className={`flex flex-col items-center py-2 space-y-1 transition-colors duration-200 w-full relative ${
                currentPage === key ? 'text-blue-600' : 'text-gray-400'
              }`}
              onClick={() => setCurrentPage(key)}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </div>
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
