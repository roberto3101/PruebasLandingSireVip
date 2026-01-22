// Datos de los planes SIRE VIP
// Basado en los requisitos de la reunión:
// - Demo: tiempo configurable (gratis)
// - VIP Básico: número limitado de empresas
// - VIP Standar: más empresas
// - VIP Gold: máximo de empresas

export const planes = [
  {
    id: 'demo',
    nombre: 'Demo',
    slug: 'demo',
    precio: 'Gratis',
    periodo: '',
    descripcion: 'Prueba todas las funciones sin compromiso',
    empresas: 1,
    empresasTexto: '1 empresa',
    duracion: '14 días de prueba',
    destacado: false,
    caracteristicas: [
      'Acceso completo por tiempo limitado',
      'Sincronización con Clave SOL',
      'Dashboard de declaraciones',
      'Importación de compras y ventas',
      'Soporte por correo'
    ],
    botonTexto: 'Comenzar Demo',
    botonVariante: 'outline'
  },
  {
    id: 'basico',
    nombre: 'VIP Básico',
    slug: 'vip-basico',
    precio: 'S/ 49',
    periodo: '/mes',
    descripcion: 'Ideal para emprendedores y pequeños negocios',
    empresas: 1,
    empresasTexto: '1 empresa',
    duracion: 'Facturación mensual',
    destacado: false,
    caracteristicas: [
      '1 empresa registrada',
      'Sincronización con Clave SOL',
      'Dashboard completo',
      'Declaraciones ilimitadas',
      'Importación de compras y ventas',
      'Soporte prioritario'
    ],
    botonTexto: 'Adquirir',
    botonVariante: 'primary'
  },
  {
    id: 'standar',
    nombre: 'VIP Standar',
    slug: 'vip-standar',
    precio: 'S/ 99',
    periodo: '/mes',
    descripcion: 'Para contadores y estudios contables',
    empresas: 5,
    empresasTexto: 'Hasta 5 empresas',
    duracion: 'Facturación mensual',
    destacado: true,
    caracteristicas: [
      'Hasta 5 empresas registradas',
      'Sincronización con Clave SOL',
      'Dashboard avanzado',
      'Declaraciones ilimitadas',
      'Importación masiva',
      'Usuarios secundarios',
      'Soporte telefónico'
    ],
    botonTexto: 'Adquirir',
    botonVariante: 'featured'
  },
  {
    id: 'gold',
    nombre: 'VIP Gold',
    slug: 'vip-gold',
    precio: 'S/ 199',
    periodo: '/mes',
    descripcion: 'Solución empresarial sin límites',
    empresas: -1, // -1 = ilimitado
    empresasTexto: 'Empresas ilimitadas',
    duracion: 'Facturación mensual',
    destacado: false,
    caracteristicas: [
      'Empresas ilimitadas',
      'Sincronización con Clave SOL',
      'Dashboard empresarial',
      'Declaraciones ilimitadas',
      'Importación masiva',
      'Usuarios secundarios ilimitados',
      'API de integración',
      'Soporte dedicado 24/7'
    ],
    botonTexto: 'Adquirir',
    botonVariante: 'gold'
  }
];

export const configuracionDemo = {
  diasPrueba: 14, // Configurable según lo mencionado en la reunión
  requiereConfirmacionCorreo: true
};