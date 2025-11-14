# 🎨 Frontend - Sistema de Biblioteca Digital ABB

Frontend moderno y elegante con diseño **Neumorphism** y **Glassmorphism** para el sistema de indexación de libros.

## ✨ Características de Diseño

### Neumorphism (Soft UI)
- Sombras suaves y profundas que crean efecto 3D
- Botones con efecto de presión
- Inputs con sombra interna (inset)
- Tarjetas con relieve sutil

### Glassmorphism (Liquid Glass)
- Efecto de vidrio esmerilado con `backdrop-filter`
- Transparencias y bordes luminosos
- Fondo animado con gradientes flotantes
- Tarjetas semi-transparentes

### Animaciones
- Transiciones suaves en todos los elementos
- Animaciones de entrada para listas
- Efectos hover elegantes
- Notificaciones toast animadas

## 🚀 Cómo Ejecutar

### Opción 1: Servidor Node.js Incluido

```bash
# Desde la carpeta frontend
node server-frontend.js
```

Luego abre: `http://localhost:8080`

### Opción 2: Live Server (VS Code)

1. Instala la extensión "Live Server" en VS Code
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

### Opción 3: Python HTTP Server

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

## 📡 Configuración de la API

El frontend está configurado para consumir la API en:
```
http://localhost:3000/api/libros
```

Si tu backend está en otro puerto, edita la variable `API_URL` en `app.js`:

```javascript
const API_URL = 'http://localhost:TU_PUERTO/api/libros';
```

## 🎯 Funcionalidades

### 1. Insertar Libro
- Formulario con validación
- Notificación de éxito/error
- Limpieza automática del formulario

### 2. Buscar Libro
- Búsqueda por ID
- Visualización elegante del resultado
- Manejo de casos no encontrados

### 3. Reportes

#### Listado Ordenado (Inorden)
- Muestra libros ordenados por ID
- Numeración visual
- Animación de entrada escalonada

#### Jerarquía del Árbol (Preorden)
- Indentación visual por nivel
- Símbolos de color por profundidad
- Visualización de la estructura del árbol

## 🎨 Paleta de Colores

```css
/* Neumorphism */
Background: #e0e5ec
Shadow Light: #ffffff
Shadow Dark: #a3b1c6

/* Acentos */
Primary: #667eea → #764ba2 (gradiente)
Success: #10b981
Error: #ef4444
Warning: #f59e0b
```

## 📱 Responsive

El diseño es completamente responsive:
- Desktop: Grid de 2 columnas
- Tablet: Grid adaptativo
- Mobile: Columna única

## 🔧 Estructura de Archivos

```
frontend/
├── index.html           # Estructura HTML
├── styles.css          # Estilos con neumorphism y glassmorphism
├── app.js              # Lógica y consumo de API
├── server-frontend.js  # Servidor HTTP simple
└── README.md           # Esta documentación
```

## 🌟 Efectos Especiales

### Fondo Animado
Tres orbes de gradiente que flotan suavemente creando un fondo dinámico.

### Toast Notifications
Sistema de notificaciones elegante con:
- Animación de entrada desde la derecha
- Auto-cierre después de 4 segundos
- Iconos SVG personalizados
- Tipos: success, error, info

### Hover Effects
- Elevación de tarjetas
- Cambio de sombras
- Transformaciones suaves
- Cambios de color

## 💡 Consejos de Uso

1. **Inserta varios libros** para ver el efecto completo de las animaciones
2. **Prueba el recorrido preorden** para visualizar la jerarquía del árbol
3. **Observa las transiciones** al hacer hover sobre los elementos
4. **Usa el recorrido inorden** para ver los libros ordenados

## 🐛 Solución de Problemas

### Error de CORS
Si ves errores de CORS en la consola, asegúrate de que:
1. El backend tenga CORS habilitado
2. El backend esté ejecutándose en el puerto correcto
3. La URL de la API sea correcta

### Estilos no se cargan
Verifica que:
1. `styles.css` esté en la misma carpeta que `index.html`
2. El servidor esté sirviendo archivos CSS correctamente

### JavaScript no funciona
Comprueba que:
1. `app.js` esté en la misma carpeta
2. La consola del navegador no muestre errores
3. El backend esté accesible

## 📚 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Neumorphism, Glassmorphism, Animaciones
- **JavaScript ES6+** - Fetch API, Async/Await
- **SVG** - Iconos vectoriales
- **Google Fonts** - Poppins

---

Diseñado con 💜 usando Neumorphism y Glassmorphism
