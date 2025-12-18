
import React, { useState, useEffect } from 'react';
import { OrderItem } from '../types';
import { getSmartUpsell } from '../services/geminiService';
import { PRODUCTS } from '../constants';

interface CartDrawerProps {
  items: OrderItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
  tableName: string;
  isDarkMode: boolean;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ items, onRemove, onUpdateQty, onCheckout, tableName, isDarkMode }) => {
  const [upsell, setUpsell] = useState<{ item: string, reason: string } | null>(null);
  const [loadingUpsell, setLoadingUpsell] = useState(false);
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  useEffect(() => {
    const fetchUpsell = async () => {
      if (items.length > 0) {
        setLoadingUpsell(true);
        const suggestion = await getSmartUpsell(items, PRODUCTS);
        setUpsell(suggestion);
        setLoadingUpsell(false);
      } else {
        setUpsell(null);
      }
    };
    fetchUpsell();
  }, [items.length]);

  const surfaceClass = isDarkMode ? 'bg-[#2C1E1B]/95 border-[#4E342E]' : 'bg-white/95 border-[#EFEBE9]';
  const textClass = isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]';
  const subtextClass = isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]';

  return (
    <div className={`absolute right-8 bottom-8 w-96 backdrop-blur-xl rounded-[40px] shadow-2xl border flex flex-col max-h-[85%] z-20 transition-all duration-500 ${surfaceClass}`}>
      <div className={`p-8 border-b flex justify-between items-center ${isDarkMode ? 'border-[#4E342E]' : 'border-[#EFEBE9]'}`}>
        <div>
          <h2 className={`font-serif text-2xl font-bold ${textClass}`}>Order Aktif</h2>
          <p className={`${subtextClass} text-xs uppercase tracking-widest mt-1`}>{tableName}</p>
        </div>
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-[#1A1210] text-[#8D6E63]' : 'bg-[#F3EFE9] text-[#8D6E63]'}`}>
          <i className="fa-solid fa-basket-shopping"></i>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 group">
            <div className={`w-16 h-16 rounded-2xl overflow-hidden shrink-0 border ${isDarkMode ? 'border-[#4E342E]' : 'border-[#EFEBE9]'}`}>
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={`font-serif font-bold truncate ${textClass}`}>{item.name}</h4>
              <div className="flex justify-between items-center mt-1">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => onUpdateQty(item.id, -1)}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                        isDarkMode ? 'bg-[#1A1210] text-[#D7CCC8] hover:bg-[#5D4037]' : 'bg-[#F3EFE9] text-[#8D6E63] hover:bg-[#8D6E63] hover:text-white'
                    }`}
                  >
                    <i className="fa-solid fa-minus text-[10px]"></i>
                  </button>
                  <span className={`text-sm font-medium w-4 text-center ${textClass}`}>{item.quantity}</span>
                  <button 
                    onClick={() => onUpdateQty(item.id, 1)}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                        isDarkMode ? 'bg-[#1A1210] text-[#D7CCC8] hover:bg-[#5D4037]' : 'bg-[#F3EFE9] text-[#8D6E63] hover:bg-[#8D6E63] hover:text-white'
                    }`}
                  >
                    <i className="fa-solid fa-plus text-[10px]"></i>
                  </button>
                </div>
                <p className={`font-semibold ${textClass}`}>Rp {(item.price * item.quantity).toLocaleString()}</p>
              </div>
            </div>
            <button 
                onClick={() => onRemove(item.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-500 transition-all"
            >
                <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        ))}

        {upsell && !loadingUpsell && (
            <div className={`p-4 rounded-3xl border animate-in fade-in slide-in-from-bottom-2 duration-700 ${
                isDarkMode ? 'bg-[#1A1210]/60 border-[#4E342E]' : 'bg-[#FAF7F2] border-[#F3EFE9]'
            }`}>
                <div className="flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-sparkles text-amber-400 text-xs"></i>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600">Saran Cerdas</span>
                </div>
                <p className={`text-xs italic leading-relaxed ${textClass}`}>
                    "{upsell.reason}"
                </p>
            </div>
        )}
      </div>

      <div className={`p-8 rounded-b-[40px] border-t ${isDarkMode ? 'bg-[#1A1210]/40 border-[#4E342E]' : 'bg-[#FDFBF7] border-[#EFEBE9]'}`}>
        <div className="flex justify-between items-center mb-6">
          <span className={subtextClass}>Total</span>
          <span className={`text-2xl font-serif font-bold ${textClass}`}>Rp {subtotal.toLocaleString()}</span>
        </div>
        
        <button 
          onClick={onCheckout}
          className="w-full py-5 bg-[#5D4037] text-white rounded-3xl font-bold uppercase tracking-[0.2em] text-sm shadow-xl shadow-[#5D4037]/30 hover:bg-[#4E342E] transition-all active:scale-95 flex items-center justify-center gap-3 group"
        >
          <span>Lanjut ke Pembayaran</span>
          <i className="fa-solid fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
        </button>
      </div>
    </div>
  );
};

export default CartDrawer;
