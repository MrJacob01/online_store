import React, { useState } from 'react';
import { ArrowLeft, Trash2, X } from 'lucide-react';

const STORAGE_ORDERS = 'tgshop_orders';

export default function OrdersPage({ orders = [], setOrders, setCurrentPage, formatPrice }) {
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const clearHistory = () => {
    if (typeof window !== 'undefined' && window.confirm('Очистить историю заказов?')) {
      setOrders([]);
      try { localStorage.setItem(STORAGE_ORDERS, JSON.stringify([])); } catch {}
    }
  };

  const deleteOrder = (id) => {
    if (typeof window !== 'undefined' && window.confirm('Удалить этот заказ?')) {
      const next = orders.filter(o => o.id !== id);
      setOrders(next);
      try { localStorage.setItem(STORAGE_ORDERS, JSON.stringify(next)); } catch {}
      if (expandedOrderId === id) setExpandedOrderId(null);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentPage('user')}
          className="flex items-center text-gray-600 hover:text-blue-600 mr-4 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-1" /> Назад
        </button>
        <h2 className="text-2xl font-bold text-gray-800">История заказов</h2>
      </div>

      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-gray-500">{orders.length} заказ(ов)</span>
        {orders.length > 0 && (
          <button onClick={clearHistory} className="text-sm text-blue-600 flex items-center gap-1">
            <Trash2 className="h-4 w-4" /> Очистить
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="text-gray-500">У вас пока нет заказов</div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="border rounded p-3">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <div className="text-sm text-gray-600">Заказ #{order.id}</div>
                  <div className="text-xs text-gray-500">{new Date(order.date).toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm px-2 py-1 rounded bg-gray-100">{order.status || 'unknown'}</span>
                  <button onClick={() => deleteOrder(order.id)} className="text-blue-600 text-sm">Удалить</button>
                  <button onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)} className="p-1 text-gray-600 rounded hover:bg-gray-100">
                    {expandedOrderId === order.id ? <X className="h-4 w-4" /> : 'Подробнее'}
                  </button>
                </div>
              </div>

              {expandedOrderId === order.id && (
                <>
                  <div className="mb-2">
                    <div className="text-sm text-gray-700">Получатель: {order.customer?.firstName} {order.customer?.lastName} — {order.customer?.phone}</div>
                    <div className="text-sm text-gray-600">Адрес: {order.customer?.address || '-'}</div>
                  </div>
                  <div className="mb-2">
                    <ul className="text-sm space-y-1">
                      {order.items.map(it => (
                        <li
                          key={it.cartKey || `${it.id}-${it.selectedSize || 'nosize'}`}
                          className="flex justify-between"
                        >
                          <span>{it.name}{it.selectedSize ? ` (${it.selectedSize})` : ''} x{it.quantity}</span>
                          <span className="font-semibold text-blue-600">{formatPrice(it.price * it.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-end text-sm font-semibold">
                    Итого: <span className="ml-2 text-blue-600">{formatPrice(order.total)}</span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
