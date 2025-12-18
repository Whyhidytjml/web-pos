
import React from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface MenuGridProps {
  onAddToCart: (product: Product) => void;
  selectedCategory: string;
  isDarkMode: boolean;
}

const MenuGrid: React.FC<MenuGridProps> = ({ onAddToCart, selectedCategory, isDarkMode }) => {
  const filteredProducts = selectedCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 pb-20">
      {filteredProducts.map((product) => (
        <div 
          key={product.id} 
          className={`break-inside-avoid rounded-3xl overflow-hidden border transition-all duration-500 group cursor-pointer ${
            isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E] hover:shadow-2xl hover:shadow-black/20' : 'bg-white border-[#EFEBE9] hover:shadow-2xl hover:shadow-[#5D4037]/5'
          }`}
          onClick={() => onAddToCart(product)}
        >
          <div className="relative overflow-hidden aspect-square">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl text-[#5D4037] font-bold text-xs uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform flex items-center gap-2 shadow-lg">
                    <i className="fa-solid fa-cart-plus"></i>
                    Tambah
                </div>
            </div>
            <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${isDarkMode ? 'bg-[#8D6E63] text-white' : 'bg-[#5D4037] text-white'}`}>
                    {product.category}
                </span>
            </div>
            <div className="absolute bottom-4 left-4">
                <span className={`px-2 py-1 backdrop-blur-sm rounded-lg text-[10px] font-bold ${isDarkMode ? 'bg-black/50 text-[#D7CCC8]' : 'bg-white/80 text-[#5D4037]'}`}>
                    Stok: {product.stock} {product.unit}
                </span>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className={`font-serif text-lg font-bold mb-2 leading-tight transition-colors line-clamp-2 h-12 ${
              isDarkMode ? 'text-[#D7CCC8] group-hover:text-amber-200' : 'text-[#5D4037] group-hover:text-[#8D6E63]'
            }`}>
                {product.name}
            </h3>
            <div className="flex justify-between items-center mt-4">
              <span className={`${isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]'} text-xs font-bold uppercase tracking-tighter`}>Harga / {product.unit}</span>
              <span className={`font-serif text-xl font-bold ${isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]'}`}>Rp {product.price.toLocaleString()}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuGrid;
