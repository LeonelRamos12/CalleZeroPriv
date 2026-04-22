import React from "react";

const pedidos = [
  { id: "#CZ-8901", cliente: "Carlos Martínez",  fecha: "Hoy, 14:30",    total: "$85.50",  estado: "Enviado"   },
  { id: "#CZ-8900", cliente: "Elena Rodríguez",  fecha: "Hoy, 12:15",    total: "$120.00", estado: "Entregado" },
  { id: "#CZ-8899", cliente: "Roberto Gómez",    fecha: "Ayer, 18:45",   total: "$45.99",  estado: "Pendiente" },
  { id: "#CZ-8898", cliente: "Ana Lucía Peña",   fecha: "Ayer, 16:20",   total: "$155.00", estado: "Entregado" },
  { id: "#CZ-8897", cliente: "Kevin Vásquez",    fecha: "12 Oct, 11:00", total: "$72.25",  estado: "Cancelado" },
];

const estadoStyle = {
  Enviado:   "bg-blue-500/10  text-blue-400  border border-blue-500/20",
  Entregado: "bg-green-500/10 text-green-400 border border-green-500/20",
  Pendiente: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
  Cancelado: "bg-red-500/10   text-red-400   border border-red-500/20",
};

const DotsIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
  </svg>
);

function TablePedidos() {
  return (
    <div className="bg-[#111111] border border-gray-800 rounded-2xl mt-5 overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
        <div>
          <h2 className="text-white font-semibold text-sm">Últimos Pedidos</h2>
          <p className="text-gray-500 text-xs mt-0.5">Resumen de las transacciones más recientes.</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 border border-purple-500/30 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
          Ver todo
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      {/* Scroll horizontal en pantallas pequeñas */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-gray-600 text-xs uppercase tracking-wider">
              <th className="text-left px-5 py-3 font-medium">Pedido</th>
              <th className="text-left px-4 py-3 font-medium">Cliente</th>
              <th className="text-left px-4 py-3 font-medium">Fecha</th>
              <th className="text-left px-4 py-3 font-medium">Total</th>
              <th className="text-left px-4 py-3 font-medium">Estado</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((p, i) => (
              <tr key={i} className="border-t border-gray-800/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5 text-gray-500 font-mono text-xs">{p.id}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-xs text-white font-semibold flex-shrink-0">
                      {p.cliente.charAt(0)}
                    </div>
                    <span className="text-white font-medium text-sm">{p.cliente}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-gray-500 text-xs whitespace-nowrap">{p.fecha}</td>
                <td className="px-4 py-3.5 text-white font-semibold">{p.total}</td>
                <td className="px-4 py-3.5">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${estadoStyle[p.estado]}`}>
                    {p.estado}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-gray-600 hover:text-gray-400 cursor-pointer">
                  <DotsIcon />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablePedidos;