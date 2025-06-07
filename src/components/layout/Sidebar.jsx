import React from 'react';
import { Link } from 'react-router-dom';
import { rutas } from '../../config/rutas';

const Sidebar = () => {
  const menuItems = [
    {
      titulo: 'Dashboard',
      ruta: rutas.dashboard.principal,
      icono: '📊'
    },
    {
      titulo: 'Inventario',
      ruta: rutas.inventario.principal,
      icono: '📦'
    },
    {
      titulo: 'Punto de Venta',
      ruta: rutas.puntoVenta.principal,
      icono: '💳'
    },
    {
      titulo: 'Reportes',
      ruta: rutas.reportes.principal,
      icono: '📈'
    },
    {
      titulo: 'Configuración',
      ruta: rutas.configuracion.principal,
      icono: '⚙️'
    }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Mi Tienda Admin</h1>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li key={item.ruta}>
              <Link to={item.ruta} className="nav-item">
                <span className="icono">{item.icono}</span>
                <span className="titulo">{item.titulo}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <p>© 2024 Mi Tienda Admin</p>
      </div>
    </aside>
  );
};

export default Sidebar; 