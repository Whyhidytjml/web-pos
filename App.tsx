
import React, { useState, useEffect } from 'react';
import { ViewType, Table, TableStatus, Order, Product, OrderItem, Role } from './types';
import { TABLES, PRODUCTS } from './constants';
import Sidebar from './components/Sidebar';
import MenuGrid from './components/MenuGrid';
import CartDrawer from './components/CartDrawer';
import KDSView from './components/KDSView';
import PaymentModal from './components/PaymentModal';
import ReportsView from './components/ReportsView';
import Receipt from './components/Receipt';
import ReceiptPreviewModal from './components/ReceiptPreviewModal';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('pos');
  const [role, setRole] = useState<Role>('cashier');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentCart, setCurrentCart] = useState<OrderItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const [showReceiptPreview, setShowReceiptPreview] = useState(false);
  const [previewOrder, setPreviewOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedMode);
    document.documentElement.className = savedMode ? 'dark' : 'light';
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
    document.documentElement.className = newMode ? 'dark' : 'light';
  };

  const addToCart = (product: Product) => {
    setCurrentCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCurrentCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCurrentCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleCheckout = () => {
    if (currentCart.length === 0) return;
    setShowPayment(true);
  };

  const completeOrder = (paymentType: string, receivedAmount?: number) => {
    const total = currentCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const newOrder: Order = {
      id: `NOT-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      tableId: null,
      items: [...currentCart],
      status: role === 'admin' ? 'completed' : 'pending',
      timestamp: Date.now(),
      total: total,
      paymentMethod: paymentType,
    };

    const receiptOrder = { ...newOrder, received: receivedAmount || total };
    
    setOrders(prev => [...prev, newOrder]);
    setLastCompletedOrder(receiptOrder as any);
    setPreviewOrder(receiptOrder as any);
    setCurrentCart([]);
    setShowPayment(false);
    setShowSuccessOverlay(true);
  };

  const closeSuccessAndContinue = () => {
    setShowSuccessOverlay(false);
    if (role === 'cashier') {
        setActiveView('packing');
    } else {
        setActiveView('reports');
    }
  };

  const handleOpenReceiptPreview = (order?: Order) => {
    const targetOrder = order || lastCompletedOrder;
    if (targetOrder) {
      setPreviewOrder(targetOrder);
      setShowReceiptPreview(true);
    }
  };

  const toggleRole = () => {
    setRole(prev => prev === 'admin' ? 'cashier' : 'admin');
    setActiveView('pos');
  };

  return (
    <div className={`flex h-screen w-full transition-colors duration-500 ${isDarkMode ? 'bg-[#1A1210]' : 'bg-[#FDFBF7]'} overflow-hidden`}>
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView} 
        role={role}
        onToggleRole={toggleRole}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className={`px-8 py-6 border-b ${isDarkMode ? 'border-[#2C1E1B] bg-[#1A1210]/80' : 'border-[#EFEBE9] bg-white/50'} backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center transition-colors no-print`}>
          <div>
            <h1 className={`text-3xl font-serif ${isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]'}`}>
                {activeView === 'pos' && "Point of Sale Sembako"}
                {activeView === 'packing' && "Daftar Packing Pesanan"}
                {activeView === 'inventory' && "Manajemen Stok"}
                {activeView === 'reports' && (role === 'admin' ? "Laporan Bisnis" : "Ringkasan Kasir")}
            </h1>
            <p className={`${isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]'} text-sm uppercase tracking-widest font-bold mt-1`}>
                {role} Mode &bull; {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
             {lastCompletedOrder && (
                <button 
                  onClick={() => handleOpenReceiptPreview()}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] font-bold uppercase transition-all ${
                    isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E] text-[#D7CCC8] hover:bg-[#4E342E]' : 'bg-white border-[#D7CCC8] text-[#5D4037] hover:bg-gray-50'
                  }`}
                >
                  <i className="fa-solid fa-receipt"></i>
                  Lihat Struk Terakhir
                </button>
             )}
             <div className={`px-4 py-2 rounded-full border flex items-center gap-2 ${isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E]' : 'bg-[#F3EFE9] border-[#D7CCC8]'}`}>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]'}`}>Premium Sembako Cloud</span>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 no-print">
            {activeView === 'pos' && <MenuGrid onAddToCart={addToCart} selectedCategory="All" isDarkMode={isDarkMode} />}
            {activeView === 'packing' && <KDSView orders={orders} onCompleteOrder={(id) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'completed' } : o))} isDarkMode={isDarkMode} />}
            {activeView === 'reports' && <ReportsView orders={orders} role={role} isDarkMode={isDarkMode} onReprint={handleOpenReceiptPreview} />}
            {activeView === 'inventory' && (
                <div className="flex flex-col items-center justify-center h-full text-[#8D6E63] opacity-40">
                    <i className="fa-solid fa-boxes-stacked text-6xl mb-4"></i>
                    <p className="font-serif italic text-xl">Inventory module syncing...</p>
                </div>
            )}
        </div>

        {activeView === 'pos' && currentCart.length > 0 && (
            <CartDrawer 
                items={currentCart} 
                onRemove={removeFromCart} 
                onUpdateQty={updateQuantity}
                onCheckout={handleCheckout}
                tableName="Pelanggan"
                isDarkMode={isDarkMode}
            />
        )}
      </main>

      {showPayment && (
        <PaymentModal 
          total={currentCart.reduce((acc, item) => acc + (item.price * item.quantity), 0)}
          onClose={() => setShowPayment(false)}
          onComplete={completeOrder}
          isDarkMode={isDarkMode}
        />
      )}

      {showSuccessOverlay && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md no-print">
            <div className={`w-full max-w-md rounded-[48px] p-10 text-center animate-in zoom-in-95 duration-300 ${isDarkMode ? 'bg-[#1A1210] border border-[#2C1E1B]' : 'bg-white shadow-2xl'}`}>
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
                    <i className="fa-solid fa-check text-4xl text-white"></i>
                </div>
                <h2 className={`text-3xl font-serif font-bold mb-2 ${isDarkMode ? 'text-[#D7CCC8]' : 'text-[#5D4037]'}`}>Pembayaran Berhasil</h2>
                <p className={`text-sm mb-10 ${isDarkMode ? 'text-[#8D6E63]' : 'text-[#8D6E63]'}`}>Transaksi telah dicatat ke dalam sistem.</p>
                
                <div className="space-y-4">
                    <button 
                        onClick={() => {
                          setShowSuccessOverlay(false);
                          setShowReceiptPreview(true);
                        }}
                        className="w-full py-5 bg-[#5D4037] text-white rounded-3xl font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 hover:bg-[#4E342E] transition-all"
                    >
                        <i className="fa-solid fa-receipt"></i>
                        Cetak Struk Belanja
                    </button>
                    <button 
                        onClick={closeSuccessAndContinue}
                        className={`w-full py-5 rounded-3xl font-bold uppercase tracking-[0.2em] text-xs border transition-all ${
                            isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E] text-[#D7CCC8] hover:bg-[#4E342E]' : 'bg-[#FAF7F2] border-[#D7CCC8] text-[#5D4037] hover:bg-white'
                        }`}
                    >
                        Tutup & Lanjut
                    </button>
                </div>
            </div>
        </div>
      )}

      {showReceiptPreview && previewOrder && (
        <ReceiptPreviewModal 
          order={previewOrder as any} 
          onClose={() => setShowReceiptPreview(false)} 
          isDarkMode={isDarkMode}
        />
      )}

      {/* Hidden printable area specifically for the previewed order */}
      <div id="printable-receipt" className="hidden">
         {previewOrder && <Receipt order={previewOrder as any} />}
      </div>
    </div>
  );
};

export default App;
