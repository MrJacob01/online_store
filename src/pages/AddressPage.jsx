import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, MapPin } from 'lucide-react';

const STORAGE_USER = 'tgshop_userInfo';
const API_KEY = '4707688b-1945-461a-8a40-4d5b3938a9a4';

export default function AddressPage({ userInfo = {}, setUserInfo, setCurrentPage }) {
  const [local, setLocal] = useState({
    address: userInfo.address || '',
  });

  // Map references
  const mapRef = useRef(null);
  const containerRef = useRef(null);
  const placemarkRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const initMap = () => {
      if (!mounted || !window.ymaps || !containerRef.current) return;

      window.ymaps.ready(() => {
        if (!mounted) return;

        const map = new window.ymaps.Map(containerRef.current, {
          center: [41.2995, 69.2401], // Default to Tashkent
          zoom: 12,
          controls: ['zoomControl'],
        });
        mapRef.current = map;

        // Automatically center on user's location
        try {
          window.ymaps.geolocation.get().then((res) => {
            const geoObj = res.geoObjects.get(0);
            const coords = geoObj && geoObj.geometry && geoObj.geometry.getCoordinates
              ? geoObj.geometry.getCoordinates()
              : null;
            if (coords) {
              map.setCenter(coords, 14);
              placemarkRef.current = new window.ymaps.Placemark(coords, {}, { preset: 'islands#redDotIcon' });
              map.geoObjects.add(placemarkRef.current);

              // Reverse geocode to get the address
              window.ymaps.geocode(coords).then((result) => {
                const firstGeoObject = result.geoObjects.get(0);
                const addressLine = firstGeoObject ? firstGeoObject.getAddressLine() : '';
                if (mounted) {
                  setLocal((prev) => ({
                    ...prev,
                    address: `${addressLine} (${coords[0].toFixed(6)}, ${coords[1].toFixed(6)})`,
                  }));
                }
              });
            }
          }).catch(() => {});
        } catch (e) {}

        // Click handler: place/move placemark, reverse geocode, update state
        map.events.add('click', async (e) => {
          const coords = e.get('coords');
          if (!coords) return;

          // create or move placemark
          if (placemarkRef.current) {
            placemarkRef.current.geometry.setCoordinates(coords);
          } else {
            placemarkRef.current = new window.ymaps.Placemark(coords, {}, { preset: 'islands#redDotIcon' });
            map.geoObjects.add(placemarkRef.current);
          }

          // Reverse geocode to address
          try {
            const res = await window.ymaps.geocode(coords);
            const first = res.geoObjects.get(0);
            const addressLine = first ? first.getAddressLine() : `${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`;
            if (mounted) {
              setLocal((prev) => ({
                ...prev,
                address: `${addressLine} (${coords[0].toFixed(6)}, ${coords[1].toFixed(6)})`,
              }));
            }
          } catch {
            if (mounted) {
              setLocal((prev) => ({
                ...prev,
                address: `${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`,
              }));
            }
          }
        });
      });
    };

    // Load script once and init
    if (!window.__ymaps_script_loaded) {
      const script = document.createElement('script');
      script.src = `https://api-maps.yandex.ru/2.1/?apikey=${API_KEY}&lang=ru_RU`;
      script.async = true;
      script.onload = () => {
        window.__ymaps_script_loaded = true;
        initMap();
      };
      script.onerror = () => {
        // script failed to load
      };
      document.head.appendChild(script);
    } else {
      initMap();
    }

    return () => {
      mounted = false;
      try {
        if (mapRef.current && typeof mapRef.current.destroy === 'function') {
          mapRef.current.destroy();
        }
      } catch (_) {}
    };
  }, [local.address]);

  const save = (e) => {
    e.preventDefault();
    setUserInfo(local);
    try {
      localStorage.setItem(STORAGE_USER, JSON.stringify(local));
    } catch {}
    setCurrentPage('user');
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentPage('user')}
          className="flex items-center text-gray-600 hover:text-blue-600 mr-4 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-1" /> Назад
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Адрес доставки</h2>
      </div>

      <form onSubmit={save} className="grid grid-cols-1 gap-4 bg-white rounded-lg shadow-sm p-6">
    

        {/* Yandex Map Address Selection */}
        <div className="mt-2">
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <MapPin className="h-4 w-4 mr-1 text-blue-600" />
            Отметьте местоположение на карте
          </label>
          <div className="w-full h-64 sm:h-80 md:h-96 rounded-lg border border-gray-300 overflow-hidden mb-2">
            <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
            <div className="mt-1 text-xs text-gray-500 text-center">
              Нажмите на карту, чтобы отметить местоположение
            </div>
          </div>
          <input
            type="text"
            readOnly
            value={local.address || ''}
            placeholder="Кликните на карте, чтобы отметить местоположение"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
            tabIndex={-1}
          />
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded flex-1"
          >
            Сохранить
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('user')}
            className="px-4 py-2 rounded border flex-1"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}
