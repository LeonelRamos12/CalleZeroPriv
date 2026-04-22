import React from "react";
import logo from "../assets/logo.png";

function Sidebar() {
  return (
    <div className="w-60 bg-[#0B0F19] text-gray-400 h-screen p-5 flex flex-col">

      {/* LOGO */}
      <div className="flex items-center gap-2 mb-8">
        <img src={logo} alt="logo" className="w-8 h-8" />
        <h1 className="text-white font-semibold text-lg">
          Calle Zero Admin
        </h1>
      </div>

      {/* MENU */}
      <ul className="space-y-3">
        <li className="bg-[#1C2333] text-white p-2 rounded-lg">
          Dashboard
        </li>
        <li className="hover:text-white cursor-pointer">Productos</li>
        <li className="hover:text-white cursor-pointer">Agregar Producto</li>
        <li className="hover:text-white cursor-pointer">Categorías</li>
        <li className="hover:text-white cursor-pointer">Pedidos</li>
        <li className="hover:text-white cursor-pointer">Usuarios</li>
      </ul>

      <div className="mt-auto text-sm text-gray-500">
        Cerrar sesión
      </div>
    </div>
  );
}

export default Sidebar;