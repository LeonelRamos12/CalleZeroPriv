import React from "react";

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const BellIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

function Topbar() {
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-black border-b border-gray-800 flex-shrink-0 min-w-0">

      {/* Search */}
      <div className="flex items-center gap-2 bg-[#111111] border border-gray-800 px-3 py-2 rounded-lg w-56 min-w-0">
        <span className="text-gray-500 flex-shrink-0">
          <SearchIcon />
        </span>
        <input
          type="text"
          placeholder="Buscar..."
          className="bg-transparent text-gray-300 text-sm outline-none w-full placeholder-gray-600 min-w-0"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4 flex-shrink-0">

        {/* Bell */}
        <button className="relative text-gray-500 hover:text-white transition-colors">
          <BellIcon />
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
        </button>

        {/* Divider */}
        <div className="w-px h-7 bg-gray-800"></div>

        {/* User */}
        <div className="flex items-center gap-2.5">
          <div className="text-right hidden sm:block">
            <p className="text-white text-sm font-medium leading-tight">Admin Calle Zero</p>
            <p className="text-gray-500 text-xs">Administrador</p>
          </div>
          <div className="relative flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden ring-2 ring-gray-800">
              <img src="https://i.pravatar.cc/40" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border-2 border-black rounded-full"></span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Topbar;