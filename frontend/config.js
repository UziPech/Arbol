/**
 * Configuración del Frontend
 * Cambia estos valores según tu entorno
 */

const CONFIG = {
    // URL de la API del backend
    API_URL: 'http://localhost:3000/api/libros',
    
    // Puerto del servidor frontend
    FRONTEND_PORT: 8080,
    
    // Tiempo de auto-cierre de las notificaciones (ms)
    TOAST_DURATION: 4000,
    
    // Habilitar logs de debug en consola
    DEBUG: true
};

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
