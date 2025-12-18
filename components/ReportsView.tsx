
import React, { useState, useEffect } from 'react';
import { Order, Role } from '../types';
import { getDailyInsights } from '../services/geminiService';

interface ReportsViewProps {
  orders: Order[];
  role: Role;
  isDarkMode: boolean;
  onReprint?: (order: Order) => void;
}

const ReportsView: React.FC<ReportsViewProps> = ({ orders, role, isDarkMode, onReprint }) => {
  const [insight, setInsight] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const completedOrders = orders.filter(o => o.status === 'completed');
  const totalRevenue = completedOrders.reduce((acc, o) => acc + o.total, 0);
  const totalTransactions = completedOrders.length;
  
  const qrTotal = completedOrders.filter(o => o.paymentMethod === 'qr').reduce((acc, o) => acc + o.total, 0);

  useEffect(() => {
    if (role === 'admin' && completedOrders.length > 0) {
        setLoading(true);
        getDailyInsights(completedOrders).then(res => {
            setInsight(res || "");
            setLoading(false);
        });
    }
  }, [role, completedOrders.length]);

  const handleDownloadReport = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const headers = ["ID Nota", "Tanggal", "Waktu", "Metode", "Total"];
      const rows = completedOrders.map(o => [
        o.id,
        new Date(o.timestamp).toLocaleDateString(),
        new Date(o.timestamp).toLocaleTimeString(),
        o.paymentMethod,
        o.total
      ]);
      const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Laporan_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      setIsDownloading(false);
    }, 1000);
  };

  const cardClass = isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E]' : 'bg-white border-[#EFEBE9]';
  const textClass = isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]';
  const subtextClass = isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]';

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`${cardClass} p-8 rounded-[32px] border shadow-sm`}>
          <p className={`${subtextClass} text-xs font-bold uppercase tracking-widest mb-2`}>Total Pendapatan</p>
          <h3 className={`text-3xl font-serif font-bold ${textClass}`}>Rp {totalRevenue.toLocaleString()}</h3>
        </div>
        
        <div className={`${cardClass} p-8 rounded-[32px] border shadow-sm`}>
          <p className={`${subtextClass} text-xs font-bold uppercase tracking-widest mb-2`}>Transaksi</p>
          <h3 className={`text-3xl font-serif font-bold ${textClass}`}>{totalTransactions} Nota</h3>
        </div>

        <div className={`${cardClass} p-8 rounded-[32px] border shadow-sm`}>
          <p className={`${subtextClass} text-xs font-bold uppercase tracking-widest mb-2`}>Metode QRIS</p>
          <h3 className={`text-3xl font-serif font-bold ${textClass}`}>Rp {qrTotal.toLocaleString()}</h3>
        </div>
      </div>

      {role === 'admin' && (
        <div className={`${isDarkMode ? 'bg-[#4E342E]/30 border-[#4E342E]' : 'bg-[#FAF7F2] border-[#D7CCC8]'} p-10 rounded-[40px] border relative overflow-hidden transition-colors`}>
            <h4 className={`font-serif text-2xl font-bold mb-4 flex items-center gap-3 ${textClass}`}>
                <i className="fa-solid fa-sparkles text-amber-500 text-sm"></i>
                Analisa Kecerdasan Bisnis
            </h4>
            <div className={`leading-relaxed max-w-2xl ${textClass}`}>
                {loading ? "Menghitung tren..." : insight || "Belum ada insight."}
            </div>
        </div>
      )}

      <div className={`${cardClass} rounded-[40px] border overflow-hidden shadow-sm`}>
        <div className={`px-8 py-6 border-b flex justify-between items-center ${isDarkMode ? 'border-[#4E342E]' : 'border-[#EFEBE9]'}`}>
            <h4 className={`font-serif text-xl font-bold ${textClass}`}>Rincian Transaksi Terakhir</h4>
            <button 
              onClick={handleDownloadReport}
              disabled={isDownloading}
              className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${subtextClass} hover:opacity-70`}
            >
                {isDownloading ? 'Downloading...' : 'Unduh Laporan (CSV)'}
            </button>
        </div>
        <table className="w-full">
            <thead className={isDarkMode ? 'bg-[#1A1210]' : 'bg-[#FDFBF7]'}>
                <tr>
                    <th className={`px-8 py-4 text-left text-[10px] font-bold uppercase tracking-widest ${subtextClass}`}>ID Nota</th>
                    <th className={`px-8 py-4 text-left text-[10px] font-bold uppercase tracking-widest ${subtextClass}`}>Metode</th>
                    <th className={`px-8 py-4 text-right text-[10px] font-bold uppercase tracking-widest ${subtextClass}`}>Total</th>
                    <th className={`px-8 py-4 text-center text-[10px] font-bold uppercase tracking-widest ${subtextClass}`}>Aksi</th>
                </tr>
            </thead>
            <tbody className={`divide-y ${isDarkMode ? 'divide-[#4E342E]' : 'divide-[#EFEBE9]'}`}>
                {completedOrders.slice().reverse().map(order => (
                    <tr key={order.id} className={isDarkMode ? 'hover:bg-[#4E342E]/20' : 'hover:bg-gray-50'}>
                        <td className={`px-8 py-5 font-mono text-xs ${textClass}`}>{order.id}</td>
                        <td className="px-8 py-5">
                            <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase ${
                                order.paymentMethod === 'qr' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-green-500/10 text-green-400'
                            }`}>
                                {order.paymentMethod}
                            </span>
                        </td>
                        <td className={`px-8 py-5 text-right font-bold ${textClass}`}>Rp {order.total.toLocaleString()}</td>
                        <td className="px-8 py-5 text-center">
                            <button 
                                onClick={() => onReprint?.(order)}
                                className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'text-[#8D6E63] hover:bg-[#1A1210]' : 'text-[#8D6E63] hover:bg-[#F3EFE9]'}`}
                                title="Cetak Ulang Struk"
                            >
                                <i className="fa-solid fa-print"></i>
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsView;
