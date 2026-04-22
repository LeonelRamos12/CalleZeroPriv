import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import CardStat from "../components/CardStat";
import TablePedidos from "../components/TablePedidos";

function Home() {
  return (
    <div className="flex bg-[#0F172A] min-h-screen">

      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-8">
          <h1 className="text-white text-3xl font-bold">
            Bienvenido, Admin
          </h1>

          <p className="text-gray-400 mt-2 mb-6">
            Aquí tienes el resumen de tu tienda hoy.
          </p>

          {/* CARDS */}
          <div className="grid grid-cols-3 gap-6">
            <CardStat titulo="Total Productos" valor="1,248" porcentaje="+12%" />
            <CardStat titulo="Pedidos del Mes" valor="456" porcentaje="+18%" />
            <CardStat titulo="Usuarios Activos" valor="3,892" porcentaje="-2%" />
          </div>

          {/* TABLA */}
          <TablePedidos />
        </div>
      </div>
    </div>
  );
}

export default Home;