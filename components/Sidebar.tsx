
import React from 'react';
import { ViewType, Role } from '../types';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  role: Role;
  onToggleRole: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeView, 
  onViewChange, 
  role, 
  onToggleRole, 
  isDarkMode, 
  onToggleDarkMode 
}) => {
  const menuItems = [
    { id: 'pos', icon: 'fa-basket-shopping', label: 'Kasir', roles: ['admin', 'cashier'] },
    { id: 'packing', icon: 'fa-box-open', label: 'Packing', roles: ['admin', 'cashier'] },
    { id: 'inventory', icon: 'fa-warehouse', label: 'Stok', roles: ['admin'] },
    { id: 'reports', icon: 'fa-chart-pie', label: 'Laporan', roles: ['admin', 'cashier'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(role));

  return (
    <aside className={`w-24 ${isDarkMode ? 'bg-[#2C1E1B] border-[#4E342E]' : 'bg-white border-[#EFEBE9]'} border-r flex flex-col items-center py-8 gap-8 transition-colors duration-500`}>
      <div 
        onClick={onToggleRole}
        className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center text-white shadow-lg cursor-pointer transition-colors ${
          role === 'admin' ? 'bg-[#5D4037]' : 'bg-[#8D6E63]'
        }`}
        title={`Current Role: ${role}. Click to switch.`}
      >
        <span className="font-serif text-xl font-bold uppercase">{role[0]}</span>
        <span className="text-[6px] uppercase font-bold">{role}</span>
      </div>

      <nav className="flex flex-col gap-4 mt-8">
        {filteredMenu.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 ${
              activeView === item.id 
              ? 'bg-[#5D4037] text-white shadow-md' 
              : `${isDarkMode ? 'text-[#8D6E63] hover:bg-[#1A1210]' : 'text-[#BCAAA4] hover:bg-[#F3EFE9]'} hover:text-[#8D6E63]`
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg`}></i>
            <span className="text-[10px] mt-1 font-medium tracking-wide uppercase">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-6 items-center">
        <button 
          onClick={onToggleDarkMode}
          className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
            isDarkMode ? 'bg-[#1A1210] border-[#4E342E] text-amber-400' : 'bg-[#F3EFE9] border-[#D7CCC8] text-[#8D6E63]'
          }`}
        >
          <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
        <button className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
            isDarkMode ? 'bg-[#1A1210] border-[#4E342E] text-[#8D6E63]' : 'bg-[#F3EFE9] border-[#D7CCC8] text-[#8D6E63]'
          }`}>
          <i className="fa-solid fa-gear"></i>
        </button>
        <div className={`w-10 h-10 rounded-full overflow-hidden border-2 cursor-pointer relative group ${isDarkMode ? 'border-[#4E342E]' : 'border-[#D7CCC8]'}`}>
          <img src={`https://picsum.photos/seed/${role}/100/100`} alt="Staff" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <i className="fa-solid fa-sync text-white text-xs"></i>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
