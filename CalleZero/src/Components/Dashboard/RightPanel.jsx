import React from "react";

const AlertIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const BoxIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

const TagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

const TrophyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 21 12 17 16 21"/>
    <line x1="12" y1="17" x2="12" y2="11"/>
    <path d="M7 4H4a2 2 0 0 0-2 2v1a5 5 0 0 0 5 5"/>
    <path d="M17 4h3a2 2 0 0 1 2 2v1a5 5 0 0 1-5 5"/>
    <rect x="7" y="2" width="10" height="9" rx="2"/>
  </svg>
);

const alertas = [
  { nombre: "Camiseta Overzised Bla...", categoria: "Streetwear", stock: "3 unidades", agotado: false },
  { nombre: "Jordan 1 Retro High",       categoria: "Calzado",     stock: "Agotado",    agotado: true  },
  { nombre: "Hoodie Essential Purple",   categoria: "Sudaderas",   stock: "5 unidades", agotado: false },
];

function RightPanel() {
  return (
    <div className="flex flex-col gap-4 w-64 flex-shrink-0">

      {/* Alertas de Inventario */}
      <div className="bg-[#111111] border border-gray-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-gray-400"><AlertIcon /></span>
          <h3 className="text-white text-sm font-semibold">Alertas de Inventario</h3>
        </div>
        <p className="text-gray-500 text-xs mb-4">Productos con stock crítico o agotados.</p>

        <div className="flex flex-col gap-3">
          {alertas.map((a, i) => (
            <div key={i} className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-white text-xs font-medium truncate">{a.nombre}</p>
                <p className="text-gray-500 text-xs">{a.categoria}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-lg whitespace-nowrap flex-shrink-0
                ${a.agotado
                  ? "bg-red-500 text-white"
                  : "bg-gray-800 text-gray-300 border border-gray-700"
                }`}>
                {a.stock}
              </span>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 text-xs text-gray-400 hover:text-white transition-colors text-center py-1">
          Gestionar Inventario Completo
        </button>
      </div>

      {/* Acciones Rápidas */}
      <div className="bg-[#111111] border border-gray-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-gray-500"><PlusIcon /></span>
          <h3 className="text-white text-sm font-semibold">Acciones Rápidas</h3>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className="flex flex-col items-center gap-2 bg-[#1a1a1a] hover:bg-[#222] border border-gray-800 rounded-xl py-4 transition-colors">
            <span className="text-gray-400"><BoxIcon /></span>
            <span className="text-white text-xs font-medium">Nuevo Producto</span>
          </button>
          <button className="flex flex-col items-center gap-2 bg-[#1a1a1a] hover:bg-[#222] border border-gray-800 rounded-xl py-4 transition-colors">
            <span className="text-gray-400"><TagIcon /></span>
            <span className="text-white text-xs font-medium">Nueva Categoría</span>
          </button>
        </div>
      </div>

      {/* Logro del Día */}
      <div className="bg-[#111111] border border-gray-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-yellow-400"><TrophyIcon /></span>
          <p className="text-gray-400 text-xs uppercase tracking-wider font-medium">Logro del día</p>
        </div>
        <h3 className="text-white text-base font-bold leading-tight mb-2">
          Meta de ventas superada
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed">
          Has alcanzado el 105% de tu objetivo diario. ¡Sigue así!
        </p>
      </div>

    </div>
  );
}

export default RightPanel;