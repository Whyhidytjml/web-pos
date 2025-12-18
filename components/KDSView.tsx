
import React from 'react';
import { Order } from '../types';

interface KDSViewProps {
  orders: Order[];
  onCompleteOrder: (id: string) => void;
  isDarkMode: boolean;
}

const KDSView: React.FC<KDSViewProps> = ({ orders, onCompleteOrder, isDarkMode }) => {
  const activeOrders = orders.filter(o => o.status !== 'completed');

  if (activeOrders.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center h-full py-20 ${isDarkMode ? 'text-[#4E342E]' : 'text-[#BCAAA4]'}`}>
        <i className="fa-solid fa-check-double text-6xl mb-4 opacity-20"></i>
        <h2 className="font-serif text-2xl italic">Antrean packing kosong.</h2>
      </div>
    );
  }

  const cardClass = isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E]' : 'bg-white border-[#EFEBE9]';
  const textClass = isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]';
  const subtextClass = isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]';

  return (
    <div className="flex gap-8 overflow-x-auto pb-8 snap-x">
      {activeOrders.map((order) => {
        const timeElapsed = Math.floor((Date.now() - order.timestamp) / 60000);
        return (
          <div 
            key={order.id} 
            className={`w-80 shrink-0 border rounded-[32px] overflow-hidden flex flex-col shadow-sm snap-start transition-colors ${cardClass}`}
          >
            <div className={`p-6 border-b flex justify-between items-start ${isDarkMode ? 'border-[#4E342E]' : 'border-[#EFEBE9]'}`}>
              <div>
                <h3 className={`font-serif text-xl font-bold ${textClass}`}>Pelanggan</h3>
                <p className={`text-[10px] uppercase font-bold tracking-widest mt-1 ${subtextClass}`}>{order.id}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                timeElapsed > 15 ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'
              }`}>
                {timeElapsed}m
              </div>
            </div>

            <div className="flex-1 p-6 space-y-4 max-h-[400px] overflow-y-auto">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-lg text-xs flex items-center justify-center font-bold ${
                        isDarkMode ? 'bg-[#1A1210] text-[#D7CCC8]' : 'bg-[#F3EFE9] text-[#8D6E63]'
                    }`}>
                        {item.quantity}
                    </span>
                    <span className={`text-sm font-medium ${textClass}`}>{item.name}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={`p-6 mt-auto ${isDarkMode ? 'bg-[#1A1210]/40' : 'bg-[#FDFBF7]'}`}>
              <button 
                onClick={() => onCompleteOrder(order.id)}
                className={`w-full py-4 border-2 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${
                    isDarkMode ? 'bg-transparent border-[#4E342E] text-[#D7CCC8] hover:bg-[#4E342E]' : 'bg-white border-[#D7CCC8] text-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                }`}
              >
                Selesai Packing
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KDSView;
