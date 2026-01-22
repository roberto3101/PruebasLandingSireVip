// Datos generales del sitio SIRE VIP
// Información basada en la reunión con el jefe

export const siteData = {
  nombre: 'SIRE VIP',
  dominio: 'sirevip.com',
  
  // Meta información
  meta: {
    titulo: 'SIRE VIP - Gestión Inteligente de Declaraciones SUNAT',
    descripcion: 'Sistema independiente para la gestión de declaraciones, compras y ventas. Sincroniza con tu Clave SOL de manera segura.',
    keywords: 'SIRE, SUNAT, declaraciones, contabilidad, Clave SOL, Perú, facturación'
  },

  // Textos del Hero
  hero: {
    titulo: 'Gestiona tus declaraciones',
    tituloDestacado: 'de forma inteligente',
    subtitulo: 'Sistema independiente para la gestión de declaraciones, compras y ventas. Sincroniza directamente con SUNAT usando tu Clave SOL.',
    ctaPrimario: 'Prueba Gratis 14 Días',
    ctaSecundario: 'Ver Planes'
  },

  // Características principales
  features: [
    {
      icono: 'sync',
      titulo: 'Sincronización Automática',
      descripcion: 'Conecta tu Clave SOL y sincroniza automáticamente tus compras y ventas con SUNAT.'
    },
    {
      icono: 'dashboard',
      titulo: 'Dashboard Intuitivo',
      descripcion: 'Visualiza declaraciones, compras, ventas e importaciones desde un panel centralizado.'
    },
    {
      icono: 'empresas',
      titulo: 'Multi-Empresa',
      descripcion: 'Gestiona múltiples empresas desde una sola cuenta según tu plan contratado.'
    },
    {
      icono: 'facturacion',
      titulo: 'Facturación Cíclica',
      descripcion: 'Sistema de facturación automática mensual sin preocupaciones.'
    },
    {
      icono: 'seguridad',
      titulo: 'Datos Seguros',
      descripcion: 'Tu información protegida con encriptación de nivel empresarial.'
    },
    {
      icono: 'soporte',
      titulo: 'Soporte Dedicado',
      descripcion: 'Equipo de soporte técnico disponible para resolver tus dudas.'
    }
  ],

  // Información de la sincronización (Clave SOL)
  sincronizacion: {
    titulo: '¿Cómo funciona la sincronización?',
    descripcion: 'SIRE VIP se conecta de forma segura con SUNAT utilizando tu Clave SOL para importar y sincronizar tu información contable.',
    pasos: [
      {
        numero: 1,
        titulo: 'Registra tu empresa',
        descripcion: 'Ingresa los datos de tu empresa y configura tu Clave SOL.'
      },
      {
        numero: 2,
        titulo: 'Sincroniza',
        descripcion: 'El sistema importa automáticamente tus compras y ventas desde SUNAT.'
      },
      {
        numero: 3,
        titulo: 'Gestiona',
        descripcion: 'Administra tus declaraciones desde el dashboard centralizado.'
      }
    ]
  },

  // Información de contacto y legal
  contacto: {
    email: 'soporte@sirevip.com',
    telefono: '+51 XXX XXX XXX'
  },

  legal: {
    terminosUrl: '/terminos',
    privacidadUrl: '/privacidad'
  },

  // Redes sociales (si aplica)
  redes: {
    facebook: '#',
    linkedin: '#'
  }
};

// Nota sobre el sistema (de la reunión):
// - SIRE VIP es INDEPENDIENTE de Codeplex
// - Usa CockroachDB para la tabla de usuarios/planes
// - Se sincroniza con el sistema de Luis (MongoDB) vía APIs
// - Requiere confirmación de correo para activar cuenta