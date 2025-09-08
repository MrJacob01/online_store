import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';


const CatalogPage = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  filteredProducts,
  wishlistItems,
  toggleWishlist,
  addToCart,
  updateQuantity,
  getItemQuantityInCart,
}) => {
  const [selectedGender, setSelectedGender] = useState('all'); // New state for gender filter

  // Filter products by gender
  const getFilteredByGender = () => {
    if (selectedGender === 'all') return filteredProducts;
    return filteredProducts.filter((product) => product.gender === selectedGender);
  };

  const genderFilteredProducts = getFilteredByGender();

  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory, setSelectedCategory]);

  return (

  <div>
    {/* Search and Filter Bar */}
    <div className="bg-white shadow-sm border-b ">
      <div className="container mx-auto px-4 py-4 mx-auto">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-6 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="py-4 px-3 rounded-lg bg-white"
            >
              <option value="name">
                
              </option>
              <option value="price-low">
                ⏬ 
              </option>
              <option value="price-high">
                ⏫  
              </option>
            </select>
          </div>
          
        </div>
      </div>
    </div>  

    {/* Gender Filter */}
    <div className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-center gap-2">
          {/*
            { label: 'Все', value: 'all', color: 'bg-blue-500' },
            { label: 'Мужчины', value: 'men', color: 'bg-blue-500' },
            { label: 'Женщины', value: 'women', color: 'bg-pink-500' },
            { label: 'Дети', value: 'kids', color: 'bg-green-500' },
          */}
          {['all', 'men', 'women', 'kids'].map((gender) => (
            <button
              key={gender}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium ${
                selectedGender === gender
                  ? `${gender.color} text-white font-bold bg-blue-500`
                  : 'bg-gray-200 text-gray-700'
              }`}
              onClick={() => setSelectedGender(gender)}
            >
              {gender === 'all' && 'Все'}
              {gender === 'men' && 'Мужчины'}
              {gender === 'women' && 'Женщины'}
              {gender === 'kids' && 'Дети'}
            </button>
          ))}
        </div>
      </div>
    </div>


     {/* Horizontal Categories */}
    <div className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto scrollbar-hide py-4 space-x-2">

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full transition-all whitespace-nowrap transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          {/* <h2 className="text-2xl font-bold text-gray-800">{selectedCategory}</h2> */}
          <span className="text-gray-500">{genderFilteredProducts.length} товаров</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {genderFilteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wishlistItems={wishlistItems}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
              updateQuantity={updateQuantity}
              getItemQuantityInCart={getItemQuantityInCart}
              
            />
          ))}
        </div>

        {genderFilteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">
              {searchQuery ? 'По вашему запросу ничего не найдено' : 'Товары в этой категории скоро появятся'}
            </p>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-blue-600 hover:text-blue-700"
              >
                Очистить поиск
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
)};

export default CatalogPage;

