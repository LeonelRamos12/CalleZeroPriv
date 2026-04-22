import { useState } from "react";
import Logo from "../assets/Logo.jpg";

const BoxIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

const AddCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="16"/>
    <line x1="8" y1="12" x2="16" y2="12"/>
  </svg>
);

const TagIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7"/>
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const DashboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="3" y="14" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/>
  </svg>
);

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

const navItems = [
  { id: "dashboard",        label: "Dashboard",        icon: DashboardIcon },
  { id: "productos",        label: "Productos",        icon: BoxIcon       },
  { id: "agregar-producto", label: "Agregar Producto", icon: AddCircleIcon },
  { id: "categorias",       label: "Categorías",       icon: TagIcon       },
  { id: "pedidos",          label: "Pedidos",          icon: CartIcon      },
  { id: "usuarios",         label: "Usuarios",         icon: UsersIcon     },
];

export default function Sidebar() {
  const [active, setActive] = useState("dashboard");

  return (
    <aside className="flex flex-col w-full h-full bg-black border-r border-gray-800 px-3 py-5">

      {/* Brand */}
      <div className="flex items-center gap-3 px-3 mb-8">
        <img src={Logo} alt="Calle Zero Logo" className="w-8 h-8 object-contain flex-shrink-0" />
        <span className="text-white text-lg font-semibold leading-tight">
          Calle Zero<br />
          <span className="text-purple-400">Admin</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-0.5 flex-1">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left transition-all duration-150 group
                ${isActive
                  ? "bg-purple-50 text-purple-600"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
            >
              <span className={`flex-shrink-0 transition-colors ${isActive ? "text-purple-500" : "text-gray-600 group-hover:text-white"}`}>
                <Icon />
              </span>
              <span className="text-sm font-medium truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Cerrar sesión */}
      <button className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-150 mt-2">
        <LogoutIcon />
        <span className="text-sm font-medium">Cerrar Sesión</span>
      </button>

    </aside>
  );
}