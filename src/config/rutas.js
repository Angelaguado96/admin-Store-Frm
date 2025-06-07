// Configuración de rutas de la aplicación
export const rutas = {
  // Rutas de autenticación
  auth: {
    login: '/login',
    registro: '/registro',
    recuperarContrasena: '/recuperar-contrasena'
  },
  
  // Rutas del dashboard
  dashboard: {
    principal: '/dashboard',
    resumen: '/dashboard/resumen',
    estadisticas: '/dashboard/estadisticas'
  },
  
  // Rutas de inventario
  inventario: {
    principal: '/inventario',
    productos: '/inventario/productos',
    categorias: '/inventario/categorias',
    proveedores: '/inventario/proveedores'
  },
  
  // Rutas de punto de venta
  puntoVenta: {
    principal: '/punto-venta',
    nuevaVenta: '/punto-venta/nueva',
    historial: '/punto-venta/historial'
  },
  
  // Rutas de reportes
  reportes: {
    principal: '/reportes',
    ventas: '/reportes/ventas',
    inventario: '/reportes/inventario',
    finanzas: '/reportes/finanzas'
  },
  
  // Rutas de configuración
  configuracion: {
    principal: '/configuracion',
    perfil: '/configuracion/perfil',
    tienda: '/configuracion/tienda',
    usuarios: '/configuracion/usuarios'
  }
}; 