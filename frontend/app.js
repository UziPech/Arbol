// ============================================
// CONFIGURACIÓN DE LA API
// ============================================

const API_URL = 'http://localhost:3000/api/libros';

// ============================================
// REFERENCIAS AL DOM
// ============================================

const formInsertar = document.getElementById('formInsertar');
const inputId = document.getElementById('inputId');
const inputTitulo = document.getElementById('inputTitulo');
const inputBuscarId = document.getElementById('inputBuscarId');
const btnBuscar = document.getElementById('btnBuscar');
const btnInorden = document.getElementById('btnInorden');
const btnPreorden = document.getElementById('btnPreorden');
const resultados = document.getElementById('resultados');
const toastContainer = document.getElementById('toastContainer');

// ============================================
// SISTEMA DE NOTIFICACIONES TOAST
// ============================================

/**
 * Muestra una notificación toast
 */
function showToast(title, message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>`,
        error: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="15" y1="9" x2="9" y2="15"></line>
                  <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>`,
        info: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                 <circle cx="12" cy="12" r="10"></circle>
                 <line x1="12" y1="16" x2="12" y2="12"></line>
                 <line x1="12" y1="8" x2="12.01" y2="8"></line>
               </svg>`
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto-remover después de 4 segundos
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1) reverse';
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

/**
 * Limpia el área de resultados
 */
function limpiarResultados() {
    resultados.innerHTML = `
        <div class="empty-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
            <p>Los resultados aparecerán aquí</p>
            <span>Inserta libros o realiza búsquedas para comenzar</span>
        </div>
    `;
}

/**
 * Limpia el formulario de inserción
 */
function limpiarFormulario() {
    inputId.value = '';
    inputTitulo.value = '';
    inputId.focus();
}

/**
 * Valida que un ID sea válido
 */
function validarId(id) {
    return !isNaN(id) && id > 0;
}

// ============================================
// FUNCIONES DE LA API
// ============================================

/**
 * Inserta un nuevo libro en el árbol
 */
async function insertarLibro(id, titulo) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id, titulo })
        });

        const data = await response.json();

        if (response.ok) {
            showToast(
                '¡Libro Insertado!',
                `"${titulo}" con ID ${id} fue agregado exitosamente`,
                'success'
            );
            limpiarFormulario();
            limpiarResultados();
        } else {
            showToast(
                'Error al Insertar',
                data.error || 'No se pudo insertar el libro',
                'error'
            );
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(
            'Error de Conexión',
            'No se pudo conectar con el servidor. Verifica que esté ejecutándose.',
            'error'
        );
    }
}

/**
 * Busca un libro por su ID
 */
async function buscarLibro(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();

        if (response.ok) {
            mostrarLibroEncontrado(data);
            showToast(
                'Libro Encontrado',
                `Se encontró el libro con ID ${id}`,
                'success'
            );
        } else {
            resultados.innerHTML = `
                <div class="libro-encontrado" style="text-align: center;">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 20px; opacity: 0.5;">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                    </svg>
                    <h3 style="color: #ef4444;">Libro No Encontrado</h3>
                    <p style="color: #718096; margin-top: 10px;">No existe un libro con el ID ${id}</p>
                </div>
            `;
            showToast(
                'No Encontrado',
                data.error || `No existe un libro con el ID ${id}`,
                'error'
            );
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(
            'Error de Conexión',
            'No se pudo conectar con el servidor',
            'error'
        );
    }
}

/**
 * Muestra un libro encontrado
 */
function mostrarLibroEncontrado(libro) {
    resultados.innerHTML = `
        <div class="libro-encontrado">
            <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                Libro Encontrado
            </h3>
            <div class="libro-detalle">
                <div class="libro-detalle-item">
                    <span class="libro-detalle-label">ID:</span>
                    <span class="libro-detalle-value">${libro.id}</span>
                </div>
                <div class="libro-detalle-item">
                    <span class="libro-detalle-label">Título:</span>
                    <span class="libro-detalle-value">${libro.titulo}</span>
                </div>
            </div>
        </div>
    `;
}

/**
 * Obtiene y muestra el listado ordenado (Inorden)
 */
async function obtenerListadoInorden() {
    try {
        const response = await fetch(`${API_URL}/inorden`);
        const data = await response.json();

        if (response.ok) {
            if (data.libros.length === 0) {
                resultados.innerHTML = `
                    <div class="libro-encontrado" style="text-align: center;">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="margin: 0 auto 20px; opacity: 0.5;">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        <h3>Biblioteca Vacía</h3>
                        <p style="color: #718096; margin-top: 10px;">No hay libros en la biblioteca. Inserta algunos para comenzar.</p>
                    </div>
                `;
                showToast(
                    'Biblioteca Vacía',
                    'No hay libros para mostrar',
                    'info'
                );
                return;
            }

            mostrarListadoInorden(data);
            showToast(
                'Listado Generado',
                `Se encontraron ${data.cantidad} libros ordenados por ID`,
                'success'
            );
        } else {
            showToast(
                'Error',
                data.error || 'No se pudo obtener el listado',
                'error'
            );
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(
            'Error de Conexión',
            'No se pudo conectar con el servidor',
            'error'
        );
    }
}

/**
 * Muestra el listado inorden
 */
function mostrarListadoInorden(data) {
    let html = `
        <div class="reporte">
            <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display: inline-block; vertical-align: middle; margin-right: 10px;">
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                </svg>
                ${data.tipo}
            </h3>
            <p class="info">📊 Total de libros: ${data.cantidad}</p>
            <div class="lista-libros">
    `;

    data.libros.forEach((libro, index) => {
        html += `
            <div class="libro-item">
                <div class="libro-numero">${index + 1}</div>
                <div class="libro-id">ID: ${libro.id}</div>
                <div class="libro-titulo">${libro.titulo}</div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    resultados.innerHTML = html;
}

/**
 * Obtiene y muestra el listado jerárquico (Preorden)
 */
async function obtenerListadoPreorden() {
    try {
        const response = await fetch(`${API_URL}/preorden`);
        const data = await response.json();

        if (response.ok) {
            if (data.libros.length === 0) {
                resultados.innerHTML = `
                    <div class="libro-encontrado" style="text-align: center;">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="margin: 0 auto 20px; opacity: 0.5;">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        <h3>Biblioteca Vacía</h3>
                        <p style="color: #718096; margin-top: 10px;">No hay libros en la biblioteca. Inserta algunos para comenzar.</p>
                    </div>
                `;
                showToast(
                    'Biblioteca Vacía',
                    'No hay libros para mostrar',
                    'info'
                );
                return;
            }

            mostrarListadoPreorden(data);
            showToast(
                'Jerarquía Generada',
                `Se muestra la estructura del árbol con ${data.cantidad} libros`,
                'success'
            );
        } else {
            showToast(
                'Error',
                data.error || 'No se pudo obtener el listado',
                'error'
            );
        }
    } catch (error) {
        console.error('Error:', error);
        showToast(
            'Error de Conexión',
            'No se pudo conectar con el servidor',
            'error'
        );
    }
}

/**
 * Muestra el listado preorden con indentación
 */
function mostrarListadoPreorden(data) {
    let html = `
        <div class="reporte">
            <h3>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display: inline-block; vertical-align: middle; margin-right: 10px;">
                    <path d="M12 2v20M2 12h20"></path>
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                </svg>
                ${data.tipo}
            </h3>
            <p class="info">🌳 Total de nodos: ${data.cantidad}</p>
            <p class="info" style="font-size: 0.85rem; color: #a0aec0; font-style: italic;">
                La indentación y los colores representan la profundidad en el árbol
            </p>
            <div class="lista-jerarquica">
    `;

    data.libros.forEach((libro, index) => {
        // Símbolos según el nivel
        const simbolos = ['🔴', '🟡', '🟢', '🔵', '🟣', '🟠'];
        const simbolo = simbolos[Math.min(libro.nivel, simbolos.length - 1)];
        
        // Calcular padding para la indentación
        const paddingLeft = libro.nivel * 30;
        
        html += `
            <div class="libro-jerarquico" style="padding-left: ${paddingLeft}px;">
                <span class="simbolo-nivel">${simbolo}</span>
                <span class="libro-nivel">Nivel ${libro.nivel}</span>
                <span class="libro-id">ID: ${libro.id}</span>
                <span class="libro-titulo">${libro.titulo}</span>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    resultados.innerHTML = html;
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Maneja el envío del formulario de inserción
 */
formInsertar.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const idRaw = inputId.value.trim();
    const titulo = inputTitulo.value.trim();

    // Validación 1: Campo ID vacío
    if (idRaw === '') {
        showToast(
            'Campo Vacío',
            'El campo ID no puede estar vacío',
            'error'
        );
        inputId.focus();
        return;
    }

    // Validación 2: ID contiene letras o caracteres especiales
    if (!/^\d+$/.test(idRaw)) {
        showToast(
            'ID Inválido',
            'El ID solo puede contener números (sin letras ni caracteres especiales)',
            'error'
        );
        inputId.focus();
        inputId.select();
        return;
    }

    const id = parseInt(idRaw);

    // Validación 3: ID es un número válido
    if (isNaN(id)) {
        showToast(
            'ID Inválido',
            'El ID debe ser un número válido',
            'error'
        );
        inputId.focus();
        inputId.select();
        return;
    }

    // Validación 4: ID positivo
    if (id <= 0) {
        showToast(
            'ID Inválido',
            'El ID debe ser un número positivo mayor a 0',
            'error'
        );
        inputId.focus();
        inputId.select();
        return;
    }

    // Validación 5: Título vacío
    if (titulo === '') {
        showToast(
            'Campo Vacío',
            'El campo título no puede estar vacío',
            'error'
        );
        inputTitulo.focus();
        return;
    }

    // Validación 6: Título solo espacios
    if (titulo.length < 1) {
        showToast(
            'Título Inválido',
            'El título debe tener al menos 1 carácter',
            'error'
        );
        inputTitulo.focus();
        inputTitulo.select();
        return;
    }

    // Validación 7: Título muy largo
    if (titulo.length > 200) {
        showToast(
            'Título Muy Largo',
            'El título no puede exceder 200 caracteres',
            'error'
        );
        inputTitulo.focus();
        inputTitulo.select();
        return;
    }

    insertarLibro(id, titulo);
});

/**
 * Maneja el clic del botón de búsqueda
 */
btnBuscar.addEventListener('click', () => {
    const idRaw = inputBuscarId.value.trim();

    // Validación 1: Campo vacío
    if (idRaw === '') {
        showToast(
            'Campo Vacío',
            'Por favor ingresa un ID para buscar',
            'error'
        );
        inputBuscarId.focus();
        return;
    }

    // Validación 2: Solo números
    if (!/^\d+$/.test(idRaw)) {
        showToast(
            'ID Inválido',
            'El ID solo puede contener números',
            'error'
        );
        inputBuscarId.focus();
        inputBuscarId.select();
        return;
    }

    const id = parseInt(idRaw);

    // Validación 3: Número válido
    if (isNaN(id)) {
        showToast(
            'ID Inválido',
            'Por favor ingresa un ID válido para buscar',
            'error'
        );
        inputBuscarId.focus();
        inputBuscarId.select();
        return;
    }

    // Validación 4: Positivo
    if (id <= 0) {
        showToast(
            'ID Inválido',
            'El ID debe ser un número positivo mayor a 0',
            'error'
        );
        inputBuscarId.focus();
        inputBuscarId.select();
        return;
    }

    buscarLibro(id);
});

/**
 * Permite buscar con Enter en el campo de búsqueda
 */
inputBuscarId.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnBuscar.click();
    }
});

/**
 * Maneja el clic del botón Inorden
 */
btnInorden.addEventListener('click', () => {
    obtenerListadoInorden();
});

/**
 * Maneja el clic del botón Preorden
 */
btnPreorden.addEventListener('click', () => {
    obtenerListadoPreorden();
});

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    inputId.focus();
    console.log('🚀 Frontend de Biblioteca ABB iniciado');
    console.log('📡 Conectando a API:', API_URL);
    
    showToast(
        'Bienvenido',
        'Sistema de Biblioteca Digital listo para usar',
        'info'
    );
});
