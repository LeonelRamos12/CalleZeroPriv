import React from "react";

function TablePedidos() {
  const pedidos = [
    { id: "#CZ-8901", cliente: "Carlos Martínez", total: "$85.50", estado: "Enviado" },
    { id: "#CZ-8900", cliente: "Elena Rodríguez", total: "$120.00", estado: "Entregado" },
    { id: "#CZ-8899", cliente: "Roberto Gómez", total: "$45.99", estado: "Pendiente" },
  ];

  return (
    <div className="bg-[#1C2333] p-6 rounded-xl text-white mt-6 shadow-md">
      <h2 className="mb-4 font-semibold text-lg">
        Últimos Pedidos
      </h2>

      <table className="w-full text-sm">
        <thead className="text-gray-400 border-b border-gray-700">
          <tr>
            <th className="py-2">ID</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {pedidos.map((p, i) => (
            <tr key={i} className="border-b border-gray-800 hover:bg-[#111827]">
              <td className="py-3">{p.id}</td>
              <td>{p.cliente}</td>
              <td>{p.total}</td>
              <td>
                <span className="bg-gray-700 px-2 py-1 rounded text-xs">
                  {p.estado}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablePedidos;