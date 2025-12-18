
import React, { useState, useEffect } from 'react';

interface PaymentModalProps {
  total: number;
  onClose: () => void;
  onComplete: (type: string, receivedAmount?: number) => void;
  isDarkMode: boolean;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ total, onClose, onComplete, isDarkMode }) => {
  const [method, setMethod] = useState<'qr' | 'card' | 'cash'>('qr');
  const [processing, setProcessing] = useState(false);
  const [cashReceived, setCashReceived] = useState<number | string>('');
  const [change, setChange] = useState<number>(0);

  useEffect(() => {
    if (method === 'cash') {
      const received = Number(cashReceived) || 0;
      setChange(Math.max(0, received - total));
    } else {
      setCashReceived('');
      setChange(0);
    }
  }, [cashReceived, total, method]);

  const handlePay = () => {
    const received = Number(cashReceived) || total;
    if (method === 'cash' && received < total) {
      return;
    }
    setProcessing(true);
    setTimeout(() => {
        onComplete(method, received);
    }, 1500);
  };

  const addCashAmount = (amount: number) => {
    const current = Number(cashReceived) || 0;
    setCashReceived(current + amount);
  };

  const clearCash = () => {
    setCashReceived('');
  };

  const isCashInsufficient = method === 'cash' && (Number(cashReceived) || 0) < total;

  const surfaceClass = isDarkMode ? 'bg-[#1A1210] border-[#2C1E1B]' : 'bg-white border-[#EFEBE9]';
  const textClass = isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]';
  const subtextClass = isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className={`relative w-full max-w-lg rounded-[48px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 transition-colors ${surfaceClass}`}>
        <div className={`p-10 border-b text-center ${isDarkMode ? 'border-[#2C1E1B]' : 'border-[#EFEBE9]'}`}>
          <p className={`${subtextClass} text-xs uppercase tracking-[0.3em] font-bold mb-2`}>Total Pembayaran</p>
          <h2 className={`text-4xl font-serif font-bold ${textClass}`}>Rp {total.toLocaleString()}</h2>
        </div>

        <div className="p-10">
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { id: 'qr', icon: 'fa-qrcode', label: 'QRIS' },
              { id: 'card', icon: 'fa-credit-card', label: 'Kartu' },
              { id: 'cash', icon: 'fa-money-bill-1', label: 'Tunai' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id as any)}
                className={`flex flex-col items-center justify-center p-6 rounded-3xl border-2 transition-all duration-300 ${
                  method === m.id 
                  ? `${isDarkMode ? 'border-[#8D6E63] bg-[#2C1E1B] text-[#D7CCC8]' : 'border-[#5D4037] bg-[#FAF7F2] text-[#5D4037]'}` 
                  : `${isDarkMode ? 'border-[#2C1E1B] text-[#4E342E] hover:bg-[#2C1E1B]' : 'border-[#EFEBE9] text-[#BCAAA4] hover:bg-gray-50'}`
                }`}
              >
                <i className={`fa-solid ${m.icon} text-xl mb-2`}></i>
                <span className="text-[10px] font-bold uppercase tracking-wider">{m.label}</span>
              </button>
            ))}
          </div>

          <div className={`flex flex-col items-center py-6 rounded-[32px] border px-6 transition-colors ${isDarkMode ? 'bg-[#2C1E1B]/40 border-[#2C1E1B]' : 'bg-[#FDFBF7] border-[#EFEBE9]'}`}>
            {method === 'qr' && (
                <div className="flex flex-col items-center">
                    <div className="w-48 h-48 bg-white p-3 rounded-2xl border border-[#D7CCC8] shadow-inner mb-4 flex items-center justify-center relative overflow-hidden">
                        <img 
                          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ArtisanSembako-Order" 
                          alt="QR Code" 
                          className="w-full h-full opacity-80"
                        />
                        {processing && (
                            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                                <i className="fa-solid fa-spinner fa-spin text-[#5D4037] text-3xl"></i>
                            </div>
                        )}
                    </div>
                    <p className={`${subtextClass} text-xs font-bold italic`}>Tunjukkan QRIS ke Pelanggan</p>
                </div>
            )}

            {method === 'card' && (
                <div className={`flex flex-col items-center justify-center h-48 py-8 ${subtextClass}`}>
                    <i className="fa-solid fa-wifi text-3xl mb-4 animate-pulse"></i>
                    <p className="font-serif italic text-sm">Menunggu Tap Kartu EDC...</p>
                </div>
            )}

            {method === 'cash' && (
                <div className="w-full space-y-4">
                    <div className="text-center">
                        <label className={`text-[10px] font-bold uppercase tracking-widest ${subtextClass} mb-2 block`}>Uang Diterima (Manual)</label>
                        <div className="relative">
                            <span className={`absolute left-4 top-1/2 -translate-y-1/2 font-bold ${subtextClass}`}>Rp</span>
                            <input 
                                type="number" 
                                value={cashReceived}
                                onChange={(e) => setCashReceived(e.target.value)}
                                placeholder="Masukkan nominal..."
                                className={`w-full border-2 rounded-2xl py-4 pl-12 pr-4 text-2xl font-serif font-bold focus:outline-none transition-all ${
                                  isDarkMode ? 'bg-[#1A1210] border-[#4E342E] text-[#D7CCC8] focus:border-[#8D6E63]' : 'bg-white border-[#D7CCC8] text-[#5D4037] focus:border-[#5D4037]'
                                }`}
                                autoFocus
                            />
                            {cashReceived && (
                                <button 
                                    onClick={clearCash}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-red-400 hover:text-red-500"
                                >
                                    <i className="fa-solid fa-circle-xmark"></i>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                        {[10000, 20000, 50000, 100000].map(amt => (
                            <button 
                                key={amt}
                                onClick={() => addCashAmount(amt)}
                                className={`py-3 border rounded-xl text-[10px] font-bold transition-all ${
                                    isDarkMode ? 'bg-[#1A1210] border-[#4E342E] text-[#8D6E63] hover:bg-[#4E342E] hover:text-white' : 'bg-white border-[#D7CCC8] text-[#8D6E63] hover:bg-[#5D4037] hover:text-white'
                                }`}
                            >
                                +{amt >= 1000 ? `${amt/1000}k` : amt}
                            </button>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => setCashReceived(total)}
                        className={`w-full py-2 border rounded-xl text-[10px] font-bold transition-all ${
                            isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E] text-[#D7CCC8] hover:bg-[#8D6E63]' : 'bg-[#F3EFE9] border-[#D7CCC8] text-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                        }`}
                    >
                        Bayar Uang Pas
                    </button>

                    <div className={`pt-4 border-t flex justify-between items-center ${isDarkMode ? 'border-[#2C1E1B]' : 'border-[#EFEBE9]'}`}>
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${subtextClass}`}>Kembalian</span>
                        <span className={`text-xl font-serif font-bold ${change > 0 ? 'text-green-500' : isDarkMode ? 'text-[#4E342E]' : 'text-[#BCAAA4]'}`}>
                            Rp {change.toLocaleString()}
                        </span>
                    </div>
                </div>
            )}
          </div>

          <button
            onClick={handlePay}
            disabled={processing || isCashInsufficient}
            className={`w-full mt-10 py-5 text-white rounded-3xl font-bold uppercase tracking-[0.2em] text-sm shadow-xl transition-all ${
              isCashInsufficient 
              ? 'bg-[#4E342E] cursor-not-allowed opacity-50' 
              : 'bg-[#5D4037] shadow-[#5D4037]/20 hover:bg-[#4E342E]'
            } disabled:opacity-50`}
          >
            {processing ? (
                <span className="flex items-center justify-center gap-2">
                    <i className="fa-solid fa-spinner fa-spin"></i>
                    Memproses...
                </span>
            ) : isCashInsufficient ? 'Uang Tidak Cukup' : `Konfirmasi Bayar ${method.toUpperCase()}`}
          </button>
          
          <button 
            onClick={onClose}
            className={`w-full mt-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:opacity-80 transition-colors ${subtextClass}`}
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
