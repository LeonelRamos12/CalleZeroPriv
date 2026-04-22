import React from "react";

function Topbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 border-b border-gray-800 bg-[#0F172A]">

      <input
        type="text"
        placeholder="Buscar..."
        className="bg-[#1C2333] px-4 py-2 rounded-lg text-white outline-none w-64"
      />

      <div className="flex items-center gap-3">
        <span className="text-white text-sm">
          Admin Calle Zero
        </span>
        <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
      </div>
    </div>
  );
}

export default Topbar;