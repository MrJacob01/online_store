import React from 'react';
import {
  User as UserIcon,
  Package,
  MapPin,
  Clock,
  Settings,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';

const UserPage = ({
  orders = [],
  userInfo = {},
  setCurrentPage,
}) => {

  const Row = ({ icon, label, badge, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      className="w-full bg-white rounded-xl shadow-sm px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      aria-label={label}
    >
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
          {icon}
        </span>
        <span className="text-gray-800 font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        {typeof badge === 'number' && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            {badge}
          </span>
        )}
        <ChevronRight className="w-5 h-5 text-gray-300" />
      </div>
    </button>
  );

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
          <UserIcon className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-gray-900">{userInfo.firstName}</h2>
        <p className="text-gray-500 text-sm">{userInfo.phone}</p>

        {/* Quick actions */}
      </div>

      {/* Navigation Menu */}
      <div className="space-y-3">
        <Row icon={<Package className="w-5 h-5" />} label="История заказов" badge={orders.length} onClick={() => setCurrentPage('orders')} />
        <Row icon={<MapPin className="w-5 h-5" />} label="Адрес доставки" onClick={() => setCurrentPage('address')} />
        <Row icon={<Clock className="w-5 h-5" />} label="Время доставки" onClick={() => setCurrentPage('delivery')} />
        <Row icon={<Settings className="w-5 h-5" />} label="Настройки" onClick={() => setCurrentPage('settings')} />
        <Row icon={<HelpCircle className="w-5 h-5" />} label="Поддержка" onClick={() => setCurrentPage('support')} />
      </div>
    </div>
  );
};

export default UserPage;
