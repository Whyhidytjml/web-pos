
import React from 'react';
import Receipt from './Receipt';
import { Order } from '../types';

interface ReceiptPreviewModalProps {
  order: Order & { received?: number };
  onClose: () => void;
  isDarkMode: boolean;
}

const ReceiptPreviewModal: React.FC<ReceiptPreviewModalProps> = ({ order, onClose, isDarkMode }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm no-print">
      <div className="absolute inset-0" onClick={onClose}></div>
      
      <div className={`relative w-full max-w-sm rounded-[40px] overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh] ${isDarkMode ? 'bg-[#1A1210]' : 'bg-[#FDFBF7]'}`}>
        <div className={`px-8 py-5 border-b flex justify-between items-center ${isDarkMode ? 'border-[#2C1E1B]' : 'border-[#EFEBE9]'}`}>
          <h3 className={`font-serif font-bold ${isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]'}`}>Preview Struk</h3>
          <button onClick={onClose} className="text-[#8D6E63] hover:text-[#5D4037]">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-gray-200/50 dark:bg-black/20">
          <div className="shadow-2xl shadow-black/20 transform hover:scale-[1.02] transition-transform duration-500">
            <Receipt order={order} />
          </div>
        </div>

        <div className={`p-8 border-t flex flex-col gap-3 ${isDarkMode ? 'border-[#2C1E1B]' : 'border-[#EFEBE9]'}`}>
          <button 
            onClick={handlePrint}
            className="w-full py-4 bg-[#5D4037] text-white rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-[#4E342E] shadow-lg shadow-[#5D4037]/20 transition-all"
          >
            <i className="fa-solid fa-print"></i>
            Konfirmasi Cetak
          </button>
          <button 
            onClick={onClose}
            className={`w-full py-3 rounded-xl font-bold uppercase tracking-widest text-[10px] ${isDarkMode ? 'text-[#8D6E63] hover:bg-[#2C1E1B]' : 'text-[#BCAAA4] hover:bg-gray-100'}`}
          >
            Tutup Preview
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPreviewModal;
