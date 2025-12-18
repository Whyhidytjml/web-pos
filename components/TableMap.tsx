
import React from 'react';
import { Table, TableStatus } from '../types';

interface TableMapProps {
  tables: Table[];
  onSelectTable: (table: Table) => void;
}

const TableMap: React.FC<TableMapProps> = ({ tables, onSelectTable }) => {
  const getStatusColor = (status: TableStatus) => {
    switch (status) {
      case TableStatus.AVAILABLE: return 'bg-white border-[#D7CCC8] text-[#5D4037]';
      case TableStatus.OCCUPIED: return 'bg-[#8D6E63] border-[#5D4037] text-white';
      case TableStatus.RESERVED: return 'bg-[#F3EFE9] border-[#D7CCC8] text-[#8D6E63] opacity-60';
      case TableStatus.CLEANING: return 'bg-amber-50 border-amber-200 text-amber-700';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {tables.map((table) => (
        <button
          key={table.id}
          onClick={() => onSelectTable(table)}
          disabled={table.status === TableStatus.RESERVED}
          className={`aspect-square p-6 rounded-3xl border-2 transition-all duration-500 flex flex-col items-center justify-center gap-3 group relative hover:shadow-xl hover:-translate-y-1 ${getStatusColor(table.status)}`}
        >
          {table.status === TableStatus.OCCUPIED && (
            <div className="absolute top-4 right-4 animate-pulse">
                <i className="fa-solid fa-circle text-white text-[6px]"></i>
            </div>
          )}
          
          <div className={`w-16 h-16 rounded-full flex items-center justify-center border transition-colors ${
              table.status === TableStatus.OCCUPIED ? 'bg-white/20 border-white/30' : 'bg-[#FDFBF7] border-[#EFEBE9]'
          }`}>
            <i className={`fa-solid ${table.capacity > 4 ? 'fa-couch' : table.capacity > 1 ? 'fa-chair' : 'fa-utensils'} text-xl`}></i>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-serif font-bold">{table.name}</h3>
            <p className={`text-xs uppercase tracking-widest mt-1 opacity-70`}>
              {table.status === TableStatus.AVAILABLE ? `${table.capacity} Seats` : table.status}
            </p>
          </div>
          
          <div className="mt-2 text-[10px] uppercase font-bold tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
            {table.status === TableStatus.AVAILABLE ? 'Tap to seat' : 'View Order'}
          </div>
        </button>
      ))}
    </div>
  );
};

export default TableMap;
