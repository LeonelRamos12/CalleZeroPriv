import React from "react";
import Sidebar from "../Components/SideBar";
import Topbar from "../Components/TopBar";
import CardStat from "../components/Dashboard/CardStat";
import TablePedidos from "../components/Dashboard/TablePedidos";
import RightPanel from "../components/Dashboard/RightPanel";
import Footer from "../components/Dashboard/Footer";

function Home() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-black">

      {/* Sidebar izquierdo */}
      <div className="flex-shrink-0 w-60 h-full">
        <Sidebar />
      </div>

      {/* Todo lo de la derecha del sidebar */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        <Topbar />

        {/* Fila central scrolleable */}
        <div className="flex flex-1 min-h-0 overflow-hidden">

          {/* Contenido principal */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden bg-[#0a0a0a] p-6">
            <div className="mb-6">
              <h1 className="text-white text-2xl font-bold tracking-tight">
                Bienvenido, Admin
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Aquí tienes el resumen de tu tienda hoy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              <CardStat titulo="Total Productos" valor="1,248"  porcentaje="+12%"   />
              <CardStat titulo="Pedidos del Mes"  valor="456"    porcentaje="+18.5%" />
              <CardStat titulo="Usuarios Activos" valor="3,892"  porcentaje="-2.4%"  />
            </div>

            <TablePedidos />
          </main>

          {/* Panel derecho — scroll propio */}
          <div className="flex-shrink-0 w-64 overflow-y-auto bg-[#0a0a0a] border-l border-gray-800 p-4">
            <RightPanel />
          </div>

        </div>

        {/* Footer siempre visible abajo */}
        <Footer />

      </div>
    </div>
  );
}

export default Home;