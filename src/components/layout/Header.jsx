import React from 'react';
import { Link } from 'react-router-dom';
import { rutas } from '../../config/rutas';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle">
          <span>☰</span>
        </button>
        <div className="search-bar">
          <input 
            type="search" 
            placeholder="Buscar..." 
            className="search-input"
          />
        </div>
      </div>
      
      <div className="header-right">
        <div className="notifications">
          <button className="notification-btn">
            <span>🔔</span>
          </button>
        </div>
        
        <div className="user-menu">
          <button className="user-btn">
            <span className="user-avatar">👤</span>
            <span className="user-name">Usuario</span>
          </button>
          <div className="user-dropdown">
            <Link to={rutas.configuracion.perfil}>Mi Perfil</Link>
            <Link to={rutas.configuracion.tienda}>Configuración</Link>
            <button className="logout-btn">Cerrar Sesión</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 