
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-16 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md border-b border-primary-light z-10 sticky top-0">
      <div className="flex items-center gap-4 lg:hidden">
        <button className="text-text-main p-1 rounded-md hover:bg-primary-light">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h2 className="text-lg font-bold">แดชบอร์ด</h2>
      </div>

      <div className="hidden lg:flex items-center max-w-md w-full">
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-text-secondary group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input 
            className="block w-full pl-10 pr-3 py-2 border-none rounded-xl bg-primary-light text-sm placeholder-text-secondary focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none" 
            placeholder="ค้นหาพยาบาล, แผนก หรือกะการทำงาน..." 
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-primary-light text-text-main transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button title="ช่วยเหลือ" className="p-2 rounded-full hover:bg-primary-light text-text-main transition-colors">
          <span className="material-symbols-outlined">help</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
