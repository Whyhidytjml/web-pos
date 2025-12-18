
import React from 'react';
import { Order } from '../types';

interface ReceiptProps {
  order: Order & { received?: number };
}

const Receipt: React.FC<ReceiptProps> = ({ order }) => {
  const received = order.received || order.total;
  const change = Math.max(0, received - order.total);

  return (
    <div className="font-mono text-[11px] p-8 text-black bg-white w-[80mm] mx-auto leading-tight shadow-md border border-gray-100 print:shadow-none print:border-none relative overflow-hidden">
      {/* Paper texture simulation */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }}></div>
      
      <div className="text-center mb-6 relative z-10">
        <h2 className="text-[15px] font-bold uppercase tracking-[0.2em] mb-1">ARTISAN SEMBAKO</h2>
        <p className="text-[8px] tracking-wide">ESTABLISHED 2024</p>
        <p className="text-[9px] mt-2">JL. ESTETIKA NO. 8, JAKARTA</p>
        <p className="text-[9px]">TELP: (021) 1234-5678</p>
      </div>
      
      <div className="border-t border-dashed border-gray-400 my-4"></div>
      
      <div className="space-y-1 mb-4 text-[9px] relative z-10">
        <div className="flex justify-between">
          <span>TGL: {new Date(order.timestamp).toLocaleDateString('id-ID')}</span>
          <span>JAM: {new Date(order.timestamp).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
        <div className="flex justify-between">
          <span>KASIR: ADMIN</span>
          <span>NO: {order.id}</span>
        </div>
      </div>
      
      <div className="border-t border-dashed border-gray-400 mb-4"></div>
      
      <div className="space-y-3 mb-6 relative z-10">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex flex-col">
            <span className="uppercase font-bold tracking-tight">{item.name}</span>
            <div className="flex justify-between pl-2 text-[10px] mt-1">
              <span>{item.quantity} {item.unit} x {item.price.toLocaleString()}</span>
              <span>{(item.quantity * item.price).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t border-dashed border-gray-400 my-4"></div>
      
      <div className="space-y-2 text-[10px] relative z-10">
        <div className="flex justify-between font-bold">
          <span className="tracking-widest">TOTAL:</span>
          <span>Rp {order.total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between italic text-[9px]">
          <span>BAYAR ({order.paymentMethod?.toUpperCase()}):</span>
          <span>Rp {received.toLocaleString()}</span>
        </div>
        <div className="flex justify-between font-bold text-[11px] pt-1 border-t border-dotted border-gray-300">
          <span className="tracking-widest">KEMBALI:</span>
          <span>Rp {change.toLocaleString()}</span>
        </div>
      </div>
      
      <div className="border-t border-dashed border-gray-400 my-8"></div>
      
      <div className="text-center space-y-2 text-[9px] relative z-10">
        <p className="font-bold tracking-widest uppercase">TERIMA KASIH</p>
        <p>BARANG YANG SUDAH DIBELI TIDAK</p>
        <p>DAPAT DITUKAR/DIKEMBALIKAN</p>
        
        <div className="mt-6 flex flex-col items-center gap-2">
            <div className="bg-white p-1 border border-black inline-block">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${order.id}`} 
                alt="Receipt QR" 
                className="w-12 h-12 grayscale contrast-125"
              />
            </div>
            <span className="text-[7px] tracking-[0.3em] opacity-40 uppercase">{order.id}</span>
        </div>
      </div>
      
      <div className="mt-8 pt-4 border-t border-gray-200 text-center text-[7px] italic opacity-30 tracking-widest relative z-10 uppercase">
        Artisan POS Cloud System v2.0
      </div>
    </div>
  );
};

export default Receipt;
