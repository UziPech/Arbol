// URL base de la API
const API_URL = 'http://localhost:3000/api/libros';

// Referencias a elementos del DOM
const formInsertar = document.getElementById('formInsertar');
const inputId = document.getElementById('inputId');
const inputTitulo = document.getElementById('inputTitulo');
const inputBuscarId = document.getElementById('inputBuscarId');
const btnBuscar = document.getElementById('btnBuscar');
const btnInorden = document.getElementById('btnInorden');
const btnPreorden = document.getElementById('btnPreorden');
const resultados = document.getElementById('resultados');

// ============================================
// FUNCIONES AUXILIARES
// ============================================

/**
 * Muestra un mensaje en el área de resultados
 */
function mostrarMensaje(mensaje, tipo = 'info') {
    resultados.innerHTML = `<div class="mensaje ${tipo}">${mensaje}</div>`;
}

/**
 * Muestra un error en el área de resultados
 */
function mostrarError(mensaje) {
    mostrarMensaje(`❌ ${mensaje}`, 'error');
}

/**
 * Muestra un éxito en el área de resultados
 */
function mostrarExito(mensaje) {
    mostrarMensaje(`✅ ${mensaje}`, 'success');
}

/**
 * Limpia el formulario de inserción
 */
function limpiarFormulario() {
    inputId.value = '';
    inputTitulo.value = '';
    inputId.focus();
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
            mostrarExito(`Libro insertado: "${titulo}" (ID: ${id})`);
            limpiarFormulario();
        } else {
            mostrarError(data.error || 'Error al insertar el libro');
        }
    } catch (error) {
        mostrarError('Error de conexión con el servidor');
        console.error('Error:', error);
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
            resultados.innerHTML = `
                <div class="libro-encontrado">
                    <h3>📖 Libro Encontrado</h3>
                    <div class="libro-detalle">
                        <p><strong>ID:</strong> ${data.id}</p>
                        <p><strong>Título:</strong> ${data.titulo}</p>
                    </div>
                </div>
            `;
        } else {
            mostrarError(data.error || 'Libro no encontrado');
        }
    } catch (error) {
        mostrarError('Error de conexión con el servidor');
        console.error('Error:', error);
    }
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
                mostrarMensaje('📭 No hay libros en la biblioteca', 'info');
                return;
            }

            let html = `
                <div class="reporte">
                    <h3>📋 ${data.tipo}</h3>
                    <p class="info">Total de libros: ${data.cantidad}</p>
                    <div class="lista-libros">
            `;

            data.libros.forEach((libro, index) => {
                html += `
                    <div class="libro-item">
                        <span class="libro-numero">${index + 1}.</span>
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
        } else {
            mostrarError(data.error || 'Error al obtener el listado');
        }
    } catch (error) {
        mostrarError('Error de conexión con el servidor');
        console.error('Error:', error);
    }
}

/**
 * Obtiene y muestra el listado jerárquico (Preorden) con indentación
 */
async function obtenerListadoPreorden() {
    try {
        const response = await fetch(`${API_URL}/preorden`);
        const data = await response.json();

        if (response.ok) {
            if (data.libros.length === 0) {
                mostrarMensaje('📭 No hay libros en la biblioteca', 'info');
                return;
            }

            let html = `
                <div class="reporte">
                    <h3>🌳 ${data.tipo}</h3>
                    <p class="info">Total de libros: ${data.cantidad}</p>
                    <p class="info-jerarquia">
                        La indentación representa la profundidad en el árbol
                    </p>
                    <div class="lista-jerarquica">
            `;

            data.libros.forEach((libro, index) => {
                // Calcular la indentación basada en el nivel
                const indentacion = '    '.repeat(libro.nivel); // 4 espacios por nivel
                const simbolo = libro.nivel === 0 ? '🔴' : (libro.nivel === 1 ? '🟡' : '🟢');
                
                html += `
                    <div class="libro-jerarquico" style="padding-left: ${libro.nivel * 30}px;">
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
        } else {
            mostrarError(data.error || 'Error al obtener el listado');
        }
    } catch (error) {
        mostrarError('Error de conexión con el servidor');
        console.error('Error:', error);
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

/**
 * Maneja el envío del formulario de inserción
 */
formInsertar.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const id = parseInt(inputId.value);
    const titulo = inputTitulo.value.trim();

    if (!id || !titulo) {
        mostrarError('Por favor, complete todos los campos');
        return;
    }

    if (id <= 0) {
        mostrarError('El ID debe ser un número positivo');
        return;
    }

    insertarLibro(id, titulo);
});

/**
 * Maneja el clic del botón de búsqueda
 */
btnBuscar.addEventListener('click', () => {
    const id = parseInt(inputBuscarId.value);

    if (!id) {
        mostrarError('Por favor, ingrese un ID válido para buscar');
        return;
    }

    if (id <= 0) {
        mostrarError('El ID debe ser un número positivo');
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

// Enfocar el primer campo al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    inputId.focus();
    console.log('🚀 Aplicación de Biblioteca ABB iniciada');
});
